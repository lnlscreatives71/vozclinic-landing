// Post-build prerender step: imports the SSR bundle, renders the React tree to
// a string per locale, and writes that string into the `<div id="root">`
// placeholder. The client hydrates that content on load (see main.tsx), so bots
// and AI crawlers see real body content while users get a fully interactive SPA.
//
// Two indexable routes are emitted:
//   /            -> Spanish (default + x-default)
//   /en/         -> English
// Each gets a localized <head> (lang, title, description, canonical, OG/Twitter,
// og:locale). Reciprocal hreflang alternates live in the source index.html and
// are therefore present on both pages.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clientDist = path.join(root, 'dist');
const serverDist = path.join(root, 'dist-server');

const template = await fs.readFile(path.join(clientDist, 'index.html'), 'utf-8');

const serverEntry = path.join(serverDist, 'entry-server.js');
const { render, faqJsonLd, renderById, featurePages } = await import(serverEntry);

const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: could not find "${placeholder}" in dist/index.html`);
}

// The FAQPage JSON-LD is generated per-locale from content.ts (never hardcoded
// in index.html) so it cannot drift from the rendered FAQ. swap() asserts the
// marker exists, so a template change fails loudly.
const FAQ_MARKER =
  '<!-- FAQPAGE_JSONLD: prerender injects a per-locale FAQPage here from content.ts (scripts/prerender.mjs) -->';
if (!template.includes(FAQ_MARKER)) {
  throw new Error(`prerender: could not find FAQ JSON-LD marker in dist/index.html`);
}

// Exact, asserted string swaps so a template change fails loudly instead of
// silently shipping a half-localized English page.
function swap(html, from, to) {
  if (!html.includes(from)) {
    throw new Error(`prerender: expected to find and replace:\n  ${from}`);
  }
  return html.replaceAll(from, to);
}

// English <head> overrides (the source template is Spanish).
const EN_HEAD = [
  ['<html lang="es">', '<html lang="en">'],
  [
    '<title>VozClinic: recepcionista virtual con IA bilingüe para clínicas</title>',
    '<title>Bilingual AI Receptionist for Dental & Medical Clinics | VozClinic</title>',
  ],
  [
    '<meta name="description" content="Recepcionista virtual con IA bilingüe para clínicas dentales y médicas. Contesta WhatsApp y llamadas 24/7 con la WhatsApp Business API oficial, agenda citas por WhatsApp y reactiva pacientes. Hecho en Tijuana." />',
    '<meta name="description" content="Bilingual AI receptionist and AI phone answering service for dental and medical clinics. Answers calls and WhatsApp 24/7, books appointments, sends reminders, and reactivates patients. Tijuana + San Diego." />',
  ],
  [
    '<link rel="canonical" href="https://www.vozclinic.com/" />',
    '<link rel="canonical" href="https://www.vozclinic.com/en/" />',
  ],
  [
    '<meta property="og:url" content="https://www.vozclinic.com/" />',
    '<meta property="og:url" content="https://www.vozclinic.com/en/" />',
  ],
  [
    '<meta property="og:title" content="Recepcionista virtual con IA bilingüe que nunca duerme | VozClinic" />',
    '<meta property="og:title" content="Bilingual AI Receptionist for Dental & Medical Clinics | VozClinic" />',
  ],
  [
    '<meta property="og:description" content="Sofía, tu recepcionista virtual con IA, contesta WhatsApp y llamadas en segundos, agenda citas y envía recordatorios en español e inglés, 24/7. Hecho en Tijuana para clínicas en Baja California." />',
    '<meta property="og:description" content="Sofía, the bilingual AI virtual receptionist for dental and medical clinics, answers calls and WhatsApp 24/7, books appointments, sends reminders, and reactivates patients. Built in Tijuana for cross-border clinics." />',
  ],
  [
    '<meta property="og:locale" content="es_MX" />',
    '<meta property="og:locale" content="en_US" />',
  ],
  [
    '<meta property="og:locale:alternate" content="en_US" />',
    '<meta property="og:locale:alternate" content="es_MX" />',
  ],
  [
    '<meta name="twitter:title" content="Recepcionista virtual con IA bilingüe que nunca duerme | VozClinic" />',
    '<meta name="twitter:title" content="Bilingual AI Receptionist for Dental & Medical Clinics | VozClinic" />',
  ],
  [
    '<meta name="twitter:description" content="Sofía, tu recepcionista virtual con IA, contesta WhatsApp y llamadas en segundos, agenda citas y envía recordatorios en español e inglés, 24/7." />',
    '<meta name="twitter:description" content="Sofía, the bilingual AI virtual receptionist for dental and medical clinics, answers calls and WhatsApp 24/7, books appointments, sends reminders, and reactivates patients." />',
  ],
];

// --- Spanish: dist/index.html (canonical default route) ---
const esBody = render('es');
await fs.writeFile(
  path.join(clientDist, 'index.html'),
  swap(template, FAQ_MARKER, faqJsonLd('es')).replace(placeholder, `<div id="root">${esBody}</div>`),
  'utf-8',
);
console.log(`✓ Prerendered / (es) — ${esBody.length} chars`);

// --- English: dist/en/index.html ---
let enTemplate = template;
for (const [from, to] of EN_HEAD) enTemplate = swap(enTemplate, from, to);
enTemplate = swap(enTemplate, FAQ_MARKER, faqJsonLd('en'));
const enBody = render('en');
await fs.mkdir(path.join(clientDist, 'en'), { recursive: true });
await fs.writeFile(
  path.join(clientDist, 'en', 'index.html'),
  enTemplate.replace(placeholder, `<div id="root">${enBody}</div>`),
  'utf-8',
);
console.log(`✓ Prerendered /en/ (en) — ${enBody.length} chars`);

// --- Feature pages: integrated React routes, prerendered per locale ----------
// Each page in the manifest is emitted at its ES and EN path with a localized
// <head> (title, description, canonical, reciprocal hreflang, OG/Twitter) and
// the SSR body swapped into #root. The client hydrates the matching route.
const SITE = 'https://www.vozclinic.com';
const escAttr = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function featureHtml(page, lang) {
  let html = template;
  const esUrl = SITE + page.path.es;
  const enUrl = SITE + page.path.en;
  const selfUrl = lang === 'es' ? esUrl : enUrl;
  const h = page.head[lang];

  if (lang === 'en') html = swap(html, '<html lang="es">', '<html lang="en">');
  html = swap(html, '<title>VozClinic: recepcionista virtual con IA bilingüe para clínicas</title>', `<title>${escAttr(h.title)}</title>`);
  html = swap(html, '<meta name="description" content="Recepcionista virtual con IA bilingüe para clínicas dentales y médicas. Contesta WhatsApp y llamadas 24/7 con la WhatsApp Business API oficial, agenda citas por WhatsApp y reactiva pacientes. Hecho en Tijuana." />', `<meta name="description" content="${escAttr(h.description)}" />`);
  html = swap(html, '<link rel="canonical" href="https://www.vozclinic.com/" />', `<link rel="canonical" href="${selfUrl}" />`);
  html = swap(html, '<link rel="alternate" hreflang="es" href="https://www.vozclinic.com/" />', `<link rel="alternate" hreflang="es" href="${esUrl}" />`);
  html = swap(html, '<link rel="alternate" hreflang="en" href="https://www.vozclinic.com/en/" />', `<link rel="alternate" hreflang="en" href="${enUrl}" />`);
  html = swap(html, '<link rel="alternate" hreflang="x-default" href="https://www.vozclinic.com/" />', `<link rel="alternate" hreflang="x-default" href="${esUrl}" />`);
  html = swap(html, '<meta property="og:url" content="https://www.vozclinic.com/" />', `<meta property="og:url" content="${selfUrl}" />`);
  html = swap(html, '<meta property="og:title" content="Recepcionista virtual con IA bilingüe que nunca duerme | VozClinic" />', `<meta property="og:title" content="${escAttr(h.title)}" />`);
  html = swap(html, '<meta property="og:description" content="Sofía, tu recepcionista virtual con IA, contesta WhatsApp y llamadas en segundos, agenda citas y envía recordatorios en español e inglés, 24/7. Hecho en Tijuana para clínicas en Baja California." />', `<meta property="og:description" content="${escAttr(h.description)}" />`);
  html = swap(html, '<meta name="twitter:title" content="Recepcionista virtual con IA bilingüe que nunca duerme | VozClinic" />', `<meta name="twitter:title" content="${escAttr(h.title)}" />`);
  html = swap(html, '<meta name="twitter:description" content="Sofía, tu recepcionista virtual con IA, contesta WhatsApp y llamadas en segundos, agenda citas y envía recordatorios en español e inglés, 24/7." />', `<meta name="twitter:description" content="${escAttr(h.description)}" />`);
  if (lang === 'en') {
    html = swap(html, '<meta property="og:locale" content="es_MX" />', '<meta property="og:locale" content="en_US" />');
    html = swap(html, '<meta property="og:locale:alternate" content="en_US" />', '<meta property="og:locale:alternate" content="es_MX" />');
  }
  // Feature pages carry no FAQPage JSON-LD.
  html = swap(html, FAQ_MARKER, '');
  return html.replace(placeholder, `<div id="root">${renderById(page.id, lang)}</div>`);
}

for (const page of featurePages) {
  for (const lang of ['es', 'en']) {
    const rel = page.path[lang].replace(/^\/+/, '').replace(/\/+$/, '');
    const outPath = path.join(clientDist, rel, 'index.html');
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    const html = featureHtml(page, lang);
    // Guard: the header's language toggle (desktop and mobile menu) must link
    // to this page's own translation, not to the home pages.
    const other = lang === 'es' ? 'en' : 'es';
    const toggle = `href="${page.path[other]}" hrefLang="${other}"`;
    const toggles = html.split(toggle).length - 1;
    if (toggles < 2) {
      throw new Error(
        `/${rel}/ (${lang}): expected the desktop and mobile language toggles to link to ${page.path[other]}, found ${toggles}`,
      );
    }
    await fs.writeFile(outPath, html, 'utf-8');
    console.log(`✓ Prerendered /${rel}/ (${lang})`);
  }
}
