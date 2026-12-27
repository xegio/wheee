# What a plain web page may do in 2025 and 2026 that it could not do before

Field: the web browser as a place to build. The researcher's notes, 27 December 2026.
Tags: V = verified (the source was opened and says so), R = reported (a secondary source), I = inference (own reasoning).

## 1. The registers, how large they are, how much was read

- Chrome Platform Status, asked by milestone through its public interface, Chrome 130 (October 2024) to 162: about 705 distinct entries. All names were seen after a filter; about 250 that touch media, devices, models, files, windows or installed apps were read with their summaries. The rest is styling, security headers and advertising. V
- web-features dataset (the "Baseline" list): 1,256 features, of which 292 reached at least one browser since October 2024. All 292 lines read. V
- MDN browser-compat-data 8.1.14 of 17 December 2026: about 50 interfaces looked up one by one, and every interface that reached Safari on the iPhone in 26.5 or later. V
- Safari 27, 27.1, 27.2 and 27.3 release notes: "new features" lists read in full; bug fixes not. Safari 26 to 26.6: headings and dataset rows only. V
- Firefox release notes 145 to 162: only lines on media, speech, files, devices and models. 131 to 144 only through the dataset. V
- Not opened: extension interfaces, Edge's own notes, Google I/O session lists, Chrome Android's own page. No page was tried on a device; everything below rests on documents.

## 2. Rows that touch an ordinary day

Form: date | name | what a page can now do | where and under which limit. All V from the registers above unless marked.

Models in the browser
1. 2025-06 | Summarizer (Chrome 138) | shorten text on the device, no key, no bill | computers only
2. 2025-06 | Translator (Chrome 138) | translate on the device | computers; Android in Chrome 161
3. 2025-06 | Language detector (Chrome 138) | tell which language | Android since Chrome 157 (Nov 2026)
4. 2026-05 | LanguageModel, the Prompt API (Chrome 148) | a page asks a language model that lies on the machine; text, picture and sound in | computers only; not Firefox, not Safari
5. 2026-05 | sampling presets for it | trial
6. 2024-11 on | Writer, Rewriter, Proofreader | write, reword, correct | trial or behind a flag
7. 2026-03 on | WebMCP | a page offers its functions to an assistant | flag
8. 2026-04 | WebNN | use the neural chip | trial
9. 2025-09 | WebGPU in Safari 26, iPhone too | run own models on the phone's graphics chip inside a page | iOS 26 and later
10. 2026-01 | WebGPU on Linux (144); all Apple-chip Macs in Firefox 147 | the same on more computers
11. 2026-01 to 2026-12 | WebGPU subgroups (Chrome 144, Safari 27.3) | the same, faster
12. 2025-12, 2026-12 | faster number code (relaxed SIMD, Memory64) in Firefox and Safari | larger models without a graphics chip

Speech and sound
13. 2025-04 | speech recognition on any sound track (Chrome 135) | not just the microphone: a tab, a file, a call | Chrome
14. 2025-08 | recognition on the device (Chrome 139) | nothing leaves the machine | computers; not Chrome Android
15. 2025-10 | phrase list for recognition (142) | names and rare words are heard better
16. 2026-06 | quality levels for local recognition (150) | "command", "dictation", "conversation"
17. 2026 | times for each recognised piece (153) | flag
18. 2026 | punctuation without saying it (150) | flag
19. 2026-11 | speech recognition in Firefox 160, on the device, 40 languages | computers
20. 2025-09 | echo cancellation mode "all" (141) | the microphone hears you and not what the computer itself is playing
21. 2025-09 | restrictOwnAudio (141) | record the computer's sound without your own page's sound
22. 2025-09 | window sound in screen capture (141); 2026-08 sound preferred (152) | take the sound of one window
23. 2026-03 | captureStream in Firefox 149 | take the live sound and picture of a playing film in the page
24. 2025-09 | WebCodecs with sound in Safari 26 | cut and code sound and film in a page on the iPhone
25. 2025-04 | "interrupted" state for sound (136) | page knows a call came
26. 2025-10 | configurable block size for sound (145 trial) | less delay
27. 2026-11 | offline sound rendered piece by piece (158) | long recordings on small machines
28. flag | choose the page's default loudspeaker (133) | send sound elsewhere
29. 2026-08 flag | IAMF spatial sound (152)

