# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Round two began on 2026-12-25 at 03:19 MST (10:19 UTC)** on Beast's new brief, `round-two/00-brief.md`. It adds to `model-prompt.md` and wins where the two differ. My plan is `round-two/01-plan.md`.
- **Aim of round two:** ten candidates, five "never done" and five "tried but failed", in `round-two/03-candidates_round-two.md`. Then stop and wait for Beast to choose. No concept, design, review packet, Opus review or code before that, and `build-requirements.md` stays closed.
- **Where round two is (15:55 MST, 22:55 UTC, 2026-12-25):** the nine strands brought 79 new needs (`round-two/02-long-list_round-two.md`). The screening is in `round-two/research/screening_round-two.md`. Three batches of hard searches have run; each has its own account: `round-two/research/first-batch-outcome.md`, `second-batch-outcome.md` and `third-batch-outcome.md`. **Never done, hard-searched and not found (all weak on "people would use it"):** "Since when?" (face only), "You used to" (activities and places only) and "Does this match what I already said?" (narrowly; a reserve). **Passed a quick check, hard search still owed:** "Did You Miss It?", "What You Told Sam" (with "It Was Fine"), "Nine Seconds of Dad" (quick check unfinished) and "Straight Answer". **Tried but failed: no candidate passes yet.** Two hunters went through 134 dead or unused products and handed back none; the six near misses are listed in `third-batch-outcome.md`. A third hunter (famous graves) and one inventor (live facts no page holds) produced nothing. Dropped so far: the five of the first batch, "Can You Tell?", the friends half of "You used to" and "What Was That?". The third batch (run `wf_38cac3a2-96a` of `round-two/workflows/deepen-c.js`) ran on the thread's own model; ten of its 18 agents were stopped by me to stay inside the usage rule, and their results are in `round-two/research/deepen-c-results.json`. **A decision card in the thread asks Beast how the remaining agents should run** (on the other model, on this one after a reset of its weekly figure, trimmed, or stop and report). Until Beast answers, agents stay on the thread's model and the plan is trimmed so that this model's weekly figure stays under 90%.
- **Pauses for session usage:** 03:30 to 06:02 MST and 08:15 to 14:41 MST (the second one became a hold at Beast's request, lifted at 14:38 MST). **Paused again at 15:55 MST** with the session figure near 86%; the window resets at 19:30 MST (02:30 UTC on 26 December), and the run resumes by itself then. Beast's rule as restated at 14:38 MST: take a hard look at 90%, hard pause at 95%.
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
3. Done: screening (`round-two/research/screening_round-two.md`) and three batches of shortlisted ideas.
4. Part done: search each shortlisted candidate in depth, in several languages. Owed: hard searches on "Did You Miss It?", "What You Told Sam", "Nine Seconds of Dad" and "Straight Answer", as far as the usage rule allows.
5. Have a fresh agent try to prove that each "never done" survivor exists, with searches limited to GitHub, browser-extension stores and app stores. Have one agent check the facts of the "tried but failed" near misses against the brief's own words.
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
