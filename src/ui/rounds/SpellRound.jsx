import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack } from '../pack.js';
import { SignVideos } from '../Video.jsx';
import { spellableWords } from '../../core/session.js';
import { afterWord, pickWord, timeline, updateLetterStats, lettersPerSecond, normalize } from '../../core/fingerspell.js';
import { makeRng } from '../../core/rng.js';

// "Spell it": the app paces the letters, you fingerspell along, then mark yourself honestly.
export default function SpellRound({ onResult }) {
  const { state, update } = useApp();
  const fs = state.fingerspell;
  const rng = useMemo(() => makeRng((Date.now() ^ 0x9e3779b9) >>> 0), []);
  const recent = useRef([]);
  const [word, setWord] = useState(null);
  const [phase, setPhase] = useState('show'); // show | run | mark | letters
  const [at, setAt] = useState(-1);
  const [tripped, setTripped] = useState([]);
  const [showRef, setShowRef] = useState(false);
  const [refLetter, setRefLetter] = useState(null);
  const timers = useRef([]);
  const words = useMemo(() => spellableWords(pack, state.lessonState), [state.lessonState]);

  const maxLength = fs.msPerLetter > 800 ? 5 : fs.msPerLetter > 550 ? 7 : Infinity;
  const nextWord = () => {
    const w = pickWord(words, fs.letterStats || {}, rng, { recent: recent.current, maxLength });
    recent.current = [...recent.current.slice(-8), w];
    setWord(w);
    setPhase('show');
    setAt(-1);
    setTripped([]);
    setRefLetter(null);
  };
  useEffect(nextWord, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    setPhase('run');
    const { steps, totalMs } = timeline(word, fs.msPerLetter);
    const lead = 900; // a moment to get your hands ready
    setAt(-1);
    timers.current = steps.map((s, i) => setTimeout(() => setAt(i), lead + s.start));
    timers.current.push(setTimeout(() => { setAt(-1); setPhase('mark'); }, lead + totalMs + 300));
  };

  const finish = (correct, missedLetters = []) => {
    const letters = [...normalize(word)];
    const perLetter = letters.map((letter, i) => ({ letter, ok: !missedLetters.includes(i) }));
    update('fingerspell', (f) => ({
      ...f,
      ...afterWord(f, correct),
      letterStats: correct || missedLetters.length ? updateLetterStats(f.letterStats || {}, perLetter) : f.letterStats,
    }));
    onResult(correct);
    nextWord();
  };

  if (!word) return null;
  const letters = [...normalize(word)];
  const steps = timeline(word, fs.msPerLetter).steps;

  return (
    <div className="round-body spell">
      <div className="count">Pace: {lettersPerSecond(fs.msPerLetter)} letters / second</div>
      <p className="prompt">{phase === 'show' ? 'Fingerspell this word when the letters light up:' : phase === 'run' ? 'Spell along…' : 'How did it go?'}</p>
      <div className={`spell-word ${phase}`} aria-live="polite">
        {letters.map((l, i) => (
          <span
            key={i}
            className={`${i === at ? 'now' : ''} ${phase === 'run' && i < at ? 'past' : ''} ${steps[i].repeat ? 'repeat' : ''} ${tripped.includes(i) ? 'tripped' : ''}`}
            onClick={() => phase === 'letters' && setTripped((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]))}
          >
            {l}
          </span>
        ))}
      </div>
      {phase === 'show' && (
        <button className="btn primary big" onClick={run}>
          Start
        </button>
      )}
      {phase === 'mark' && (
        <div className="grades two">
          <button className="grade good" onClick={() => finish(true)}>
            <b>Kept up cleanly</b>
          </button>
          <button className="grade again" onClick={() => setPhase('letters')}>
            <b>Stumbled</b>
          </button>
        </div>
      )}
      {phase === 'letters' && (
        <>
          <p className="fine">Tap the letters that tripped you (optional). The drill will give you more words with them.</p>
          <button className="btn primary" onClick={() => finish(false, tripped)}>
            Done
          </button>
        </>
      )}
      <p className="fine">
        Two clean words in a row make it a little faster; a stumble slows it down.{' '}
        <button className="linklike" onClick={() => setShowRef(!showRef)}>
          {showRef ? 'Hide' : 'Check with'} {pack.ui.letterVideos}
        </button>
      </p>
      {showRef && <LetterCheck letters={letters} picked={refLetter} onPick={setRefLetter} />}
    </div>
  );
}

/** Videos to check your letters against: one per letter (ASL), or the alphabet video (ISL). */
function LetterCheck({ letters, picked, onPick }) {
  const uniq = [...new Set(letters)];
  const perLetter = pack.signs.some((s) => s.letter);
  if (!perLetter) {
    const r = pack.fingerspelling.letters.A.refs[0];
    return <SignVideos sign={{ refs: [r] }} />;
  }
  const L = picked && uniq.includes(picked) ? picked : uniq[0];
  const sign = pack.signs.find((s) => s.letter === L);
  return (
    <div className="letter-check">
      <div className="tabs wrap" role="tablist" aria-label="Letter">
        {uniq.map((c) => (
          <button key={c} role="tab" aria-selected={c === L} className={c === L ? 'on' : ''} onClick={() => onPick(c)}>
            {c}
          </button>
        ))}
      </div>
      <SignVideos key={sign.id} sign={sign} />
    </div>
  );
}
