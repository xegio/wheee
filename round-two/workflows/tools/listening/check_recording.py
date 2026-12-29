#!/usr/bin/env python3
"""Let a speech recognition program listen to the recording, and compare.

The program that made the recording cannot hear it. This is the next best
check: a small speech recognition model (faster-whisper, model base.en) turns
the recording back into text, and that text is compared word by word with the
text that was to be spoken.

Usage:
    ffmpeg -i RECORDING.mp3 -ar 16000 -ac 1 SOUND.wav
    python check_recording.py TEXT.md SOUND.wav [--transcript HEARD.json]

SOUND.wav must be one channel at 16,000 samples a second. With --transcript
the heard text is kept in that file, and read from it if it is already there.

What it prints: how many of the words came back exactly, how many differences
are only numbers written as figures, and every other difference. The model is
small and mishears a good deal ("wave" as "way", "two" as "too"), so most of
those are its own mistakes. It is still useful for two things: a passage that
is missing, and a word that the voice says wrongly every time.

It cannot judge how the voice sounds. No person has listened.
"""
import argparse
import difflib
import importlib.util
import json
import re
import sys
import wave
from pathlib import Path

NUMBER_WORDS = set(
    "a an and one two three four five six seven eight nine ten eleven twelve "
    "thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty "
    "forty fifty sixty seventy eighty ninety hundred thousand million first second "
    "third fourth fifth sixth seventh eighth ninth tenth percent per cent of the to".split()
)


def words(text: str):
    text = text.lower().replace("-", " ").replace("\u2019", "'")
    return re.sub(r"[^a-z0-9' ]+", " ", text).split()


def hear(sound: str):
    import numpy as np
    from faster_whisper import WhisperModel

    with wave.open(sound, "rb") as w:
        if (w.getframerate(), w.getnchannels(), w.getsampwidth()) != (16000, 1, 2):
            raise SystemExit("SOUND.wav must be one channel, 16 bit, 16,000 samples a second")
        audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    model = WhisperModel("base.en", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(audio, beam_size=1, condition_on_previous_text=False)
    return [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()} for s in segments]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("text")
    parser.add_argument("sound")
    parser.add_argument("--transcript", default=None)
    args = parser.parse_args()

    here = Path(__file__).resolve().parent
    spec = importlib.util.spec_from_file_location("make_recording", here / "make_recording.py")
    make_recording = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(make_recording)
    sections = make_recording.spoken_sections(Path(args.text).read_text(encoding="utf-8"))
    written = " ".join(make_recording.for_the_voice(h + ". " + " ".join(p)) for h, p in sections)

    if args.transcript and Path(args.transcript).exists():
        rows = json.loads(Path(args.transcript).read_text(encoding="utf-8"))
    else:
        rows = hear(args.sound)
        if args.transcript:
            Path(args.transcript).write_text(json.dumps(rows, ensure_ascii=False, indent=0), encoding="utf-8")
    heard = " ".join(r["text"] for r in rows)

    a, b = words(written), words(heard)
    matcher = difflib.SequenceMatcher(None, a, b, autojunk=False)
    same = sum(j2 - j1 for tag, _, _, j1, j2 in matcher.get_opcodes() if tag == "equal")
    print(f"words written {len(a)}, words heard {len(b)}, the same {same}, share of the written words {same / len(a):.4f}")

    only_numbers, other = 0, []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            continue
        was, got = a[i1:i2], b[j1:j2]
        digits = any(ch.isdigit() for w in got for ch in w)
        if digits or (was and all(w in NUMBER_WORDS for w in was) and all(w in NUMBER_WORDS or w.isdigit() for w in got)):
            only_numbers += 1
            continue
        other.append((" ".join(a[max(0, i1 - 4):i1]), " ".join(was), " ".join(got)))
    print(f"differences that are only numbers written as figures: {only_numbers}")
    print(f"other differences: {len(other)}")
    longest = max((len(was.split()) for _, was, _ in other), default=0)
    print(f"longest stretch of written words that did not come back: {longest} words")
    for before, was, got in other:
        print(f"  ...{before} [{was}] -> [{got}]")
    return 0


if __name__ == "__main__":
    sys.exit(main())
