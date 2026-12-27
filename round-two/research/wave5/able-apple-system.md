# Wave five: what became possible on Apple's platforms, 2025 and 2026 (no sound, no camera)

Written by the researcher, 27 December 2026. Tags: **verified** (the source was opened and says so), **reported** (a secondary source says so), **inference** (own reasoning).

Result in one line: two candidates, both weak on proof of use. One is "never done" and rests on an ability three months old that few carriers offer (the bedside phone). One is "tried but failed" and already has a ten-day-old copy in Japan (the purse that gets lighter).

## 1. The registers, how large they are, how much was read

| Register | Size | Read |
|---|---|---|
| Maker's "documentation updates", front page for the 27 releases | 1 page, 14 sections | all (verified) |
| Its pages per framework | about 75 | 47 fetched; entries of 2025, 2026 and late 2024 read on all but the longest page, where lines were cut at 420 characters (verified) |
| Release notes: iOS 18.2, 18.4, 26 to 26.6, 27, 27.2, 27.3, 27.4 beta; watchOS 26, 27; macOS 26, 27; tvOS 27 | 18 documents | "new features" entries, first 700 characters of each, developer-tool sections skipped (verified) |
| Session list of WWDC26 | 138 | titles all; 11 transcripts fetched, 1 read almost whole, 1 in large part, the others through every sentence with "new", "now" or "27" (verified) |
| Session list of WWDC25 | 122 | titles all; 5 transcripts fetched, read the same way (verified) |
| "New in iOS 27, 27.2, 27.3" for the Shortcuts app | 1 page, about 60 changes | all (verified) |
| Framework pages for new frameworks | about 65 | opened by script; about 25 read (verified) |

Not opened or not usable: the tvOS "what's new" page (needs scripts), the reference pages of two single interfaces (404), the maker's complete list of 250 features (address not found), transcripts of about 240 sessions. App pages on the store's website refused (429), so store facts come from the store's lookup interface. That interface also refused 22 of my 43 searches (403), among them all German ones. **So the store search in German was not done, and the Japanese one only in part.**

## 2. Rows: new abilities an outside developer can use and that touch an ordinary day

All verified from the maker's own pages unless marked. "EU" means that customers must be in the European Union with an EU account.

