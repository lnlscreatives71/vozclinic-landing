#!/usr/bin/env node
/* Brand guard: fails when a source file uses a font or a hex color that is
   not part of the VozClinic design system.

   Colors: every hex color must be one of the values defined in
   brand/tokens.css (compared case-insensitively, 3-digit forms expanded).
   Fonts: every font-family / fontFamily / Google Fonts link must name only
   DM Sans, a var(--…) token, or the generic system fallbacks.

   Files that are allowed to hold raw values (the token file itself, vendor
   code, generated assets) are listed in SKIP. A single line can opt out with
   the comment `brand-guard: allow` plus a reason, for third-party marks.

   Run: node scripts/check-brand.mjs   (exit 1 on any finding) */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SCAN_DIRS = ['src', 'public', 'scripts', 'brand', 'content', 'index.html'];
const EXTS = new Set(['.ts', '.tsx', '.css', '.html', '.mjs', '.js', '.md']);

// Paths (relative to the repo root) the guard does not read.
const SKIP = [
  'brand/tokens.css', // the source of truth
  'brand/fonts.css', // @font-face for DM Sans
  'scripts/check-brand.mjs', // this file
  'public/fonts/',
  'src/components/agents-ui/', // vendored LiveKit UI (shader colors)
  'src/hooks/agents-ui/',
  'public/google1d7a272090cfb0bb.html', // Search Console verification
];

const ALLOWED_FONT_WORDS = new Set([
  'dm sans', 'system-ui', '-apple-system', 'blinkmacsystemfont', 'segoe ui',
  'helvetica neue', 'helvetica', 'arial', 'sans-serif', 'serif', 'monospace',
  'ui-monospace', 'sfmono-regular', 'menlo', 'monaco', 'consolas', 'courier new',
  'inherit', 'initial', 'unset', 'apple color emoji', 'segoe ui emoji',
  'segoe ui symbol', 'noto color emoji',
]);

function expandHex(h) {
  const v = h.slice(1).toUpperCase();
  return '#' + (v.length === 3 ? [...v].map((c) => c + c).join('') : v);
}

function tokenHexes() {
  const css = readFileSync(join(ROOT, 'brand/tokens.css'), 'utf8');
  return new Set([...css.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)].map((m) => expandHex(m[0])));
}

function walk(p, out) {
  const abs = join(ROOT, p);
  let st;
  try { st = statSync(abs); } catch { return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(abs)) walk(join(p, name), out);
  } else if (EXTS.has(extname(p)) && !SKIP.some((s) => p === s || p.startsWith(s))) {
    out.push(p);
  }
}

// Hex colors only in places a color can appear; skips URL fragments
// (href="#faq") and HTML entities (&#039;) by requiring a non-word,
// non-& character before the # and exactly 3 or 6 hex digits after it.
const HEX = /(^|[^\w&/=?])(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g;
const FONT_DECL = /font-family\s*:\s*([^;}\n]+)|fontFamily\s*:\s*['"`]([^'"`]+)['"`]|\bfont-\[([^\]]+)\]/g;
const GOOGLE_FONTS = /fonts\.(googleapis|gstatic)\.com/;

function badFonts(list) {
  return list
    .split(/["']\s*>|</)[0]
    .split(',')
    .map((f) => f.replace(/!important/, '').replace(/["'`>]/g, '').trim())
    .filter((f) => f && !/^[\d.]+$/.test(f) && !f.startsWith('var(') && !ALLOWED_FONT_WORDS.has(f.toLowerCase()));
}

export function scan() {
  const allowed = tokenHexes();
  const files = [];
  for (const d of SCAN_DIRS) walk(d, files);
  const findings = [];
  for (const file of files) {
    const lines = readFileSync(join(ROOT, file), 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (line.includes('brand-guard: allow')) return;
      const at = `${file}:${i + 1}`;
      for (const m of line.matchAll(HEX)) {
        if (!allowed.has(expandHex(m[2]))) findings.push(`${at}  color ${m[2]} is not a brand token`);
      }
      for (const m of line.matchAll(FONT_DECL)) {
        const bad = badFonts((m[1] ?? m[2] ?? m[3]).replace(/_/g, ' '));
        if (bad.length) findings.push(`${at}  font ${bad.join(', ')} is not DM Sans`);
      }
      if (GOOGLE_FONTS.test(line)) findings.push(`${at}  Google Fonts link (fonts are self-hosted)`);
    });
  }
  return findings;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const findings = scan();
  if (findings.length) {
    console.error(`Brand guard: ${findings.length} finding(s)\n` + findings.map((f) => '  ' + f).join('\n'));
    console.error('\nUse a token from brand/tokens.css (or a Tailwind class built on one).');
    process.exit(1);
  }
  console.log('Brand guard: no stray fonts or colors.');
}
