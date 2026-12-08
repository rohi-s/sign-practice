// The front camera, for mirror practice. Video stays on this device: it is
// shown on screen and, only when you press Record, saved to IndexedDB.
import { useCallback, useEffect, useRef, useState } from 'react';

export function useCamera() {
  const [stream, setStream] = useState(null);
  const [status, setStatus] = useState('off'); // off | starting | on | denied | unavailable | error
  const ref = useRef(null);

  const stop = useCallback(() => {
    ref.current?.getTracks().forEach((t) => t.stop());
    ref.current = null;
    setStream(null);
    setStatus('off');
  }, []);

  const start = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) return setStatus('unavailable');
    setStatus('starting');
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      ref.current = s;
      setStream(s);
      setStatus('on');
      return true;
    } catch (e) {
      setStatus(e?.name === 'NotAllowedError' || e?.name === 'SecurityError' ? 'denied' : e?.name === 'NotFoundError' || e?.name === 'OverconstrainedError' ? 'unavailable' : 'error');
      return false;
    }
  }, []);

  useEffect(() => () => ref.current?.getTracks().forEach((t) => t.stop()), []);
  return { stream, status, start, stop };
}

const TYPES = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];

/**
 * Record the stream for up to maxSeconds. Returns { stop(), done } where
 * done resolves to { blob, mime, seconds }.
 */
export function recordClip(stream, maxSeconds = 5) {
  const mime = TYPES.find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || '';
  const rec = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), videoBitsPerSecond: 900_000 });
  const chunks = [];
  const t0 = performance.now();
  const done = new Promise((resolve, reject) => {
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      const type = rec.mimeType || mime || 'video/webm';
      resolve({ blob: new Blob(chunks, { type }), mime: type, seconds: Math.round((performance.now() - t0) / 100) / 10 });
    };
    rec.onerror = (e) => reject(e.error || new Error('recording failed'));
  });
  rec.start(250);
  const timer = setTimeout(() => rec.state !== 'inactive' && rec.stop(), maxSeconds * 1000);
  return {
    stop: () => {
      clearTimeout(timer);
      if (rec.state !== 'inactive') rec.stop();
    },
    done,
  };
}

/** Live camera preview. Mirrored by default, like a real mirror. */
export function CameraView({ stream, mirrored = true }) {
  const el = useRef(null);
  useEffect(() => {
    if (el.current && el.current.srcObject !== stream) el.current.srcObject = stream;
  }, [stream]);
  return <video ref={el} className={`cam ${mirrored ? 'mirrored' : ''}`} autoPlay muted playsInline aria-label="Your camera" />;
}
