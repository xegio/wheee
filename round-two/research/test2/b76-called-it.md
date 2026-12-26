# B76 Called It: does it already exist?

Notes by the researcher. Date: 26 December 2026. Tags: verified (source opened), reported (secondary source or search snippet), inference.

## Running notes
- (reported, search) ARD Quiz app, Germany: DWDL headline "Einwöchiger Test: Quiz-App der ARD mit Spracheingabe" = spoken answers to a live broadcast quiz, trialled for one week. Strong prior attempt.
- (reported, search) J-Play Live, Chrome extension and GitHub project: answers by voice and a race against the original contestants, but on the J! Archive web page, not on a broadcast.
- (reported, search) JCompete, JeopPrep! (US 2 ratings, first version 2026-04-23, verified via Apple's store lookup), J! Play Along (Google Play): self-marked scorekeepers.
- (verified, Apple store lookup) Jeop Boardy: 240 US ratings, average 4.3, 2020-07-19, last version 2022-07-29; shows the board of the episode; taps. Podium: 113 US ratings, 4.8, last version 2026-11-17; taps.
- (reported, search) ProtoPedia prototype 3131 "クイズ！VS全視聴者" (quiz versus all viewers): to be opened.
- (verified, Apple store lookup) Jeopardy! PlayShow, id 1280494355, no longer in the US, UK or Belgian store.
- (reported, headlines) ARD Quiz app: voice control in "Gefragt - Gejagt", July 2019, "erfolgreich gestartet", pilot extended to the end of the season (press release on finanznachrichten.de; DWDL 73355).
- (reported, search) Korea: GitHub radioQuiz, "listen to a radio quiz and answer automatically"; the TVING-like "Tibeot" app for KBS morning show quizzes by tapping.
- (verified, DWDL 73355, opened; reached through a page reader that summarised it) ARD extended the voice trial in its quiz app to 26 September 2019, the end of the "Gefragt - Gejagt" season. Viewers answer the host's questions by voice while watching. App downloaded about 1.5 million times. Voice feature used over 500,000 times since launch.
- (verified, Apple store lookup) ARD Interaktiv: 639 German ratings, average 2.5, 2017-06-23 to 2026-12-02. Play live in real time with "Wer weiß denn sowas?", and compete against the TV teams. No voice in the text.
- (reported, headlines) BBC launched a play-along game for Antiques Roadshow (red button and phones), The Drum 2013-01-03; PBS has "Appraise It Yourself" play-along game for its Antiques Roadshow.
- (verified, abstract only, arXiv 2303.06326) MISP 2022: far-field speech in real home television rooms, 2 to 6 people talking with TV noise behind; the authors name TV noise and indistinguishable speakers as difficulties.
- (verified, abstract only, arXiv 2405.11078, ICASSP 2019) dinner-party speech through several microphone arrays: 69.4% word errors, down from a baseline of 81.1%. Older systems; today's are better.
- (reported, headline) UK: The Chase survey: 13% of Britons call themselves dedicated quizzers (Grimsby Live).
- (verified, page opened) ProtoPedia 3131, "Quiz! VS All Viewers", ytv hackathon, Japan, 7 August 2022, four makers, won three prizes: viewers answer a quiz programme at the same moment as the performers. Built on LINE messages; page mentions no listening. "In development", 0 likes, 541 views.
- (verified, AFTVnews 2018-03-06, opened) **Jeopardy! PlayShow** (Sony) did take spoken answers and score them against the real contestants of real episodes. Phone shows a red button; the viewer presses it, says the answer into the phone's microphone; it is turned into text and sent to the TV app. The episode pauses after each clue. Two free episodes, 5 for $4.99, 20 for $14.99. It plays its own copies of episodes; it does not listen to a broadcast.
- (reported, justuseapp.com copy of store reviews, opened) PlayShow average 1.5 of 5 from 79 reviews. Complaints: "you say the correct answer and it hears something completely different"; talk in the background makes a right answer wrong.
- (reported, headlines of delistedgames.com and playstationtrophies.org) PlayShow game services ended 29 September 2023.
- (verified, Apple WWDC25 session 277, opened) Apple's SpeechTranscriber: "good for long-form and distant audio, such as lectures, meetings, and conversations"; runs on the device; all platforms but watchOS "with certain hardware requirements". The page says nothing about telling speakers apart or removing television sound.

## Verdict: died (in its central act). The "any programme" form was not found.

1. **The central act was sold.** Jeopardy! PlayShow let a viewer say the answer into a phone while a real episode ran, and scored it against the real contestants. 2018 (AFTVnews) to 29 September 2023 (reported). Its poor speech recognition was a loud complaint (reported). No stated reason for the closure was found or opened; "one maker's catalogue, paid packs, poor recognition" is inference.
2. **It was also done against a live broadcast.** ARD, Germany, "Gefragt - Gejagt", summer 2019: spoken answers, over 500,000 uses in the first weeks, app downloaded about 1.5 million times (verified). ARD extended the trial. Voice is absent from today's store text (verified); when and why it went was not found.
3. **What was not found:** one product that hears *any* programme, takes the truth from the programme's own sound, picks out the viewer with no button, and scores by itself. Confidence in this "not found": 6 of 10. GitHub projects could be judged only from names and search snippets.

### The judge's question
- Does PlayShow take spoken answers and score them against the broadcast? Yes for its own copies of real episodes, with a button press and a pause after each clue (verified). No for the evening's broadcast (inference from the same article).
- Smart speakers and televisions: Volley's Jeopardy! on Alexa, and Weekend on Fire TV, take voice answers but ask their own questions (reported). None found that follows a broadcast.
- Can a phone on a sofa pick the viewer out from under the contestant? Not shown by anyone found. Apple claims distant speech, not separation (verified). The MISP 2022 challenge was set up for just this room, TV noise and all, and its authors list the noise and the indistinguishable speakers as difficulties (verified, abstract). PlayShow reviewers complained that talk in the background spoiled right answers even with the phone in hand (reported). Inference: viewers shout at the same instant as the contestant, so this is the hardest moment, not the easiest. A learned voice print and a nearer mouth would help; two people of one household, or a quiet mumbler, would not be reliable.

### Evidence of wanting
- Strong for playing along: ARD 500,000 voice uses (verified). BBC extended its Antiques Roadshow play-along after "success" (reported, Broadcast headline).
- Moderate for scoring by hand: Jeop Boardy 240 US ratings, Podium 113, Coryat 18, J! Tools 24 (verified). New keepers still appear (JeopPrep! April 2026, 2 ratings; JCompete).
- Weak for paying to be scored: PlayShow 1.5 of 5 from 79 reviews (reported). No queue and no survey that asks for automatic scoring was found.

### Who could build it
Any app maker, in principle: on-device speech is open to all (verified for Apple). A broadcaster has the exact answers and timings and needs no listening to the programme, so it can do it better for its own shows (inference).

### Strongest honest form
One household and one kind of show with spoken questions and short answers. The phone knows the viewer's voice, hears the programme, stays dark, and says at the end: "You had 14 of 22; the winner had 16." It shows doubtful calls for one tap. Claim only: "the first that needs no button, no broadcaster and no list". Do not claim that voice play-along is new. Test first: 20 real episodes on a sofa at normal volume, with two people, and count how many shouted answers are caught. House prices and antiques are easier to judge (a number) but offer few questions; a match has no spoken question to answer.

### Argument against
Broadcasters and Sony had the rights, the answers and the audience, and still let voice play-along go. The hobby scorers want exact scores, and a listener that misses one shout in five will annoy them; everybody else may not want a score at all.

### Where I looked
Apple store API: US, UK, Germany, Japan, Korea, Brazil (Japan partly and Korea wholly refused by the store's limit; Google Play only through search). GitHub search by name; ProtoPedia; Chrome store by search; web in English, German, Japanese, Korean, Chinese, Spanish; patents by one search, titles only (US 5,213,337 on broadcast audio signals; US 8,230,476 on interactive recorders), none opened.
Could not open (page limit): DWDL 73231, Tagesspiegel, digitalfernsehen.de, finanznachrichten.de, delistedgames.com, j-play-live, JeopardyInteractive, trivia-dev, jeopardy.com/play/playshow. 31 web searches used.
