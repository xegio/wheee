# Census: Kickstarter and Indiegogo, 2010 to 2023

By the researcher, 26 December 2026. Tags: **verified** (the source was opened and says so), **reported** (a secondary source or a search result says so), **inference** (the researcher's reasoning), **unchecked** (general knowledge).

## In short

The register was obtained almost whole: 453,986 Kickstarter projects launched before 2024, and 45,264 Indiegogo projects. 1,441 rows were judged. One candidate came out: **the alarm that moves with your morning**. It is real, wanted and repeatedly dead, but five close copies and three near ones appeared in 2025 and 2026, and none has more than 33 ratings. It should be held with doubt.

## What was obtained, and from where

- **Kickstarter** (verified): ten monthly crawls by Web Robots, https://webrobots.io/kickstarter-datasets/ : October 2014, October 2015, June 2016, June 2017, June 2018, June 2019, December 2020, June 2022, December 2023, December 2024. Merged by project number: 453,986 projects, successful, failed and cancelled. For each project the largest number of backers seen was kept. 2,900 rows (the October 2015 file) could not be parsed for want of a category field. The December 2023 file held only 24,912 rows. A crawl misses some projects, so the whole is nearly complete, not complete.
- **Indiegogo** (verified): four crawls, June 2019, December 2020, June 2022, December 2023, https://webrobots.io/indiegogo-dataset/ : 45,264 projects. This is a part only. Crawls sampled before March 2019 are closed to the public. Indiegogo files carry money, not backers. Campaigns from before 2019 that had left the site's lists are missing, among them Jibo and Healbe (checked by word search for Jibo; Healbe unchecked).

## How rows were chosen

- **A.** All projects in Kickstarter's apps, software and web categories (19,607), sorted by backers: the first 330, no filter.
- **B.** The same list from 331 to 833, less courses, social networks, marketplaces, games and religious apps by a word filter. Each remaining row was read.
- **C.** Gadgets, hardware, wearables, robots, sound, camera and product design, kept if the words point to software or sensing and not to cables, stands, bags and the like: the 580 with the most backers. The word filter is crude and can have dropped a good row.
- **D.** Indiegogo's gadget and wellness categories, same filter, the 200 that raised most.
- **E.** Word searches over all 453,986 projects for about twenty common wishes, failed projects included.

The code X was added for objects whose value is not software. Codes are judgements from the row's own words.

## What the register says as a whole

- (verified, own count) Books and courses on programming, social networks and physical objects fill most of the top of the lists. Among the 330 most-backed apps, few are a thing one ordinary person uses alone, and most of those that are still have a living equal.
- (verified, own count by word search, design and technology only) Large wishes by backers: posture and back pain, 124 projects and 105,174 backers, though much of that is stands and chairs; snoring, 20 projects and 14,868 backers.
- (verified, own count) Wishes that are common in talk were hardly funded: help with names and faces, 1 project, 9 backers; plain-language terms and conditions, 3 small failures with 27 backers; walking home safely, 4 projects, 18 backers. A failed campaign often shows bad promotion, not absence of need (inference).

## Candidate 1. The alarm that moves with your morning (tried but failed)

**What it is.** You tell it when you must be somewhere, or what would change your morning. While you sleep it looks at the roads, the trains, the weather and your calendar, and rings earlier when it must and later when it can.

**An ordinary day.** You go to bed with the alarm at 6:45. At five the first meeting is cancelled, and you are let sleep until 7:40. On Thursday there is ice, so it rings at 6:20 and says "Ice on the car. Twenty minutes early." Nothing to write down and no list.

**Who tried, when, what happened.**
- **The Smart Alarm**, iPhone, December 2009, $1.99. It asked local weather services and rang earlier for heavy snow. (verified, TechCrunch, 2 December 2009: "too clever to not mention")
- **Winter Wake-Up**, by the agency Boondoggle, free, about winter 2011 to 2012. You said how much earlier to ring after snow or frost. (verified, NBC News; the date is an inference from the page's picture address). CBS Philadelphia, Trendhunter, Springwise, tek.no and PhoneArena wrote about it (reported, search results). No download count was found. Its record in Apple's public lookup, if number 361241944 is indeed its number, returns nothing now, so it is gone from the American store (inference).
- **Traffic Alarm Clock Free**, iPhone. Still in search results, but Apple's lookup for its number (503700751) returns nothing, so it is gone from the American store (inference).
- **Bonjour**, by the French firm Holi, autumn 2016. A bedside clock you spoke to. It promised to wake you "earlier if there is going to be heavy traffic on their commute", and to obey "Wake me up tomorrow at 7am if the weather is good, if not let me sleep." (verified, New Atlas, October 2016). **5,576 backers on Kickstarter, and about $954,000 shown on Indiegogo's page** (verified, register; the Indiegogo figure may include the Kickstarter money).
- **Calarm**, iPhone, 2012, still updated in April 2026: wakes you before the first event in your calendar. 13 American ratings, 2.8 stars. (verified, Apple lookup)

**Why it failed.**
- Bonjour, in the maker's words: "Due to a lack of financial resources, the company has to cease its activity." The servers would be "switched off in February owing to lack of money." (verified, The Ambient). Earlier it had told backers that it could neither fill orders nor refund, and that just under 300 clocks sold since would pay for 130 backers' orders. Clocks that did arrive lost their servers: "the smart dumb clock is now even dumber." (verified, The Ambient). So the clock died of making hardware and paying for servers, not of people not wanting it (inference). But 5,576 people paid for a talking clock with many functions. How many wanted the moving alarm is not known.
- The phone apps had another trouble. Before iOS 26 an alarm from anyone but Apple could be silenced by Focus, had "no option for an alert that can't be missed", and could "fail to trigger if the iPhone restarted or if the app updated." (verified, MacRumors, 11 June 2025). An alarm you cannot trust is no alarm. That this is why they stayed small is an inference.

**Is the need real.** 5,576 paid backers; wide press for each attempt over 17 years; the same thing built again and again. No survey was found, and no count of people who asked for it. That is thin.

**What does it today.** (verified, Apple lookup, 26 December 2026, American ratings)
- Mosey (July 2026), moves with traffic: 1 rating.
- Wake If (December 2026), moves with snow, frost, rain, surf, air: 1 rating.
- Alora Wake (June 2026), weather, commute and sleep: 13 ratings.
- EarlyOtter (May 2026), first calendar event less travel: 1 rating.
- Wedo Alarm (November 2025), weather: 1 rating.
- WakeFold (November 2026), Always On Time (December 2026) and OnTimer (March 2026, 33 ratings) are close by.
- Apple's own alarm: the articles found on iOS 27 describe a separate alarm volume (verified, 9to5Mac, 23 November 2026) and nothing that moves the alarm. That Apple has no such thing is an inference from what was found, not proved.
- An assistant can set an alarm when asked. Whether any can watch the night and move it was not checked.
- Android stores were not counted.

**What is different now.** Since iOS 26 (autumn 2025), any app may set a real alarm, with "alerts that always activate even if Silent mode or a Focus mode is enabled", on the lock screen and the watch (verified, MacRumors; Apple's own questions-and-answers page: "AlarmKit alarms can break through all focus modes"). That removes the reason not to trust the phone apps. And no clock or paid server is needed, which is what killed Bonjour (inference).

**What is not solved.** The iPhone still does not promise to run an app at night. Apple's engineer: AlarmKit "is designed for user-scheduled alarms and timers rather than instant remote triggers" (verified, Apple developer forum). Wake If's way round is sound: the earlier alarm is always set, and the app moves it later only if it gets to run and the reading is clear (verified, its store text). The person is never late, but is sometimes woken early for nothing.

**The best argument against.** Android has let any app set exact alarms for years (unchecked), and no moving alarm became large there as far as this researcher knows (unchecked). If trust in the alarm were the only obstacle, one should have. Five close iPhone copies in 13 months, four of them with one rating each and the other with 13, looks like a thing that makers love and sleepers do not look for. Most people's mornings are also fixed by habit, school and shifts; the alarm that changes itself may bring worry, not rest. It gives a benefit perhaps ten mornings a year. And if it proves good, Apple or Google can add it in one summer.

**Scores.** People would use it 5. Need is real 5. New or different now 5. Can be built 8.

## Near misses

- **SkyGuru: a pilot's voice for the anxious flyer.** Explains each noise and bump as it happens. Android version, 2017, 167 backers (verified, register). It is alive, free, updated 22 December 2026, with 15 American, 2 British, 5 German and 89 Russian ratings (verified, Apple lookup). A fine thing for its users, but no change was found that explains why it would now spread.
- **Here Active Listening.** 2,855 backers, $635,189 (verified, register). Choose which sounds reach your ears. Already judged in postmortems.md.
- **Kapture.** 1,228 backers (verified, register). Tap, and the last sixty seconds are saved. A buyer's review found the clips went through the firm's own servers, a battery of 12 hours and an app that broke clips, and yet he was still a fan (verified, The Fonecast, December 2015). The phone version, Heard (2013), is still sold and has 25 ratings at 3.2 (verified, Apple lookup). Already judged in near-misses/what-did-they-just-say.md. These figures can be added there.
- **PIVOTtheWorld.** 228 backers. Hold up the phone and see the street as it was. Museum of London's Streetmuseum (2010) had wide press (reported). It needs an archive for every city, and most towns have none that is placed on a map. Not dug further.
- **EyeQue.** Measure your own glasses at home. Alive: 1,322 Trustpilot reviews, 4.3 (verified), and it needs a gadget.
- **Posture trainers.** UPRIGHT GO had 13,350 backers and is alive with 3,942 ratings (verified). It is a nag.

## Never done, one line each (no search was made to prove it)

- An alarm that, before you sleep, tells you how sure it is: "seven in ten that I can let you sleep till eight".
- Glasses that blank advertising in the street, only for you. 2,030 people backed glasses that darken screens. Needs glasses that few own.

## What could not be opened

- Kickstarter's own discover pages and Indiegogo: refused (403). Not tried again.
- The Internet Archive: no connection.
- Web Robots' Indiegogo files before March 2019: access denied. Kickstarter zip file for 2023-12-14 at one address: denied; the listed address worked.
- Kicktraq answered, but was not used, since the crawls were better.
- Apple's store search service refused (403) after one call. Its lookup by number worked and was used.
- The page-reading allowance, shared with other researchers, ran out several times. So GearBrain's article on Bonjour, the Indiegogo page of Bonjour, and the app count for SkyGuru were not read.

## Honest counts

1,441 rows judged of about 499,000 in the register. About 35 products with K? were looked at closer; most were settled by reasoning, not by opening a page (ledger, part F). Only Bonjour, SkyGuru, EyeQue, Kapture and Here Active Listening were followed on the web. The asked-for eight deep digs were not reached. Kickstarter gadgets below about 1,268 backers and apps below about 108 backers were not read, except through word searches. Languages: English; a few rows in French, German, Spanish and Japanese were read as they stood, but no search was made in them. 19 web searches.
