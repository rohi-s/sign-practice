// "Ready to move on when…" checklists.
//
// Each lesson lists criteria (data, in the language pack). This module checks
// them against your progress and says, in plain words, what's done and what's left.
// It is a guide, not a gate: you can always move on anyway.

import { DIRECTIONS, cardId, isKnown } from './srs.js';

export const CRITERION_TYPES = ['known', 'fingerspellSpeed', 'quizAccuracy', 'selfCheck', 'practiceDays'];

/**
 * @param {object} c  one criterion
 * @param {{
 *   cards?: Record<string, object>,
 *   fingerspell?: { msPerLetter: number },
 *   quizLog?: { lessonId: string, correct: boolean }[],
 *   selfChecks?: Record<string, Record<string, boolean>>,
 *   practiceDays?: string[],
 * }} p  progress
 * @param {string} lessonId
 * @returns {{ met: boolean, detail: string }}
 */
export function checkCriterion(c, p, lessonId) {
  switch (c.type) {
    case 'known': {
      // Both directions of each sign count; a card is "known" once its gap is >= minDays.
      const minDays = c.minDays ?? 3;
      const share = c.share ?? 0.8;
      const ids = c.signs.flatMap((s) => DIRECTIONS.map((d) => cardId(s, d)));
      const known = ids.filter((id) => isKnown(p.cards?.[id], minDays)).length;
      const need = Math.ceil(ids.length * share);
      return { met: known >= need, detail: `${known} of ${ids.length} cards known (need ${need})` };
    }
    case 'fingerspellSpeed': {
      const ms = p.fingerspell?.msPerLetter;
      if (ms == null) return { met: false, detail: 'No fingerspelling practice yet' };
      const lps = (x) => Math.round((1000 / x) * 10) / 10;
      return { met: ms <= c.maxMs, detail: `Reading at ${lps(ms)} letters/s (goal ${lps(c.maxMs)})` };
    }
    case 'quizAccuracy': {
      const lastN = c.lastN ?? 20;
      const log = (p.quizLog || []).filter((q) => q.lessonId === lessonId).slice(-lastN);
      if (log.length < lastN) return { met: false, detail: `${log.length} of ${lastN} quiz answers so far` };
      const right = log.filter((q) => q.correct).length;
      const pct = Math.round((right / log.length) * 100);
      return { met: right / log.length >= c.min, detail: `${pct}% right in your last ${lastN} (goal ${Math.round(c.min * 100)}%)` };
    }
    case 'selfCheck': {
      const ticked = !!p.selfChecks?.[lessonId]?.[c.id];
      return { met: ticked, detail: ticked ? 'You ticked this' : 'Tick it when it feels true' };
    }
    case 'practiceDays': {
      const n = (p.practiceDays || []).length;
      return { met: n >= c.min, detail: `${n} of ${c.min} practice days` };
    }
    default:
      return { met: false, detail: `Unknown check: ${c.type}` };
  }
}

/** Check a whole lesson's list. */
export function checkLesson(lesson, progress) {
  const items = (lesson.readyWhen || []).map((c) => ({ ...c, ...checkCriterion(c, progress, lesson.id) }));
  const metCount = items.filter((i) => i.met).length;
  return { items, metCount, total: items.length, ready: items.length > 0 && metCount === items.length };
}
