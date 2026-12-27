# Wave four: a different kind of search (plan)

Written by Claude on 26 December 2026. Beast chose "A different kind of search" on a decision card that day, after the third wave found nothing new that passes. The card said that it would run after Tuesday's weekly reset and that its cost would be told first.

## Why a different kind

Three waves looked for ideas first and asked afterwards whether people would want them. Every candidate ended with 3 or 4 out of 10 for "people would use it", because there was no evidence from real people. Wave four turns this round. It searches only where evidence from real people already exists.

## Where it looks

1. **Things that were built and tried with real people in research, and never offered to the public** (22 researchers). Each researcher takes one register and goes through it row by row, as in the census of wave one:
   - the yearly proceedings, from 2000 to 2026, of the conferences on how people use computers: CHI, UIST, CSCW, UbiComp, MobileHCI, DIS, TEI, IUI, ASSETS, and the conferences on music, play, television and cars;
   - the same kind of work published in Japanese, Korean and Chinese;
   - the project archives of laboratories and design schools: MIT Media Lab, Sony CSL, Microsoft Research, Google's experiments, and the degree shows of NYU ITP, the Royal College of Art and CIID.
   A row is kept when the thing was for ordinary people in daily life, was tried with people with a good result, is not a product today, and was held back by something that has changed since.
2. **Findings from trials about what makes people's days better, which software could deliver and nobody offers** (4 researchers: mood and meaning; memory and learning; closeness and conversation; sleep and the body's rhythms). Only findings that were repeated by others, and every study read in full.
3. **Features that makers of consumer devices patented and never shipped** (3 researchers, from the public archives that follow the patents of Apple, Sony, Nintendo, Samsung, Google, Amazon, Microsoft and Philips).

Then, as in wave three: three judges rank what comes back. Fresh researchers try to break the best twelve, asking whether a product exists today and whether the study says what is claimed, read in full. Survivors get a second test. A panel ranks them against the four standing candidates, and a writer drafts the outcome.

## How the brief's two groups apply

This is my reading, and Beast can correct it.

- A thing that a research team built and tried with people, and that never reached the public, counts as "tried but failed" when its makers say why it went no further and something is different now.
- A patented feature that was never built counts as "never done", with the patent named.
- An idea taken from a trial counts as "never done" if no product delivers it.

## Cost, told to Beast before the start

About 55 researchers and judges on Opus. Wave three used 51 and cost about 31 points of the session figure and 5 points of the weekly figure. Expected here: about 35 session points and 6 weekly points, and 3 to 4 points of the Fable weekly figure for my own part, which is writing the instructions, checking the outcome and updating the report.

## When

First written: after the weekly reset on Tuesday 29 December 2026 at 02:00 MST. That line also said that a reminder was set for 02:10 MST, which was wrong: none was ever set.

What happened instead: at 14:52 MST on 26 December Beast used a usage reset and said to go ahead with this search now, unless its cost were very large. Run 1 started at 15:14 MST the same day. The usage rule is unchanged: a hard pause at 95% for the session and weekly figures and at 98% for Fable.

## As built

- 35 researchers, not 29: 27 registers of research prototypes (I added broadcasters' and newspapers' pilots with their real audience, university studios that put things into homes for months, and Japan's registers of young makers), 5 fields of trial findings (the senses were added) and 3 groups of makers' patents.
- Two runs, because one run shares about 1,000 web searches. Run 1 is `round-two/workflows/wave-four.js`: the researchers and three judges. Run 2 is built from run 1's picks by `round-two/workflows/tools/wave-four/build_wave4.py`: tests of the best twelve, with a second test for every survivor, a panel of three and a writer.
- Each tester also checks the origin at its source: the paper, trial or patent read in full, and what its makers did afterwards.
- Expected cost: about 62 researchers and judges, 40 to 45 session points and 7 to 8 weekly points. **This was too low, and I told Beast so at 15:56 MST.** These researchers download long lists and read whole papers, and each cost about 1.5 points of the session figure, about twice the estimate. Run 1 alone (35 researchers and 3 judges, 15:14 to 17:15 MST) took the session figure from 3% to 71% and the weekly figure from 42% to 53%.
- Because of that, run 2 is split around the session reset at 19:50 MST: the first tests of the best seven ideas before it (`round-two/workflows/wave-four-test-first.js`, started 17:17 MST), and after it the first tests of the other five, a second test for each survivor, the panel and the writer. The builder has two options for this: `--keep N --first-only` (first tests only) and `--done FILE.json` (reuse the tests already made).
- An earlier researcher (the census register "prototypes") had skimmed about 1,400 titles of the six largest conferences in order of citations. This wave reads by signs of real use, with abstracts, below the famous papers, and reads the best in full.

## How to build it

Start from `workflows/wave-three.js`, which already chains the stages (researchers, judges, tests with a second test for survivors, panel, writer). Replace the eighteen jobs and their three templates with the registers above, written as a census: one line per row in the notes, the best six read in full, at most three handed back. Keep the house rules and the limit of twelve opened pages for each researcher. The dry run used for wave three is `workflows/tools/dry-run.js`.

## What happened (26 December 2026, 15:14 to 20:31 MST)

- **Run 1, 15:14 to 17:15 MST.** 35 researchers wrote down 6,042 prototypes, findings and patents and handed back 49 ideas. Two of the three patent readers handed back none. Three judges read all 49 and ranked 25 of them, which are nineteen different ideas, because some were handed in by two or three researchers.
- **First tests, 17:17 to 17:35 MST.** Fresh researchers tested the best seven. All seven fell.
- **Second half, 19:53 to 20:31 MST, after the session reset.** The other twelve ranked ideas were tested. I had planned five and added the seven below the cut, because the best seven had all fallen and the extra cost was small. Two ideas had a second test. A panel of three judged all nineteen against the four standing candidates, and a writer drafted the outcome.
- **Result.** No new idea passes. The panel let the four standing candidates pass again: Talk that melts, Since when? and the pictures you are not in with all three judges, The room that dings with two of three. The outcome is `research/wave4-outcome.md`, and the report has a new Part 10.
- **Cost.** About 95 points of the session figure, 80 in one window and 15 in the next, and 17 of the weekly figure, my own work included. The estimate told to Beast before the start was 35 and 6.
- **People.** 62 researchers and judges and one writer, and afterwards two checkers of the updated report (`workflows/wave-four-check.js`).
- **The check, 20:41 to 20:45 MST, and the corrections, to 20:59 MST.** One checker compared every number of the new parts with the records, and one read the whole report for plain language, for what the brief asks and for anything about the person that does not belong in a public file. They made 55 remarks. Every remark that changes a fact was looked up in the records and held. All are corrected in the report, which lists the main ones at its end. `workflows/tools/wave-four/apply_check_fixes.py` holds the edits.
- **Tools added on the way.** `workflows/tools/wave-four/replay-wave-four.js` runs a finished run again from its record without asking any researcher, which is how the number of ideas to test was raised from twelve to nineteen. `update_report.py` and `part10.md` in the same folder are the edits made to the report.

