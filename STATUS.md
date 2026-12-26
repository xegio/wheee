# Status

Kept current by Claude during the run. Read this first when resuming.

## Where the run is

- **Round two began on 2026-12-25 at 03:19 MST (10:19 UTC)** on Beast's new brief, `round-two/00-brief.md`. It adds to `model-prompt.md` and wins where the two differ. My plan is `round-two/01-plan.md`.
- **Aim of round two:** ten candidates, five "never done" and five "tried but failed", in `round-two/03-candidates_round-two.md`. Then stop and wait for Beast to choose. No concept, design, review packet, Opus review or code before that, and `build-requirements.md` stays closed.
- **Where round two is (21:55 MST on 25 December, 04:55 UTC on 26 December 2026): the report is written and pushed, and the run is stopped, waiting for Beast to choose.** The report is `round-two/03-candidates_round-two.md`, with a one-page summary on top, also posted in the thread. Its result: **fewer than five in each group.** Never done: two candidates, each only in a narrow form, "Since when?" (one feature of your face across your own old photographs) and "What You Told Sam" (your own past advice to a friend, from your real messages); a third, "Walk me back", is shown and not counted, because its second fresh test found it built at least seven times for lost things. Tried but failed: none passes, after seven hunters, four judges and a second reading of about 285 rejections (about 450 products and procedures in all); the eight nearest misses are in Part 2 of the report. My pick, if one must be picked: "Since when?" for the face only, with 3 out of 10 that people would use it. Five batches of deep research ran; each has its own account in `round-two/research/` (`first-batch-outcome.md` to `fifth-batch-outcome.md`), and every result is saved as returned in `deepen-a-results.json` to `deepen-e-results.json`. Since Beast's decision at 16:11 MST on 25 December the research agents ran on the other model and the thread stayed on its own.
- **Now (06:50 MST, 13:50 UTC, on 26 December): fresh researchers are testing the best ideas of wave two.** Wave two (invention, started 05:30 MST as agreed with Beast) is done: 39 researchers, 88 ideas, all in `round-two/research/invent-ideas.md` with the nine ideas still standing from earlier work. Three independent judges ranked them (`round-two/research/judge-results.json`, notes in `round-two/research/judge/`). All three put first a podcast whose words slowly melt into a murmur as you fall asleep (B72 with B79); then a film of one view you photographed again and again over the years (B45 with B57), scoring your shouted answers at any television quiz (B76), your own snaps that by accident look like a real painting (B86), the pictures you are not in (A3), adverts that fade to rain (B20), a voice that walks you along a route you know by heart to fall asleep (B24), and your parent at exactly the age you are today (B83). None of wave two's ideas had been tested by a fresh researcher, and each judge expects two or three of the leading "never done" ideas to fall. **Running since 06:49 MST: 25 tests** (`round-two/workflows/test-wave-two.js`, run `wf_658e9b60-63a`, notes to `round-two/research/test2/`): two prove-it tests each for B72, B45, B86, B24 and B51; a prove-it test and a history for B76, B20 and B83; a history for B40 and B70; one test each for B31, B35, B33, B26, B18 and B23; a quick check of B50, B22 and B74. **Next:** save the results (`round-two/research/test2-results.json`), write the outcome, deepen the survivors (need, studies read in full, why nobody did it), then the new ranking and report for Beast, and stop for their choice. Usage at 06:44 MST: session 25% (resets 10:30 MST), weekly 76%, Fable weekly 88% (tell Beast at 90%, hard pause at 95%).
- **Earlier (03:45 MST, 10:45 UTC, on 26 December): the exhaustive further search that Beast asked for is under way** (25 December, 22:20 to 22:26 MST: "be exhaustive", "go big or go home"). Done: an audit of the first search (`round-two/04-what-was-not-searched.md`); **wave one, a census** of 35,886 dead products and wishes in 32 registers, with 34 possible candidates (`round-two/research/wave-one-outcome.md`); and **25 tests of its leads** by fresh researchers, with two independent judges (`round-two/research/tests-outcome.md`, notes in `round-two/research/test/`). Standing after the tests: for "tried but failed", a radio station of real voices made for one listener (both judges' first), then four weak ones (bring home everything you left online, photograph the map on the sign, "you already have it", your own page); for "never done", a closing-day rescue for your things online, and a lead still under test (who is missing from your photos). Fallen: sleep replay, the listening guide, the sense of north, "what just did that?" and the rest. Running since 03:42 MST: three more tests (`round-two/workflows/test.js`, part `e`). **Wave two (invention, `round-two/workflows/invent.js`, 39 researchers in parts `hear`, `needs`, `joy`, `devices`) starts at the session reset at 05:30 MST (12:30 UTC)**, the time agreed with Beast; an earlier start was tried at 01:02 MST and was not allowed. Start `hear` and `needs` first and the other two when those finish, because page reading is limited to about 100 pages an hour for all researchers together. After that: tests of wave two's best ideas, then a new ranking by Beast's brief, with the glasses rule (an idea that needs camera glasses is ranked where it falls, and the list is extended until it holds five that work without them). Usage at 03:41 MST: session 67%, weekly 71%, weekly for the thread's model 86%. Tell Beast when a weekly figure nears 90%. Beast holds two resets and leans towards keeping them. Still in force: no concept, design, review packet, review or code until Beast chooses, and `build-requirements.md` stays closed.
- **Pauses for session usage:** 03:30 to 06:02 MST, 08:15 to 14:41 MST (the second became a hold at Beast's request, lifted at 14:38 MST) and 15:53 to 19:33 MST on 25 December. The current five-hour window resets at 00:30 MST on 26 December (07:30 UTC). Beast's rule as restated at 14:38 MST: take a hard look at 90%, hard pause at 95%. At 21:45 MST on 25 December the figures were 69% (session), 56% (weekly) and 79% (the thread's own weekly figure).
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
5. Done: the fifth batch (`round-two/research/fifth-batch-outcome.md`).
6. Done: I read in full, myself, six studies behind the three ideas in Part 1 of the report.
7. Done: `round-two/03-candidates_round-two.md` is written and pushed, and the one-page summary is posted in the thread.
8. Done: the report was delivered and Beast asked for an exhaustive further search (see "Now" above).
9. **In progress: the exhaustive pass.** Wave one (census) and the tests of its leads are done. Wave two (invention) starts at 05:30 MST on 26 December. Then tests of wave two's ideas, and a new report.

The line below is the old item 8, kept for the record: Stopped. Waiting for Beast to choose. Until then: no concept, no design, no review packet, no review, no code, and `build-requirements.md` stays closed.

## Still uncertain

- **Neither round two candidate is strong.** My confidence that people would use either is 3 out of 10, and 5 out of 10 that either is new.
- Each "never done" means "not found in the places listed". Again and again in round two a fresh search found what an earlier one had missed, usually a small project a few weeks or months old with no users.
- No app was run and no assistant was tried by hand. The verdicts on what exists are the researchers', from listings, descriptions and source code.
- Round one's doubts about Hindsight no longer matter, because Beast dropped it.

## Needs from Beast

- **A choice.** The round two report is in. Beast decides what happens next: one of the two candidates, the third idea, or something else. Nothing further is done until then. A decision card with four options is open in the thread since 21:57 MST on 25 December: "Since when? (face only)", "What You Told Sam", "Neither, stop here" and "Keep looking for more ideas".

## Notes for a resumed run

- `build-requirements.md` has not been opened and must stay closed until Stage 8.
- The dashboard address and key live only under `.git/progress/` in the working copy. They are not in any committed file. A new container needs them given again, or `python3 tools/progress.py check`.
- Work is committed and pushed to `main` after every stage.
- Beast asked during Stage 2 for `reading-log.md`: the title and link of every source read, committed after each stage. Log each source with `python3 tools/readlog.py "Title" "https://address"`. It writes the line and also tells the dashboard, so it replaces `tools/progress.py read`. Tell every agent to use it.
- Beast asked during Stage 2 for a usage rule: pause gracefully if session, weekly or Fable usage passes 95%, say so in the thread, and resume without being asked only when the pause was for session usage and it has reset. The run checks the figures before and after each batch of agents and about every 20 minutes.
- **Round two rules (Beast, 2026-12-25):** all round two notes, research and the report go in `round-two/`. `STATUS.md`, `DECISIONS.md` and `reading-log.md` stay in the root and cover both rounds. Commit and push notes as they arrive. Choose only from the research and use nothing known about Beast: do not open Beast's saved memory, past chats or other projects, and say in the report what could be seen. The usage rule still stands.
