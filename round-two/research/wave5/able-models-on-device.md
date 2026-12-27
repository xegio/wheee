# Wave 5: what models that run on the device a person already owns made possible, 2025 and 2026

Written by the researcher, 27 December 2026. Tags: **verified** (source opened, it says so), **reported** (a secondary source says so), **inference** (own reasoning).

## Registers used

- Apple, Foundation Models updates page (all entries, Feb 2026 to June 2026). verified
- Apple, updates pages of 18 other frameworks asked for: Speech, Vision, App Intents, Core Spotlight and Visual Intelligence had dated 2025 or 2026 entries; seven addresses answered 404. verified
- Apple, WWDC26 guides for iOS and Apple Intelligence (whole pages). verified
- Google, ML Kit release notes: every entry from 30 Sept 2024 to 8 Dec 2026. verified
- Google, LiteRT-LM Gemma 4 page with its table of measured speeds. verified
- Google Chrome, built-in AI interfaces, status table of 2 Dec 2026. verified
- Hugging Face model register, 18 kinds of model, 40 most active of each, kept those made since January 2025 and small enough or of unstated size: 457 lines. verified as a listing only

## Rows: what a program can do on a person's own device that it could not do before (all verified on the maker's page unless tagged)

Format: date | name | what is new | where it runs, limits.

