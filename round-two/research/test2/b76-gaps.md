# Called It: closing the gaps

Notes by the researcher, 26 December 2026. Tags: verified (source opened and says so), reported (secondary source, or search result only), inference.

## Working log
- The shared page tool refused the first four pages (buzzerblog, delistedgames, DWDL 73231, Tagesspiegel): allowance spent. Work continued from search results; opened pages are named below as they come.
- GitHub's interface is closed to outside repositories in this session; access was not widened. The four GitHub projects stay unopened unless the page tool allows.
- Search titles (reported): presseportal.de 4335990 is ARD's own press release of July 2019; peak-performance-apps.de lists "Gefragt-Gejagt (2019)" as its work; Roku/Volley Jeopardy! 2023 "Letting You Shout Answers at the TV" (Variety) is a quiz of its own; Home Assistant users built "a speaker verification proxy that filters out TV noise from voice commands" (community post 986233; GitHub wyoming-voice-match).
- **SETTLED: the 2018 "Amazon app" IS Jeopardy! PlayShow (beta, March 2018)**, not a second product. Phone as buzzer and microphone, spoken answers and scores shown on screen, two free episodes, 5 for $4.99, 20 for $14.99. "Real time" means alongside the recorded contestants; the post claims no link to the evening's broadcast. The app boasted "over 15,000 episodes", more than were ever made (verified, buzzerblog 17 April 2018, opened through the page reader, which paraphrased part). https://www.buzzerblog.com/2018/04/17/new-amazon-app-play-along-with-jeopardy-in-real-time/
- **PlayShow's end**: only the Nintendo shop carried the notice "Game services will end by September 29, 2023!"; PlayStation and Xbox versions were already withdrawn, no date given; the Nintendo entry was gone by 31 August 2023. The author found no explanation from Sony Pictures Television (verified). So the cause of the closure is NOT KNOWN. https://delistedgames.com/jeopardy-playshow-game-services-to-end-september-29th/
- **ARD, press release of 30 July 2019**: voice extended to the end of the season, 26 September 2019; over 500,000 uses; spoken answers in TWO rounds only, the quick-guess round and the final; "first TV quiz app that can be operated by voice"; the longer pilot was to be used to optimise it; other quiz modules "conceivable". Nothing on accuracy (verified). https://www.presseportal.de/pm/6694/4335990
- Tagesspiegel, 30 July 2019: same facts; it worked "auf Anhieb" (first time); no accuracy figure, nothing about the set's sound (verified).
- **Developer report, voice picked out from under a television** (Home Assistant forum, 986233): a voice print scores 0.3 to 0.5 for the enrolled person and -0.04 to 0.07 for people on the television, "no overlap at all". It sorts stretches of sound by loudness and then by voice; the page does not say what happens when both speak AT THE SAME MOMENT, nor about one-word answers, and gives no error rates. With the set on, the device waited 8 to 15 seconds because it never heard silence (verified; the author's own claims about his own tool).
- **STUDY: review of the CHiME-7 and CHiME-8 far-microphone contests** (arXiv 2507.18161; first 100,000 of 120,000 characters read through the page reader, so not fully read). Best systems still above 30% word errors on real dinner parties at home (43.5% of the practice set overlapped, 26.7% of the test set); about 11% in office meetings. These are heavy systems with many microphones. "Remains difficult, even when using computationally intensive system ensembles." No figure for television, one microphone or one-word answers (verified).
- **ARD, first announcement (July 2019)**: spoken answers from the XXL edition of Saturday 20 July 2019, "zunaechst testweise" for one week, quick-guess round and final only; reason given: more pace in playing along (verified). https://www.presseportal.de/pm/6694/4327154
- **CORRECTION to earlier notes: the voice answers did not end with the 2019 pilot.** The app's builder wrote on 22 April 2020 that the special of 18 April 2020 again let players speak their answers in the quick-guess round and the final; the app was used "more than 50,000 times" (verified, builder's own page). https://peak-performance-apps.de/portfolio-item/gefragt-gejagt-der-quizmarathon-2020/ So the true span is July 2019 to at least April 2020. End date and reason: still NOT KNOWN.
- **Newest noisy-speech figures** (Fora Soft, secondary, opened, stored copy of 26 December 2026): word errors clean, then with noise and echo: ElevenLabs Scribe v2 4.70% / 9.20%; Whisper Large v3 5.77% / 13.73% (public leaderboard, November 2026). Krisp, a seller testing its own product, 15 December 2026: 265 noisy recordings, average 23.12% raw, 5.82% after its voice isolation; on meeting sets 98.86% raw, 20.00% after. These are reported here; the original is to be opened.
- **STUDY, nearest published measurement of the exact fault: another voice over yours, on a phone-sized system that knows your voice** (Google, VoiceFilter-Lite, Interspeech 2020, arXiv 2009.04323; tables read through the page reader). About 20,000 realistic spoken queries from 230 people, other people's speech mixed in 1 to 10 decibels QUIETER than the speaker. Word errors: 15.2% clean; 56.5% with a second voice; 28.8% after the filter. With room echo: 53.8%, down to 37.2%. So the filter halves the damage and still leaves more than one word in four wrong, one in three with echo (verified). Limits: 2020; mixed by computer, not a real room; no result by loudness; no one-word answers reported separately; the speaker is always louder than the intruder, which a shout may or may not be over a television.
- **Krisp's own page, opened** (December 2026; a seller testing its own product). 265 real recordings, nothing mixed in: average 23.12% word errors raw, 5.82% after Krisp; rivals 10.00% to 31.74%. On meetings and dinner parties (149 clips), where others talk around one person who WEARS A CLOSE MICROPHONE: 98.86% raw, 20.00% after Krisp, 43.78% to 122.43% after the others. Not stated: distance, any television in the test, how the main speaker is chosen. It runs in Krisp's cloud or on a server, so it is not a phone maker's tool (verified). https://krisp.ai/blog/introducing-voice-isolation-api/
- **PlayShow on Xbox, user reviews**: 1.8 of 10 from 5 ratings, November 2020 to December 2021. Four of the five complain of the hearing ("often rejects correct answers", microphone never picked up speech); lost connections and price ($10 a pack) also named (verified, Metacritic). A second, independent set of users with the same complaint as the phone store's. https://www.metacritic.com/game/jeopardy-playshow/user-reviews/

