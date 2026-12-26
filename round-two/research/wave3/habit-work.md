# Wave 3, habit: paid work that is not done at a desk

Notes of the researcher, 26 December 2026. Tags: verified (source opened), reported (secondary source or search result), inference (own reasoning).

## Could not open
- Arctic Shift (Reddit archive interface) refused with "error 1010" on the first five requests; not tried again. Reddit wishes are therefore missing here.
- vionb.com "I tried four ways to survive an eight hour shift": the page tool's shared hourly budget was used up at first try.

## Findings
1. AM/FM radio held 63% of ad-supported audio time at work in the US in Q1 2025; podcasts are 10% of all daily audio time (Q3 2025), and midday is their strongest part of the day with 29% of podcast listening. verified, https://radioink.com/2025/10/09/edison-podcasts-now-10-of-daily-audio-hit-apex-at-work/
2. "Prolonged standing at work is required by an estimated 60% of the employed population." verified (abstract, via PubMed), https://doi.org/10.1080/00140139.2019.1615640
3. Standing more than four hours a working day goes with low-back symptoms (pooled odds ratio 1.31; 49 studies, 88,158 people). verified (abstract, via PubMed), https://doi.org/10.1136/bjsports-2016-096795
4. People who stand for two hours shift their weight more and more often as time passes, without being told to (41 people). verified (abstract, via PubMed), https://doi.org/10.1016/j.gaitpost.2011.06.025
5. 69% of 174 supermarket cashiers in Gaborone, Botswana, had lower back pain. verified (abstract, via PubMed), https://doi.org/10.1080/10803548.2022.2108653
6. Interruptions on a children's intensive care ward: 7 an hour. In a Swedish operating theatre: 3 an hour. No figure was found for shops. verified (abstracts, via PubMed), https://doi.org/10.1016/j.jcrc.2019.04.004 and https://doi.org/10.1136/bmjopen-2018-026410
7. "Four in five people" have had dreams about work at some point (7shifts, restaurant software firm, citing healthysleep.org; no sample given). reported, https://www.7shifts.com/blog/waitmares/
8. Servers play bingo during the shift with cards of dishes and tasks, some made by staff for fun, some by managers to sell more. A sketch about it had more than four million views (Daily Dot, 16 July 2024). A server complains that the manager's version is rigged and the prize poor. verified, https://www.dailydot.com/news/olive-garden-server-bingo/
9. Workers make their own bingo cards of what customers say and do: "Cashier Bingo", "Customer Bingo", "Library Shop Bingo", "Holiday Work Bingo" on two free card makers. reported (search results; plays not read), https://bingobaker.com/view/5205028 , https://bingocardsfree.com/card/customer-bingo-9973.htm
10. The same few customer jokes are heard again and again, and the press in several countries keeps writing about them. German cashiers' list: "Dann kostet er ja wohl nix" (it will not scan, so it is free), "Hab ich heute Morgen selbst gedruckt" (printed it myself). They hear them repeatedly and force a smile. No count per day given. verified (Schwäbische, 12 December 2023, reporting Reddit posts), https://www.schwaebische.de/panorama/supermarkt-kassierer-packen-aus-dieser-kunden-spruch-nervt-am-meisten-2120992 . English: at least six separate pieces about Tesco staff and similar. reported (headlines only)
11. Retail workers pass the time with a game called "hide the bear" and with audiobooks. reported (headline only, page not opened), stuff.co.nz 350529762
12. Sony's earphones pause when the wearer speaks (Speak-to-Chat). A Sony community thread and a "how to turn it off" article show it both failing to pause and pausing when unwanted. reported (search results)
13. "When there are interruptions ... I just find myself in some unknown place and I have to rewind." One commenter on audiobooks, 13 July 2026. verified, https://news.ycombinator.com/item?id=48890441

