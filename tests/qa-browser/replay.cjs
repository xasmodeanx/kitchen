// Local browser plans. Only a local file is opened. Screens go in an ignored run directory.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {createHash} = require('node:crypto');

const root = path.resolve(__dirname, '../..');
const file = path.resolve(root, process.argv[2] || 'index.html');
const output = path.join(root, 'qa-temp');
fs.mkdirSync(output, {recursive:true});
const captures = fs.mkdtempSync(path.join(output, 'meal-'));
console.log('Input', path.relative(root, file), createHash('sha256').update(fs.readFileSync(file)).digest('hex'));
console.log('Review images in', captures);

const launch = (extra=[]) => chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', ...extra]
});
const mobile = {width:390, height:844};
const pause = page => page.evaluate(() => new Promise(resolve =>
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
async function picture(page, name, clip) {
  await pause(page);
  return page.screenshot({path:path.join(captures, name + '.png'), clip});
}

// KIT-REQ-001. The check proves reachability. Realism needs a separate visual judgment.
async function dining(page) {
  for (const [width,height] of [[360,640],[740,360],[1280,800]]) {
    await page.setViewportSize({width,height});
    await picture(page, 'table-' + width);
    for (const button of await page.locator('button:visible').all()) {
      await button.click({trial:true, timeout:5000});
      const rect = await button.boundingBox();
      assert(rect && rect.x >= 0 && rect.y >= 0 &&
        rect.x + rect.width <= width + 1 && rect.y + rect.height <= height + 1,
        'Control outside viewport at width ' + width);
    }
  }
  await page.setViewportSize(mobile);
  await pause(page);
  console.log('PASS dining controls at three sizes. Review the plates visually.');
}

// KIT-REQ-003 KIT-REQ-004 KIT-REQ-005 KIT-REQ-006. Save actual cuts for the reader.
async function eating(page) {
  const tap = (x,y) => page.touchscreen.tap(x,y);
  const count = () => page.locator('#announcement').textContent();
  await tap(175,550);
  assert.equal(await count(), 'Bite 1 taken.');
  const clip = {x:0,y:350,width:390,height:355};
  const partial = await picture(page,'first',clip);

  // KIT-REQ-009. Verify food pixels as well as status after returning to the same camera.
  await page.mouse.move(210,500);
  await page.mouse.down();
  await page.mouse.move(256,462);
  await page.mouse.move(210,500);
  await page.mouse.up();
  const cdp = await page.context().newCDPSession(page);
  const touch = (type,touchPoints) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  await touch('touchStart',[{x:167,y:482},{x:225,y:482}]);
  await touch('touchMove',[{x:152,y:482},{x:240,y:482}]);
  await touch('touchCancel',[]);
  await touch('touchStart',[{x:184,y:470}]);
  await touch('touchCancel',[]);
  await cdp.detach();
  await page.locator('#layers').tap();
  await page.locator('#reset').tap();
  assert.equal(await count(), 'Bite 1 taken.');
  assert((await picture(page,'after-reset',clip)).equals(partial), 'Portion changed');
  await tap(217,537);
  assert.equal(await count(), 'Bite 2 taken.');
  await page.locator('#layers').tap();
  await picture(page,'overlap');
  await page.locator('#reset').tap();

  await page.reload();
  await page.locator('#loading').waitFor({state:'hidden'});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await tap(199,460);
  await page.waitForTimeout(950);
  await picture(page,'butter');
  await tap(84,575);
  await page.waitForTimeout(950);
  await picture(page,'berries');
  assert.equal(await count(), 'Bite 2 taken.');
  console.log('PASS gesture cancellation, partial-frame equality and count. Review cuts, toppings and crumbs visually.');
}

// KIT-REQ-009 and S1 recovery. Loss must stop pending frame and resize work.
async function recovery(page) {
  await page.locator('#spin').tap();
  const available = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const ext = gl && gl.getExtension('WEBGL_lose_context');
    if (!ext) return false;
    ext.loseContext();
    return true;
  });
  assert(available, 'BLOCKED: WEBGL_lose_context unavailable');
  await page.locator('#loading').waitFor({state:'visible'});
  await page.setViewportSize({width:740,height:360});
  await picture(page,'interrupted');
  assert.match(await page.locator('#loading').innerText(), /interrupted.*Reload/);
  assert.equal(await page.locator('button:enabled').count(),0);
  await page.setViewportSize(mobile);
  await page.reload();
  await page.locator('#loading').waitFor({state:'hidden'});
  assert.equal(await page.locator('#announcement').textContent(),'');
  await page.touchscreen.tap(199,460);
  assert.equal(await page.locator('#announcement').textContent(),'Bite 1 taken.');
  console.log('PASS interrupted rotation, resize, recovery and first bite after reload');
}

async function run() {
  const browser = await launch();
  try {
    console.log('Chromium',browser.version());
    const page = await browser.newPage({viewport:mobile, hasTouch:true, offline:true, reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
    page.on('request', r => { if (!r.url().startsWith('file:')) errors.push('External request'); });
    await page.goto(pathToFileURL(file).href);
    await page.locator('#loading').waitFor({state:'hidden'});
    await page.evaluate(() => document.fonts.ready);
    await dining(page);
    await eating(page);
    await recovery(page);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
  // Renderer initialization reports expected WebGL errors to the console in this isolated case.
  const unavailable = await launch(['--disable-webgl']);
  try {
    const page = await unavailable.newPage({offline:true,viewport:mobile});
    await page.goto(pathToFileURL(file).href);
    assert.match(await page.locator('#loading').innerText(), /WebGL/);
    assert.equal(await page.locator('button:enabled').count(),0);
    await picture(page,'unavailable');
    console.log('PASS disabled WebGL explanation and unavailable controls');
  } finally {
    await unavailable.close();
  }
}
run().catch(e=>{ console.error(e); process.exitCode=1; });
