import { useApp } from './store.jsx';
import { Icon } from './icons.jsx';
import { checkLesson } from '../core/readiness.js';
import { practiceDays } from '../core/progress.js';

const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function WeekDots({ goal }) {
  return (
    <div className="week-dots" aria-label={`${goal.done} of ${goal.target} practice days this week`}>
      {goal.week.map((w, i) => (
        <div key={w.day} className={`dot ${w.practised ? 'on' : ''} ${w.future ? 'future' : ''}`} title={w.day}>
          <span>{DOW[i]}</span>
        </div>
      ))}
    </div>
  );
}

export function Bar({ value, max, label }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemax={max} aria-label={label}>
      <div style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Everything readiness checks need, from app state. */
export function useProgressSnapshot() {
  const { state } = useApp();
  return {
    cards: state.cards,
    fingerspell: state.fingerspell,
    quizLog: state.quizLog,
    selfChecks: state.selfChecks,
    practiceDays: practiceDays(state.sessions),
  };
}

export function ReadyList({ lesson }) {
  const { update } = useApp();
  const snap = useProgressSnapshot();
  const r = checkLesson(lesson, snap);
  const toggle = (id) =>
    update('selfChecks', (all) => ({ ...all, [lesson.id]: { ...(all[lesson.id] || {}), [id]: !all[lesson.id]?.[id] } }));
  return (
    <section className={`card ready ${r.ready ? 'all' : ''}`}>
      <div className="card-head">
        <h2>Ready to move on when…</h2>
        <span className={`pill ${r.ready ? 'good' : ''}`}>
          {r.metCount}/{r.total}
        </span>
      </div>
      <ul className="ready-list">
        {r.items.map((it, k) => {
          const body = (
            <>
              <span className="ready-icon">{it.met ? <Icon.checkCircle /> : <Icon.circle />}</span>
              <span className="ready-body">
                <span className="ready-text">{it.text || readyLabel(it)}</span>
                <span className="ready-meta">
                  {it.type !== 'selfCheck' && <span className="tag">auto</span>}
                  {it.detail}
                </span>
              </span>
            </>
          );
          return (
            <li key={k} className={it.met ? 'met' : ''}>
              {it.type === 'selfCheck' ? (
                <button className="ready-item" onClick={() => toggle(it.id)} aria-pressed={it.met}>
                  {body}
                </button>
              ) : (
                <div className="ready-item">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="fine">A guide, not a gate: you can always move on anyway.</p>
    </section>
  );
}

function readyLabel(c) {
  switch (c.type) {
    case 'known':
      return 'You know these signs both ways (sign → meaning and meaning → sign)';
    case 'quizAccuracy':
      return `You get ${Math.round(c.min * 100)}% right in "watch and choose"`;
    case 'fingerspellSpeed':
      return `You can keep up with fingerspelling at ${Math.round((1000 / c.maxMs) * 10) / 10} letters a second`;
    case 'practiceDays':
      return `You've practised on ${c.min} different days`;
    default:
      return c.type;
  }
}

export function WhyCard({ why, whyHinglish }) {
  const { state, update } = useApp();
  const hing = state.settings.hinglish && whyHinglish;
  return (
    <section className="card why">
      <div className="card-head">
        <h2>Why learn this?</h2>
        {whyHinglish && (
          <button className={`chip ${state.settings.hinglish ? 'on' : ''}`} onClick={() => update('settings', (s) => ({ ...s, hinglish: !s.hinglish }))}>
            Hinglish
          </button>
        )}
      </div>
      <p className="why-text">{hing ? whyHinglish : why}</p>
    </section>
  );
}

export function PageHead({ kicker, title, back }) {
  return (
    <header className="page-head">
      {back && (
        <a className="back" href={back.href}>
          <Icon.back /> {back.label}
        </a>
      )}
      {kicker && <div className="kicker">{kicker}</div>}
      <h1>{title}</h1>
    </header>
  );
}

/** Pack text: strings, { b: 'bold' } and { a: 'label', href } (external links). */
export function RichText({ parts }) {
  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === 'string') return <span key={i}>{p}</span>;
        if (p.b) return <b key={i}>{p.b}</b>;
        return (
          <a key={i} href={p.href} target="_blank" rel="noreferrer">
            {p.a} ↗
          </a>
        );
      })}
    </>
  );
}
