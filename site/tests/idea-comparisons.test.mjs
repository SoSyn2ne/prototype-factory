import assert from 'node:assert/strict';
import test from 'node:test';
import { ideaComparison } from '../lib/idea-comparisons.ts';

const example = (slot, input) => ideaComparison('2026-12-24-p00' + slot, input);
const values = (slot, input) => example(slot, input).rows.map(([, value]) => value);

test('all eight cards start at the same values as their sliders', () => {
  const expected = [[4, 2], [8, 12], [20, 18], [1, 2], [100, 80], [27, 22], [18, 16], [8, 4]];
  expected.forEach((row, index) => {
    const slot = index + 1;
    const { control } = example(slot);
    assert.deepEqual(values(slot), row);
    assert.deepEqual(values(slot, control.initial), row);
    for (let i = control.min; i <= control.max; i++) {
      assert.ok(values(slot, i).every(n => Number.isFinite(n) && n >= 0));
    }
  });
  assert.equal(ideaComparison('unrelated'), undefined);
});

test('ties, stamp exchanges, and shifted bookings conserve the total', () => {
  assert.match(example(1, 3).headline, /동점/);
  assert.deepEqual(values(2, 2), [10, 10]);
  for (const [slot, total] of [[1, 6], [2, 20], [8, 12]]) {
    for (let i = 0; i <= example(slot).control.max; i++) {
      assert.equal(values(slot, i).reduce((a, b) => a + b), total);
    }
  }
  assert.deepEqual(values(8, 2), [6, 6]);
});

test('workshop measurements round only the displayed length', () => {
  assert.deepEqual(values(3, 10), [11.1, 10]);
  assert.deepEqual(values(5, 20), [100, 100]);
  assert.deepEqual(values(5, 15), [100, 133.3]);
});

test('captions keep all words, queues include the last team and full stickers fit', () => {
  assert.deepEqual(values(4, 4), [1, 2]);
  assert.match(example(4, 4).note, /오늘은 우리 같이 골목을\n걸어 볼까/);
  assert.deepEqual(values(6, 9), [27, 27]);
  assert.match(example(6, 10).headline, /지금 줄이 1분/);
  assert.deepEqual(values(7, 61), [12, 16]);
  assert.match(example(7, 61).headline, /7장/);
});
