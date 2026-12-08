import test from 'node:test';
import assert from 'node:assert/strict';
import { currentStreak, longestStreak, practiceDays, secondsByDay, lastNDays, totalSeconds, secondsByKind, formatDuration } from './progress.js';

// Local-time timestamps so day keys match regardless of the machine's timezone.
const at = (y, m, d, h = 10) => new Date(y, m - 1, d, h).getTime();

test('seconds are summed per local day; tiny sessions do not count as a practice day', () => {
  const s = [
    { start: at(2026, 12, 5), seconds: 300, kind: 'flashcards' },
    { start: at(2026, 12, 5, 20), seconds: 200, kind: 'fingerspell' },
    { start: at(2026, 12, 6), seconds: 30, kind: 'flashcards' },
  ];
  assert.deepEqual(secondsByDay(s), { '2026-12-05': 500, '2026-12-06': 30 });
  assert.deepEqual(practiceDays(s), ['2026-12-05']);
  assert.equal(totalSeconds(s), 530);
  assert.deepEqual(secondsByKind(s), { flashcards: 330, fingerspell: 200 });
});

test('streak counts back from today, or from yesterday if today is not done yet', () => {
  const days = ['2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'];
  assert.equal(currentStreak(days, '2026-12-06'), 4);
  assert.equal(currentStreak(days, '2026-12-07'), 4); // still alive today
  assert.equal(currentStreak(days, '2026-12-08'), 0); // missed a whole day
  assert.equal(currentStreak([], '2026-12-07'), 0);
});

test('streaks cross month and year ends', () => {
  assert.equal(currentStreak(['2026-12-30', '2026-12-31', '2027-01-01'], '2027-01-01'), 3);
  assert.equal(longestStreak(['2026-02-27', '2026-02-28', '2026-03-01', '2026-03-05']), 3);
  assert.equal(longestStreak([]), 0);
});

test('lastNDays fills gaps with zero, oldest first', () => {
  const s = [{ start: at(2026, 12, 7), seconds: 600, kind: 'x' }];
  const w = lastNDays(s, '2026-12-07', 3);
  assert.deepEqual(w, [
    { day: '2026-12-05', seconds: 0 },
    { day: '2026-12-06', seconds: 0 },
    { day: '2026-12-07', seconds: 600 },
  ]);
});

test('formatDuration reads plainly', () => {
  assert.equal(formatDuration(40), '40 s');
  assert.equal(formatDuration(600), '10 min');
  assert.equal(formatDuration(3900), '1 h 5 min');
  assert.equal(formatDuration(7200), '2 h');
});

import { weekStart, weeklyGoal, goalWeekStreak } from './progress.js';

test('weeks start on Monday', () => {
  assert.equal(weekStart('2026-12-07'), '2026-12-07'); // a Monday
  assert.equal(weekStart('2026-12-13'), '2026-12-07'); // Sunday
  assert.equal(weekStart('2027-01-01'), '2026-12-28'); // Friday, across the year end
});

test('weekly goal: 5 of 7 days, rest days do not matter', () => {
  const days = ['2026-12-07', '2026-12-08', '2026-12-10'];
  const g = weeklyGoal(days, '2026-12-10', 5);
  assert.equal(g.done, 3);
  assert.equal(g.met, false);
  assert.deepEqual(g.week.map((w) => w.practised), [true, true, false, true, false, false, false]);
  assert.deepEqual(g.week.map((w) => w.future), [false, false, false, false, true, true, true]);
});

test('goal-week streak: unfinished current week does not break it', () => {
  const fullWeek = (mon) => [0, 1, 2, 3, 4].map((i) => {
    const d = new Date(mon + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + i);
    return d.toISOString().slice(0, 10);
  });
  const days = [...fullWeek('2026-11-23'), ...fullWeek('2026-11-30')];
  assert.equal(goalWeekStreak(days, '2026-12-08'), 2); // this week only just started
  assert.equal(goalWeekStreak([...days, ...fullWeek('2026-12-07')], '2026-12-12'), 3);
  assert.equal(goalWeekStreak(fullWeek('2026-11-16'), '2026-12-08'), 0); // a missed week breaks it
});
