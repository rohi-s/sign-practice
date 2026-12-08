// Streaks and practice time, computed from a plain log of sessions.
// A session: { start: ms, seconds: number, kind: string }
// (kind = what was practised: "flashcards", "fingerspell", "mirror", ...)

import { dayKey, daysBetween, addDays } from './dates.js';

/** Seconds practised per local day: { "2026-12-07": 540, ... } */
export function secondsByDay(sessions) {
  const out = {};
  for (const s of sessions) {
    if (!(s.seconds > 0)) continue;
    const k = dayKey(s.start);
    out[k] = (out[k] || 0) + s.seconds;
  }
  return out;
}

/** Days that count toward a streak (at least `minSeconds` practised). */
export function practiceDays(sessions, minSeconds = 60) {
  const byDay = secondsByDay(sessions);
  return Object.keys(byDay).filter((k) => byDay[k] >= minSeconds).sort();
}

/**
 * Current streak in days. If you haven't practised yet today, yesterday's
 * streak still counts (it isn't broken until today ends).
 */
export function currentStreak(days, todayKey) {
  const set = new Set(days);
  let start;
  if (set.has(todayKey)) start = todayKey;
  else if (set.has(addDays(todayKey, -1))) start = addDays(todayKey, -1);
  else return 0;
  let n = 0;
  let k = start;
  while (set.has(k)) {
    n += 1;
    k = addDays(k, -1);
  }
  return n;
}

export function longestStreak(days) {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  for (let i = 0; i < sorted.length; i++) {
    run = i > 0 && daysBetween(sorted[i - 1], sorted[i]) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}

export function totalSeconds(sessions) {
  return sessions.reduce((sum, s) => sum + (s.seconds > 0 ? s.seconds : 0), 0);
}

/** Seconds per day for the last `n` days ending today (oldest first), for a small chart. */
export function lastNDays(sessions, todayKey, n = 7) {
  const byDay = secondsByDay(sessions);
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const k = addDays(todayKey, -i);
    out.push({ day: k, seconds: byDay[k] || 0 });
  }
  return out;
}

/** Seconds per session kind, e.g. { flashcards: 900, fingerspell: 300 }. */
export function secondsByKind(sessions) {
  const out = {};
  for (const s of sessions) {
    if (!(s.seconds > 0)) continue;
    out[s.kind] = (out[s.kind] || 0) + s.seconds;
  }
  return out;
}

/** "1 h 5 min", "12 min", "40 s" */
export function formatDuration(seconds) {
  const s = Math.round(seconds);
  if (s < 60) return `${s} s`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}

// ---- Weekly goal (user, 2026-12-07: ~5 days a week, so rest days must not break anything) ----

/** Monday of the week containing `key` (weeks run Monday–Sunday). */
export function weekStart(key) {
  const [y, m, d] = key.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = Sunday
  return addDays(key, -((dow + 6) % 7));
}

/**
 * This week's progress toward the goal.
 * @returns {{ done: number, target: number, met: boolean, week: {day: string, practised: boolean, future: boolean}[] }}
 */
export function weeklyGoal(days, todayKey, target = 5) {
  const set = new Set(days);
  const start = weekStart(todayKey);
  const week = [];
  for (let i = 0; i < 7; i++) {
    const day = addDays(start, i);
    week.push({ day, practised: set.has(day), future: daysBetween(todayKey, day) > 0 });
  }
  const done = week.filter((w) => w.practised).length;
  return { done, target, met: done >= target, week };
}

/**
 * Weeks in a row that met the goal. The current week counts once it's met;
 * until then it doesn't break the run (the week isn't over yet).
 */
export function goalWeekStreak(days, todayKey, target = 5) {
  const set = new Set(days);
  const countWeek = (start) => {
    let n = 0;
    for (let i = 0; i < 7; i++) if (set.has(addDays(start, i))) n++;
    return n;
  };
  let start = weekStart(todayKey);
  let streak = 0;
  if (countWeek(start) >= target) streak = 1;
  start = addDays(start, -7);
  while (countWeek(start) >= target) {
    streak++;
    start = addDays(start, -7);
  }
  return streak;
}
