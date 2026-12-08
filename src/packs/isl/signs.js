// ISL signs, each tied to its official ISLRTC dictionary video(s).
//
// yt: [videoId, exact ISLRTC video title] — every version ISLRTC publishes
// ("sign 1", "sign 2", …). Titles are checked against YouTube by
// `npm run verify` before a sign can ship (see verified.json).
// No sign here is described from memory: the video IS the reference.
//
// en = English meaning, hi = Hindi meaning in Roman script (a translation of
// the WORD, not a description of the sign).

export const signs = [
  // Greetings
  { id: 'good-morning', gloss: 'GOOD-MORNING', en: 'good morning', hi: 'suprabhat / good morning', yt: [['L37McuHckSI', 'Good morning']] },
  { id: 'good-afternoon', gloss: 'GOOD-AFTERNOON', en: 'good afternoon', hi: 'namaskar (dopahar)', yt: [['8hPNnF65IMg', 'Good afternoon']] },
  { id: 'evening', gloss: 'EVENING', en: 'evening', hi: 'shaam', yt: [['vB72KncjZis', 'evening']] },
  { id: 'good-night', gloss: 'GOOD-NIGHT', en: 'good night', hi: 'shubh raatri', yt: [['zxwuZPkYjrQ', 'Good night']] },
  { id: 'bye', gloss: 'BYE', en: 'bye, goodbye', hi: 'alvida / bye', yt: [['O6YJgD20e2g', 'bye, goodbye']] },
  { id: 'see-you-tomorrow', gloss: 'SEE-YOU-TOMORROW', en: 'see you tomorrow', hi: 'kal milte hain', yt: [['-p-Uj-p_Gso', 'see you tomorrow']] },
  { id: 'nice-to-meet-you', gloss: 'NICE-TO-MEET-YOU', en: 'nice to meet you', hi: 'aapse milkar khushi hui', yt: [['F6sn_h1Xea0', 'Nice to meet you']] },
  { id: 'fine', gloss: 'FINE', en: 'fine, well', hi: 'theek / achha', yt: [['23kjqyecBwE', 'Fine']] },

  // Polite phrases
  { id: 'thank-you', gloss: 'THANK-YOU', en: 'thank you', hi: 'dhanyavaad / shukriya', yt: [['wK8amEJAK1Y', 'Thank you'], ['Yz4vZ5ALDfw', 'thank you (sign 1)'], ['-4MbWP5T-cU', 'thank you (sign 2)']] },
  { id: 'welcome', gloss: 'WELCOME', en: "you're welcome (reply to thanks)", hi: 'koi baat nahi', yt: [['UJHjwQ7yclM', 'welcome (reply to thanks)']] },
  { id: 'sorry', gloss: 'SORRY', en: 'sorry', hi: 'maaf kijiye / sorry', yt: [['TiPPYhh323E', 'sorry (sign 1)'], ['0sE5EMDNsDo', 'sorry (sign 2)'], ['KXnSguJGdN8', 'sorry (sign 3)']] },
  { id: 'please', gloss: 'PLEASE', en: 'please', hi: 'kripya / please', yt: [['vMbLDoCayk8', 'please (sign 1)'], ['iGDJKo1-w5k', 'please (sign 3)'], ['vAW9QDnXLrE', 'please (sign 4)']] },
  { id: 'excuse-me', gloss: 'EXCUSE-ME', en: 'excuse me', hi: 'suniye / excuse me', yt: [['SMEVutE0yBw', 'excuse me']] },
  { id: 'yes', gloss: 'YES', en: 'yes', hi: 'haan', yt: [['LAT-u9Ww5ZU', 'yes (sign 1)'], ['MXmTYGHWvvE', 'yes (sign 2)']] },
  { id: 'no', gloss: 'NO', en: 'no', hi: 'nahi', yt: [['CXEDTo1PXCg', 'no (sign 1)'], ['VS_ZuiQIJx0', 'no (sign 2)']] },
  { id: 'again', gloss: 'AGAIN', en: 'again, repeat', hi: 'phir se / dobara', yt: [['aO1B2sAfigI', 'again, repeat (sign 1)'], ['HNF-z7j8p0A', 'again, repeat (sign 2)']] },
  { id: 'slow', gloss: 'SLOW', en: 'slow', hi: 'dheere', yt: [['_sL5FydI-Is', 'slow']] },
  { id: 'i-understand', gloss: 'I-UNDERSTAND', en: 'I understand', hi: 'main samajh gaya / gayi', yt: [['a5kEZgbaT7w', 'I understand']] },
  { id: 'i-dont-know', gloss: 'I-DONT-KNOW', en: "I don't know", hi: 'mujhe nahi pata', yt: [['M-sKe4o73uE', "I don't know"]] },
  { id: 'wait', gloss: 'WAIT', en: 'wait', hi: 'ruko / intezaar karo', yt: [['M24VjuHEfgo', 'Wait']] },

  // Introductions
  { id: 'i-me', gloss: 'I / ME', en: 'I, me', hi: 'main / mujhe', yt: [['1f6OchgCQrE', 'I, me']] },
  { id: 'you', gloss: 'YOU', en: 'you', hi: 'aap / tum', yt: [['QE4UkDB3MyE', 'you'], ['B1zs0uEb9aI', 'you']] },
  { id: 'my', gloss: 'MY', en: 'my', hi: 'mera / meri', yt: [['EI3Z7yP6_JQ', 'my'], ['LiPPnLYbv3I', 'my']] },
  { id: 'your', gloss: 'YOUR', en: 'your', hi: 'aapka / tumhara', yt: [['Yc0Mx7DJ_Io', 'your'], ['jhUxM_Z4Pmc', 'your']] },
  { id: 'name', gloss: 'NAME', en: 'name', hi: 'naam', yt: [['ZlECIvK4NRU', 'name (sign 1)'], ['SjfLsGRnuGo', 'name (sign 2)'], ['j-e06h5DMW4', 'name (sign 3)'], ['3I1fwIgGXv8', 'name (sign 4)'], ['GIoPLi8lba4', 'name (sign 5)']] },
  { id: 'my-name-is', gloss: 'MY NAME …', en: 'my name is …', hi: 'mera naam … hai', yt: [['VfQpOfUkVg8', 'My name is']] },
  { id: 'what-is-your-name', gloss: 'YOUR NAME WHAT?', en: 'what is your name?', hi: 'aapka naam kya hai?', yt: [['04qLwQo-2MM', 'What is your name']] },
  { id: 'deaf', gloss: 'DEAF', en: 'Deaf', hi: 'Deaf / badhir', yt: [['F8ZmweysvHM', 'Deaf']] },
  { id: 'hearing', gloss: 'HEARING', en: 'hearing (a hearing person)', hi: 'sunne wala vyakti', yt: [['0QITb6bNnHc', 'hearing'], ['bWc6F_nFrSU', 'hearing']] },
  { id: 'sign-language', gloss: 'SIGN-LANGUAGE', en: 'sign language', hi: 'sanket bhasha', yt: [['SInKhy-06qA', 'sign language'], ['q_tAK83vUbM', 'sign language']] },

  // Numbers 1–10 (ISLRTC "ISL Dictionary - Numbers")
  { id: 'one', gloss: '1', en: '1 (one)', hi: 'ek', yt: [['lH6pT7nQb9A', '1 one']] },
  { id: 'two', gloss: '2', en: '2 (two)', hi: 'do', yt: [['MhHOduyqKv4', '2 two']] },
  { id: 'three', gloss: '3', en: '3 (three)', hi: 'teen', yt: [['Sh3P9rHIKOM', '3 three']] },
  { id: 'four', gloss: '4', en: '4 (four)', hi: 'chaar', yt: [['ouQmvo795rE', '4 four']] },
  { id: 'five', gloss: '5', en: '5 (five)', hi: 'paanch', yt: [['BYnUpQfk3Ts', '5 five']] },
  { id: 'six', gloss: '6', en: '6 (six)', hi: 'chhah', yt: [['T6vd9Criu48', '6 six']] },
  { id: 'seven', gloss: '7', en: '7 (seven)', hi: 'saat', yt: [['MZZ52lsCfSw', '7 seven']] },
  { id: 'eight', gloss: '8', en: '8 (eight)', hi: 'aath', yt: [['l_QL6DBEeFk', '8 eight']] },
  { id: 'nine', gloss: '9', en: '9 (nine)', hi: 'nau', yt: [['-NQKa7Pmhx4', '9 nine']] },
  { id: 'ten', gloss: '10', en: '10 (ten)', hi: 'das', yt: [['eSFyfkFVTIU', '10 ten']] },
];
