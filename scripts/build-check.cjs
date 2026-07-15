const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = [
  'index.html',
  'gallery.html',
  'planets.html',
  'sky.html',
  'stories.html',
  'pages/explorer3d.html',
  'pages/explorer3d-game.html'
];

const attrPattern = /\b(?:src|href)\s*=\s*"([^"]+)"/g;
const skipPattern = /^(?:https?:|mailto:|tel:|data:|#)/i;
const issues = [];

function assertFile(file) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) {
    issues.push(`missing file: ${file}`);
    return;
  }

  const content = fs.readFileSync(full, 'utf8');
  let match;
  while ((match = attrPattern.exec(content)) !== null) {
    const rawRef = match[1].trim();
    if (!rawRef || skipPattern.test(rawRef)) continue;
    const cleanRef = rawRef.split('?')[0].split('#')[0];
    if (!cleanRef) continue;

    const resolved = path.resolve(path.dirname(full), cleanRef);
    if (!fs.existsSync(resolved)) {
      issues.push(`${file} -> missing ref: ${rawRef}`);
    }
  }
}

for (const file of pages) {
  assertFile(file);
}

const required = [
  'server.js',
  'css/style.css',
  'css/explorer3d-game.css',
  'js/home.js',
  'js/explorer3d.js',
  'data/nasa_home_content.json',
  'assets/models/jwst_unpacked.glb',
  'assets/models/mir_unpacked.glb'
];

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) {
    issues.push(`required asset missing: ${file}`);
  }
}

if (issues.length) {
  console.error('Build check failed:');
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log('Build check passed.');
