// The language this app teaches: Welsh (Cymraeg). Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made from the spelling, because Welsh is written as it is said. The strong syllable, the
// last but one, is in capitals: Bore da! BOR-eh dah, Diolch! DEE-olkh.
//   ah, eh, ee, oh, oo the long vowels; a, e, i, o, uu (book) the short ones; uh the y inside a word;
//   igh as in high, ay as in say, oy as in boy, ow as in now, yoo as in you, ooy oo and i in one breath;
//   kh the ch of loch; dh the th of this, th the th of thin; hl the Welsh ll, an l made of air; hr an r with breath.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words the rules get wrong: borrowed words, names, and small words said their own way.
  const SAID = {
    "tywydd": "TOW-idh", "bywyd": "BOW-id", "anghywir": "ang-HOW-ir", "clywed": "KLOW-ed", "wyau": "OOY-igh",
    "gwynion": "GWIN-yon", "y": "uh", "nghariad": "NGHAR-yad", "cysgu": "KUHS-gee", "gorwedd": "GOR-wedh",
    "iaith": "yighth", "sanctaidd": "SANK-tighdh", "daioni": "digh-OH-nee", "yr": "uhr", "yn": "uhn",
    "yng": "uhng", "ym": "uhm", "fy": "vuh", "dy": "duh", "cymraeg": "kuhm-RIGHG", "gymraeg": "guhm-RIGHG",
    "prynhawn": "prin-HOWN", "amhosib": "am-HOH-sib", "mwynhau": "mooyn-HIGH", "fwynhau": "vooyn-HIGH",
    "mwynha": "mooyn-HAH", "mwynhewch": "mooyn-HEH-ookh", "anghofiais": "ang-HOV-yighs",
    "arhoswch": "ar-HOH-suukh", "gwlân": "gwlahn", "gwna": "gnah", "gwnewch": "GNEH-ookh", "wna": "nah",
    "wnawn": "nown", "wnes": "nehs", "wnest": "nehst", "wneud": "nayd", "gwneud": "gnayd", "gwrando": "GRAN-doh",
    "gwres": "gwrehs", "gwraig": "gwrighg", "ngwraig": "ngwrighg", "wraig": "wrighg", "wragedd": "WRAH-gedh",
    "llysieuwraig": "hluhs-YAY-wrighg", "llysieuwr": "hluhs-YAY-uur", "myfyrwraig": "muh-VUHR-wrighg",
    "myfyriwr": "muh-VUHR-yuur", "gwlad": "gwlahd", "wlad": "wlahd", "gwybod": "GWI-bod", "gwtsh": "guutch",
    "cwtsh": "kuutch", "gweddïo": "gwe-DHEE-oh", "weddïo": "we-DHEE-oh", "helô": "he-LOH", "wifi": "WIGH-figh",
    "hen": "hehn", "dyn": "deen", "os": "os", "mynd": "minnd", "fynd": "vinnd", "wy": "ooy", "wyt": "ooyt",
    "wyth": "ooyth", "wythnos": "OOYTH-nos", "penwythnos": "pen-OOYTH-nos", "wyf": "ooyv", "siwgr": "SHOO-gur",
    "siwmper": "SHOOM-per", "siŵr": "shoor", "sinema": "SIN-e-mah", "platfform": "PLAT-form",
    "blatfform": "BLAT-form", "doleri": "DOL-er-ee", "jones": "johnz", "bag": "bag", "mag": "mag", "map": "map",
    "bws": "buus", "fws": "vuus", "mbws": "muus", "beibl": "BAY-bil", "pobl": "POH-bil", "bobl": "BOH-bil",
    "llyfr": "HLUH-vir", "ambiwlans": "AM-byoo-lans", "ymbarél": "uhm-ba-REL", "diod": "DEE-od",
    "briod": "BREE-od", "priod": "PREE-od", "priodi": "pree-OD-ee", "briodi": "bree-OD-ee", "trio": "TREE-oh",
    "drio": "DREE-oh", "rhieni": "hree-EN-ee", "diolch": "DEE-olkh", "diwedd": "DEE-wedh", "ddiwedd": "DHEE-wedh",
    "digwydd": "DIG-widh", "digwyddodd": "dig-WUH-dhodh", "ddigwyddodd": "dhig-WUH-dhodh", "ie": "EE-eh",
    "cyfrifiadur": "kuh-vriv-YAH-dir", "nghyfrifiadur": "nghuh-vriv-YAH-dir", "athrawes": "ath-ROW-es",
    "llongyfarchiadau": "hlon-guh-varkh-YAH-digh", "dangoswch": "dan-GOH-suukh", "amgueddfa": "am-GEE-edh-vah",
    "gynwysedig": "guhn-ooy-SED-ig", "rhywbeth": "HRUH-beth", "winwns": "WIN-uuns", "wyntog": "WIN-tog",
    "gwyntog": "GWIN-tog", "ewythr": "EH-withr", "eisiau": "AY-shigh", "shwmae": "SHUU-migh",
    "ystafell": "uhs-TAV-ehl", "dafarn": "DAV-arn", "tafarn": "TAV-arn", "bychain": "BUH-khighn",
    "gwahanol": "gwa-HAN-ol", "gwahaniaeth": "gwa-HAN-yighth", "abertawe": "a-ber-TOW-eh", "hynny": "HUHN-ee",
  };
  const PAIRS = ['ngh', 'ch', 'dd', 'ff', 'ng', 'll', 'ph', 'rh', 'th', 'nh', 'mh'];
  const PLAIN = { 'á': 'a', 'à': 'a', 'â': 'a', 'ä': 'a', 'ê': 'e', 'ë': 'e', 'é': 'e', 'î': 'i', 'ï': 'i', 'ô': 'o', 'ö': 'o', 'ò': 'o', 'û': 'u', 'ŵ': 'w', 'ŷ': 'y' };
  const CONS = { c: 'k', ch: 'kh', dd: 'dh', f: 'v', ff: 'f', ph: 'f', ll: 'hl', rh: 'hr', ngh: 'ngh' };
  const TWO = { ai: 'igh', ae: 'igh', au: 'igh', ei: 'ay', eu: 'ay', ey: 'ay', oe: 'oy', oi: 'oy', ou: 'oy', aw: 'ow', ew: 'eh-oo', ow: 'oh', iw: 'yoo', uw: 'yoo', yw: 'yoo', wy: 'ooy' };
  const LONG = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'ee', w: 'oo', y: 'ee' };
  const SHORT = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'i', w: 'uu', y: 'i' };
  const isV = c => /^[aeiouwy]$/.test(c);
  // One written word (no spaces) as units: consonants, and vowels one or two letters long.
  function units(w) {
    const raw = [];
    for (let i = 0; i < w.length;) {
      const d = PAIRS.find(x => w.startsWith(x, i));
      if (d) { raw.push([d, false]); i += d.length; continue; }
      const c = w[i]; raw.push([PLAIN[c] || c, 'âêîôûŵŷ'.includes(c)]); i++;
    }
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      const [c, hat] = raw[i], nx = raw[i + 1] ? raw[i + 1][0] : '', nx2 = raw[i + 2] ? raw[i + 2][0] : '', pv = raw[i - 1] ? raw[i - 1][0] : '';
      if (!isV(c)) { if (c === pv && !isV(c)) continue; out.push({ c }); continue; }
      // si before a vowel is sh; i and w before a vowel are y and w
      if (c === 's') continue;
      if (c === 'i' && !hat && isV(nx) && nx !== 'w' && pv && !(raw[i - 2] === undefined && !pv)) {
        if (pv === 's') { out[out.length - 1].c = 'sh'; continue; }
        out.push({ c: 'y' }); continue;
      }
      if (c === 'i' && !pv && isV(nx) && nx !== 'w') { out.push({ c: 'y' }); continue; }
      if (c === 'w' && !hat && isV(nx) && (nx !== 'y' || !pv || isV(pv) || pv === 'g' || pv === 'ch')) { out.push({ c: 'w' }); continue; }
      const two = c + nx;
      if (TWO[two] && !hat && !(nx === 'w' && isV(nx2)) && !(nx === 'i' && isV(nx2))) { out.push({ v: two }); i++; continue; }
      out.push({ v: c, hat });
    }
    return out;
  }
  const LEN = ['b', 'd', 'g', 'f', 'dd', 'ff', 'th', 'ch', 's'];
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    if (wd.includes('-')) return wd.split('-').map(word).join('-');
    const w = lower(wd).replace(/[’']/g, "'");
    if (SAID[w]) return SAID[w];
    const m = /^'?(.+?)'?(n|r|ch|u|i|m|w|t)$/.exec(w);
    if (w.includes("'") && SAID[w.split("'")[0]]) return SAID[w.split("'")[0]] + (w.split("'")[1] === 'ch' ? 'kh' : w.split("'")[1]);
    const tail = w.includes("'");
    const u = units(w.replace(/'/g, ''));
    const vs = u.map((x, i) => x.v ? i : -1).filter(i => i >= 0);
    if (!vs.length) return u.map(x => CONS[x.c] || x.c).join('');
    const strong = vs.length > 1 ? vs.length - 2 : 0;
    // syllables: each takes the consonant before its vowel; clusters split, a short strong vowel keeps one consonant
    const syl = [];
    vs.forEach((vi, k) => {
      const x = u[vi], last = k === vs.length - 1, stress = k === strong;
      const next = last ? u.length : vs[k + 1], after = u.slice(vi + 1, next).map(z => z.c);
      let t;
      if (x.v.length === 2) t = TWO[x.v];
      else if (x.v === 'y' && !last) t = 'uh';
      else {
        const one = after.length === 1 ? after[0] : '', iu = x.v === 'i' || x.v === 'u';
        let long = x.hat || !after.length;
        if (!x.hat && one && (stress || (iu && !last))) long = LEN.includes(one) || (iu && ['l', 'n', 'r'].includes(one));
        if (tail && last && after.length === 1) long = true;
        t = (long ? LONG : SHORT)[x.v];
        if (tail && last && !stress && after.length === 1 && x.v !== 'i') t = SHORT[x.v];
      }
      let start = 0;
      if (k > 0) {
        const p = vs[k - 1], mid = vi - p - 1;
        const before = u[p], shortBefore = syl[k - 1].short;
        if (mid <= 0) start = vi; else if (mid === 1) start = shortBefore ? vi : vi - 1;
        else { const c2 = u[vi - 1].c, c1 = u[vi - 2].c; start = ['r', 'l', 'w', 'y'].includes(c2) && ['b', 'c', 'd', 'g', 'p', 't', 'f', 'ff', 'ph', 'th', 'ch', 's', 'sh', 'g'].includes(c1) && (mid > 2 || !shortBefore) ? vi - 2 : vi - 1; }
        syl[k - 1].end = start;
      }
      syl.push({ start, vi, t, short: stress && !last && /^(a|e|o|i|uu)$/.test(t), end: u.length });
    });
    const S = syl.map((s, k) => {
      const c = (a, b) => u.slice(a, b).map(z => CONS[z.c] || z.c).join('');
      const y = c(s.start, s.vi) + s.t + c(s.vi + 1, s.end);
      return syl.length > 1 && k === strong ? upper(y) : y;
    });
    return S.join('-');
  }

  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/cy.py reads this list too.
  const NAMES = ['rhys', 'megan', 'huw', 'siân', 'beth', 'jones', 'duw', 'dduw', 'nuw', 'cymru', 'gymru', 'nghymru', 'cymraeg', 'gymraeg', 'cymraes', 'saesneg', 'america', 'americanwr', 'americanes', 'llundain', 'caerdydd', 'gaerdydd', 'chaerdydd', 'nghaerdydd', 'abertawe', 'llun', 'mawrth', 'mercher', 'iau', 'gwener', 'wener', 'sadwrn', 'sul', 'iesu', 'grist', 'crist', 'nadolig', 'pasg', 'dewi', 'beibl', 'arglwydd', 'mam', 'dad'];
  const LET = 'A-Za-zÁÂÉÊÎÏÔÒÛŴŶáâéêîïôòûŵŷ';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'cy',
    bcp47: 'cy-GB',
    name: 'Welsh',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Aled and Nia, until native
    // recordings replace them).
    speakers: { male: 'Rhys', female: 'Megan' },
    testPhrase: 'Bore da! Sut dych chi?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-welsh-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['dd']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Welsh sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÁÂÉÊÎÏÔÒÛŴŶ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÁÂÉÊÎÏÔÒÛŴŶ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Only words for what someone is change for a man or a woman: {Athro|Athrawes} ydw i. The same forms carry
    // the learner's own name in the lessons ({Rhys|Megan}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
