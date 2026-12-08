// ASL signs, each tied to its ASL Signbank entry/entries (https://aslsignbank.com,
// CC BY-NC-SA 4.0; Hochgesang, Crasborn & Lillo-Martin, 2017–2026).
//
// sb: [glossId, exact ID gloss] — every published version we use.
// match: a word that must appear in Signbank's own "translation equivalents"
//        for EACH entry; `npm run verify:asl` checks it, so a wrong id can't
//        silently show the wrong sign.
// No sign is described from memory: the Signbank video IS the reference.
// en = English meaning, hi = Hindi meaning in Roman script (of the WORD).

export const signs = [
  // Greetings (single signs; whole phrases will come from a real source later)
  { id: 'hello', gloss: 'HELLO', en: 'hello, hi', hi: 'namaste / hello', match: 'hello', sb: [[482, 'HELLO']] },
  { id: 'bye', gloss: 'BYE-BYE', en: 'bye, goodbye', hi: 'alvida / bye', match: 'goodbye', sb: [[425, 'BYE-BYE']] },
  { id: 'good', gloss: 'GOOD', en: 'good', hi: 'achha', match: 'good', sb: [[472, 'GOOD']] },
  { id: 'morning', gloss: 'MORNING', en: 'morning', hi: 'subah', match: 'morning', sb: [[190, 'MORNING']] },
  { id: 'nice', gloss: 'NICE', en: 'nice', hi: 'badhiya / achha', match: 'nice', sb: [[198, 'NICE']] },
  { id: 'meet', gloss: 'MEET', en: 'meet', hi: 'milna', match: 'meet', sb: [[1620, 'MEET']] },
  { id: 'how', gloss: 'HOW', en: 'how', hi: 'kaise', match: 'how', sb: [[487, 'HOW']] },
  { id: 'fine', gloss: 'FINE', en: 'fine', hi: 'theek', match: 'fine', sb: [[455, 'FINErep'], [3822, 'FINEstr']] },
  { id: 'later', gloss: 'LATER', en: 'later', hi: 'baad mein', match: 'later', sb: [[169, 'LATERasym'], [1688, 'LATERb']] },

  // Polite words and conversation repair
  { id: 'thank-you', gloss: 'THANK-YOU', en: 'thank you', hi: 'dhanyavaad / shukriya', match: 'thank you', sb: [[1198, 'THANK-YOU']] },
  { id: 'welcome', gloss: 'WELCOME', en: "welcome, you're welcome", hi: 'swagat hai / koi baat nahi', match: "you're welcome", sb: [[1421, 'WELCOMEw'], [1476, 'WELCOMEb']] },
  { id: 'please', gloss: 'PLEASE', en: 'please', hi: 'kripya / please', match: 'please', sb: [[527, 'PLEASE']] },
  { id: 'sorry', gloss: 'SORRY', en: 'sorry', hi: 'maaf kijiye / sorry', match: 'sorry', sb: [[566, 'SORRY']] },
  { id: 'excuse', gloss: 'EXCUSE', en: 'excuse (me)', hi: 'maaf kijiye / excuse me', match: 'excuse me', sb: [[833, 'EXCUSE']] },
  { id: 'yes', gloss: 'YES', en: 'yes', hi: 'haan', match: 'yes', sb: [[1472, 'YES']] },
  { id: 'no', gloss: 'NO', en: 'no', hi: 'nahi', match: 'no', sb: [[512, 'NO']] },
  { id: 'again', gloss: 'AGAIN', en: 'again, repeat', hi: 'phir se / dobara', match: 'again', sb: [[400, 'AGAIN']] },
  { id: 'slow', gloss: 'SLOW', en: 'slow', hi: 'dheere', match: 'slow', sb: [[261, 'SLOW']] },
  { id: 'understand', gloss: 'UNDERSTAND', en: 'understand', hi: 'samajhna', match: 'understand', sb: [[311, 'UNDERSTAND']] },
  { id: 'dont-know', gloss: "DON'T-KNOW", en: "don't know", hi: 'nahi pata', match: "don't know", sb: [[113, "DON'T-KNOWrot"], [3434, "DON'T-KNOWsym"]] },
  { id: 'wait', gloss: 'WAIT', en: 'wait', hi: 'ruko / intezaar karo', match: 'wait', sb: [[1405, 'WAIT']] },

  // Introductions
  { id: 'i-me', gloss: 'IX-1 (I / ME)', en: 'I, me', hi: 'main / mujhe', match: 'me', sb: [[1711, 'IX_1'], [1751, 'I']] },
  { id: 'you', gloss: 'IX (YOU)', en: 'you', hi: 'aap / tum', match: 'you', sb: [[1712, 'IX']] },
  { id: 'my', gloss: 'POSS-1 (MY)', en: 'my', hi: 'mera / meri', match: 'my', sb: [[2154, 'POSS_1']] },
  { id: 'your', gloss: 'POSS (YOUR)', en: 'your', hi: 'aapka / tumhara', match: 'your', sb: [[919, 'POSS']] },
  { id: 'name', gloss: 'NAME', en: 'name', hi: 'naam', match: 'name', sb: [[511, 'NAME']] },
  { id: 'what', gloss: 'WHAT', en: 'what', hi: 'kya', match: 'what', sb: [[1425, 'WHAT']] },
  { id: 'where', gloss: 'WHERE', en: 'where', hi: 'kahan', match: 'where', sb: [[1427, 'WHERE']] },
  { id: 'deaf', gloss: 'DEAF', en: 'Deaf, deaf', hi: 'Deaf / badhir', match: 'deaf', sb: [[103, 'DEAFdown'], [104, 'DEAFb'], [4684, 'DEAFup']] },
  { id: 'hearing', gloss: 'HEARING', en: 'hearing (a hearing person)', hi: 'sunne wala vyakti', match: 'hearing', sb: [[1773, 'HEARING']] },
  { id: 'sign', gloss: 'SIGN', en: 'sign, sign language', hi: 'sanket / sanket bhasha', match: 'sign language', sb: [[256, 'SIGN']] },
  { id: 'learn', gloss: 'LEARN', en: 'learn', hi: 'seekhna', match: 'learn', sb: [[170, 'LEARN']] },
  { id: 'student', gloss: 'STUDENT', en: 'student', hi: 'vidyarthi / student', match: 'student', sb: [[828, 'STUDENTneut']] },
  { id: 'know', gloss: 'KNOW', en: 'know', hi: 'jaanna', match: 'know', sb: [[554, 'KNOWbb'], [3168, 'KNOWb']] },

  // Numbers 1–10
  { id: 'one', gloss: 'ONE', en: '1 (one)', hi: 'ek', match: 'one', sb: [[519, 'ONE']] },
  { id: 'two', gloss: 'TWO', en: '2 (two)', hi: 'do', match: 'two', sb: [[1336, 'TWO']] },
  { id: 'three', gloss: 'THREE', en: '3 (three)', hi: 'teen', match: 'three', sb: [[1216, 'THREE']] },
  { id: 'four', gloss: 'FOUR', en: '4 (four)', hi: 'chaar', match: 'four', sb: [[461, 'FOUR']] },
  { id: 'five', gloss: 'FIVE', en: '5 (five)', hi: 'paanch', match: 'five', sb: [[459, 'FIVE']] },
  { id: 'six', gloss: 'SIX', en: '6 (six)', hi: 'chhah', match: 'six', sb: [[603, 'SIX']] },
  { id: 'seven', gloss: 'SEVEN', en: '7 (seven)', hi: 'saat', match: 'seven', sb: [[641, 'SEVEN']] },
  { id: 'eight', gloss: 'EIGHT', en: '8 (eight)', hi: 'aath', match: 'eight', sb: [[635, 'EIGHT']] },
  { id: 'nine', gloss: 'NINE', en: '9 (nine)', hi: 'nau', match: 'nine', sb: [[1570, 'NINE']] },
  { id: 'ten', gloss: 'TEN', en: '10 (ten)', hi: 'das', match: 'ten', sb: [[612, 'TEN']] },
];

// The ASL manual alphabet: one Signbank entry per letter (LETTER-A … LETTER-Z).
const LETTER_IDS = {
  A: 493, B: 1674, C: 1673, D: 494, E: 1672, F: 1671, G: 1670, H: 1669, I: 495, J: 1668, K: 1667, L: 1666, M: 1665,
  N: 1664, O: 1663, P: 1662, Q: 1661, R: 1660, S: 1659, T: 1658, U: 1657, V: 1656, W: 1655, X: 1654, Y: 1653, Z: 1652,
};

export const letterSigns = Object.entries(LETTER_IDS).map(([L, id]) => ({
  id: `letter-${L.toLowerCase()}`,
  gloss: `LETTER-${L}`,
  en: `${L} (letter)`,
  hi: `${L} (akshar)`,
  match: `letter-${L.toLowerCase()}`,
  letter: L,
  sb: [[id, `LETTER-${L}`]],
}));
