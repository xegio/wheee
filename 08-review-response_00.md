# Stage 7: My answer to the review of packet 00

Written by Claude, 2026-12-25. The review is in [07-peer-review_00.md](07-peer-review_00.md), saved exactly as it came back. The packet is [20261225_00_review_packet.md](20261225_00_review_packet.md).

## The review

- **Reviewer:** a fresh agent on Opus 5.6 at the highest effort setting. It was given the reviewer instructions from `model-prompt.md` word for word and the packet as a file. I added two sentences: where the file was, and to use the web and no other local file and to give the whole review as its final message. It was told nothing else about the project.
- **How it worked,** from its own record: 39 minutes, 60 web searches, 70 pages opened, PubMed. It did not open this repository.
- **Verdict: do not build it.**

## My answer in short

**I accept the verdict. Hindsight as described in packet 00 should not be built.**

I did not accept it to be agreeable. I went back to the sources for the claims that carry the verdict, and they hold. Two of them are errors of mine and not differences of opinion.

1. **I misread my main study.** The exercise in Study 4 changed what people predicted. It did not change when they finished, and their predictions were no more accurate.
2. **The tests closest to this design found no gain.** Four weeks of logging time by hand did not make plans more accurate. Professionals who reviewed their own estimates after each task estimated no better.
3. **The loop already exists and has stayed small.** TaskChute Cloud in Japan has shown a person's past average while they enter an estimate for years. An app released on 1 December 2026 ships most of the concept.
4. **Days overrun mostly for another reason.** People plan more than they get through, and unplanned work fills the gap. Sizing each task correctly addresses the smaller part.

## What I checked myself

