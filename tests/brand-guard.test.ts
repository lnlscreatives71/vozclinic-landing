import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scan, scanText } from '../scripts/check-brand.mjs';

// Every color must come from brand/tokens.css and every font must be DM Sans.
// Run `node scripts/check-brand.mjs` to see the findings with file and line.
test('no stray fonts or hex colors outside the brand tokens', () => {
  assert.deepEqual(scan(), []);
});

const flags = (text: string) => scanText('x.css', text).length > 0;

test('catches off-brand colors at every hex length', () => {
  for (const c of ['#123', '#1234', '#123456', '#12345678']) assert.ok(flags(`a{color:${c}}`), c);
});

test('accepts brand tokens, including with alpha', () => {
  for (const c of ['#008080', '#00808080', '#FFF', '#ffff']) assert.ok(!flags(`a{color:${c}}`), c);
  assert.ok(!flags('<a href="#faq">&#039;</a>'));
});

test('catches off-brand fonts in every declaration form', () => {
  assert.ok(flags('a{font-family:\n  Inter, sans-serif;}'), 'multi-line font-family');
  assert.ok(flags('a{font: 700 16px/1.4 "Inter", sans-serif}'), 'font shorthand');
  assert.ok(flags('<p style="font-family: Geist">x</p>'), 'inline style');
  assert.ok(
    flags('<p style="font-family: DM Sans">ok</p>\n<p style="font-family: Inter">bad</p>'),
    'off-brand style after an allowed one',
  );
  assert.ok(flags("<p style=\"font-family: 'DM Sans', Inter\">x</p>"), 'quoted family then off-brand');
  assert.ok(flags('const s = { fontFamily: "Syne" };'), 'fontFamily');
  assert.ok(flags('<b className="font-[Inter]">'), 'Tailwind font-[…]');
  assert.ok(flags('<link href="https://fonts.googleapis.com/css2?family=Inter">'), 'Google Fonts');
});

test('accepts DM Sans, tokens and keywords', () => {
  assert.ok(!flags('a{font-family:\n  "DM Sans", system-ui, sans-serif;}'));
  assert.ok(!flags('a{font: 700 16px/1.4 var(--vc-font-body)}'));
  assert.ok(!flags('a{font: inherit}'));
  assert.ok(!flags('<b className="font-[600]">'));
});
