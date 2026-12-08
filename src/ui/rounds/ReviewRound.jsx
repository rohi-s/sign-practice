import { useEffect, useRef, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { Video, SignVideos } from '../Video.jsx';
import { dueCardIds, unlockedSigns } from '../../core/session.js';
import { parseCardId, review, newCard } from '../../core/srs.js';

const GRADES = [
  ['again', 'Forgot', 'Comes back in a few minutes'],
  ['hard', 'Hard', 'Got it, with effort'],
  ['good', 'Got it', ''],
  ['easy', 'Easy', 'Show it less often'],
];

export default function ReviewRound({ onResult, onEnd }) {
  const { state, update } = useApp();
  const queue = useRef(null);
  if (!queue.current) queue.current = dueCardIds(state.cards, unlockedSigns(pack, state.lessonState), Date.now()).slice(0, 25);
  const retries = useRef({});
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const id = queue.current[i];

  useEffect(() => {
    if (!id) onEnd(queue.current.length ? 'All due cards reviewed.' : 'Nothing was due for review.');
  }, [id, onEnd]);
  if (!id) return null;

  const { signId, direction } = parseCardId(id);
  const sign = signById[signId];
  const grade = (g) => {
    const now = Date.now();
    update('cards', (cs) => ({ ...cs, [id]: review(cs[id] || newCard(id, now), g, now) }));
    if (g === 'again' && (retries.current[id] || 0) < 2) {
      retries.current[id] = (retries.current[id] || 0) + 1;
      queue.current.push(id); // try again later in this round
    }
    setShown(false);
    setI((k) => k + 1);
    onResult(g !== 'again');
  };

  return (
    <div className="round-body" key={`${id}-${i}`}>
      <div className="count">
        Card {i + 1} of {queue.current.length}
      </div>
      {direction === 'sign2meaning' ? (
        <>
          <p className="prompt">What does this sign mean?</p>
          <Video refData={sign.refs[0]} hidden={!shown} quiz />
        </>
      ) : (
        <>
          <p className="prompt">Sign this, then check yourself:</p>
          <div className="big-meaning">
            {sign.meaning.en}
            <small>{sign.meaning.hi}</small>
          </div>
          {shown && <SignVideos sign={sign} />}
        </>
      )}
      {!shown ? (
        <button className="btn primary big" onClick={() => setShown(true)}>
          {direction === 'sign2meaning' ? 'Show answer' : 'Show the sign'}
        </button>
      ) : (
        <>
          {direction === 'sign2meaning' && (
            <div className="big-meaning answer">
              {sign.meaning.en}
              <small>{sign.meaning.hi}</small>
            </div>
          )}
          <p className="prompt small">{direction === 'sign2meaning' ? 'Did you know it?' : 'Did your sign match? Hands, place, movement and face.'}</p>
          <div className="grades">
            {GRADES.map(([g, label, hint]) => (
              <button key={g} className={`grade ${g}`} onClick={() => grade(g)}>
                <b>{label}</b>
                {hint && <span>{hint}</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
