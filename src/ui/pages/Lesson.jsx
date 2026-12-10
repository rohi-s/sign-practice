import { useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { Video, SignVideos } from '../Video.jsx';
import { WhyCard, ReadyList, PageHead, useProgressSnapshot } from '../parts.jsx';
import { lessonStatus, STATUS_LABEL } from '../lessonStatus.js';
import { isKnown } from '../../core/srs.js';
import { cardIdsFor } from '../../core/session.js';
import { forLesson } from '../../core/library.js';
import { Resource } from '../Resource.jsx';

const PRACTICE_LABEL = { learnNew: 'learn new signs', review: 'flashcards', watchChoose: 'watch and choose', fingerspell: 'fingerspelling drill', mirror: 'mirror' };

export default function Lesson({ id }) {
  const { state, update } = useApp();
  const snap = useProgressSnapshot();
  const lesson = pack.lessons.find((l) => l.id === id);
  const [watchIdx, setWatchIdx] = useState(0);
  const [showExtra, setShowExtra] = useState(false);
  const [signIdx, setSignIdx] = useState(0);
  if (!lesson) return <div className="page"><PageHead title="Lesson not found" back={{ href: '#/path', label: 'Path' }} /></div>;

  const st = lessonStatus(lesson, state.lessonState, snap);
  const started = state.lessonState.started?.includes(lesson.id);
  const isDone = state.lessonState.done?.includes(lesson.id);
  const core = pack.lessons.filter((l) => l.track !== 'culture');
  const next = lesson.track !== 'culture' ? core[core.indexOf(lesson) + 1] : null;

  const start = () =>
    update('lessonState', (ls) => ({ ...ls, started: [...new Set([...(ls.started || []), lesson.id])], current: lesson.track === 'culture' && ls.current ? ls.current : lesson.id }));
  const markDone = () =>
    update('lessonState', (ls) => ({
      ...ls,
      started: [...new Set([...(ls.started || []), lesson.id, ...(next ? [next.id] : [])])],
      done: [...new Set([...(ls.done || []), lesson.id])],
      current: next ? next.id : ls.current,
    }));

  const w = lesson.watch[watchIdx];
  return (
    <div className="page">
      <PageHead back={{ href: '#/path', label: 'Path' }} kicker={`${lesson.track === 'culture' ? 'Culture' : 'Lesson'} · ${STATUS_LABEL[st]}`} title={lesson.title} />

      <WhyCard why={lesson.why} whyHinglish={lesson.whyHinglish} />

      {lesson.watch.length > 0 && (
        <section className="card">
          <h2>Watch</h2>
          {lesson.watch.length > 1 && (
            <div className="tabs wrap">
              {lesson.watch.map((x, i) => (
                <button key={x.ref.videoId} className={i === watchIdx ? 'on' : ''} onClick={() => setWatchIdx(i)}>
                  {i + 1}. {x.label.split(': ').pop()}
                </button>
              ))}
            </div>
          )}
          <p className="fine">{w.label}</p>
          <Video key={w.ref.videoId} refData={w.ref} autoplay={false} />
        </section>
      )}

      {lesson.watch.length === 0 && lesson.signs.length > 0 && (
        <section className="card">
          <h2>Watch the signs</h2>
          <p className="fine">Pick a sign, watch it at 0.5× first, then copy it a few times. Your practice loop will bring them back.</p>
          <div className="tabs wrap" role="tablist">
            {lesson.signs.map((sid, i) => (
              <button key={sid} role="tab" aria-selected={i === signIdx} className={i === signIdx ? 'on' : ''} onClick={() => setSignIdx(i)}>
                {signById[sid].letter || signById[sid].meaning.en.split(',')[0]}
              </button>
            ))}
          </div>
          <SignVideos key={lesson.signs[signIdx]} sign={signById[lesson.signs[signIdx]]} />
        </section>
      )}

      {lesson.tips?.length > 0 && (
        <section className="card">
          <h2>Study notes</h2>
          <ul className="plain">
            {lesson.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="fine">{pack.ui.notesNote}</p>
        </section>
      )}

      {lesson.signs.length > 0 && (
        <section className="card">
          <h2>Signs in this lesson</h2>
          <div className="sign-grid">
            {lesson.signs.map((sid) => {
              const s = signById[sid];
              const ids = cardIdsFor(sid);
              const known = ids.every((c) => isKnown(state.cards[c]));
              const met = ids.some((c) => state.cards[c]);
              return (
                <a key={sid} className={`sign-chip ${known ? 'known' : met ? 'met' : ''}`} href={`#/sign/${sid}`}>
                  <b>{s.meaning.en}</b>
                  <span>{known ? 'Known' : met ? 'Learning' : 'New'}</span>
                </a>
              );
            })}
          </div>
        </section>
      )}

      <section className="card">
        <h2>Practise</h2>
        {lesson.practice.length > 0 ? (
          <p>This lesson adds to your daily loop: {lesson.practice.map((p) => PRACTICE_LABEL[p]).join(', ')}.</p>
        ) : (
          <p>Nothing to drill here: watch, read, and tick the checklist below.</p>
        )}
        <div className="row">
          {!started && (
            <button className="btn primary" onClick={start}>
              Start this lesson
            </button>
          )}
          {started && lesson.practice.length > 0 && (
            <a className="btn primary" href={lesson.practice.length === 1 ? `#/practice/${lesson.practice[0]}` : '#/practice'}>
              Practise now
            </a>
          )}
          {started && !isDone && (
            <button className="btn" onClick={markDone}>
              {next ? `Done, on to “${next.title}”` : 'Mark as done'}
            </button>
          )}
          {isDone && next && (
            <a className="btn" href={`#/lesson/${next.id}`}>
              Next: {next.title}
            </a>
          )}
        </div>
      </section>

      <MoreToWatch lessonId={lesson.id} mine={state.library || []} />

      <ReadyList lesson={lesson} />

      {(lesson.extra?.length > 0 || lesson.extraWatch?.length > 0) && (
        <section className="card extra">
          <button className="disclosure" onClick={() => setShowExtra(!showExtra)} aria-expanded={showExtra}>
            <h2>Extra (optional)</h2>
            <span>{showExtra ? 'Hide' : 'Show'}</span>
          </button>
          {showExtra && (
            <div>
              {lesson.extra.map((x) => (
                <div key={x.title} className="extra-item">
                  <h3>{x.title}</h3>
                  {x.text && <p>{x.text}</p>}
                  {x.links.length > 0 && (
                    <ul className="plain">
                      {x.links.map((l) => (
                        <li key={l.url}>
                          <a href={l.url} target="_blank" rel="noreferrer">
                            {l.label} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {lesson.extraWatch.map((x) => (
                <div key={x.ref.videoId} className="extra-item">
                  <h3>{x.label}</h3>
                  <Video refData={x.ref} autoplay={false} compact />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

/** Curated resources for this lesson, plus what you saved for it in your library. */
function MoreToWatch({ lessonId, mine }) {
  const items = [...forLesson(pack.resources || [], lessonId), ...forLesson(mine, lessonId)];
  return (
    <section className="card">
      <h2>More to watch</h2>
      {items.length > 0 ? (
        <ul className="resources">
          {items.map((r) => (
            <Resource key={r.id} item={r} mine={mine.includes(r)} />
          ))}
        </ul>
      ) : (
        <p className="fine">Nothing extra for this lesson yet.</p>
      )}
      <p className="fine">
        Found something good? Save it in the <a href="#/library">Library</a> and pick this lesson: it will show up here.
      </p>
    </section>
  );
}