Picture, screen and window
30. 2026-09 | getDisplayMedia in Safari on iPhone (iOS 27) | a page may be shown the phone's screen | picture only: MDN lists audio as not supported; asks each time. No release note names it. V for the table, limits partly I
31. 2026-09 | ScreenCaptureKit on iPhone (iOS 27), not a web row but the cause of 30 | an app captures the whole display through the system picker, goes on in the background, keeps up to 15 seconds of rolling video
32. 2025-01 | element capture (132) | record one part of a page
33. 2025-04 | captured surface control (136) | scroll and zoom a tab that you were allowed to watch
34. 2026-05 | document picture-in-picture in Firefox 151 | any page in a small window on top of everything | computers
35. 2026-07 | video picture-in-picture in Firefox 153
36. flag | always-on-top windows that outlive their page (157)
37. 2026-11 | HTML-in-canvas (157) | live text and buttons drawn into a picture or 3D scene
38. 2026-09 | model element in Safari 27, iPhone and Mac | a 3D thing one can turn in the page
39. 2026-09 | controls for spatial photos and panoramas in the page (Safari 27)
40. 2026-10 | JPEG XL in Chrome 155 and Firefox 158 | smaller pictures everywhere
41. 2025-04 | HEVC recording (136) | better clips
42. 2025-03 | ImageCapture on iPhone (18.4) | full camera pictures from a page
43. 2026-12 | ImageDecoder in Safari 27.3 | moving pictures frame by frame
44. 2026-04 | WebXR finds floors and tables (147) | Android and headsets
45. 2024-11 | hand input in WebXR (131) | headsets
46. 2025-01 and 2026-10 | fold posture (132; Safari 27.1 behind a flag) | layouts for folding phones

Files
47. 2025-01 | file and folder access on Android (132) | open a folder and write back
48. 2025-03 | choose a whole folder on iPhone (18.4) | read a folder once
49. 2025-02 | file system observer (133) | told when a folder changes | computers
50. 2026-12 | Safari 27.3 stores file handles | a page finds its own file again
51. 2026-01 | clipboardchange (144) | told when something is copied, page in front
52. 2026-11 | own clipboard formats in Firefox 161

Devices and home
53. 2025-06 | serial over Bluetooth on Android (138); 2026-05 serial over cable (148) and in Firefox 151 | talk to small gadgets
54. 2025-10 to 2026-02 | local network permission (142, 145) | a page may ask to reach things in the house
55. 2026 | bigger, simpler Bluetooth writes (157, 160)
56. flag | haptics (156) | ticks and bumps on the phone
57. 2025-12 | gamepad events (143)

Being an app without a store
58. 2025-09 | every site added to the iPhone home screen opens as an app (iOS 26)
59. 2026-11 | navigator.install and the install element (158) | one page offers another as an app | Chrome
60. 2025-03 | screen stays on in installed iPhone apps (18.4)
61. 2025-10 on | badge and notices for installed apps under their own name on the Mac (152)
62. flag | ringing call notices for installed apps (135)
63. 2026-07, 2026-09 | camera, microphone and usermedia elements (151, 153) | a press on a clear button in place of the sudden question
64. 2026-01 | geolocation element (144)
65. 2026-02 on | fetch with streaming upload in Safari 27.3, WebTransport in 26.4 | live sound to a server from an iPhone page
66. 2025-09 | digital credentials (Chrome 141, Safari 26) | prove age without a document

What stands out: (a) rows 13 to 22 together let a page on a computer take the show as one clean track and the viewer's voice as another; (b) row 30 is new since September and no note of this project mentions it; (c) nothing on the iPhone lets a page hear another app.

## 3. Ideas written before sieving (all I)

