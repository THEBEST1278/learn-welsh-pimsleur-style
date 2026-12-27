// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Welsh, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "croeso": { en: "welcome", parts: [["croeso", null, "welcome"]] },
  "hwyl": { en: "goodbye, fun", parts: [["hwyl", null, "a sail; spirit, fun"]], note: "A full sail, a good mood, and goodbye." },
  "noswaith": { en: "an evening", parts: [["nos", null, "night"], ["gwaith", null, "a time"]] },
  "diolch": { en: "thank you", parts: [["diolch", null, "thanks"]] },
  "cymru": { en: "Wales", parts: [["com", null, "together (Celtic)"], ["bro", null, "a land"]], note: "The people of the same land." },
  "cymraeg": { en: "the Welsh language", parts: [["Cymru", null, "Wales"], ["aeg", null, "(a language)"]] },
  "saesneg": { en: "English", parts: [["Sais", null, "a Saxon, an Englishman"], ["eg", null, "(a language)"]] },
  "caerdydd": { en: "Cardiff", parts: [["caer", null, "a fort"], ["Taf", null, "the river Taff"]] },
  "abertawe": { en: "Swansea", parts: [["aber", null, "a river mouth"], ["Tawe", null, "the river Tawe"]] },
  "llundain": { en: "London", parts: [["Londinium", null, "London (Latin)"]] },
  "pythefnos": { en: "two weeks", parts: [["pymtheg", null, "fifteen"], ["nos", null, "a night"]], note: "Fifteen nights. English fortnight is fourteen." },
  "wythnos": { en: "a week", parts: [["wyth", null, "eight"], ["nos", null, "a night"]], note: "Eight nights, counting both ends." },
  "penwythnos": { en: "a weekend", parts: [["pen", null, "a head, an end"], ["wythnos", null, "a week"]] },
  "pentref": { en: "a village", parts: [["pen", null, "a head, an end"], ["tref", null, "a town"]] },
  "arian": { en: "money", parts: [["arian", null, "silver"]] },
  "ffenestr": { en: "a window", parts: [["fenestra", null, "a window (Latin)"]], note: "The Romans stayed for almost four hundred years, and left hundreds of words." },
  "pont": { en: "a bridge", parts: [["pontem", null, "a bridge (Latin)"]] },
  "eglwys": { en: "a church", parts: [["ecclesia", null, "an assembly, a church (Greek and Latin)"]] },
  "ysgol": { en: "a school", parts: [["schola", null, "a school (Latin)"]] },
  "llyfr": { en: "a book", parts: [["liber", null, "a book (Latin)"]] },
  "castell": { en: "a castle", parts: [["castellum", null, "a small fort (Latin)"]] },
  "mynydd": { en: "a mountain", parts: [["montem", null, "a mountain (a Latin cousin)"]] },
  "pysgod": { en: "fish", parts: [["piscis", null, "a fish (Latin)"]] },
  "bara": { en: "bread", parts: [["bara", null, "bread"]] },
  "bwyty": { en: "a restaurant", parts: [["bwyd", null, "food"], ["tŷ", null, "a house"]], note: "A food house." },
  "llaethdy": { en: "a dairy", parts: [["llaeth", null, "milk"], ["tŷ", null, "a house"]] },
  "ysbyty": { en: "a hospital", parts: [["hospitium", null, "a guest house (Latin)"], ["tŷ", null, "a house"]] },
  "heddlu": { en: "the police", parts: [["hedd", null, "peace"], ["llu", null, "a force"]] },
  "heddwch": { en: "peace", parts: [["hedd", null, "peace"], ["wch", null, "(-ness)"]] },
  "cyfrifiadur": { en: "a computer", parts: [["cyfrif", null, "to count"], ["iadur", null, "(a machine for it)"]] },
  "oergell": { en: "a fridge", parts: [["oer", null, "cold"], ["cell", null, "a cell"]], note: "A cold cell." },
  "amgueddfa": { en: "a museum", parts: [["amgudd", null, "precious things"], ["ma", null, "a place"]] },
  "swyddfa": { en: "an office", parts: [["swydd", null, "a job"], ["ma", null, "a place"]] },
  "fferyllfa": { en: "a pharmacy", parts: [["fferyll", null, "a chemist"], ["ma", null, "a place"]], note: "Fferyll is the poet Virgil: in the Middle Ages people took him for a magician." },
  "mynedfa": { en: "an entrance", parts: [["mynediad", null, "going in"], ["ma", null, "a place"]] },
  "allanfa": { en: "an exit", parts: [["allan", null, "out"], ["ma", null, "a place"]] },
  "awyren": { en: "an aeroplane", parts: [["awyr", null, "the air, the sky"], ["en", null, "(a thing)"]] },
  "llysieuwr": { en: "a vegetarian man", parts: [["llysiau", null, "vegetables"], ["gŵr", null, "a man"]] },
  "myfyriwr": { en: "a student", parts: [["myfyrio", null, "to think deeply"], ["gŵr", null, "a man"]] },
  "cerddoriaeth": { en: "music", parts: [["cerddor", null, "a musician"], ["iaeth", null, "(-ness, -ing)"]] },
  "prynhawn": { en: "afternoon", parts: [["pryd", null, "a time"], ["nawn", null, "noon"]] },
  "nadolig": { en: "Christmas", parts: [["natalicia", null, "a birthday feast (Latin)"]] },
  "pasg": { en: "Easter", parts: [["pascha", null, "Easter (Latin)"]] },
  "hiraeth": { en: "longing", parts: [["hir", null, "long"], ["aeth", null, "pain, sorrow"]], note: "The long pain." },
  "popeth": { en: "everything", parts: [["pob", null, "every"], ["peth", null, "a thing"]] },
  "rhywun": { en: "someone", parts: [["rhyw", null, "some"], ["un", null, "one"]] },
  "unman": { en: "anywhere, nowhere", parts: [["un", null, "one"], ["man", null, "a place"]] },
  "cwtsh": { en: "a cuddle; a safe corner", parts: [["couche", null, "a bed, a couch (French, through English)"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "ma, fa", en: "a place for", words: [["swyddfa", null, "an office"], ["amgueddfa", null, "a museum"], ["fferyllfa", null, "a pharmacy"], ["mynedfa", null, "an entrance"], ["allanfa", null, "an exit"], ["meithrinfa", null, "a nursery"]] },
  { root: "tŷ, dy", en: "a house for", words: [["ysbyty", null, "a hospital"], ["llaethdy", null, "a dairy"], ["bwyty", null, "a restaurant"], ["tŷ bach", null, "a toilet: the little house"]] },
  { root: "wr, wraig", en: "a man, a woman who", words: [["myfyriwr", null, "a student (man)"], ["myfyrwraig", null, "a student (woman)"], ["llysieuwr", null, "a vegetarian (man)"], ["dysgwr", null, "a learner"], ["gyrrwr", null, "a driver"]] },
  { root: "nos", en: "a night", words: [["noson", null, "one evening"], ["noswaith", null, "an evening"], ["wythnos", null, "a week: eight nights"], ["pythefnos", null, "two weeks: fifteen nights"], ["penwythnos", null, "a weekend"]] },
  { root: "rhyw, un", en: "some, one", words: [["rhywun", null, "someone"], ["rhywbeth", null, "something"], ["rhywle", null, "somewhere"], ["unrhyw", null, "any"], ["unman", null, "nowhere"]] },
  { root: "cyf", en: "together", words: [["cyfarfod", null, "a meeting"], ["cyfeiriad", null, "an address, a direction"], ["cyflym", null, "fast"], ["cyfaill", null, "a friend"]] },
  { root: "Latin gifts", en: "from the Romans", words: [["llyfr", null, "a book: library"], ["pont", null, "a bridge: pontoon"], ["ffenestr", null, "a window"], ["ysgol", null, "a school"], ["eglwys", null, "a church"], ["pysgod", null, "fish: Pisces"]] },
  { root: "place names", en: "on every road sign", words: [["aber", null, "a river mouth: Aber-"], ["llan", null, "a church and its land: Llan-"], ["caer", null, "a fort: Caer-, Car-"], ["pen", null, "a head, an end: Pen-"], ["pont", null, "a bridge: Pont-"], ["tre", null, "a town: Tre-"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
