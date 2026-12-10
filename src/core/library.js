// "My library": links and videos YOU collect while learning (any lesson
// pages, YouTube videos, articles). Saved only on this device, never in the
// app's public code. Videos play through YouTube's own player when their
// owner allows embedding; everything else opens on its own site.

const YT_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be', 'www.youtube-nocookie.com', 'youtube-nocookie.com']);
const ID = /^[A-Za-z0-9_-]{11}$/;

/** The 11-character video id of a YouTube link, or null. */
export function youTubeId(url) {
  let u;
  try {
    u = new URL(String(url).trim());
  } catch {
    return null;
  }
  if (!YT_HOSTS.has(u.hostname)) return null;
  let id = null;
  if (u.hostname === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (u.pathname === '/watch') id = u.searchParams.get('v');
  else {
    const m = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
    if (m) id = m[1];
  }
  return id && ID.test(id) ? id : null;
}

/** Check and tidy what the learner typed. Returns { item } or { error }. */
export function makeItem({ url, title = '', note = '', lesson = null, author = '' }, now = Date.now()) {
  const raw = String(url || '').trim();
  let u;
  try {
    u = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return { error: 'That doesn’t look like a web address.' };
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return { error: 'Only web links (https://…) can be saved.' };
  if (!u.hostname.includes('.')) return { error: 'That doesn’t look like a web address.' };
  const videoId = youTubeId(u.href);
  const clean = videoId ? `https://www.youtube.com/watch?v=${videoId}` : u.href;
  return {
    item: {
      id: `m${now.toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
      url: clean,
      videoId,
      title: String(title).trim().slice(0, 200) || (videoId ? 'YouTube video' : u.hostname.replace(/^www\./, '')),
      author: String(author).trim().slice(0, 120),
      note: String(note).trim().slice(0, 500),
      lesson: lesson || null,
      addedAt: now,
    },
  };
}

const sameThing = (a, b) => (a.videoId && a.videoId === b.videoId) || a.url === b.url;

/** Add (or, if already saved, update) an item; newest first. */
export function addItem(list, item) {
  const rest = list.filter((x) => !sameThing(x, item));
  const old = list.find((x) => sameThing(x, item));
  return [{ ...item, ...(old ? { id: old.id, addedAt: old.addedAt } : {}) }, ...rest];
}

export function removeItem(list, id) {
  return list.filter((x) => x.id !== id);
}

export function updateItem(list, id, changes) {
  return list.map((x) => (x.id === id ? { ...x, ...changes, id: x.id } : x));
}

/** Items tied to a lesson (curated resources list their lessons in `lessons`). */
export function forLesson(items, lessonId) {
  return items.filter((x) => x.lesson === lessonId || (x.lessons || []).includes(lessonId));
}
