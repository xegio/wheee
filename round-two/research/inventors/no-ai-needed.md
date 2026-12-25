# Inventor notes: no AI needed

Written by one of four round-two inventors (Claude), 2026-12-25. The lens: things plain software, a phone's ordinary sensors, a clever interaction or open data could have done years ago, and delight as well as problems.

**verified** = I opened the source and saw it. **reported** = someone else says so, or I saw only a search result. **inference** = my own reasoning. App ratings come from Apple's public lookup, US store unless noted, on 25 December 2026.

## The short answer

1. The sensor lens is almost empty. Of about 45 ideas, nearly all exist, most of them as apps from 2025 and 2026 with 0 to 15 ratings. Examples found today: five separate apps that tell you when the sun reaches your window (four of them have 0 ratings), four that show photos you took where you are standing, two that wait for you to fall asleep before starting a nap timer.
2. One idea survived every search, and I would defend it: **Can You Tell?**, which lets one person alone run an honest blind test at the kitchen table. It came from a question I found more fruitful than "what can a sensor do": **what can a person not do to themselves, that a phone can do because it can keep a secret from them?**
3. Two weaker ideas are handed back with their weak points stated: **In Tune With the Hum** (never a product that I can find, but two research groups have done the core of it) and **The phone that knows your glasses are off** (patented in 2009, tried in browsers, not found on phones).
4. I did not reach four good ones. I would rather say so than pad.

---

## Idea 1. Can You Tell?

**What it is.** You put the dear one and the cheap one in three identical cups, stand your phone on the table, shut your eyes and shuffle. The phone watches where each cup goes, has you taste, and tells you whether you can really tell them apart, which one you liked, and what that is worth in a year.

**Needs.** N002 (afford the basics), N020 (stretch the money), N092 (choose among many options). New wording: "know whether the dearer one is worth it to me, not to a reviewer".