Google, ML Kit for Android (https://developers.google.com/ml-kit/release-notes)
1. 14 May 2025 | ready-made summary, proofreading, rewriting, image description | text and picture work with no server and no fee | phones with the built-in model only
2. 29 Oct 2025 | Prompt interface | free prompts with text and pictures | same
3. 28 Jan 2026 | Speech recognition | microphone or file to text; basic mode needs no particular phone, advanced mode uses the built-in model | from Android 8 (basic)
4. 2 Apr 2026 | choice of model version, preview of Gemma 4 | more than 140 languages, pictures and sound (maker's post) | preview phones
5. 14 Jul 2026 | several pictures in one question | compare pictures with each other | built-in model phones
6. 14 Jul 2026 | fixed answer shapes, system instructions, thinking | dependable answers for programs | same
7. 14 Jul 2026 | answers up to 4,096 tokens | longer texts | same
8. 26 Oct 2026 | Text to speech, natural voices, 21 locales | reads aloud naturally offline | alpha
9. 26 Oct 2026 | Speech translation | spoken sound to text in another language, live | alpha
10. 26 Oct 2026 | Embeddings for text and pictures in one space | find a picture by meaning, offline | alpha
11. 26 Oct 2026 | Agent interface, calls to the app's own functions | alpha
12. 26 Oct 2026 | word timings in recognition | jump to the spoken word
13. 8 Dec 2026 | Decisions | "Ask boolean, choice, or score questions about text and images, and get decisions with calibrated probabilities" | alpha, 19 days old
14. 8 Dec 2026 | word highlighting in speech synthesis
15. 8 Dec 2026 | recognition of files "faster than real time" in streaming mode
16. 8 Dec 2026 | Prompt interface leaves beta (1.0.0)
17. list of phones with the built-in model: about 100 models, all from the upper half; no cheap phone (verified list, inference on price)

Apple (https://developer.apple.com/documentation/updates/ and the WWDC26 guides)
18. Feb 2026 | better on-device model, 4,096 tokens of context | iOS 26.4
19. Feb 2026 | fewer wrong refusals
20. Mar 2026 | Python access to the on-device model on a Mac
21. Jun 2026 | pictures in the prompt, on the device, with text reader and barcode reader as tools | iOS 27
22. Jun 2026 | any model behind one interface | iOS 27
23. Jun 2026 | free use of the larger private-cloud model for makers with fewer than 2 million first downloads | free per use for a small maker, but needs a connection
24. Jun 2026 | Core AI: bring your own model, "zero server dependencies and zero token costs" | all Apple platforms
25. Jun 2026 | Spotlight search as a tool for a model | only the app's own index
26. Jun 2026 | Music Understanding: sound analysed "across six dimensions on your device" | iOS 27
27. Jun 2026 | generated subtitles and subtitle styles | session title only
28. Jun 2026 | long-running intents in the background
29. Jun 2026 | speech analyser reads directly from file, asset or microphone
30. Jun 2025 | document reader with structure; smudged-lens detector
31. Jun 2026 | what is on screen in an app can be named to the system assistant
32. Dec 2026 | an app can offer the assistant its own tools | developer preview
33. Jun 2026 | Image Playground through a private cloud, any style | app interface

Chrome (https://developer.chrome.com/docs/ai/built-in-apis, state of 2 Dec 2026)
34. Chrome 138 desktop, 161 Android | Translator in any web page
35. Chrome 138, 157 Android | Language detector (written text)
36. Chrome 138 | Summarizer
37. Chrome 148 web, 138 add-ons | Prompt interface: a page can use a model with no key and no fee
38. trial | Writer, Rewriter, Proofreader

Speeds (https://developers.google.com/edge/litert-lm/models/gemma-4)
39. Gemma 4 E2B, 2.58 GB: 52 tokens a second on a Galaxy S26 Ultra, 56 on an iPhone 17 Pro, 160 on a MacBook Pro M4, 48 on an Intel Lunar Lake laptop, 8 on a Raspberry Pi 5
40. Gemma 4 E4B, 3.65 GB: 22, 25, 101 (M4 Max), 25 and 3 on the same kinds of machine
41. first word after 0.3 seconds on both phones (E2B, graphics chip)

Open models of 2025 and 2026 (each at https://huggingface.co/ and the name; cards read, first part)
42. TelegramMessenger/TinyASR, 17 Dec 2026 | speech to text, 75 languages, 30 to 38 MB each, 39 times real time on a Galaxy Z Fold7, 60 times in a browser on an M5 Pro
43. sahilmahendrakar/Earlybird-29M, Nov 2026 | 16.8 MB; writes a word on average 90 ms BEFORE it has been finished, and guesses the next two words
44. desert-ant-labs/who | says who spoke when; "a minute of audio takes 19ms on an iPhone 18 Pro"; 32 MB; also in the browser
45. nvidia/Nemotron-3-Diarization, 99M | up to eight speakers, live
46. arbazsiddiqui/voxlock, Oct 2026 | keeps one voice, 24 ms delay, ordinary processor
47. inworld/voice-isolator v1.5, Dec 2026 | takes voices out of noise and music, keeps the rest as a second track
48. desert-ant-labs/clear | cleans speech, phone and browser
49. facebook/DeFormer, Dec 2026 | 12 kinds of instrument apart; small form 46M
50. LiquidAI/LFM3-Omni-2B, Oct 2026 | sees, hears, reads, speaks in one 2.2B model made for phones
51. LiquidAI/d1-Omni-2B, Oct 2026 | yes or no, choices, numbers and places in pictures or sound, with a probability, in one pass
52. EdgeInstant/EdgeIn-Omni-2B, Dec 2026 | talks and listens at once on a board of about 100 dollars, answer after 0.8 to 1.4 seconds
53. higurashi-ai/Haru-4B, Nov 2026 | listens and speaks at the same time, 9 languages
54. google/magenta-realtime-3, Dec 2026 | music made live, sound in and sound out (terms page only read)
55. ACE-Music-V1-Flash, Dec 2026 | whole songs on one's own computer (listing only)
56. apple/DepthPro2-S, Nov 2026, 24M | depth of every picture of a film; research use only, so closed to a product
57. apple/FLiTo, Dec 2026 | an object from one photograph in 3.2 seconds on a laptop (M5 Max)
58. facebook/grog3d, Nov 2026 | a whole room from one or more pictures, fills in what was not seen (needs a large graphics card)
59. superwhisper/s2-bonk, Dec 2026 | notices when a person makes a sound effect with the mouth instead of a word
60. juansebsol/tiny-voice, Dec 2026 | learns a new word from eight tries on a 240 MHz chip
61. mrfakename/overtone, Dec 2026 | gives back the treble to squashed music files, 1.4 to 4.2 times real time on a Mac
62. gradium/phonon-4.5m, Dec 2026 | a speaking voice of about 7M numbers (listing only, card closed)
63. neuphonic/neutts-mini-1, Dec 2026 | copies a voice on the device (listing only)
64. baidu/Unlimited-SVG, Nov 2026 | any picture redrawn as lines that can be edited
65. nvidia RE-USE-laughter, Sept 2026, 10M | cleans sound while keeping laughter (listing only)
66. b-straub/LightOnOCR-3-1B-Historic-German-Handwriting, Oct 2026, 1B | reads old German handwriting at home (listing only)
67. ibm-granite tspulse and ttm, about 1M | reads any row of numbers over time (listing only)
68. microsoft/Aion-1.0-Instruct-2.3B-ONNX-WebGPU, Nov 2026 | model for the browser (listing only)
69. lip readers for one's own computer: SilentWhisper 3.5 (Dec 2026), word error 58% and 40% on its two silent test sets (verified, its page)

Looked at: about 40 release-note entries, 18 Apple update pages, two session guides, 457 model lines, 29 model cards (3 closed). Not opened: neudecide, Marlin-2B and phonon cards (sign-in needed), Apple's seven missing update pages.

## Ideas written before sieving (62; two or more for each of the most promising rows)

Rows 3, 12, 15, 29, 42 (quick, small speech to text) with 10 (find a picture by meaning)
1. **The picture you are talking about**: you tell a story and the pictures of it come up on the phone by themselves. KEPT.
2. The same on the television for the whole room. Part of 1.
3. Your own old videos searched by what is said. Exists many times.
4. A long voice message becomes a page of pictures from your library. Weak.
5. Every voice message you ever got, read through for one forgotten recipe. Assistants and messengers do it.
Rows 42 to 45 with 63 (small voice copies)
6. **The podcast with a language dial**: your own shows, same hosts, a few words in the language you want, more each week. KEPT.
7. Any talk retold in simpler words, in the same voice. Near many learning apps; keep as a second setting of 6.
8. Your own voice reading you the news. Exists.
9. An audiobook you own, with its narrator's voice, in your dialect. Rights and quality.
10. The programme you know, half in your grandmother's language. A form of 6.
Rows 43 (a word before it is finished)
11. Subtitles that arrive before the words, glowing when the speaker surprises the machine. One evening.
12. Finish my husband's sentences: the phone says the end first. One evening.
13. A bleep that lands exactly on a swear word, live. Filters for swearing exist (ClearPlay, TVGuardian from memory).
14. A meter of how predictable a speech is. For debaters.
Rows 44, 45 (who speaks when)
15. **Whose voice is that?**: hold up the phone and it names the actor behind a cartoon, an advert, a dubbed film. TESTED, exists small.
16. How much you talked and how much she did. Exists.
17. Mute one person. Judged (B40).
18. The panel show sorted by speaker: only the funny one. Weak.
Rows 34, 42 (many languages, small)
19. **What language is that?**: a life list of the languages you overhear, as bird watchers keep. TESTED lightly, dropped.
20. Any radio station on Earth, understood, live. Exists small (RadioSerra, Wavescribe, in the project's own files).
21. The song lyrics in the language next to you on the bus. Weak.
Rows 47, 48 (voices lifted out)
22. The other conversation: what was being said behind you while you filmed. Close to B4, judged low.
23. The room without the voices: your holiday places as sound. Judged (B68).
24. The lecture without the cough. Exists as editing.
Rows 13, 51 (yes or no with a probability, on pictures and sound)
25. "Tell me when": an old phone watches for anything you name. Exists as programs for one's own computer, and large assistants began it in December 2026.
26. The best of 40 nearly equal pictures. Exists in photo apps.
27. **Muted words for your ears**: a topic you do not want is skipped in any podcast. TESTED, no exact product found, weak wanting.
28. The hourly news turned into birdsong on live radio. A setting of the adverts idea already judged (B20).
29. A door that knows the postman. Cameras do it.
30. The quiz that marks a child's drawing of a horse as "72 percent horse". One evening.
Rows 21, 30 and older text readers (all writing in all your photographs)
31. **Your own signs**: any message set in words cut out of your own photographs of shop signs, menus and shirts. TESTED lightly, not found, dropped as a pastime of a week.
32. A poem made of every sign you ever photographed. One evening.
33. The menu you had in 2019. Search does it.
34. All the street names you have photographed, as a map. Exists by place data.
Rows 39 to 41, 50 (a seeing model with no fee)
35. I spy with my little eye, with the phone as the other player in the car. Many small games.
36. Charades alone: you act and the phone guesses. Small games exist (inference, not searched).
37. The film told aloud to the cook. Judged (W2).
38. The unfinished things on your computer read overnight, and the best paragraph read back. Once.
39. What this drawer contains, after one photograph. Assistants do it.
40. A name for every cloud. Assistants do it.
Rows 52, 53 (listens while it speaks)
41. A passenger who says "mm-hm" on a dark road. Companions exist, safety doubtful.
42. A quarrel rehearsed at full speed, with interruptions. Many small apps.
43. Reading aloud together, the phone taking the second part of a play. Line-rehearsal apps for actors exist.
44. A radio host who stops when you answer back. Judged (answering a podcast).
Rows 54, 55, 49, 26 (music on one's own machine)
45. The song that goes on. Judged (W7).
46. Take out one instrument and play it yourself. Exists with many users.
47. The washing machine's rhythm finished by a band. Judged (X21, X47).
48. A lullaby that slows with the child's breath. For parents only.
Rows 57, 58 (things and rooms from photographs)
49. Your childhood room from three old snaps, to stand in. Core Memory and others; once.
50. Grandmother's vase, printed again. Rare.
51. The other side of a photograph. Built into phones as spatial scenes.
Rows 59, 60
52. Say "whoosh" and the text gets the picture of a whoosh. One evening.
53. The dog's name taught to a light switch. Weak.
Row 61
54. The mixtape of 1998 given back its treble. For those who kept the files.
Row 66
55. Great-grandfather's letters read at the kitchen table. Transkribus and assistants do it.
Row 67
56. The house's electricity read as a tune. Weak.
Row 69 (lips read by the front camera)
57. **Dictate without a sound.** Wanted, but at least five makers are at it. See dropped.
Rows 37, 68 (a model in any web page)
58. Any page's comments sorted by mood, free. Exists.
59. The recipe page with only the recipe. Exists with many users.
A microphone left on in private
60. What were we laughing at? Judged, new study found, see dropped.
61. The best sentence said at home today. Same objection: other people are recorded.
62. The word your household uses that nobody else does. Needs weeks of listening.

## Tests of the best

### A. The podcast with a language dial (idea 6). KEPT, first
What it is: you go on listening to the shows you follow. About three words a minute (one in fifty) come in the language you want, spoken in the host's own voice inside the host's own sentence. A dial goes from one word in fifty to whole sentences.

New ability, chain of four, all on the listener's own device:
- words with their times: speech recognition with word timing on Android, 26 Oct 2026; Apple's speech analyser reads from a file (verified, makers' pages);
- choice of word and translation that fits the sentence: Gemma 4 E2B, 2.58 GB, 52 to 56 tokens a second on two phones of 2025 and 2026 (verified);
- the host's voice: ZONOS3-Mini, Nov 2026, Apache 2.0, 43 languages, "It runs in real time on phones and laptops, including directly in the browser"; "in the browser on a Pixel 9" the first sound after less than 570 ms (verified, https://www.zyphra.com/our-work/zonos3-mini). The maker gives no figure for one foreign word placed inside a sentence of another language, and I did not listen to any (gap);
- "zero token costs" for one's own models in apps: Core AI, June 2026 (verified).
How an outside developer reaches the sound: podcasts are open files with public feeds. Shows that exist only inside one paid service are out of reach (inference).

Wanting that can be counted:
- Toucan does this to the words of web pages: 200,000 users, 1,400 ratings, average 3.5, last update 15 July 2025 (verified, Chrome's store, 27 Dec 2026). The project's own census called it "the one idea in this register that people plainly love" and noted that nobody had solved the phone.
- Duolingo Spanish Podcast mixes slow Spanish with an English-speaking host: 13,018 ratings on Apple's US page (verified, 27 Dec 2026), 170 episodes listed. "We put English in areas where we thought people would need a break" (NBC News, 2017, verified). Same page: over 108 million Duolingo users of Spanish.
- By hand and for books: Prismatext, 142 US ratings since Nov 2021 (verified); LingoBlend, slider from 10 to 80 percent, March 2026, 0 US ratings (verified).
What it does not show: that people want their favourite show touched. Nobody was found asking for it. The two counted uses are of reading a web page and of a show made for learners.

Does it exist?
- Real podcasts with transcript, tap and translate: EarDrift (0 US ratings), Podling, Lightcast (3), Chorus (1), Language Podcasts (2), Duetbook (27 Oct 2026, 0 ratings; it reads each whole sentence again in your language, before or after). None changes words inside the host's speech (verified from their store texts or sites).
- Twilingua: a bilingual podcast "built from real news" (title of its own page; the page itself would not open, so the way it mixes is NOT verified). It makes its own episodes as far as titles show.
- GitHub: six repositories named diglot weave, 0 or 1 stars, all text; victor823543/language_audio (2024) joins whole sentences of two audiobooks, one demo book. grumby42/diglot-weave (14 Nov 2026) has dialogues that begin in one language and end in the other, read by the device's voice, written by hand.
- Spotify's voice translation (2023) turns whole chosen shows, not a part (reported, titles).
- Would an assistant do it when asked? It can write a mixed text or make a new mixed programme. It does not alter the show in your player (inference).
- Searched in English, German, Japanese; Apple's store in the US partly refused (403 on about half the calls), Google Play only through web search. So "not found" is moderate evidence.

Evidence that mixing teaches: several small classroom studies of mixed texts, for example 60 students in Iran, 2014 (abstract only, verified as an abstract). None found on sound. Weak.

Against: (1) the text form has existed since 2010 and most people do not use it; (2) a foreign word in the middle of a joke spoils the joke; a badly placed one is worse than none; (3) copying a host's voice without asking, even privately, may offend hosts and shop reviewers; (4) people who do not want a language, perhaps half, have no use for it; (5) the best shows are leaving open feeds.

### B. The picture you are talking about (idea 1). KEPT, second
What it is: you are telling somebody about the wedding or the dog, and the phone in your hand already shows your own pictures of it. Only you see them until you tap one.

New ability: pictures and words in one space on the phone (Android embeddings, 26 Oct 2026: "Generate vector embeddings for text and images"); live speech to text on the phone at 30 to 38 MB for 75 languages (TinyASR, 17 Dec 2026) or by the system. Two of the most private things people hold, the whole library and the talk in the room, never leave the phone (verified pages, inference on the join). Permission: full access to photos, which "only if they explicitly authorize it" (Apple, verified), and the microphone while the app is open.

Wanting:
- Whittaker, Bergman and Clough 2010, read in the parts on method and results: 18 parents were asked to show 71 family pictures more than a year old. 39 percent were not found; the average search took 182 seconds; "obvious frustration" (verified). It was on computers, before search by content. It does not measure today's phones.
- Samsung's Now Nudge (S26, Feb 2026) offers pictures from a trip when a friend mentions them, in typed chats of seven apps; Google's Magic Cue does the like (verified page reader for Now Nudge; reported for the second). So two large makers judged the moment worth serving, in writing only.
- Google's Visual Captions (CHI 2023): pictures appear as you speak in a video call. 10 people used it for a week, 4 of them in several meetings a day (verified). It could draw on a personal album, but in the study "we did not use real images from personal albums for privacy reasons". One person: "I don't want to show my personal album without confirmation." That is why the pictures must stay on your side until you tap.
What this does not show: nobody has tried it with their own pictures; no request for it was found; no survey of how often people hunt for a picture in company was found in two searches.

Does it exist? No product found, in English, Spanish and Japanese web searches and about eight wordings in Apple's stores (partly refused). Near: MeSee (blind users; asks by voice), Google Photos Ask (chat, on request), Bunlumi (46 US ratings, chat). Lab: Visual Captions; RealityChat 2024 for headsets.
Would an assistant do it? "Show me the pictures of the wedding" works when asked. The difference is that you do not stop talking (inference).

Against: (1) typing "wedding" takes five seconds and works since about 2017; (2) you must think of opening it before the story starts; (3) a phone that listens at table disturbs company; (4) the wrong picture at the wrong moment, an old love or a hospital, is worse than none; (5) names of people ("Anna's party") are not in the picture, and other apps cannot read the names given to faces (inference).

### C. Whose voice is that? (idea 15). Falls
Vazam (GitHub, June 2026) is exactly this, with 25 voices in its store; voxdetect.io has it in its title. No users seen. The hard part is the collection of labelled voices, and nothing of 2025 or 2026 changes that. Voice prints of real people also need care in law (inference).

### D. Muted words for your ears (idea 27). Not handed back
No exact product found in one web search and three store wordings. Skipper (46 US ratings, 2026) skips advertisements on the device, so the machine exists; InstacastPlus (2 ratings) skips chapters by a word in their title. People choose their podcasts, so an unwanted topic is rare there; on live radio it is the already judged idea of adverts turned to rain with another trigger. A useful second switch for that candidate, not a new one.

### E. Dictate without a sound (idea 57). Exists, and growing
"Show HN: Subvocal" (2 Nov 2026) got 849 points and 393 comments, the strongest sign of wanting met in this field (verified). It is a pair of glasses. For a plain webcam: SilentWhisper 3.5 (word error 58 and 40 percent on two silent sets), lip-dictation (57 stars, 26 Nov 2026), silent-chat, subvox-local, tacitpods (all verified on GitHub). Neither never done nor failed.

### F. Your own signs (idea 31). Not handed back
Ransom-note makers with drawn letters exist (Random Note, 1 US rating since Jan 2024, verified). None found that cuts the words out of your own photographs. The nearest things have almost no users, and text reading on photographs is old, so nothing is newly possible.

### G. What language is that? (idea 19). Not handed back
Assistants can answer when asked. As a life list it keeps a record of strangers' talk, and it is dull where one language is spoken.

### H. What were we laughing at? (idea 60). New fact for a judged idea
LaughAnchor (arXiv 2609.12642, Sept 2026): 12 people, three weeks; laughter found "moments they considered unlikely to record deliberately but valued retrospectively" (abstract only). The earlier objections stand: Reclip has thousands of ratings, and other people are recorded.

## Limits of this work
22 web searches with results read mostly as titles, 6 pages through the page reader (two failed). Apple's store search refused about half of the calls, so the store part of every "not found" is thinner than it should be. No model was run and no sound was heard. Speeds are the makers' own.
