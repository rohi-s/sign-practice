import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { useProgressSnapshot } from '../parts.jsx';
import { lessonStatus, STATUS_LABEL } from '../lessonStatus.js';

export default function Path() {
  const { state } = useApp();
  const snap = useProgressSnapshot();
  const core = pack.lessons.filter((l) => l.track !== 'culture');
  const culture = pack.lessons.filter((l) => l.track === 'culture');
  const row = (l, n) => {
    const st = lessonStatus(l, state.lessonState, snap);
    return (
      <li key={l.id}>
        <a className={`path-item ${st}`} href={`#/lesson/${l.id}`}>
          <span className="path-num">{n}</span>
          <span className="path-body">
            <span className="path-title">{l.title}</span>
            <span className="path-meta">
              {l.signs.length ? `${l.signs.length} signs · ` : ''}
              {STATUS_LABEL[st]}
            </span>
          </span>
        </a>
      </li>
    );
  };
  return (
    <div className="page">
      <header className="page-head">
        <div className="kicker">Lesson path</div>
        <h1>From zero to conversation</h1>
      </header>
      <p className="lead">
        {pack.ui.pathIntro}
      </p>
      <section>
        <h2 className="section-title">Core</h2>
        <ol className="path">{core.map((l, i) => row(l, i))}</ol>
      </section>
      <section>
        <h2 className="section-title">Culture and etiquette</h2>
        <ol className="path">{culture.map((l) => row(l, 'C'))}</ol>
      </section>
      <section className="card soft">
        <h2>Coming next</h2>
        <ul className="plain">
          {pack.comingNext.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="fine">{pack.ui.pathFooter}</p>
      </section>
    </div>
  );
}
