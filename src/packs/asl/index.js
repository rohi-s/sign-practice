// The ASL language pack, assembled from its parts. A reference only gets a
// `verifiedOn` date if scripts/verify-asl.mjs checked it (entry exists, ID gloss
// and English keyword match, video published, local copy identical), so
// validatePack rejects anything that hasn't been verified.

import { sources } from './sources.js';
import { signs as rawSigns, letterSigns } from './signs.js';
import { lessons as rawLessons, fingerspellWords, comingNext, learnMore } from './lessons.js';
import { verified } from './verified.js';
import { resources as rawResources, GROUPS } from './resources.js';

export const entryUrl = (glossId) => `https://aslsignbank.com/dictionary/gloss/${glossId}.html`;
// ?v= is the start of the video's checksum, so an updated video is never served from an old cache.
export const mediaPath = (glossId) => `media/asl/${glossId}.mp4?v=${verified.entries[glossId]?.sha256?.slice(0, 10) ?? 'unchecked'}`;

function sbRef([glossId, gloss]) {
  return {
    source: 'signbank',
    url: entryUrl(glossId),
    media: mediaPath(glossId),
    bytes: verified.entries[glossId]?.bytes,
    glossId,
    gloss,
    verifiedOn: verified.entries[glossId]?.verifiedOn,
    embed: true,
  };
}

function linkRef(r) {
  return { ...r, verifiedOn: verified.links[r.url]?.verifiedOn };
}

const toSign = (s) => ({
  id: s.id,
  gloss: s.gloss,
  meaning: { en: s.en, hi: s.hi },
  ...(s.letter ? { letter: s.letter } : {}),
  refs: s.sb.map(sbRef),
});

const signs = [...rawSigns, ...letterSigns].map(toSign);

const lessons = rawLessons.map((l) => ({
  ...l,
  watch: [],
  extraWatch: [],
  extra: (l.extra || []).map((x) => ({ ...x, links: (x.links || []).map(linkRef) })),
}));

const ytWatch = (id) => `https://www.youtube.com/watch?v=${id}`;
const resources = rawResources.map((r) => {
  const url = r.kind === 'youtube' ? ytWatch(r.videoId) : r.url;
  const verifiedOn = r.kind === 'youtube' ? verified.videos?.[r.videoId]?.verifiedOn : verified.links[r.url]?.verifiedOn;
  return {
    ...r,
    url,
    ref: { source: r.source, url, title: r.title, verifiedOn, ...(r.kind === 'youtube' ? { videoId: r.videoId, embed: true } : {}) },
  };
});

const letters = Object.fromEntries(letterSigns.map((s) => [s.letter, { signId: s.id, refs: s.sb.map(sbRef) }]));

export const asl = {
  id: 'asl',
  name: 'American Sign Language',
  shortName: 'ASL',
  region: 'USA and Canada',
  sources,
  mainSource: 'signbank',
  fingerspelling: { hands: 1, letters, words: fingerspellWords },
  signs,
  lessons,
  comingNext,
  learnMore: learnMore.map(linkRef),
  resources,
  resourceGroups: GROUPS,
  checkedOn: verified.checkedOn,
  // Pack-specific app text. Rich text: strings, { b } for bold, { a, href } for links.
  ui: {
    lessonsIntro: 'Each lesson opens with why it matters, shows every sign in a short, clear video from ASL Signbank (a research dictionary), then feeds the signs into a short daily practice loop.',
    pathIntro: 'The lessons go from the most useful everyday signs onwards. Every sign video comes from ASL Signbank. Go in order; the culture lessons can be done any time.',
    pathFooter: "Every new lesson uses verified ASL Signbank videos, checked before it's added.",
    community: [
      "This app is a practice companion. Signing with Deaf people is how ASL really becomes yours. For a full, free course by a Deaf teacher, try Lifeprint's ASL University. When you're ready, look for a Deaf-led ASL class (many are online). ",
      { a: 'Lifeprint ASL University', href: sources.lifeprint.url },
      ' · ',
      { a: 'NAD: about ASL', href: sources.nad.url },
    ],
    notesNote: 'Written for this app as guidance. The ASL Signbank videos are the reference for every sign.',
    signsFooter: 'All videos: ASL Signbank (2026), CC BY-NC-SA 4.0, saved with the app so they play offline.',
    letterVideos: 'letter videos',
    credits: [
      ['Every sign video is from ', { b: sources.signbank.credit }, ' ', { a: 'Conditions of use', href: sources.signbank.terms }, '.'],
      [
        "The videos are unmodified copies, saved with the app so they play offline and smoothly in slow motion. They are licensed CC BY-NC-SA 4.0 (non-commercial, share alike), separately from the app's MIT-licensed code. Each video links to its dictionary entry.",
      ],
      [
        'Recommended but not used inside the app: ',
        { a: 'Lifeprint ASL University', href: sources.lifeprint.url },
        ' (a free course by a Deaf teacher, Dr. Bill Vicars) and the ',
        { a: 'National Association of the Deaf', href: sources.nad.url },
        '.',
      ],
    ],
    checkNote: 'the dictionary entry exists, its ID gloss and English keyword match the sign, and the saved video is identical to the published one.',
  },
};

export const signById = Object.fromEntries(signs.map((s) => [s.id, s]));
