import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { WeekDots, Bar, useProgressSnapshot } from '../parts.jsx';
import { practiceDays, weeklyGoal, goalWeekStreak, currentStreak, longestStreak, lastNDays, totalSeconds, secondsByKind, formatDuration } from '../../core/progress.js';
import { dayKey } from '../../core/dates.js';
import { isKnown } from '../../core/srs.js';
import { metSigns, cardIdsFor } from '../../core/session.js';
import { lettersPerSecond, weakestLetters } from '../../core/fingerspell.js';
import { checkLesson } from '../../core/readiness.js';
import { FOCUS } from '../../core/practiceLoop.js';
import { mirrorSummary } from '../../core/mirror.js';
import { listClips } from '../recordings.js';
import { useEffect, useState } from 'react';

export default function Progress() {
  const { state } = useApp();
  const today = dayKey(Date.now());
  const days = practiceDays(state.sessions);
  const goal = weeklyGoal(days, today, state.settings.weeklyTarget);
  const last14 = lastNDays(state.sessions, today, 14);
  const maxDay = Math.max(600, ...last14.map((d) => d.seconds));
  const kinds = secondsByKind(state.sessions);
  const met = metSigns(state.cards);
  const known = pack.signs.filter((s) => cardIdsFor(s.id).every((c) => isKnown(state.cards[c])));
  const snap = useProgressSnapshot();
  const weak = weakestLetters(state.fingerspell.letterStats || {});
  const mirror = mirrorSummary(state.mirrorLog || []);
  const [clipCount, setClipCount] = useState(null);
  useEffect(() => {
    listClips(pack.id).then((c) => setClipCount(c.length), () => setClipCount(0));
  }, []);

  return (
    <div className="page">
      <header className="page-head">
        <div className="kicker">Progress</div>
        <h1>How you're doing</h1>
      </header>

      <section className="card">
        <div className="card-head">
          <h2>Weekly goal</h2>
          <span className={`pill ${goal.met ? 'good' : ''}`}>
            {goal.done}/{goal.target}
          </span>
        </div>
        <WeekDots goal={goal} />
        <div className="stats">
          <Stat n={goalWeekStreak(days, today, state.settings.weeklyTarget)} label="weeks on goal" />
          <Stat n={currentStreak(days, today)} label="days in a row" />
          <Stat n={longestStreak(days)} label="longest run" />
          <Stat n={formatDuration(totalSeconds(state.sessions))} label="total practice" />
        </div>
      </section>

      <section className="card">
        <h2>Last 14 days</h2>
        <div className="day-bars" role="img" aria-label="Minutes practised per day, last 14 days">
          {last14.map((d) => (
            <div key={d.day} className="day-bar" title={`${d.day}: ${formatDuration(d.seconds)}`}>
              <div style={{ height: `${Math.round((d.seconds / maxDay) * 100)}%` }} />
              <span>{Number(d.day.slice(8))}</span>
            </div>
          ))}
        </div>
        {Object.keys(kinds).length > 0 && (
          <ul className="plain kinds">
            {Object.entries(kinds)
              .sort((a, b) => b[1] - a[1])
              .map(([k, s]) => (
                <li key={k}>
                  {FOCUS[k]?.label || k}: {formatDuration(s)}
                </li>
              ))}
          </ul>
        )}
      </section>

      <section className="card">
        <h2>Signs</h2>
        <div className="stats">
          <Stat n={known.length} label="known both ways" />
          <Stat n={met.length} label="met so far" />
          <Stat n={pack.signs.length} label="in the app" />
        </div>
        <Bar value={known.length} max={pack.signs.length} label="Signs known" />
        <p className="fine">“Known” = both cards (sign → meaning and meaning → sign) have grown to a gap of 3+ days.</p>
      </section>

      <section className="card">
        <h2>Fingerspelling</h2>
        <div className="stats">
          <Stat n={lettersPerSecond(state.fingerspell.msPerLetter)} label="letters / second" />
          <Stat n={weak.length ? weak.join(' ') : '—'} label="letters to work on" />
        </div>
      </section>

      <section className="card">
        <h2>Mirror practice</h2>
        <div className="stats">
          <Stat n={mirror.signs} label="signs mirrored" />
          <Stat n={mirror.matched} label="matched last time" />
          <Stat n={clipCount ?? '…'} label="recordings" />
        </div>
        <p className="fine">
          Your own ratings, from Mirror rounds. <a href="#/recordings">Your recordings</a> stay on this device.
        </p>
      </section>

      <section className="card">
        <h2>Lessons</h2>
        <ul className="plain">
          {pack.lessons
            .filter((l) => state.lessonState.started?.includes(l.id))
            .map((l) => {
              const r = checkLesson(l, snap);
              return (
                <li key={l.id}>
                  <a href={`#/lesson/${l.id}`}>{l.title}</a>: {r.metCount}/{r.total} ready checks
                </li>
              );
            })}
        </ul>
        {!state.lessonState.started?.length && <p>No lessons started yet.</p>}
      </section>
    </div>
  );
}

function Stat({ n, label }) {
  return (
    <div className="stat">
      <b>{n}</b>
      <span>{label}</span>
    </div>
  );
}
