import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve('dist');
const budgets = {
  htmlMaxKb: 10,
  cssMaxKb: 15,
  jsMaxKb: 0,
  imageMaxKb: 80,
  fontTotalMaxKb: 50,
  homepageTransferMaxKb: 100,
};

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg']);
const FONT_EXTS = new Set(['.woff', '.woff2', '.ttf', '.otf']);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(distDir);
const totals = { html: 0, indexHtml: 0, css: 0, js: 0, fonts: 0, maxImage: 0, all: 0 };
const errors = [];

for (const file of files) {
  const rel = path.relative(distDir, file);
  const raw = fs.readFileSync(file);
  const gz = zlib.gzipSync(raw).length;
  const ext = path.extname(file).toLowerCase();
  totals.all += gz;

  if (ext === '.html') {
    totals.html = Math.max(totals.html, gz);
    if (rel === 'index.html') totals.indexHtml = gz;
    if (gz / 1024 > budgets.htmlMaxKb) {
      errors.push(`${rel} gzip=${(gz / 1024).toFixed(2)} KB exceeds ${budgets.htmlMaxKb} KB`);
    }
  } else if (ext === '.css') {
    totals.css += gz;
  } else if (ext === '.js' || ext === '.mjs') {
    totals.js += gz;
  } else if (IMAGE_EXTS.has(ext)) {
    const size = raw.length;
    totals.maxImage = Math.max(totals.maxImage, size);
    if (size / 1024 > budgets.imageMaxKb) {
      errors.push(`${rel} raw=${(size / 1024).toFixed(2)} KB exceeds image budget ${budgets.imageMaxKb} KB`);
    }
  } else if (FONT_EXTS.has(ext)) {
    totals.fonts += raw.length;
  }
}

const homepageTransfer = totals.indexHtml + totals.css + totals.js + totals.fonts;

if (totals.css / 1024 > budgets.cssMaxKb) {
  errors.push(`Total CSS gzip=${(totals.css / 1024).toFixed(2)} KB exceeds ${budgets.cssMaxKb} KB`);
}
if (totals.js / 1024 > budgets.jsMaxKb) {
  errors.push(`Total JS gzip=${(totals.js / 1024).toFixed(2)} KB exceeds ${budgets.jsMaxKb} KB`);
}
if (totals.fonts / 1024 > budgets.fontTotalMaxKb) {
  errors.push(`Total fonts raw=${(totals.fonts / 1024).toFixed(2)} KB exceeds ${budgets.fontTotalMaxKb} KB`);
}
if (homepageTransfer / 1024 > budgets.homepageTransferMaxKb) {
  errors.push(`Homepage transfer=${(homepageTransfer / 1024).toFixed(2)} KB exceeds ${budgets.homepageTransferMaxKb} KB`);
}

console.log('Performance Budget Report:', {
  maxHtmlGzKb: +(totals.html / 1024).toFixed(2),
  totalCssGzKb: +(totals.css / 1024).toFixed(2),
  totalJsGzKb: +(totals.js / 1024).toFixed(2),
  maxImageKb: +(totals.maxImage / 1024).toFixed(2),
  totalFontsKb: +(totals.fonts / 1024).toFixed(2),
  homepageTransferKb: +(homepageTransfer / 1024).toFixed(2),
  totalDistGzKb: +(totals.all / 1024).toFixed(2),
});

if (errors.length) {
  console.error('BUDGET VIOLATIONS:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log('All performance budgets passed.');
