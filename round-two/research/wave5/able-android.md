# What became possible on Android, late 2024 to December 2026

By the researcher, 27 December 2026. Tags: **V** verified (I opened the source and it says so), **R** reported (secondary), **I** inference (mine).

## 1. The register, and how much of it I saw

- The lists of changed interfaces ("API diff") for levels 36, 36.1 and 37: new classes 159, 46 and 191 rows; new methods 431, 218 and 594 rows (headings included). All read by name. About a third is advertising, health records, phone-company plumbing and cryptography, which I skimmed. The fields lists were fetched, not read. **V**
- The Android 16, 16 QPR2, 17 and 17 QPR2 release notes, the "features" and "behaviour changes" pages of 16 and 17: read, about 27,000 words, the bug lists skipped. **V**
- The Android developers' blog, October 2024 to 15 October 2026 (the blog then moved): 226 titles came back. A gap: almost nothing came for March to August 2025 and December 2025 to February 2026, so about 100 posts are missing. Titles read, sixteen posts opened. **V**
- ML Kit release notes to 8 December 2026, overview of its on-device model interfaces, speech recognition page. **V**
- Wear OS 6 and 7 feature pages, Android 16 for TV, the "what's new" log of cars to 14 December 2026, live updates guide, Health Connect library notes (first part). **V**
- Could not open: a separate page for Android 17 for television, Health Connect "what's new", QPR2 features page (all "not found"). I did not read Samsung's or Xiaomi's own developer pages beyond what is noted below.

## 2. Rows that touch an ordinary day (all V unless marked)

