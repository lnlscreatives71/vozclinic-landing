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
import { join, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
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

// Normalizes #RGB, #RGBA, #RRGGBB and #RRGGBBAA to #RRGGBB. Alpha is ignored:
// a token at any opacity is still that token.
function expandHex(h) {
  let v = h.slice(1).toUpperCase();
  if (v.length <= 4) v = [...v].map((c) => c + c).join('');
  return '#' + v.slice(0, 6);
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
// non-& character before the # and 3, 4, 6 or 8 hex digits after it.
const HEX = /(^|[^\w&/=?])(#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4}))(?![0-9a-zA-Z_-])/g;
// Matched against the whole file, so a value that starts on the next line is
// still read. A value stops at ; } < > or an unquoted quote mark, so one
// inline style can't swallow the next element's. Groups: font-family, fontFamily (JS), font-[…] (Tailwind),
// font shorthand.
const FONT_DECL = /font-family\s*:\s*((?:"[^"\n]*"|'[^'\n]*'|[^;}"'<>`])+)|fontFamily\s*:\s*['"`]([^'"`]+)['"`]|\bfont-\[([^\]\s]+)\]|(?<![\w-])font\s*:\s*((?:"[^"\n]*"|'[^'\n]*'|[^;}"'<>`])+)/g;

// The family list of a `font` shorthand is everything after the size
// (`700 16px/1.4 "DM Sans", sans-serif`). Keywords like inherit have none.
function shorthandFamilies(v) {
  const m = v.match(/^.*?[\d.]+(?:px|r?em|%|pt|vh|vw|ch)(?:\s*\/\s*[\d.]+[a-z%]*)?\s+(.+)$/s);
  return m ? m[1] : '';
}
const GOOGLE_FONTS = /fonts\.(googleapis|gstatic)\.com/;

function badFonts(list) {
  return list
    .split(/["']\s*>|</)[0]
    .split(',')
    .map((f) => f.replace(/!important/, '').replace(/["'`>]/g, '').trim())
    .filter((f) => f && !/^[\d.]+$/.test(f) && !f.startsWith('var(') && !ALLOWED_FONT_WORDS.has(f.toLowerCase()));
}

// Findings for one file's text. Exported so tests can feed examples.
export function scanText(file, text, allowed = tokenHexes()) {
  const findings = [];
    const lines = text.split('\n');
    const starts = [0];
    for (let k = 0; k < text.length; k++) if (text[k] === '\n') starts.push(k + 1);
    const lineOf = (idx) => {
      let lo = 0, hi = starts.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= idx) lo = mid; else hi = mid - 1; }
      return lo;
    };
    const optedOut = (i) => lines[i].includes('brand-guard: allow');
    lines.forEach((line, i) => {
      if (optedOut(i)) return;
      const at = `${file}:${i + 1}`;
      for (const m of line.matchAll(HEX)) {
        if (!allowed.has(expandHex(m[2]))) findings.push(`${at}  color ${m[2]} is not a brand token`);
      }
      if (GOOGLE_FONTS.test(line)) findings.push(`${at}  Google Fonts link (fonts are self-hosted)`);
    });
    for (const m of text.matchAll(FONT_DECL)) {
      const i = lineOf(m.index);
      if (optedOut(i)) continue;
      const list = m[4] !== undefined ? shorthandFamilies(m[4]) : m[1] ?? m[2] ?? m[3];
      const bad = badFonts(list.replace(/_/g, ' ').replace(/\s+/g, ' '));
      if (bad.length) findings.push(`${file}:${i + 1}  font ${bad.join(', ')} is not DM Sans`);
    }
  return findings;
}

export function scan() {
  const allowed = tokenHexes();
  const files = [];
  for (const d of SCAN_DIRS) walk(d, files);
  return files.flatMap((file) => scanText(file, readFileSync(join(ROOT, file), 'utf8'), allowed));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const findings = scan();
  if (findings.length) {
    console.error(`Brand guard: ${findings.length} finding(s)\n` + findings.map((f) => '  ' + f).join('\n'));
    console.error('\nUse a token from brand/tokens.css (or a Tailwind class built on one).');
    process.exit(1);
  }
  console.log('Brand guard: no stray fonts or colors.');
}
