# Checking the Welsh: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday southern Welsh, *ti* to a friend and *chi* to a stranger. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Bore da* → *BOR-eh dah*). The rules and the list of exceptions, `SAID`, are in [app/lang.js](../app/lang.js).
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the guide | Southern *u* as ee, and *y* as uh or ee: right in every word? |
| `my-name` | *{Rhys|Megan} ydw i* |
| `shwmae` | As people say it today? |
| `want-coffee` | *eisiau*: the guide follows the computer voices, AY-shigh. Is ISH-eh what people say in the south? |
| `boss` | *Fy mòs*: is it written this way? (The voices get it as *môs*: they spell *mòs* out.) |
| *tywydd*, *bywyd*, *clywed*, *anghywir* | The guide says TOW-idh, BOW-id, KLOW-ed, ang-HOW-ir, as the voices do: right for the south? |
| `need-help`, `need-doctor`, `taxi` | *Dw i angen …*: natural in the south, or *mae angen … arna i*? |
| `allergic` | *Mae alergedd i gnau gyda fi* |
| `im-thirty` | *Dw i'n dri deg oed* |
| `miss-you` | *Dw i'n dy golli di* |
| `takeaway` | *I fynd, os gwelwch yn dda* |
| `reservation` | *Dw i wedi bwcio ystafell* |
| `angry` | *grac*: fine everywhere in the south? |
| `cough` | *Oes rhywbeth gyda chi at beswch?* |
| `stomach` | *bola tost* |
| `favourite` | *Fy hoff dref* |
| the faith unit | *Os mynn Duw*, *Duw a'ch bendithio*, *Dw i'n gweddïo drosot ti*: what believers say today? |
| Word building | *fy mrawd*, *fy mhlant*, *te a choffi*: the changes as people really make them? |
| Tricky sounds | Can you hear every pair in the two computer voices? |
| `gwlad`, `calon`, `mor`, `jac` | The words as they are usually sung? |
| `salm` | Psalm 23 is in our own simple words, not from one printed Bible. |