1. Sept 2025, iOS 26. AlarmKit: any app may set alarms and countdowns that override silent mode and focus. One-time, weekly or countdown; permission asked. Cannot be started reliably by a server while the app sleeps (reported by one developer on the maker's forum, unanswered).
2. iOS 26. A Live Activity can be scheduled to begin at a set time.
3. iOS 26. Live Activities appear in the Mac menu bar and in every CarPlay car.
4. iOS 26. Small widgets appear in every CarPlay car.
5. iOS 26. Widgets can be reloaded by push.
6. watchOS 26. Controls from outside apps on the watch and in the Mac's control centre.
7. watchOS 26. RelevanceKit: a widget appears at a place, a time, home, work, commute, sleep, workout, headphones on.
8. iOS 26. On-device language model for apps, free, no network, 4,096 tokens.
9. Feb 2026, iOS 26.4. Better on-device model, fewer false refusals.
10. June 2026, iOS 27. The model takes pictures as well as text.
11. iOS 27. The large model on the maker's servers is free for makers with fewer than 2 million first downloads.
12. watchOS 27. The same model and picture understanding on the watch.
13. iOS 27. Any other model through one interface; Core AI runs own models on the device.
14. iOS 27. A model may search the app's own index in plain language.
15. iOS 27. Use of the neural processor in the background, by special entitlement.
16. iOS 26. Long jobs go on after the app is left, with visible progress.
17. iOS 27. An action of an app may run for longer than 30 seconds in the background.
18. iOS 26. Actions answer with small interactive cards outside the app.
19. iOS 26. Visual search on any screenshot or through the camera can show results from outside apps. macOS from 27.
20. iOS 27. Siri acts on what an app shows on screen, by fixed kinds of content.
21. Dec 2026, iOS 27.3. Siri may use custom actions of apps. Developer preview: "unavailable" for apps in the store.
22. Dec 2026. Video apps can be asked by Siri.
23. iOS 27. Media apps can answer spoken requests for sound.
24. iOS 27. A button in a widget can open another app or run any shortcut the person picks. The widget does not learn which.
25. iOS 27. An action can be undone, cancelled, and asks before touching shared things.
26. iOS 27, Shortcuts. **A notification from a chosen app can start a shortcut and hand over its title, subtitle and text.**
27. iOS 27, Shortcuts. A saved screenshot can start a shortcut.
28. iOS 27, Shortcuts. A keyboard being connected can start one.
29. iOS 27, Shortcuts. Automations live inside shortcuts and can be shared by link; they arrive switched off (second part reported).
30. iOS 27, Shortcuts. Values kept between runs and synced.
31. iOS 27, Shortcuts. "Get What's On Screen" gives structured content; "Get Selected Text".
32. iOS 27, Shortcuts. A shortcut is written from a spoken or typed description.
33. iOS 27.2, Shortcuts. Closing an app starts a shortcut that knows which app was closed.
34. iOS 27.2, Shortcuts. Opening or closing the folding iPhone starts a shortcut.
35. iOS 27, Shortcuts. Tapback, mark as read, delete a message, find by sender, send to a group.
36. iOS 27, Shortcuts. Volume of alarms and of system sounds can be set separately.
37. iOS 27.1. The hinge of iPhone Duo gives its angle to apps.
38. iOS 27.1. The outer screen of iPhone Duo can show something to the person being filmed.
39. iOS 27. The Dynamic Island stays visible in landscape.
40. iOS 27. A tall, extra large widget on iPhone, iPad and Mac.
41. iOS 27. **iPhone quick switch, sold as iPhone Handoff: one number on two iPhones, moves to the one you unlock. An app can be woken when it moves.**
42. iOS 27. Wallet passes with a poster picture, new barcodes and own actions.
43. iOS 27. Handwriting recognition for apps in 29 languages, on every device; search in ink.
44. iOS 27. Strokes can be cut, selected and replayed by program.
45. iOS 26 and 27. The system's drawing canvas for apps.
46. iOS 26. Reading whole documents with tables.
47. iOS 26. Detection of a dirty lens.
48. iOS 26. An app may read the medicines and the doses a person has logged in Health.
49. iOS 26. Workouts can be run by an iPhone app without a watch.
50. iOS 26.2. An app may read hypertension notices.
51. iOS 27. Heart rate zones live, and menopausal state.
52. iOS 27. A person may give an app a limited or the full history of Health.
53. iOS 26. The system tells a journal app when to prompt, with moments the person picks.
54. iOS 26. Cycling directions; directions on the watch.
55. iOS 18.4. Ranging to a tag or watch in the background while a Live Activity runs.
56. iOS 27. Distance in metres to an ordinary Bluetooth accessory (channel sounding).
57. iOS 26. Direct Wi-Fi between iPhone and other makers' phones.
58. iOS 27, CarPlay. Video while parked, in cars that allow it.
59. iOS 26.4, CarPlay. Spoken conversation apps. From 27 voice control screens for every category.
60. iOS 27, CarPlay. A travel app shares its route with the car.
61. iOS 27. Suggested actions beside messages in outside messaging apps.
62. iOS 27. A bank can ask whether the person is probably being coached by a cheat. Needs an entitlement and a network.
63. iOS 26. A child's app can ask a parent for permission.
64. iOS 26 and 27. A web address filter for the whole system.
65. iOS 27. Extensions for Safari can block, redirect and ask for sites at run time.
66. 2025. Default translation app, everywhere.
67. 2025, EU; Dec 2025, Japan. Default navigation app that catches every address.
68. June 2025. Default dialler, which sees the call history from then on (region not stated on the page read; reported elsewhere as EU).
69. June 2025. Default app for ordinary text messages.
70. iOS 26.2 and 26.5, EU. Notifications, Live Activities and Wi-Fi passed on to accessories of other makers.
71. iOS 26.4, EU. An app may read which apps are installed, which websites were visited and how, with consent.
72. EU. Other browser engines, other stores, contactless payment by outside apps, transfer of store account data.
73. iOS 27, EU, still being tested. Other makers' headphones give head movement.
74. iOS 27. Media can be sent to speakers and screens of any protocol through an extension.
75. iOS 27. Energy data of an app shown in Home; car charging reasons.
76. iOS 27, Home. Descriptions of camera recordings, only for the maker's own app and a 2 TB plan.
77. Feb 2025. Pictures made by the system's own generator inside apps.
78. macOS 27. Touch on a Mac app shown on an iPad.

What stood out (inference): most of the two years went into chat assistants, looks and developer tools. The rows that open something an ordinary person could feel are few: 1, 19, 24, 26, 29, 33, 41, 55, 66, 67, 70.

## 3. Ideas written down before sieving (52, all inference)

From alarms (1, 2): 1. An alarm that rings only if there is something worth getting up for: aurora, first snow, a burning dawn. 2. An alarm for the match that rings only if it is close at the 80th minute. 3. An alarm when the rain stops for twenty minutes. 4. An alarm that rings at the last moment you can still catch the last train. 5. A countdown made out of every message that says "in 12 minutes".
From notifications (26, 29, 30): 6. **The purse that gets lighter: your week as notes and coins, which leave when you pay by card.** 7. Coins that clink when you pay. 8. A notification gate that lets through only what a human wrote. 9. The lamp nods when one of your people writes, and never for an app. 10. Count which app cries wolf. 11. The same news from five apps told once. 12. Any app's alert kept until the song ends.
From screenshots and the screen (19, 27, 31): 13. Circle a coat in a shop or advert and see the one you already own. 14. Circle a price and see it in things you gave up. 15. A screenshot that comes back at the place where it is useful. 16. Circle a word and see it in your own old messages. 17. Circle a place and see your own photo of it.
From closing an app (33): 18. When you leave a feed, one word tells you why you had picked up the phone. 19. A breath of the garden after the bank. 20. The door that shuts slowly: the feed fades over your next minute.
From two phones, one number (41): 21. **The bedside phone.** 22. The going-out phone. 23. The holiday phone that has only the people you travel with. 24. The phone that stays in the hall like the old one. 25. The borrowed phone: hand a guest or a child the old one, with your number on it.
From the widget button and tall widget (24, 40): 26. A home screen that is one big button which means a different thing at each hour. 27. An advent door for every day. 28. A tall window on a tree that ages with the year.
From distance (55, 56): 29. **The recipe whose letters grow as you step back to the stove.** 30. Hide and seek with your own watch. 31. The lamp that dims as you leave the chair.
From translation and navigation as defaults (66, 67): 32. Every "translate" button in every app gives plain words instead. 33. Every address you tap says where it is in terms of places you know. 34. Every address first shows the prettier way and what it costs in minutes.
From the lying Dynamic Island (39): 35. During any film on the phone, the time at which it will end. 36. A film's quiet counter of the scene you missed.
From handwriting (43, 44): 37. Search in ten years of ink. 38. Your own shopping list, re-written in your grandmother's hand.
From health (49 to 52): 39. Which animal slept as you did last night. 40. The hour of the day your body likes best.
From Wallet (42): 41. A real ticket for an evening at home. 42. A voucher "one breakfast in bed" that lies among the boarding passes.
From the hinge (37, 38): 43. A book that shuts with a clap and keeps the page. 44. A squeeze-box. 45. The creature that yawns when you open it.
From the car (4, 58, 59): 46. One line on the dashboard about the hill in front of you. 47. What the children in the back can see on their side.
From EU openings (70, 71): 48. The e-reader on the table shows the messages, the phone stays in the bag. 49. The film of your evening: which sites you walked through, as a map.
From the model on the device (8 to 14): 50. One line each night from ten years of your own notes. 51. The apology you nearly sent. 52. The riddle whose answer is something in your own calendar.

## 4. The sieve

- 2, 3, 4, 5: exist in number (rain apps, last-train apps, delivery apps' own activities) (inference, partly from store lists seen).
- 7: "feel what you pay" was left by an earlier wave (`wave4/things-to-touch.md`). 9: message automations with lamps have been possible for years (inference). 8: does on iPhone what notification apps on Android do for many users (inference; not looked up here), and the shortcut cannot remove the original.
- 13: near to Google Photos Wardrobe and to "everything you own", already judged. My one store search for it was refused, so nothing is claimed.
- 14 to 17, 32, 33, 50 to 52: an assistant does it when asked, or already judged (X26, X27).
- 18: the app cannot know why the phone was picked up. 20 and 12: only the maker can do it.
- 22, 23: Assistive Access on an old iPhone gives most of it. 24: folded into 21.
- 29: recipe apps have large-letter modes; a mild wish, and no evidence was found. 43 to 45: iPhone Duo is not widely owned.
- 48, 49: EU only. 41, 42: an evening's joke.
- **1 falls: it exists.** "Wake If", US, 2 December 2026, 1 rating: "an alarm with a condition", with snow, fog, clear sky, northern lights, air, surf; "or choose no alarm on mornings that miss" (verified, store lookup). "Sunset Predictions: Alpenglow" (2016, 2,185 US ratings) forecasts the quality of dawns and has reminder alarms (verified). What Wake If does not do is work outside the United States or choose the reason itself. Three weeks old, so its one rating says nothing about demand. Worth a look in a year.

## 5. Candidate A: the bedside phone (never done, as far as found)

**What it is.** Your old iPhone lives on the bedside table and is your telephone at night. When you unlock it to go to bed your number moves to it, everything except the clock, the alarm and calls from the few people you chose disappears, and your real phone stays in the kitchen until you unlock it in the morning.

**The door.**
- Maker's support page: "Simply unlock whichever device you want to use and you're ready to go." Calls, voicemail, messages and location move. (verified)
- Maker's developer page: "Registers the calling app for background launch whenever the device's quick switch state changes." (verified)
- AlarmKit: an alarm "overrides both a device's focus and silent mode". (verified)
- Screen Time interface: an individual may let an app cover other apps; the entitlement for the store has to be asked for and is reviewed. (verified)
- Limits: iOS 27 on both phones, Wi-Fi, the same account, an eSIM from T-Mobile or Verizon (US), Telekom (Germany) or EE (UK). T-Mobile takes $5 a month, Telekom €6.95 on some plans. AT&T has not committed. (verified; prices from MacRumors, 23 September 2026)
- Not known: whether the app's launch comes fast and reliably enough, and whether apps like WhatsApp still ring in the kitchen. A person can always take the cover off.

**Wanting.**
- 87% of 2,005 US adults "regularly sleep with their phone in their bedroom" (American Academy of Sleep Medicine, March 2023, online, verified, whole document read). It does not ask why, nor whether they mind.
- Why, in their own words, on a household blog: "No Landline", "Our Phones are Our Alarms", "if someone NEEDED to get ahold of us in an emergency". The writer's own list of ways out begins "Get a landline and keep that phone in our bedroom." (verified, post and comments) Many commenters see no problem at all: "It is not a problem or temptation for me". On a writers' blog in September 2025 one keeps the phone out and so must "stumble to the kitchen" when it rings (verified).
- People pay for the near thing. Physical Phones, Bluetooth handsets that look like a landline, $90 to $110: 1,000 orders in three days, more than 7,000 sold, 4,000 over Christmas (Thingtesting interview, the founder's own figures; price from KTVU; verified that they say so). It is a decoration as much as a cure, and US only as described.
- Apps that make an iPhone plain: Blank Spaces 9,023, Dumb Phone 4,043 US ratings (verified, store lookup, 27 December 2026).
- The second phone is there: 51% of people of 16 to 74 in the EU kept their old phone at home in 2024 (Eurostat, verified through the page reader). Not all are iPhones that run iOS 27.
- **Not found: anybody asking for this very thing.**

**What exists.** No app found that uses the number switch for the night, or for anything (searches: web in English and German; US store in four wordings, one refused; one Japanese wording, empty; GitHub, no project). Bedside clock apps for old phones exist in great number and have up to 69,459 ratings, but none seen moves the number. **Nearest: "Dumb Down"**, 30 October 2025, 13 US ratings: "seamlessly integrate a second dumbphone", also "for evenings and morning"; it is for a dumbphone, not for an old iPhone. Physical Phones does the job with hardware, within Bluetooth reach. An Apple Watch does part of it: one commenter leaves the phone in the kitchen for that reason. Assistive Access with iPhone Handoff, both from the maker, gives most of it by hand.

**Best argument against.** Do Not Disturb with a few favourites does it on one phone for nothing, and most people who wrote about it say so. Those who cannot resist the phone will fetch it from the kitchen. A second charger, a second phone to update, $5 a month and four carriers for a thing a ten-dollar alarm clock half does. The maker could add it in an afternoon.

Scores: new 7, use 3, build 6.

## 6. Candidate B: the purse that gets lighter (tried but failed)

**What it is.** The money you have for this week lies on your home screen as real notes and coins. You pay by card or phone as always, and a moment later the note is gone and the change has come back.

**Who tried.**
- Proverbial Wallets, MIT Media Lab, 2009 and 2010: three wallets that buzz, stiffen or swell with the bank account. The paper (two pages, read in full): "the wallets currently require a nearby computer"; a phone application "would allow real-world user testing". So no test. In December 2010 they spoke to a phone over Bluetooth (NBC, verified). The project page still calls them "working prototypes". Nothing later was found.
- MoneyLion, US finance app, September 2017, "Grow Your Stack": the balance "as stacks of cash projected over the customer's view of the real world" (Digiday, 12 September 2017, verified). MoneyLion's store text today (336,312 ratings) does not mention it (verified). **Why it went is not known.** One had to open the app and look through the camera (inference).
- CashView, student project, July 2021; Money Visualiser, 2026, 5 votes: an amount as notes, no link to paying (verified through the page reader).
- **Nokori Osatsu ("the notes that are left"), Japan, 17 December 2026, 0 ratings, free with a paid full version (verified, whole store text read).** This is the idea: "When you pay cashless, you do not feel the purse get lighter" (own translation). Notes leave a table and change comes back. But each expense is recorded by hand, or by a shortcut in the paid version, and the widget is paid too. Ten days old, so its zero says nothing yet.

**What is different now.** Since September 2026 a shortcut can start from any app's notification and pass its text on, and automations can be shared by link, switched off on arrival. WalletPal already tells its users how to log payments that way (verified). So the purse can empty without a hand and without a bank login, wherever the bank sends a notice for each payment. This touches the stated cause for the MIT wallets (no way to get the data in the pocket). It does not touch the unknown cause for MoneyLion. The shortcut has to be set up once for each bank app, and an earlier trigger for payments was called unreliable by users (reported in `wave4/things-to-touch.md`).

**Wanting.**
- Euro area, 2024: 35% name "cash makes one more aware of one's own expenses" as an advantage of cash, second of all; 42% in 2016, 40% in 2022, so it is falling (European Central Bank, verified).
- US, Harris Poll for Credit Karma, 2,118 adults of whom 331 aged 18 to 26: 30% of those young adults use "cash stuffing", real notes in envelopes; 64% of those who pay cash say they spend less with it (verified; the seller of a finance app paid for it; the page read shows no date).
- Japan: an app that shows what is in the purse, 現金管理, has 5,943 ratings (verified). It is for real cash.
- A field experiment over several months with an app that made card payments more visible found "a significant reduction in spending" (Huebner and others, 2020; **only the abstract was read**, the size is not in it).
- **Against:** in a field study with 221 people, those who saw exactly what was left spent more towards the end of the week when money was left (Huang and Ghosh, 2020; first study read, the rest skimmed). A full purse invites.
- And the envelope apps that copy the fashion lie unused: 0, 0, 0, 0, 1, 3, 4 ratings (Tuckle, Cashquatch, Envelo, Stuffrite, Evie, Truly Simple Envelopes, Bindful); the older Envy has 847 (verified).

**Best argument against.** It is a budget app in a costume, and the person asked for no tracker. The bank already says at once what was paid. The newest copy does the picture well and nobody has come yet. In the second week the notes are wallpaper. For people with little money it may be a daily sting.

Scores: new 3, use 4, build 7.

## 7. Limits of this work

- Store searches: the interface refused 22 of 43. German store searches: none succeeded. Google Play was not searched. So "not found" for candidate A is weak.
- 21 web searches were used; 6 pages were opened with the page reader, 1 of them failed. Everything else was fetched by script from pages that allow it.
- No page could be read about how well iPhone Handoff works night after night.