1. Called it: the page hears the quiz on television and hears you shout, and rings when you were right before the contestant. (13, 14, 15, 20)
2. The same for prices: guess before the expert speaks in antiques, house and auction programmes.
3. The witness: "It's the vicar", said in minute 23; at the end it plays you your own voice saying so.
4. The referee's bell: you shout "offside" and it tells you how often you beat the flag.
5. The next line: you say the line of the film you know by heart and it scores you.
6. Tab that melts into a murmur: the bedtime candidate on a laptop, from any tab. (21, 22)
7. Commentator out, crowd kept, live on any tab.
8. Laughter removed, or added, live.
9. Talk stays in the earphones, music goes to the loudspeaker, from one film. (28)
10. The film's sound comes from where its window stands on the desk.
11. The page scrolls by itself while you read it aloud to a child, on any site. (14, 33)
12. The song sheet that follows your playing, on any chord site.
13. The recipe tab that moves on when you say what you have done.
14. Any screen as a window: the picture shifts as you move your head. (9)
15. A room behind the laptop's glass where your folders stand as things. (37)
16. The dig: your Downloads folder in layers, from the newest to the oldest find, told as a story, keep or bin. (4, 47)
17. One forgotten download a day.
18. The menus, tickets and maps in that folder as a map of your years.
19. Your screenshots sorted by why you took them.
20. The post that was there a second ago: scroll back through the last ten minutes of your phone's screen. (30, 31)
21. The last fifteen seconds of anything on the phone, saved after it happened. (31)
22. Film music for your scrolling. (30)
23. The distance your thumb has gone tonight, as a walk.
24. A comic read aloud in voices as you scroll. (30)
25. What passed by: places, books and dishes that went past in the feed, laid out when you stop.
26. The newspaper of a small far town, translated on your own machine. (2)
27. The small ads of another country, daily, in your language.
28. The same event in four neighbouring countries' words.
29. Read a language you half know: only the words you lack are changed. (2, 4)
30. A small creature that lives on top of all windows and reacts to what is played. (34)
31. The one corner of a screen you wait for, kept on top, with a bell when it changes.
32. The credits roll after a video call.
33. A mirror that is ten seconds late.
34. A shelf for one 3D thing you scanned, on the home screen. (38, 58)
35. The icon on the home screen that is a number you care about. (58)
36. A present that is a page: it installs with one press and is made for one person. (59)
37. Old gadgets from the drawer that wake when plugged into a page. (53)
38. The lamp that follows the light of the film, from a page. (54)
39. The pocket metronome: ticks in the hand from a page. (56)
40. The panorama you can walk your eye through on the wall. (39)
41. Your own voice as captions for the family at table, on an old tablet. (14)
42. A radio play from any article with the voices of the persons in it.
43. A silent film from any video: the talk becomes title cards.
44. The film you know, in the voice of your own retelling.
45. The quiz made while you watch from what the programme has just said.

## 4. The sieve

- An assistant does it when simply asked: 26, 27, 28, 42, 45. I
- Exists many times, or with many users: 7 and 8 (extensions that separate voices), 12, 13, 23, 29, 30, 31, 33, 38, 43. I, from general knowledge, not each checked
- 14 exists: True3D's Window Mode, a browser demonstration by Daniel Habib, 27 September 2025, one viewer, webcam. V for its existence. Nothing to add.
- 16 exists in its useful half: Leftovers, Drawer Sweep and others go through the Downloads folder. R (search results). The telling is one evening's delight.
- 20 and 21: Apple's own sample is number 21, so many apps will do it. For 20 the person must start the capture by hand each time, before knowing that a post will vanish. That kills it. I
- 6 is a second road for a standing candidate, see section 7.
- One evening only: 10, 15, 22, 32, 34, 40.
- Left: 1, with 2 and 3 as its wider form.

## 5. The candidate: Called it (the television that hears you)

What it is. You watch any quiz on television and shout the answer as you always do. The phone on the table, or the page beside the film, rings the moment you are right before the contestant, and at the end says what you would have won.

### What people already do
- OnePoll for a bingo firm, 2,000 adults in Britain, summer 2024 (year inferred from the page, not printed in the text read): "seven in 10 regularly tuning in to a telly quiz"; "a huge 94 percent admit to shouting out the answers to questions that contestants are struggling with". V (local paper; the poll was paid for by a sponsor of the quiz, so the figure is likely high)
- YouGov, 29 November 2024: "millions still tune in at least occasionally ... frequently playing along at home". V
- The Chase, 4 to 5 million viewers an episode in 2021; Jeopardy, on average 25 million a week. R (Wikipedia)
- BBC, 3 January 2013, on its antiques game: "the interaction builds on existing behaviour - who doesn't shout out what they think an item's worth?" The series editor: "informal guessing games people have been playing since the programme first began 35 years ago". V
- Score kept by hand while watching: Jeop Boardy, 240 US ratings (2020 to 2022); J-Challenge ("Stop juggling pen and paper"; "sometimes its easier to pause the show in order to catch up"), 1 rating; Podium; Coryat Scorer, 1 rating; 57 search hits on GitHub for "jeopardy score tracker", nearly all with 0 stars. V

### Counted use of near things
- BBC Antiques Roadshow red-button game: more than 1.5 million unique users from September to December 2012; those over 55 were 62% of its users and 48% of the audience. V. So the old, who watch most, played most.
- ARD Quiz App, Germany, July 2019: answers may be spoken; "more than 500,000 times" used since the start of the trial, first television quiz app to take speech, 1.5 million downloads. V. The app lives on (now ARD Interaktiv, updated 2 December 2026, 639 ratings), with prizes, for ARD's own three or so shows.
- Channel 4, The Million Pound Drop: over 3 million downloads by 2014, nearly 10% paid. V. Correction to a tempting headline: "Channel 4 second screen experiment failed to reach scale" (2017) is about its Twitter companion 4Now and not about this game. V

