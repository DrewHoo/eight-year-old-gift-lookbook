// Render og.png (1200×630) from copy.json. Run with any node_modules that has sharp:
//   NODE_PATH=/path/to/node_modules node og.mjs
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const copy = JSON.parse(fs.readFileSync(new URL('./copy.json', import.meta.url)));
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const words = copy.h1.split(' '); const lines = []; let cur = '';
for (const w of words) { if ((cur + ' ' + w).trim().length > 17) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
lines.push(cur.trim());

const secs = ['hatke','lore','read','loops','beads','make','nails','face','dress','show','math','do'].map(k => copy.sections[k].title);
const INK = '#1f2340', PAPER = '#f8f2e4', MUTED = '#625e78';
const C = { r:'#d9506b', y:'#f2c14e', g:'#2a7551', b:'#3a6fd0', p:'#8a55c7', k:'#1f2340', w:'#ffffff' };

// a fuse-bead star on a pegboard, drawn bead by bead
const STAR = [
  '......y......',
  '.....yyy.....',
  '.....yyy.....',
  'yyyyyyyyyyyyy',
  '.yyyyyyyyyyy.',
  '..yyyyyyyyy..',
  '...yyyyyyy...',
  '..yyyyyyyyy..',
  '..yyyy.yyyy..',
  '.yyy.....yyy.',
  '.y.........y.',
];
const S = 30, ox = 760, oy = 120;
let beads = '';
STAR.forEach((row, y) => [...row].forEach((ch, x) => {
  const cx = ox + x * S + S / 2, cy = oy + y * S + S / 2;
  beads += ch === '.'
    ? `<circle cx="${cx}" cy="${cy}" r="3" fill="#e2d9c6"/>`
    : `<circle cx="${cx}" cy="${cy}" r="${S / 2 - 6}" fill="none" stroke="${C[ch]}" stroke-width="9"/>`;
}));
const rowColors = [C.r, C.y, C.g, C.b, C.p];
let band = '';
for (let i = 0; i < 40; i++) band += `<circle cx="${15 + i * 30}" cy="606" r="9" fill="none" stroke="${rowColors[i % 5]}" stroke-width="8"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  ${beads}
  ${band}
  <text x="60" y="92" font-family="Helvetica, Arial" font-size="22" letter-spacing="3" fill="${MUTED}">A SHOPPING LOOKBOOK</text>
  ${lines.map((l, i) => `<text x="60" y="${196 + i * 82}" font-family="Georgia, serif" font-weight="bold" font-size="68" fill="${INK}">${esc(l)}</text>`).join('')}
  <text x="60" y="${214 + lines.length * 82}" font-family="Helvetica, Arial" font-size="27" fill="${INK}">Gifts for a girl of eight, each under $75</text>
  ${secs.map((s, i) => `<text x="${60 + (i % 2) * 330}" y="${404 + Math.floor(i / 2) * 28}" font-family="Menlo, monospace" font-size="19" fill="${MUTED}">${esc(s)}</text>`).join('')}
  <text x="760" y="500" font-family="Helvetica, Arial" font-size="20" fill="${MUTED}">drewhoover.com/eight-year-old-gift-lookbook</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(new URL('./og.png', import.meta.url).pathname);
console.log('wrote og.png');
