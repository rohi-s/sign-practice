import { useEffect, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { SignVideos } from '../Video.jsx';
import { PageHead } from '../parts.jsx';
import { isKnown, DIRECTIONS, cardId } from '../../core/srs.js';
import { lessonOfSign } from '../../core/session.js';
import { lastRatings, RATINGS } from '../../core/mirror.js';
import { listClips } from '../recordings.js';

function statusOf(cards, id) {
  const cs = DIRECTIONS.map((d) => cards[cardId(id, d)]);
  if (cs.every((c) => isKnown(c))) return 'known';
  if (cs.some(Boolean)) return 'met';
  return '';
}

export default function Signs() {
  const { state } = useApp();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const match = (s) => !query || s.meaning.en.toLowerCase().includes(query) || s.meaning.hi.toLowerCase().includes(query) || s.gloss.toLowerCase().includes(query);
  return (
    <div className="page">
      <PageHead kicker="Dictionary" title="Signs" />
      <input className="search" type="search" placeholder="Search in English or Hindi…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search signs" />
      {pack.lessons
        .filter((l) => l.signs.length)
        .map((l) => {
          const list = l.signs.map((id) => signById[id]).filter(match);
          if (!list.length) return null;
          return (
            <section key={l.id}>
              <h2 className="section-title">{l.title}</h2>
              <div className="sign-grid">
                {list.map((s) => {
                  const st = statusOf(state.cards, s.id);
                  return (
                    <a key={l.id + s.id} className={`sign-chip ${st}`} href={`#/sign/${s.id}`}>
                      <b>{s.meaning.en}</b>
                      <span>{s.meaning.hi}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          );
        })}
      <p className="fine">
        {pack.ui.signsFooter} Links checked {pack.checkedOn}.
      </p>
    </div>
  );
}

export function SignPage({ id }) {
  const s = signById[id];
  const { state } = useApp();
  if (!s) return <div className="page"><PageHead title="Sign not found" back={{ href: '#/signs', label: 'Signs' }} /></div>;
  const lesson = pack.lessons.find((l) => l.id === lessonOfSign(pack, id));
  const cards = DIRECTIONS.map((d) => state.cards[cardId(id, d)]);
  const mirror = lastRatings(state.mirrorLog || [])[id];
  return (
    <div className="page">
      <PageHead back={{ href: '#/signs', label: 'Signs' }} kicker={s.gloss} title={s.meaning.en} />
      <p className="lead">Hindi: {s.meaning.hi}</p>
      <section className="card">
        <SignVideos sign={s} />
      </section>
      <section className="card">
        <h2>Your progress</h2>
        <ul className="plain">
          <li>Sign → meaning: {describe(cards[0])}</li>
          <li>Meaning → sign: {describe(cards[1])}</li>
          <li>Mirror: {mirror ? `last time “${RATINGS[mirror.rating].label}”` : 'not mirrored yet'}</li>
        </ul>
        <RecordingsLink id={id} />
        {lesson && (
          <p>
            From the lesson <a href={`#/lesson/${lesson.id}`}>{lesson.title}</a>.
          </p>
        )}
      </section>
    </div>
  );
}

function describe(c) {
  if (!c) return 'not studied yet';
  if (c.intervalDays === 0) return 'learning (comes back soon)';
  return `next review in ${c.intervalDays} day${c.intervalDays === 1 ? '' : 's'}`;
}

function RecordingsLink({ id }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    listClips(pack.id).then((cs) => setN(cs.filter((c) => c.signId === id).length), () => {});
  }, [id]);
  if (!n) return null;
  return (
    <p>
      <a href={`#/recordings/${id}`}>
        Your recordings of this sign ({n})
      </a>
    </p>
  );
}
