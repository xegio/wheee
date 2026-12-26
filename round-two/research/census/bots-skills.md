# Notes: bots, skills and small platform apps that died with their platform

Researcher's notes for the register "Alexa skills, Google Actions, Messenger bots, Facebook canvas apps, iGoogle gadgets and small chat services". Tags: **verified** = the researcher opened the source and it says so; **reported** = a secondary source says so; **inference** = own reasoning or general knowledge.

## What was obtained

1. **The whole Alexa store of April 2023 with its reviews.** github.com/ZiliZhu4738/Comprehensive-Alexa-skill-DataSet, collected by 7 April 2023. The United States file holds 60,255 skills. The researcher unpacked 9,391 review files with 169,445 rows (verified). Only 89,252 rows are different, so about half are duplicates, and every count from this copy is an upper limit. The set also covers the United Kingdom and Australia, which were not used. It has no descriptions.
2. **The whole Alexa store of April 2017.** github.com/dale3h/alexa-skills-list: 5,817 skills with description, mean rating and number of reviews (verified). Of these, 2,389 were still in the 2021 list and 2,057 in the 2023 one, by product number. So about two thirds of the 2017 store had gone in six years.
3. **Name lists for 2019, 2020 and 2021.** github.com/xfold/Are-We-There-Yet-Alexa-Market-Comparison: 51,338, 55,736 and 68,667 United States skills (verified). Used only to date a disappearance.
4. **For the other platforms, no register could be had as data.** Press lists were used instead: TechCrunch and TechRadar (Facebook, 2007 to 2008), The Next Web (Facebook apps lost by 2011), SiliconANGLE (about 44 Messenger bots, April 2016), a 2017 Telegram list on GitHub, an Appllio guide (LINE), Wikipedia (iGoogle gadgets) and TechCrunch (the 17 Google Assistant features removed in January 2024). WeChat, Orkut, MySpace, Kik, Cortana and Bixby are covered thinly or not at all.

## How the rows were chosen

The ledger has 1,056 rows. 854 are Alexa skills: all those with 15 or more reviews in 2017 that had gone by 2023 (132), all those with 48 or more review rows in 2023 (540), and those with 5 to 14 reviews and three stars or more in 2017 that had gone by 2023 (182). The remaining 202 come from the press lists. About 59,000 Alexa skills with few or no reviews were not triaged; for these only the words of their reviews were searched.

Two searches ran over all 169,445 review rows. One looked for phrases of love and loss ("bring it back", "can't live without", "nothing else like"). The other looked for "great idea", "love the concept" and "great potential", which finds things people wanted and did not get. The second was the more useful: outside gadget remotes, games and cars, the skills with most such reviews were Ask My Buddy (43), **Guard Dog (30)** and **Burglar Deterrent (22)**.

What the store as a whole says (inference, from reading the lists): the skills people really loved are sleep sounds, one kind of morning talk, audio games and a call for help. The great mass are remotes for gadgets, trivia and jokes. Very little died that people mourned.

## Candidate 1. A lived-in home while you are out (TRIED BUT FAILED)

**What it is.** You put an old phone or tablet on a shelf, press "I'm going out", and for as long as you are away the home sounds and looks lived in: two people talking in your language, a cough, a pan, a television, a dog that gets up when someone steps on the porch, lights that follow. Nothing repeats, nothing announces itself, and the phone stops when you come back.

**Who tried.**
- *Guard Dog* (Voice Apps, LLC), about 250 different reviews from 2017 on, mean 2.7 (verified, review file B06XC3D4KN).
- *Burglar Deterrent* (Hero Software), 206 different reviews from 2018 on, mean 3.0 (verified, B07B4XGP4M). A second one by another maker, mean 2.5.
- *Away Mode* (Hippo Insurance), August 2018: conversations of 47 to 68 minutes by television comedy writers (verified, Fortune). 81 different reviews, mean 2.5 (verified, B07FVH45WS).
- *Kevin* (Mitipi, Switzerland), a separate speaker with lights; Kickstarter in January 2018, listed at about 280 dollars, CHF 50,000 over its goal (verified, New Atlas and Coverager). It is alive. Its phone app, which only steers the device, has no rating in the United States store (verified, store data, 26 December 2026).
- *Alexa Guard* had "Away Lighting", which switches lamps while you are out. Amazon ended the free Guard in January 2024, though the lighting part could still be used (verified, SafeWise).

The three skills were still listed in April 2023 and their reviews had dried up by 2022 or 2023 (verified). Whether they still run today was not checked. They are failed in the sense of "almost nobody uses it", not proven dead.