**Why one person cannot do this alone today.** Whoever pours knows which is which. Every guide asks for a helper. **verified** A coffee guide says: "On your own, use this as ordinary tasting practice: preparing and moving the cups yourself does not reliably hide their identities" ([My Coffee Explorer](https://mycoffeeexplorer.com/blog/coffee-triangle-test-at-home)).

**Evidence of need**
- **Bronnenberg, Dubé and Sanders, "Consumer Misinformation and the Brand Premium"** ([NBER 25214](https://www.nber.org/papers/w25214), 2018; later in Marketing Science). *How I read it:* I opened the abstract page myself. The PDF refused my downloads, so its body reached me through a fetching tool that read the whole PDF and answered my questions, twice. Someone should check the figures by eye before a candidate rests on them.
  - **Sample:** 1,119 shoppers in five shops of one Chicago-area chain, October 2014. 440 of them could be matched to loyalty-card purchases, against 16,240 shoppers who did not take the test. Cookies, ice cream, Greek yogurt.
  - **What people said:** 44% predicted they would choose the shop's own brand blind.
  - **What they did in the test:** about 72% chose it.
  - **What they then bought (behaviour, from the loyalty card):** the own brand's share rose by 15 points in the first week, on a base of 8. It was up 8 points in weeks two to four and 2 points in months two to five. (The first and last figures and the base are in the abstract, **verified**.)
  - **The limits:** not a random trial; people chose to stop at the table. The effect fades and is not significant after 8 weeks in the week-by-week estimate. The shop ran the test. Nobody tested a person alone at home.
- **verified** MoneySavingExpert (UK) has long run the "Downshift Challenge": drop one brand level, "then see if you can tell the difference. If not, stick with the cheaper one". It says this typically cuts bills by 30% (its own claim) and links a video from 2008. It advises "giving family members a blind taste test with no packaging to ensure it's fair" ([page](https://www.moneysavingexpert.com/shopping/downshift-challenge/)). So a very large consumer site has asked for exactly this for years and offers no tool for it.
- **verified** Gwern Branwen, alone, compared 8 waters in 67 blinded rounds. To blind himself he used a turntable and two identical cups marked in a hidden spot ([page](https://gwern.net/water)). A coffee forum has a thread titled "How to do quasi-blind coffee tasting by yourself" (**reported**, page refused).
- **verified** IGD, August 2026: 52% of consumers worldwide believe own-label quality matches brands; own label is 39% of grocery value in Europe ([Food Manufacture](https://www.foodmanufacture.co.uk/Article/2026/08/03/52-of-consumers-say-private-label-match-brands-on-quality/)). This cuts both ways: the question is live, and many have already answered it for themselves.

**Closest things found**

| What | How near | Tag |
|---|---|---|
| Blind Pour (Dec 2026, 0 ratings) | Hosts a tasting night. "Someone pours them into marked glasses." Its pour sheet sits "behind a warning" so a tasting host does not see it. Needs a second person | verified |
| Blind, the taste test app (Aug 2026, 0), BlindWine (May 2026, 5), BlindVine (66), Tasting Bro (0) | Group events. Not for one person | verified for listings (BlindVine: search line only) |
| Wine Detective (Nov 2026, 1) | Has a solo mode, but solo means guess the grape. To taste blind, "a friend scans and hides the bottle" | verified |
| ABX: Blind Listening Test (July 2026, 0) and hi-blind (Japan, 2016, 4 in the Japanese store) | **The same idea for sound.** "Can you actually hear the difference between lossless and the streams you pay for?" One person, honest statistics. Easy, because the phone controls the sound | verified |
| Tasting Experiments (tritest.bieda.it) and DraughtLab Pro (73) | Triangle tests for panels, run by an organiser | verified for the first; search line for the second |
| US11226319B1 (granted 2022, active) | A method for assessing whether a person can tell drinks apart. I read only the start | verified in part. **A patent lawyer should read the claims** |
| StudyMe, Self-E, TummyTrials | Research apps for experiments on yourself over days or weeks. The word "blind" does not occur in the Self-E paper | verified for Self-E; reported for the others |
| Brandefy (10,688 ratings) | Tells you which cheap cosmetics match dear ones. Someone else's verdict. It shows the appetite | verified for the listing |

**Searches (17 on the web, plus the app stores).** English by problem, by solution, by "by yourself without a helper", by savings; Japanese; German; Chinese; Korean, Spanish and French in one; Russian; GitHub; patents; Product Hunt; research on self-blinding; extensions that hide brand and price; "shell game" research. Apple's store in US, JP, DE, FR, CN, KR. **Not done:** Google Play's own search, Chinese mini-programs from the inside, TikTok and Douyin filters. I found nothing that lets one person blind themselves.

**What a general assistant cannot do.** You can show ChatGPT or Gemini three cups. It cannot follow them. **verified (abstracts and project page)** In March 2026 sixteen leading vision-language models were tested on following identical cups through swaps; all were near chance ([arXiv 2603.08436](https://arxiv.org/abs/2603.08436), [results](https://vetbench.github.io)). In November 2026 a second group still says models that answer directly "stay near chance", and reports a laboratory fix that reaches 100% ([arXiv 2611.25210](https://arxiv.org/abs/2611.25210)). So the gap is real today and may close in a year or two. Old-fashioned object tracking does the job without a language model (inference).

**How to build it (inference).** The phone stands opposite you. You tell it which cup is which, or show it the packets. Eyes shut, you swap the cups. It follows them. As a safety net, a pen mark on the side of the cup that faces the phone and not you. It says "left one now", so it also works for things that look different, because your eyes stay shut. Three to five short rounds. With three cups, three right in a row happens by luck 1 time in 27. Then the verdict: "You cannot tell. You liked the cheap one more often." Works for anything taste, smell or touch can judge: cola, coffee, butter, wine, tap water, shampoo, tissues.

**An ordinary day.** You come home with your usual coffee and the shop's own. Four minutes at the table. The phone says you picked the odd cup 2 times out of 5, which is what guessing gives. You put the dear one back on next week's shelf. On Saturday you do it with your brother, who swears by his butter.

**Why never done (inference).** Tasting apps were built by wine people, and wine is a party. Shops and brands have no wish for it. Statisticians and coffee people know the problem but solve it with a helper or a turntable. Nobody seems to have seen that the phone can be the helper. It is a missing idea, not missing technology.

**Best argument against.** It may be a toy used three times. Every tasting app I found has almost no ratings, which is lesson 4. You can get most of the saving without it: buy the cheap one and see if you mind. The purchase effect in the one good study faded within about two months. And some people enjoy the brand and would rather not know.

**Odds that it is new: 8 of 10. That people would use it weekly: 3 of 10. That it can be built: 8 of 10.**

---

## Idea 2. In Tune With the Hum

**What it is.** Your fridge, fan, train or neighbour's boiler hums one steady note. The phone finds the note and quietly plays music built around it, so the hum stops being noise and becomes the bass line.

**Needs.** N004 (a quiet home), N067 (sleep), N101 (come away from free time feeling better).

**Evidence**
- **Nakayama and others, Applied Sciences 2024** ([DOI](https://doi.org/10.3390/app142210467)). I read the method, experiment and conclusions on the page; the scores inside the figures did not come through as text. They add chords and a melody that match the pitch peaks of a dentist's drill. Listeners rated comfort and discomfort on a 5-point scale. The method beat their older one for the turbine drill and was no better, or worse, for some other tools. **Opinion scores from only 10 men, with headphones in a soundproof room. Not behaviour.**
- **BNMusic, NeurIPS 2025** ([arXiv 2506.10754](https://arxiv.org/abs/2506.10754)). I read the evaluation, limits and appendix C, not every page. Music generated to blend with a noise scored 3.67 of 5 for pleasantness; random music 2.93. The noise was also less noticeable (3.84 against 2.63). **Ratings, not behaviour.** The paper gives 50 samples and, in the parts I read, no number of listeners. It says real-time use is "infeasible at this stage" because generation is slow. Plain chords have no such delay (inference).
- **verified** A Kochi University of Technology student thesis summary (2023) added chord notes to a circular saw and asked passers-by. One chord did best. No count in the text I could extract. ([PDF](https://www.kochi-tech.ac.jp/library/ron/pdf/2023/03/11/a1240137.pdf))
- **verified** Ritsumeikan University ran a funded project called "Soundscape aestheticization with noise chordization", 2018 to 2020 ([KAKEN](https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-18K19829)).
- **verified** Ipsos, UK, 2003: 65% can hear road traffic at home, and 43% of those are bothered at least a little. Old, and appliances barely figure: 2% of those bothered by neighbours name boilers. I found no figure for how many people are bothered by a steady hum. **That is a real gap.**

**Closest things found**
- **Ambient Addition**, MIT, 2006 to 2010: a Walkman that made harmony and rhythm from the noise around you. A prototype. **verified** ([MIT](https://www.media.mit.edu/projects/ambient-addition/overview))
- **RjDj** and **Hear** (Reality Jockey): the sound around you, processed live. The founder said the first app was "attractive to a niche market"; the Inception app had 1 million downloads in its first week. **verified** ([The Next Web, 2016](https://thenextweb.com/news/hear-rjdj-ios-app)). I could not find RjDj or Hear in today's US store.
- **Roomtone** (June 2026, 0 ratings): turns the sounds the microphone hears into ambient music through effects. **The nearest.** Its listing does not say it finds the pitch or plays in tune. **verified**
- **shush** (Feb 2026, 10 ratings): shapes its noise around the noise in the room, "fans, traffic and hum". Masking, not music. **verified**
- **Hiatus dB** (Nov 2026, 0): finds the hum's pitch and lets you match it by hand. No music. **verified**
- Noise Synth: seen in results only. A 2008-or-so trend note headed "iPhone app converts noise to music": **reported**, not opened.

**Searches (9 on the web, plus the app store):** English x 5 (one for GitHub, one for patents), Japanese x 3, Chinese. No separate extension-store search: it makes no sense there.

**What a general assistant cannot do.** It can say "that is probably a B flat". It does not listen on and play music fitted to it.

**An ordinary day.** In bed, the extractor fan next door is on. You press one button. A slow chord settles round it, very soft. Twenty minutes later it fades and you are asleep, or at least no longer listening for the fan.

**Why never done (inference).** Noise is sold as something to block, and noise-cancelling headphones do steady hums best of all. The research sits in acoustics papers about dentists.

**Best argument against.** Adding sound to a room at night is the opposite of what many people want. Headphones already beat steady hums. Phone speakers cannot play low notes. And the noises people complain of most, shouting, banging and loud music, have no single note.

**Odds that it is new as a product: 6 of 10.**

---

## Idea 3. The phone that knows your glasses are off

**What it is.** You pick up your phone without your reading glasses. It sees that they are not on your face and everything is big. You put them on and it goes back to normal.

**Needs.** N078 (see well enough for daily life). Nearly everyone from their mid-forties.

**Evidence**
- According to PubMed, **a PLoS ONE study of 2023** ([DOI](https://doi.org/10.1371/journal.pone.0282947)), read in full. 217 Italians read a message on their own phone, 60 of them over 40. The older group held it farther away (39.7 cm against 33.4) and used larger letters (1.72 mm against 1.59). **Measured behaviour.** Everyone wore their usual correction, so it does **not** measure the case I care about: glasses off.
- **verified (press report)** A poll of 2,000 Britons aged 45 and over: almost 4 in 10 cannot see phone and tablet screens clearly, and just under half hold them at arm's length. Self-report; the page was cut off by a sign-up wall ([Independent via inkl](https://www.inkl.com/news/four-in-10-middle-aged-britons-unable-to-see-phone-screens-clearly-new-poll-finds)).
- Magnifier apps have thousands of ratings (Magnifying Glass +++ 6,649; Glasses 8,366). They are for paper and labels, not for the phone's own screen. **verified**

**Who tried**
- **Motorola patent US8305433B2**, filed 2009: detect eyeglasses in the camera picture and set the font size. Now owned by a Google company and listed as "Expired - Fee Related". **verified, first part only.** I found no phone that ships it.
- **EYE DEAR**, 2017, a Korean prototype that grew the text with distance, tried by 20 people. **verified, abstract only**
- A Zhejiang University patent on adaptive font size for older readers (CN108989571B). **verified, summary only**
- In browsers: **Squint Zoom** (9 users, no ratings) grows the page when you squint. **verified** Everest, smartZoom, Auto Zoom and CamZoom do it by distance or window: **reported**, their pages would not show me numbers.

**Searches (11 on the web, plus the app store):** English x 6 (features in Samsung, Xiaomi and Honor phones; patents; research; extension store; Play Store and Tasker), Chinese x 2, Japanese, Korean. No phone product found in any.

**What a general assistant cannot do.** It can turn text size up when asked, at best. It does not notice your face.

**How to build it (inference).** Android lets an app change the text size of the whole phone with permission. One look through the front camera at each unlock. **Two doubts I did not test:** recent Android versions restrict camera use by apps in the background; and an iPhone app cannot change the system text size at all. If either bites, only Google, Samsung or Apple can build it.

**Best argument against.** Most people just set the text bigger once and leave it. The browser versions have single-digit users. Large text breaks many apps. A camera that looks at you at every unlock will frighten people.

**Odds that it is new on phones: 6 of 10. Group: unsure, leaning to "tried but failed".**

---

## Every idea I considered, and why it was dropped

**Killed by a product I found**

| Idea | What killed it |
|---|---|
| Your own photos of this spot, when you come back to it | HerePix (5 ratings), Flashbacks (1), PhotosHere (3), Rephotograph (3); before them Memoir (2013) and Cardwheel (2015) |
| Music that ends exactly as you arrive | Nome (2021) did it, with traffic and detours. Music Journeys (14 ratings) is close |
| A nap that starts counting when you fall asleep | NapSense, TrueNap (0 each), more in the list |
| Tell me what will pass my own window: sun, moon, planets | Sun Bath (5), Hiatari, RayPerch, Sunnyroom, Sungrade (0 each) do the sun. Space Arc does "worth stepping outside for tonight". Only the joined-up form is left, and that is thin |
| See the back of your own head | Auto Mirror (0) films as you turn and plays it back |
| Put back a phone setting somebody changed | Samsung's Good Lock logs and undoes them (Android Authority, 10 Dec 2026). 43% of readers polled there would not want the log |
| Any song moved into your own singing range | Vocal Gauge, Singing Carrots, others |
| Where has the air I am breathing been? | EDF's Air Tracker does it for pollution |
| Wander freely, be told when to turn back | BackBy for Garmin watches (Sept 2026, 10 downloads). I found no phone version, but made only one search. It is also close to a reminder |
| How long will I stand in this queue? | "Expected Waiting Time" (2023, 1 rating), and patents |
| Did I lock the door? | "Did I lock?" and three more. Recognising the sound of the lock needs a microphone that is always on |
| Tell me when my tea is drinkable | Brew Cooldown Timer and others |
| Can people hear my headphones? | Not found for headphones. Japanese apps measure sound through walls. Too small a need |
| Hide brand and price until you have chosen | Price hiders and brand hiders exist. I found none that hides, lets you choose, then reveals. Kept as a possible second mode of Idea 1 |
| Hide the politician's name until you have judged the idea | Many blockers, none that reveals afterwards, one search. Few people want it |

**Dropped on thought, from general knowledge, not searched (inference)**

Which side of the bus is in shade. Rainbow alerts (one app seen, 0 ratings). Phone as spirit level, scale, stud finder, door sensor or light meter. Which checkout is fastest. Listening for how full the bath is. Tapping a gas bottle to hear how full it is. Cutting a cake fairly with the camera. A feed that grows heavy or sleepy at night. A clock you can hear. Get back the post that vanished when the app refreshed (needs constant screen recording; iPhone forbids it). Earworm remover. Hiccup cure. Vibration against an injection's sting. A compass of sound that always points home. Guess-the-distance game with the real world. A quiz made from your own photographs. "Settle it", a phone that measures who snores louder. A silly word spoken as you lock the door, so that you remember it. A present to yourself chosen in secret. A treasure hunt you set for yourself. Shadow puppets. Lullabies that follow the baby's breathing. The quietest chair in the restaurant.

## What I would tell the main run

- **"What can a person not do to themselves?"** is the best question I found. You cannot blind yourself, surprise yourself or keep a secret from yourself. Software can, with no intelligence at all. Only the first gave me a product. Someone else may see more in it.
- The pattern in the brief also holds with no language model in the product. Sensor apps are now so cheap to make that the store fills within weeks of each other: window-sunlight apps are the clearest case.
- If Idea 1 goes forward: read the NBER paper by eye, have the claims of US11226319B1 checked, search Google Play and Chinese mini-programs directly, and try it with real cups. The hard question is not whether it is new. It is whether anyone does it a second time.

## What I could not open

The NBER, Marketing Science and CEPR PDFs by direct download. The Home-Barista thread. Product Hunt pages. Wikipedia on RjDj (too many requests). Three Chrome store pages and one Firefox page. The text of the final KAKEN report (font problem; I read its English summary instead). GitHub projects. One App Store query in Japan and one in Britain were refused.
