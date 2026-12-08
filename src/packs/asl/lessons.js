// The ASL lesson path (our own order, by everyday usefulness). Every sign
// video comes from ASL Signbank. Text written here (why, tips, extra) is plain
// study guidance: it never describes how a sign is made — the videos do that.

const NAD = { label: 'NAD: American Sign Language', source: 'nad', url: 'https://nad.org/knowledge-hub/american-sign-language/' };
const WIKI_ASL = { label: 'Wikipedia: American Sign Language', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/American_Sign_Language' };
const WIKI_DEAF = { label: 'Wikipedia: Deaf culture', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Deaf_culture' };
const LIFEPRINT = { label: 'Lifeprint ASL University: a free full course by a Deaf teacher (Dr. Bill Vicars)', source: 'lifeprint', url: 'https://www.lifeprint.com/' };

const letters = (from, to) => [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter((c) => c >= from && c <= to).map((c) => `letter-${c.toLowerCase()}`);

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
      'ASL is its own language with its own grammar. It is not English on the hands, and it is different from Indian Sign Language and British Sign Language.',
      'Set up a practice spot: good light on your face and hands, a plain background, and your camera at chest height so your whole upper body is in view.',
      'The videos in this app come from ASL Signbank, a research dictionary. Each shows one sign, slowly and clearly. Use 0.5× speed and loop as much as you like.',
    ],
    signs: [],
    practice: [],
    extra: [{ title: 'About ASL', text: 'Short, trustworthy introductions to ASL and why it matters to the Deaf community.', links: [NAD, WIKI_ASL] }],
    readyWhen: [
      { type: 'selfCheck', id: 'parts', text: 'I can name the five parts of a sign' },
      { type: 'selfCheck', id: 'spot', text: 'I have a practice spot: good light, plain background, camera at chest height' },
    ],
  },
  {
    id: 'culture',
    title: 'Deaf culture and etiquette',
    track: 'culture',
    why: 'ASL belongs to the Deaf community. Knowing a little about its culture and manners (how to get attention, keep eye contact and introduce yourself as a learner) makes your first real conversations comfortable, for them and for you.',
    whyHinglish: 'ASL Deaf community ki bhasha hai. Thoda culture aur manners jaanne se (attention kaise lena, eye contact rakhna, khud ko learner ki tarah introduce karna) tumhari pehli real conversations dono ke liye comfortable hongi.',
    tips: [
      '"Deaf" with a capital D is often used for people who belong to the Deaf community and use sign language. Ask people how they like to be described.',
      'Learning from Deaf teachers and the Deaf community is the best way to learn ASL. This app is a practice companion, not a replacement.',
      'Read the links below. They are the reference for this lesson, not the app.',
    ],
    signs: ['deaf', 'hearing', 'sign'],
    practice: ['learnNew', 'review', 'mirror'],
    extra: [{ title: 'Read', text: 'Deaf culture, community and identity.', links: [WIKI_DEAF, NAD] }],
    readyWhen: [
      { type: 'selfCheck', id: 'read', text: 'I read about Deaf culture and could explain two things to a friend' },
      { type: 'known', signs: ['deaf', 'hearing', 'sign'], share: 1, minDays: 3 },
    ],
  },
  {
    id: 'greetings',
    title: 'Greetings',
    track: 'core',
    why: 'Greetings are the first thing you will sign with anyone. HELLO, GOOD, NICE and MEET open almost every conversation, and they are easy wins that build confidence.',
    whyHinglish: 'Greetings sabse pehle sign karoge, kisi ke saath bhi. HELLO, GOOD, NICE aur MEET lagbhag har conversation shuru karte hain. Yeh easy wins hain jo confidence banate hain.',
    tips: [
      'Watch each sign at 0.5×, then full speed. Copy the face as well as the hands.',
      'For now, learn each sign on its own. Whole phrases (like "nice to meet you") will come in a later lesson from a real source, so you learn the natural way to say them.',
    ],
    signs: ['hello', 'bye', 'good', 'morning', 'nice', 'meet', 'how', 'fine', 'later'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['hello', 'bye', 'good', 'morning', 'nice', 'meet', 'how', 'fine', 'later'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'greet', text: 'I can sign HELLO and BYE-BYE without looking at the app' },
    ],
  },
  {
    id: 'polite',
    title: 'Polite words and "please repeat"',
    track: 'core',
    why: 'As a beginner you will often need to ask someone to slow down or repeat, and to say thank you and sorry. These signs keep a conversation going even when you don\'t understand everything.',
    whyHinglish: 'Beginner ho, toh baar baar "dheere" aur "phir se" bolna padega, aur thank you, sorry bhi. Yeh signs conversation chalu rakhte hain, chahe tum sab kuch na samjho.',
    tips: [
      'SLOW, AGAIN and DON\'T-KNOW are your lifeline in real conversations. Practise them until they are automatic.',
      'Some signs have more than one version. Learn the first one well, and recognise the others when you see them.',
    ],
    signs: ['thank-you', 'welcome', 'please', 'sorry', 'excuse', 'yes', 'no', 'again', 'slow', 'understand', 'dont-know', 'wait'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['thank-you', 'welcome', 'please', 'sorry', 'excuse', 'yes', 'no', 'again', 'slow', 'understand', 'dont-know', 'wait'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'repair', text: 'I can ask someone to sign slowly or again without thinking' },
    ],
  },
  {
    id: 'alphabet-1',
    title: 'The alphabet: A to M',
    track: 'core',
    why: 'Fingerspelling lets you spell names, places and any word you don\'t know the sign for yet, starting with your own name. ASL fingerspelling uses one hand, and each letter has its own handshape.',
    whyHinglish: 'Fingerspelling se tum naam, jagah aur koi bhi word spell kar sakte ho jiska sign abhi nahi aata, sabse pehle apna naam. ASL fingerspelling ek haath se hoti hai, aur har letter ka apna handshape hai.',
    tips: [
      'Learn a few letters at a time. Watch each letter\'s video and copy it with your dominant hand.',
      'Keep your hand steady and in front of your shoulder. Clear and smooth beats fast.',
      'The fingerspelling drill only uses words made of letters you have unlocked.',
    ],
    signs: letters('A', 'M'),
    practice: ['learnNew', 'review', 'watchChoose', 'fingerspell', 'mirror'],
    readyWhen: [
      { type: 'known', signs: letters('A', 'M'), share: 0.9, minDays: 3 },
      { type: 'quizAccuracy', min: 0.85, lastN: 10 },
    ],
  },
  {
    id: 'alphabet-2',
    title: 'The alphabet: N to Z',
    track: 'core',
    why: 'With the second half of the alphabet you can spell anything, including your full name and city. Then the fingerspelling drill opens up to every word.',
    whyHinglish: 'Alphabet ke doosre half ke saath tum kuch bhi spell kar sakte ho, apna poora naam aur shehar bhi. Phir fingerspelling drill mein saare words aa jaate hain.',
    tips: [
      'Watch every letter at 0.5× as well as full speed: some details, like a small movement or the palm direction, are easy to miss.',
      'Practise spelling your own name every day until it flows.',
    ],
    signs: letters('N', 'Z'),
    practice: ['learnNew', 'review', 'watchChoose', 'fingerspell', 'mirror'],
    readyWhen: [
      { type: 'known', signs: letters('N', 'Z'), share: 0.9, minDays: 3 },
      { type: 'selfCheck', id: 'myname', text: 'I can fingerspell my own full name smoothly' },
      { type: 'fingerspellSpeed', maxMs: 700 },
    ],
  },
  {
    id: 'introductions',
    title: 'Introducing yourself',
    track: 'core',
    why: 'After hello, the next thing anyone asks is your name and who you are. With these signs you can take part in your first real exchange: your name, whether you are Deaf or hearing, and that you are learning to sign.',
    whyHinglish: 'Hello ke baad sab tumhara naam aur tum kaun ho, yeh poochte hain. In signs se tumhari pehli real baat-cheet ho sakti hai: tumhara naam, tum Deaf ho ya hearing, aur tum sign seekh rahe ho.',
    tips: [
      'ASL Signbank writes I and YOU as IX (short for "index", a pointing sign). Watch where the signer points.',
      'Fingerspell your name. In the Deaf community, name signs are given to you by Deaf people. Don\'t invent your own.',
      'Questions like WHAT and WHERE come with a questioning face. Watch the signer\'s face, not just the hands.',
    ],
    signs: ['i-me', 'you', 'my', 'your', 'name', 'what', 'where', 'deaf', 'hearing', 'sign', 'learn', 'student', 'know'],
    practice: ['learnNew', 'review', 'watchChoose', 'fingerspell', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['i-me', 'you', 'my', 'your', 'name', 'what', 'where', 'deaf', 'hearing', 'sign', 'learn', 'student', 'know'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'intro', text: 'I can sign my name (fingerspelled), that I am hearing, and that I am learning to sign' },
    ],
  },
  {
    id: 'numbers-1-10',
    title: 'Numbers 1–10',
    track: 'core',
    why: 'Numbers come up all the time: age, time, prices, phone numbers. 1–10 are the building blocks for every bigger number.',
    whyHinglish: 'Numbers har jagah aate hain: umar, time, daam, phone number. 1–10 har bade number ki neev hain.',
    tips: ['Practise counting up and down, then sign random digits, such as the digits of a phone number.', 'Watch the palm direction in each number video: it is part of the sign.'],
    signs: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], share: 0.9, minDays: 3 },
      { type: 'quizAccuracy', min: 0.9, lastN: 10 },
      { type: 'selfCheck', id: 'digits', text: 'I can sign the digits of a phone number' },
    ],
  },
];

