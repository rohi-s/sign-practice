// Where every ASL reference comes from. See CLAUDE.md "Content rules".

export const SIGNBANK_REFERENCE =
  'Hochgesang, J. A., Crasborn, O., & Lillo-Martin, D. (2017–2026). ASL Signbank. https://aslsignbank.com. https://doi.org/10.6084/m9.figshare.9741788';

export const sources = {
  signbank: {
    name: 'ASL Signbank',
    short: 'ASL Signbank (2026)', // the in-text citation their conditions ask for
    url: 'https://aslsignbank.com/',
    terms: 'https://aslsignbank.com/about/conditions/',
    // CC BY-NC-SA 4.0. Their conditions: "You are welcome to re-use and share the images and
    // videos on this website" — cite them, link each video to its entry, use only published
    // (teal background) videos, non-commercial. We ship unmodified copies under media/asl/.
    license: 'CC BY-NC-SA 4.0 (videos re-shared unmodified, with citation and a link to each entry)',
    embedAllowed: true,
    credit: `ASL Signbank, developed and maintained by researchers at the University of Connecticut and Gallaudet University. ${SIGNBANK_REFERENCE}. Licensed CC BY-NC-SA 4.0.`,
  },
  nad: {
    name: 'National Association of the Deaf (NAD)',
    url: 'https://nad.org/knowledge-hub/american-sign-language/',
    license: 'Linked only',
    embedAllowed: false,
  },
  wikipedia: {
    name: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/American_Sign_Language',
    license: 'Linked only (text CC BY-SA)',
    embedAllowed: false,
  },
  lifeprint: {
    // Dr. Bill Vicars (Deaf) asks that his materials and videos NOT be used in apps,
    // even free ones; linking to lifeprint.com is fine. We only recommend the site.
    name: 'Lifeprint / ASL University (Dr. Bill Vicars)',
    url: 'https://www.lifeprint.com/',
    license: 'Linked only (its materials may not be used in apps)',
    embedAllowed: false,
  },
  aslconnect: {
    // Gallaudet University's ASL Connect. Clips play in YouTube's own embedded player
    // (YouTube's terms allow embedding when the owner enables it); never copied.
    name: 'ASL Connect (Gallaudet University)',
    short: 'ASL Connect, Gallaudet University',
    url: 'https://www.youtube.com/channel/UCyAsPO-R0bkIQT_QcKnHZ0g',
    license: 'Standard YouTube licence: embedded with YouTube’s player, never copied',
    embedAllowed: true,
  },
  aslized: {
    // Deaf-led nonprofit. The videos we use are marked "Creative Commons Attribution
    // license (reuse allowed)" on YouTube; we still only embed them.
    name: 'ASLized!',
    short: 'ASLized! (CC BY)',
    url: 'https://www.youtube.com/channel/UC0jdsYSKy1VNhKw79mw0RsA',
    license: 'Creative Commons Attribution (on YouTube): embedded with YouTube’s player',
    embedAllowed: true,
  },
  signlanguage101: {
    // Their terms reserve all rights: linked only.
    name: 'Sign Language 101',
    url: 'https://www.signlanguage101.com/free-lessons/asl-level-1',
    license: 'Linked only (all rights reserved)',
    embedAllowed: false,
  },
  osd: {
    name: 'Oklahoma School for the Deaf',
    url: 'https://courses.osd.k12.ok.us/',
    license: 'Linked only',
    embedAllowed: false,
  },
};
