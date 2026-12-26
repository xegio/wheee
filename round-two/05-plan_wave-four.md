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

After the weekly reset on Tuesday 29 December 2026 at 02:00 MST. A reminder is set for 02:10 MST. The usage rule is unchanged: a hard pause at 95% for the session and weekly figures and at 98% for Fable.

## How to build it

Start from `workflows/wave-three.js`, which already chains the stages (researchers, judges, tests with a second test for survivors, panel, writer). Replace the eighteen jobs and their three templates with the registers above, written as a census: one line per row in the notes, the best six read in full, at most three handed back. Keep the house rules and the limit of twelve opened pages for each researcher. The dry run used for wave three is `workflows/tools/dry-run.js`.