## Answers

### 1. The dates, and the reason for each ending
| Who | Dates | What happened | Reason for the end |
|---|---|---|---|
| Sony, Jeopardy! PlayShow | Beta March 2018 (verified); on Xbox by November 2020 (verified by review dates); services to end by 29 September 2023 (verified) | Recorded episodes, phone in hand, buzzer, spoken answers. 1.5 of 5 on the phone (79 reviews, reported in earlier notes), 1.8 of 10 on Xbox (5 ratings) | **NOT KNOWN.** No statement by Sony found. What users disliked IS known: mishearing first, then lost connections and price. That this ended it is inference |
| ARD Quiz App, Germany, voice | 20 July 2019, one-week test; extended to 26 September 2019; used again 18 April 2020 (all verified) | Over 500,000 uses in about ten days; worked first time by the broadcaster's account; two rounds only | **NOT KNOWN.** Voice is missing from today's store text (earlier notes). It is not shown to have failed |
| BBC, Antiques Roadshow play-along | 2012 to 2013 on | 1.5 million users (reported) | **NOT KNOWN**; nothing new found |
| Channel 4, Million Pound Drop | 2012 on | 3 million downloads by 2014 (reported) | **NOT KNOWN**; not re-examined |
| Channel 4, 4Now | 2013 to about 2015 | Shelved | Known: too little use (earlier notes). A chat and polls hub, not this idea |

