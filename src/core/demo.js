// Demo data for screenshots and trying the app (`?demo` in the URL).
// Lives only in memory: it never touches real saved progress.

import { DAY, MINUTE } from './dates.js';
import { makeRng } from './rng.js';
import { cardIdsFor } from './session.js';

const checksOf = (lesson) => (lesson.readyWhen || []).filter((c) => c.type === 'selfCheck').map((c) => c.id);

export function makeDemoState(pack, now, seed = 7) {
  const rng = makeRng(seed);
  // Works for any pack whose path begins: intro, culture, greetings, polite, alphabet…
  const [intro, culture, greetings, polite] = pack.lessons;
  const started = pack.lessons.slice(0, 5).map((l) => l.id);
  const sessions = [];
  // About 10 minutes (3–6 rounds) on 5 days a week for the last 3 weeks, including today.
  for (let d = 21; d >= 0; d--) {
    const t = now - d * DAY;
    const dow = new Date(t).getDay();
    if (d > 0 && (dow === 0 || dow === 3)) continue; // two rest days a week
    const kinds = ['review', 'learnNew', 'watchChoose', 'fingerspell', 'review', 'watchChoose'].slice(0, 3 + Math.floor(rng() * 4));
    const day = new Date(t);
    day.setHours(8, 0, 0, 0);
    let start = d === 0 ? Math.min(day.getTime(), now - 20 * MINUTE) : day.getTime();
    for (const kind of kinds) {
      const seconds = 100 + Math.round(rng() * 40);
      sessions.push({ start, seconds, kind });
      start += seconds * 1000;
    }
  }
  const cards = {};
  const learned = [...new Set([...culture.signs, ...greetings.signs, ...polite.signs.slice(0, 8)])];
  learned.forEach((signId, i) => {
    for (const id of cardIdsFor(signId)) {
      const interval = [1, 4, 10, 3, 6][i % 5];
      cards[id] = {
        id,
        ease: 2.3 + rng() * 0.4,
        intervalDays: interval,
        reps: interval > 3 ? 3 : 2,
        lapses: i % 4 === 0 ? 1 : 0,
        due: now + (i % 3 === 0 ? -2 * 60 * MINUTE : interval * DAY * rng()),
        lastReview: now - DAY,
      };
    }
  });
  const quizLog = learned.flatMap((signId, i) =>
    [0, 1, 2].map((k) => ({ signId, lessonId: pack.lessons.find((l) => l.signs.includes(signId))?.id, correct: (i + k) % 5 !== 0, at: now - (k + 1) * DAY })),
  );
  const mirrorLog = learned.slice(0, 6).map((signId, i) => ({ signId, rating: ['matched', 'close', 'notYet'][i % 3], at: now - (i + 1) * DAY }));
  return {
    settings: { language: pack.id, theme: 'system', roundSeconds: 120, sessionRounds: 5, weeklyTarget: 5, hinglish: false, mirrorView: true },
    cards,
    sessions,
    fingerspell: { msPerLetter: 820, streak: 1, letterStats: { A: { seen: 30, missed: 2 }, E: { seen: 22, missed: 6 }, M: { seen: 12, missed: 5 }, H: { seen: 14, missed: 6 }, L: { seen: 16, missed: 2 } } },
    quizLog,
    selfChecks: {
      [intro.id]: Object.fromEntries(checksOf(intro).map((id) => [id, true])),
      [culture.id]: Object.fromEntries(checksOf(culture).slice(0, 1).map((id) => [id, true])),
      [greetings.id]: Object.fromEntries(checksOf(greetings).slice(0, 1).map((id) => [id, true])),
    },
    lessonState: { current: polite.id, started, done: [intro.id] },
    mirrorLog,
  };
}
