# Learn Welsh by Ear

*Dysgu Cymraeg â'ch clustiau*

A free, audio-first course in **spoken Welsh (Cymraeg)**, learned **by listening and speaking, with no reading required
at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong syllable in capitals:
*Bore da* is *BOR-eh dah*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Welsh.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how the first letter of a word changes, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling in `app/lang.js`, because Welsh is written as it is said. The
  strong syllable is the last but one. Words that go their own way (*Cymraeg*, *prynhawn*, borrowed words) are in the
  list `SAID`. `dh` is the *th* of this, `kh` the *ch* of loch, `hl` the Welsh *ll*, and `hr` an *r* with a breath.
- **Sounds** ([app/letters.js](app/letters.js)): 26 cards: seven vowels, two vowels in one breath, the letters that fool
  you, and the first letter that changes. **Read** shows phrases you know by ear in Welsh spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 14 cards on how words change (*Cymru*, *i Gymru*).
- **Listen › Tricky sounds:** 13 pairs one sound apart: *l* or *ll*, *ch* or not, *dd* or *th*, and a short vowel or a
  long one (*tan* / *tân*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Welsh → English) and *How do you say…?* (English → Welsh).
- **Dw i'n first.** Half of all sentences start the same way, so a beginner can say a lot very soon.
- **The first letter changes.** Phrases are learned whole, with the change inside; the cards explain it later.
- **Chi and ti.** The course teaches both, and says which one is meant.
- **The words of the south**, with the most common words of the north in the notes (*llaeth*, *llefrith*).
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *nos*, a night, in *wythnos*, a week, and *pythefnos*, two weeks; the
  words the Romans left (*pont*, *llyfr*); and the pieces of place names (*Aber-*, *Llan-*).
- **Songs:** *Mi welais Jac-y-do*, *Ar lan y môr*, *Calon lân*, *Hen wlad fy nhadau* (the anthem), *Dawel nos* (Silent
  Night), and Psalm 23.

### The voices

Microsoft's Welsh neural voices, Aled (called Rhys here) and Nia (Megan), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 528 phrases, 36 conversations, 144 new sentences for
  listening, 6 songs, 26 sound cards, 14 word-building cards, 13 sound pairs, and word stories and families.
  No native speaker has read it yet.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Welsh the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/cy.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', "I'd like a cup of tea", 'Hoffwn i baned o de.'),
I('my-name', 'my name is {Rhys|Megan}', '{Rhys|Megan} ydw i.'),   // the man's voice | the woman's voice
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
