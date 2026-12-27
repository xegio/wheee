# What a person may now pull out about themselves (2024 to 2026), and what could be made of it

By the researcher, 27 December 2026.

Tags: **verified** = the source was opened and says so. **reported** = a secondary source, a listing or a search result says so. **inference** = the researcher's own reasoning.

## Part 1. The register

How it was read. The registers below were fetched whole as files. Holdings and rows looked at:

- Google Data Portability API: release notes, 7 dated entries, all read; its page of permissions, 65 permissions, all read. **verified** https://developers.google.com/data-portability/docs/release-notes , https://developers.google.com/data-portability/user-guide/scopes
- Google Health API (the successor of the Fitbit interface): 13 dated entries from March to December 2026, all read. **verified** https://developers.google.com/health/release-notes
- Apple HealthKit, list of changes 2023 to 2026: 5 entries, all read. **verified** https://developer.apple.com/documentation/updates/healthkit
- Apple FinanceKit, overview only. **verified** https://developer.apple.com/documentation/financekit
- Apple Account Data Transfer, page read in full. **verified** https://developer.apple.com/support/account-data-transfer-api
- Android Health Connect library, release notes 2025 and 2026, searched by word. **verified** https://developer.android.com/jetpack/androidx/releases/health-connect
- Amazon Data Portability: names of all permissions in categories 1 to 3 (about 60), fields of two of them. **verified** https://developer.amazon.com/docs/amazon-data-portability/available-scopes.html
- TikTok Data Portability, start page. **verified** https://developers.tiktok.com/doc/data-portability-api-get-started
- LinkedIn Member Data Portability, page read in full. **verified** https://learn.microsoft.com/en-us/linkedin/dma/member-data-portability/member-data-portability-member/
- Tesla Fleet interface, announcements 2024 to 2026: 22 entries, all read. **verified** https://developer.tesla.com/docs/fleet-api/announcements
- Smartcar (one interface for many makes), changelog: about 15 entries of late 2026 read, the older ones not. **verified** https://smartcar.com/docs/changelog
- Strava changelog 2018 to 2026, all read. **verified** https://developers.strava.com/docs/changelog/
- Home Assistant, the open household hub: the release notes of 27 months (October 2024 to December 2026) fetched, the lists of new connections up to about August 2026 read, about 190 rows; its register holds 1,598 connections. It is the best list of which household things a stranger's program can now read. **verified** https://www.home-assistant.io/integrations/
- GitHub, projects that use BMW's owner stream: 64, first 23 read. **verified**
- Could not be opened: Booking.com's portability page (404), BMW's portal (needs a script to show), Enable Banking's changelog (404), Oura's (empty without a script), Meta's subpages (not tried).

### Rows that touch an ordinary day

Format: date; name; what a program can do now; device; limit.

