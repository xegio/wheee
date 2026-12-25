# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Started:** 2026-12-25 00:14 MST (07:14 UTC), after the "continue" message.
- **Current stage:** 3, filtering the long list of needs and checking what already exists for the strongest ones. Notes land in `research/stage3/`.
- **Candidate and packet number:** none chosen yet. No review packet written yet.

## Done

- Hello-world step: `hello_world.txt` is on main, push access confirmed, tracker set up and answering.
- Stage 1: plan saved in `01-plan.md`.
- Stage 2: `02-human-research.md` holds 21 themes, 123 patterns with their sources, and a long list of 122 merged needs. Eleven strand notes are in `research/stage2/`, with every raw need in `research/stage2/all-candidate-needs.md`.

## Next

- Stage 3: screen all 122 needs against the criteria, search hard for what already exists for the strongest, and save `03-candidates.md`.

## Still uncertain

- I did not re-open the Stage 2 sources myself. Each researcher opened its own, and tagged every claim as verified, reported or inference.
- The evidence that people relearn rarely done tasks each time is an inference from studies of skill fading in other settings. Nobody seems to have measured it in ordinary life.
- Evidence on everyday forgetting and follow-through comes almost entirely from rich countries.

## Needs from Beast

- Nothing so far.

## Notes for a resumed run

- `build-requirements.md` has not been opened and must stay closed until Stage 8.
- The dashboard address and key live only under `.git/progress/` in the working copy. They are not in any committed file. A new container needs them given again, or `python3 tools/progress.py check`.
- Work is committed and pushed to `main` after every stage.
- Beast asked during Stage 2 for `reading-log.md`: the title and link of every source read, committed after each stage. Log each source with `python3 tools/readlog.py "Title" "https://address"`. It writes the line and also tells the dashboard, so it replaces `tools/progress.py read`. Tell every agent to use it.
- Beast asked during Stage 2 for a usage rule: pause gracefully if session, weekly or Fable usage passes 95%, say so in the thread, and resume without being asked only when the pause was for session usage and it has reset. The run checks the figures before and after each batch of agents and about every 20 minutes.
