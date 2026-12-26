# Second test: W1 "What your ears missed" (with W2, the television version)

Written by the researcher, 26 December 2026. Tags: [verified] opened and it says so; [reported] a secondary source says so; [inference] own reasoning.

## Found that the first test did not list
- Aster, GitHub AuvroIslam/Aster, https://github.com/AuvroIslam/Aster . Search result: 14 stars, created 2026-08-14, last push 2026-12-09, description "Aster describes what a lecture video shows but never says, so blind and low-vision students can follow it". README: "Can the learner follow this without seeing it?" Only when the answer is no does it speak, into a natural pause; "Most of the time it says nothing at all"; "silence is better than a wrong description"; on one lesson 25 moments examined, 12 described. Live web address offered. [verified, README read; not run]. Same ability as W1, for blind students, lectures.
- accessible-plex, GitHub krishnajariwala/accessible-plex, 0 stars, created 2026-12-25: continuous machine-made description for a person's own films on Windows, model on the machine. For blind users, with "sighted living-room guests" named only as people who share the screen. [verified, README]
- Double Tap, 11 September 2026: RNIB asked broadcasters whether sighted audiences want description too; no product for them named. [verified]
- tv2m4b, GitHub cgdd-code/tv2m4b-pub, https://github.com/cgdd-code/tv2m4b-pub , created 2026-11-28, 0 stars, Mac: "Fernsehen zum Zuhören" (television for listening). Turns programmes of the German-language public broadcasters into audiobooks "für unterwegs", best from versions with audio description. No blindness mentioned in the part of the README read. It uses existing, human-made descriptions, so it is the audience of W2 without the machine describer. [verified, README]
- unsaid, GitHub CodeCaroS/unsaid, https://github.com/CodeCaroS/unsaid , created 2026-12-19, 0 stars: "Read what a video shows but never says"; compares speech with text on screen and highlights what is only on screen, with its second. For sighted people. Output is text to read, not a voice during playback; handles on-screen text, not objects. [verified, README]
- analyzing-video-content, GitHub Aleph-J, created 2026-08-17, 0 stars: an assistant skill to "Extract what videos SHOW but never SAY". Written result. [verified, README]
- Ultra Audio Description, extension on Microsoft Edge Add-ons, article of 7 December 2026, https://dev.to/demirajvazi10max/my-audio-description-extension-is-now-on-microsoft-edge-add-ons-12ch : speaks what happens on screen at its moment on YouTube and other sites, avoids dialogue, needs the user's own model key, cannot see copy-protected streams. Repository 0 stars. For blind users in tone; describes everything, not only the unsaid. [verified, maker's article; store user count not opened]
- 장면 톡! (Scene Talk), Korean App Store id 6832026277, released 25 November 2026, free, 2 ratings in Korea on 26 December 2026: the user uploads a video (up to 30 minutes, 2 GB), the app writes and speaks a description that avoids the dialogue; not live, Korean only, 10 a day. Made by a student team at Ajou University, for blind users. [verified, Apple lookup]
- Google Guided Vision, inside its live voice assistant (Android, about 1 October 2026; reported later on iPhone): real-time spoken description of what the phone camera sees. This is the closest large product to W2's camera form. Whether it follows a television picture and keeps out of the dialogue: not found. [reported; see the later section]
- "Mind The Gap", https://arxiv.org/abs/2610.39955 , 29 October 2026, from Google researchers: 433 videos, about 36 hours, 8,000+ descriptions. Abstract: models describe events accurately and overlap speech much less, "gaps persist in narrative pacing and flow"; users "narrowly prefer" human descriptions; validated with sighted raters and 7 blind or low-vision participants. [verified, abstract through the arXiv interface]

