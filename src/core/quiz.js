// "Watch and choose" questions: one sign, four meanings to pick from.

import { shuffle } from './rng.js';

/**
 * @param {string} answerId  the sign being shown
 * @param {string[]} poolIds  signs the learner has met (distractors come from here)
 * @param {(id: string) => string} meaningOf  so two signs with the same meaning are never both offered
 * @param {() => number} rng
 * @returns {{ answer: string, choices: string[] } | null}  null if there aren't enough signs yet
 */
export function makeQuestion(answerId, poolIds, meaningOf, rng, n = 4) {
  const used = new Set([meaningOf(answerId).toLowerCase()]);
  const distractors = [];
  for (const id of shuffle(poolIds, rng)) {
    if (distractors.length === n - 1) break;
    const m = meaningOf(id).toLowerCase();
    if (id === answerId || used.has(m)) continue;
    used.add(m);
    distractors.push(id);
  }
  if (distractors.length < n - 1) return null;
  return { answer: answerId, choices: shuffle([answerId, ...distractors], rng) };
}

/** Last-N accuracy per sign, to pick weaker signs more often. */
export function signAccuracy(quizLog, signId, lastN = 5) {
  const mine = quizLog.filter((q) => q.signId === signId).slice(-lastN);
  if (mine.length === 0) return null;
  return mine.filter((q) => q.correct).length / mine.length;
}