| # | Date | Ability | What a program can do now | Devices, permission, limit |
|---|---|---|---|---|
| 1 | Dec 2026 | On-device model, Prompt API 1.0 | Free text and picture questions answered on the phone, no server bill | About 130 newer phones (Nano 2, 3, 4), quota per app, "BUSY" errors |
| 2 | Dec 2026 | Decisions API (alpha) | Yes/no, choice and score questions about text or pictures, with calibrated chances | Same phones |
| 3 | Dec 2026 | Speech recognition (beta) | A whole recorded file to text on the phone, "faster than real time" from a stream, start time of each word | Basic mode from Android 8 up; Advanced on select phones |
| 4 | Oct 2026 | Speech translation (alpha) | Speech to text in another language, on the phone | Select phones |
| 5 | Oct 2026 | Text to speech (alpha) | Natural voice on the phone, with word highlighting | Select phones |
| 6 | Oct 2026 | Embeddings (alpha) | Find text and pictures by meaning on the phone | Select phones |
| 7 | 2026 | Agent runner (alpha) | A loop of tool calls on the phone | Select phones |
| 8 | Oct 2025 | Image description, summary, proofreading, rewriting (beta) | Small language jobs on the phone | Select phones |
| 9 | Android 16 | AppFunctions | An app offers actions to the system's assistant | Calling others is for privileged assistants; Gemini use in private preview |
| 10 | Android 17 | AppFunctions: observe, search, register at run time | Wider version of 9 | As 9 |
| 11 | Android 16 | Progress notification | Points and segments of a journey in one standard form, so another app that may read notifications can read them too (I) | Any |
| 12 | Android 16, QPR1 | Live updates | A chip in the status bar over every app, top of lock screen | Only "ongoing, user-initiated, and time-sensitive"; "Don't show ambient information" |
| 13 | Android 17 | Metric notification | Up to a few live numbers, stopwatch, travel | As 12 |
| 14 | Android 17 | Meaning colours in live updates | Green, orange, red, blue with fixed sense | As 12 |
| 15 | Android 16 QPR2 | Notification summaries marked | A listener app can read the system's summary of a chat (`getSummarization`) | Notification access |
| 16 | Android 17 | Bubble any app | Any app floats | Done by the user |
| 17 | Android 17 | Interactive pinned window on desktops | A small live window always on top | Own permission |
| 18 | Android 17 QPR2 | Buttons on the floating video | Always-visible buttons over picture-in-picture | Own app |
| 19 | Android 16 | Haptic curves | Vibration with its own strength and pitch curves, not just on and off | Phones with the envelope effect |
| 20 | Android 16 QPR2 | Finer touch feedback control | Vibration by usage | Any |
| 21 | Android 16 | Live wallpaper instances with content | Different content on home and lock screen from one wallpaper service | Any |
| 22 | Android 16 QPR2 | Listener for device locked and unlocked | Told at each lock and unlock | Needs SUBSCRIBE_TO_KEYGUARD_LOCKED_STATE, held by assistants and system roles (I). The older "user present" broadcast remains for all (I) |
| 23 | Android 16 QPR2 | Set and read screen brightness in real units | Any app with WRITE_SETTINGS | Any |
| 24 | Android 17 | Eyedropper | Colour of any pixel on screen without recording it | User taps |
| 25 | Android 17 | Animated lights (`MultiLightEffect`) | Colour sequences on several device lights at once | Phones with lights; permission not shown on the page I read |
| 26 | Android 16 | Ranging manager | Distance and angle to a paired device by four radios in one interface | Hardware |
| 27 | Android 16 QPR2 | Spread of a distance reading | How sure the distance is | Hardware |
| 28 | Android 17 | Indoor position from fixed anchors (UWB DL-TDoA) | A dot indoors without telling the building | Needs anchors in the building |
| 29 | Android 17 | Wi-Fi proximity detection | Ranging between phones by Wi-Fi | Hardware |
| 30 | Android 17 | Wi-Fi Aware distance gates | Start only when nearer or farther than N mm | Hardware |
| 31 | Android 16 | Wi-Fi direct "unsynchronised" discovery | Phones find each other with no network | Any |
| 32 | Android 16 | Presence service for a paired device | App is woken when the earbuds, watch or tag come near and leave | Paired device |
| 33 | Android 16 QPR2 | Personal audio sharing | Two people hear one phone in their own earphones | LE Audio earphones; through the system's switcher, no interface for apps |
| 34 | Android 17 | Hearing aids as their own kind | App knows it plays to hearing aids | LE Audio aids |
| 35 | Android 16 | Room-sound volume for hearing aids | System | Aids |
| 36 | Android 17 | Separate volume for the assistant stream | One app's voice can stay audible while media is muted | "for Assistant apps" |
| 37 | Android 17 | Background sound hardening | A limit: no sound from an app that is not visible and has no foreground service | All |
| 38 | Android 10, still so | Copy the sound other apps play | Any app, after a consent box each time; the playing app may refuse | RECORD_AUDIO + projection token |
| 39 | Android 17 | Record during calls and sensitive uses | Permission for privileged apps | Not for us (I) |
| 40 | Android 17 | Offer own content to a screen share | Tab instead of screen | Own app |
| 41 | Android 16 QPR2 | Immersive sound decoding, IAMF | Sound objects around you | Any |
| 42 | Android 17 | Voice coder at low rates (xHE-AAC) | Better voice messages in poor signal | Any |
| 43 | Android 17 | Precise flush of an audio track | Change what is about to be heard without a gap (I) | Any |
| 44 | Android 17 | Ringtone per phone account | Ringtone manager | Settings right |
| 45 | Android 17 | Internet calls in the call log, group call state | Calling apps | Calling apps |
| 46 | Android 16 | Motion photo by intent | Ask the camera for a moving photo | Any |
| 47 | Android 16 | Embedded photo picker; search in it (16 QPR2) | Picker inside an app, opened on a text search | Any |
| 48 | Android 16 | Cloud media provider can offer categories and search | An app can stand as a source of pictures in every app's picker | User picks it |
| 49 | Android 17 | Contact picker | One person's number without the whole book | Any |
| 50 | Android 17 | One-session location button | Exact place once | Any |
| 51 | Android 17 | Continue On (handoff) | Go on with an app on the tablet | Own app, same user |
| 52 | Android 16 | Steps counted by the phone into the health store (QPR2) | Steps of every phone owner, no watch | Health permission |
| 53 | Android 16 | Activity intensity, mindfulness | New health records | Health permission |
| 54 | Android 17 | Symptoms, alcohol, cycle phases | New health records | Health permission |
| 55 | Android 17 | Health data marked as measured by hardware | Real versus typed in | Health permission |
| 56 | Android 17 | Time zone offset broadcast | App told at the clock change | Any |
| 57 | Android 17 | Exact alarm by callback while idle | Precise moments at night with less battery | Any |
| 58 | Android 16, 17 | Satellite, narrow networks | App may send small data where there is no signal | Few carriers |
| 59 | Aug 2026 | Watch: one-handed gestures for all apps | Double pinch and wrist turn call the app's own action | Pixel Watch 3 and newer; other makers may join |
| 60 | May 2026 | Watch widgets, live updates on the wrist | Same card on phone, watch and car | Wear OS 7 |
| 61 | 2025 | Watch faces pushed by an app; faces with the user's own photos | An app may change the watch face | Wear OS 6 |
| 62 | May 2026 | Phone widgets on the car screen | Any widget seen while driving | Android Auto, "this year" |
| 63 | Sept 2026 | Games in cars open to every developer | Played while parked | Android Auto and built-in |
| 64 | May 2026 | Video in Android Auto when parked | | Android 17 phones, early access |
| 65 | May 2025 | Weather apps and media templates in cars | | Any |
| 66 | Android 16 | Television: picture profiles per film | App picks the profile | Television makers |
| 67 | Android 17 | Television: single-colour screen with sound on, equaliser read | "setColorMuteEnabled" | Probably privileged (I) |
| 68 | May 2026 | Pointer remotes for Google TV | Pointing at the big screen | New remotes |
| 69 | Sept 2026 | Googlebook laptops run Android apps | Phone apps, widgets on a laptop | New machines |
| 70 | Aug 2025 | Pen strokes recognised, new models | Handwriting | Any |
| 71 | Android 16 | Vertical text | Japanese and others | Any |
| 72 | Android 17 | One-time codes hidden for three hours | A limit on apps that read messages | All |
| 73 | Late 2026 | Nearby Connections no longer turns radios on | A limit | All |

