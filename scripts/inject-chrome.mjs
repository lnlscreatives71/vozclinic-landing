// Gives the standalone pages in public/ the site's shared chrome.
//
// Each listed page carries three markers in its source HTML:
//   <!--vc:head-->    -> favicons, DM Sans preload, the main CSS bundle, css/vc-pages.css
//   <!--vc:header-->  -> the React TopBar, rendered to static HTML
//   <!--vc:footer-->  -> the React Footer and the WhatsApp launcher
// The copies in dist/ are filled in after the main build (vite copies public/
// to dist/; the SSR bundle and dist/index.html exist because build:server and
// prerender run first). The ES/EN toggle points at each page's translation.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// page -> its translation
const PAIRS = {
  'aviso-de-privacidad': 'privacy',
  terminos: 'terms',
  'agendar-demo': 'book-demo',
  recomienda: 'refer',
  'gracias-referido': 'thanks-referral',
};
const PAGES = Object.entries(PAIRS).flatMap(([es, en]) => [[es, en], [en, es]]);

const { renderChrome } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);
const MAIN_CSS = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"/.exec(
  await fs.readFile(path.join(dist, 'index.html'), 'utf-8'),
)?.[1];
if (!MAIN_CSS) throw new Error('inject-chrome: no main CSS bundle link found in dist/index.html');

const HEAD = `<link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${MAIN_CSS}">
  <link rel="stylesheet" href="/css/vc-pages.css">`;

function fill(html, marker, value, file) {
  const n = html.split(marker).length - 1;
  if (n !== 1) throw new Error(`inject-chrome: expected one ${marker} in ${file}, found ${n}`);
  return html.replace(marker, () => value);
}

for (const [page, other] of PAGES) {
  const file = path.join(dist, page, 'index.html');
  let html = await fs.readFile(file, 'utf-8');
  const lang = /<html lang="(es|en)"/.exec(html)?.[1];
  if (!lang) throw new Error(`inject-chrome: no <html lang="es|en"> in ${file}`);
  const self = `/${page}/`;
  const langHrefs = lang === 'es' ? { es: self, en: `/${other}/` } : { es: `/${other}/`, en: self };
  const c = renderChrome(lang, langHrefs);
  html = fill(html, '<!--vc:head-->', HEAD, file);
  // The top bar is absolutely positioned; the wrapper reserves its height.
  html = fill(html, '<!--vc:header-->', `<div class="relative h-20 sm:h-32">${c.header}</div>`, file);
  html = fill(html, '<!--vc:footer-->', `${c.footer}\n  ${c.whatsapp}`, file);
  await fs.writeFile(file, html, 'utf-8');
  console.log(`✓ Chrome: ${self} (${lang})`);
}
