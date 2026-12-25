# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Started:** 2026-12-25 00:14 MST (07:14 UTC), after the "continue" message.
- **Current stage:** 4 is next: choose one candidate and develop the concept.
- **Candidate and packet number:** none chosen yet. No review packet written yet.

## Done

- Hello-world step: `hello_world.txt` is on main, push access confirmed, tracker set up and answering.
- Stage 1: plan saved in `01-plan.md`.
- Stage 2: `02-human-research.md` holds 21 themes, 123 patterns with their sources, and a long list of 122 merged needs. Eleven strand notes are in `research/stage2/`.
- Stage 3: `03-candidates.md` ranks five candidates. All 122 needs are screened in `research/stage3/screening-of-all-needs.md`. Twelve search reports are in `research/stage3/`.

## Next

- Stage 4: choose the candidate I believe in most and write `04-concept.md`. The ranking in `03-candidates.md` puts "learning from one's own past doing" first and "official post, from arriving to dealt with" second.
- Then Stage 5 (design and mockup), Stage 6 (packet `20261225_00_review_packet.md`), Stage 7 (review by a fresh Opus 5.6 agent at the highest effort), Stage 8 (open `build-requirements.md` only then).

## Still uncertain

- **No candidate is a clean gap.** Every search found the need partly met, or met by things almost nobody uses. The parts still open are open because recording one's own doing is a chore at the wrong moment, and more than thirty products aimed at these needs have closed or gone unused. The first reviewer may well say "do not build", in which case the run moves to the next candidate.
- I did not re-open most sources myself. Each researcher opened its own and tagged every claim. I re-opened six key Stage 2 sources and the figures were there.
- The evidence that people relearn rarely done tasks, and that misjudging time harms them, is indirect.

## Needs from Beast

- Nothing so far.

## Notes for a resumed run

- `build-requirements.md` has not been opened and must stay closed until Stage 8.
- The dashboard address and key live only under `.git/progress/` in the working copy. They are not in any committed file. A new container needs them given again, or `python3 tools/progress.py check`.
- Work is committed and pushed to `main` after every stage.
- Beast asked during Stage 2 for `reading-log.md`: the title and link of every source read, committed after each stage. Log each source with `python3 tools/readlog.py "Title" "https://address"`. It writes the line and also tells the dashboard, so it replaces `tools/progress.py read`. Tell every agent to use it.
- Beast asked during Stage 2 for a usage rule: pause gracefully if session, weekly or Fable usage passes 95%, say so in the thread, and resume without being asked only when the pause was for session usage and it has reset. The run checks the figures before and after each batch of agents and about every 20 minutes.
