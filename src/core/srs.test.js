import test from 'node:test';
import assert from 'node:assert/strict';
import { newCard, review, cardId, parseCardId, pickSession, countDue, isKnown } from './srs.js';
import { DAY, MINUTE } from './dates.js';

const T0 = Date.UTC(2026, 11, 7, 10);

test('card ids round-trip, both directions', () => {
  assert.equal(cardId('hello', 'sign2meaning'), 'hello|sign2meaning');
  assert.deepEqual(parseCardId('thank-you|meaning2sign'), { signId: 'thank-you', direction: 'meaning2sign' });
  assert.throws(() => cardId('x', 'sideways'));
});

test('good reviews grow the gap: 1 day, 4 days, then x ease', () => {
  let c = newCard('a|sign2meaning', T0);
  c = review(c, 'good', T0);
  assert.equal(c.intervalDays, 1);
  assert.equal(c.due, T0 + DAY);
  c = review(c, 'good', c.due);
  assert.equal(c.intervalDays, 4);
  c = review(c, 'good', c.due);
  assert.equal(c.intervalDays, 10); // 4 * 2.5
});

test('again resets and brings the card back in 10 minutes', () => {
  let c = review(review(newCard('a', T0), 'good', T0), 'good', T0 + DAY);
  c = review(c, 'again', T0 + 5 * DAY);
  assert.equal(c.reps, 0);
  assert.equal(c.lapses, 1);
  assert.equal(c.due, T0 + 5 * DAY + 10 * MINUTE);
  assert.ok(c.ease < 2.5);
});

test('ease never drops below 1.3, and hard still moves forward', () => {
  let c = newCard('a', T0);
  for (let i = 0; i < 20; i++) c = review(c, 'again', T0);
  assert.equal(c.ease, 1.3);
  c = review(review(review(c, 'good', T0), 'good', T0), 'good', T0);
  const before = c.intervalDays;
  c = review(c, 'hard', T0);
  assert.ok(c.intervalDays > before);
});

test('review is pure and rejects unknown grades', () => {
  const c = newCard('a', T0);
  review(c, 'easy', T0);
  assert.equal(c.reps, 0);
  assert.throws(() => review(c, 'meh', T0));
});

test('pickSession: most overdue first, new cards in lesson order, limits respected', () => {
  const cards = {
    a: { ...newCard('a', T0), due: T0 - 2 * DAY },
    b: { ...newCard('b', T0), due: T0 - 5 * DAY },
    c: { ...newCard('c', T0), due: T0 + DAY },
  };
  const s = pickSession(cards, ['a', 'b', 'c', 'd', 'e', 'f'], T0, { maxReviews: 5, maxNew: 2 });
  assert.deepEqual(s.reviews, ['b', 'a']);
  assert.deepEqual(s.fresh, ['d', 'e']);
  assert.equal(countDue(cards, T0), 2);
});

test('isKnown needs a gap of at least minDays', () => {
  assert.equal(isKnown(undefined), false);
  assert.equal(isKnown({ intervalDays: 2 }), false);
  assert.equal(isKnown({ intervalDays: 4 }), true);
});
