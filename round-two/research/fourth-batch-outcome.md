# Round two: outcome of the fourth batch

Written 26 December 2026, 03:55 UTC (20:55 MST on 25 December). The verdicts are the researchers'. The decisions are mine.

## What ran

Nineteen research agents, on the other model, as Beast chose at 16:11 MST. Script `round-two/workflows/deepen-d.js`, run `wf_9846675a-beb`, 02:40 to 03:51 UTC. Every result is saved as returned in `round-two/research/deepen-d-results.json`. The agents' own notes are in `round-two/research/candidates/`, `prove/`, `near-misses/` and `hunters/`.

- Four hard searches, each followed by a fresh agent that tried to prove the thing exists.
- A fresh prove-it-exists test for the three ideas that were standing from earlier batches.
- Four "tried but failed" near misses, judged against the brief's own words and not against my stricter test.
- Two new hunters, with a fresh check on what they handed back.

## Never done: what happened to each idea

| Idea | Hard search | Fresh agent's test | Decision |
|---|---|---|---|
| Since when? (one feature of your face across your old photographs) | second batch: not found, new 7, use 3, build 4 | **Stands only in a narrower form**, new 5, 54 sources. Apple's Photos app already shows only your face from every photograph of you and can sort by date. An open-source tool with 846 stars lines faces up by the eyes and drops poor ones. A lapsed IBM patent describes most of the flow. Not found: one feature you point at, shown alone, dated, with an honest "in view but not seen". | Stays, narrowed |
| What You Told Sam (your own past advice to a friend, from your real messages) | not found, narrowly: new 6, use 3, build 5, 87 sources, 12 languages | **Stands only in a narrower form**, new 5, 25 sources, only 17 web searches. Diary versions exist and are unused: Echo (August 2026) and Offscript (September 2026) show your own old words, word for word, when a trouble returns. Dear Alex and Take Your Own Advice do it with an invented friend. Only the source of the words is new. | Stays, narrowed. A second test is running |
| Did You Miss It? (the phone secretly holds back some notifications and shows you what you never went looking for) | not found: new 6, use 2, build 4, 50 sources | **Stands only in a narrower form**, new 7. Three of its four parts exist: Instagram ran the hidden test for its own benefit, Android stops notifications from apps you never open, several apps count what they held. | Not found anywhere, but off the list: the first researcher gives a good reason not to build it (you cannot go looking for what you do not know exists) and would not take it further |
| Does this match what I already said? (a booking page that no longer matches what you typed) | third batch: not found, narrowly, new 5 | **Stands only in a narrower form**, new 4, 42 sources. A 2009 Cisco patent application describes the calendar half almost word for word. Second Glance (7 users) already waits on the final page of 25 travel sites. A Spanish agency uses a tool that stops a ticket with the wrong date. | Off the list: the checker advises dropping it, and I agree |
| Nine Seconds of Dad (how many seconds of a person's voice you hold) | not found, narrowly: new 5, use 4, build 6, 95 sources | **Falls.** Voice Excavation (Korea, open source, 16 November 2026, 1 star) finds one person's voice across family recordings, prints "Found 53.7 seconds in all, in 7 years" and plays them by year. Who's in Photos? (Japan, 8 December 2026) and Last Photo Together (July 2026) do the photo half. | Dropped |
| You used to (what dropped out of your life, from your photographs) | second batch: activities and places not found | **Falls.** KISEKI (open source, August 2026) lists "places you used to revisit and have not lately" and interests that went dormant. Magnets (China, 16 December 2026) has a page of places not visited for a long time. | Dropped |
| Straight Answer (which of your questions was not answered) | **exists with little use**, new 2: Contio (July 2026), Stand (Japan, November 2026), Cluinn, Microsoft Teams Facilitator | not needed | Dropped |

## Tried but failed: nothing passes

| Idea | Verdict | The sentence of the brief it fails |
|---|---|---|
| Reviews you can believe (Fakespot, ReviewMeta) | does not pass | "If nothing is different, it does not make the list." Only the server bill has eased. Amazon shows outsiders about 8 reviews, and nobody can prove the grades. |
| What did they just say? (the last 15 seconds as text) | does not pass | "The vast majority of people." People can ask again. Apple announced its own version in September 2026 and held it back in December. Free copies have no ratings. |
| Is my price different? (the $heriff, 2013 to 2017) | does not pass | "If nothing is different": the check still finds nothing on open pages (94% of prices identical in the European Commission's study). The large gaps are inside signed-in apps, where one person alone cannot see them. |
| Ask once for a lost thing | does not pass | "It should also be exciting", and weak on "the vast majority": a rare bad day. The new part (a machine that rings businesses) is free in Google's assistant in the US since November 2026. |
| The television goes quiet for adverts (from the hunter "loved and killed", about 100 products) | handed back as "not a clean pass", then **fell** | AdHush (Android, August 2026, 5 stars) is the product almost to the detail, with about 25 other 2026 projects, all unused. The loved versions (ReplayTV, AutoHop, TiVo) skipped adverts in recordings, which is a different thing. Nobody has measured whether a phone can tell an advert break fast enough. |

The second hunter ("works in one place only", 51 products and practices) handed back two ideas of another kind, "never done for ordinary people":

- **Walk me back** (the detective's memory interview as a voice for everyday forgetting). The fresh check: **stands only in a narrower form**, new 4, after only 11 web searches. The method has reached ordinary people before: Spot (a chatbot for incidents at work, since 2018), iWitnessed (a phone app for crimes and accidents, 2018, abandoned). For everyday forgetting there is "What Was It Again?" (September 2026, 0 ratings) and a research model. Nobody has tested the method on lost things. A second test is running.
- **An evening's eye** (learn to tell things apart from fast real pictures). **Falls**: eBird's quiz (40,000 people since 2018), Second Nature (November 2026), a program called Visual Learning from about 2013, and an expired patent.

## What I make of it

1. The pattern of the first three batches held again, and more sharply. Three of the ideas that a hard search of 50 to 95 sources could not find were found by the fresh agent within an hour, each time as a small project from the last five months with no users: Voice Excavation (six weeks old), KISEKI (four months), AdHush (four months).
2. What is left as "never done" is narrow in every case: one piece that the small projects have not yet joined on. The fresh agents' confidence that these pieces are new is 4 to 5 out of 10.
3. "Tried but failed" stays empty after three hunters, four judges and about 285 dead or unused products. The reasons repeat: the thing that failed still fails for the same cause, or a large company now ships the part that changed.
4. A limit of this batch: the agents shared about 1,000 web searches and used them up. The fresh tests of "What You Told Sam" (17 searches), "Walk me back" (11), "Nine Seconds of Dad" (10) and "An evening's eye" (none) were cut short. For the two that fell this does not matter, since more searching can only add matches. For the two that stand it does, so each gets a second test in the next batch.

## Cost

About 49 points of the five-hour session figure (0% at 02:32 UTC, 49% at 03:43 UTC), of which roughly 40 were the agents and the rest my own turns. The weekly figure went from 45% to 53%. The thread's own weekly figure went from 74% to 77%, all of it my reading and writing.

## Next

A fifth, smaller batch started at 03:50 UTC (`round-two/workflows/deepen-e.js`, run `wf_2cef4d47-9da`): three new hunters (died outside the English-speaking world; wanted by many and let down; shown to work in research and never offered to ordinary people), a second reading of everything the earlier hunters rejected, against the brief's own words, and second tests of "Walk me back" and "What You Told Sam". Then the report.
