#!/usr/bin/env node
// Look up signs in ASL Signbank (https://aslsignbank.com, CC BY-NC-SA 4.0).
// Used to choose the ASL pack's signs; prints gloss id, ID gloss, translation
// equivalents (English keywords) and the public video path.
//
//   node scripts/signbank.mjs "<translation regex>" [more…]
//   e.g. node scripts/signbank.mjs "^hello$" "^thank you$"

export const SIGNBANK = 'https://aslsignbank.com';
export const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0 (personal learning app; low volume)';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getText(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw Object.assign(new Error(`${res.status} ${url}`), { status: res.status });
      return await res.text();
    } catch (e) {
      // Retry dropped connections and server hiccups, politely; a 404 is final.
      if (i >= tries || (e.status && e.status < 500 && e.status !== 429)) throw e;
      await sleep(2000 * i);
    }
  }
}

const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** One search-result row: { id, gloss, translations[], video, image, entry } */
export async function glossRow(id) {
  const h = await getText(`${SIGNBANK}/dictionary/ajax/glossrow/${id}/`);
  const cells = [...h.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()));
  const video = h.match(/(\/dictionary\/protected_media\/glossvideo\/[^"']+\.mp4)/)?.[1] ?? null;
  const image = h.match(/(\/dictionary\/protected_media\/glossimage\/[^"']+)/)?.[1] ?? null;
  const texts = cells.filter(Boolean);
  return {
    id: Number(id),
    gloss: texts[0] ?? null,
    translations: (texts.find((t) => t.includes(',')) ?? texts[2] ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    video: video && `${SIGNBANK}${decode(video)}`,
    image: image && `${SIGNBANK}${decode(image)}`,
    entry: `${SIGNBANK}/dictionary/gloss/${id}.html`,
  };
}

/** Gloss ids whose translation equivalents match a regex (Signbank's own search). */
export async function search(translationRegex) {
  const h = await getText(`${SIGNBANK}/signs/search/?translation=${encodeURIComponent(translationRegex)}`);
  const m = h.match(/objects_on_this_page = \[([^\]]*)\]/);
  return m ? m[1].split(',').map((s) => s.trim()).filter(Boolean).map(Number) : [];
}

/** Gloss ids whose ID gloss matches a regex, e.g. "^WEEK[a-z0-9]*$" (variants have lowercase suffixes). */
export async function searchGloss(glossRegex) {
  const h = await getText(`${SIGNBANK}/signs/search/?search=${encodeURIComponent(glossRegex)}`);
  const m = h.match(/objects_on_this_page = \[([^\]]*)\]/);
  return m ? m[1].split(',').map((s) => s.trim()).filter(Boolean).map(Number) : [];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const q of process.argv.slice(2)) {
    const ids = await search(q);
    console.log(`\n${q}  (${ids.length} result${ids.length === 1 ? '' : 's'})`);
    for (const id of ids.slice(0, 8)) {
      const r = await glossRow(id);
      console.log(`  ${String(r.id).padStart(5)}  ${(r.gloss || '').padEnd(22)} ${r.video ? 'video' : 'NO VIDEO'}  [${r.translations.join(', ')}]`);
    }
  }
}
