# Seed: the watch

Researcher's notes, 26 December 2026. Tags: verified (I opened the source), reported (secondary source or search result), inference (my reasoning).
The shared page opener was exhausted at the start (100 pages an hour for everybody), so some facts rest on search results. Those are marked.

## 1. Ideas written down, from the ability

1. **What your heart did.** The watch has kept your pulse for years. Lay that against your photos, diary and music, take out the moments you were moving, and read the moments your heart jumped while you sat still.
2. **The hand that gives you away.** Put five things on a table, think of one, move your hand slowly over them. The watch feels the tiny hesitation and taps when it knows. The old stage act of "muscle reading", played by one person.
3. **Did I lock it?** Your hand turned the key; the watch still holds the movement. Ask afterwards, with nothing recorded by you.
4. **Feel the one.** Music is playing in the room; the watch finds the beat and taps it, strongest on the first of the bar, so you can clap or dance.
5. **Conduct the record.** Your arm sets the speed of any song you play.
6. **The match under the table.** A football match felt as taps: attack, chance, goal.
7. **A heart kept.** Hold the phone to the chest of somebody you love (or a sleeping dog) for half a minute; the watch can beat that heart on your wrist for ever.
8. **Rhythm while you do the dishes.** A clave or a five-against-four tapped on the wrist for an hour, until the hand knows it (passive learning by touch).
9. **Hot and cold.** A walk without a screen to something nearby worth seeing, found by taps alone.
10. **Walk with an elephant.** The gait or heartbeat of a whale, a legion, a hummingbird on the wrist.
11. **The egg.** Something fragile lives on your wrist for a day; only smooth movement keeps it asleep.
12. **The earth on your wrist.** Every earthquake in the world as a faint touch when it happens.
13. **The film on your wrist.** The watch hears the film on the television and adds the touch track that cinemas charge for.
14. **Mind reader's kit.** The watch gives you the secret (a friend's number, card) by touch, so that anybody can do one astonishing trick.
15. **Purr.** A creature that you only feel; it purrs when stroked and sleeps when you are still.
16. **The song of last night.** The night's pulse and stirrings as one minute of music.
17. **Counts what you do.** Stitches, scoops, strokes, turns: counted from the hand without being asked.
18. **Statue.** A game of standing still: grandmother's footsteps for one.
19. **Silent answer.** Ask a question, get yes or no as a touch.
20. **Poker face.** A game in which the watch bluffs against you and sees your pulse.

## 2. The facts

