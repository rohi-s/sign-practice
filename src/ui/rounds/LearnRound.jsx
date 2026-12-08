import { useEffect, useRef, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { SignVideos } from '../Video.jsx';
import { unlockedSigns, metSigns, cardIdsFor } from '../../core/session.js';
import { newCard } from '../../core/srs.js';
import { MINUTE } from '../../core/dates.js';

const PER_ROUND = 3;

export default function LearnRound({ onResult, onEnd }) {
  const { state, update } = useApp();
  const items = useRef(null);
  if (!items.current) {
    const met = new Set(metSigns(state.cards));
    items.current = unlockedSigns(pack, state.lessonState).filter((s) => !met.has(s)).slice(0, PER_ROUND);
  }
  const [i, setI] = useState(0);
  const id = items.current[i];
  useEffect(() => {
    if (!id) onEnd(items.current.length ? `${items.current.length} new sign${items.current.length === 1 ? '' : 's'} added to your cards.` : 'No new signs left in your started lessons.');
  }, [id, onEnd]);
  if (!id) return null;
  const sign = signById[id];

  const learned = () => {
    const now = Date.now();
    // First review in ~10 minutes: often later in this same session.
    update('cards', (cs) => {
      const out = { ...cs };
      for (const c of cardIdsFor(id)) if (!out[c]) out[c] = newCard(c, now + 10 * MINUTE);
      return out;
    });
    setI((k) => k + 1);
    onResult(true);
  };

  return (
    <div className="round-body" key={id}>
      <div className="count">
        New sign {i + 1} of {items.current.length}
      </div>
      <div className="big-meaning">
        {sign.meaning.en}
        <small>{sign.meaning.hi}</small>
      </div>
      <SignVideos sign={sign} />
      <ol className="steps">
        <li>Watch it two or three times. Try 0.5× speed.</li>
        <li>Copy it three times. Check your handshape, where the sign is made, the movement, and your face.</li>
        <li>Sign it once more without looking, thinking of the meaning.</li>
      </ol>
      <div className="row">
        <button className="btn primary big" onClick={learned}>
          I've practised it
        </button>
        <button className="btn" onClick={() => setI((k) => k + 1)}>
          Skip for now
        </button>
      </div>
    </div>
  );
}
