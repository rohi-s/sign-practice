import test from 'node:test';
import assert from 'node:assert/strict';
import { newDrillState, afterWord, scoreAnswer, updateLetterStats, weakness, weakestLetters, pickWord, timeline, normalize, lettersPerSecond, SPEED } from './fingerspell.js';
import { makeRng } from './rng.js';

test('two right in a row speeds up; a miss slows down; limits hold', () => {
  let s = newDrillState();
  s = afterWord(s, true);
  assert.equal(s.msPerLetter, 1000);
  s = afterWord(s, true);
  assert.equal(s.msPerLetter, 880);
  s = afterWord(s, false);
  assert.equal(s.msPerLetter, 1012);
  let fast = newDrillState(SPEED.min);
  fast = afterWord(afterWord(fast, true), true);
  assert.equal(fast.msPerLetter, SPEED.min);
  let slow = newDrillState(SPEED.max);
  assert.equal(afterWord(slow, false).msPerLetter, SPEED.max);
  assert.equal(lettersPerSecond(500), 2);
});

test('scoring ignores case/spaces and finds which letters were missed', () => {
  assert.equal(normalize(' de-lhi '), 'DELHI');
  const ok = scoreAnswer('delhi', 'DELHI');
  assert.equal(ok.correct, true);
  assert.deepEqual(ok.missed, []);
  const dropped = scoreAnswer('DELHI', 'DEHI'); // missed L
  assert.equal(dropped.correct, false);
  assert.deepEqual(dropped.missed, [2]);
  const swapped = scoreAnswer('CAT', 'CUT');
  assert.deepEqual(swapped.missed, [1]);
  const empty = scoreAnswer('CAT', '');
  assert.deepEqual(empty.missed, [0, 1, 2]);
});

test('letter stats feed weakness, weakest first', () => {
  let st = {};
  for (let i = 0; i < 4; i++) st = updateLetterStats(st, scoreAnswer('MN', 'M').perLetter);
  st = updateLetterStats(st, scoreAnswer('AB', 'AB').perLetter);
  assert.deepEqual(st.N, { seen: 4, missed: 4 });
  assert.ok(weakness(st, 'N') > weakness(st, 'M'));
  assert.deepEqual(weakestLetters(st, 3, 3), ['N']);
});

test('pickWord prefers words with weak letters and skips recent ones', () => {
  const stats = { Q: { seen: 20, missed: 18 } };
  const words = ['CAT', 'DOG', 'QUIZ'];
  const rng = makeRng(1);
  let quiz = 0;
  for (let i = 0; i < 300; i++) if (pickWord(words, stats, rng) === 'QUIZ') quiz++;
  assert.ok(quiz > 150, `QUIZ picked ${quiz}/300`);
  for (let i = 0; i < 50; i++) assert.notEqual(pickWord(words, stats, rng, { recent: ['quiz'] }), 'QUIZ');
  assert.equal(pickWord(['CAT'], {}, rng, { recent: ['CAT'] }), 'CAT'); // falls back rather than nothing
  assert.equal(pickWord([], {}, rng), null);
});

test('timeline gives each letter its time and flags repeated letters', () => {
  const t = timeline('ALL', 1000);
  assert.deepEqual(t.steps.map((s) => [s.letter, s.start, s.repeat]), [['A', 0, false], ['L', 1150, false], ['L', 2300, true]]);
  assert.equal(t.totalMs, 3300);
});
