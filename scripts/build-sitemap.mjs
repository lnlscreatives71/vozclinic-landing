// Sitemap generator. Runs last in `npm run build`, after the React prerender,
// the static pages copied from public/ and the blog, and writes dist/sitemap.xml.
//
// It reads every dist/**/index.html and lists a page only when the page itself
// says it should be indexed:
//   - it has a canonical tag that points at its own URL, and
//   - its robots meta does not contain "noindex".
// hreflang alternates are copied from the page's own <link rel="alternate">
// tags, so the sitemap can never disagree with the pages. A new page gets into
// the sitemap by having a self-referencing canonical; nothing to edit here.
//
// lastmod: blog posts use their JSON-LD dateModified, the blog listings use
// their newest post, static pages from public/ use the last git commit that
// touched the file. React-rendered pages get no lastmod rather than a guess.

import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://www.vozclinic.com';

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (entry.name === 'index.html') yield p;
  }
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return m ? m[1] : null;
}

function linkTags(html) {
  return html.match(/<link\b[^>]*>/gi) || [];
}

function gitDate(file) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: root, encoding: 'utf-8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : '';
  } catch {
    return '';
  }
}

const esc = s => s.replace(/&/g, '&amp;');

async function main() {
  const pages = [];
  const skipped = [];
  for await (const file of walk(dist)) {
    const rel = path.relative(dist, path.dirname(file)).split(path.sep).join('/');
    const url = `${SITE}/${rel ? `${rel}/` : ''}`;
    const html = await fs.readFile(file, 'utf-8');
    const head = html.split(/<\/head>/i)[0];

    // A page can carry more than one robots tag; like Google, the strictest wins.
    const robots = head.match(/<meta\b[^>]*name\s*=\s*["']robots["'][^>]*>/gi) || [];
    if (robots.some(t => /noindex/i.test(attr(t, 'content') || ''))) { skipped.push(`${url} (noindex)`); continue; }

    const links = linkTags(head);
    const canonicalTag = links.find(t => /rel\s*=\s*["']canonical["']/i.test(t));
    const canonical = canonicalTag && attr(canonicalTag, 'href');
    if (!canonical) { skipped.push(`${url} (no canonical)`); continue; }
    if (canonical !== url) { skipped.push(`${url} (canonical is ${canonical})`); continue; }

    const alternates = links
      .filter(t => /rel\s*=\s*["']alternate["']/i.test(t) && attr(t, 'hreflang'))
      .map(t => ({ lang: attr(t, 'hreflang'), href: attr(t, 'href') }));

    let lastmod = '';
    const ld = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
    if (ld) lastmod = ld[1];
    else {
      const source = path.join('public', rel, 'index.html');
      try { await fs.access(path.join(root, source)); lastmod = gitDate(source); } catch { /* not a static page */ }
    }
    pages.push({ url, rel, alternates, lastmod });
  }

  // Blog listings: newest post in that listing.
  for (const p of pages) {
    if (p.rel !== 'blog' && p.rel !== 'en/blog') continue;
    const prefix = `${p.rel}/`;
    p.lastmod = pages
      .filter(q => q.rel.startsWith(prefix) && q.rel.split('/').length === p.rel.split('/').length + 1)
      .map(q => q.lastmod).filter(Boolean).sort().at(-1) || '';
  }

  pages.sort((a, b) => (a.rel === '' ? -1 : b.rel === '' ? 1 : a.rel.localeCompare(b.rel)));
  const body = pages.map(p => [
    '  <url>',
    `    <loc>${esc(p.url)}</loc>`,
    ...(p.lastmod ? [`    <lastmod>${p.lastmod}</lastmod>`] : []),
    ...p.alternates.map(a => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}"/>`),
    '  </url>',
  ].join('\n')).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
  await fs.writeFile(path.join(dist, 'sitemap.xml'), xml, 'utf-8');
  console.log(`✓ Sitemap: ${pages.length} URL(s); left out ${skipped.length}:`);
  for (const s of skipped) console.log(`    - ${s}`);
}

await main();