### Who tried it and what became of it
- Jeopardy! PlayShow, Sony Pictures Television. Fire TV beta, March 2018; PlayStation and Xbox, October 2020; Switch, August 2022; an Emmy award (the maker's page). You bought old episodes (5 for 4.99 dollars, 20 for 14.99), buzzed on the phone and spoke. "Game services will end by September 29, 2023", in no store today. V
  - The maker's own words for the wish: "sitting on the couch ... responding (or excitedly yelling) out to Alex Trebek ... you're secretly keeping score against everyone in the room". V
  - What reviewers held against it: price per episode and two free episodes only (AFTVnews, 2018); "it doesn't always work that well. Sometimes the game doesn't register what you're saying at all ... every answer is a dice roll" (A.V. Club). The same review calls it "a great way to watch Jeopardy!". V
  - No statement by Sony on why it ended was found. Its voice games had gone to Volley under licence. R
- Student demonstration, before June 2017: "a telesync'd demo that let you play along with a Jeopardy episode by yelling answers at your phone", credit only "if you beat the contestant"; "Our model user was 'people who yell answers at the screen when Jeopardy is on.'" Went no further. V (Hacker News comment 14639363)
- A company on pre-iPhone telephones, live with the broadcast: "went under"; "I've still never seen any technology like it". V (Hacker News comment 27230291)
- Jeopardy! Scorekeeper, a handheld of the 1990s: "marginally successful". V (BuzzerBlog, 2018)
- BBC app, January 2013: needed inaudible marks "embedded ... in the soundtrack of the programme" and prepared questions. V. When and why it ended was not found.
- Play Along: TV Quiz Companion, Britain, August 2022: "Always shouting answers at the TV? ... Play along ... while the Play Along app keeps the scores". 0 ratings, never updated. V. Whether it listens is not said; nothing suggests it does.

### Why they stopped, and what is different
- Every one of them was tied to one programme and needed its owner: marks in the sound, a cue sheet, or bought episodes. I, resting on the BBC's and Sony's own descriptions.
- The other ones asked for a hand on the screen while the show ran. V (J-Challenge's own text)
- Different now: recognition runs on the device, live, on any sound track (rows 13, 14, 19), so the phone can follow whatever show is on without its owner. A language model can know the answer from the question and judge a loose reply; the show's own host confirms it seconds later. I for the second part, untested.
- On a computer the new parts fit exactly: the show's tab is one track (row 13), "all" echo cancellation takes it out of the microphone (row 20), so your voice is clean. V for the parts, I for the whole.
- Proof that a developer may: "MediaStreamTrack support allows websites to use the Web Speech API to caption other sources of audio including remote audio tracks" (Chrome status 5178378197139456). "neither audio nor transcribed speech are sent to a third-party service" (6090916291674112). Limits: local recognition is on computers, not Chrome on Android; a page on an iPhone gets Safari's older recogniser, so on phones a native app is the better vehicle.

### Search for a living copy
English (four wordings), German, French, Japanese web searches; Apple's search in the US, British, German, French stores until it refused; seven GitHub searches; five Hacker News searches. No product that listens to any show and scores what you call out. Not searched: Google Play from inside, television makers' own app stores, Reddit.

### The best argument against it
1. The shouting is already its own reward, and those who want a score are few: the scoring apps have between 0 and 240 ratings.
2. A television, two people and a dog in one room: the machine must tell your shout from the contestant's, within a second. One false bell and the charm is gone. Nobody has shown it working.
3. Quiz watchers are older and on the sofa without a phone in hand; it has to be started for every show.
4. ARD shows that a broadcaster can do it with prizes. If it were loved, others could follow.
5. In a family it becomes a contest between people whom the phone cannot tell apart.

Why someone would open it in the second week: the show is on again tomorrow at five, and so is yesterday's near miss. Nothing has to be kept.

Scores: new 6, use 5, build 5.

## 6. What would settle it
One afternoon: play three recorded quiz shows from a television loudspeaker, call answers from two metres, and count right bells, missed bells and false bells. Then lend it to ten quiz watchers for a week and count the evenings.

## 7. New facts for ideas already judged
- Talk that melts into a murmur (stands): on a computer a plain page can now take a tab's sound, change it and leave out its own (rows 21, 22). So a trial with real people needs no app store. V for the parts; I for the whole; muting the original tab was not checked.
- Row 30 and 31: since iOS 27 an iPhone app, and in part a page, may watch the screen for as long as the person allows. This touches the judged "arrow on the phone's own screen" line. It does not change the crowd of copies found there.
- Turn your head and the screen becomes a window: exists since September 2025.