## Study read in full: Li et al., VideoA11y, CHI 2025, https://doi.org/10.1145/3706598.3714096 (found through PubMed, PMC12398407)
- The YouDescribe sentence stands in the introduction and cites two earlier works; the paper has no finding on why volunteers stop. [verified]
- 347 sighted raters, 40 blind or low-vision users, 7 professional describers. Blind users chose the machine text in 90% of 200 comparisons, but against novice captions from old datasets, not against professionals; ten videos; accuracy 8.09 against 5.59 out of 10. Professionals preferred it for 33 of 47 videos; no significant difference between ratings. [verified]
- What it does not show: the authors say it "currently lacks the ability to control the length and timing of descriptions to fit seamlessly within the natural pauses of a video". Without a human text as reference it "can lead to hallucinations". It never tested choosing only the unsaid, nor listening with busy hands. The sighted people were raters reading text. [verified; last sentence inference from the methods]
- So the change it supports is "a machine can write it", not "a machine can say the right little thing at the right moment". [inference]

## RNIB / Ipsos web article, read to where the page tool cut it off
https://www.rnib.org.uk/professionals/research-and-data/reports-and-insight/audio-is-king-television-beyond-the-screen/
- 1,202 UK adults 18 to 65, March 2026; each given two of six drama clips of 60 to 90 seconds, described by people; 15 sighted people interviewed on two crime clips; focus group of five blind or partially sighted people. 65% enjoy audio-focused entertainment, 73% agree audio is good when they cannot look, 72% enjoy it while doing something else, 34% have experienced audio description. RNIB calls the interview and group stages not statistically representative. Cooking dinner, a journey and walking the dog are RNIB's own examples. No use was measured, nothing on how-to videos. [verified, page cut off near the end; full report not found]

## Mind The Gap, https://arxiv.org/pdf/2610.39955v1 (read through the page tool: 100,000 of 108,686 characters, as a summary, not word by word)
- 7 blind or low-vision people, 28 video ratings: human description preferred 53.6%, machine 46.4%; satisfaction and perceived accuracy significantly better for human. 8 sighted raters, 42 videos. [reported by the page tool]
- Overlap with speech: 0.26 seconds a video for the best model, 7.51 for human describers. Timing is close to solved for prepared videos. Accuracy against the human text: best model 3.79 against 4.98. Words on screen caught: 0.56 to 0.64 for nine models, 0.61 for people. No rate of invented facts, no speed, no cost, no separate how-to result. [reported by the page tool]

## Idea written down before
- "Seen-Ledger Video Playback", defensive publication, repository created 5 December 2026: sorts a how-to video into seconds you can follow by ear and seconds that need eyes, for people with busy hands; it holds playback instead of speaking. Names US 8,528,018, which "scores 'visual worthiness' so a listener can be alerted before visually important sections", and Vid2Coach (UIST 2025). [verified, README; the patent itself not yet opened]. No product.

