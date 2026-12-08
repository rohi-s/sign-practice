// Sign videos shipped with the app (ASL Signbank copies under media/).
// Each is loaded whole and kept in the Cache API, so once seen (or after
// "Save all videos for offline") it plays without internet. The `?v=` in a
// media path is the video's checksum, so an updated video gets a new entry.

export const MEDIA_CACHE = 'sign-practice-media-v1';

const abs = (path) => new URL(path, document.baseURI).href;

async function openCache() {
  if (!('caches' in window)) return null;
  try {
    return await caches.open(MEDIA_CACHE);
  } catch {
    return null; // e.g. private mode
  }
}

export async function loadMedia(path) {
  const url = abs(path);
  const cache = await openCache();
  const hit = cache && (await cache.match(url));
  if (hit) return hit.blob();
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (cache) await cache.put(url, res.clone()).catch(() => {});
  return res.blob();
}

/** Every media file in a pack (signs and letters): { paths, bytes }. */
export function packMedia(pack) {
  const out = new Map();
  const add = (r) => r.media && out.set(r.media, r.bytes || 0);
  for (const s of pack.signs) s.refs.forEach(add);
  for (const l of Object.values(pack.fingerspelling?.letters || {})) l.refs.forEach(add);
  return { paths: [...out.keys()], bytes: [...out.values()].reduce((a, b) => a + b, 0) };
}

/** How many of these media files are already saved on this device. */
export async function countSaved(paths) {
  const cache = await openCache();
  if (!cache) return 0;
  const have = new Set((await cache.keys()).map((r) => r.url));
  return paths.filter((p) => have.has(abs(p))).length;
}

/** Download every missing file; drops old versions that are no longer used. */
export async function saveAll(paths, onProgress = () => {}) {
  const cache = await openCache();
  if (!cache) throw new Error('This browser cannot save videos for offline use.');
  const wanted = new Set(paths.map(abs));
  for (const req of await cache.keys()) if (!wanted.has(req.url)) await cache.delete(req);
  let done = 0;
  let failed = 0;
  for (const url of wanted) {
    if (!(await cache.match(url))) {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(String(res.status));
        await cache.put(url, res);
      } catch {
        failed++;
      }
    }
    onProgress(++done, wanted.size);
  }
  return { saved: done - failed, failed };
}