## What an outside developer can touch
- On-device speech recognition for long live sound from any app on iPhone since iOS 26 (SpeechAnalyzer). reported (Apple's WWDC25 session 277 and documentation came up in search, pages not opened). How it behaves with the phone locked in a pocket for a whole shift was NOT established.
- 67 Detector (below) says it listens only while its app is open. An app that must stay on screen fails in a pocket, so this is the first thing to test.
- Head movement from AirPods is open to other apps: RidePods (2025) is a game steered by the head. reported, heise.de 10688379
- Nobody outside the maker can pause another firm's locked player and move it back an exact number of seconds reliably; a player of open podcasts and the user's own audiobook files can do as it likes. inference
- The store search interface refused about half of the requests (shared address), so the store searches below are thinner than they should be.

## Ideas written down (22)
1. The phrase that pays: the phone hears a customer say one of the old lines and a tiny fanfare plays in your ear only. KEPT for testing.
2. The book that waits: a player that hears you being spoken to, stops, and goes back to the last sentence you can have heard. KEPT for testing.
3. The leaning quiz: questions in one ear, answered by moving your weight to the left or right foot, phone in the trouser pocket. KEPT for testing.
4. Words of the day from around you: the phone overhears the language of your workplace and at the break gives three words you heard and do not know. KEPT for testing.
5. The machine as drummer: your music takes the tempo of the machine you stand at. Dropped: few people stand at a steady machine; streaming services do not give their sound to others.
6. The hum in key: music retuned so that the fridge or fan hum is its bass note. Dropped: nobody asks for it, and noise-cancelling removes the hum.
7. The till beep that belongs to the song. Dropped: same as 6, and near B78.
8. The shop's own song answered in your ear by another version. Dropped: cannot be kept in time with the shop.
9. Morning at five in the afternoon: breakfast radio when the night worker wakes. Dropped: near B1, and only for night workers.
10. Click your tongue to skip the advert with dirty hands. Dropped: the iPhone already lets mouth sounds act as switches (from memory, inference).
11. The last hour's treat: the player keeps the best episode for when the shift drags. Dropped: a queue does it by hand; near the radio station of real voices.
12. An eight-hour story that ends when you clock off. Dropped: near "a story that follows your walk", which had no users.
13. Secret mission for a dull shift (get three people to say "lovely"). Dropped: an assistant gives these when asked.
14. The clock you cannot see: hides the time until the shift is nearly over. Dropped: the iPhone's lock screen clock cannot be hidden by others; no evidence of wanting.
15. What your lifting came to: "a small elephant today". Dropped: a tracker, near B65.
16. The boss's angry message in plain neutral words. Dropped: assistants do it.
17. Say no to the extra shift. Dropped: assistants do it.
18. Film the old hand at work, then yourself, side by side. Dropped: video assistants and sports apps do it, and not daily.
19. Put the shift down: talk for a minute on the way home and hear it closed. Dropped: chat assistants with voice.
20. The payslip read for what is missing. Dropped: assistants do it from one photograph.
21. The ward's beeps faded into sleep music. Dropped: no evidence that it works.
22. Another worker beside you: the sounds of someone working the same night shift. Dropped: near B52, no evidence of wanting.

## Tests
### 1. The phrase that pays
- 67 Detector (iPhone, 2 March 2026): hears "six seven" on the device, plays an airhorn, counts. 5 US ratings. One phrase, out loud, app must be open. verified (store data), id 6759386609
- Swear Detector (iPhone, May 2023): alarm on a bad word. 1 US rating. verified, id 6444903231
- meeting-bingo and meeting-bingo-demo (GitHub, 30 January 2026): bingo cards marked by speech recognition. 0 stars each. syzer/speech-recognition (2016): the same, 1 star. verified
- Buzzword Bingo (two iPhone apps, 2026), 0 ratings each, Event Bingo, 2. Whether any listens was not read. verified (ratings)
- Bingo Ears (Google Play) hears a bingo caller's numbers. reported
- Not found, in English, German and Japanese: one that rewards the listener alone, in the ear, for lines other people say at work.
### 2. The book that waits
- Sony, Google and Apple earphones pause or lower the sound when the wearer speaks (Sony: reported; the others from memory). Players such as Audiobook Player (id 6758897043, 28 US ratings) have "Smart Rewind" after a pause. verified (store text)
- SpeakStop (Chrome add-on) pauses media when it hears a voice. reported; users not read
- No player joining the two was found in one web search, one store search and two GitHub searches.
### 3. The leaning quiz
- Spoken quizzes answered by voice: Voice Quiz (May 2026) 0 US ratings, Voice Trivia (2024) 1, Truuu (2023) 4, Hit Replay (2025) 7. verified. All need speech, which a shop floor forbids.
- Drivetime (2018, 4 million dollars at the start, reported) made voice games for drivers and later turned to a music game with digital tokens called Blockstars. reported, gamesbeat.com
- No quiz answered by shifting weight found in English or Spanish searches. FidgetBeat (0 ratings) uses taps on the phone's back.
### 4. Words from around you
- Yuston (May 2026, 0 ratings), Talkable.chat (October 2025, 0), Lango (2): you must say or type the word yourself. verified. One that overhears by itself was not found in one web and one store search.
- Dropped: recording colleagues all day without asking is unlawful in many places, a phone in a pocket hears badly, and it serves learners only.

## Later facts
- Apple's SpeechAnalyzer runs "entirely on device" and is meant for long and distant sound such as "lectures, meetings, and conversations". The session says nothing about background use. verified, https://developer.apple.com/videos/play/wwdc2025/277/
- Drivetime: 11 million dollars in September 2019 from Makers Fund, Amazon and Google; 9.99 dollars a month; its head "declined to say how many installs or active users". verified, https://techcrunch.com/2019/09/09/drivetime-nabs-11m-from-makers-fund-amazon-and-google-to-build-voice-based-games-for-drivers/
- The maker's reason for stopping: "Everything was going great, but then the pandemic hit and nobody was driving in their cars anymore ... We made the very difficult decision to halt production on Drivetime." verified, https://gamesbeat.com/drivetime-pivots-to-blockstars-with-web3-rock-band-game/
- Against that reason: people drive again, and the voice quizzes since then are still small: Road Trip Trivia (April 2026) 31 US ratings, Quizzella (September 2025) 4, Roadtrip Trivia for CarPlay (November 2026) 2. verified (store data)
- Foot gestures felt by a phone (2010, six people, ten gestures): 86% right on the hip, 60% in the front pocket, 32% in the back pocket. verified, https://www.dgp.toronto.edu/~dearman/papers/2010-FootGestures-UIST.pdf . Left against right only should be easier (inference, untested).
- A German search for a player that goes back when you are spoken to found none. Samsung's forum has two threads asking about pausing or conversation mode. reported (titles only)
- The page on "hide the bear" could be opened but holds no article text, so finding 11 stays a headline.

## Outcome
Handed back, best first: 1 the phrase that pays, 2 the book that waits, 3 the leaning quiz. None is strong. Nobody was found asking for 1 or 3; for 2 there is one comment and a feature already sold in earphones. Idea 4 was dropped after its test.
28 web searches used. About half of the store searches were refused.
