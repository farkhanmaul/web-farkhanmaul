import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const SITE_ORIGIN = 'https://farkhanmaul.id';
const errors = [];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function assertExists(relPath) {
  const full = path.join(distDir, relPath);
  if (!fs.existsSync(full)) errors.push(`Missing required file in dist: ${relPath}`);
}

// 1. Required technical files
for (const req of ['index.html', '404.html', 'robots.txt', 'sitemap-index.xml', '_headers', '.well-known/security.txt']) {
  assertExists(req);
}

// 2. Validate every built HTML file
const htmlFiles = walk(distDir).filter((f) => f.endsWith('.html'));
const titles = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  if (!/^<!doctype html>/i.test(html.trimStart())) {
    errors.push(`${rel}: missing <!doctype html>`);
  }
  if (!/<html[^>]*\blang=["'][a-z-]+["']/i.test(html)) {
    errors.push(`${rel}: missing <html lang="...">`);
  }
  if (!/<meta[^>]*charset=["']?utf-8["']?/i.test(html)) {
    errors.push(`${rel}: missing UTF-8 charset meta`);
  }
  if (!/<meta[^>]*name=["']viewport["']/i.test(html)) {
    errors.push(`${rel}: missing viewport meta`);
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: missing or empty <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`${rel}: duplicate <title> "${t}" (also in ${titles.get(t)})`);
    titles.set(t, rel);
  }

  if (!/<meta[^>]*name=["']description["'][^>]*content=["'][^"']+["']/i.test(html)) {
    errors.push(`${rel}: missing meta description`);
  }

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);
  }

  const hasNoindex = /<meta[^>]*name=["']robots["'][^>]*noindex/i.test(html);
  if (is404 && !hasNoindex) {
    errors.push(`${rel}: 404 page should have <meta name="robots" content="noindex">`);
  }
  if (!is404 && hasNoindex) {
    errors.push(`${rel}: accidental noindex detected on indexable page`);
  }

  if (!is404) {
    const canMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
    if (!canMatch) {
      errors.push(`${rel}: missing canonical link`);
    } else if (!canMatch[1].startsWith(SITE_ORIGIN + '/')) {
      errors.push(`${rel}: canonical "${canMatch[1]}" does not use ${SITE_ORIGIN}/`);
    }
  }

  // Image alt-text check
  for (const imgTag of html.match(/<img\b[^>]*>/gi) || []) {
    if (!/\balt=["'][^"']*["']/i.test(imgTag)) {
      errors.push(`${rel}: <img> missing alt attribute -> ${imgTag.slice(0, 80)}`);
    }
  }

  // Internal link checker (href="/...")
  for (const m of html.matchAll(/\bhref=["'](\/[^"'#?]*)["']/gi)) {
    const target = m[1];
    const clean = target.replace(/^\/+/, '');
    const candidates = clean === ''
      ? ['index.html']
      : [clean, path.join(clean, 'index.html'), `${clean}.html`];
    if (!candidates.some((c) => fs.existsSync(path.join(distDir, c)))) {
      errors.push(`${rel}: broken internal link href="${target}"`);
    }
  }

  // Third-party script/stylesheet leak check
  for (const m of html.matchAll(/<(?:script|link)[^>]+(?:src|href)=["'](https?:\/\/[^"']+)["']/gi)) {
    const url = m[1];
    if (!url.startsWith(SITE_ORIGIN) && !/rel=["']canonical["']/i.test(m[0])) {
      errors.push(`${rel}: unexpected third-party resource -> ${url}`);
    }
  }
}

console.log(`Site validation checked ${htmlFiles.length} HTML page(s) and required technical files.`);
if (errors.length) {
  console.error('SITE VALIDATION FAILED:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log('All HTML, SEO, a11y, and internal link checks passed.');
