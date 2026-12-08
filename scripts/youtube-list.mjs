#!/usr/bin/env node
// List the videos in a YouTube playlist, or the playlists on a channel.
// Metadata only (video id + title): nothing is downloaded. Used to find the
// official ISLRTC video for each sign; the app then plays it through YouTube's
// own embedded player and credits ISLRTC.
//
//   node scripts/youtube-list.mjs videos <playlistId>      > out.json
//   node scripts/youtube-list.mjs playlists <channelId>    > out.json

const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0';

async function getText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function initialData(html) {
  const i = html.indexOf('ytInitialData = ');
  if (i < 0) throw new Error('No ytInitialData on page');
  // Find the end of the JSON object by bracket matching (strings aware).
  const s = i + 'ytInitialData = '.length;
  let depth = 0;
  let inStr = false;
  for (let j = s; j < html.length; j++) {
    const c = html[j];
    if (inStr) {
      if (c === '\\') j++;
      else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return JSON.parse(html.slice(s, j + 1));
  }
  throw new Error('Unterminated ytInitialData');
}

function walk(o, visit) {
  if (Array.isArray(o)) for (const x of o) walk(x, visit);
  else if (o && typeof o === 'object') {
    visit(o);
    for (const k in o) walk(o[k], visit);
  }
}

function collect(data, items, seen) {
  let token = null;
  walk(data, (o) => {
    if (o.playlistVideoRenderer) {
      const v = o.playlistVideoRenderer;
      const title = (v.title?.runs || []).map((r) => r.text).join('') || v.title?.simpleText;
      if (!seen.has(v.videoId)) {
        seen.add(v.videoId);
        items.push({ id: v.videoId, title });
      }
    }
    if (o.lockupViewModel) {
      const v = o.lockupViewModel;
      const title = v.metadata?.lockupMetadataViewModel?.title?.content;
      if (v.contentId && !seen.has(v.contentId)) {
        seen.add(v.contentId);
        items.push({ id: v.contentId, title, type: v.contentType });
      }
    }
    // Only the "load more" item's token; other tokens (sort menus etc.) restart the list.
    // (older pages: continuationItemRenderer; newer: continuationItemViewModel)
    const more = o.continuationItemRenderer || o.continuationItemViewModel;
    if (more) {
      walk(more, (c) => {
        if (c.continuationCommand?.token && !token) token = c.continuationCommand.token; // first = the list's own "load more"
      });
    }
  });
  return token;
}

async function list(url) {
  const html = await getText(url);
  const key = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1];
  const version = html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1] || '2.20240101.00.00';
  const items = [];
  const seen = new Set();
  let token = collect(initialData(html), items, seen);
  let pages = 0;
  while (token && pages < 200) {
    pages++;
    const res = await fetch(`https://www.youtube.com/youtubei/v1/browse${key ? `?key=${key}` : ''}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: version, hl: 'en' } }, continuation: token }),
    });
    if (!res.ok) throw new Error(`continuation ${res.status}`);
    const before = items.length;
    token = collect(await res.json(), items, seen);
    if (items.length === before && !token) break;
    await new Promise((r) => setTimeout(r, 250)); // be polite
  }
  return items;
}

const [mode, id] = process.argv.slice(2);
if (mode === 'videos' && id) {
  const items = await list(`https://www.youtube.com/playlist?list=${id}`);
  console.log(JSON.stringify({ playlist: id, fetchedOn: new Date().toISOString().slice(0, 10), items }, null, 1));
} else if (mode === 'playlists' && id) {
  const items = await list(`https://www.youtube.com/channel/${id}/playlists`);
  console.log(JSON.stringify({ channel: id, fetchedOn: new Date().toISOString().slice(0, 10), items }, null, 1));
} else {
  console.error('usage: youtube-list.mjs videos <playlistId> | playlists <channelId>');
  process.exit(1);
}