## The large assistant is one step away (matters most for W2)
- Google's Guided Vision: Android 1 October 2026, iPhone 25 November 2026, also on Google's glasses shipping 10 December. [reported, Double Tap 4 December 2026, https://doubletaponair.com/googles-gemini-4-live-can-now-speak-up-on-its-own-as-a-camera-view-changes/]. Google's help page says it gives spoken help through the camera and "can make mistakes"; it does not mention television or video. [verified, https://support.google.com/accessibility/android/answer/18365638?hl=en]
- "Proactive video", announced 2 December 2026: "watches a live camera feed or screen and speaks up when something changes", without being asked again. On 2 December a developer preview, not a switch in the consumer app. [reported, same article]
- So the missing ability of W2 is now a preview from the platform owner, "camera feed or screen". A phone app for the television would have a short life of its own. Nobody was found using it for television. [inference]

## A study of exactly the W2 situation, which neither sheet used
Perego 2016, "Gains and losses of watching audio described films for sighted viewers", Target 28(3), https://benjamins.com/online/target/articles/target.28.3.04per , author's copy https://arts.units.it/retrieve/e2913fdf-0999-f688-e053-3705fe0a67e0/2894203_target.28.3.04per-PostPrint.pdf (read through the page tool, as a detailed summary) [reported by the page tool]
- 125 sighted students, Trieste, about 21 years old, 10 minutes of one film. Three groups: picture and sound (40), picture, sound and description (49), blindfolded with sound and human description only (36).
- Following the story, out of 10: 8.92 / 8.55 / 7.67. Liking the film: 5.45 / 4.95 / 4.60. The listeners understood most of it but less than the watchers (p = .004), and liked it less (p = .001).
- Limits: young students, one old comedy, blindfolded and sitting still, not busy; no group that heard the film without description, so it does not show how much the description added.
- Meaning: with good human description, sound alone carries roughly 86% of the score of watching, and pleasure falls. Adding description to people who also see the picture lowers liking a little, too (p = .042). [inference from the numbers]

## THE IDEA ITSELF WAS PATENTED: US 11,166,069, "Video content conversion"
https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11166069 [reported by the page tool, which read the patent text; claim paraphrased by it]
- Claim 1: detect by camera that the user's gaze has left the display; a learned model picks out the salient features of the video, turns into sound those that have no matching sound already, and interleaves them with the existing sound; a speaker plays it while the user is distracted.
- Text quoted by the tool: "Audio content 118 can be audio descriptions of otherwise unstated information"; "a participant in an online video conference may monitor email"; "determining that the user is driving".
- That is W1: for sighted, busy people, only what was shown and not said. So the idea is not missing; it was thought through. No product built on it was found. It also means a maker in the United States should ask a lawyer about the claim, above all if the camera decides when to speak. [inference]
- Owner, dates and whether the patent is still in force: NOT known. The Google Patents page was refused twice, Justia once. Look these up before anything is built.
- An older neighbour: US 8,528,018 "visual worthiness", which scores how much a video needs the eyes. [reported, defensive publication above; patent not opened]

## Other history
- Netflix added an audio-only mode to its Android app in 2020 (headlines from Fortune, MakeUseOf and PhoneArena, not opened). A very large service has therefore already offered listening to films to sighted people, without a voice for the picture. Its later fate was not found. [reported, titles only]
- No maker's own account of a failure for sighted people was found, neither by the first test nor here. The sheets' failures all concern blind viewers and the cost of describing.

## Verdict: falls, as an entry for either group
- Not "never done": the selective form runs in Aster (14 stars) and, by the first test, in SceneVoice; the form for sighted people is described in US 11,166,069 and pitched by two demos found by the first test. [verified for Aster; reported for the rest]
- Not "tried but failed": nobody is on record as having offered it to sighted people and lost. Projects two to four months old with no users are too young to have failed. The well-documented cause (volunteers) belongs to another audience. [inference]
- W2 on its own falls harder: the owner of Android has a camera describer on phones and glasses, and since 2 December 2026 a preview that speaks up unasked about a "camera feed or screen".
- What is left open: a finished product for sighted people, on how-to videos, that says only the unsaid. None was found in this test either. That is a gap in the market, not in ideas or ability.
- Scores: new or different 2, people would use 3. Confidence in the verdict: 7 of 10.

## Why nobody has shipped it for sighted people
Mostly good reasons, not a missing idea [inference]: people who want to listen choose things made for listening; a look over the shoulder costs a second; a wrong amount is worse than none; copy-protected films cannot be seen by an extension; background playing on a phone belongs to the platform. Technology was a second reason until 2026, and is now mostly solved for videos prepared beforehand.

## Strongest honest form
A browser add-on for how-to and lecture videos, with the video prepared before it plays, that speaks only amounts, settings, names on screen and what "this" is, reads them from the screen text and not from guesses about objects, stays silent when unsure, and shows a list of what it said. Offer it to blind and sighted people alike, since the makers for blind viewers already did the hard part. Test first with ten people who cook from videos: how many times per video do they really turn round, and does the voice cut that? If the count is under three, drop it. It would be a useful small tool, not an exciting one for most people.

## Not opened or not checked
Google Play listings; the Chrome and Edge store pages for user counts (the one Chrome page tried showed only the store's front page); most Apple store queries (refused after the first few); Vid2Coach (UIST 2025, https://arxiv.org/abs/2506.00717v2) in full; US 8,528,018; UnbarrierAI (Chrome store); Descripto; the Chinese and Korean web beyond one search each; the full RNIB report. No program was run.
Searches used: 20. Pages opened with the page tool: 8, plus one that came back empty; several requests were refused.
