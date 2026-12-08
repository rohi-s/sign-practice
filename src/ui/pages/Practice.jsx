import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { WeekDots } from '../parts.jsx';
import { newLoop, startRound, finishRound, loopSummary, FOCUS } from '../../core/practiceLoop.js';
import { loopContext } from '../../core/session.js';
import { makeRng } from '../../core/rng.js';
import { practiceDays, weeklyGoal, formatDuration } from '../../core/progress.js';
import { dayKey } from '../../core/dates.js';
import ReviewRound from '../rounds/ReviewRound.jsx';
import LearnRound from '../rounds/LearnRound.jsx';
import QuizRound from '../rounds/QuizRound.jsx';
import SpellRound from '../rounds/SpellRound.jsx';
import MirrorRound from '../rounds/MirrorRound.jsx';

const ROUNDS = { review: ReviewRound, learnNew: LearnRound, watchChoose: QuizRound, fingerspell: SpellRound, mirror: MirrorRound };

export default function Practice({ forced }) {
  const { state, update } = useApp();
  const rng = useMemo(() => makeRng((Date.now() ^ Math.floor(Math.random() * 2 ** 31)) >>> 0), []);
  const [loop, setLoop] = useState(() => newLoop({ roundSeconds: state.settings.roundSeconds }));
  const loopRef = useRef(loop);
  loopRef.current = loop;
  const [phase, setPhase] = useState('intro'); // intro | round | between | done | empty
  const [note, setNote] = useState('');
  const stats = useRef({ right: 0, total: 0 });
  const timeUp = useRef(false);
  const target = forced ? Infinity : state.settings.sessionRounds;
  const stateRef = useRef(state);
  stateRef.current = state;

  const begin = () => {
    const now = Date.now();
    const l = loopRef.current;
    let r;
    if (forced && ROUNDS[forced]) {
      const round = { kind: forced, startedAt: now, seconds: l.roundSeconds, done: false, result: null };
      r = { loop: { ...l, rounds: [...l.rounds, round] }, round };
    } else {
      r = startRound(l, loopContext(pack, stateRef.current, now), rng, now);
    }
    if (!r.round) return setPhase('empty');
    stats.current = { right: 0, total: 0 };
    timeUp.current = false;
    setNote('');
    loopRef.current = r.loop;
    setLoop(r.loop);
    setPhase('round');
  };

  const endRound = useCallback(
    (why = '') => {
      const l = loopRef.current;
      const cur = l.rounds[l.rounds.length - 1];
      if (!cur || cur.done) return;
      const nl = finishRound(l, { ...stats.current }, Date.now());
      const fin = nl.rounds[nl.rounds.length - 1];
      loopRef.current = nl;
      setLoop(nl);
      setNote(why);
      if (fin.spentSeconds > 0) update('sessions', (s) => [...s, { start: fin.startedAt, seconds: fin.spentSeconds, kind: fin.kind }]);
      setPhase(nl.rounds.filter((x) => x.done).length >= target ? 'done' : 'between');
    },
    [update, target],
  );

  const onResult = useCallback(
    (correct) => {
      stats.current = { right: stats.current.right + (correct ? 1 : 0), total: stats.current.total + 1 };
      if (timeUp.current) endRound("Time's up.");
    },
    [endRound],
  );

  const current = loop.rounds[loop.rounds.length - 1];
  const doneRounds = loop.rounds.filter((r) => r.done).length;

  if (phase === 'intro')
    return (
      <div className="page practice">
        <header className="page-head">
          <a className="back" href="#/">← Today</a>
          <div className="kicker">Practice loop</div>
          <h1>{forced ? FOCUS[forced]?.label : `${state.settings.sessionRounds} rounds · ${state.settings.roundSeconds / 60} min each`}</h1>
        </header>
        <section className="card">
          <p>
            {forced
              ? FOCUS[forced]?.hint
              : 'Each round has one focus: reviewing due cards, learning new signs, watch and choose, or fingerspelling. The next round always switches to something else.'}
          </p>
          <p className="fine">Have your hands free and your camera-or-mirror spot ready. Mark yourself honestly. That's what makes the loop work.</p>
          <button className="btn primary big" onClick={begin}>
            Start
          </button>
        </section>
      </div>
    );

  if (phase === 'empty')
    return (
      <div className="page practice">
        <header className="page-head">
          <a className="back" href="#/">← Today</a>
          <h1>Nothing to practise yet</h1>
        </header>
        <section className="card">
          <p>Start a lesson that has signs (like “Greetings”) and its signs will appear here.</p>
          <a className="btn primary" href="#/path">
            Go to the lesson path
          </a>
        </section>
      </div>
    );

  if (phase === 'round' && current) {
    const Round = ROUNDS[current.kind];
    return (
      <div className="page practice">
        <RoundHeader round={current} index={loop.rounds.length} total={forced ? null : target} onTimeUp={() => (timeUp.current = true)} onStop={() => endRound('Stopped early.')} />
        <Round key={loop.rounds.length} onResult={onResult} onEnd={endRound} />
      </div>
    );
  }

  const summary = loopSummary(loop);
  const last = loop.rounds[loop.rounds.length - 1];
  const days = practiceDays(state.sessions);
  const goal = weeklyGoal(days, dayKey(Date.now()), state.settings.weeklyTarget);
  return (
    <div className="page practice">
      <header className="page-head">
        <div className="kicker">{phase === 'done' ? 'Session complete' : `Round ${doneRounds} done`}</div>
        <h1>{phase === 'done' ? 'Well done!' : FOCUS[last.kind].label}</h1>
      </header>
      <section className="card">
        {phase === 'between' && (
          <>
            {note && <p>{note}</p>}
            {last.result?.total > 0 && (
              <p className="score">
                {last.result.right} of {last.result.total} {last.kind === 'learnNew' ? 'signs practised' : 'right'}
              </p>
            )}
            <div className="row">
              <button className="btn primary big" onClick={begin}>
                Next round{forced ? '' : ': fresh focus'}
              </button>
              <button className="btn" onClick={() => setPhase('done')}>
                Stop for today
              </button>
            </div>
          </>
        )}
        {phase === 'done' && (
          <>
            <p className="score">
              {summary.rounds} round{summary.rounds === 1 ? '' : 's'} · {formatDuration(summary.seconds)}
            </p>
            <ul className="plain">
              {Object.entries(summary.kinds).map(([k, n]) => (
                <li key={k}>
                  {FOCUS[k].label} × {n}
                </li>
              ))}
            </ul>
            <WeekDots goal={goal} />
            <p className="fine">
              {goal.done} of {goal.target} days this week.
            </p>
            <a className="btn primary" href="#/">
              Back to Today
            </a>
          </>
        )}
      </section>
    </div>
  );
}

function RoundHeader({ round, index, total, onTimeUp, onStop }) {
  const [left, setLeft] = useState(round.seconds);
  useEffect(() => {
    const t = setInterval(() => {
      const l = Math.max(0, round.seconds - Math.floor((Date.now() - round.startedAt) / 1000));
      setLeft(l);
      if (l === 0) onTimeUp();
    }, 250);
    return () => clearInterval(t);
  }, [round, onTimeUp]);
  const f = FOCUS[round.kind];
  return (
    <header className="round-head">
      <div className="round-top">
        <span className="kicker">
          Round {index}
          {total ? ` of ${total}` : ''}
        </span>
        <span className={`clock ${left === 0 ? 'up' : ''}`}>{left === 0 ? "Time's up: finish this one" : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}</span>
        <button className="linklike" onClick={onStop}>
          End round
        </button>
      </div>
      <h1>{f.label}</h1>
      <div className="timebar">
        <div style={{ width: `${(left / round.seconds) * 100}%` }} />
      </div>
    </header>
  );
}
