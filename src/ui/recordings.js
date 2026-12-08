// Your own practice recordings: short video clips of you signing, kept ONLY
// on this device (IndexedDB). Nothing is uploaded. In demo mode (?demo) they
// live in memory and disappear when the tab closes.
//
// Clip: { id, lang, signId, at, mime, seconds, size, blob }

import { isDemoMode } from './store.jsx';

const DB = 'sign-practice-recordings';
const STORE = 'clips';

let dbPromise = null;
function db() {
  if (!dbPromise)
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => {
        const s = req.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
        s.createIndex('lang', 'lang');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => {
        dbPromise = null;
        reject(req.error);
      };
    });
  return dbPromise;
}

function tx(mode, fn) {
  return db().then(
    (d) =>
      new Promise((resolve, reject) => {
        const t = d.transaction(STORE, mode);
        const result = fn(t.objectStore(STORE));
        t.oncomplete = () => resolve(result.result ?? result.value);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      }),
  );
}

const memory = { clips: [], next: 1 };
const meta = ({ blob, ...m }) => m; // eslint-disable-line no-unused-vars

/** Save a clip; returns its id. */
export async function saveClip(clip) {
  if (isDemoMode()) {
    const c = { ...clip, id: memory.next++ };
    memory.clips.push(c);
    return c.id;
  }
  // Ask the browser not to clear our storage when space runs low (best effort).
  navigator.storage?.persist?.().catch(() => {});
  return tx('readwrite', (s) => s.add(clip));
}

/** Metadata of every clip for a language (no video data), oldest first. */
export async function listClips(lang) {
  if (isDemoMode()) return memory.clips.filter((c) => c.lang === lang).map(meta);
  const all = await tx('readonly', (s) => s.index('lang').getAll(lang));
  return all.map(meta).sort((a, b) => a.at - b.at);
}

export async function getClip(id) {
  if (isDemoMode()) return memory.clips.find((c) => c.id === id) ?? null;
  return (await tx('readonly', (s) => s.get(id))) ?? null;
}

export async function deleteClip(id) {
  if (isDemoMode()) {
    memory.clips = memory.clips.filter((c) => c.id !== id);
    return;
  }
  await tx('readwrite', (s) => s.delete(id));
}

export async function deleteAllClips(lang) {
  for (const c of await listClips(lang)) await deleteClip(c.id);
}

/** A file name for downloading a clip. */
export function clipFileName(clip, gloss) {
  const ext = clip.mime?.includes('mp4') ? 'mp4' : 'webm';
  const d = new Date(clip.at);
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return `my-sign-${String(gloss).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${stamp}.${ext}`;
}