export const comingNext = [
  'Numbers 11–100, money and time',
  'Family and people',
  'Questions (who, when, why, which) and the question face',
  'Food, home and daily routine',
  'Feelings, colours and describing things',
  'Simple sentences, negation and using space',
  'Conversations and phrases, from a real source',
];

export const learnMore = [LIFEPRINT, NAD];

// Fingerspelling words. Many use only A–M so the drill works after the first alphabet lesson.
export const fingerspellWords = [
  'CAB', 'BAD', 'DAD', 'MAD', 'HAM', 'JAM', 'MILK', 'BIKE', 'CAKE', 'LAMB', 'FACE', 'HALL', 'BELL', 'DEAL', 'MEAL', 'LIME', 'HIKE', 'GAME', 'FILM', 'HELM', 'MAIL', 'IDEA', 'BLADE', 'CHILD', 'CABLE', 'MAGIC', 'MEDAL',
  'CAT', 'DOG', 'SUN', 'BUS', 'TEA', 'CUP', 'PEN', 'BOX', 'RICE', 'BOOK', 'DOOR', 'FISH', 'GIFT', 'HAND', 'KING',
  'ROTI', 'CHAI', 'GOA', 'AGRA', 'PUNE', 'DELHI', 'MUMBAI', 'KERALA',
  'ASHA', 'RAVI', 'AMIT', 'NEHA', 'ARJUN', 'MEERA', 'KABIR', 'PRIYA', 'ROHAN', 'SITA',
  'TRAIN', 'WATER', 'MANGO', 'APPLE', 'HOUSE', 'TABLE', 'PHONE', 'MUSIC', 'LIGHT',
  'FRIEND', 'SCHOOL', 'MARKET', 'GARDEN', 'YELLOW', 'PURPLE', 'QUIZ', 'ZEBRA', 'JAZZ', 'VOTE', 'WAX',
];
