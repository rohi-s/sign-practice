import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { Video } from '../Video.jsx';
import { unlockedSigns, metSigns, lessonOfSign } from '../../core/session.js';
import { makeQuestion, signAccuracy } from '../../core/quiz.js';
import { makeRng, weightedPick } from '../../core/rng.js';

const meaningOf = (id) => signById[id].meaning.en;

function choicePool(answer, pool) {
  const lesson = lessonOfSign(pack, answer);
  const sameLesson = pool.filter((id) => lessonOfSign(pack, id) === lesson);
  if (sameLesson.length >= 4) return sameLesson;
  const isLetter = (id) => Boolean(signById[id].letter);
  const sameKind = pool.filter((id) => isLetter(id) === isLetter(answer));
  return sameKind.length >= 4 ? sameKind : pool;
}

export default function QuizRound({ onResult, onEnd }) {
  const { state, update } = useApp();
  const rng = useMemo(() => makeRng((Date.now() ^ 0x5bd1e995) >>> 0), []);
  const pool = useMemo(() => {
    const met = new Set(metSigns(state.cards));
    return unlockedSigns(pack, state.lessonState).filter((s) => met.has(s));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- fixed for the round
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState(null);
  const [last, setLast] = useState(null);

  const q = useMemo(() => {
    // Weaker signs come up more often; never the same sign twice in a row.
    const answer = weightedPick(
      pool.filter((id) => id !== last || pool.length === 1),
      (id) => 1.3 - (signAccuracy(state.quizLog, id) ?? 0.5),
      rng,
    );
    if (!answer) return null;
    // Choices come from the same lesson when possible (numbers among numbers, colours among colours),
    // else letters among letters and words among words, so the answer isn't obvious.
    const question = makeQuestion(answer, choicePool(answer, pool), meaningOf, rng);
    if (!question) return null;
    const refs = signById[answer].refs;
    return { ...question, ref: refs[Math.floor(rng() * refs.length)] }; // any published version
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!q) onEnd('Watch and choose needs at least 4 signs you have met. Learn a few more first.');
  }, [q, onEnd]);
  if (!q) return null;

  const choose = (id) => {
    if (picked) return;
    setPicked(id);
    const correct = id === q.answer;
    update('quizLog', (log) => [...log.slice(-499), { signId: q.answer, lessonId: lessonOfSign(pack, q.answer), correct, at: Date.now() }]);
    onResult(correct);
  };
  const next = () => {
    setLast(q.answer);
    setPicked(null);
    setN((k) => k + 1);
  };

  return (
    <div className="round-body" key={n}>
      <p className="prompt">What does this sign mean?</p>
      <Video refData={q.ref} hidden={!picked} quiz />
      <div className="choices">
        {q.choices.map((id) => {
          const cls = !picked ? '' : id === q.answer ? 'right' : id === picked ? 'wrong' : 'dim';
          return (
            <button key={id} className={`choice ${cls}`} onClick={() => choose(id)} disabled={!!picked && id !== q.answer && id !== picked}>
              {meaningOf(id)}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className="feedback">
          <p>{picked === q.answer ? 'Right!' : `It's “${meaningOf(q.answer)}”. Watch it once more now that you know.`}</p>
          <button className="btn primary big" onClick={next}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