What Android has long allowed and Apple refuses, and that stays open in 17: a service that reads, holds back ("snooze") and answers any app's notifications; live wallpapers that run on the lock screen; drawing over other apps; replacing the home screen, keyboard, dialler; reading a folder the user points at, among them the folders where chat apps keep every voice message and picture. **V** for notification snooze (API reference, "the notification manager will actually remove the notification", and it is posted again when the time runs out); the rest **I** from long use, checked below where an idea leans on it.

## 3. Ideas, two or more to a promising row

Rows 3, 6 and the chat folders
1. The voices they left you: every voice message ever sent to you, sorted by who is speaking, played as a person and not as a list.
2. She said it once: ask for the lentil recipe and hear your mother say it.
3. Everyone laughing: only the laughs from ten years of voice messages, as a two-minute track.
4. A voice message from this day, some year, while the kettle boils.
5. The pictures other people took of you, found in the chat folders on your own phone (help for the standing candidate, see section 6).
Rows 2, 15 and holding back notifications
6. You first: when you pick up the phone, whatever has come in stays hidden until you have done what you came for.
7. Where was I: a banner takes you away, and a chip keeps the thing you left.
8. Birds on the wire: everyone waiting for an answer sits as a bird on your lock screen, no text, no number.
9. A pin drops, a blackbird sings: the ping is a sound that belongs in the place you are in, so only you know.
10. Post comes twice a day.
Rows 21, 22 (each waking of the screen)
11. The novel in glances: each time the phone wakes, the next sentence of a real novel is on the lock screen.
12. One long picture you walk along, a step with each glance.
13. A chess game against yourself, one move a glance.
14. The wallpaper with real window light: sun and shade of this hour, at your window, falling over your picture.
15. The cat on the lock screen that looks up when you do.
Rows 11, 12, 13 (standard progress of what is on its way)
16. The song that ends when the taxi arrives, whichever taxi app.
17. A story exactly as long as the wait shown by the delivery app.
18. The lamp that grows brighter as supper nears.
Row 19 (vibration with pitch)
19. Feel the other side: the crowd at the match in your pocket.
20. A purr that slows down with you on your chest.
21. A picture you can stroke, fur, sand, bark.
22. Time in your pocket: knock on the phone, it knocks the hour back.
Rows 26, 32 (distance to earbuds or watch)
23. The radio in the kitchen: music in your earphones seems to come from where the phone lies, and fades as you leave the room.
24. Warm and cold, to find anything the phone was left beside.
25. The house that says what you were doing when you were last in this room.
Rows 36, 38 (sound of other apps)
26. Talk that melts, over any app, on Android (the standing candidate; see section 6).
27. Everything your phone played today, as one minute of sound.
28. The film heard from the next room.
Row 59 (pinch)
29. Hands under the blanket: pinch, and the book on its stand turns a page.
30. Applause: pinch at what you like all day, and hear at night what was playing or being said.
31. Count without looking: rows, laps, prayers.
Rows 62 to 64 (car)
32. The view from this lay-by, a hundred years ago, on the car screen when you park.
33. The waiting-in-the-car game that uses what is outside the windscreen.
Row 48 (a source in every picture picker)
34. Any app asks for a picture, and there are the world's free paintings beside your own.
35. The picture you mean but never took.
Rows 52, 55 (steps of everybody)
36. Your steps walk a stranger round their town.
37. The staircase that has been the tallest thing you climbed.
Rows 23, 24
38. The screen that matches the paper of the room.
39. The page that dims like a real lamp burning down as you read in bed.
Rows 61, 60
40. A watch face that is the view from your own window now.
41. A watch face that has only one hand, which points at the next thing you like, not the next duty.
Rows 4, 5
42. The language you nearly know: only the words you would miss are spoken in your own.
Rows 47, 6
43. The last photograph of things that are gone from your home.
Row 51, 69
44. The laptop that shows, small and always on top, the thing you were happy about on the phone.

