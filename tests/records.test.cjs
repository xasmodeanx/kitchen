// KIT-REQ-011. Check the project's simple Markdown conventions, not test outcomes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {test} = require('node:test');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.resolve(root, name), 'utf8');
const plans = 'tests/qa-browser';
const areas = fs.readdirSync(path.join(root,plans), {withFileTypes:true})
  .filter(entry => entry.isDirectory()).map(entry => plans + '/' + entry.name + '/QA_PLAN.md');
const docs = [...fs.readdirSync(root).filter(file => file.endsWith('.md')), plans + '/README.md', ...areas];

test('Project links and heading anchors resolve', () => {
  for (const doc of docs) {
    const contents = read(doc);
    for (const [,link] of contents.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:\/\//.test(link)) continue;
      const [file,anchor] = link.split('#');
      const target = file ? path.resolve(root,path.dirname(doc),file) : path.join(root,doc);
      assert(target.startsWith(root + path.sep) && fs.existsSync(target), doc + ' -> ' + link);
      if (anchor) {
        const headings = [...read(target).matchAll(/^#+ (.+)$/gm)];
        assert(headings.some(([,title]) =>
          title.trim().toLowerCase().replace(/[^\w -]/g,'').replaceAll(' ','-') === anchor),
          doc + ' -> ' + link);
      }
    }
  }
  for (const plan of areas) assert(read(plans + '/README.md').includes('(' + path.basename(path.dirname(plan)) + '/QA_PLAN.md)'), plan);
});

function records(file, width) {
  const rows = new Map();
  for (const line of read(file).split(/\r?\n/)) {
    if (!/^\|\s*KIT-REQ-/.test(line)) continue;
    const cells = line.split('|').slice(1,-1).map(cell => cell.trim());
    const label = cells.shift();
    assert.match(label,/^KIT-REQ-\d+(?:<br>Deferred)?$/);
    const [id, status = ''] = label.split('<br>');
    assert(!rows.has(id) && cells.length === width-1 && cells.every(Boolean), file + ' ' + id);
    rows.set(id,{status,cells});
  }
  assert(rows.size, file);
  return rows;
}

test('Promises pair with scenarios, design, named source, exercises and results', () => {
  const needs = records('REQUIREMENTS.md',4);
  const checks = records('VERIFICATION.md',5);
  assert.deepEqual([...checks.keys()].sort(), [...needs.keys()].sort());
  const design = read('ARCHITECTURE.md').split(/^## /m);
  const scenarios = read('CONOPS.md').split(/^## /m);
  for (const [id,{status,cells:[promise]}] of needs) {
    assert.equal(promise.match(/\bshall\b/g)?.length,1,id);
    const row = checks.get(id);
    assert.equal(row.status,status,id + ' status mismatch');
    const [context,implementation,exercise,result] = row.cells;
    const check = 'T' + id.split('-').at(-1);
    assert(exercise.startsWith('**' + check + '** '),id + ' exercise');
    const scenario = context.match(/^S\d+/)?.[0];
    const decisions = context.match(/\bD\d+\b/g) || [];
    assert(scenario && scenarios.some(section => section.startsWith(scenario + ' ')),id);
    if (status === 'Deferred') {
      assert.equal(implementation,'Unbuilt',id);
      assert.equal(result,'Not run.',id);
      assert(exercise.length > check.length + 5,id + ' missing exercise');
      continue;
    }
    assert(decisions.length && decisions.every(d => design.some(section =>
      section.startsWith(d + ' ') && section.includes(id))), id + ' design');
    const symbols = [...implementation.matchAll(/\[`([^`]+)`\]\(([^)]+)\)/g)];
    assert(symbols.length, id + ' implementation');
    for (const [,name,file] of symbols) assert(read(file).includes(name), id + ' ' + file + ' ' + name);
    assert(areas.some(plan => read(plan).includes(id + ' · ' + check)), id + ' exercise');
  }
  for (const file of ['ARCHITECTURE.md','test-browser.cjs','src/bites.test.cjs',plans + '/replay.cjs',...areas]) {
    for (const id of read(file).match(/KIT-REQ-\d+/g) || []) assert(needs.has(id), file + ' ' + id);
  }
});

test('Serving and vendored files match the recorded fingerprints', () => {
  const digest = name => createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex');
  const current = read('RELEASE.md').split(/\r?\n/).filter(line => line.startsWith('| Current serving identity |'));
  assert.equal(current.length,1,'Label exactly one current serving');
  assert.equal(digest('index.html'),current[0].match(/[a-f0-9]{64}/)?.[0]);
  for (const name of ['three.min.js','roman.woff2','italic.woff2']) {
    const file = 'src/vendor/' + name;
    const row = read('SUSTAINMENT.md').split('\n').find(line => line.includes('(' + file + ')'));
    assert(row?.includes(digest(file)), file);
  }
});
