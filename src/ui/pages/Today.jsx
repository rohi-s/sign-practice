import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { WeekDots, Bar, useProgressSnapshot, RichText } from '../parts.jsx';
import { practiceDays, weeklyGoal, goalWeekStreak, secondsByDay, formatDuration, weekStart } from '../../core/progress.js';
import { dayKey, addDays } from '../../core/dates.js';
import { loopContext } from '../../core/session.js';
import { checkLesson } from '../../core/readiness.js';

export default function Today() {
  const { state } = useApp();
  const now = Date.now();
  const today = dayKey(now);
  const days = practiceDays(state.sessions);
  const target = state.settings.weeklyTarget;
  const goal = weeklyGoal(days, today, target);
  const weeks = goalWeekStreak(days, today, target);
  const byDay = secondsByDay(state.sessions);
  const ws = weekStart(today);
  let weekSeconds = 0;
  for (let i = 0; i < 7; i++) weekSeconds += byDay[addDays(ws, i)] || 0;
  const todaySeconds = byDay[today] || 0;
  const ctx = loopContext(pack, state, now);
  const snap = useProgressSnapshot();
  const current = pack.lessons.find((l) => l.id === state.lessonState.current);
  const firstTime = !state.lessonState.started?.length;
  const minutes = Math.round((state.settings.roundSeconds * state.settings.sessionRounds) / 60);

  return (
    <div className="page">
      <header className="page-head">
        <div className="kicker">{pack.name}</div>
        <h1>{todaySeconds >= 60 ? 'Nice work today' : 'Today'}</h1>
      </header>

      {firstTime ? (
        <section className="card hero">
          <h2>Welcome! Start with the first lesson</h2>
          <p>
            {pack.ui.lessonsIntro}
          </p>
          <a className="btn primary big" href="#/lesson/start">
            Open “Start here”
          </a>
        </section>
      ) : (
        <section className="card hero">
          <a className="btn primary big" href="#/practice">
            Practise · about {minutes} min
          </a>
          <p className="hero-sub">
            {state.settings.sessionRounds} short rounds, each with a fresh focus.
            {ctx.dueCount > 0 ? ` ${ctx.dueCount} card${ctx.dueCount === 1 ? '' : 's'} due for review.` : ' Nothing due for review.'}
            {ctx.newAvailable > 0 ? ` ${ctx.newAvailable} new sign${ctx.newAvailable === 1 ? '' : 's'} waiting.` : ''}
          </p>
        </section>
      )}

      <section className="card">
        <div className="card-head">
          <h2>This week</h2>
          <span className={`pill ${goal.met ? 'good' : ''}`}>
            {goal.done} of {goal.target} days
          </span>
        </div>
        <WeekDots goal={goal} />
        <p className="fine">
          {goal.met ? 'Weekly goal reached! Extra days are a bonus.' : `Goal: ${goal.target} practice days a week. Rest days don't break anything.`}
          {weeks > 0 && ` · ${weeks} week${weeks === 1 ? '' : 's'} in a row on goal.`}
          {' · '}
          {formatDuration(weekSeconds)} this week.
        </p>
      </section>

      {current && (
        <a className="card link-card" href={`#/lesson/${current.id}`}>
          <div className="kicker">Current lesson</div>
          <h2>{current.title}</h2>
          {(() => {
            const r = checkLesson(current, snap);
            return (
              <>
                <Bar value={r.metCount} max={r.total} label="Ready checklist" />
                <p className="fine">
                  {r.metCount} of {r.total} “ready to move on” checks done
                </p>
              </>
            );
          })()}
        </a>
      )}

      <section className="card soft">
        <h2>Learn with people too</h2>
        <p>
          <RichText parts={pack.ui.community} />
        </p>
      </section>
    </div>
  );
}
