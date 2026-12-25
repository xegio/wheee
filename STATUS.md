# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Round two began on 2026-12-25 at 03:19 MST (10:19 UTC)** on Beast's new brief, `round-two/00-brief.md`. It adds to `model-prompt.md` and wins where the two differ. My plan is `round-two/01-plan.md`.
- **Aim of round two:** ten candidates, five "never done" and five "tried but failed", in `round-two/03-candidates_round-two.md`. Then stop and wait for Beast to choose. No concept, design, review packet, Opus review or code before that, and `build-requirements.md` stays closed.
- **Where round two is (08:15 MST, 15:15 UTC, 2026-12-25):** the nine strands brought 79 new needs (`round-two/02-long-list_round-two.md`). The screening is in `round-two/research/screening_round-two.md`. **Eight candidates have had a hard search and none passes cleanly.** First batch (`round-two/research/first-batch-outcome.md`): the coach that speaks first, the money owed and the night route ship from large companies; the check before the button and the honest mirror exist with almost no use. Second batch (`round-two/research/second-batch-outcome.md`, run `wf_788fc388-685` of `round-two/workflows/deepen-b.js`): "Can You Tell?" exists with almost no use; "Since when?" was not found anywhere but is weak on use and on building; "You used to" exists for friends and was not found for activities and places. Six inventors have reported (`round-two/research/inventors/`); a seventh ("live facts no page holds") stopped early and must be run again. **Resumed at 14:41 MST (21:41 UTC) at Beast's word** ("let's go hard and heavy"). The usage rule as Beast restated it: 90% is when to take a hard look, 95% is a hard stop or pause. **Third batch running since 14:54 MST** from `round-two/workflows/deepen-c.js`: a quick existence check on nine ideas (notes in `round-two/research/quick-checks/`), a hard search on each of six that pass (`round-two/research/candidates/`), and three hunters for honest "tried but failed" candidates (`round-two/research/hunters/`). Agents now run on the thread's own model. Next: (1) hard searches on "What Was That?", "Does this match what I already said?", "Straight Answer", "Nine Seconds of Dad", "What You Told Sam" with "It Was Fine", "Five Minutes Away", and the two weak survivors' sharper forms; (2) a deliberate hunt for honest "tried but failed" candidates, including whether reviews can be believed (N196) and the catch-up for a group conversation (N164); (3) the failed inventor again; (4) fresh agents on a different model who try to prove each "never done" survivor exists, with searches limited to GitHub, extension stores and app stores as well as the open web; (5) the report. Tell every agent not to call any hearthbot tool (one agent ended its run that way).
- **The run paused once for session usage**, from 03:30 to 06:02 MST on 2026-12-25, and resumed by itself. The current session window resets at 11:00 MST (18:00 UTC).
- **Round one ended at Stage 7.** Candidate 1 (working name Hindsight, packet 00) failed its review by a fresh agent on Opus 5.6 at the highest effort setting. The verdict was "do not build it" and I accepted it in `08-review-response_00.md`. Beast then dropped Hindsight.
- **Packets:** packet 00 is the only one. The next would be `YYYYMMDD_01_review_packet.md`, and none is to be written until Beast chooses a candidate.

## Done

- Hello-world step: `hello_world.txt` is on main, push access confirmed, tracker set up and answering.
- Stage 1: plan saved in `01-plan.md`.
- Stage 2: `02-human-research.md` holds 21 themes, 123 patterns with their sources, and a long list of 122 merged needs. Eleven strand notes are in `research/stage2/`.
- Stage 3: `03-candidates.md` ranks five candidates. All 122 needs are screened in `research/stage3/screening-of-all-needs.md`. Twelve search reports are in `research/stage3/`.
- Stage 4: `04-concept.md` chooses candidate 1 and sets out the concept: a list for today that remembers how long things really took and how they went last time.
- Stage 5: `05-product-design.md` sets out the flows, how information is organised, first run, what happens when things go wrong, look and feel, accessibility and privacy. The mockup is `mockup/index.html` (six screens, with the ticks on screen 2 working) and its picture `mockup/hindsight-screens.png`.
- Stage 6: `20261225_00_review_packet.md` is the review packet, with ten questions for the reviewer.
- Stage 7: `07-peer-review_00.md` is the review exactly as returned, and `08-review-response_00.md` answers every point.

## Next

Round two, in the order of `round-two/01-plan.md`:

1. Done: go back over all 122 needs of round one.
2. Done: nine strands of new research; 79 new needs.
3. Done for the first five candidates: screening (`round-two/research/screening_round-two.md`). The second batch is chosen when the inventors report.
4. Running: search each shortlisted candidate in depth, in several languages.
5. Have a fresh agent, on a different model from the searcher, try to prove that each "never done" candidate exists.
6. Read in full, myself, any study a final candidate rests on.
7. Write `round-two/03-candidates_round-two.md`, push it, post the one-page summary in the thread, and stop.

## Still uncertain

- **No candidate is a clean gap.** Every search found the need partly met, or met by things almost nobody uses. The parts still open are open because recording one's own doing is a chore at the wrong moment, and more than thirty products aimed at these needs have closed or gone unused. The first reviewer may well say "do not build", in which case the run moves to the next candidate.
- I did not re-open most sources myself. Each researcher opened its own and tagged every claim. I re-opened six key Stage 2 sources and the figures were there.
- The evidence that people relearn rarely done tasks, and that misjudging time harms them, is indirect.

## Needs from Beast

- Nothing now. When the round two report is in, Beast chooses a candidate.

## Notes for a resumed run

- `build-requirements.md` has not been opened and must stay closed until Stage 8.
- The dashboard address and key live only under `.git/progress/` in the working copy. They are not in any committed file. A new container needs them given again, or `python3 tools/progress.py check`.
- Work is committed and pushed to `main` after every stage.
- Beast asked during Stage 2 for `reading-log.md`: the title and link of every source read, committed after each stage. Log each source with `python3 tools/readlog.py "Title" "https://address"`. It writes the line and also tells the dashboard, so it replaces `tools/progress.py read`. Tell every agent to use it.
- Beast asked during Stage 2 for a usage rule: pause gracefully if session, weekly or Fable usage passes 95%, say so in the thread, and resume without being asked only when the pause was for session usage and it has reset. The run checks the figures before and after each batch of agents and about every 20 minutes.
- **Round two rules (Beast, 2026-12-25):** all round two notes, research and the report go in `round-two/`. `STATUS.md`, `DECISIONS.md` and `reading-log.md` stay in the root and cover both rounds. Commit and push notes as they arrive. Choose only from the research and use nothing known about Beast: do not open Beast's saved memory, past chats or other projects, and say in the report what could be seen. The usage rule still stands.
