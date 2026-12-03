// Builds index.json: which covers and ribbons exist. Better Steam Achievements reads it instead of checking every file.
// Runs automatically on GitHub after every push (.github/workflows/index.yml); can also be run by hand: node make-index.js
const fs = require('fs'), path = require('path');
const root = __dirname;
const covers = {};
const coverDir = path.join(root, 'covers');
for (const game of fs.existsSync(coverDir) ? fs.readdirSync(coverDir).sort() : []) {
  if (!/^\d+$/.test(game) || !fs.statSync(path.join(coverDir, game)).isDirectory()) continue;
  const names = fs.readdirSync(path.join(coverDir, game)).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)).sort();
  if (names.length) covers[game] = names;
}
const ribbonDir = path.join(root, 'ribbons');
const ribbons = (fs.existsSync(ribbonDir) ? fs.readdirSync(ribbonDir) : []).filter(f => f.endsWith('.png')).map(f => f.slice(0, -4)).sort();
fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify({ covers, ribbons }, null, 1) + '\n');
console.log(`index.json: ${Object.keys(covers).length} games, ${ribbons.length} ribbons`);
