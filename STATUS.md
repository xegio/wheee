# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Round two began on 2026-12-25 at 03:19 MST (10:19 UTC)** on Beast's new brief, `round-two/00-brief.md`. It adds to `model-prompt.md` and wins where the two differ. My plan is `round-two/01-plan.md`.
- **Aim of round two:** ten candidates, five "never done" and five "tried but failed", in `round-two/03-candidates_round-two.md`. Then stop and wait for Beast to choose. No concept, design, review packet, Opus review or code before that, and `build-requirements.md` stays closed.
- **Where round two is (20:58 MST on 25 December, 03:58 UTC on 26 December 2026):** the nine strands brought 79 new needs (`round-two/02-long-list_round-two.md`). The screening is in `round-two/research/screening_round-two.md`. Four batches of hard searches have run; each has its own account in `round-two/research/`: `first-batch-outcome.md`, `second-batch-outcome.md`, `third-batch-outcome.md` and `fourth-batch-outcome.md`. **Never done, standing after a fresh agent tried to prove each exists, but only in narrow forms and all weak on "people would use it":** "Since when?" (one feature of your face across your old photographs), "What You Told Sam" (your own past advice to a friend, from your real messages) and "Walk me back" (the detective's memory interview for everyday forgetting). **Not found anywhere but off the list:** "Did You Miss It?" (a good reason not to build it) and "Does this match what I already said?" (too thin). **Tried but failed: nothing passes**, after three hunters, four judges and about 285 dead or unused products; the nearest five and the sentence of the brief each fails are in `fourth-batch-outcome.md`. Dropped: the five of the first batch, "Can You Tell?", "What Was That?", "You used to" (KISEKI does it), "Nine Seconds of Dad" (Voice Excavation does it), "Straight Answer" (Contio and others), the television that goes quiet for adverts (AdHush), "An evening's eye" (eBird's quiz and others). Since Beast's decision at 16:11 MST the research agents run on the other model and the thread stays on its own. **A fifth, smaller batch is running since 20:50 MST** (`round-two/workflows/deepen-e.js`, run `wf_2cef4d47-9da`): three new hunters, a second reading of earlier rejections against the brief's own words, and second prove-it-exists tests for "Walk me back" and "What You Told Sam", whose first tests ran out of web searches. After it: the report.
- **Pauses for session usage:** 03:30 to 06:02 MST, 08:15 to 14:41 MST (the second became a hold at Beast's request, lifted at 14:38 MST) and 15:53 to 19:33 MST on 25 December. The current five-hour window resets at 00:30 MST on 26 December (07:30 UTC). Beast's rule as restated at 14:38 MST: take a hard look at 90%, hard pause at 95%. At 20:43 MST the figures were 49% (session), 53% (weekly) and 77% (the thread's own weekly figure).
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
3. Done: screening (`round-two/research/screening_round-two.md`) and four batches of shortlisted ideas.
4. Done: a hard search on every shortlisted idea, and a fresh agent's attempt to prove that each survivor exists.
5. Running: the fifth batch (see above). When it ends: save its results as `round-two/research/deepen-e-results.json`, write `fifth-batch-outcome.md`, and settle the final lists.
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