**Pulse.**
- Apple Watch Series 12 (September 2026) reads the heart about every five seconds through the day and heart rate variability every five minutes. (reported: titles of [Mac Observer](https://www.macobserver.com/tips/round-ups/apple-watch-series-12-health-sensing-system-explained-heart-rate-hrv/) and [Mac Observer](https://www.macobserver.com/news/apple-watch-series-12-heart-rate-five-seconds-health-data-apple-publishes-2/); I could not open them or Apple's own [announcement](https://www.apple.com/newsroom/2026/09/introducing-apple-watch-series-12-with-the-all-new-health-sensing-system/))
- An outside app already relies on it: Condence, released 30 September 2026, says Series 12 and Ultra 4 give "much denser heart-rate readings" and that "older watches record heart rate far less often". It also "reads wrist motion in the background". (verified, App Store record)
- Older Apple Watches at rest: a reading every few minutes. (from general knowledge, not verified)
- Garmin watches keep a reading every 15 seconds all day. (verified, study of 229 football fans below)
- A developer reported that workout sessions on watchOS 27 store almost no heart readings on a Series 10. (reported, title of [Apple forum 849181](https://developer.apple.com/forums/thread/849181))

**Movement.** Apple has an interface for past accelerometer readings, CMSensorRecorder. (reported, search result; I could not open the page for its limits.) An ordinary web page on an iPhone can read tiny hand movement after one permission. (verified, the Ideomotor-Pendel project below)

**Touch.** Outside apps on Apple Watch get a fixed list of taps (WKHapticType). Developers have asked for free patterns since 2019. (reported, titles of Apple forum threads [119497](https://developer.apple.com/forums/thread/119497), [681215](https://developer.apple.com/forums/thread/681215), [788286](https://developer.apple.com/forums/thread/788286).) I could not establish whether watchOS 27 changes that. This weakens every idea that wants a rich touch (4, 6, 7, 10, 13, 15).

**Owners.** Pew's chart is titled "About 4 in 10 U.S. adults have a smartwatch". (reported, title of [Pew](https://www.pewresearch.org/chart/about-4-in-10-u-s-adults-have-a-smartwatch); date not read.) Very few of them can own a Series 12 yet (inference).

**Which wrist.** Most people wear the watch on the hand they use less (general knowledge). So it does not feel the key turn, the pen or the spoon. This one plain fact fells many "the watch knows what your hand did" ideas. (inference)

## 3. The best ideas, tested

### A. The guesser you never answer (from idea 2, changed by the search)

**What it is.** Think of an animal or a famous person. Hold the watch arm out with a line swinging on the watch face, or hold the phone flat. The game asks its questions one by one. You say nothing and press nothing, and it still gets your answers, because thinking "yes" makes the hand sway one way and "no" the other. After some questions it names what you thought of.

**How it works.** The old pendulum trick. A pendulum tuned to one rhythm enlarges movements too small to notice.
- Ideomotor-Pendel, a free web app for iPhone, open source, August 2026, 0 stars, in German, does the measuring half. Left and right is yes, forward and back is no. A hand movement of 2.2 mm swings the disc about 60 mm, 28 times more. It is a measuring instrument for a lesson on science and magic: it sets the target (yes, no or free) and scores how little you moved. It asks nothing and guesses nothing. (verified, [README](https://github.com/mopfeil/WissenschaftUndZauberkunstIdeomotor))
- When people know the answer, hand and spoken answers agree. (verified, abstract, 2012, found through PubMed: [DOI](https://doi.org/10.1016/j.concog.2012.01.016)) The game needs only that.
- The stronger claim, that the hand knows what you do not, is unsafe: 65% against 50% in that study, and a repeat with a pendulum in 2022 found chance level. (verified, abstract, PubMed: [DOI](https://doi.org/10.1080/00029157.2021.2010641)) The game must not claim it.
- When people chose one of two cards in a headset game, a program named the choice about 92% of the time, and 73% or more when they tried to hide it. Gaze did most of that, and a watch has no gaze. (verified, [arXiv](https://arxiv.org/abs/2101.00771)) So a "try to hide it" mode is open, not shown.

**Wanting.** Akinator, which guesses a character from pressed answers, has 431,008 ratings in the US store alone (verified, 26 December 2026). In Japan an online version of kokkuri-san, the coin that moves "by itself", has 1,428 ratings (verified). Pendulums, ouija boards and dowsing rods have been bought for more than a century (general knowledge).

**What exists.** Akinator and its copies want pressed answers. Pendulum apps in the US store: 0, 1 and 15 ratings. By their pages they are oracles or charts, and none says that it reads the hand. The Google Play app "Pendulum Board - AI Oracle" I could not open, so whether it reads the hand is unknown. Searched in English and German, Apple's US and Japanese stores, and GitHub. The stage act of muscle reading dates from the nineteenth century (general knowledge; a [history, not opened](https://www.theseedsofscience.pub/p/the-muscle-readers-a-historical-sketch)).

**Would an assistant do it?** No. It has no hand to feel.

**Best argument against.** It is one wonder. Once you know how it works, pressing "yes" is faster. If you doubt it, or sway on purpose, it fails, and people differ in how strongly their hand answers. No test of people playing it exists: I infer from the pendulum lesson. The watch is not essential either, since a phone does it. Cheap tricks have made "mind reading apps" a bad name.

**Second opening.** To do it to somebody else. The person who holds the watch is astonished, and the owner already had full value alone. Also a mode where you try to hide the answer.

Scores: new 7, use 5, build 7.

### B. What your heart did last night (idea 1, narrowed)

**What it is.** The morning after a match, a film or a concert you name it, and see your own pulse laid under it: this goal, this scene, this song. You need not have pressed anything beforehand, because the watch was already writing it down. It also works for old evenings.

**Wanting.**
- A man's chart of his pulse while proposing went round the press in 2014, and a woman's during a breakup later. (reported, search results: [Gizmodo](https://gizmodo.com/man-charted-how-his-heart-rate-changed-during-his-marri-1665792326), [AOL](https://www.aol.com/news/woman-shares-results-apple-watch-185920107.html)) The horror film Hereditary had a "heart rate challenge" in 2018. (reported, [Mental Floss](https://www.mentalfloss.com/article/547245/hereditary-heart-rate-challenge-horror-movie))
- A Japanese developer worked out a concert by hand from his watch's noise and pulse records in 2019. (reported, [blog](https://banjun.hatenablog.com/entry/2019/12/12/000000))
- 229 fans of one football club handed twelve weeks of watch data to a university. Pulse was highest in the first 15 minutes, fell after the other side's goals and rose about 10 beats after their own two late goals. (verified, full text through PubMed: [DOI](https://doi.org/10.1038/s41598-026-36182-1)) So the curve really follows the match, at least on average and on a very big day.

**What exists.**
- ScareScore (24 September 2026, 3 US ratings) and Scream Score (15 May 2025, 4 US ratings) score you while you watch. Horror and thrills; the second also offers itself to the owners of attractions. (verified, App Store records)
- Liner Notes (Japan, 19 August 2026, 1 rating) writes a diary by itself and lays pulse beside appointments, places and conversations. (verified) Nearest in spirit.
- SIX (July 2023, 60 US ratings) names six key moments of each day. Pulse Tags (24) lets you tag unusual moments. Simkung ilji (Korea, 0) records a thrill if you start it. (verified)
- Movie Pulse, an older iPhone app: seen in search results only.
- I found nothing that takes a past evening and lays goals, scenes or songs over it.

**What is different now.** A reading every five seconds at rest on the newest Apple Watch, where a goal used to fall between two readings. On Garmin that was already so, which weakens the claim.

**Best argument against.** Everything near it has 0 to 60 ratings. Getting up for a beer moves the pulse more than a goal; on a quiet evening the curve is flat and the answer is "nothing much". Most owners have older watches with few readings. An assistant with access to health data could draw the same chart when asked. Scene times for films are not in any open list that I know of. It is a chart, looked at once.

Scores: new 5, use 4, build 6. Offered second, with doubt.

### C. Did I lock it? (idea 3): falls
The project already met "Did I lock the door?" four times over by button or photo, and the form that hears the lock. The new form, asking the hand's own movement, was not found in English or Japanese. It falls on three grounds: the watch is on the other hand; a wrong "yes" leaves a door open; and answers feed the checking habit. (inference)

### D. Feel the one (idea 4): falls
A dozen touch metronomes with 0 to 404 ratings. WatchHapticMetronome (March 2026, 0 ratings) also detects the tempo of music. BW Dance (2016, 4 ratings) turned chosen songs into vibration and flashes for deaf dancers. (verified, App Store records) Finding the first beat of the bar from room sound was not found, but the touch is weak, and with music playing people who hear do not need it.

## 4. Why the others were dropped

- 5 Conduct the record: written down and dropped by another researcher (joy-music.md); "music made by your own movement" closed earlier. Untested lead: whether the speed of a streamed song can be steered by an outside app.
- 6 The match under the table: score taps already reach watches; anything finer needs bought match data and a richer touch than outside apps get.
- 7 A heart kept: Hear my Heart (254 US ratings) records it, Feel: Heartbeat and Sharepathy replay it by touch, and a patent of April 2025 covers a memorial device. Exists.
- 8 Rhythm while you do the dishes: shown in research with bracelets on several limbs; one wrist gives one line of the rhythm, and few people want it.
- 9 Hot and cold: walks and touch compasses were tested before (Sonic Compass, HapticNav); a small change of an old idea.
- 10 Walk with an elephant: a minute's charm, once.
- 11 The egg: an outside app may not run all day.
- 12 The earth on your wrist: an alert for something far away; soon switched off.
- 13 The film on your wrist: fixed taps are too poor.
- 14 Mind reader's kit: magicians have many such tools; needs an audience.
- 15 Purr: fixed taps; many calming apps with no users.
- 16 The song of last night: heard once; near to several sleep apps.
- 17 Counts what you do: wrong wrist; a tracker.
- 18 Statue: played once.
- 19 Silent answer: an assistant already does it.
- 20 Poker face: lie detector apps are a crowded joke; the pulse is too slow and too noisy for one card.

## 5. Limits

Web searches used: 25 of 25. The page opener refused 13 of 14 tries, so Apple's and Google's developer pages were not read. Apple's store search refused about half the calls. No app was run. Google Play was seen only through one search result. The search for A covered English, German and one Japanese store word; other languages were not tried.
