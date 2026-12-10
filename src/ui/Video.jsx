import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons.jsx';
import { pack } from './pack.js';
import { loadMedia } from './media.js';

// Plays one sign video. Two kinds of reference:
//  - `media` (ASL Signbank): an unmodified copy shipped with the app
//    (CC BY-NC-SA 4.0), played in an HTML5 <video>; cached for offline use.
//  - `videoId` (ISLRTC): played through YouTube's own embedded player, never
//    copied. `hidden` covers the parts of the frame that show the English
//    word (left label panel, top title strip) so quizzes don't give it away.
// Either way the credit line names the source and links to the original.

let apiPromise = null;
function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve(window.YT);
      };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = () => {
        apiPromise = null;
        reject(new Error('offline'));
      };
      document.head.appendChild(s);
      setTimeout(() => reject(new Error('timeout')), 20000);
    });
  }
  return apiPromise;
}

const SPEEDS = [0.5, 0.75, 1];
const NO_EMBED = new URLSearchParams(window.location.search).has('noembed');

const sourceName = (r) => pack.sources[r.source]?.short || pack.sources[r.source]?.name || r.source;

function Credit({ refData, hidden }) {
  const label = refData.title || refData.gloss;
  return (
    <figcaption className="video-credit">
      Video: {refData.credit || sourceName(refData)}
      {!hidden && label ? <> · “{label}”</> : null}
      {!hidden && (
        <>
          {' · '}
          <a href={refData.url} target="_blank" rel="noreferrer">
            {refData.videoId ? 'Open on YouTube' : 'Dictionary entry'} <Icon.external />
          </a>
        </>
      )}
    </figcaption>
  );
}

export function Bar({ playing, onToggle, onReplay, speed, onSpeed }) {
  return (
    <div className="video-bar">
      <button className="icon-btn" onClick={onToggle} aria-label={playing ? 'Pause' : 'Play'}>
        {playing ? <Icon.pause /> : <Icon.play />}
      </button>
      <button className="icon-btn" onClick={onReplay} aria-label="Replay from the start">
        <Icon.replay />
      </button>
      <div className="speed" role="group" aria-label="Playback speed">
        {SPEEDS.map((s) => (
          <button key={s} className={s === speed ? 'on' : ''} onClick={() => onSpeed(s)}>
            {s}×
          </button>
        ))}
      </div>
    </div>
  );
}

/** A video file shipped with the app (loaded whole, so it also plays offline once cached). */
function FileVideo({ refData, hidden, autoplay, compact }) {
  const el = useRef(null);
  const [src, setSrc] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | ready | offline
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(autoplay);

  useEffect(() => {
    let url = null;
    let cancelled = false;
    setStatus('loading');
    loadMedia(refData.media)
      .then((blob) => {
        if (cancelled) return;
        url = URL.createObjectURL(blob);
        setSrc(url);
        setStatus('ready');
      })
      .catch(() => !cancelled && setStatus('offline'));
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [refData.media]);

  useEffect(() => {
    if (el.current) el.current.playbackRate = speed;
  }, [speed, src]);

  const toggle = () => {
    const v = el.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const replay = () => {
    const v = el.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <figure className={`video ${compact ? 'compact' : ''}`}>
      <div className="video-frame">
        {src && (
          <video
            ref={el}
            className="video-file"
            src={src}
            muted
            playsInline
            loop
            autoPlay={autoplay}
            preload="auto"
            disablePictureInPicture
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={toggle}
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = speed;
            }}
          />
        )}
        {status !== 'ready' && (
          <div className="video-msg">
            {status === 'loading' && <span>Loading video…</span>}
            {status === 'offline' && (
              <span>
                <b>This video isn't saved on this device yet.</b>
                <br />
                Connect once to load it, or use Settings → Save all videos for offline.
              </span>
            )}
          </div>
        )}
      </div>
      {status === 'ready' && <Bar playing={playing} onToggle={toggle} onReplay={replay} speed={speed} onSpeed={setSpeed} />}
      <Credit refData={refData} hidden={hidden} />
    </figure>
  );
}

export function Video(props) {
  return props.refData.media ? <FileVideo autoplay {...props} /> : <YouTubeVideo {...props} />;
}

