// Glue between a language pack and the learner's saved state: which signs are
// unlocked, what the practice loop can offer right now, what's due.

import { DIRECTIONS, cardId, parseCardId, isDue } from './srs.js';
import { weakestLetters } from './fingerspell.js';

/** Lessons the learner has started, in pack order. */
export function startedLessons(pack, lessonState) {
  const started = new Set(lessonState?.started || []);
  return (pack.lessons || []).filter((l) => started.has(l.id));
}

/** Unlocked sign ids (from started lessons), in lesson order, no duplicates. */
export function unlockedSigns(pack, lessonState) {
  const out = [];
  for (const l of startedLessons(pack, lessonState)) for (const id of l.signs || []) if (!out.includes(id)) out.push(id);
  return out;
}

/** Signs the learner has met (has at least one card for). */
export function metSigns(cards) {
  const out = new Set();
  for (const id in cards) out.add(parseCardId(id).signId);
  return [...out];
}

export function dueCardIds(cards, unlocked, now) {
  const ok = new Set(unlocked);
  return Object.keys(cards)
    .filter((id) => ok.has(parseCardId(id).signId) && isDue(cards[id], now))
    .sort((a, b) => cards[a].due - cards[b].due);
}

export function fingerspellUnlocked(pack, lessonState) {
  return startedLessons(pack, lessonState).some((l) => (l.practice || []).includes('fingerspell'));
}

/**
 * Letters the learner has met so far. A pack whose letters are signs
 * (`letter: 'A'`, e.g. ASL) unlocks them lesson by lesson; a pack without
 * letter signs (ISL, taught from one alphabet video) unlocks them all at once.
 */
export function unlockedLetters(pack, lessonState) {
  const letterSigns = pack.signs.filter((s) => s.letter);
  if (letterSigns.length === 0) return fingerspellUnlocked(pack, lessonState) ? Object.keys(pack.fingerspelling?.letters || {}) : [];
  const unlocked = new Set(unlockedSigns(pack, lessonState));
  return letterSigns.filter((s) => unlocked.has(s.id)).map((s) => s.letter);
}

/** Fingerspelling words made only of unlocked letters (all words if none qualify yet). */
export function spellableWords(pack, lessonState) {
  const words = pack.fingerspelling?.words || [];
  const ok = new Set(unlockedLetters(pack, lessonState));
  const fit = words.filter((w) => [...w.toUpperCase().replace(/[^A-Z]/g, '')].every((c) => ok.has(c)));
  return fit.length ? fit : words;
}

/** Everything practiceLoop.focusCandidates needs. */
export function loopContext(pack, state, now, { mirrorReady = false } = {}) {
  const unlocked = unlockedSigns(pack, state.lessonState);
  const met = new Set(metSigns(state.cards));
  return {
    dueCount: dueCardIds(state.cards, unlocked, now).length,
    newAvailable: unlocked.filter((id) => !met.has(id)).length,
    fingerspellUnlocked: fingerspellUnlocked(pack, state.lessonState),
    weakLetterCount: weakestLetters(state.fingerspell?.letterStats || {}).length,
    quizPoolSize: unlocked.filter((id) => met.has(id)).length,
    mirrorPoolSize: mirrorReady ? unlocked.filter((id) => met.has(id)).length : 0,
  };
}

/** Both card ids for a sign. */
export function cardIdsFor(signId) {
  return DIRECTIONS.map((d) => cardId(signId, d));
}

/** Which lesson a sign first appears in (for quiz logs and readiness). */
export function lessonOfSign(pack, signId) {
  return (pack.lessons || []).find((l) => (l.signs || []).includes(signId))?.id ?? null;
}
