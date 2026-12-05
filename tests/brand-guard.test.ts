import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scan } from '../scripts/check-brand.mjs';

// Every color must come from brand/tokens.css and every font must be DM Sans.
// Run `node scripts/check-brand.mjs` to see the findings with file and line.
test('no stray fonts or hex colors outside the brand tokens', () => {
  assert.deepEqual(scan(), []);
});
