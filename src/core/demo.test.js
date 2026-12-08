import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDemoState } from './demo.js';
import { loopContext } from './session.js';
import { practiceDays, weeklyGoal } from './progress.js';
import { checkLesson } from './readiness.js';
import { isl } from '../packs/isl/index.js';
import { asl } from '../packs/asl/index.js';

for (const pack of [asl, isl]) {
  test(`demo state is usable by every core module (${pack.id})`, () => {
    const now = new Date(2026, 11, 10, 18).getTime(); // a Thursday evening
    const s = makeDemoState(pack, now);
    const ctx = loopContext(pack, s, now);
    assert.ok(ctx.dueCount > 0 && ctx.quizPoolSize >= 4 && ctx.fingerspellUnlocked);
    const days = practiceDays(s.sessions);
    assert.ok(days.length >= 12);
    assert.ok(weeklyGoal(days, '2026-12-10').done >= 2);
    const r = checkLesson(pack.lessons.find((l) => l.id === 'greetings'), { ...s, practiceDays: days });
    assert.ok(r.metCount >= 1);
    assert.ok(Object.values(s.selfChecks).some((c) => Object.keys(c).length > 0));
  });
}
