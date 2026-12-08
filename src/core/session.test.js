import test from 'node:test';
import assert from 'node:assert/strict';
import { unlockedSigns, unlockedLetters, spellableWords, metSigns, dueCardIds, loopContext, fingerspellUnlocked, lessonOfSign, cardIdsFor } from './session.js';
import { newCard } from './srs.js';

const pack = {
  lessons: [
    { id: 'l1', signs: ['a', 'b'], practice: ['learnNew'] },
    { id: 'l2', signs: ['b', 'c'], practice: ['fingerspell'] },
    { id: 'l3', signs: ['d'] },
  ],
};

test('unlocked signs come from started lessons only, in pack order', () => {
  assert.deepEqual(unlockedSigns(pack, { started: ['l2', 'l1'] }), ['a', 'b', 'c']);
  assert.deepEqual(unlockedSigns(pack, {}), []);
  assert.equal(fingerspellUnlocked(pack, { started: ['l1'] }), false);
  assert.equal(fingerspellUnlocked(pack, { started: ['l2'] }), true);
});

test('loop context counts due, new and met signs', () => {
  const now = 1_000_000;
  const cards = {
    'a|sign2meaning': newCard('a|sign2meaning', now - 1),
    'a|meaning2sign': newCard('a|meaning2sign', now + 99999),
    'd|sign2meaning': newCard('d|sign2meaning', now - 1), // lesson not started: ignored
  };
  assert.deepEqual(metSigns(cards).sort(), ['a', 'd']);
  assert.deepEqual(dueCardIds(cards, ['a', 'b'], now), ['a|sign2meaning']);
  const ctx = loopContext(pack, { cards, lessonState: { started: ['l1'] }, fingerspell: {} }, now);
  assert.deepEqual(ctx, { dueCount: 1, newAvailable: 1, fingerspellUnlocked: false, weakLetterCount: 0, quizPoolSize: 1, mirrorPoolSize: 0 });
});

test('helpers', () => {
  assert.equal(lessonOfSign(pack, 'b'), 'l1');
  assert.equal(lessonOfSign(pack, 'zz'), null);
  assert.deepEqual(cardIdsFor('x'), ['x|sign2meaning', 'x|meaning2sign']);
});

test('fingerspelling uses only the letters unlocked so far', () => {
  const p = {
    signs: [{ id: 'letter-a', letter: 'A' }, { id: 'letter-b', letter: 'B' }, { id: 'letter-c', letter: 'C' }, { id: 'hi' }],
    fingerspelling: { letters: { A: {}, B: {}, C: {} }, words: ['AB', 'CAB', 'BA', 'ABC'] },
    lessons: [
      { id: 'ab', signs: ['letter-a', 'letter-b'], practice: ['fingerspell'] },
      { id: 'c', signs: ['letter-c'], practice: ['fingerspell'] },
    ],
  };
  assert.deepEqual(unlockedLetters(p, { started: ['ab'] }), ['A', 'B']);
  assert.deepEqual(spellableWords(p, { started: ['ab'] }), ['AB', 'BA']);
  assert.deepEqual(spellableWords(p, { started: ['ab', 'c'] }), ['AB', 'CAB', 'BA', 'ABC']);
  assert.deepEqual(spellableWords(p, { started: [] }), ['AB', 'CAB', 'BA', 'ABC'], 'nothing fits yet: fall back to all words');
  // A pack without letter signs unlocks every letter with its fingerspelling lesson.
  const q = { ...p, signs: [{ id: 'hi' }] };
  assert.deepEqual(unlockedLetters(q, { started: [] }), []);
  assert.deepEqual(unlockedLetters(q, { started: ['c'] }), ['A', 'B', 'C']);
});
