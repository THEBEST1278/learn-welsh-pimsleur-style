"""Welsh text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
_L = 'A-Za-zÁÂÉÊÎÏÔÒÛŴŶáâéêîïôòûŵŷ'
LETTERS = _L + "'’\\-"  # letters, the apostrophe and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f"[{_L}]+(?:['’][{_L}]+)?(?:-[{_L}]+)*")
UNIT_RE = re.compile('[^\\s—–]+')
_names = re.search(r"const NAMES = \[([^\]]*)\]", (ROOT / 'app' / 'lang.js').read_text(encoding='utf-8'))
NAMES = set(re.findall(r"'([^']+)'", _names.group(1))) if _names else set()


def lower(s):
    return s.lower()


# Welsh is read as written, except these: the voices spell out SIM and mòs, and say "wivvy", "eye" and "peetcha" for the others.
SPOKEN = {'SIM': 'sim', 'wifi': 'waiffai', 'ie': 'i e', 'pice': 'pic-e', 'mòs': 'môs', 'couche': 'cwsh'}


def tts(text):
    """The text as the voice is given it."""
    def say(m):
        w = m[0] if m[0] in SPOKEN else lower(m[0])
        return m[0] if w not in SPOKEN else SPOKEN[w].capitalize() if m[0] == w.capitalize() else SPOKEN[w]
    return WORD_RE.sub(say, text)


def on_screen(text, timing):
    """Timing (four numbers a word: start, end, end in the text, units) of a text said with SPOKEN words, put back
    on the words on screen: "i e" is one word there."""
    words = [(m.end(), len(WORD_RE.findall(tts(m[0])))) for m in WORD_RE.finditer(text)]
    if tts(text) == text or len(timing) != 4 * sum(n for _, n in words):
        return timing
    out, i = [], 0
    for end, n in words:
        out += [timing[4 * i], timing[4 * (i + n - 1) + 1], end, 1]
        i += n
    return out


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = re.sub(f'[^{LETTERS}]', '', text[start:end]).strip("-'’")
    first = re.search(f'[{_L}]', text[start:end])
    before = re.sub(r'[\s"“”\'()—–-]+$', '', text[:start + (first.start() if first else 0)])
    starts = not before or before[-1] in '.!?…:'
    bare = re.sub("['’].*$", '', lower(w))
    if starts and w[:1] and w[:1] in 'ABCDEFGHIJKLMNOPQRSTUVWXYZÁÂÉÊÎÏÔÒÛŴŶ' and bare not in NAMES and not re.fullmatch('[A-ZÁÂÉÊÎÏÔÒÛŴŶ]{2,}', w):
        return lower(w[:1]) + w[1:]
    return w
