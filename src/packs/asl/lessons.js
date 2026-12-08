// The ASL lesson path (our own order, by everyday usefulness). Every sign
// video comes from ASL Signbank. Text written here (why, tips, extra) is plain
// study guidance: it never describes how a sign is made — the videos do that.

const NAD = { label: 'NAD: American Sign Language', source: 'nad', url: 'https://nad.org/knowledge-hub/american-sign-language/' };
const WIKI_ASL = { label: 'Wikipedia: American Sign Language', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/American_Sign_Language' };
const WIKI_DEAF = { label: 'Wikipedia: Deaf culture', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Deaf_culture' };
const WIKI_GRAMMAR = { label: 'Wikipedia: American Sign Language grammar', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/American_Sign_Language_grammar' };
const WIKI_HISTORY = { label: 'Wikipedia: History of American Sign Language', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_American_Sign_Language' };
const WIKI_GALLAUDET = { label: 'Wikipedia: Gallaudet University', source: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Gallaudet_University' };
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
  {
    id: 'questions',
    title: 'Asking questions',
    track: 'core',
    why: "Questions keep a conversation going: who, when, why, which, how many. With WHAT, WHERE and HOW from earlier lessons, you can now ask about almost anything, and show real interest in the person you're talking to.",
    whyHinglish: 'Sawaal se conversation chalti rehti hai: kaun, kab, kyon, kaunsa, kitne. Pehle ke WHAT, WHERE aur HOW ke saath ab tum lagbhag kuch bhi pooch sakte ho, aur saamne wale mein sach mein interest dikha sakte ho.',
    tips: [
      "In ASL your face is part of a question. Watch the signer's face in every question sign, and copy it as well as the hands.",
      'Practise WHO, WHEN, WHY, WHICH and HOW-MANY together with WHAT, WHERE and HOW, so you can tell all eight apart quickly.',
      'How questions are built into sentences (word order, eyebrows) is explained in the Extra link. Learn it from there, and later from a Deaf teacher.',
    ],
    signs: ['who', 'when', 'why', 'which', 'how-many', 'what', 'where', 'how'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['who', 'when', 'why', 'which', 'how-many', 'what', 'where', 'how'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'qface', text: "I copy the signer's face, not just the hands, for every question sign" },
    ],
    extra: [{ title: 'How ASL asks questions', text: 'Optional reading: how questions work in ASL grammar.', links: [WIKI_GRAMMAR] }],
  },
  {
    id: 'family',
    title: 'Family',
    track: 'core',
    why: 'Family is one of the first things people talk about: who you live with, your parents, brothers and sisters. These signs let you answer, and ask, about the people closest to you.',
    whyHinglish: 'Parivaar ke baare mein log sabse pehle baat karte hain: tum kiske saath rehte ho, maa-baap, bhai-behen. In signs se tum apne kareebi logon ke baare mein bata bhi sakte ho aur pooch bhi sakte ho.',
    tips: [
      "Learn the signs in pairs: MOTHER and FATHER, SISTER and BROTHER, SON and DAUGHTER, GRANDMOTHER and GRANDFATHER, HUSBAND and WIFE. Compare each pair's videos side by side.",
      'Several signs have more than one version. Learn the first well and recognise the others.',
      'Make it personal: sign each family member you have, then fingerspell their name.',
    ],
    signs: ['family', 'mother', 'father', 'sister', 'brother', 'baby', 'child', 'son', 'daughter', 'grandmother', 'grandfather', 'husband', 'wife'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['family', 'mother', 'father', 'sister', 'brother', 'baby', 'child', 'son', 'daughter', 'grandmother', 'grandfather', 'husband', 'wife'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'myfamily', text: 'I can sign who is in my family' },
    ],
  },
  {
    id: 'people',
    title: 'People and friends',
    track: 'core',
    why: "Beyond family: friends, men and women, boys and girls, people in general. You'll use these constantly when you describe who you met or who you're talking about.",
    whyHinglish: 'Parivaar ke aage: dost, aadmi-aurat, ladka-ladki, log. Kisse mile ya kiske baare mein baat kar rahe ho, yeh batane mein yeh signs baar baar kaam aayenge.',
    tips: [
      'Watch MAN and BOY, then WOMAN and GIRL, one after the other: notice what is the same and what is different.',
      'Mix these with the family signs in your mirror rounds: say who someone is, then fingerspell a name.',
    ],
    signs: ['friend', 'man', 'woman', 'boy', 'girl', 'people'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['friend', 'man', 'woman', 'boy', 'girl', 'people'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
    ],
  },
  {
    id: 'numbers-11-20',
    title: 'Numbers 11–20',
    track: 'core',
    why: 'Ages, dates, prices and times all need numbers past ten. Each number from 11 to 20 has its own sign to learn, so they deserve their own practice.',
    whyHinglish: 'Umar, taareekh, daam aur time sab ke liye das ke aage ke numbers chahiye. 11 se 20 tak har number ka apna sign hai, isliye inki alag practice zaroori hai.',
    tips: [
      'Some numbers here have more than one version in the dictionary (16, 17, 19). Learn the first version well and recognise the others.',
      "Count from 1 to 20 without stopping, then sign random numbers, such as your age or today's date.",
    ],
    signs: ['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'], share: 0.9, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'count20', text: 'I can count from 1 to 20 without looking' },
    ],
  },
  {
    id: 'time',
    title: 'Time: today, tomorrow, yesterday',
    track: 'core',
    why: 'Time words let you say when things happen: now, today, tomorrow, yesterday, this week, next year. They turn single signs into real plans and stories.',
    whyHinglish: 'Time ke words se tum bata sakte ho ki kuch kab hua ya hoga: abhi, aaj, kal, is hafte, agle saal. Inse single signs asli plans aur kahaniyon mein badal jaate hain.',
    tips: [
      'Learn TODAY, TOMORROW and YESTERDAY as a set, and NOW with them.',
      'Then DAY, WEEK, MONTH, YEAR. Say aloud in your head what you did yesterday and will do tomorrow, signing the time word first.',
    ],
    signs: ['time', 'now', 'today', 'tomorrow', 'yesterday', 'day', 'week', 'month', 'year', 'afternoon'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['time', 'now', 'today', 'tomorrow', 'yesterday', 'day', 'week', 'month', 'year', 'afternoon'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
    ],
  },
  {
    id: 'days',
    title: 'Days of the week',
    track: 'core',
    why: "Making plans with someone needs the days of the week. Seven signs, and you can say when you're free, when your class is, or when you'll meet.",
    whyHinglish: 'Kisi ke saath plan banane ke liye hafte ke din chahiye. Saat signs, aur tum bata sakte ho ki kab free ho, class kab hai, ya kab miloge.',
    tips: [
      'Practise them in order, Monday to Sunday, then in random order.',
      'Some days have more than one version in the dictionary. Learn the first and recognise the others.',
    ],
    signs: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], share: 0.9, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
    ],
  },
  {
    id: 'food',
    title: 'Food and drink',
    track: 'core',
    why: "Eating and drinking come up every day, at home and with friends. Being able to say you're hungry or thirsty, or offer tea or water, is real, useful communication.",
    whyHinglish: 'Khaana-peena roz ki baat hai, ghar par bhi aur doston ke saath bhi. Bhookh ya pyaas batana, ya chai-paani offer karna, asli aur kaam ki baat-cheet hai.',
    tips: [
      "Learn EAT, DRINK, HUNGRY and THIRSTY first: they're the most useful.",
      'Then the foods. Sign what you had for breakfast today, one sign at a time.',
    ],
    signs: ['eat', 'drink', 'water', 'hungry', 'thirsty', 'milk', 'tea', 'coffee', 'apple', 'banana', 'egg'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['eat', 'drink', 'water', 'hungry', 'thirsty', 'milk', 'tea', 'coffee', 'apple', 'banana', 'egg'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'offer', text: 'I can sign that I am hungry or thirsty, and name a drink' },
    ],
  },
  {
    id: 'wants',
    title: 'Wants and likes',
    track: 'core',
    why: "Saying what you want, don't want, like and don't like is how you make choices and share opinions. Add MORE and FINISHED, and you can handle a whole meal with a Deaf friend.",
    whyHinglish: 'Kya chahiye, kya nahi chahiye, kya pasand hai aur kya nahi, isi se tum choice aur raay batate ho. MORE aur FINISHED ke saath ek Deaf dost ke saath poora khaana sambhaal sakte ho.',
    tips: [
      "Learn the pairs together: WANT and DON'T-WANT, LIKE and DON'T-LIKE. Watch them one after the other.",
      'Combine with the food signs in mirror rounds: point to something around you and sign whether you want it or like it.',
    ],
    signs: ['want', 'dont-want', 'like', 'dont-like', 'more', 'finish'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['want', 'dont-want', 'like', 'dont-like', 'more', 'finish'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
    ],
  },
  {
    id: 'feelings',
    title: 'Feelings',
    track: 'core',
    why: 'How are you? "Fine" is only the start. Feelings let you say how you really are, and understand others. In ASL, the face carries much of the feeling.',
    whyHinglish: 'Kaise ho? "Fine" sirf shuruaat hai. Feelings se tum bata sakte ho ki sach mein kaise ho, aur doosron ko samajh sakte ho. ASL mein feeling ka bada hissa chehre par dikhta hai.',
    tips: [
      "Copy the signer's face for every feeling: a feeling signed with a blank face looks wrong.",
      'Use your mirror rounds and recordings here: watch whether your face matches the video.',
    ],
    signs: ['happy', 'sad', 'angry', 'tired', 'sick', 'excited', 'scared', 'love', 'bad', 'hot', 'cold'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['happy', 'sad', 'angry', 'tired', 'sick', 'excited', 'scared', 'love', 'bad', 'hot', 'cold'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'feelface', text: 'My face matches the feeling when I sign it (checked in a mirror or recording)' },
    ],
  },
  {
    id: 'colours',
    title: 'Colours',
    track: 'core',
    why: "Colours help you describe things: clothes, food, places. They're also great quick practice, because there are many everyday things to name.",
    whyHinglish: 'Rang cheezon ko describe karne mein madad karte hain: kapde, khaana, jagah. Yeh quick practice ke liye bhi badhiya hain, kyunki aas-paas bahut cheezein hoti hain.',
    tips: [
      'Look around the room and sign the colour of everything you see.',
      'Pair colours with signs you know: a colour, then a food or a person.',
    ],
    signs: ['color', 'red', 'blue', 'green', 'yellow', 'black', 'white', 'orange', 'pink', 'purple', 'brown', 'gray'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['color', 'red', 'blue', 'green', 'yellow', 'black', 'white', 'orange', 'pink', 'purple', 'brown', 'gray'], share: 0.9, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
    ],
  },
  {
    id: 'daily-life',
    title: 'Daily life',
    track: 'core',
    why: 'Home, work, school, sleep, coming and going: the signs for an ordinary day. With time words and family signs, you can describe your day to someone.',
    whyHinglish: 'Ghar, kaam, school, neend, aana-jaana: ek aam din ke signs. Time ke words aur family signs ke saath tum kisi ko apna din bata sakte ho.',
    tips: [
      'Compare HOME and HOUSE: they are different signs.',
      'Describe yesterday and tomorrow with these: a time word, then what happened, one sign at a time.',
      "HELP is one of the most useful signs of all. Practise it until it's automatic.",
    ],
    signs: ['home', 'house', 'work', 'school', 'sleep', 'go', 'come', 'help'],
    practice: ['learnNew', 'review', 'watchChoose', 'mirror'],
    readyWhen: [
      { type: 'known', signs: ['home', 'house', 'work', 'school', 'sleep', 'go', 'come', 'help'], share: 0.8, minDays: 3 },
      { type: 'quizAccuracy', min: 0.8, lastN: 10 },
      { type: 'selfCheck', id: 'myday', text: 'I can sign three things about my day (where I go, work or school, sleep)' },
    ],
  },
  {
    id: 'deaf-history',
    title: 'Deaf history and community',
    track: 'culture',
    why: "Knowing where ASL comes from, and the places that matter to the Deaf community, helps you understand the people you'll sign with and why the language means so much to them.",
    whyHinglish: 'ASL kahan se aayi aur Deaf community ke liye kaun si jagah mayne rakhti hain, yeh jaanne se tum un logon ko behtar samjhoge jinke saath sign karoge, aur yeh bhi ki yeh bhasha unke liye itni khaas kyon hai.',
    tips: [
      'Read the two linked articles. They are the reference for this lesson.',
      'Gallaudet University in Washington, D.C. is a university for Deaf and hard of hearing students, and an important place for the Deaf community.',
      'As you learn, look for ASL content made by Deaf people themselves. Their stories and humour are part of the language.',
    ],
    signs: [],
    practice: [],
    readyWhen: [{ type: 'selfCheck', id: 'read', text: 'I read both articles and could tell a friend two things about ASL history' }],
    extra: [{ title: 'Read', text: 'Where ASL comes from, and a university at the heart of the Deaf community.', links: [WIKI_HISTORY, WIKI_GALLAUDET] }],
  },
];

export const comingNext = [
  'Numbers 21–100, money and telling the time',
  'Places, travel and getting around',
  'Describing things: big, small, new, old, and more',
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
