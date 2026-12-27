// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Welsh), en (meaning), gloss: [English, Welsh] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jac",
    title: "Mi welais Jac-y-do",
    titleEn: "I saw a jackdaw",
    artist: "Traditional · a nursery rhyme",
    source: yt("Mi welais Jac y Do"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first song of every Welsh child: a jackdaw on a roof, with a white hat and a wooden leg.",
    sections: [
      { name: "Song", lines: [
        { th: "mi welais Jac-y-do", en: "I saw a jackdaw", gloss: [["I saw", "welais"], ["jackdaw", "Jac-y-do"]] },
        { th: "yn eistedd ar ben to", en: "sitting on top of a roof", gloss: [["sitting", "eistedd"], ["on top of", "ar ben"], ["roof", "to"]] },
        { th: "het wen ar ei ben", en: "a white hat on his head", gloss: [["hat", "het"], ["white", "wen"], ["on", "ar"], ["his", "ei"], ["head", "ben"]] },
        { th: "a dwy goes bren", en: "and two wooden legs", gloss: [["and", "a"], ["two", "dwy"], ["legs", "goes"], ["wooden", "bren"]] },
      ] },
    ],
    words: [
      { id: "song-roof", en: "on top of a roof", th: "Ar ben to." },
      { id: "song-hat", en: "a white hat", th: "Het wen." },
      { id: "song-i-saw-him", en: "I saw him", th: "Mi welais i fe." },
    ],
  },
  {
    id: "mor",
    title: "Ar lan y môr",
    titleEn: "Beside the sea",
    artist: "Traditional · a love song",
    source: yt("Ar lan y môr"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "One of the best loved folk songs of Wales, about roses, lilies and a sweetheart asleep by the sea.",
    sections: [
      { name: "Verse", lines: [
        { th: "ar lan y môr mae rhosys cochion", en: "beside the sea there are red roses", gloss: [["beside", "ar lan"], ["the sea", "môr"], ["there are", "mae"], ["red", "cochion"], ["roses", "rhosys"]] },
        { th: "ar lan y môr mae lilis gwynion", en: "beside the sea there are white lilies", gloss: [["beside", "ar lan"], ["the sea", "môr"], ["there are", "mae"], ["white", "gwynion"], ["lilies", "lilis"]] },
        { th: "ar lan y môr mae 'nghariad inne", en: "beside the sea is my own sweetheart", gloss: [["beside", "ar lan"], ["the sea", "môr"], ["is", "mae"], ["sweetheart", "'nghariad"], ["my own", "inne"]] },
        { th: "yn cysgu'r nos a chodi'r bore", en: "sleeping at night and rising in the morning", gloss: [["sleeping", "cysgu'r"], ["night", "nos"], ["and", "a"], ["rising", "chodi'r"], ["morning", "bore"]] },
      ] },
    ],
    words: [
      { id: "song-by-the-sea", en: "by the sea", th: "Ar lan y môr." },
      { id: "song-sweetheart", en: "my sweetheart", th: "Fy nghariad." },
      { id: "song-roses", en: "red roses", th: "Rhosys coch." },
    ],
  },
  {
    id: "calon",
    title: "Calon lân",
    titleEn: "A pure heart",
    artist: "Gwyrosydd and John Hughes · 1890s",
    source: yt("Calon Lân"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A hymn that is sung in chapels, in pubs and before every rugby match. It asks for no gold, only an honest heart.",
    sections: [
      { name: "Verse", lines: [
        { th: "nid wy'n gofyn bywyd moethus", en: "I don't ask for a life of luxury", gloss: [["don't", "nid"], ["ask", "gofyn"], ["life", "bywyd"], ["luxury", "moethus"]] },
        { th: "aur y byd na'i berlau mân", en: "the world's gold or its small pearls", gloss: [["the world's", "byd"], ["gold", "aur"], ["or its", "na'i"], ["small", "mân"], ["pearls", "berlau"]] },
        { th: "gofyn wyf am galon hapus", en: "I ask for a happy heart", gloss: [["ask", "gofyn"], ["I", "wyf"], ["for", "am"], ["happy", "hapus"], ["heart", "galon"]] },
        { th: "calon onest, calon lân", en: "an honest heart, a pure heart", gloss: [["honest", "onest"], ["heart", "calon"], ["pure", "lân"]] },
      ] },
      { name: "Chorus", lines: [
        { th: "calon lân yn llawn daioni", en: "a pure heart full of goodness", gloss: [["pure", "lân"], ["heart", "calon"], ["full", "llawn"], ["goodness", "daioni"]] },
        { th: "tecach yw na'r lili dlos", en: "it is fairer than the pretty lily", gloss: [["fairer", "tecach"], ["is", "yw"], ["than", "na'r"], ["pretty", "dlos"], ["lily", "lili"]] },
        { th: "dim ond calon lân all ganu", en: "only a pure heart can sing", gloss: [["only", "dim ond"], ["pure", "lân"], ["heart", "calon"], ["can", "all"], ["sing", "ganu"]] },
        { th: "canu'r dydd a chanu'r nos", en: "sing by day and sing by night", gloss: [["sing", "canu'r"], ["day", "dydd"], ["and", "a"], ["night", "nos"]] },
      ] },
    ],
    words: [
      { id: "song-heart", en: "a pure heart", th: "Calon lân." },
      { id: "song-gold", en: "gold", th: "Aur." },
      { id: "song-happy-heart", en: "a happy heart", th: "Calon hapus." },
    ],
  },
  {
    id: "gwlad",
    title: "Hen wlad fy nhadau",
    titleEn: "Old land of my fathers",
    artist: "Evan James and James James · 1856",
    source: yt("Hen Wlad Fy Nhadau"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Welsh anthem, written by a father and his son. The last line is a wish for the language.",
    sections: [
      { name: "The first line and the chorus", lines: [
        { th: "mae hen wlad fy nhadau yn annwyl i mi", en: "the old land of my fathers is dear to me", gloss: [["is", "mae"], ["old", "hen"], ["land", "wlad"], ["my", "fy"], ["fathers", "nhadau"], ["dear", "annwyl"], ["to me", "i mi"]] },
        { th: "gwlad, gwlad, pleidiol wyf i'm gwlad", en: "land, land, I am true to my land", gloss: [["land", "gwlad"], ["true", "pleidiol"], ["I am", "wyf"], ["to my", "i'm"]] },
        { th: "tra môr yn fur i'r bur hoff bau", en: "while the sea is a wall to the pure dear land", gloss: [["while", "tra"], ["sea", "môr"], ["wall", "fur"], ["pure", "bur"], ["dear", "hoff"], ["land", "bau"]] },
        { th: "o bydded i'r hen iaith barhau", en: "oh, may the old language live on", gloss: [["oh", "o"], ["may", "bydded"], ["old", "hen"], ["language", "iaith"], ["live on", "barhau"]] },
      ] },
    ],
    words: [
      { id: "song-land", en: "the land of my fathers", th: "Gwlad fy nhadau." },
      { id: "song-language", en: "the old language", th: "Yr hen iaith." },
      { id: "song-sea", en: "the sea", th: "Y môr." },
    ],
  },
  {
    id: "nos",
    title: "Dawel nos",
    titleEn: "Silent Night",
    artist: "Franz Gruber · 1818",
    source: yt("Dawel nos carol"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Silent Night in Welsh, for Christmas Eve.",
    sections: [
      { name: "First line", lines: [
        { th: "dawel nos, sanctaidd yw'r nos", en: "silent night, the night is holy", gloss: [["silent", "dawel"], ["night", "nos"], ["is", "yw'r"], ["holy", "sanctaidd"]] },
      ] },
    ],
    words: [
      { id: "song-silent-night", en: "a quiet night", th: "Noson dawel." },
      { id: "song-holy", en: "holy", th: "Sanctaidd." },
    ],
  },
  {
    id: "salm",
    title: "Yr Arglwydd yw fy mugail",
    titleEn: "Psalm 23",
    artist: "Psalm 23",
    source: yt("Yr Arglwydd yw fy mugail"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Lord is my shepherd, in simple Welsh. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "yr Arglwydd yw fy mugail", en: "the Lord is my shepherd", gloss: [["the Lord", "Arglwydd"], ["is", "yw"], ["my", "fy"], ["shepherd", "mugail"]] },
        { th: "fydd dim eisiau arna i", en: "I shall not want", gloss: [["shall", "fydd"], ["not", "dim"], ["want", "eisiau"], ["I", "arna i"]] },
        { th: "mae'n gadael i fi orwedd mewn porfa las", en: "he lets me lie down in green grass", gloss: [["lets", "gadael"], ["me", "fi"], ["lie down", "orwedd"], ["in", "mewn"], ["green", "las"], ["grass", "porfa"]] },
        { th: "mae'n fy arwain at ddŵr tawel", en: "he leads me to quiet water", gloss: [["me", "fy"], ["leads", "arwain"], ["to", "at"], ["quiet", "tawel"], ["water", "ddŵr"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Yr Arglwydd." },
      { id: "song-shepherd", en: "a shepherd", th: "Bugail." },
      { id: "song-quiet", en: "quiet", th: "Tawel." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
