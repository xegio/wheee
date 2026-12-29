#!/usr/bin/env python3
"""Read the account made for listening aloud with a computer voice.

Usage:
    python make_recording.py TEXT.md VOICE.onnx OUT_DIR [--only N] [--speed 1.12] [--say say.txt]

It speaks everything below the first line of three dashes in TEXT.md, one
part at a time, with the free Piper voice program (pip install piper-tts) and
a voice file from the Piper project. It writes one WAV file for each part and
one for the whole, and prints how long each part runs and where it starts.
It also writes parts.txt (where each part starts, as minutes and seconds) and
chapters.ffmeta (the same as chapter marks for ffmpeg).

--say names a list of spellings for the voice only (say.txt beside this file).
The voice program says some words wrongly, above all "read" in the past, which
it says as "reed". Each line of the list gives a few words of the text and the
same words spelled so that they are said rightly. The written text stays as it
is. The program stops if a line of the list is not found in the text.

Turning the whole into an MP3 file is done afterwards with ffmpeg:
    ffmpeg -i OUT_DIR/whole.wav -i OUT_DIR/chapters.ffmeta -map_metadata 1 \
        -map_chapters 1 -ac 1 -codec:a libmp3lame -b:a 48k OUT.mp3

Nobody has listened to the result: the program that wrote this cannot hear.
"""
import argparse
import re
import sys
import wave
from pathlib import Path

PAUSE_SENTENCE = 0.32   # seconds of silence after a sentence
PAUSE_PARAGRAPH = 0.70  # after a paragraph
PAUSE_HEADING = 1.00    # after the spoken heading of a part
PAUSE_PART = 1.80       # before a new part


def spoken_sections(markdown: str):
    """Return [(heading, [paragraph, ...]), ...] for the spoken text."""
    lines = markdown.splitlines()
    title = next((l[2:].strip() for l in lines if l.startswith("# ")), "")
    try:
        start = lines.index("---") + 1
    except ValueError:
        start = 0
    sections = []
    heading, paragraphs, current = title, [], []

    def flush_paragraph():
        if current:
            paragraphs.append(" ".join(current))
            current.clear()

    for line in lines[start:]:
        if line.startswith("## "):
            flush_paragraph()
            sections.append((heading, list(paragraphs)))
            heading, paragraphs = line[3:].strip(), []
        elif not line.strip():
            flush_paragraph()
        else:
            current.append(line.strip())
    flush_paragraph()
    sections.append((heading, list(paragraphs)))
    return sections


def for_the_voice(text: str) -> str:
    """Take out what only a page needs."""
    text = re.sub(r"[*_`#]", "", text)
    text = text.replace("\u201c", '"').replace("\u201d", '"')
    text = text.replace("\u2018", "'").replace("\u2019", "'")
    text = text.replace("\u2014", ", ").replace("\u2013", " to ")
    return re.sub(r"\s+", " ", text).strip()


def load_say(path: str):
    """Return [(words in the text, the same spelled for the voice), ...]."""
    pairs = []
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        old, new = (part.strip() for part in line.split("=>"))
        pairs.append((old, new))
    return pairs


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("text")
    parser.add_argument("voice")
    parser.add_argument("out_dir")
    parser.add_argument("--only", type=int, default=None, help="speak only this section (0 is the title)")
    parser.add_argument("--speed", type=float, default=1.12, help="length of each sound; above 1 is slower")
    parser.add_argument("--say", default=None, help="a list of spellings for the voice only")
    args = parser.parse_args()

    from piper_tts import PiperVoice, SynthesisConfig

    sections = spoken_sections(Path(args.text).read_text(encoding="utf-8"))
    say = load_say(args.say) if args.say else []
    everything = " ".join(for_the_voice(p) for h, ps in sections for p in [h] + ps)
    missing = [old for old, _ in say if old not in everything]
    if missing:
        print("These lines of the list were not found in the text:", *missing, sep="\n  ")
        return 1
    voice = PiperVoice.load(args.voice)
    config = SynthesisConfig(length_scale=args.speed)
    rate = voice.config.sample_rate
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    def silence(seconds: float) -> bytes:
        return b"\x00\x00" * int(rate * seconds)

    def speak(text: str) -> bytes:
        audio = bytearray()
        text = for_the_voice(text)
        for old, new in say:
            text = text.replace(old, new)
        for chunk in voice.synthesize(text, config):
            audio += chunk.audio_int16_bytes
            audio += silence(PAUSE_SENTENCE)
        return bytes(audio)

    def write_wav(path: Path, audio: bytes) -> None:
        with wave.open(str(path), "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(rate)
            wav.writeframes(audio)

    def clock(seconds: float) -> str:
        whole_seconds = int(round(seconds))
        return f"{whole_seconds // 60:02d}:{whole_seconds % 60:02d}"

    whole = bytearray()
    total_words = 0
    starts = []  # (start in seconds, end in seconds, heading)
    for number, (heading, paragraphs) in enumerate(sections):
        if args.only is not None and number != args.only:
            continue
        audio = bytearray()
        head = heading if heading.endswith((".", "?", "!")) else heading + "."
        audio += speak(head)
        audio += silence(PAUSE_HEADING)
        for paragraph in paragraphs:
            audio += speak(paragraph)
            audio += silence(PAUSE_PARAGRAPH)
        audio += silence(PAUSE_PART)
        words = len(heading.split()) + sum(len(p.split()) for p in paragraphs)
        total_words += words
        seconds = len(audio) / 2 / rate
        start = len(whole) / 2 / rate
        starts.append((start, start + seconds, heading))
        write_wav(out_dir / f"part-{number:02d}.wav", bytes(audio))
        print(f"{number:2d}  starts {clock(start)}  {seconds/60:6.2f} min  {words:5d} words  {heading}", flush=True)
        whole += audio
    if args.only is None:
        write_wav(out_dir / "whole.wav", bytes(whole))
        seconds = len(whole) / 2 / rate
        print(f"whole: {seconds/60:.2f} min, {total_words} words, {total_words/(seconds/60):.0f} words a minute")
        (out_dir / "parts.txt").write_text(
            "".join(f"{clock(a)}  {h}\n" for a, _, h in starts), encoding="utf-8")
        marks = [";FFMETADATA1", f"title={sections[0][0]}"]
        for a, b, h in starts:
            marks += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={int(a * 1000)}",
                      f"END={int(b * 1000)}", "title=" + h.replace("=", " ")]
        (out_dir / "chapters.ffmeta").write_text("\n".join(marks) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
