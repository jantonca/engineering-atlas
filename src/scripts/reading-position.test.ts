import test from 'node:test';
import assert from 'node:assert/strict';
import { stepProgress } from './reading-position.ts';

test('return to the middle of the selected step, including short final steps', () => {
  const starts = [0, .12, .52, .78, .89];
  assert.equal(stepProgress(0, 5, starts), .06);
  assert.equal(stepProgress(2, 5, starts), .65);
  assert.ok(Math.abs(stepProgress(4, 5, starts) - .945) < 1e-10);
  assert.equal(stepProgress(4, 5), .9);
});
