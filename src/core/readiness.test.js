import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLesson, checkCriterion } from './readiness.js';

const lesson = {
  id: 'l1',
  readyWhen: [
    { type: 'known', signs: ['a', 'b'], share: 0.75, minDays: 3 },
    { type: 'fingerspellSpeed', maxMs: 500 },
    { type: 'quizAccuracy', min: 0.8, lastN: 5 },
    { type: 'selfCheck', id: 'intro', text: 'I can introduce myself' },
    { type: 'practiceDays', min: 3 },
  ],
};

test('fresh learner: nothing met, plain details', () => {
  const r = checkLesson(lesson, {});
  assert.equal(r.ready, false);
  assert.equal(r.metCount, 0);
  assert.equal(r.items[0].detail, '0 of 4 cards known (need 3)');
  assert.equal(r.items[1].detail, 'No fingerspelling practice yet');
  assert.equal(r.items[2].detail, '0 of 5 quiz answers so far');
});

test('everything done -> ready', () => {
  const known = { intervalDays: 5 };
  const p = {
    cards: { 'a|sign2meaning': known, 'a|meaning2sign': known, 'b|sign2meaning': known, 'b|meaning2sign': { intervalDays: 1 } },
    fingerspell: { msPerLetter: 450 },
    quizLog: [...Array(5)].map((_, i) => ({ lessonId: 'l1', correct: i !== 0 })),
    selfChecks: { l1: { intro: true } },
    practiceDays: ['2026-12-01', '2026-12-02', '2026-12-03'],
  };
  const r = checkLesson(lesson, p);
  assert.deepEqual(r.items.map((i) => i.met), [true, true, true, true, true]);
  assert.equal(r.ready, true);
  assert.equal(r.items[2].detail, '80% right in your last 5 (goal 80%)');
});

test('quiz accuracy only counts this lesson, last N answers', () => {
  const quizLog = [
    ...[...Array(5)].map(() => ({ lessonId: 'other', correct: true })),
    ...[...Array(5)].map(() => ({ lessonId: 'l1', correct: false })),
  ];
  assert.equal(checkCriterion({ type: 'quizAccuracy', min: 0.5, lastN: 5 }, { quizLog }, 'l1').met, false);
});

test('a lesson with no checklist is never auto-"ready"', () => {
  assert.equal(checkLesson({ id: 'x' }, {}).ready, false);
});
