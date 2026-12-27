// Welsh sounds and spelling, for the Sounds tab. Welsh is written as it is said: seven vowels, a few letter
// pairs with a sound of their own (dd, ff, ch, ll, rh, th), and a first letter that changes.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Welsh voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Seven vowels",
        items: [
          S("a", "vowel", "a, â", "da", "ah", "One letter, one sound. A is never ay. The little roof makes it long", ex("Da iawn!", "Very good!")),
          S("e", "vowel", "e, ê", "beth", "eh", "As in bed, or the same held long. Never ee", ex("Beth?", "What?")),
          S("i", "vowel", "i, î", "ti", "ee", "Ee, long or short. Before another vowel it is y", ex("A ti?", "And you?")),
          S("u", "vowel", "u, û", "un", "ee", "The surprise: in the south u is just like i. Un, one, is een", ex("Un, dau, tri.", "One, two, three.")),
          S("w", "vowel", "w, ŵ", "cwrw", "oo", "W is a vowel: oo, or the short uu of book. Before a vowel it is the English w", ex("Dŵr oer.", "Cold water.")),
          S("y-uh", "vowel", "y (inside)", "cymru", "uh", "Y inside a word, and in the small words y, yn, fy, is uh, as in a in about", ex("Croeso i Gymru!", "Welcome to Wales!"), ["ymr", "yn", "fy", "Dy"]),
          S("y-i", "vowel", "y (at the end)", "tŷ", "ee, i", "Y in the last syllable, or the only one, is ee or i", ex("Mynydd.", "A mountain."), ["ydd", "ŷ"]),
        ],
      },
      {
        key: "two", title: "Sounds 2 · Two vowels in one breath",
        items: [
          S("ae", "vowel", "ai, ae, au", "mae", "igh", "All three are the igh of high", ex("Mae'n braf heddiw.", "It's nice today."), ["ae", "ai", "au"]),
          S("ei", "vowel", "ei, eu, ey", "teulu", "ay", "The ay of say", ex("Teulu mawr.", "A big family."), ["eu", "ei"]),
          S("oe", "vowel", "oe, oi", "croeso", "oy", "The oy of boy", ex("Croeso!", "You're welcome!"), ["oe"]),
          S("aw", "vowel", "aw", "mawr", "ow", "The ow of now", ex("Llawer o law.", "A lot of rain."), ["aw"]),
          S("wy", "vowel", "wy", "wyth", "ooy", "Oo and i in one breath", ex("Saith, wyth.", "Seven, eight."), ["wy"]),
          S("iw", "vowel", "iw, yw, ew", "byw", "yoo", "Iw and yw are the word you. Ew is eh and oo", ex("Dw i'n byw yn Llundain.", "I live in London."), ["yw"]),
        ],
      },
      {
        key: "cons", title: "Sounds 3 · The letters that fool you",
        items: [
          S("dd", "cons", "dd", "dydd", "dh", "The th of this. One d is d; two are this", ex("Bob dydd.", "Every day.")),
          S("f", "cons", "f", "fi", "v", "One f is v, as in of", ex("Fi hefyd.", "Me too.")),
          S("ff", "cons", "ff, ph", "hoffi", "f", "Two make the f of off", ex("Dw i'n hoffi coffi.", "I like coffee.")),
          S("c", "cons", "c", "cant", "k", "Always k, never s", ex("Coffi.", "Coffee."), ["C", "c"]),
          S("ch", "cons", "ch", "chi", "kh", "The ch of Scottish loch", ex("Sut dych chi?", "How are you?")),
          S("ll", "cons", "ll", "llaeth", "hl", "The famous one. Put your tongue where you say l, and blow. No voice, only air", ex("Gyda llaeth.", "With milk.")),
          S("rh", "cons", "rh", "rhif", "hr", "An r with a breath in it", ex("Rhif ffôn.", "A phone number.")),
          S("th", "cons", "th", "saith", "th", "The th of thin, never of this", ex("Saith.", "Seven.")),
          S("si", "cons", "si + vowel", "siarad", "sh", "Before a vowel, si is sh", ex("Siaradwch!", "Speak!"), ["Sia", "si"]),
        ],
      },
      {
        key: "front", title: "Sounds 4 · The first letter changes",
        items: [
          S("soft", "spell", "c to g, p to b, t to d", "cymru", "g, b, d", "After small words such as i, to, and o, from, a hard letter goes soft: Cymru, but i Gymru", ex("Croeso i Gymru!", "Welcome to Wales!"), ["Gy"]),
          S("nasal", "spell", "c to ngh, p to mh, t to nh", "teulu", "ngh, mh, nh", "After my, fy, and in, yn, the letter goes through the nose: teulu, but fy nheulu", ex("Dyma fy nheulu.", "This is my family."), ["nh"]),
          S("breath", "spell", "c to ch, p to ph, t to th", "coffi", "kh, f, th", "After a, and, and â, with, the letter gets a breath: te a choffi", ex("Te a choffi.", "Tea and coffee."), ["ch"]),
          S("gone", "spell", "g to nothing", "glaw", "(gone)", "Soft g disappears: glaw, rain, but llawer o law", ex("Llawer o law.", "A lot of rain."), ["law"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
