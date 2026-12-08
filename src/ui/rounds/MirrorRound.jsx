import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../store.jsx';
import { pack, signById } from '../pack.js';
import { SignVideos } from '../Video.jsx';
import { useCamera, recordClip, CameraView } from '../camera.jsx';
import { ClipPlayer } from '../ClipPlayer.jsx';
import { saveClip } from '../recordings.js';
import { unlockedSigns, metSigns } from '../../core/session.js';
import { pickMirrorSigns, RATINGS } from '../../core/mirror.js';
import { makeRng } from '../../core/rng.js';

const PER_ROUND = 4;
const RECORD_SECONDS = 5;

// Mirror: copy the sign beside its video, on your camera or in a real mirror,
// then rate yourself. The app does not see or judge your signing.
export default function MirrorRound({ onResult, onEnd }) {
  const { state, update } = useApp();
  const rng = useMemo(() => makeRng((Date.now() ^ 0x2545f491) >>> 0), []);
  const items = useRef(null);
  if (!items.current) {
    const met = new Set(metSigns(state.cards));
    const pool = unlockedSigns(pack, state.lessonState).filter((s) => met.has(s));
    items.current = pickMirrorSigns(pool, state.mirrorLog || [], rng, PER_ROUND);
  }
  const [i, setI] = useState(0);
  const id = items.current[i];
  const cam = useCamera();
  const mirrored = state.settings.mirrorView !== false;
  const [rec, setRec] = useState(null); // { phase: 'count'|'rec'|'review', n?, take? }
  const [saved, setSaved] = useState(0);
  const control = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    if (!id) onEnd(items.current.length ? `${items.current.length} sign${items.current.length === 1 ? '' : 's'} mirrored.` : 'Mirror practice needs signs you have met. Learn a few first.');
  }, [id, onEnd]);

  // Turn the camera on by itself if you used it last time (the browser remembers the permission).
  useEffect(() => {
    if (state.settings.mirrorCamera) cam.start().then((ok) => !ok && update('settings', (s) => ({ ...s, mirrorCamera: false })));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      control.current?.stop();
    },
    [],
  );

  if (!id) return null;
  const sign = signById[id];

  const setCameraPref = (on) => update('settings', (s) => ({ ...s, mirrorCamera: on }));
  const cameraOn = async () => {
    if (await cam.start()) setCameraPref(true);
  };
  const cameraOff = () => {
    cam.stop();
    setRec(null);
    setCameraPref(false);
  };

  const record = () => {
    timers.current.forEach(clearTimeout);
    setRec({ phase: 'count', n: 3 });
    timers.current = [
      setTimeout(() => setRec({ phase: 'count', n: 2 }), 1000),
      setTimeout(() => setRec({ phase: 'count', n: 1 }), 2000),
      setTimeout(() => {
        try {
          control.current = recordClip(cam.stream, RECORD_SECONDS);
        } catch {
          setRec({ phase: 'failed' });
          return;
        }
        setRec({ phase: 'rec' });
        control.current.done.then(
          (take) => setRec({ phase: 'review', take }),
          () => setRec({ phase: 'failed' }),
        );
      }, 3000),
    ];
  };

  const keep = async () => {
    const t = rec.take;
    setRec(null);
    await saveClip({ lang: pack.id, signId: id, at: Date.now(), mime: t.mime, seconds: t.seconds, size: t.blob.size, blob: t.blob });
    setSaved((n) => n + 1);
  };

  const rate = (rating) => {
    timers.current.forEach(clearTimeout);
    control.current?.stop();
    setRec(null);
    setSaved(0);
    update('mirrorLog', (log) => [...(log || []).slice(-999), { signId: id, rating, at: Date.now() }]);
    onResult(RATINGS[rating].ok);
    setI((k) => k + 1);
  };

  const busy = Boolean(rec) && rec.phase !== 'failed'; // finish (keep or discard) a recording before rating
  return (
    <div className="round-body mirror" key={id}>
      <div className="count">
        Sign {i + 1} of {items.current.length}
      </div>
      <div className="big-meaning">
        {sign.meaning.en}
        <small>{sign.meaning.hi}</small>
      </div>
      <div className="mirror-grid">
        <div>
          <div className="mirror-label">The sign</div>
          <SignVideos sign={sign} />
        </div>
        <div>
          <div className="mirror-label">You</div>
          {cam.status === 'on' ? (
            <>
              <div className="video-frame cam-frame">
                {rec?.phase === 'review' ? null : <CameraView stream={cam.stream} mirrored={mirrored} />}
                {rec?.phase === 'count' && <div className="cam-count">{rec.n}</div>}
                {rec?.phase === 'rec' && <div className="cam-rec">● Recording</div>}
              </div>
              {rec?.phase === 'review' && (
                <div className="cam-review">
                  <ClipPlayer blob={rec.take.blob} mirrored={mirrored} caption={`Your take · ${rec.take.seconds} s · not saved yet`} />
                </div>
              )}
              <div className="row">
                {!rec && (
                  <button className="btn" onClick={record}>
                    Record {RECORD_SECONDS} s
                  </button>
                )}
                {rec?.phase === 'rec' && (
                  <button className="btn" onClick={() => control.current?.stop()}>
                    Stop
                  </button>
                )}
                {rec?.phase === 'review' && (
                  <>
                    <button className="btn primary" onClick={keep}>
                      Keep recording
                    </button>
                    <button className="btn" onClick={() => setRec(null)}>
                      Discard
                    </button>
                  </>
                )}
                {rec?.phase === 'failed' && <span className="fine">Recording didn't work in this browser. You can still practise with the camera.</span>}
                {(!rec || rec.phase === 'failed') && (
                  <button className="linklike" onClick={cameraOff}>
                    Turn camera off
                  </button>
                )}
              </div>
              {saved > 0 && (
                <p className="fine">
                  Saved on this device ({saved}). Compare your recordings over time in <a href="#/recordings">Your recordings</a>.
                </p>
              )}
            </>
          ) : (
            <div className="cam-off">
              <p>
                Copy the sign in a mirror, or turn on your camera to see yourself beside the video. Your camera stays on this device: nothing is uploaded, and
                recordings are only made when you press Record.
              </p>
              <button className="btn" onClick={cameraOn} disabled={cam.status === 'starting'}>
                {cam.status === 'starting' ? 'Starting camera…' : 'Turn on camera'}
              </button>
              {cam.status === 'denied' && <p className="fine">Camera permission was refused. You can allow it in the browser's site settings, or keep using a mirror.</p>}
              {(cam.status === 'unavailable' || cam.status === 'error') && <p className="fine">No camera could be opened here. A mirror works just as well.</p>}
            </div>
          )}
        </div>
      </div>
      <p className="fine">
        Compare the five parts: handshape, where it's made, movement, palm direction, and your face. The app doesn't judge your signing: you do, honestly.
      </p>
      <div className="grades three">
        {Object.entries(RATINGS).map(([k, r]) => (
          <button key={k} className={`grade ${k === 'matched' ? 'good' : k === 'notYet' ? 'again' : ''}`} onClick={() => rate(k)} disabled={busy}>
            <b>{r.label}</b>
          </button>
        ))}
      </div>
    </div>
  );
}
