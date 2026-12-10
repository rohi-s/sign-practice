// More to learn from: hand-picked resources, shown by topic in the Library
// and on lesson pages. Two kinds:
//  - youtube: played with YouTube's own embedded player (allowed by YouTube's
//    terms when the owner allows embedding; `npm run verify:asl` checks that,
//    plus the channel and exact title). Never downloaded or copied.
//  - link: opens on the source's own site. Some of these sources do not allow
//    use inside apps (Lifeprint, Sign Language 101), so they are ONLY linked.
// Notes describe what a resource is, never how a sign is made. Clip topics
// come from their titles.

export const GROUPS = {
  phrases: { title: 'Phrases in use', text: 'Short clips of signs and phrases in context, from Deaf-led sources.' },
  courses: { title: 'Free full courses', text: 'Complete beginner courses with phrases and sentences. They open on their own sites.' },
  stories: { title: 'Watch real ASL', text: 'Stories told in ASL. Hard at first: watch for signs you know, then watch again.' },
  culture: { title: 'Deaf culture and history', text: 'Short videos about where ASL comes from.' },
};

export const resources = [
  // Phrases in use (Gallaudet University's ASL Connect)
  { id: 'aslc-doctor', group: 'phrases', kind: 'youtube', source: 'aslconnect', videoId: 'r_olGoOYeoo', title: "Doctor's Office Phrases", author: 'ASL Connect', lessons: ['feelings'], note: 'A 16-second clip.' },
  { id: 'aslc-relationship', group: 'phrases', kind: 'youtube', source: 'aslconnect', videoId: 'KemiAldibrs', title: 'Relationship Status in ASL', author: 'ASL Connect', lessons: ['family', 'people'], note: 'A 14-second clip.' },
  { id: 'aslc-birthday', group: 'phrases', kind: 'youtube', source: 'aslconnect', videoId: 'ExwLJIWP-xE', title: 'Birthday Variants', author: 'ASL Connect', lessons: ['time'], note: 'A 28-second clip.' },
  { id: 'aslc-on-the-go', group: 'phrases', kind: 'youtube', source: 'aslconnect', videoId: '7QnUBRlNVs8', title: 'Signs On The Go!', author: 'ASL Connect', lessons: ['daily-life'], note: 'A 14-second clip.' },

  // Free full courses (link only)
  { id: 'lifeprint-lessons', group: 'courses', kind: 'link', source: 'lifeprint', url: 'https://www.lifeprint.com/asl101/lessons/lessons.htm', title: 'Lifeprint ASL University: all lessons', author: 'Dr. Bill Vicars', note: 'A free, complete ASL course by a Deaf teacher, with vocabulary and practice sentences for every lesson. Its author asks that his material is not used inside apps, so it opens on his site.' },
  { id: 'lifeprint-youtube', group: 'courses', kind: 'link', source: 'lifeprint', url: 'https://www.youtube.com/c/billvicars', title: "Dr. Bill Vicars' video lessons", author: 'Dr. Bill Vicars', note: 'Recorded ASL classes and practice sentences on YouTube.' },
  { id: 'sl101-level1', group: 'courses', kind: 'link', source: 'signlanguage101', url: 'https://www.signlanguage101.com/free-lessons/asl-level-1', title: 'Sign Language 101: ASL Level 1 (free lessons)', author: 'Dr. Byron Bridges', note: 'Free video lessons, including three phrase lessons (see Phrases in use).' },
  { id: 'sl101-common', group: 'phrases', kind: 'link', source: 'signlanguage101', url: 'https://www.signlanguage101.com/free-lessons/asl-level-1/common-phrases', title: 'Essential ASL phrases', author: 'Sign Language 101', lessons: ['greetings', 'polite'], note: 'Opens on Sign Language 101.' },
  { id: 'sl101-everyday', group: 'phrases', kind: 'link', source: 'signlanguage101', url: 'https://www.signlanguage101.com/free-lessons/asl-level-1/everyday-phrases', title: "Phrases you'll use every day", author: 'Sign Language 101', lessons: ['polite', 'introductions'], note: 'Opens on Sign Language 101.' },
  { id: 'sl101-more', group: 'phrases', kind: 'link', source: 'signlanguage101', url: 'https://www.signlanguage101.com/free-lessons/asl-level-1/more-common-phrases', title: 'More common ASL phrases', author: 'Sign Language 101', lessons: ['questions'], note: 'Opens on Sign Language 101.' },
  { id: 'osd-courses', group: 'courses', kind: 'link', source: 'osd', url: 'https://courses.osd.k12.ok.us/', title: 'Oklahoma School for the Deaf: free ASL 1 and ASL 2', author: 'Oklahoma School for the Deaf', note: 'Eight-week online courses with a Deaf instructor and a Deaf culture note in every lesson. Free, with sign-up; they run in sessions.' },
  { id: 'aslc-channel', group: 'courses', kind: 'link', source: 'aslconnect', url: 'https://www.youtube.com/channel/UCyAsPO-R0bkIQT_QcKnHZ0g', title: 'ASL Connect on YouTube', author: 'Gallaudet University', note: "Gallaudet University's channel: short clips on idioms, topics and Deaf culture. Their free online modules are on gallaudet.edu (ASL Connect)." },

  // Watch real ASL (ASLized!, Creative Commons Attribution on YouTube)
  { id: 'aslized-goldilocks', group: 'stories', kind: 'youtube', source: 'aslized', videoId: 'VsV5ScrLdEo', title: 'Goldilocks and the Three Bears in American Sign Language', author: 'ASLized!', lessons: ['family'], cc: true, note: 'About 1½ minutes. You know the story already, which helps.' },
  { id: 'aslized-tortoise', group: 'stories', kind: 'youtube', source: 'aslized', videoId: '2OOMkmu5R5s', title: 'The Tortoise and the Hare in American Sign Language', author: 'ASLized!', cc: true, note: 'About 2½ minutes.' },
  { id: 'aslized-christmas', group: 'stories', kind: 'youtube', source: 'aslized', videoId: '42nXcSIebPE', title: 'The Night Before Christmas in American Sign Language', author: 'ASLized!', cc: true, note: 'About 6 minutes: a poem in ASL. Save it for later.' },

  // Deaf culture and history (ASL Connect)
  { id: 'aslc-where-asl', group: 'culture', kind: 'youtube', source: 'aslconnect', videoId: 'M6kUSoQmeik', title: 'ASL Connect: Did You Know... Where ASL Came From', author: 'ASL Connect', lessons: ['deaf-history'], note: 'A 41-second clip.' },
  { id: 'aslc-stokoe', group: 'culture', kind: 'youtube', source: 'aslconnect', videoId: 'Q6rgZS0z-Vk', title: 'Meet William Stokoe', author: 'ASL Connect', lessons: ['deaf-history'], note: 'A 35-second clip.' },
];
