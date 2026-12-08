import test from 'node:test';
import assert from 'node:assert/strict';
import { makeQuestion, signAccuracy } from './quiz.js';
import { makeRng } from './rng.js';

const meanings = { a: 'tea', b: 'water', c: 'food', d: 'tea', e: 'milk' };
const meaningOf = (id) => meanings[id];

test('four distinct meanings, answer included, never two with the same meaning', () => {
  const rng = makeRng(5);
  for (let i = 0; i < 50; i++) {
    const q = makeQuestion('a', ['a', 'b', 'c', 'd', 'e'], meaningOf, rng);
    assert.equal(q.choices.length, 4);
    assert.ok(q.choices.includes('a'));
    assert.ok(!q.choices.includes('d')); // 'd' also means tea
    assert.equal(new Set(q.choices.map(meaningOf)).size, 4);
  }
});

test('not enough signs yet -> null', () => {
  assert.equal(makeQuestion('a', ['a', 'b', 'd'], meaningOf, makeRng(1)), null);
});

test('signAccuracy uses the last N answers for that sign', () => {
  const log = [{ signId: 'a', correct: false }, { signId: 'a', correct: true }, { signId: 'b', correct: false }, { signId: 'a', correct: true }];
  assert.equal(signAccuracy(log, 'a', 2), 1);
  assert.equal(signAccuracy(log, 'a', 3), 2 / 3);
  assert.equal(signAccuracy(log, 'z'), null);
});
