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
  canales: 'channels',
  afiliados: 'affiliates',
  'terminos-afiliados': 'affiliate-terms',
};
// Each entry: source page in dist/, where to write it, its language, and
// whether it uses the shared css/vc-pages.css (the 7b pages keep their own
// scoped inline styles under .vc-doc instead).
const PAGES = Object.entries(PAIRS).flatMap(([es, en]) => [
  { src: es, out: es, hrefs: { es: `/${es}/`, en: `/${en}/` } },
  { src: en, out: en, hrefs: { es: `/${es}/`, en: `/${en}/` } },
]);
// The calculator is one bilingual page: its script picks the language from
// the URL. /en/calculadora/ gets its own copy so the chrome is in English.
const CALC = { es: '/calculadora/', en: '/en/calculadora/' };
PAGES.push(
  { src: 'calculadora', out: 'calculadora', hrefs: CALC },
  { src: 'calculadora', out: 'en/calculadora', lang: 'en', hrefs: CALC },
);
const OWN_CSS = new Set(['canales', 'channels', 'afiliados', 'affiliates', 'terminos-afiliados', 'affiliate-terms', 'calculadora']);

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
  <link rel="stylesheet" href="${MAIN_CSS}">`;
const PAGES_CSS = '\n  <link rel="stylesheet" href="/css/vc-pages.css">';

function fill(html, marker, value, file) {
  const n = html.split(marker).length - 1;
  if (n !== 1) throw new Error(`inject-chrome: expected one ${marker} in ${file}, found ${n}`);
  return html.replace(marker, () => value);
}

// Read every source first: the calculator's English copy comes from the
// same file as the Spanish one, which is rewritten in place.
const sources = new Map();
for (const { src } of PAGES) {
  if (!sources.has(src)) sources.set(src, await fs.readFile(path.join(dist, src, 'index.html'), 'utf-8'));
}

for (const { src, out, lang: forceLang, hrefs } of PAGES) {
  const file = path.join(dist, out, 'index.html');
  let html = sources.get(src);
  if (forceLang) html = html.replace(/<html lang="(es|en)"/, `<html lang="${forceLang}"`);
  const lang = /<html lang="(es|en)"/.exec(html)?.[1];
  if (!lang) throw new Error(`inject-chrome: no <html lang="es|en"> in ${file}`);
  const c = renderChrome(lang, hrefs);
  html = fill(html, '<!--vc:head-->', OWN_CSS.has(src) ? HEAD : HEAD + PAGES_CSS, file);
  // The top bar is absolutely positioned; the wrapper reserves its height.
  html = fill(html, '<!--vc:header-->', `<div class="relative h-20 sm:h-32">${c.header}</div>`, file);
  html = fill(html, '<!--vc:footer-->', `${c.footer}\n  ${c.whatsapp}`, file);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html, 'utf-8');
  console.log(`✓ Chrome: /${out}/ (${lang})`);
}