function YouTubeVideo({ refData, hidden = false, quiz = false, autoplay = true, compact = false }) {
  const holder = useRef(null);
  const player = useRef(null);
  const [status, setStatus] = useState('loading'); // loading | ready | offline | error
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(autoplay);
  const speedRef = useRef(1);
  speedRef.current = speed;
  const id = refData.videoId;

  useEffect(() => {
    // `?noembed`: README screenshots show a placeholder, so no YouTube video frame is ever copied into the repo.
    if (NO_EMBED) {
      setStatus('placeholder');
      return undefined;
    }
    if (!navigator.onLine) {
      setStatus('offline');
      return undefined;
    }
    let cancelled = false;
    setStatus('loading');
    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !holder.current) return;
        const el = document.createElement('div');
        holder.current.replaceChildren(el);
        player.current = new YT.Player(el, {
          host: 'https://www.youtube-nocookie.com',
          videoId: id,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: autoplay ? 1 : 0,
            mute: 1, // the signs need no sound; muted autoplay is allowed everywhere
            playsinline: 1,
            loop: 1,
            playlist: id,
            rel: 0,
            controls: quiz ? 0 : 1,
            disablekb: quiz ? 1 : 0,
            fs: quiz ? 0 : 1,
            iv_load_policy: 3,
            cc_load_policy: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              if (cancelled) return;
              setStatus('ready');
              e.target.setPlaybackRate(speedRef.current);
              if (autoplay) e.target.playVideo();
            },
            onStateChange: (e) => !cancelled && setPlaying(e.data === 1),
            onError: () => !cancelled && setStatus('error'),
          },
        });
      })
      .catch(() => !cancelled && setStatus('offline'));
    return () => {
      cancelled = true;
      try {
        player.current?.destroy();
      } catch {
        /* already gone */
      }
      player.current = null;
    };
  }, [id, quiz, autoplay]);

  const call = (fn) => {
    try {
      fn(player.current);
    } catch {
      /* player not ready */
    }
  };
  const changeSpeed = (s) => {
    setSpeed(s);
    call((p) => p.setPlaybackRate(s));
  };

  return (
    <figure className={`video ${compact ? 'compact' : ''}`}>
      <div className="video-frame">
        <div ref={holder} className="video-holder" />
        {status !== 'ready' && (
          <div className="video-msg">
            {status === 'loading' && <span>Loading video…</span>}
            {status === 'offline' && (
              <span>
                <b>This video needs internet.</b>
                <br />
                Everything else works offline. Come back to it when you're connected.
              </span>
            )}
            {status === 'error' && <span>This video couldn't be played here. Try "Open on YouTube" below.</span>}
            {status === 'placeholder' && <span className="placeholder">{sourceName(refData)} video plays here (from YouTube)</span>}
          </div>
        )}
        {hidden && (status === 'ready' || status === 'placeholder') && (
          <>
            <div className="video-cover top" />
            <div className="video-cover left">
              <span>Answer hidden</span>
            </div>
          </>
        )}
      </div>
      {(status === 'ready' || status === 'placeholder') && (
        <Bar
          playing={playing}
          onToggle={() => call((p) => (playing ? p.pauseVideo() : p.playVideo()))}
          onReplay={() => call((p) => { p.seekTo(0, true); p.playVideo(); })}
          speed={speed}
          onSpeed={changeSpeed}
        />
      )}
      <Credit refData={refData} hidden={hidden} />
    </figure>
  );
}

/** All published versions of one sign, as tabs ("Version 1", "Version 2", …). */
export function SignVideos({ sign, hidden = false, quiz = false }) {
  const [i, setI] = useState(0);
  const refs = sign.refs;
  const r = refs[Math.min(i, refs.length - 1)];
  return (
    <div className="sign-videos">
      {refs.length > 1 && !hidden && (
        <div className="tabs" role="tablist">
          {refs.map((ref, k) => (
            <button key={ref.url} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
              Version {k + 1}
            </button>
          ))}
        </div>
      )}
      <Video key={r.url} refData={r} hidden={hidden} quiz={quiz} />
      {refs.length > 1 && !hidden && (
        <p className="fine">{sourceName(r)} has {refs.length} versions of this sign. Learn the first one well; recognise the others when you see them.</p>
      )}
    </div>
  );
}
