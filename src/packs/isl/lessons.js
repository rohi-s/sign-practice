// The ISL lesson path. It follows the order of ISLRTC's own
// "Online Basic Indian Sign Language Course in Self Learning Mode"
// (YouTube playlist PLFjydPMg4DapfRTBMokl09Ht-fhMOAYf6), so grammar and
// conversation are taught by ISLRTC's videos, not invented here.
//
// watch: lesson videos as [videoId, exact title] (checked by `npm run verify`).
// Text written here (why, tips, extra) is plain study guidance: it never
// describes how a sign is made — the videos do that.

const PL_COURSE = 'Online Basic ISL Course (ISLRTC)';
const PL_DISLI = 'Basic Communication in ISL (ISLRTC DISLI)';

export const lessons = [
  {
    id: 'start',
    title: 'Start here: how a sign works',
    track: 'core',
    why: 'Every sign is built from the same few parts. Once you know what they are, you know what to watch for in every video, and you will copy signs much more accurately.',
    whyHinglish: 'Har sign kuch basic parts se banta hai. Jab tum yeh parts jaan loge, tab har video mein pata hoga ki kya dekhna hai, aur signs zyada sahi copy kar paoge.',
    tips: [
      'A sign has five parts: handshape (the shape of your hand), location (where it is made), movement, palm direction, and face/body (facial expression, mouth, head). Change any one and you can change the meaning.',
      'Your face is part of the language, not decoration. Questions, feelings and emphasis are shown on the face.',
      'Set up a practice spot: good light on your face and hands, a plain background, and your camera at chest height so your whole upper body is in view.',
    ],
    watch: [{ label: `${PL_COURSE}: Guideline`, yt: ['5PF6JXzYyUI', 'Guideline'] }],
    signs: [],
    practice: [],
    extra: [
      {
        title: 'ISL is a full language',
        text: 'ISL has its own grammar and is not Hindi or English on the hands. NIOS chapter 1 explains why, and chapter 8 covers the manual (hands) and non-manual (face, body) parts of signs.',
        links: [
          { label: 'NIOS ISL chapter 1: ISL as a complete language (PDF)', source: 'nios', url: 'https://nios.ac.in/media/documents/230-ISL/Ch-1.pdf' },
          { label: 'NIOS ISL chapter 8: Manual and non-manual components (PDF)', source: 'nios', url: 'https://nios.ac.in/media/documents/230-ISL/Ch-8.pdf' },
        ],
      },
    ],
    readyWhen: [
      { type: 'selfCheck', id: 'watched', text: 'I watched the guideline video' },
      { type: 'selfCheck', id: 'parts', text: 'I can name the five parts of a sign' },
      { type: 'selfCheck', id: 'spot', text: 'I have a practice spot: good light, plain background, camera at chest height' },
    ],
  },
  {
    id: 'etiquette',
    title: 'Manners and etiquette',
    track: 'culture',
    why: 'Knowing how Deaf people get attention, keep eye contact and take turns makes your first real conversations comfortable, for them and for you. Good manners matter more than perfect signs.',
    whyHinglish: 'Deaf log kaise attention lete hain, eye contact kaise rakhte hain, baari kaise lete hain: yeh jaanne se tumhari pehli real conversations dono ke liye comfortable hongi. Perfect signs se zyada achhe manners matter karte hain.',
    tips: [
      'Watch the ISLRTC module first; it is the reference for this lesson.',
      '"Deaf" with a capital D is often used for people who belong to the Deaf community and use sign language. Ask people how they like to be described.',
      'Learning from Deaf teachers and the Deaf community is the best way to learn ISL. This app is a practice companion, not a replacement.',
    ],
    watch: [{ label: `${PL_COURSE}: Module 1.1 Manners and etiquettes`, yt: ['n42ohSmbAFI', 'Module 1.1 Manners and etiquettes'] }],
    signs: ['deaf', 'hearing', 'sign-language'],
    practice: ['learnNew', 'review', 'watchChoose'],
    extra: [
      {
        title: 'Deaf culture and identity',
        text: 'NIOS chapters 4 and 5 describe the community of ISL users and Deaf culture in India.',
        links: [
          { label: 'NIOS ISL chapter 4: The community of ISL users (PDF)', source: 'nios', url: 'https://nios.ac.in/media/documents/230-ISL/Ch-4.pdf' },
          { label: 'NIOS ISL chapter 5: Deaf culture and linguistic identity (PDF)', source: 'nios', url: 'https://nios.ac.in/media/documents/230-ISL/Ch-5.pdf' },
        ],
      },
    ],
    readyWhen: [
      { type: 'selfCheck', id: 'watched', text: 'I watched Module 1.1 and could explain two etiquette points to a friend' },
      { type: 'known', signs: ['deaf', 'hearing', 'sign-language'], share: 1, minDays: 3 },
    ],
  },
  {
    id: 'greetings',
    title: 'Greetings',
    track: 'core',
    why: 'Greetings are the first thing you will sign with anyone. A clear "good morning" and "nice to meet you" open every conversation, and they are easy wins that build confidence.',
    whyHinglish: 'Greetings sabse pehle sign karoge, kisi ke saath bhi. Ek clear "good morning" aur "nice to meet you" har conversation shuru karte hain. Yeh easy wins hain jo confidence banate hain.',
    tips: [
      'Watch the module once all the way through, then practise each sign from its own dictionary video.',
      'Copy the face as well as the hands: greetings are friendly.',
    ],
    watch: [
      { label: `${PL_COURSE}: Module 1.2 Greetings`, yt: ['5vHmvYA8Z6Q', 'Module 1.2 Greeting and salutations in Indian Sign Language'] },
      { label: `${PL_DISLI}: Greeting I`, yt: ['U66xltPxeGw', 'Greeting-I | Indian Sign Language'] },
      { label: `${PL_DISLI}: Greeting II`, yt: ['X34sm62vL1E', 'Greeting-II | Indian Sign Language'] },
    ],
    signs: ['good-morning', 'good-afternoon', 'evening', 'good-night', 'bye', 'see-you-tomorrow', 'nice-to-meet-you', 'fine'],
    practice: ['learnNew', 'review', 'watchChoose'],
    readyWhen: [
      { type: 'known', signs: ['good-morning', 'good-afternoon', 'evening', 'good-night', 'bye', 'see-you-tomorrow', 'nice-to-meet-you', 'fine'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'greet', text: 'I can greet someone and say goodbye without looking at the app' },
    ],
  },
  {
    id: 'polite',
    title: 'Polite phrases',
    track: 'core',
    why: 'As a beginner you will often need to ask someone to slow down or repeat, and to say thank you and sorry. These signs keep a conversation going even when you don\'t understand everything.',
    whyHinglish: 'Beginner ho, toh baar baar "dheere", "phir se" bolna padega, aur thank you, sorry bhi. Yeh signs conversation chalu rakhte hain, chahe tum sab kuch na samjho.',
    tips: [
      'Several of these have more than one ISLRTC version. Learn the first one well, and recognise the others when you see them.',
      'SLOW and AGAIN are your lifeline in real conversations. Practise them until they are automatic.',
    ],
    watch: [{ label: `${PL_COURSE}: Module 1.3 Some polite useful phrases`, yt: ['neE5Fg4FVtA', 'Module 1.3 Some polite useful phrases.'] }],
    signs: ['thank-you', 'welcome', 'sorry', 'please', 'excuse-me', 'yes', 'no', 'again', 'slow', 'i-understand', 'i-dont-know', 'wait'],
    practice: ['learnNew', 'review', 'watchChoose'],
    readyWhen: [
      { type: 'known', signs: ['thank-you', 'welcome', 'sorry', 'please', 'excuse-me', 'yes', 'no', 'again', 'slow', 'i-understand', 'i-dont-know', 'wait'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'repair', text: 'I can ask someone to sign slowly or again without thinking' },
      { type: 'selfCheck', id: 'quiz', text: 'I did the ISLRTC Module 1.4 quiz' },
    ],
    extraWatch: [{ label: `${PL_COURSE}: Module 1.4 Quiz`, yt: ['s-4jpblFYQk', 'Module 1.4 Quiz'] }],
  },
  {
    id: 'alphabet',
    title: 'The ISL alphabet (fingerspelling)',
    track: 'core',
    why: 'Fingerspelling lets you spell any name, place or word you don\'t know the sign for yet, starting with your own name. ISL fingerspelling mostly uses two hands, so it takes practice to get smooth.',
    whyHinglish: 'Fingerspelling se tum koi bhi naam, jagah ya word spell kar sakte ho jiska sign abhi nahi aata, sabse pehle apna naam. ISL fingerspelling mostly do haathon se hoti hai, isliye smooth hone mein practice lagti hai.',
    tips: [
      'Learn the letters from the ISLRTC module, a few at a time. Pause and copy each letter.',
      'In the drill, the app shows a word and paces the letters. Spell along, then mark honestly whether you kept up cleanly.',
      'Go for smooth and clear before fast. The pace only speeds up after you get two words right in a row.',
    ],
    watch: [{ label: `${PL_COURSE}: Module 2.1 The ISL manual alphabet`, yt: ['0emXzSDO61U', 'Module 2 .1 Understanding the Indian sign language manual alphabet.'] }],
    signs: [],
    practice: ['fingerspell'],
    readyWhen: [
      { type: 'selfCheck', id: 'letters', text: 'I copied every letter from the module video' },
      { type: 'selfCheck', id: 'myname', text: 'I can fingerspell my own name smoothly' },
      { type: 'fingerspellSpeed', maxMs: 700 },
    ],
  },
  {
    id: 'introductions',
    title: 'Introducing yourself',
    track: 'core',
    why: 'After hello, the next thing anyone asks is your name and who you are. With these signs you can have your first real exchange: "My name is …, I am hearing, I am learning sign language."',
    whyHinglish: 'Hello ke baad sab tumhara naam aur tum kaun ho, yeh poochte hain. In signs se tumhari pehli real baat-cheet ho sakti hai: "Mera naam … hai, main hearing hoon, main sign language seekh raha/rahi hoon."',
    tips: [
      'Watch the module and the ISLRTC introduction dialogue to see how a whole introduction flows, including the questioning face.',
      'Your name: fingerspell it. In Deaf communities, name signs are given to you by Deaf people. Don\'t invent your own.',
    ],
    watch: [
      { label: `${PL_COURSE}: Module 2.2 Introducing oneself`, yt: ['mc_NxVJlhi8', 'Module 2.2 Introducing oneself (name, work, place, etc.)'] },
      { label: `${PL_DISLI}: Introductions`, yt: ['VklFKWhOIrY', 'Introductions | Indian Sign Language'] },
      { label: `${PL_DISLI}: Dialogue: introductions`, yt: ['xNSccED34Tc', 'Dialogue-Introductions | Indian Sign Language'] },
    ],
    signs: ['i-me', 'you', 'my', 'your', 'name', 'my-name-is', 'what-is-your-name', 'deaf', 'hearing', 'sign-language'],
    practice: ['learnNew', 'review', 'watchChoose', 'fingerspell'],
    readyWhen: [
      { type: 'known', signs: ['i-me', 'you', 'my', 'your', 'name', 'my-name-is', 'what-is-your-name', 'deaf', 'hearing', 'sign-language'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'intro', text: 'I can introduce myself: name (fingerspelled), hearing, learning sign language' },
      { type: 'selfCheck', id: 'dialogue', text: 'I can follow most of the ISLRTC introduction dialogue' },
    ],
  },
  {
    id: 'numbers-1-10',
    title: 'Numbers 1–10',
    track: 'core',
    why: 'Numbers come up all the time: age, time, prices, phone numbers, bus routes. 1–10 are the building blocks for every bigger number.',
    whyHinglish: 'Numbers har jagah aate hain: umar, time, daam, phone number, bus number. 1–10 har bade number ki neev hain.',
    tips: [
      'Number signs vary between regions of India. These are ISLRTC\'s standard dictionary signs. If people near you sign them differently, follow them.',
      'Practise counting up and down, and signing random digits, such as the digits of a phone number.',
    ],
    watch: [{ label: `${PL_DISLI}: Number`, yt: ['gjEX78j4hCI', 'Number'] }],
    signs: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    practice: ['learnNew', 'review', 'watchChoose'],
    extra: [
      {
        title: 'Regional variation',
        text: 'ISLRTC has recorded how numbers are signed in different regions. You don\'t need to learn these now, just know that variation is normal.',
        links: [],
      },
    ],
    extraWatch: [
      { label: 'ISLRTC: Numbers 1–10 (Thiruvananthapuram, Kerala)', yt: ['6mGruk5DyJs', 'Numbers 1-10 (Thiruvananthapuram, Kerala)'] },
      { label: 'ISLRTC: Numbers (Mumbai, Maharashtra)', yt: ['UPie9ecbRsI', 'Numbers (Mumbai, Maharashtra)'] },
    ],
    readyWhen: [
      { type: 'known', signs: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], share: 0.9, minDays: 3 },
      { type: 'quizAccuracy', min: 0.9, lastN: 10 },
      { type: 'selfCheck', id: 'digits', text: 'I can sign the digits of a phone number' },
    ],
  },
];

// Fingerspelling practice words: plain English/Indian words and names.
// (Letters only — the letter SHAPES come from the ISLRTC alphabet module.)
export const fingerspellWords = [
  'CAT', 'DOG', 'SUN', 'BUS', 'TEA', 'CUP', 'PEN', 'BAG', 'MAP', 'BOX',
  'MILK', 'RICE', 'BOOK', 'DOOR', 'FISH', 'BIKE', 'CAKE', 'GIFT', 'HAND', 'KING',
  'ROTI', 'DAL', 'CHAI', 'AAM', 'GOA', 'AGRA', 'PUNE', 'DELHI', 'MUMBAI', 'KERALA',
  'ASHA', 'RAVI', 'AMIT', 'NEHA', 'ARJUN', 'MEERA', 'KABIR', 'PRIYA', 'ROHAN', 'SITA',
  'TRAIN', 'METRO', 'WATER', 'MANGO', 'APPLE', 'HOUSE', 'TABLE', 'PHONE', 'MUSIC', 'LIGHT',
  'FRIEND', 'SCHOOL', 'MARKET', 'GARDEN', 'YELLOW', 'PURPLE', 'JAIPUR', 'KOLKATA', 'CHENNAI', 'SANDWICH',
];
