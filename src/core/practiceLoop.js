// The practice loop: short rounds, each with a fresh focus.
//
// Plain words: press "Practise" and the app keeps handing you 2-minute rounds.
// Each round picks ONE focus (review due cards, learn a few new signs,
// fingerspelling, watch-and-choose, mirror). It prefers what you need most
// (lots of cards due -> more reviews; weak letters -> more fingerspelling)
// and avoids giving you the same focus twice in a row.

import { weightedPick } from './rng.js';

export const FOCUS = Object.freeze({
  review: { label: 'Review due signs', hint: 'Flashcards that are due today.' },
  learnNew: { label: 'Learn new signs', hint: 'A few new signs from your current lesson.' },
  fingerspell: { label: 'Fingerspelling', hint: 'Read words spelled letter by letter, getting faster.' },
  watchChoose: { label: 'Watch and choose', hint: 'Watch a sign, pick its meaning.' },
  mirror: { label: 'Mirror', hint: 'Copy the reference beside your own camera, then mark yourself.' },
});

/**
 * Turn the learner's current situation into weighted focus candidates.
 * @param {{
 *   dueCount?: number,          // flashcards due now
 *   newAvailable?: number,      // unlocked signs not yet studied
 *   fingerspellUnlocked?: boolean,
 *   weakLetterCount?: number,   // letters often missed
 *   quizPoolSize?: number,      // signs you've met (needed for 4 choices)
 *   mirrorPoolSize?: number,    // signs with a reference you can copy
 * }} ctx
 */
export function focusCandidates(ctx) {
  const {
    dueCount = 0,
    newAvailable = 0,
    fingerspellUnlocked = false,
    weakLetterCount = 0,
    quizPoolSize = 0,
    mirrorPoolSize = 0,
  } = ctx;
  return [
    { kind: 'review', weight: dueCount > 0 ? 2 + Math.min(dueCount, 30) / 5 : 0 },
    // Don't pile on new signs when lots of reviews are waiting.
    { kind: 'learnNew', weight: newAvailable > 0 ? (dueCount > 30 ? 0.3 : 1.5) : 0 },
    { kind: 'fingerspell', weight: fingerspellUnlocked ? 1.5 + Math.min(weakLetterCount, 5) * 0.4 : 0 },
    { kind: 'watchChoose', weight: quizPoolSize >= 4 ? 1 : 0 },
    { kind: 'mirror', weight: mirrorPoolSize > 0 ? 1 : 0 },
  ];
}

/**
 * Pick the next focus. Same as last round -> strongly avoided (only chosen if
 * nothing else is possible). Seen in the last 3 rounds -> halved.
 * @returns {string|null} focus kind, or null if nothing is available yet
 */
export function nextFocus(candidates, recentKinds, rng) {
  const last = recentKinds[recentKinds.length - 1];
  const lastFew = new Set(recentKinds.slice(-3));
  const available = candidates.filter((c) => c.weight > 0);
  if (available.length === 0) return null;
  if (available.length === 1) return available[0].kind;
  const adjusted = available
    .filter((c) => c.kind !== last)
    .map((c) => ({ kind: c.kind, weight: lastFew.has(c.kind) ? c.weight * 0.5 : c.weight }));
  return weightedPick(adjusted, (c) => c.weight, rng).kind;
}

export function newLoop({ roundSeconds = 120 } = {}) {
  return { roundSeconds, rounds: [] };
}

/** Start the next round. Returns { loop, round } (round = null if nothing to practise yet). */
export function startRound(loop, ctx, rng, now) {
  const kind = nextFocus(focusCandidates(ctx), loop.rounds.map((r) => r.kind), rng);
  if (!kind) return { loop, round: null };
  const round = { kind, startedAt: now, seconds: loop.roundSeconds, done: false, result: null };
  return { loop: { ...loop, rounds: [...loop.rounds, round] }, round };
}

/** Finish the current round with a small result summary, e.g. { right: 7, total: 9 }. */
export function finishRound(loop, result, now) {
  const rounds = loop.rounds.slice();
  const i = rounds.length - 1;
  if (i < 0 || rounds[i].done) return loop;
  const spent = Math.max(0, Math.round((now - rounds[i].startedAt) / 1000));
  rounds[i] = { ...rounds[i], done: true, result, spentSeconds: spent };
  return { ...loop, rounds };
}

/** Summary across finished rounds of this loop. */
export function loopSummary(loop) {
  const done = loop.rounds.filter((r) => r.done);
  const seconds = done.reduce((s, r) => s + (r.spentSeconds || 0), 0);
  const kinds = {};
  for (const r of done) kinds[r.kind] = (kinds[r.kind] || 0) + 1;
  return { rounds: done.length, seconds, kinds };
}