1. 2025-02-20; Google portability, repeated access; read a person's store again every 24 hours for 30 or 180 days, where before it was one copy; any; EEA, UK in part, Switzerland (list of countries on Google's help page not opened). verified
2. 2025-02-20; time filter; ask only for the new part of "my activity" and Chrome history. verified
3. Google: search activity (every search typed, dated). verified
4. Google: YouTube activity (watched and searched). verified
5. Google: Maps activity (places looked up). verified
6. Google: Chrome history; bookmarks; reading list. verified
7. Google: Chrome dictionary, "words you added to Chrome's dictionary". verified
8. Google: saved places, collections, pinned trips. verified
9. Google: films marked as watched, thumbs given. verified
10. Google: Play installs, with devices. verified
11. Google: food orders and reservations. verified
12. Google: own YouTube comments, live chats, posts. verified
13. Google: YouTube music library and uploads. verified
14. Google: saved progress of YouTube's small games. verified
15. TikTok: activity, posts, direct messages; "ongoing" permission, but each call returns the whole store again. verified
16. LinkedIn: everything done since consent, for the last 28 days, and a full copy; EEA and Switzerland. verified
17. Amazon: physical and digital orders, returns, search history, basket, questions put to its shopping assistant. verified
18. Amazon: Kindle activity ("interaction and usage patterns"). verified
19. Amazon: Echo camera events, smart home activity, reminders. verified
20. Amazon: Fire TV interactions. verified
21. Apple: App Store use only; EU, UK and Japan (Japan and UK are new since the project's last look). verified
22. 2026-03-24; Google Health API; heart rate, sleep stages, steps in fine grain, with a message pushed at each new record. verified
23. 2026-05-26; ECG traces, irregular rhythm notices, blood sugar, food log. verified
24. 2026-08-17; moods, symptoms, periods (write only). verified
25. 2026-10-01; raw skin temperature (preview). verified
26. 2026-12-03; stride length, bounce, cadence, sudden-high-pulse notices, mindfulness sessions (preview). verified
27. 2026-12-10; how the Google store passes to Health Connect and Apple's store. verified
28. 2025-06; Apple Health: medicines a person takes, and the time each dose was logged. verified
29. 2025-06; workouts started and measured from the iPhone alone. verified
30. 2026-06; heart and power zones; menopause state. verified
31. 2024-06; states of mind, effort scores. verified
32. 2024-09; depth and water temperature. verified
33. 2025-04-09; Android Health Connect: doctors' records (FHIR) read and written with permission; experimental. verified
34. 2025-07 to 2025-10; Health Connect: mindfulness, activity intensity. verified
35. Apple FinanceKit: Apple Card, Apple Cash and the orders in Wallet, on the device; only an organisation may ask, Apple approves each program. verified
36. 2025-09-12; European Data Act: the user of a connected product may have its data, and may have it sent to a third party. reported (Commission's page in search results)
37. 2025-09 on; BMW and Mini: free live stream of the car's values to the owner. 64 open projects use it, the largest with 396 stars, nearly all for the home hub. verified
38. 2026-12-01; Volkswagen, Audi, Skoda, Cupra, Seat in Europe: owner signs in with the brand's account and shares through a middleman. verified
39. 2024-08-15; Tesla: self-service live stream; paid since 2025-01-01. verified
40. 2025-12-12; Tesla: miles driven by the car itself. verified
41. 2026-11-11; Tesla: service visits, the work done and its cost; last known values without waking the car. verified
42. 2026-12-08; Jaguar and Land Rover closed to the middleman: doors shut too. verified
43. 2025-08; Volvo: place, battery, doors. verified
44. 2025-01; Powerfox: electricity, water, gas and heat read from the meter. verified
45. 2025-03; IOmeter: German meter read locally. verified
46. 2025-10; Japanese smart meters (route B) in near real time. verified
47. 2026-05; French Linky meter through a small plug. verified
48. 2026-05; Dutch and Belgian P1 port by one more cheap reader. verified
49. 2026-07; energieleser: electricity, gas, water and heat, locally. verified
50. 2025-12; Anglian Water smart water meter. verified
51. 2024-10; Duke Energy; 2025-03 to 2025-05 National Grid and others in the United States. verified
52. 2025-10; Droplet: water use of the whole house in real time. verified
53. 2025-05; Miele: washing machines, ovens and more. verified
54. 2024-11; LG appliances, from LG itself; energy use of each appliance 2025-10. verified
55. 2025-05; Bosch, Siemens, Neff, Gaggenau and others through one door. verified
56. 2026-03; Liebherr fridges and freezers. verified
57. 2024-12; Acaia coffee scales. 2025-06, 2025-09, 2026-07 three makes of meat thermometer without the maker's app. verified
58. 2025-03 and 2025-06; two makes of rocking cradle. 2026-08 a baby monitor. verified
59. 2025-07; PlayStation: what is being played. 2025-11 Nintendo play time. verified
60. 2024-10; New York Times games: progress. 2026-04 Chess.com and Lichess. verified
61. 2025-06; Echo devices as things a home program can command. verified
62. 2025-09; Sleep as Android: phases and alarms passed to other programs. verified
63. 2026-01; pet trackers. verified
64. 2026-11-02; Strava: "with pet" and other tags; 2026-05-21 sets and weights; 2026-09-01 clubs removed. verified
65. 2025-07-30; the United States' health records push: named firms promise one sign-in for all records. reported https://www.cms.gov/newsroom/press-releases/white-house-tech-leaders-commit-create-patient-centric-healthcare-ecosystem
66. Supermarket receipts line by line: no official door found; open code reads Lidl Plus and several Norwegian chains through the shops' own private addresses. reported

What the register shows (inference): the doors that opened for everybody's whole life are few: what you searched, what you watched, what you looked up on the map, what you bought, what your watch measured. The doors on household things opened wide, but nearly all who went through them are owners of a home hub. In 2025 and 2026 I found almost no program for ordinary people behind Google's continuous door: ten projects on GitHub, the best with 1 star.

## Part 2. Ideas written down before sieving

From what you searched (rows 1 to 6)
1. **You never found it**: your old searches that failed, tried again tonight, and answered.
2. The question you once asked: each morning one question you typed years ago; do you know the answer now?
3. The twenty things you always look up, printed on one sheet for the fridge.
4. The word you always look up: it is taught to you once, on the day of the tenth look-up.
5. A thing you wanted that did not exist when you searched for it, and now does.
6. The places you looked at four times on the map and never went to: one, on a free Saturday.
7. The house you kept looking at: what became of it.
8. The words you added to the spelling dictionary: your private words, as a small book.
From what you watched (rows 4, 9, 13, 15)
9. **Your evening, ten years ago**: the television plays the very videos you watched on this night ten years ago, in order.
10. The same, with what you searched that night as captions between the clips.
11. The channels you loved that fell silent: what became of the people.
12. The songs you wore out, given back when they have rested.
13. The video you half remember, found by what was said in it.
14. All the cooking clips you watched, and the one that fits tonight.
15. Your unfinished small games, picked up where you left them.
From what you bought (rows 11, 17, 35, 66)
16. **What you used to cook**: at five o'clock, one dinner that you plainly used to make and have not made for a year.
17. The taste of 2019: a week of eating exactly as you did then.
18. The bank statement as a diary: "nine years ago tonight, Trattoria Roma, then a taxi at 00:40".
19. The price you paid last time, shown at the shelf.
20. The takeaway you always order, cooked at home, from your own orders.
21. The present you gave each person, by year.
22. The book you bought and never opened, offered on the evening you finish another.
From the body (rows 22 to 34)
23. The hour your body is quickest, as a colour on the clock face.
24. Your doctor's papers read as a story of your body from birth.
25. The laboratory values that are normal for you and not for the crowd.
26. Your own inside: scans you own, as a body you can turn.
27. Your pills against the food on the plate, at the plate.
28. The sound of your own bedroom, kept from one good night and played in the hotel.
29. Your bounce and stride as a drum part.
30. The moment of sudden high pulse: what was playing, who rang.
From the car (rows 37 to 43)
31. The podcast that goes on in the kitchen when the car door shuts.
32. The drive you just made, as a short film from street pictures.
33. The very minute to leave, from your own two thousand drives.
34. The empty seat: when each person last rode beside you.
35. Every service your car ever had, read before the garage quotes.
From the home (rows 44 to 63)
36. **The house goes quiet**: the live meter is a chord in your ears, and each thing you switch off takes one note away.
37. The house you hear from far off: your own fridge, stairs and boiler as a sleep sound when you travel.
38. How long your house keeps its warmth, in hours, as one number.
39. The wash that ends when the film ends.
40. The dinner that tells the oven's story: the bread clock.
41. The street's kettle: when the whole street makes tea.
42. The dishwasher's song in the key of the radio.
43. The hot shower measured by one song.
44. The empty house at three in the afternoon: what it does when nobody is there.
45. The coffee you made on your best mornings.
Two doors joined
46. Search and purchase: what you looked for longest and then bought, and whether you still have it.
47. Map and photographs: places you looked up that turned out to matter.
48. Watch history and heart: the ten minutes of film that moved you.

## Part 3. The sieve

- 2, 3, 4, 8: a list to read once, or a quiz; 3 answers a pain of one second.
- 5: folded into 1. 6: a list, and an assistant with the map history does it if asked. 7, 11: near "News of your old life" and "Tell me how it ended", both judged.
- 9, 10: exists in small. "memory-lane" (GitHub, 30 October 2026, 1 star): "See what you watched and said on YouTube, years ago. Import your Google Takeout and browse your old comments, live chats and watch history" (**reported**: search entry; the page could not be opened). And the platform moved in: YouTube Recap 2026, 1 December 2026, has a "multi-year scrapbook" that looks back up to six years (**verified**, https://androidcentral.com/apps-software/youtube/youtube-recap-2026-is-here-with-six-years-of-viewing-history-and-new-trivia). The nightly replay in order was not found, but the maker can do it in a week and has shown that it wants the nostalgia. Dropped.
- 12: music services have such lists (from memory, not checked). 13: closed earlier ("find it again across all you saw").
- 14, 20: many recipe collectors. 15: tiny.
- 17: a stunt. 18: near "An ordinary chat from years ago" and "This hour, before", both weak; money is a dry diary and a divorce is in it. 19: a tracker. 21, 22: records. 
- 23, 25, 27: health crowd, or an assistant. 24: large assistants read records when asked. 26: not most people. 28 and 37: a few nights a year. 29, 30, 48: near "What your heart knew".
- 31: needs no car data; a phone's own hand-over is close. 32: once. 33: maps do it. 34: sad. 35: a trade.
- 36: the best of the home group and a true delight, but for one evening, since after the hunt the house is quiet; and it needs a live meter reader, which few have. 38: exists as energy tools (inference). 39 to 45: small, or need hardware.

Taken to a search: 1, 9, 16, and 36 on GitHub only (0 projects for "smart meter sonification").

## Part 4. What is left

### A. You never found it (never done)

**What it is.** You hand it your own search history once. It finds the times you plainly failed: eleven wordings in twenty minutes and then nothing opened, the same odd phrase again in another year. It solves what it can with today's means and gives you one a day: "In March 2016 you tried nine times to find a film with a boy, a lighthouse and a red kite. I think it is this one." When you fail at a search this week, it does not need to be told.

**Where it comes from.** The store: rows 1 to 3. The search file holds "Searched for ..." and "Visited ..." with the time (**verified**, https://developers.google.com/data-portability/schema-reference/my_activity), so a string of wordings with no page opened can be seen by a program. Everywhere, a person can fetch the file with Takeout; in the EEA states listed, Switzerland and the United Kingdom a program may read it anew every 24 hours for 30 or 180 days (**verified**, https://support.google.com/accounts/answer/14452558?hl=en and the release notes). Rule for outsiders: "Before releasing your app, it must be approved by Google." (**verified**, https://developers.google.com/data-portability/user-guide/introduction). Apple's and a browser's own history are poorer.
The second ability: naming a thing from a vague and partly false memory. In the 2025 test of the American standards institute's text retrieval meeting the best system scored 0.66 (NDCG at 10), the plain word-search baselines 0.08 to 0.12 (**verified**, table 1, https://arxiv.org/pdf/2601.20671). Limits: 622 questions, 300 of them written by a machine, answers all in Wikipedia; a real old search is four words and not a paragraph, which is harder.

**Record of use.**
- People ask strangers for exactly this. One English forum, "tip of my tongue": 843,493 posts from 2017 to 2020; of 793,226 kept, 291,741 were marked solved and 143,974 open; "only about half of the requests were solved in 2020", removed posts apart; the number of posts rose each year (**verified**, read in full, https://pure.uva.nl/ws/files/137531440/3488560.3498421.pdf). It does not show how many of them had searched first, nor that they would hand over a history.
- "For over 20 years, I've been Googling variations of the phrase 'giant babies, tiny adults' in search of a TV series I loved in the 90s. I've never been able to track it down." A journalist, quoted at the start of 2024. "nothing I typed up on Google yielded any close results. But GPT got it on the first attempt." "There was a game [that's] been bothering me for years." (**verified**, https://www.foxnews.com/media/chatgpt-name-childhood-movie-game-toy-tip-tongue-memory-restored)
- Failed searches in a search engine's own records: of 3,000 long sessions, chosen for being long and on one subject, judges called 36% struggling; under half of those succeeded and over 15% failed outright (**verified**, https://microsoft.com/en-us/research/wp-content/uploads/2016/02/HassanWSDM14.pdf, main parts read). It is old, from one engine, about long sessions only, and it gives no number of failures per person.
- People who open their old search record for the first time are said to be amused by it for an evening (reported, by a car site of May 2026, no count).
- Nobody was found asking for this very thing. That is the same hole as in every candidate of the project.

**What exists.** Not found: Apple's store (some of the queries, it refused most), Google Play (first page of three queries), GitHub (nine wordings), Hacker News (six), the web in English and Japanese, and a search aimed at browser add-ons. Neighbours:
- Tools that search or chart your history: chrome-history-explorer 4 stars, google-search-atlas 1 star (August 2026), forgot.ly 2 users, Search Memo 13 users (**verified** counts). They find pages you did open; none looks for what you did not find.
- Google holds the forward half. Its patent "Autonomously providing search results post-facto", continued in 2026, keeps a question that had no good answer and comes back with one (reported, https://www.searchenginejournal.com/googles-patent-on-autonomous-search-results/572216/). "Information agents" came on 12 June 2026 to its dearest plan, on being told "keep me updated on" or "alert me when" (**verified**, 9to5google.com). Both look forward, and the product must be asked. Neither goes back through the years.
- Google's assistant may read a person's searches since 2026, "excluding Europe" on 14 April 2026 (**verified**, 9to5google.com); later changes not checked. A person who thought of it could ask it "what did I search for and never find?". Nobody can ask about a search that he has forgotten making, but the question itself is one sentence (inference).

**Why never.** Until about 2023 a machine could not solve what the search had failed at, so there was nothing to come back with. The search firm could have done it but does not like to show people how much it keeps (inference). The history has been in one's own hands for years; the solving is what is new.

**Second week.** It gives one a day and not all at once, and new failures come in by themselves. How many good ones a person's history holds is not known; it could be ten or three hundred. This is the first thing to measure, and it can be measured in an afternoon on ten people's files.

**Hardest arguments against.** (1) The happy cases are films, songs, toys and books; most failed searches are dull (a form, a fault, a price) and long dead. (2) Failure is hard to see: a string of wordings may be curiosity, or the answer stood on the results page. A wrong "you never found it" is tiresome. (3) Accounts made since June 2020 wipe searches after 18 months by default (**verified**, https://9to5google.com/2020/06/24/google-auto-delete-history/), so the young have little. (4) It asks for the most private file a person has, and in it are illnesses and fears; it must work on the person's own machine and leave everything but things, films, songs and places alone. (5) Fetching the file takes a dozen presses and a wait, before any joy. (6) After the first two weeks it may be a delight that is over. (7) The search firm could add the backward half in a month.

Marks: new 6, use 4, build 7.

### B. What you used to cook (never done, weaker)

**What it is.** At five in the afternoon the phone shows one dinner and no more: "Creamed mushrooms on toast. You bought for it nine times in 2023, and not since March last year." It works it out from years of your own shopping; you type nothing and keep nothing.

**Record of use.** Of 5,000 American adults, 86% eat "the same meals over and over at least some of the time" (**verified**, a meal-box firm's survey of 2025, https://www.hellofresh.com/eat/reports/stateofhomecooking; it has an interest). People say the good ones slip their mind: "I just always forget it's an option!"; "I have it probably twice a year; it just rarely occurs to me to make it" (**verified**, https://www.buzzfeed.com/hannahloewentheil/overlooked-home-cooked-meals, copied from a forum, no counts). A meal-planning firm's first advice for a rut is "Look back at past meal plans" (**verified**, https://www.plantoeat.com/blog/2026/07/4-ways-to-get-out-of-a-meal-planning-rut/), and a mother wrote down every dinner for a year to have such a list (**verified**, aol.com). None of this shows that people want it worked out from receipts.

**What exists.** Cooklist (since July 2018, 11,425 ratings in the United States) reads past and future purchases from about 80 chains and offers new recipes for what is in the cupboard; its reviews complain of broken shop connections (**verified**, store entry and 28 reviews). Tesco began in 2026 to give shoppers a planner that uses their loyalty-card purchases to suggest recipes (**verified**, https://thecooldown.com/green-tech/tesco-ai-meal-planner-clubcard-suggestions). DinnerCue and Yes Chef (0 ratings) read a receipt and suggest. None found that brings back your own lapsed dishes: web searches in English and German, GitHub, a few store queries.

**How an outsider reaches it.** Weakly. Tesco lets a customer fetch every item of every trip, within 48 hours (**verified**, https://www.bristol.ac.uk/media-library/sites/alspac/documents/participants/Clubcard_Data_Instructions.pdf). In America Cooklist shows that it can be done through the customer's own shop accounts, with outages. Lidl, Albert Heijn and the Norwegian chains only through the shops' private addresses. Discounters and markets not at all.

**Hardest arguments against.** The shops own the data and have begun; Tesco or Instacart can do this with one more sentence, and their assistants may already answer it when asked. Onions, mince and tins do not say which dish. The dropped dish was often dropped for a reason: the child refused it, the marriage ended. A person can also scroll through his own photographs of plates. And it is a suggestion for dinner, of which there are hundreds.

Marks: new 5, use 4, build 4.

### Not handed back but worth a line
"The house goes quiet" (36): the live meter as a chord that thins out as you switch things off. A true evening's pleasure, no copy on GitHub in one query, and home readers for the German, Dutch, Belgian, French and Japanese meters are in rows 44 to 49. It ends when the house is quiet.

## Limits
- 23 web searches used. No page was opened with the shared page tool; everything was fetched as a file.
- Refused or empty: Tesco's own portability page (403), Associated Press on dinner fatigue (403), Mumsnet (403), Mozilla's add-on pages, Google Patents, "Struggling and Success in Web Search" (403, abstract only), Apple's store search for most queries, one GitHub readme. Google Play searched on the first page only.
- The British and European law texts, the American health rules and the bank interfaces were read only as search results. No idea leans on them.
- The number of failed searches in a real person's history: nothing found.