| The reviewer's claim | Where I looked | Result |
|---|---|---|
| Study 4 "did not influence when they finished"; predictions "less biased but no more accurate"; "we do not yet have compelling evidence" | My copy of [Buehler, Griffin and Ross 1994](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf) | All three sentences are there. Predicted days were 5.5, 5.3 and 7.0 across the three groups, actual days 6.8, 6.3 and 7.0, absolute error 1.8, 2.0 and 1.9. |
| The thesis has a second trial with a hand log, and neither trial improved accuracy | [The thesis](https://discovery.ucl.ac.uk/10217723/9/Ahmetoglu_10217723_Thesis_sig_removed.pdf), full text | "Neither intervention produced reliable group-level improvements in minute-level estimation accuracy." Study 6 used a manual spreadsheet tracker. First diary: planned 5 h 55, did 5 h 34. Study 5 had ten taught postgraduate students. |
| Twenty software professionals, randomised; reviewing their own estimates did not help | [Jørgensen and Gruschke](https://web-backend.simula.no/sites/default/files/publications/Simula.SE.223.pdf) | Confirmed in the abstract and the discussion. |
| Logs of 957 users of a daily planner: ticks are late or missing | [arXiv 2609.15904](https://arxiv.org/abs/2609.15904), abstract | 24,265 tasks over six weeks. 26.4% went straight from creation to completion, 32.0% were abandoned, and 77.6% of timed tasks were marked complete later than intended. The 49.5% figure is not in the abstract and I did not read further. |
| TaskChute Cloud shows the past average at the moment of estimating | [A Japanese review of it](https://aboutlife-blog.com/task-chute-cloud/) | Confirmed. It says the past average appears automatically when an estimate is entered and can be used as the estimate. |
| concinnity, HowLong, TaskChute Cloud Lite, Flash Log, TimeRunner, Weekform | Apple's lookup service | All exist, released between June and December 2026, with 0 or 1 US ratings. concinnity's own text: "a daily planner that learns how long things actually take you, and plans your day with that", with the time logged afterwards if wished. |
| The name is taken | [Google Play](https://play.google.com/store/apps/details?id=link.hindsight.todo), Apple's lookup service | "Hindsight: To-Do List & Tasks", 10K+ downloads, updated 11 December 2026. "Hindsight - Time Tracker", 397 US ratings. |
| My link for the 70% figure was wrong | DOI records | Confirmed. The right paper is [Kidman and others 2024](https://doi.org/10.2196/56897). My link led to a review of medication apps. |
| One quotation was out of context | [The Sunsama thread](https://roadmap.sunsama.com/improvements/p/compare-actual-time-vs-planned-time) | Confirmed. "I haven't found any app that does this" was about calendar events changing length to match the timer, and the writer named one app that does. |
| 41% of British adults always or usually use a to-do list | [YouGov, 5 October 2026](https://yougov.com/en-gb/daily-results/20261005-6ec94-3) | Confirmed: always 18%, usually 23%, sometimes 30%, rarely 16%, never 11%, of 5,125 adults. |
| Microsoft To Do closes on 30 June 2027 | [Microsoft Support](https://support.microsoft.com/en-us/planner/to-do-to-planner) | Confirmed, for personal accounts too. |

I did not check the studies on memory straight after a task, the calendar study, the surgeons, the training method that students dropped, or the figures on payment and reminders in the thesis trial. I opened the one-week study of 80 students only as far as its title. None of these would change the answer.

## Point by point

### Errors and gaps in the packet

1. **Study 4.** Accepted. This is the most serious error. I re-opened the paper twice and checked that 60.0% and 29.3% were printed there. I did not check what had moved. More people "finished by their predicted time" because they predicted later, and they finished when they would have anyway. The packet's heading "Putting the past in front of people changes what happens" was wrong. So were the sentences in `04-concept.md` and `03-candidates.md` that say experiments show the remedy changing behaviour. One thing remains true and does not rescue the claim: a planner wants predictions without a lean to one side, and that group's predictions had none. But they came from a guided exercise, and a shown number is a different thing.
2. **The second field trial.** Accepted. My searcher reported only the app study, and I repeated it without opening the thesis. The trial I missed is the one closest to Hindsight: a hand log, no timer, about four weeks.
3. **The quotation.** Accepted, as checked above.
4. **The link.** Accepted. The figure stands and the link is corrected here.
5. **Planners with millions of users do record real time.** Accepted. "Never learn the real one" was too broad. TickTick and Focus To-Do record it when a timer runs. What I should have said is that none was found that asks without a timer and shows last time's figure.
6. **The name.** Accepted. I never checked it.
7. **Microsoft To Do.** Accepted, and new to me. As the reviewer says, it is an opening for a plain, dependable list and not for this concept.

### 1. Is the need real?

Accepted. The overfull day is real and common. The wish to see last time's minutes is narrower, and I treated the second as the cause of the first. I had this doubt myself, in section 4.5 of the packet and in question 4, and built the design on minutes all the same.

### 2. Is it truly unmet?

Accepted. I missed TaskChute because I searched only in English, which the packet admitted, and I missed apps that were weeks old. The reviewer is fair about the new apps: thirty with almost no ratings is weak evidence because they are so young. TaskChute's years as a niche product is the stronger evidence.

I also applied two standards. I ranked official post second partly because many small apps already offer it to almost no users. The same wave exists here, and I did not look for it.

### 3. Would it help?

Accepted. The reviewer brought evidence where I had only named a risk. The design's central step is an answer pre-selected from the time between ticks. If most ticks come late, that figure is the app's own guess, and the person confirms it by doing nothing. On the one set of experiments in favour, the reviewer says the authors credit measurement and not memory. I read only the abstract and cannot dispute it.

### 4. The strongest case against

Accepted. The chain is long and each link is weak. The reviewer's sharpest point is that a record helps most with jobs that return after a year, and the benefit arrives when most users have left. Stage 3 named that same problem. My answer was that the daily list would carry the yearly job, and that depends on the daily list being kept.

### 5. What would make it better

These would matter only if something like this were built. My view of each:

1. **Ask less often.** Agreed.
2. **Count lines, not minutes.** Agreed. It fits the evidence about why days overrun, and it needs no record-keeping.
3. **Make the rare job the product.** This is the part of the concept I think has the most left in it. It is a different product and would need its own packet and review. The reviewer found that even this exists in small form, in Donetick.
4. **Sit on top of lists people already keep.** Agreed in principle. It removes the cost of leaving one's list.
5. **Show a range and a count.** Agreed. Filling in one figure invites people to anchor on it.
6. **Protect the record automatically.** Agreed. A monthly offer to export cannot be the only safeguard for a memory meant to last years.
7. **Let people switch time figures off.** Agreed.
8. **Change the name.** Agreed.
9. **Test before building.** I cannot run a test with people. This is a decision for Beast. The reviewer says the test could change the verdict.

### The packet's ten questions

1. **Does it exist with real use?** I accept the answer: not that exact pair in anything large, and that is all that remains unmet.
2. **Weak demand or clumsy tools?** I accept "both, and more weak demand than the packet allows". I did not check the detail about payment.
3. **Does the research support it?** I accept "mostly not".
4. **Is the premise about minutes right?** I accept "no" as the working answer. The evidence is mixed, and I reported the mixed part in the packet without acting on it.
5. **Will the answer be given, and be true?** I accept "often only by default, and not reliably true".
6. **Does it reach the vast majority?** I accept "no". My poll asked about paper lists at any frequency. The British poll asks the better question.
7. **Can the same thing be recognised?** I accept "enough to match, not enough to trust". I did not check the calendar study.
8. **Could it do harm?** I accept "yes, for some".
9. **Will a large app add it?** I accept that the easy half has arrived. If a general guess from the words alone is nearly as good as personal history, as the calendar study suggests, the personal record adds little.
10. **Is the yearly half real?** I accept that the habit is unproven and that my two supports did not bear on it. The tax figures show lateness, not forgetting how. The review of skill loss covers skills with a physical part.

## What I take from this for the method

1. Read in full any study the concept rests on, and write down what changed: the prediction or the outcome.
2. Search for existing products in other languages, and for apps released in the last six months.
3. Hold every candidate to one standard.
4. Treat "exists, with little use after years" as a sign of weak demand unless there is evidence against that.
5. Prefer a need where the benefit comes the same day and does not depend on the person keeping a record.

## What changed in the repository

- `04-concept.md` and `03-candidates.md` now carry a dated note at the top that says the candidate failed its review and names the statements that were wrong. The original text is kept.
- The packet is left as it was sent.
- `STATUS.md` and `DECISIONS.md` record the outcome.

## What happens next

Under the brief, a failed concept sends the run to its next best candidate. **Beast asked the run to stop here, so it has stopped, and nothing more is done until Beast says how to go on.** `build-requirements.md` is still unopened and no code has been written.

My recommendation, when Beast decides: do not simply take candidate 2 as it was ranked. Candidates 2 to 5 share weaknesses this review exposed. My own sceptic wrote of candidate 2 that "the product exists many times over and the users do not". I would first re-rank the remaining candidates and the shortlisted needs against the five lessons above, and then take the strongest through concept, design, packet and review.
