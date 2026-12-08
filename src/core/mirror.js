// Mirror practice: copy a sign beside its reference video (on your camera or
// in a real mirror), then rate yourself honestly. The app never judges the
// signing itself; it only remembers your own ratings, to bring back the signs
// you found hard, and helps you compare your recordings over time.

import { DAY } from './dates.js';

export const RATINGS = Object.freeze({
  matched: { label: 'Matched the video', ok: true },
  close: { label: 'Close: one thing off', ok: false },
  notYet: { label: 'Not yet', ok: false },
});

/** Latest rating per sign: { signId: { rating, at } }. */
export function lastRatings(log) {
  const out = {};
  for (const e of log) if (!out[e.signId] || e.at >= out[e.signId].at) out[e.signId] = { rating: e.rating, at: e.at };
  return out;
}

/**
 * How much a sign needs mirror practice. Never mirrored or "not yet" come
 * first; "matched" signs come back slowly as time passes.
 */
export function mirrorNeed(last, now) {
  if (!last) return 3;
  const days = Math.max(0, (now - last.at) / DAY);
  if (last.rating === 'notYet') return 2.5 + Math.min(days, 7) / 14;
  if (last.rating === 'close') return 1.8 + Math.min(days, 7) / 14;
  return 0.3 + Math.min(days, 14) / 14; // matched
}

/** Pick up to n different signs from the pool, weighted by need. */
export function pickMirrorSigns(pool, log, rng, n = 4, now = Date.now()) {
  const last = lastRatings(log);
  const left = [...new Set(pool)];
  const out = [];
  while (out.length < n && left.length) {
    const w = left.map((id) => mirrorNeed(last[id], now));
    let r = rng() * w.reduce((a, b) => a + b, 0);
    let i = 0;
    while (i < left.length - 1 && r >= w[i]) r -= w[i++];
    out.push(left.splice(i, 1)[0]);
  }
  return out;
}

/** For Progress: how many signs you've mirrored, and how many you last rated "matched". */
export function mirrorSummary(log) {
  const last = Object.values(lastRatings(log));
  return { signs: last.length, matched: last.filter((l) => l.rating === 'matched').length, attempts: log.length };
}

/** Recordings of one sign, oldest first, plus the "then and now" pair to compare. */
export function thenAndNow(clips) {
  const sorted = [...clips].sort((a, b) => a.at - b.at);
  return { sorted, first: sorted[0] ?? null, latest: sorted.length > 1 ? sorted[sorted.length - 1] : null };
}

/** { signId: count } for a list of clip metadata. */
export function countBySign(clips) {
  const out = {};
  for (const c of clips) out[c.signId] = (out[c.signId] || 0) + 1;
  return out;
}
