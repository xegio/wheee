# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Started:** 2026-12-25 00:14 MST (07:14 UTC), after the "continue" message.
- **Current stage:** 2, studying how people live. Nine research strands are running; their notes land in `research/stage2/`.
- **Candidate and packet number:** none chosen yet. No review packet written yet.

## Done

- Hello-world step: `hello_world.txt` is on main, push access confirmed, tracker set up and answering.
- Stage 1: plan saved in `01-plan.md`.

## Next

- Stage 2: parallel research strands, then `02-human-research.md` with patterns, evidence, sources and a long list of needs.

## Still uncertain

- Nothing yet beyond the concerns listed in `01-plan.md`.

## Needs from Beast

- Nothing so far.

## Notes for a resumed run

- `build-requirements.md` has not been opened and must stay closed until Stage 8.
- The dashboard address and key live only under `.git/progress/` in the working copy. They are not in any committed file. A new container needs them given again, or `python3 tools/progress.py check`.
- Work is committed and pushed to `main` after every stage.
- Beast asked during Stage 2 for `reading-log.md`: the title and link of every source read, committed after each stage. Log each source with `python3 tools/readlog.py "Title" "https://address"`. It writes the line and also tells the dashboard, so it replaces `tools/progress.py read`. Tell every agent to use it.