**Why the software failed, in users' words (all verified in the review files).**
- It gives itself away: "Alexa rambles on and on before you ever get to sound effects, which will not deter a burglar just make him (or her) realize no one's home."
- It stops: "stops after five minutes-even with premium"; "Great Idea, But Stops After One Track (One Hour)".
- It is canned: "Actors sound like they are reading a script"; "there are too many different dogs barking".
- It cannot be timed or steered from outside: "This skill would be so much more valuable if you could program it to start and stop at different times."
- It does not listen: "The guard function would be a lot more useful if it were sound activated."
- It will not stop: many reviews of all three.
Yet: "This is such a great idea, and it's nicely executed. The living room sounds so real it's scary. A couple of changes I would be happy to pay to have", and "While I'm gone there are very realistic sounds being played in my home... it startled me when I came home!"
Nearly all these faults belong to the smart speaker, not to the idea: the skill has to announce itself, a stream ends, one skill runs on one speaker, a skill may not listen (inference).

**Is the need real?** 422 imprisoned burglars in three American states were asked. The report says "the presence of residents or workers (or noises indicating that someone was there)", police, neighbours, passers-by and dogs "are primary deterrents" (verified, the final report). The study was paid for by the alarm industry, and says what burglars claim, not what they do. By hand, people leave a radio or television on; one Away Mode reviewer says that is "probably just as effective" (verified).

**What does the job today.** Lamp timers, television-light boxes and Kevin. In the Google and Apple stores the researcher's searches found no app that makes a lived-in home from an ordinary phone; nearest were *Fake TV Light* (500+ installs) and *Burglar Alarm Sounds* (10,000+), a soundboard (verified, Google Play, 26 December 2026). This was six searches, so something small may have been missed. An assistant asked to do it can play a sound, not run it for a day (inference, not tested).

