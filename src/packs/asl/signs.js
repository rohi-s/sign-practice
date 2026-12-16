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
  // Questions
  { id: 'who', gloss: 'WHO', en: 'who', hi: 'kaun', match: 'who', sb: [[1430, 'WHObent'], [2236, 'WHOflex']] },
  { id: 'when', gloss: 'WHEN', en: 'when', hi: 'kab', match: 'when', sb: [[1426, 'WHEN']] },
  { id: 'why', gloss: 'WHY', en: 'why', hi: 'kyon', match: 'why', sb: [[1431, 'WHY']] },
  { id: 'which', gloss: 'WHICH', en: 'which', hi: 'kaunsa', match: 'which', sb: [[1428, 'WHICH']] },
  { id: 'how-many', gloss: 'HOW-MANY', en: 'how many, how much', hi: 'kitne / kitna', match: 'how many', sb: [[2542, 'HOW-MANY']] },

  // Family
  { id: 'family', gloss: 'FAMILY', en: 'family', hi: 'parivaar', match: 'family', sb: [[1379, 'FAMILYf']] },
  { id: 'mother', gloss: 'MOTHER', en: 'mother, mom', hi: 'maa / mummy', match: 'mother', sb: [[509, 'MOTHERwig'], [1590, 'MOTHERstr']] },
  { id: 'father', gloss: 'FATHER', en: 'father, dad', hi: 'pita / papa', match: 'father', sb: [[452, 'FATHERwig'], [764, 'FATHERstr']] },
  { id: 'sister', gloss: 'SISTER', en: 'sister', hi: 'behen', match: 'sister', sb: [[260, 'SISTERth'], [2962, 'SISTERix']] },
  { id: 'brother', gloss: 'BROTHER', en: 'brother', hi: 'bhai', match: 'brother', sb: [[52, 'BROTHERix'], [3013, 'BROTHERth']] },
  { id: 'baby', gloss: 'BABY', en: 'baby', hi: 'baccha (shishu)', match: 'baby', sb: [[407, 'BABY']] },
  { id: 'child', gloss: 'CHILD', en: 'child, kid', hi: 'baccha', match: 'child', sb: [[75, 'CHILD']] },
  { id: 'son', gloss: 'SON', en: 'son', hi: 'beta', match: 'son', sb: [[1095, 'SONb'], [2294, 'SONo']] },
  { id: 'daughter', gloss: 'DAUGHTER', en: 'daughter', hi: 'beti', match: 'daughter', sb: [[1211, 'DAUGHTER']] },
  { id: 'grandmother', gloss: 'GRANDMOTHER', en: 'grandmother', hi: 'daadi / naani', match: 'grandmother', sb: [[1862, 'GRANDMOTHER']] },
  { id: 'grandfather', gloss: 'GRANDFATHER', en: 'grandfather', hi: 'daada / naana', match: 'grandfather', sb: [[1863, 'GRANDFATHER']] },
  { id: 'husband', gloss: 'HUSBAND', en: 'husband', hi: 'pati', match: 'husband', sb: [[1753, 'HUSBANDb']] },
  { id: 'wife', gloss: 'WIFE', en: 'wife', hi: 'patni', match: 'wife', sb: [[1434, 'WIFEth'], [2237, 'WIFEb']] },

  // People
  { id: 'friend', gloss: 'FRIEND', en: 'friend', hi: 'dost', match: 'friend', sb: [[462, 'FRIEND']] },
  { id: 'man', gloss: 'MAN', en: 'man', hi: 'aadmi', match: 'man', sb: [[503, 'MAN5']] },
  { id: 'woman', gloss: 'WOMAN', en: 'woman', hi: 'aurat / mahila', match: 'woman', sb: [[1443, 'WOMAN5']] },
  { id: 'boy', gloss: 'BOY', en: 'boy', hi: 'ladka', match: 'boy', sb: [[377, 'BOY']] },
  { id: 'girl', gloss: 'GIRL', en: 'girl', hi: 'ladki', match: 'girl', sb: [[465, 'GIRL']] },
  { id: 'people', gloss: 'PEOPLE', en: 'people', hi: 'log', match: 'people', sb: [[570, 'PEOPLEdis']] },

  // Numbers 11–20
  { id: 'eleven', gloss: 'ELEVEN', en: '11 (eleven)', hi: 'gyaarah', match: 'eleven', sb: [[1303, 'ELEVEN']] },
  { id: 'twelve', gloss: 'TWELVE', en: '12 (twelve)', hi: 'baarah', match: 'twelve', sb: [[2286, 'TWELVE']] },
  { id: 'thirteen', gloss: 'THIRTEEN', en: '13 (thirteen)', hi: 'terah', match: 'thirteen', sb: [[2510, 'THIRTEEN']] },
  { id: 'fourteen', gloss: 'FOURTEEN', en: '14 (fourteen)', hi: 'chaudah', match: 'fourteen', sb: [[2383, 'FOURTEEN']] },
  { id: 'fifteen', gloss: 'FIFTEEN', en: '15 (fifteen)', hi: 'pandrah', match: 'fifteen', sb: [[1456, 'FIFTEEN']] },
  { id: 'sixteen', gloss: 'SIXTEEN', en: '16 (sixteen)', hi: 'solah', match: 'sixteen', sb: [[2511, 'SIXTEENrep'], [3095, 'SIXTEENrub'], [3096, 'SIXTEENtwist']] },
  { id: 'seventeen', gloss: 'SEVENTEEN', en: '17 (seventeen)', hi: 'satrah', match: 'seventeen', sb: [[2520, 'SEVENTEENrep'], [3094, 'SEVENTEENrub'], [3093, 'SEVENTEENtwist']] },
  { id: 'eighteen', gloss: 'EIGHTEEN', en: '18 (eighteen)', hi: 'athaarah', match: 'eighteen', sb: [[2512, 'EIGHTEENrep']] },
  { id: 'nineteen', gloss: 'NINETEEN', en: '19 (nineteen)', hi: 'unnees', match: 'nineteen', sb: [[1569, 'NINETEENrep'], [1568, 'NINETEENrub'], [1567, 'NINETEENtwist']] },
  { id: 'twenty', gloss: 'TWENTY', en: '20 (twenty)', hi: 'bees', match: 'twenty', sb: [[2300, 'TWENTYneut']] },

  // Time
  { id: 'time', gloss: 'TIME', en: 'time (clock time)', hi: 'samay / time', match: 'time', sb: [[1233, 'TIME']] },
  { id: 'now', gloss: 'NOW', en: 'now', hi: 'abhi', match: 'now', sb: [[517, 'NOW']] },
  { id: 'today', gloss: 'TODAY', en: 'today', hi: 'aaj', match: 'today', sb: [[299, 'TODAY']] },
  { id: 'tomorrow', gloss: 'TOMORROW', en: 'tomorrow', hi: 'kal (aane wala)', match: 'tomorrow', sb: [[301, 'TOMORROW']] },
  { id: 'yesterday', gloss: 'YESTERDAY', en: 'yesterday', hi: 'kal (beeta hua)', match: 'yesterday', sb: [[327, 'YESTERDAYth'], [328, 'YESTERDAYy']] },
  { id: 'day', gloss: 'DAY', en: 'day', hi: 'din', match: 'day', sb: [[102, 'DAYdown'], [3732, 'DAYup']] },
  { id: 'week', gloss: 'WEEK', en: 'week', hi: 'hafta', match: 'week', sb: [[1418, 'WEEK']] },
  { id: 'month', gloss: 'MONTH', en: 'month', hi: 'mahina', match: 'month', sb: [[1595, 'MONTH']] },
  { id: 'year', gloss: 'YEAR', en: 'year', hi: 'saal', match: 'year', sb: [[656, 'YEARs'], [1469, 'YEARi'], [4210, 'YEARrot']] },
  { id: 'afternoon', gloss: 'AFTERNOON', en: 'afternoon', hi: 'dopahar', match: 'afternoon', sb: [[6, 'AFTERNOON']] },

  // Days of the week
  { id: 'monday', gloss: 'MONDAY', en: 'Monday', hi: 'somvaar', match: 'monday', sb: [[1597, 'MONDAY']] },
  { id: 'tuesday', gloss: 'TUESDAY', en: 'Tuesday', hi: 'mangalvaar', match: 'tuesday', sb: [[665, 'TUESDAY']] },
  { id: 'wednesday', gloss: 'WEDNESDAY', en: 'Wednesday', hi: 'budhvaar', match: 'wednesday', sb: [[1417, 'WEDNESDAY']] },
  { id: 'thursday', gloss: 'THURSDAY', en: 'Thursday', hi: 'guruvaar', match: 'thursday', sb: [[1228, 'THURSDAYh'], [1224, 'THURSDAYflick'], [1229, 'THURSDAYth']] },
  { id: 'friday', gloss: 'FRIDAY', en: 'Friday', hi: 'shukravaar', match: 'friday', sb: [[558, 'FRIDAY']] },
  { id: 'saturday', gloss: 'SATURDAY', en: 'Saturday', hi: 'shanivaar', match: 'saturday', sb: [[997, 'SATURDAY']] },
  { id: 'sunday', gloss: 'SUNDAY', en: 'Sunday', hi: 'ravivaar', match: 'sunday', sb: [[693, 'SUNDAYbdown'], [2788, 'SUNDAYbup'], [676, 'SUNDAY8']] },

  // Food and drink
  { id: 'eat', gloss: 'EAT', en: 'eat, food', hi: 'khaana', match: 'eat', sb: [[399, 'EAT']] },
  { id: 'drink', gloss: 'DRINK', en: 'drink', hi: 'peena', match: 'drink', sb: [[119, 'DRINKc']] },
  { id: 'water', gloss: 'WATER', en: 'water', hi: 'paani', match: 'water', sb: [[1414, 'WATER']] },
  { id: 'hungry', gloss: 'HUNGRY (DESIRE)', en: 'hungry', hi: 'bhookh lagna', match: 'hungry', sb: [[488, 'DESIRE']] },
  { id: 'thirsty', gloss: 'THIRSTY', en: 'thirsty', hi: 'pyaas lagna', match: 'thirsty', sb: [[293, 'THIRSTY']] },
  { id: 'milk', gloss: 'MILK', en: 'milk', hi: 'doodh', match: 'milk', sb: [[506, 'MILKasym'], [2906, 'MILKsym']] },
  { id: 'tea', gloss: 'TEA', en: 'tea', hi: 'chai', match: 'tea', sb: [[1177, 'TEA']] },
  { id: 'coffee', gloss: 'COFFEE', en: 'coffee', hi: 'coffee', match: 'coffee', sb: [[2035, 'COFFEE']] },
  { id: 'apple', gloss: 'APPLE', en: 'apple', hi: 'seb', match: 'apple', sb: [[406, 'APPLEx'], [2072, 'APPLEck'], [2073, 'APPLEa']] },
  { id: 'banana', gloss: 'BANANA', en: 'banana', hi: 'kela', match: 'banana', sb: [[392, 'BANANAfull'], [2089, 'BANANAix']] },
  { id: 'egg', gloss: 'EGG', en: 'egg', hi: 'anda', match: 'egg', sb: [[447, 'EGG']] },

  // Wants and likes
  { id: 'want', gloss: 'WANT', en: 'want', hi: 'chahna', match: 'want', sb: [[1409, 'WANT']] },
  { id: 'dont-want', gloss: "DON'T-WANT", en: "don't want", hi: 'nahi chahiye', match: "don't want", sb: [[442, "DON'T-WANT"]] },
  { id: 'like', gloss: 'LIKE', en: 'like', hi: 'pasand', match: 'like', sb: [[498, 'LIKE']] },
  { id: 'dont-like', gloss: "DON'T-LIKE", en: "don't like", hi: 'pasand nahi', match: "don't like", sb: [[114, "DON'T-LIKE"]] },
  { id: 'more', gloss: 'MORE', en: 'more', hi: 'aur', match: 'more', sb: [[508, 'MORE']] },
  { id: 'finish', gloss: 'FINISH', en: 'finished, done', hi: 'khatam / ho gaya', match: 'finish', sb: [[456, 'FINISH']] },

  // Feelings
  { id: 'happy', gloss: 'HAPPY', en: 'happy', hi: 'khush', match: 'happy', sb: [[476, 'HAPPY']] },
  { id: 'sad', gloss: 'SAD', en: 'sad', hi: 'udaas / dukhi', match: 'sad', sb: [[245, 'SAD']] },
  { id: 'angry', gloss: 'ANGRY', en: 'angry', hi: 'gussa', match: 'angry', sb: [[15, 'ANGRY']] },
  { id: 'tired', gloss: 'TIRED', en: 'tired', hi: 'thaka hua', match: 'tired', sb: [[297, 'TIRED']] },
  { id: 'sick', gloss: 'SICK', en: 'sick, ill', hi: 'beemaar', match: 'sick', sb: [[255, 'SICKstr']] },
  { id: 'excited', gloss: 'EXCITED', en: 'excited', hi: 'utsahit / excited', match: 'excited', sb: [[1344, 'EXCITED']] },
  { id: 'scared', gloss: 'SCARED', en: 'scared, afraid', hi: 'dara hua', match: 'scared', sb: [[246, 'SCARED5']] },
  { id: 'love', gloss: 'LOVE', en: 'love', hi: 'pyaar', match: 'love', sb: [[179, 'LOVEs'], [3063, 'LOVEb']] },
  { id: 'bad', gloss: 'BAD', en: 'bad', hi: 'bura', match: 'bad', sb: [[29, 'BAD']] },
  { id: 'hot', gloss: 'HOT', en: 'hot', hi: 'garam', match: 'hot', sb: [[485, 'HOT']] },
  { id: 'cold', gloss: 'COLD', en: 'cold', hi: 'thanda', match: 'cold', sb: [[432, 'COLD']] },

  // Colours
  { id: 'color', gloss: 'COLOR', en: 'colour', hi: 'rang', match: 'color', sb: [[433, 'COLOR']] },
  { id: 'red', gloss: 'RED', en: 'red', hi: 'laal', match: 'red', sb: [[531, 'RED']] },
  { id: 'blue', gloss: 'BLUE', en: 'blue', hi: 'neela', match: 'blue', sb: [[417, 'BLUE']] },
  { id: 'green', gloss: 'GREEN', en: 'green', hi: 'hara', match: 'green', sb: [[475, 'GREEN']] },
  { id: 'yellow', gloss: 'YELLOW', en: 'yellow', hi: 'peela', match: 'yellow', sb: [[1470, 'YELLOW']] },
  { id: 'black', gloss: 'BLACK', en: 'black', hi: 'kaala', match: 'black', sb: [[415, 'BLACK']] },
  { id: 'white', gloss: 'WHITE', en: 'white', hi: 'safed', match: 'white', sb: [[568, 'WHITE']] },
  { id: 'orange', gloss: 'ORANGE', en: 'orange (colour, fruit)', hi: 'narangi / santra', match: 'orange', sb: [[521, 'ORANGE']] },
  { id: 'pink', gloss: 'PINK', en: 'pink', hi: 'gulaabi', match: 'pink', sb: [[903, 'PINKp'], [2401, 'PINKthree']] },
  { id: 'purple', gloss: 'PURPLE', en: 'purple', hi: 'baingani', match: 'purple', sb: [[989, 'PURPLE']] },
  { id: 'brown', gloss: 'BROWN', en: 'brown', hi: 'bhoora', match: 'brown', sb: [[53, 'BROWN']] },
  { id: 'gray', gloss: 'GRAY', en: 'grey', hi: 'sleti / grey', match: 'gray', sb: [[1857, 'GRAY']] },

  // Daily life
  { id: 'home', gloss: 'HOME', en: 'home', hi: 'ghar', match: 'home', sb: [[152, 'HOME']] },
  { id: 'house', gloss: 'HOUSE', en: 'house', hi: 'makaan', match: 'house', sb: [[486, 'HOUSE']] },
  { id: 'work', gloss: 'WORK', en: 'work, job', hi: 'kaam / naukri', match: 'work', sb: [[1450, 'WORK']] },
  { id: 'school', gloss: 'SCHOOL', en: 'school', hi: 'school / vidyalaya', match: 'school', sb: [[247, 'SCHOOL']] },
  { id: 'sleep', gloss: 'SLEEP', en: 'sleep', hi: 'sona (neend)', match: 'sleep', sb: [[709, 'SLEEPo'], [3449, 'SLEEPb']] },
  { id: 'go', gloss: 'GO', en: 'go', hi: 'jaana', match: 'go', sb: [[469, 'GOix']] },
  { id: 'come', gloss: 'COME', en: 'come', hi: 'aana', match: 'come', sb: [[434, 'COMEstr']] },
  { id: 'help', gloss: 'HELP', en: 'help', hi: 'madad', match: 'help', sb: [[483, 'HELPstr'], [2219, 'HELPb']] },
  // Numbers 21–100
  { id: 'twenty-one', gloss: 'TWENTY-ONE', en: '21 (twenty-one)', hi: 'ikkees (21)', match: 'twenty-one', sb: [[2429, 'TWENTY-ONE']] },
  { id: 'twenty-two', gloss: 'TWENTY-TWO', en: '22 (twenty-two)', hi: 'baais (22)', match: 'twenty-two', sb: [[2521, 'TWENTY-TWO']] },
  { id: 'twenty-three', gloss: 'TWENTY-THREE', en: '23 (twenty-three)', hi: 'teis (23)', match: 'twenty-three', sb: [[2021, 'TWENTY-THREE']] },
  { id: 'twenty-five', gloss: 'TWENTY-FIVE', en: '25 (twenty-five)', hi: 'pachchees (25)', match: 'twenty-five', sb: [[1335, 'TWENTY-FIVEdown'], [2663, 'TWENTY-FIVEup']] },
  { id: 'thirty', gloss: 'THIRTY', en: '30 (thirty)', hi: 'tees (30)', match: 'thirty', sb: [[797, 'THIRTYneut']] },
  { id: 'forty', gloss: 'FORTY', en: '40 (forty)', hi: 'chaalees (40)', match: 'forty', sb: [[2214, 'FORTYstr']] },
  { id: 'fifty', gloss: 'FIFTY', en: '50 (fifty)', hi: 'pachaas (50)', match: 'fifty', sb: [[2218, 'FIFTYneut']] },
  { id: 'sixty', gloss: 'SIXTY', en: '60 (sixty)', hi: 'saath (60)', match: 'sixty', sb: [[2662, 'SIXTYneut']] },
  { id: 'seventy', gloss: 'SEVENTY', en: '70 (seventy)', hi: 'sattar (70)', match: 'seventy', sb: [[2664, 'SEVENTYneut']] },
  { id: 'eighty', gloss: 'EIGHTY', en: '80 (eighty)', hi: 'assi (80)', match: 'eighty', sb: [[2665, 'EIGHTYneut']] },
  { id: 'ninety', gloss: 'NINETY', en: '90 (ninety)', hi: 'nabbe (90)', match: 'ninety', sb: [[2666, 'NINETYneut']] },
  { id: 'hundred', gloss: 'HUNDRED', en: '100 (one hundred)', hi: 'sau (100)', match: 'hundred', sb: [[1755, 'HUNDREDix'], [1756, 'HUNDREDc']] },

  // Money and shopping
  { id: 'money', gloss: 'MONEY', en: 'money', hi: 'paisa', match: 'money', sb: [[670, 'MONEYb'], [1596, 'MONEYrub']] },
  { id: 'dollar', gloss: 'DOLLAR', en: 'dollar', hi: 'dollar', match: 'dollar', sb: [[1268, 'DOLLAR']] },
  { id: 'cent', gloss: 'CENT', en: 'cent, penny', hi: 'cent (sikka)', match: 'cent', sb: [[1047, 'CENT']] },
  { id: 'thousand', gloss: 'THOUSAND', en: 'thousand', hi: 'hazaar', match: 'thousand', sb: [[2682, 'THOUSAND']] },
  { id: 'price', gloss: 'PRICE', en: 'price, how much (does it cost)', hi: 'daam / keemat', match: 'price', sb: [[931, 'PRICE']] },
  { id: 'buy', gloss: 'BUY', en: 'buy', hi: 'khareedna', match: 'buy', sb: [[424, 'BUYb']] },
  { id: 'pay', gloss: 'PAY', en: 'pay', hi: 'paise dena / bhugtaan', match: 'pay', sb: [[878, 'PAYix'], [2974, 'PAYp']] },
  { id: 'cheap', gloss: 'CHEAP', en: 'cheap, on sale', hi: 'sasta', match: 'cheap', sb: [[630, 'CHEAP']] },
  { id: 'expensive', gloss: 'EXPENSIVE', en: 'expensive', hi: 'mehenga', match: 'expensive', sb: [[2399, 'EXPENSIVE']] },

  // Telling the time
  { id: 'clock', gloss: 'CLOCK', en: 'clock', hi: 'ghadi', match: 'clock', sb: [[659, 'CLOCK']] },
  { id: 'hour', gloss: 'HOUR', en: 'hour', hi: 'ghanta', match: 'hour', sb: [[1757, 'HOURneut'], [2745, 'HOURrot']] },
  { id: 'minute', gloss: 'MINUTE', en: 'minute', hi: 'minute', match: 'minute', sb: [[655, 'MINUTEix'], [1606, 'MINUTEb']] },
  { id: 'half-hour', gloss: 'HALF-HOUR', en: 'half an hour', hi: 'aadha ghanta', match: 'half hour', sb: [[1846, 'HALF-HOUR']] },
  { id: 'two-oclock', gloss: 'TWO-OCLOCK', en: "two o'clock", hi: 'do baje', match: "two o'clock", sb: [[2842, 'TWO-OCLOCK']] },
  { id: 'five-oclock', gloss: 'FIVE-OCLOCK', en: "five o'clock", hi: 'paanch baje', match: "five o'clock", sb: [[2845, 'FIVE-OCLOCK']] },
  { id: 'nine-oclock', gloss: 'NINE-OCLOCK', en: "nine o'clock", hi: 'nau baje', match: "nine o'clock", sb: [[2438, 'NINE-OCLOCK']] },
  { id: 'noon', gloss: 'NOON (TIME-TWELVE)', en: "noon, twelve o'clock", hi: 'dopahar ke 12 baje', match: 'noon', sb: [[2860, 'TIME-TWELVE']] },
  { id: 'early', gloss: 'EARLY', en: 'early', hi: 'jaldi (samay se pehle)', match: 'early', sb: [[1288, 'EARLYix'], [3963, 'EARLY8']] },
  { id: 'late', gloss: 'LATE', en: 'late', hi: 'der se / late', match: 'late', sb: [[1689, 'LATE']] },

  // Places
  { id: 'place', gloss: 'PLACE', en: 'place', hi: 'jagah', match: 'place', sb: [[217, 'PLACEp'], [218, 'PLACEy'], [2241, 'PLACEa']] },
  { id: 'city', gloss: 'CITY', en: 'city, town', hi: 'shehar', match: 'city', sb: [[551, 'CITYtwist'], [2523, 'CITYtap']] },
  { id: 'country', gloss: 'COUNTRY', en: 'country', hi: 'desh', match: 'country', sb: [[705, 'COUNTRYb'], [2558, 'COUNTRYy']] },
  { id: 'america', gloss: 'AMERICA', en: 'America, USA', hi: 'America', match: 'America', sb: [[2315, 'AMERICA']] },
  { id: 'store', gloss: 'SHOP', en: 'shop, store', hi: 'dukaan', match: 'store', sb: [[1039, 'SHOP']] },
  { id: 'restaurant', gloss: 'RESTAURANT', en: 'restaurant', hi: 'restaurant / dhaba', match: 'restaurant', sb: [[969, 'RESTAURANT']] },
  { id: 'hospital', gloss: 'HOSPITAL', en: 'hospital', hi: 'aspataal', match: 'hospital', sb: [[1759, 'HOSPITAL']] },
  { id: 'library', gloss: 'LIBRARY', en: 'library', hi: 'pustakalaya', match: 'library', sb: [[567, 'LIBRARY']] },
  { id: 'here', gloss: 'HERE', en: 'here', hi: 'yahan', match: 'here', sb: [[484, 'HERE']] },
  { id: 'near', gloss: 'NEAR', en: 'near, close to', hi: 'paas', match: 'near', sb: [[193, 'NEAR']] },
  { id: 'far', gloss: 'FAR', en: 'far', hi: 'door', match: 'far', sb: [[699, 'FAR']] },

  // Getting around
  { id: 'car', gloss: 'CAR', en: 'car', hi: 'gaadi / car', match: 'car', sb: [[428, 'CAR']] },
  { id: 'bus', gloss: 'BUS', en: 'bus', hi: 'bus', match: 'bus', sb: [[60, 'BUS']] },
  { id: 'train', gloss: 'TRAIN', en: 'train', hi: 'train / rail', match: 'train', sb: [[368, 'TRAIN']] },
  { id: 'airplane', gloss: 'AIRPLANE', en: 'aeroplane, flight', hi: 'hawai jahaaz', match: 'airplane', sb: [[401, 'AIRPLANE']] },
  { id: 'walk', gloss: 'WALK', en: 'walk', hi: 'paidal chalna', match: 'walk', sb: [[314, 'WALKb'], [1407, 'WALK3']] },
  { id: 'drive', gloss: 'DRIVE', en: 'drive', hi: 'gaadi chalaana', match: 'drive', sb: [[445, 'DRIVEpro'], [2207, 'DRIVEsup']] },
  { id: 'travel', gloss: 'TRAVEL', en: 'travel, trip', hi: 'safar / yatra', match: 'travel', sb: [[1307, 'TRAVELarc'], [4260, 'TRAVELstr']] },
  { id: 'street', gloss: 'STREET', en: 'street, road', hi: 'sadak / gali', match: 'street', sb: [[278, 'STREETb']] },
  { id: 'left', gloss: 'LEFT-HAND', en: 'left (direction)', hi: 'baayein (left)', match: 'left', sb: [[1683, 'LEFT-HAND']] },
  { id: 'right', gloss: 'RIGHT-HAND', en: 'right (direction)', hi: 'daayein (right)', match: 'right', sb: [[977, 'RIGHT-HAND']] },

  // Describing things
  { id: 'big', gloss: 'BIG', en: 'big, large', hi: 'bada', match: 'big', sb: [[410, 'BIGb'], [772, 'BIGix']] },
  { id: 'small', gloss: 'SMALL', en: 'small, little', hi: 'chhota', match: 'small', sb: [[174, 'SMALL']] },
  { id: 'new', gloss: 'NEW', en: 'new', hi: 'naya', match: 'new', sb: [[195, 'NEW']] },
  { id: 'old', gloss: 'OLD', en: 'old', hi: 'puraana / boodha', match: 'old', sb: [[202, 'OLD']] },
  { id: 'beautiful', gloss: 'PRETTY', en: 'beautiful, pretty', hi: 'sundar', match: 'beautiful', sb: [[227, 'PRETTY']] },
  { id: 'tall', gloss: 'TALL', en: 'tall', hi: 'ooncha / lamba (kad)', match: 'tall', sb: [[1174, 'TALL']] },
  { id: 'long', gloss: 'LONG', en: 'long', hi: 'lamba', match: 'long', sb: [[177, 'LONG']] },
  { id: 'fast', gloss: 'FAST', en: 'fast, quick', hi: 'tez', match: 'fast', sb: [[130, 'FASTonex'], [1388, 'FASTflick'], [1991, 'FASTix'], [2961, 'FASTonexth']] },
  { id: 'easy', gloss: 'EASY', en: 'easy', hi: 'aasaan', match: 'easy', sb: [[684, 'EASY']] },
  { id: 'hard', gloss: 'HARD', en: 'hard, difficult', hi: 'mushkil / sakht', match: 'difficult', sb: [[146, 'HARD']] },
  { id: 'same', gloss: 'SAME', en: 'same, alike', hi: 'ek jaisa', match: 'same', sb: [[534, 'SAME']] },
  { id: 'different', gloss: 'DIFFERENT', en: 'different', hi: 'alag', match: 'different', sb: [[106, 'DIFFERENTstr']] },

  // Can, can't and saying no
  { id: 'not', gloss: 'NOT', en: "not, don't", hi: 'nahin', match: 'not', sb: [[515, 'NOT']] },
  { id: 'never', gloss: 'NEVER', en: 'never', hi: 'kabhi nahin', match: 'never', sb: [[1575, 'NEVER']] },
  { id: 'not-yet', gloss: 'NOT-YET', en: 'not yet', hi: 'abhi tak nahin', match: 'not yet', sb: [[200, 'NOT-YET']] },
  { id: 'none', gloss: 'NONE', en: 'none, nothing, no one', hi: 'kuch nahin / koi nahin', match: 'none', sb: [[513, 'NONEsym'], [1560, 'NONEpa'], [3092, 'NONEarc']] },
  { id: 'can', gloss: 'CAN', en: 'can, able to', hi: 'sakna', match: 'can', sb: [[426, 'CAN']] },
  { id: 'cannot', gloss: 'CANNOT', en: "can't, cannot", hi: 'nahin sakna', match: 'cannot', sb: [[427, 'CANNOT']] },
  { id: 'have', gloss: 'HAVE', en: 'have', hi: 'paas hona', match: 'have', sb: [[1779, 'HAVE']] },
  { id: 'need', gloss: 'NEED', en: 'need, have to', hi: 'zaroorat / chahiye', match: 'need', sb: [[194, 'NEED']] },
  { id: 'maybe', gloss: 'MAYBE', en: 'maybe, perhaps', hi: 'shaayad', match: 'maybe', sb: [[505, 'MAYBE']] },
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