The 2018 "Amazon app in real time" was PlayShow itself. There is no second product.

### 2. Can a phone on the sofa hear a short answer over the programme?
**No published measurement of this was found, for any maker's tool, before or after 2025.** Nearest, in order of closeness:
| Measurement | Before | After |
|---|---|---|
| Google 2020, phone-sized, knows your voice, second voice 1 to 10 decibels quieter, with echo | 53.8% of words wrong | 37.2% |
| Same, no echo | 56.5% | 28.8% |
| Krisp, December 2026, dinner parties and meetings, microphone ON the person, cloud or server | 98.86% | 20.00% |
| Best systems of the CHiME-7 and 8 contests, dinner at home, many far microphones | | above 30% |
| Whisper Large v3, noise and echo but no stated second voice (reported) | 5.77% clean | 13.73% noisy |

Reading (inference): since 2020 ordinary noise has been largely tamed; a second VOICE has not. Apple's 2025 tool is said by Apple to suit distant talk; it offers no choice of speaker (earlier notes). Whether this year's system changed that was not established: the page "What's new in Speech in iOS 27?" was refused.

In the idea's favour (inference): (a) these figures count every word of free talk; the app only has to decide whether one expected answer was said, and it learns that answer seconds later. That is an easier question, but no measurement of it was found. (b) A hobbyist's voice print separated his own voice from the television with no overlap in scores, for talk in turn, not at once. (c) Many shouts come before the contestant's. Against: the winner's-moment shouts fall together with the contestant or the host still reading.

### 3. Does the difference touch the cause?
- PlayShow: the users' chief complaint was mishearing with a phone in the hand. Better speech tools do touch THAT. But the idea then removes the hand, the buzzer and the pause, and brings in the one condition (a second voice) that is still measured as bad. The gain is spent before it arrives (inference).
- ARD: voice worked and was used. What ended it is not known, so nothing can be said to be different about it.
- BBC and Channel 4: no hearing was involved and the reasons are not known. Better hearing does not touch them.
- By the commissioner's own rule, a guessed cause counts as not known. No maker's stated cause is available for any of the voice products.

## Verdict: falls, confidence 6 of 10
It falls from "tried but failed" as worded (any programme, phone lying on the sofa, no button). Not because somebody does it: no product that does was found, here or before. It falls because no failure has a known cause that the new tools are shown to remove, and because the condition they are weakest at is the very one the idea adds. ARD's version is weak evidence of failure and some evidence of liking.

**What would bring it back**: a trial of one evening. Twenty shouted answers in each of three episodes, phone on the sofa, normal loudness, one person then two. Nine in ten marked rightly (the researcher's own bar) and it returns, with PlayShow's mishearing as the fault cured. A narrower form is more defensible today: programmes that leave a silence for the guess (valuations, house prices), where the answer is a number.

**Need**: 500,000 uses in about ten days in Germany is what people did (verified, broadcaster's own count; uses, not people). It was free, on air, and in an app people already had. The one voice version for sale was disliked.

**Best argument against this verdict**: spotting one known answer is far easier than writing down a dinner party, a shout is loud and close, and nobody has published the easy test. An untested thing is not a disproved thing.

## Limits
25 web searches. Twelve pages opened, about fifteen requests refused because the shared allowance was spent. The page tool answers questions on a page and often paraphrases. No study was read word for word: the Google paper by its tables and text through that tool, the contest review five sixths. Not opened: DWDL 73231 and DWDL 106443 (the change from ARD Quiz App to ARD Interaktiv), digitalfernsehen.de, jeopardy.com/play/playshow, the AV Club and Video Chums reviews, askwwdc.com on iOS 27, Apple's speech benchmark at get-inscribe.com, j-play-live, JeopardyInteractive, trivia-dev, Digital TV Europe on the BBC game. No new store or patent search was made; the earlier notes cover the stores.
