import { useEffect, useRef, useState } from 'react';
import { Bar } from './Video.jsx';
import { getClip } from './recordings.js';

/** Plays one of your own recordings (by id, or a fresh blob), looping, with speed control. */
export function ClipPlayer({ id, blob, mirrored = true, caption }) {
  const el = useRef(null);
  const [src, setSrc] = useState(null);
  const [missing, setMissing] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    let url = null;
    let cancelled = false;
    (blob ? Promise.resolve({ blob }) : getClip(id)).then((c) => {
      if (cancelled) return;
      if (!c?.blob) return setMissing(true);
      url = URL.createObjectURL(c.blob);
      setSrc(url);
    });
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, blob]);

  useEffect(() => {
    if (el.current) el.current.playbackRate = speed;
  }, [speed, src]);

  const toggle = () => {
    const v = el.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  return (
    <figure className="video clip">
      <div className="video-frame">
        {src && (
          <video
            ref={el}
            className={`video-file ${mirrored ? 'mirrored' : ''}`}
            src={src}
            muted
            playsInline
            loop
            autoPlay
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={toggle}
          />
        )}
        {missing && <div className="video-msg">This recording is no longer on this device.</div>}
      </div>
      {src && (
        <Bar
          playing={playing}
          onToggle={toggle}
          onReplay={() => {
            el.current.currentTime = 0;
            el.current.play().catch(() => {});
          }}
          speed={speed}
          onSpeed={setSpeed}
        />
      )}
      {caption && <figcaption className="video-credit">{caption}</figcaption>}
    </figure>
  );
}
