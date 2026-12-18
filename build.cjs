// Build a self-contained page from the checkout, or compare it with a file.
// Pure local operation. --check is read-only and exits nonzero on drift.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname, 'src', file), 'utf8').replace(/\r\n/g, '\n');
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

function insert(source, marker, value) {
  const parts = source.split(marker);
  if (parts.length !== 2) throw Error('Expected exactly one occurrence of ' + marker);
  return parts.join(value);
}

function bundle() {
  let html = read('index.html');
  let style = read('style.css');
  for (const file of ['vendor/roman.woff2', 'vendor/italic.woff2']) {
    const font = fs.readFileSync(path.join(__dirname, 'src', file)).toString('base64');
    style = insert(style, file, 'data:font/woff2;base64,' + font);
  }
  html = insert(html, '<link rel="stylesheet" href="style.css">', '<style>' + style + '</style>');
  for (const file of ['vendor/three.min.js', 'bites.js', 'food.js', 'kitchen.js']) {
    const js = read(file);
    if (/<\/script/i.test(js)) throw Error('Unsafe inline script terminator in ' + file);
    html = insert(html, '<script src="' + file + '"></script>', '<script>' + js + '</script>');
  }
  const licenses = ['vendor/fraunces.LICENSE', 'vendor/three.LICENSE'].map(read).join('\n');
  html = insert(html, '</head>', '<!--\n' + licenses + '\n-->\n</head>');
  if (/<(?:script|img|link)\b[^>]*\b(?:src|href)\s*=/i.test(html) ||
      /url\((?!data:)/i.test(style)) throw Error('Review unbundled assets');
  return Buffer.from(html);
}

const args = process.argv.slice(2);
if (args.length && (args[0] !== '--check' || args.length > 2)) {
  throw Error('Usage: node build.cjs [--check [file]]');
}
const output = path.join(__dirname, 'dist', 'Breakfast.html');
const bytes = bundle();
console.log('SHA-256', digest(bytes), '(' + bytes.length + ' bytes)');
if (args.length) {
  const file = args[1] || path.join(__dirname, 'index.html');
  if (!bytes.equals(fs.readFileSync(file))) throw Error('Build differs from ' + file);
  console.log('Exact match', file);
} else {
  fs.mkdirSync(path.dirname(output), {recursive:true});
  const tmp = output + '.' + crypto.randomUUID() + '.tmp';
  fs.writeFileSync(tmp, bytes, {flag:'wx'});
  fs.renameSync(tmp, output);
  console.log('Built', output);
}
