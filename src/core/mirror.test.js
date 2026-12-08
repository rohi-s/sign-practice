import test from 'node:test';
import assert from 'node:assert/strict';
import { lastRatings, mirrorNeed, pickMirrorSigns, mirrorSummary, thenAndNow, countBySign } from './mirror.js';
import { makeRng } from './rng.js';
import { DAY } from './dates.js';

const now = 100 * DAY;
const log = [
  { signId: 'a', rating: 'notYet', at: now - 3 * DAY },
  { signId: 'a', rating: 'matched', at: now - DAY },
  { signId: 'b', rating: 'notYet', at: now - DAY },
  { signId: 'c', rating: 'close', at: now - DAY },
];

test('lastRatings keeps the latest rating per sign', () => {
  const l = lastRatings(log);
  assert.equal(l.a.rating, 'matched');
  assert.equal(l.b.rating, 'notYet');
});

test('need: never mirrored > not yet > close > matched; matched comes back with time', () => {
  const l = lastRatings(log);
  const never = mirrorNeed(undefined, now);
  assert.ok(never > mirrorNeed(l.b, now));
  assert.ok(mirrorNeed(l.b, now) > mirrorNeed(l.c, now));
  assert.ok(mirrorNeed(l.c, now) > mirrorNeed(l.a, now));
  assert.ok(mirrorNeed(l.a, now + 10 * DAY) > mirrorNeed(l.a, now));
});

test('pickMirrorSigns: distinct signs, no more than asked, hard signs come up more', () => {
  const rng = makeRng(3);
  const picks = pickMirrorSigns(['a', 'b', 'c', 'd', 'a'], log, rng, 3, now);
  assert.equal(picks.length, 3);
  assert.equal(new Set(picks).size, 3);
  assert.deepEqual(pickMirrorSigns(['a'], log, rng, 4, now), ['a']);
  assert.deepEqual(pickMirrorSigns([], log, rng, 4, now), []);
  let firstIsA = 0;
  const r2 = makeRng(9);
  for (let i = 0; i < 400; i++) if (pickMirrorSigns(['a', 'b'], log, r2, 1, now)[0] === 'a') firstIsA++;
  assert.ok(firstIsA < 160, `matched sign picked first ${firstIsA}/400 times`);
});

test('summary and recordings helpers', () => {
  assert.deepEqual(mirrorSummary(log), { signs: 3, matched: 1, attempts: 4 });
  const clips = [
    { id: 2, signId: 'a', at: 20 },
    { id: 1, signId: 'a', at: 10 },
    { id: 3, signId: 'b', at: 30 },
  ];
  const tn = thenAndNow(clips.filter((c) => c.signId === 'a'));
  assert.equal(tn.first.id, 1);
  assert.equal(tn.latest.id, 2);
  assert.equal(thenAndNow([clips[2]]).latest, null);
  assert.deepEqual(countBySign(clips), { a: 2, b: 1 });
});
