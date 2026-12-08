// Spaced repetition (a simple SM-2 style scheduler).
//
// Plain words: every card has a "next due" time. If you remember it well,
// the gap before you see it again grows (1 day, ~4 days, ~10 days, ...).
// If you forget, it comes back in 10 minutes and the gap starts over.
//
// Each sign makes TWO cards, one per direction:
//   "<signId>|sign2meaning"  – watch the sign, recall the meaning
//   "<signId>|meaning2sign"  – read the meaning, produce the sign (self-check)

import { DAY, MINUTE } from './dates.js';

export const GRADES = ['again', 'hard', 'good', 'easy'];
export const DIRECTIONS = ['sign2meaning', 'meaning2sign'];

const MIN_EASE = 1.3;
const START_EASE = 2.5;
const MAX_INTERVAL_DAYS = 365;
const RELEARN_DELAY = 10 * MINUTE;

export function cardId(signId, direction) {
  if (!DIRECTIONS.includes(direction)) throw new Error(`Unknown direction: ${direction}`);
  return `${signId}|${direction}`;
}

export function parseCardId(id) {
  const i = id.lastIndexOf('|');
  return { signId: id.slice(0, i), direction: id.slice(i + 1) };
}

export function newCard(id, now) {
  return { id, ease: START_EASE, intervalDays: 0, reps: 0, lapses: 0, due: now, lastReview: null };
}

/**
 * Apply one review. Pure: returns a new card.
 * @param {object} card
 * @param {'again'|'hard'|'good'|'easy'} grade
 * @param {number} now  ms timestamp
 */
export function review(card, grade, now) {
  if (!GRADES.includes(grade)) throw new Error(`Unknown grade: ${grade}`);
  const c = { ...card, lastReview: now };

  if (grade === 'again') {
    c.lapses += 1;
    c.reps = 0;
    c.intervalDays = 0;
    c.ease = Math.max(MIN_EASE, c.ease - 0.2);
    c.due = now + RELEARN_DELAY;
    return c;
  }

  let interval;
  if (c.reps === 0) {
    interval = grade === 'easy' ? 3 : 1;
  } else if (c.reps === 1) {
    interval = grade === 'hard' ? 3 : grade === 'good' ? 4 : 7;
  } else {
    const base = Math.max(1, c.intervalDays);
    if (grade === 'hard') interval = base * 1.2;
    else if (grade === 'good') interval = base * c.ease;
    else interval = base * c.ease * 1.3;
    // Always move forward at least one day on a pass.
    interval = Math.max(base + 1, interval);
  }

  if (grade === 'hard') c.ease = Math.max(MIN_EASE, c.ease - 0.15);
  if (grade === 'easy') c.ease = c.ease + 0.15;

  c.intervalDays = Math.min(MAX_INTERVAL_DAYS, Math.round(interval));
  c.reps += 1;
  c.due = now + c.intervalDays * DAY;
  return c;
}

export function isDue(card, now) {
  return card.due <= now;
}

/**
 * Choose cards for a short session.
 * @param {Record<string, object>} cards  existing card states by id
 * @param {string[]} candidateIds  ids the learner has unlocked (in lesson order)
 * @param {number} now
 * @param {{maxReviews?: number, maxNew?: number}} opts
 * @returns {{reviews: string[], fresh: string[]}}  due reviews (most overdue first), then new ids
 */
export function pickSession(cards, candidateIds, now, { maxReviews = 20, maxNew = 5 } = {}) {
  const reviews = candidateIds
    .filter((id) => cards[id] && isDue(cards[id], now))
    .sort((a, b) => cards[a].due - cards[b].due)
    .slice(0, maxReviews);
  const fresh = candidateIds.filter((id) => !cards[id]).slice(0, maxNew);
  return { reviews, fresh };
}

export function countDue(cards, now) {
  let n = 0;
  for (const id in cards) if (isDue(cards[id], now)) n += 1;
  return n;
}

/** A card counts as "known" once its gap has grown to at least `minDays`. */
export function isKnown(card, minDays = 3) {
  return !!card && card.intervalDays >= minDays;
}