## 4. Sieve

Dropped as already judged or as near copies: 3, 4, 5, 10, 14, 16, 17, 19, 20, 24, 26, 28, 32, 33, 35 to 44 (see judged-so-far.md for the phone-video radio, the last chord, the hands' day, the matching screen, the other window and others). Dropped because a rule forbids it or only the maker can: 18 on many lamps, 36, 41. Dropped as an evening's delight: 13, 15, 21, 27, 34. Low hardware: 23, 25. Left for proof: 1 with 2, 6 with 7, 8, 9, 11, 29.

## 5. Trying to prove that the best ones exist

**You first (hold everything back until you have done what you came for). DROPPED.**
- For: a Hacker News commenter, 9 Oct 2019: "Often, I turn on my phone screen to look something up and immediately get distracted by the notifications. Then I forget what I was originally going to look up." (R) A participant in a video study: "I pick it up for something, then I forget what I wanted to do and check all the things, my routine, and then I remember" (V, Heitmayer and Lahlou, 37 people, 1,130 uses).
- Against, and it decides: the same study finds that "89% of smartphone interactions are initiated by users, not by notifications", and that use after a notification is shorter and "more purpose-driven" than use people start themselves (V). Hiding notifications treats the smaller cause.
- Near things: Siempo, an Android launcher of 2018 with an intention on the home screen and notifications in batches (V, stored copy of a review); Post Box, Daywise, BuzzKill (100K+ downloads), LaterBell (10+); Intenty asks why you unlocked (50K+) (V for the download figures). Android 17 has its own ten-second pause before chosen apps, first on the Pixel 11 (R).

**The novel in glances. DROPPED.** Two apps by one maker put classics or summaries of them on the lock screen each time you pick up the phone: the Japanese one, September 2025, about 30,000 installs and about 3,200 monthly users by one estimate; the English one 3,600 installs (R, AppGoblin; Google Play itself says 10K+, V). Seriatim Reader shows a book one sentence at a time (R). They give summaries rather than the next sentence, but this is close enough, and it is little used.

**Hands under the blanket (pinch turns the page). DROPPED.** WowMouse turns watches into a gesture mouse since January 2024 (R), and it needs a new watch.

**The ping that belongs in the place. DROPPED.** Nothing found in the store under one wording; but bird and nature ringtones already give most of it, and nobody was found asking for the rest.

**The missing word in the keyboard.** Thought of and dropped: rewriting buttons in the big keyboards take a half-foreign or described word when asked (I, not tested).

**Birds on the wire. KEPT, as "tried but failed".**
What was tried:
1. InfoCanvas, Georgia Tech, papers 2001, 2002, 2004 and a report of March 2005. A picture on a second screen in which things stand for news, traffic, stock prices or mail ("a flower element that appears whenever a person has received an email from their spouse within the last hour"). I read the 2004 paper and the results of the 2005 report. First trial: four people, about two months. Second: **eight people, one month, in their offices** (V).
   - Asked at the end: "I would continue running the IC if given the opportunity", 6.1 of 7; enjoying it 5.8 at the middle and 6.0 at the end; "The IC is a distraction" fell from 2.8 to 2.0; difficulty in reading it 2.6. "All participants responded positively" to going on. "It's just cool...I don't want you to take it away." On a version with plain text: "I wouldn't want it. This is art." (V)
   - What it does not show: eight people chosen in and round a university, offices not phones, traffic and stocks more than people, no control group, politeness to the makers. Only one of eight thought the secrecy of the signs mattered. One said the scenery would "get old after a while" and that the looks "would have to improve greatly if the system were to become a real product" (V).
2. Bubbleator, 2011, an Android wallpaper with missed calls, texts, Facebook and Twitter items as bubbles (R, a review of 2011 updated 2012). Fate not established.
3. Meter, Google Creative Lab, October 2015: a wallpaper that shows how many notifications wait, as a plain shape, beside battery and signal. The code is archived ("no longer actively maintained"), the store page answers "not found" (V). It counts; it does not say who, and nothing happens when you answer. Number of users not found.
4. DataHalo, Seoul National University and Naver, 2023: notifications as marks round the app icons on the home screen, three weeks with 12 people (V for the abstract and the project page; the full paper refused to open). No product found.
5. NightWall, GitHub, last changed 16 December 2026, 0 stars: a night street where the moon "counts notific[ations]" (V, search listing only).
What people do now: they install apps that bring back the small coloured light. Google Play, 27 December 2026: Always On Edge 10M+ downloads and about 196,000 reviews; aodNotify for Samsung, LED Blinker, each 1M+ (V). Both Always On Edge and LED Blinker offer a colour per contact (V). A reviewer of aodNotify: "all I have to do is look at my phone without touching it to kno who has messaged" (V). This shows that very many want to see at a glance who is waiting. It does not show that they want it as birds; and it is also the strongest argument against, for the coloured light does the plain job already.
Searches: Google Play in English, Japanese, German and Spanish (twelve wordings), GitHub three wordings, web three; Apple's search answered with an error the second time, but no iPhone app can read other apps' notifications (I).
Why the forerunners stopped: the makers of InfoCanvas do not say. They name what stood in the way: a second screen with cords, a scene that had to be built by hand ("Users simply create and modify the configuration file with a text editor"), looks not good enough (V). Meter gives no reason beyond being an experiment.
What is different now: the picture is already in everybody's hand and is lit up tens of times a day; Android 16 gives a wallpaper its own content on the lock screen; since 8 December 2026 the on-device model can answer "is a person waiting for a reply?" with a calibrated chance, so that shops and games get no bird. The first two weaken as "new": wallpapers date from 2010 and notification access from 2013 (I).
Doors: `NotificationListenerService`; "Decisions (Alpha): Ask boolean, choice, or score questions about text and images, and get decisions with calibrated probabilities"; `WallpaperDescription`: "a wallpaper that has instances on both the home screen and on the lock screen may have unique content in both places" (V). Not settled: whether Samsung lets another maker's live wallpaper run on the lock screen. Xiaomi's help page answers only that the app must support it. On phones that refuse, it lives on the home screen.

**The voices they left you. KEPT, as "never done", weak.**
- The material: WhatsApp says "7 billion voice messages are sent daily on average" (V, March 2022). On Android each one lies as a file in a folder, "WhatsApp Voice Notes" (R). A program may be given that folder: the folder chooser refuses only the storage root, Download, Android/data and Android/obb, and this one is under Android/media (V for the list, I for the conclusion).
- What exists: Opus Player for WhatsApp, 10M+ downloads, by date, with hand-made categories; Fairuz, December 2026, 1K+, by date, favourites: "WhatsApp saves every voice note on your phone, but gives you no easy way to go back to one"; transcribers 5M+ (V). WhatsApp's own search has an Audio filter that lists voice notes with the sender's name and date (R). Memory apps that ask you to bring in recordings one by one have almost nobody: Leaf 39 ratings, Aurloom 7, KinVoice 2, Memory of Voice 0, Back2Us 1+ (V). None found that sorts the folder by voice, finds laughs or songs, or plays a person.
- What the evidence shows: many want back into the folder. The reviews I could see are about finding, hiding "seen" and lost files, not about memories. YouGov, June 2022: 47% of British smartphone users never receive voice notes, and liking to receive them 22% against 25% disliking (V). It is a habit of some countries.
- New ability: on-device speech recognition of whole files "faster than real time", beta since 8 December 2026, free of server cost (V). Telling voices apart and hearing laughter need other, open models (I).

## 6. Two facts for the candidates that already stand

- **Pictures other people took of you**: on Android the pictures that friends sent through WhatsApp lie in one folder beside the voice notes, and an app can be given that folder by one tap (I from the rule above). Many of the pictures may already be on the person's own phone.
- **Talk that melts**: on Android any app may copy the sound of another (since Android 10) unless that app refuses, after a consent box each time; the original goes on playing and has to be turned down separately. The separate assistant volume of Android 17 "enables scenarios such as muting media playback while maintaining audibility for Assistant responses" but is described for assistant apps. So an Android version is possible in part and clumsier than the framework it was built on (V for the documents, I for the conclusion).

## 7. Closing count

72 rows written down, 44 ideas, 6 carried to proof, 2 handed back. 22 web searches, 6 pages through the shared page tool. Could not open: DataHalo paper, Android Authority on Seriatim Reader, TechPP on Meter, stored store pages of Meter and Bubbleator, Samsung's rule on wallpapers.
Verdict: the register holds many doors, but most new ones of 2025 and 2026 are for the system's own assistant, for hearing aids, or are limits. The openness that matters on Android is old. Neither idea is strong.