**What is different now.**
- Speech that is made up fresh runs on the phone itself: Phonon, October 2026, 31 million parameters, as little as 64.5 MB, five languages, works offline on phones (verified, maker's announcement). In 2018 Hippo had to hire comedy writers and actors for a few hours of talk. This removes "canned" and "repeats".
- Two-voice dialogue has been run on a mid-price phone, a Pixel 8a (verified, model page). Its speed there was not checked, but this work can be done ahead of time while the phone charges (inference).
- Mitipi itself began to add made-up conversation, even in the residents' voices, in August 2025 (verified, Netzwoche). The one company that has sold this for eight years sees the same change.
- Most homes now have an old phone with a good microphone (inference). Running as an ordinary app takes away the announcing, the one-hour limit and the ban on listening. This was possible in 2018 too, so it is a different route, not a new fact.

**The best argument against it.** A radio on a timer does most of it for nothing. Nobody can tell whether it ever worked, so there is no moment of joy after the first evening. Kevin has sold the full version since 2018 and stayed small, which suggests that people like the idea more than they want the thing. It may also give false safety, and it can annoy neighbours or a dog. It is useful only when the home is empty.

Scores: people would use it 5, need is real 7, can be built 8, new or different now 6.

## Candidate 2. The Museum of Me (TRIED BUT FAILED)

**What it is.** Press one button and walk through a museum about your own life, built from the pictures already on your phone: rooms, captions, a hall for one summer, a picture you can lean into. A film of your visit is ready at the end, and nothing leaves the phone.

**Who tried.** Intel, with Projector in Tokyo, on 1 June 2011: you connected Facebook and got a three-minute filmed tour of an exhibition of your friends, pictures, places and words (verified, Digiday, The Next Web). By 2 June it had "over 1.3 million" likes on Facebook (verified, Digiday). The production house gives 540,000 likes, 790,000 shares and 130 million views within two weeks (verified, Unit9); the first two add up to Digiday's figure. It won a Gold Lion at Cannes in 2012 (verified, Lions archive). The Next Web: "incredibly impressive", and "an incredibly boring exhibit for anyone but yourself", which is exactly the one-person value asked for here.

**How it ended.** It was an advertisement for a processor, with no reason to go on after the campaign. The address now leads to a host that no longer exists (verified, 26 December 2026). No notice of closure and no date was found. Facebook also cut what outside apps could read around 2015 (inference, from general knowledge; not opened). So: the sponsor left, and the material lay in someone else's house.

**Is the need real?** The museum itself was a novelty and proves only delight. The need beneath it: in a survey of 8,000 people only 16% had looked back at more than a quarter of their own pictures in the past year, and 37% said important pictures get lost among the rest (verified, Dead Pixels Society on the Popsa report; Popsa sells photo books, so it has an interest).

**What does the job today.** Apple's Memories and Google Photos make slide shows by themselves for a very large public (inference). They are the serious rival. Walk-in galleries exist and almost nobody uses them: *3D Gallery* for iPhone since 2008, 3 ratings in the United States; *HomePhotoGallery*, none; *Musetory* for Android, 500+ installs (verified, store data). In these you hang the pictures yourself (reported, from their descriptions).

**What is different now.**
- The pictures no longer have to be asked for. The camera roll replaced the Facebook album, and a program on the phone can read it with the owner's leave (inference).
- Choosing, grouping and captioning, which Intel's museum could not do, can be done by a vision model on the phone, at no cost per visit, so no sponsor is needed (inference; general direction well known, not separately checked here).
- One flat picture becomes a space you can look into in under a second on ordinary devices: Apple's SHARP, December 2025, free to download (verified, UploadVR). Its licence for a product was not checked and may forbid it.

**The best argument against it.** It is a wonder for ten minutes, and people may never open it twice. Galleries have been in the stores for eighteen years unnoticed. Apple or Google could add it to Memories in one update. In 2011 people passed it on because it flattered them in public; without the sharing, some of the charm goes.

Scores: people would use it 5, need is real 6, can be built 7, new or different now 6.

## Near misses

- **Ask My Buddy** (2015 on). The best loved useful skill in the store: 644 different reviews, mean 4.6, many from people who live alone or fall. You call out, and chosen people are rung. Not dead: its site is up (verified). It needs those people, and watches and phones now call for help themselves.
- **Facebook M** (2015 to 19 January 2018). People and software did any errand you typed, even "arguing with your cable company", for about 2,000 testers (verified, BuzzFeed News, The Register). The human cost has gone, but Google was testing exactly this in September 2026, letting its assistant phone businesses and wait on hold (reported, TechCrunch headline), and Pine AI sells it (148 ratings, verified). It is being done, not failed.
- **Poncho** (2013 to May 2018). A cat who told you the weather with jokes. "Beloved", but the head said "We weren't able to achieve critical mass" (verified, TechCrunch). Any assistant will now do it when asked.
- **Food Network skill** (to about 2017). According to a reviewer you could ask it for the recipes "on TV right now" and have one sent to your inbox (review of the later Food Network Daily Bite skill): "Bring back the Food network skill. My wife is blind... You've taken away part of her independence" (verified). Narrow: it needs that channel.
- **Chompers** (Gimlet, 2018 on; reviews run to 2023). A two-minute show for brushing teeth; 199 different reviews, mean 4.5; one parent tells of a son's panic when it vanished for a while in February 2021 (verified). It is content, for parents of small children.
- **Have You Seen My**. Remembers where you put your keys if you tell it: "has saved my life". 12 review rows only. An assistant with a memory does it.
- **Short Bedtime Story** (2016 to after 2021; 326 reviews, 4.1 in 2017). A story on request. Assistants now write one when asked.
- **Personal analytics for Facebook** (Wolfram Alpha, 2012 to 2015). Charts of your own life. The desire is now met by yearly round-ups from many services (inference).

## Leads nobody seems to have built (one line each, checked only as said)

- A guard dog that lives in every speaker you own and moves from room to room towards the noise; reviewers ask for it repeatedly. No product seen in six store searches.
- Point the phone at any cooking programme for a few seconds and get the dish being made as a written recipe for what is in your kitchen. Not searched.

## Could not open

- web.archive.org: the connection is reset at once, so no iGoogle directory, botlist, chatbottle or Google Actions pages of the time.
- index.commoncrawl.org: empty replies to thirteen requests over four crawls.
- botlist.co, chatbottle.co, storebot.me: the addresses live but now serve something else. botostore.com: no answer.
- bixby.developer.samsung.com and bixbymarketplace.com: the connection failed (502).
- voicebot.ai, Product Hunt, Kickstarter, Medium, MediaPost, Gizmodo, Android Authority, PhoneArena, Slashdot, Moneyhouse, Galaxus and Digitec: refused (403). VentureBeat: 429. CNN Money: page gone.
- Adweek: list of the 20 fastest-growing Facebook apps, only the first four rows are free.
- skillvet.nms.kcl.ac.uk: 403.
- Chinese search for the "male voice for women living alone" recordings gave nothing usable.

## Counts

Rows coded 1,056: L 432, G 303, A 115, N 72, T 43, B 33, P 30, K? 17, U 7, K 4. Web searches: 25 of 35.

## Sources that carry the story

- https://github.com/ZiliZhu4738/Comprehensive-Alexa-skill-DataSet
- https://github.com/dale3h/alexa-skills-list
- https://www.fortune.com/2018/08/04/amazon-alexa-skill-away-mode/
- https://newatlas.com/kevin-virtual-roommate-speaker-burglars/53199
- https://www.netzwoche.ch/news/2025-08-18/mitipi-ruestet-einbruchschutz-mit-ki-auf
- https://siacinc.org/wp-content/uploads/2022/04/Burglar-Survey-Study-Final-Report.pdf
- https://gradium.ai/blog/gradium-releases-phonon
- https://digiday.com/media/all-about-me/
- https://www.unit9.com/project/the-museum-of-me
- https://thenextweb.com/news/impressive-intel-turns-your-facebook-account-into-a-museum-piece
- https://uploadvr.com/apple-sharp-open-source-on-device-gaussian-splatting
- https://thedeadpixelssociety.com/popsa-research-reveals-most-smartphone-photos-are-never-revisited/
