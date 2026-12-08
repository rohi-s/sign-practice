import test from 'node:test';
import assert from 'node:assert/strict';
import { focusCandidates, nextFocus, newLoop, startRound, finishRound, loopSummary } from './practiceLoop.js';
import { makeRng } from './rng.js';

const rich = { dueCount: 10, newAvailable: 5, fingerspellUnlocked: true, weakLetterCount: 2, quizPoolSize: 10, mirrorPoolSize: 10 };

test('nothing unlocked yet -> no round', () => {
  const { round } = startRound(newLoop(), {}, makeRng(1), 0);
  assert.equal(round, null);
});

test('only one focus possible -> it may repeat', () => {
  const c = focusCandidates({ fingerspellUnlocked: true });
  assert.equal(nextFocus(c, ['fingerspell'], makeRng(1)), 'fingerspell');
});

test('never the same focus twice in a row when there is a choice', () => {
  const rng = makeRng(42);
  let loop = newLoop();
  for (let i = 0; i < 200; i++) {
    const r = startRound(loop, rich, rng, i * 1000);
    loop = finishRound(r.loop, { right: 1, total: 1 }, i * 1000 + 500);
  }
  for (let i = 1; i < loop.rounds.length; i++) assert.notEqual(loop.rounds[i].kind, loop.rounds[i - 1].kind);
  const kinds = new Set(loop.rounds.map((r) => r.kind));
  assert.equal(kinds.size, 5, 'all five focuses appear');
});

test('many due cards -> review comes up more; nothing due -> never review', () => {
  const rng = makeRng(7);
  const count = (ctx) => {
    let n = 0;
    for (let i = 0; i < 1000; i++) if (nextFocus(focusCandidates(ctx), ['mirror'], rng) === 'review') n++;
    return n;
  };
  assert.ok(count({ ...rich, dueCount: 40 }) > count({ ...rich, dueCount: 1 }));
  assert.equal(count({ ...rich, dueCount: 0 }), 0);
});

test('finishRound records time spent once; summary adds up', () => {
  let { loop } = startRound(newLoop({ roundSeconds: 90 }), rich, makeRng(3), 0);
  assert.equal(loop.rounds[0].seconds, 90);
  loop = finishRound(loop, { right: 3, total: 4 }, 95_000);
  const again = finishRound(loop, { right: 0, total: 0 }, 200_000);
  assert.equal(again, loop);
  assert.deepEqual(loopSummary(loop), { rounds: 1, seconds: 95, kinds: { [loop.rounds[0].kind]: 1 } });
});
