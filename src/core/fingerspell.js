// Fingerspelling drill logic (language-neutral).
//
// Plain words: the app shows a word letter by letter at some speed. You type
// what you read. Two right in a row -> a bit faster. A miss -> a bit slower.
// Letters you often miss show up more often in the next words.
//
// The letter *images/videos* come from the language pack (with sources);
// this module only deals with letters, timing and scoring.

export const SPEED = Object.freeze({ start: 1000, min: 200, max: 2000, faster: 0.88, slower: 1.15, streakToSpeedUp: 2 });

export function newDrillState(msPerLetter = SPEED.start) {
  return { msPerLetter: clamp(msPerLetter), streak: 0 };
}

function clamp(ms) {
  return Math.round(Math.min(SPEED.max, Math.max(SPEED.min, ms)));
}

/** Update speed after one word. Pure. */
export function afterWord(state, correct) {
  if (!correct) return { msPerLetter: clamp(state.msPerLetter * SPEED.slower), streak: 0 };
  const streak = state.streak + 1;
  if (streak >= SPEED.streakToSpeedUp) return { msPerLetter: clamp(state.msPerLetter * SPEED.faster), streak: 0 };
  return { msPerLetter: state.msPerLetter, streak };
}

export function lettersPerSecond(msPerLetter) {
  return Math.round((1000 / msPerLetter) * 10) / 10;
}

/** Keep only letters A–Z, uppercase. (Packs with other alphabets can pass their own normaliser.) */
export function normalize(text) {
  return String(text).toUpperCase().replace(/[^A-Z]/g, '');
}

/** Longest common subsequence table, for lining up what you typed against the word. */
function lcsMatched(expected, answer) {
  const n = expected.length;
  const m = answer.length;
  const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      t[i][j] = expected[i] === answer[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const matched = new Array(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (expected[i] === answer[j]) {
      matched[i] = true;
      i++;
      j++;
    } else if (t[i + 1][j] >= t[i][j + 1]) i++;
    else j++;
  }
  return matched;
}

/**
 * Score one answer.
 * @returns {{correct: boolean, missed: number[], perLetter: {letter: string, ok: boolean}[]}}
 *   missed = indexes of letters in the word you didn't get
 */
export function scoreAnswer(word, answer, norm = normalize) {
  const e = norm(word);
  const a = norm(answer);
  const matched = lcsMatched(e, a);
  const perLetter = [...e].map((letter, i) => ({ letter, ok: matched[i] }));
  const missed = perLetter.flatMap((p, i) => (p.ok ? [] : [i]));
  return { correct: e === a, missed, perLetter };
}

/** Add one scored word to per-letter stats: { A: {seen, missed}, ... }. Pure. */
export function updateLetterStats(stats, perLetter) {
  const out = { ...stats };
  for (const { letter, ok } of perLetter) {
    const s = out[letter] || { seen: 0, missed: 0 };
    out[letter] = { seen: s.seen + 1, missed: s.missed + (ok ? 0 : 1) };
  }
  return out;
}

/** How shaky a letter is, 0..1 (smoothed so one miss doesn't dominate). */
export function weakness(stats, letter) {
  const s = stats[letter] || { seen: 0, missed: 0 };
  return (s.missed + 1) / (s.seen + 4);
}

/** Letters sorted from weakest to strongest (only ones seen at least `minSeen` times). */
export function weakestLetters(stats, n = 5, minSeen = 3) {
  return Object.keys(stats)
    .filter((l) => stats[l].seen >= minSeen && stats[l].missed > 0)
    .sort((a, b) => weakness(stats, b) - weakness(stats, a))
    .slice(0, n);
}

/**
 * Pick the next word, preferring words with weak letters and avoiding recent ones.
 * @param {string[]} words
 * @param {object} stats
 * @param {() => number} rng
 * @param {{recent?: string[], maxLength?: number}} opts
 */
export function pickWord(words, stats, rng, { recent = [], maxLength = Infinity, norm = normalize } = {}) {
  const recentSet = new Set(recent.map(norm));
  let pool = words.filter((w) => norm(w).length > 0 && norm(w).length <= maxLength && !recentSet.has(norm(w)));
  if (pool.length === 0) pool = words.filter((w) => norm(w).length > 0 && norm(w).length <= maxLength);
  if (pool.length === 0) return null;
  const weights = pool.map((w) => 1 + 4 * Math.max(...[...norm(w)].map((l) => weakness(stats, l))));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rng() * total;
  for (let i = 0; i < pool.length; i++) {
    if (r < weights[i]) return pool[i];
    r -= weights[i];
  }
  return pool[pool.length - 1];
}

/**
 * Timeline for showing a word: each letter gets `msPerLetter`, with a short
 * gap between letters. Repeated letters (e.g. the "LL" in HELLO) are flagged
 * so the UI can make the repeat visible.
 */
export function timeline(word, msPerLetter, norm = normalize) {
  const letters = [...norm(word)];
  const gap = Math.round(msPerLetter * 0.15);
  const out = [];
  let t = 0;
  letters.forEach((letter, i) => {
    out.push({ letter, start: t, end: t + msPerLetter, repeat: i > 0 && letters[i - 1] === letter });
    t += msPerLetter + gap;
  });
  return { steps: out, totalMs: Math.max(0, t - gap) };
}
