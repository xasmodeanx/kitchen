// Optional local acceptance replay. The application itself needs no Playwright.
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const {chromium} = require('playwright');

async function check() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
  });
  try {
    const page = await browser.newPage({
      viewport: {width:390, height:844}, hasTouch:true, offline:true, reducedMotion:'reduce'
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('request', request => {
      if (!request.url().startsWith('file:')) errors.push('Unexpected request ' + request.url());
    });
    const target = path.resolve(__dirname, process.argv[2] || 'index.html');
    const status = () => page.locator('#announcement').innerText();
    const tap = (x,y) => page.touchscreen.tap(x,y);
    const button = id => page.locator('#' + id);
    await page.goto(pathToFileURL(target).href);
    await page.waitForSelector('#loading', {state:'hidden'});
    await page.evaluate(() => document.fonts.ready);
    const initial = await page.screenshot();
    // KIT-REQ-003 · Lower the camera to the rim, where the ceramic occludes a strip of syrup.
    await page.mouse.move(193,490);
    await page.mouse.down();
    await page.mouse.move(193,370);
    await page.mouse.up();
    await tap(183,571);
    assert.equal(await status(), '', 'The rim must block the bite');
    await tap(183,545);
    assert.match(await status(), /Bite 1 /);
    await button('reset').tap();
    await tap(217,537);
    assert.match(await status(), /Bite 2 /);
    // KIT-REQ-009 · Check the control and count. The extended replay checks pixels.
    await button('layers').tap();
    assert.equal(await button('layers').getAttribute('aria-pressed'), 'true');
    await button('reset').tap();
    assert.match(await status(), /Bite 2 /);
    console.log('Rim, visible food, separation control and reset passed');

    // KIT-REQ-007 · Keyboard completion.
    await button('bite').focus();
    for (let i=0; i<32 && !(await status()).startsWith('Plate cleared'); i++) {
      await page.keyboard.press('Enter');
    }
    assert.match(await status(), /Plate cleared/);
    assert.equal(await button('bite').innerText(), 'Seconds?');
    assert(await button('layers').isHidden());
    assert(!(await page.screenshot()).equals(initial));
    // KIT-REQ-008 · Touch refill restores the opening image.
    await button('bite').tap();
    await tap(35,310); // Clear the touch hover on the button.
    await page.mouse.move(1,1);
    assert.match(await status(), /fresh/);
    assert(await button('layers').isVisible());
    await page.waitForTimeout(350); // Let the button hover transition settle.
    assert((await page.screenshot()).equals(initial), 'Refill should restore the opening view');
    assert.deepEqual(errors, []);
    console.log('Keyboard finish, tap for seconds and opening frame comparison passed');
  } finally {
    await browser.close();
  }
}
check().catch(error => { console.error(error); process.exitCode=1; });
