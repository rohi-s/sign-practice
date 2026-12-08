// The ISL language pack, assembled from its parts. A reference only gets a
// `verifiedOn` date if scripts/verify-isl.mjs checked it, so validatePack
// rejects anything that hasn't been verified.

import { sources } from './sources.js';
import { signs as rawSigns } from './signs.js';
import { lessons as rawLessons, fingerspellWords } from './lessons.js';
import { verified } from './verified.js';

const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;

function ytRef([videoId, title]) {
  return { source: 'islrtc', url: watchUrl(videoId), videoId, title, verifiedOn: verified.videos[videoId]?.verifiedOn, embed: true };
}

function linkRef(r) {
  return { ...r, verifiedOn: verified.links[r.url]?.verifiedOn };
}

const signs = rawSigns.map((s) => ({
  id: s.id,
  gloss: s.gloss,
  meaning: { en: s.en, hi: s.hi },
  refs: s.yt.map(ytRef),
}));

const lessons = rawLessons.map((l) => ({
  ...l,
  watch: (l.watch || []).map((w) => ({ label: w.label, ref: ytRef(w.yt) })),
  extraWatch: (l.extraWatch || []).map((w) => ({ label: w.label, ref: ytRef(w.yt) })),
  extra: (l.extra || []).map((x) => ({ ...x, links: (x.links || []).map(linkRef) })),
}));

// The letters are taught by ISLRTC's alphabet module; every letter points to it.
const alphabetModule = rawLessons.find((l) => l.id === 'alphabet').watch[0].yt;
const letters = Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => [c, { refs: [ytRef(alphabetModule)] }]));

export const isl = {
  id: 'isl',
  name: 'Indian Sign Language',
  shortName: 'ISL',
  region: 'India',
  sources,
  fingerspelling: { hands: 2, letters, words: fingerspellWords },
  signs,
  lessons,
  checkedOn: verified.checkedOn,
  comingNext: [
    'Questions (what, where, who, when, why, how)',
    'People, family and relations',
    'Food, daily routine and everyday things',
    'Colours, shapes, money and time',
    'Simple sentences, questions and negatives',
    'Facial expressions and using space',
    'Conversations: ISLRTC dialogues (market, travel, school, doctor)',
  ],
  // Pack-specific app text. Rich text: strings, { b } for bold, { a, href } for links.
  ui: {
    lessonsIntro: 'Each lesson opens with why it matters, shows the official ISLRTC videos, then feeds the signs into a short daily practice loop.',
    pathIntro: "The path follows ISLRTC's own self-learning course, so the videos you learn from are official. Go in order; the culture lessons can be done any time.",
    pathFooter: "Every new lesson uses verified ISLRTC videos, checked before it's added.",
    community: [
      "This app is a practice companion. Signing with Deaf people is how ISL really becomes yours. When you're ready, look at ISLRTC's courses or a Deaf-led class near you. ",
      { a: 'ISLRTC website', href: sources.islrtc.url },
    ],
    notesNote: 'Written for this app as guidance. The ISLRTC videos are the reference for every sign.',
    signsFooter: 'All videos: ISLRTC ISL Dictionary, played from YouTube.',
    letterVideos: 'the ISLRTC alphabet video',
    credits: [
      [
        'Every sign video is from the official ISL Dictionary and courses of the ',
        { b: sources.islrtc.credit },
        ". Videos play from YouTube through its embedded player; nothing is copied. Used for non-commercial learning with acknowledgement, as ISLRTC's ",
        { a: 'FAQ', href: sources.islrtc.terms },
        ' asks.',
      ],
      ['Extra reading links to the ', { a: 'NIOS Indian Sign Language course', href: sources.nios.url }, '.'],
    ],
    checkNote: "it exists, it's from ISLRTC, and the title matches the sign.",
  },
};

export const signById = Object.fromEntries(signs.map((s) => [s.id, s]));
