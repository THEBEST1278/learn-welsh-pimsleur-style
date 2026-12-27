// Welsh's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Welsh builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Welsh, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'soft', title: 'To and from make it soft', note: 'After i, to, and o, from, the first letter goes soft.',
      words: [W('Cymru', 'Wales'), W('i Gymru', 'to Wales'), W('Caerdydd', 'Cardiff'), W('o Gaerdydd', 'from Cardiff'), W('tref', 'a town'), W('i dref', 'to a town')] },
    { key: 'my', title: 'My goes through the nose', note: 'After fy, my, the first letter is said through the nose.',
      words: [W('tad', 'a father'), W('fy nhad', 'my father'), W('brawd', 'a brother'), W('fy mrawd', 'my brother'), W('plant', 'children'), W('fy mhlant', 'my children')] },
    { key: 'and', title: 'And adds a breath', note: 'After a, and, three hard letters get a breath: c, p and t.',
      words: [W('coffi', 'coffee'), W('te a choffi', 'tea and coffee'), W('pysgod', 'fish'), W('cig a physgod', 'meat and fish')] },
    { key: 'i', title: 'Dw i: I do, I am', note: 'Half of all Welsh sentences start here.',
      words: [W('dw i’n byw', 'I live'), W('dw i’n hoffi', 'I like'), W('dw i’n mynd', 'I’m going'), W('dw i’n gwybod', 'I know'), W('dw i’n dysgu', 'I’m learning')] },
    { key: 'not', title: 'Ddim: not', note: 'Not stands after the person.',
      words: [W('dw i’n deall', 'I understand'), W('dw i ddim yn deall', 'I don’t understand'), W('dw i’n gwybod', 'I know'), W('dw i ddim yn gwybod', 'I don’t know')] },
    { key: 'you', title: 'Friends and strangers', note: 'Ti is one friend; chi is a stranger, or several people.',
      words: [W('wyt ti’n dod?', 'are you coming? (a friend)'), W('dych chi’n dod?', 'are you coming? (politely)'), W('dy enw di', 'your name (a friend)'), W('eich enw chi', 'your name (politely)')] },
    { key: 'yes', title: 'Yes and no', note: 'The answer repeats the question.',
      words: [W('dych chi’n iawn?', 'are you all right?'), W('ydw', 'yes, I am'), W('nac ydw', 'no, I’m not'), W('oes amser?', 'is there time?'), W('oes', 'yes, there is'), W('nac oes', 'no, there isn’t')] },
    { key: 'want', title: 'Three ways to want', note: 'Want and need are words; must is a phrase.',
      words: [W('dw i eisiau mynd', 'I want to go'), W('dw i angen help', 'I need help'), W('rhaid i fi fynd', 'I must go'), W('ga i ddŵr?', 'can I have water?')] },
    { key: 'have', title: 'Having is being with', note: 'What I have is with me.',
      words: [W('mae amser gyda fi', 'I have time'), W('mae brawd gyda ti', 'you have a brother'), W('mae car gyda hi', 'she has a car'), W('oes plant gyda chi?', 'do you have children?')] },
    { key: 'past', title: 'Yesterday', note: 'The ending is is for I, est for you.',
      words: [W('es i', 'I went'), W('est ti', 'you went'), W('gwelais i', 'I saw'), W('gwelaist ti', 'you saw'), W('bwytais i', 'I ate'), W('bwytaist ti', 'you ate')] },
    { key: 'future', title: 'Tomorrow', note: 'Bydda is will be.',
      words: [W('bydda i', 'I will be'), W('byddi di', 'you will be'), W('bydd e', 'he will be'), W('bydd hi', 'she will be'), W('byddwn ni', 'we will be')] },
    { key: 'one', title: 'A man’s word or a woman’s', note: 'After y, the, the first letter of a feminine word goes soft.',
      words: [W('merch', 'a girl'), W('y ferch', 'the girl'), W('cath', 'a cat'), W('y gath', 'the cat'), W('bachgen', 'a boy'), W('y bachgen', 'the boy')] },
    { key: 'plural', title: 'More than one', note: 'The most common ending is au, and many words change inside.',
      words: [W('peth', 'a thing'), W('pethau', 'things'), W('llyfr', 'a book'), W('llyfrau', 'books'), W('castell', 'a castle'), W('cestyll', 'castles')] },
    { key: 'more', title: 'Better and best', note: 'Mwy is more, and ach means -er.',
      words: [W('da', 'good'), W('gwell', 'better'), W('gorau', 'best'), W('mawr', 'big'), W('mwy', 'bigger'), W('mwyaf', 'biggest')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'll-1', kind: 'll', title: 'lawn or llawn', words: [W('lawn', 'a lawn'), W('llawn', 'full')] },
    { key: 'll-2', kind: 'll', title: 'lan or llan', words: [W('lan', 'up'), W('llan', 'a church, in place names')] },
    { key: 'ch-2', kind: 'ch', title: 'cwyn or chwyn', words: [W('cwyn', 'a complaint'), W('chwyn', 'weeds')] },
    { key: 'ch-3', kind: 'ch', title: 'bach or bag', words: [W('bach', 'small'), W('bag', 'a bag')] },
    { key: 'long-1', kind: 'long', title: 'tan or tân', words: [W('tan', 'until'), W('tân', 'a fire')] },
    { key: 'long-2', kind: 'long', title: 'mor or môr', words: [W('mor', 'so'), W('môr', 'the sea')] },
    { key: 'long-3', kind: 'long', title: 'gwên or gwen', words: [W('gwên', 'a smile'), W('gwen', 'white, blessed')] },
    { key: 'long-4', kind: 'long', title: 'pin or pîn', words: [W('pin', 'a pin'), W('pîn', 'pine')] },
    { key: 'long-5', kind: 'long', title: 'ton or tôn', words: [W('ton', 'a wave'), W('tôn', 'a tune')] },
    { key: 'll-3', kind: 'll', title: 'pêl or pell', words: [W('pêl', 'a ball'), W('pell', 'far')] },
    { key: 'th-1', kind: 'th', title: 'bedd or beth', words: [W('bedd', 'a grave'), W('beth', 'what')] },
    { key: 'th-2', kind: 'th', title: 'sydd or syth', words: [W('sydd', 'who is'), W('syth', 'straight')] },
    { key: 'th-3', kind: 'th', title: 'gwaedd or gwaeth', words: [W('gwaedd', 'a shout'), W('gwaeth', 'worse')] },
  ];
  const KINDS = { ll: 'l or ll', ch: 'ch or not', th: 'dd or th', long: 'a short vowel or a long one' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
