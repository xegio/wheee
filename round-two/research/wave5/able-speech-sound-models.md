# What speech and sound models made possible, 2024 to 2026 (wave five notes)

By the researcher, 27 December 2026. Tags: verified = I opened the source and it says so; reported = a secondary source says so; inference = my own reasoning.

## 1. The registers, and how much of them I saw

- Open audio models: the public model index (huggingface.co) asked by script for eight sound tasks, sorted by likes and by trend. 3,701 models came back, 2,387 of them made between October 2024 and 27 December 2026. I read the names, dates and likes of the top 45 in each of the eight tasks (about 345 rows) and the model cards of 35 (nine more refused). The index holds many more; the tail below the top 300 of each task was not seen.
- One maker's whole shelf of small on-device models (desert-ant-labs, 28 models). Names read, 8 cards read. verified.
- arXiv titles in speech and sound since October 2024: 529 titles from 11 title searches, about 480 read. verified.
- Change logs of three large makers: Google's Gemini interface (sound lines read, September to December 2026), OpenAI's (sound lines read, all dates), ElevenLabs (December 2026 read, September to November skimmed). verified. No month before mid-2026 was read line by line for Google and ElevenLabs.
- Could not open: cards behind a licence button (sam-audio, stable-audio-3, personaplex, dots.tts.edit; known here only from the index), GitHub release pages of the speech toolkits (repository access not enabled), the change log of the ModelScope index. Apple's store search refused about half of the queries.
- Apple's own sound frameworks are in `able-apple-sound-camera.md` and were not repeated.

## 2. The rows (date | name | what a program can now do | where, limit)

Tag of all rows: verified from the index, the card or the change log, unless marked. "Index" = only name and date seen.

Speech out
1. 2024-12 | Kokoro-82M | good speech from an 82-million model | any laptop or phone; fixed voices
2. 2025-02 | Zonos v0.1 | voice copy with set feeling | graphics card (index)
3. 2025-03 | Orpheus 3B, CSM 1B | speech with laughs and sighs, talk that fits the last turn | index
4. 2025-04 | Dia 1.6B | two speakers with laughs from a script | index
5. 2025-04 | Chatterbox | voice copy from seconds, open licence | index
6. 2025-06 | IndexTTS-2 | feeling and length of speech set apart from the voice | index
7. 2025-08 | VibeVoice 1.5B | long talk among several voices | index
8. 2025-09 | NeuTTS Air | voice copy on the device | index
9. 2025-11 | Supertonic, then v3 2026-05 | 31 languages, runs entirely on the device through ONNX | phone, browser, computer
10. 2026-01 | Qwen3-TTS | copy, design by words, 0.6B size runs on a phone (an app of row N1 below does it) | -
11. 2026-03 | OmniVoice | voice copy in 600+ languages, 40 times faster than speech, whisper style, `[laughter]` | graphics card
12. 2026-04 | VoxCPM2 | 30 languages "no language tag needed", copy that goes on from a given clip and its text, 48 kHz | 2B, about 8 GB
13. 2026-06 | dots.tts, and 2026-08 dots.tts.edit | change words inside a recording | paper title and index
14. 2025-10 | Step-Audio-EditX 3B | change feeling, style, laughter of a recording by instruction, step by step | Chinese, English, Japanese, Korean
15. 2026-10 | Fish Drama-3 | laugh and sigh tags at a point; "editing as continuation": send the earlier take, get the changed line | server
16. 2026-11 | ZONOS3 Mini, 2026-12 Small | index
17. 2026-11 | Gemini voice remixing | alter a stored voice by words | paid interface
18. 2026-09 and 12 | Gemini voice copy | "voice replication" with consent check | higher tiers only
19. 2026-10 | OpenAI prompt-to-voice | a voice from a description, free to create | paid interface
20. 2026-12 | ElevenLabs Voice Design v4, voice remixing | age, accent, delivery of a voice by words | paid interface

Live talk
21. 2024-11 | hertz-dev | first open full two-way model | index
22. 2025-12 | PersonaPlex 7B | listens while it speaks, role and voice set | graphics card (index)
23. 2026-11 | Haru-4B | "listens and speaks at the same time", one step each 133 ms | research base model; small file versions exist
24. 2026-11 | RightNow Duplex | thinks while listening | own graphics cards
25. 2026-09 to 12 | GPT-Live-1, 1.1, 1.2 | full two-way speech at $0.05 a minute, live picture, `speech_eagerness` | paid interface
26. 2026-12 | Gemini Live Duplex 1 | the same at Google, sees one frame a second | paid interface
27. 2026-09 and 10 | LFM3-Audio-2B, LFM3-Omni-2B | hears and speaks, "designed to run efficiently on phones" | speech chat English only
28. 2026-03 | Gemma 4 E2B, E4B | hears speech on a phone | text out
29. 2026-10 | backchannel detector | tells "mm-hm" from "wait" in 40 ms steps, 734 thousand weights | any processor
30. 2026-11 | SAVA; 2025-09 smart-turn v3 | tells whether a speaker has finished | any processor

Who, when, which voice
31. 2025-04 | pyannote community-1 | who spoke when, open | computer
32. 2026-07 | Who | the same, a minute of sound in 19 ms on a phone | phone, browser; test stage
33. 2026-09 | Nemotron 3 Diarization | up to eight speakers, live | computer; phone versions made
34. 2026-10 | VoxLock | keeps one voice, removes the others, 24 ms, on an ordinary processor | -
35. 2026-11 | Voice Isolator | voice and the rest as two tracks that add up to the original; live form 63 ms | 48 kHz, open licence
36. 2025-12 | SAM-Audio | takes out or keeps any sound named in words | computer (index)
37. 2026-05 | Clear | noise and room echo off speech | phone, browser
38. 2025-11 to 2026-12 | FlashSR, LavaSR, Overtone | gives back the high part of dull recordings | small
39. 2026-09 | RE-USE-laughter | cleans speech without removing laughter | index
40. 2025-12 | papers on one-voice pick-up in ear buds, "sound bubble", distance choice (2026-11 and 12) | hardware makers

Speech in
41. 2025-04, 08 | Parakeet v2, v3 | fast text with word times | computer, phone
42. 2026-08 | Voz | ten minutes in about a second, 25 languages, word times | phone, browser
43. 2026-12 | TinyASR | 75 languages at 30 to 38 MB, also in the browser | -
44. 2026-08 | Align | word edges corrected, 970 KB | phone; 9 languages
45. 2026-05 | Uhm | finds every "um" to 20 ms | phone, 5 languages
46. 2026-08 | Ear | which of 102 languages is spoken | phone
47. 2026-01 | VibeVoice-ASR; 2026-05 MOSS-Transcribe-Diarize | text, speaker and time in one pass for long sound | computer
48. 2026-11 and 12 | Gemini 3.5 Transcribe, Transcribe 1 | 8 hours, 93 languages, own word list, edits by voice | paid
49. 2026-04 | "Selective attention": was the device meant? | paper

Translation
50. 2025-02 Hibiki; 2026-02 Hibiki-Zero 3B | live speech to speech with the speaker's voice, into English | open
51. 2025-07 | Seed LiveInterpret 2 | same, Chinese and English | paid (paper)
52. 2026, spring | GPT-Realtime-Translate | live speech to speech | paid
53. 2026-12 | Gemini 4 Live Translate | 70+ languages, under two seconds, keeps the voice | paid
54. 2026-12-21 | ElevenLabs Dubbing v2.5 | "dubs sung vocals in the same pass ... melody, rhythm and pitch"; no splitting first | paid; protected music stops the job
55. 2026-04 | MoVE | carries laughter and tears across languages | paper

Sound and song (only what touches speech; the rest is in `able-music-models.md`)
56. 2026-05 | Stable Audio 3 small, effects | any sound from a description, small | phone or laptop (index)
57. 2025-08 | HunyuanVideo-Foley; 2026-07 LTX foley | sound fitted to a silent film | graphics card
58. 2026-11 | DeFormer | twelve instrument tracks from a song | computer
59. 2026-12 | Magenta RealTime 3 | plays along live with whatever it hears, "on-device" | strong laptop
60. 2026-12 | ACE Music V1 Flash | whole songs faster than they play, on own machine, 30 languages | graphics card
61. 2026-09 | MuLaCover, YuE2 | a song again in another style or language | graphics card
62. 2026-11 | Groove | beats, bars, drum hits, sections of any file | phone, browser
63. 2025-02 | audiobox-aesthetics; 2026-02 music-aesthetics | scores how pleasant a sound is | small

Judging sound
64. 2026-11 | Qwen-Audio-3.1-Jev and Tiny | yes or no, choice or score for any question about a sound | server; Tiny on a computer
65. 2026-11 | Marimba | typed questions about eight seconds ("how many people are talking?") | small
66. 2026-12 | GPT-6.3 Astra | "can hear sounds a transcript leaves out" | paid
67. 2026-09 | Samsone | small open models that understand sound on the device | paper title
68. 2026-07 | BirdNET 3.0 copies | birds by ear | phone
69. 2026-05 | MeanVC2 | changes the voice live, 110 ms | computer
70. 2026-11 | Wav2Nano | mood of a voice in 157 KB | paper title

Near product seen while looking: N1 "Nobody Asked", iPhone, 19 February 2026: listens to the table and throws in jokes, language model and voice both on the phone, 0 US ratings on 27 December 2026. verified. It shows that the machinery of idea B fits in a phone with 12 GB of memory, and that being technically clever brings nobody.

## 3. The ideas, before sieving (52)

From rows 11 to 15, 42, 44 (words changed inside a recording, same voice)
1. Your own podcast slips into the language you are learning, a word at a time, in the host's voice. [kept, A]
2. American podcasts in your units: miles, Fahrenheit and dollars said as kilometres, Celsius and euros by the same host.
3. Any audiobook with your child's name for the hero's.
4. Swearing out, a softer word in, same voice. (exists for film)
5. A date-proof podcast: "last week" becomes "in March 2023".
6. The name you always mishear in a novel, said with a reminder: "Pyotr, the brother".
7. Your voice message mended: one word replaced without recording again.
8. A story whose places are your own streets.
From rows 14, 17, 20, 69 (feeling, age, voice changed)
9. The angry voice message, replayed kindly, same words.
10. A little better than me: tiredness taken out of your voice before it is sent.
11. Any narrator you cannot stand, changed to one you like.
12. The news read by somebody who is bored by it.
13. Your own voice at eighty.
14. A whisper in bed that arrives as your full voice. (Whispp; see `wave4/accessibility.md`)
From rows 21 to 30 (listens while it speaks)
15. The other half of the phone call beside you, invented as it goes. [kept, B]
16. Somebody who only says "mm-hm" while you think aloud.
17. Reading aloud in unison, so that two voices carry a tired reader.
18. A heckler for washing up.
19. A singing partner who waits for you.
20. The next line, whispered a beat early, when you sing without music to a child in the dark.
21. A crowd that sings the chorus back at you in the shower.
From rows 31 to 40 (one voice, or everything but the voice)
22. The nature film with the narrator taken out, animals and sea left in.
23. Commentator out, crowd in. (exists)
24. Laugh track off. (exists)
25. Your own voice taken out of your films, so that you hear what you talked over.
26. The concert clip without you shouting in it.
27. Everybody who ever spoke in your films, one short line each.
28. The sound of your kitchen with nobody talking.
29. All the times she said your name. (near B23)
From rows 41 to 49
30. What language is that? asked in a tram. (exists)
31. The "um" jar: hear only your own hesitations of a day.
32. The best sentence somebody said at the table, printed.
From rows 50 to 55
33. Radio from anywhere on Earth in your language, in the presenter's voice.
34. Any song sung to you in your language by the same singer.
35. Grandmother's tape, in her voice, in your language.
36. Two languages at one television, each in one ear.
From rows 56 to 63
37. The song leaves you alone for a few bars, and comes back in time. [kept, C]
38. The singer leaves, the band stays. (second form of 37)
39. You drum on the table and the song's own drums play only while you do.
40. The silent family film of 1965 with its sounds.
41. Your appliances get a band: the machine's hum is joined live.
42. Your messages sung.
43. A short song each morning about today's real weather.
44. The bells of your old town at the hours of the new one.
45. Whistle back: the room answers your tune a third higher.
From rows 64 to 70
46. "Tell me when they stop talking about football."
47. How many people laughed at that? A count for a joke told at supper.
48. The quietest minute your street ever has.
49. Read this message in the voice of the one who wrote it. (dropped in `wave3/habit-chats.md`)
50. The upstairs row turned into an opera.
51. Which of these two takes sounds kinder?
52. The phone that hums along with whatever is playing.

## 4. The sieve

- An assistant does it when asked, or a big product has it: 4, 12, 30, 36, 46, 51.
- Exists: 23 and 24 (browser add-ons, television settings), 33 ("World Radio: Live Translation", 0 US ratings, December 2026; "RadioSerra", 2 ratings, March 2026; verified), 14 (a funded company), 3 and 35 (dubbing services; inference), 34 (web tools under several names, titles only, reported; and the owners of songs stop it: row 54).
- Needs another person's voice without asking: 9, 11, 49. Dropped.
- One evening: 13, 18, 21, 26, 40, 42, 47, 50.
- Judged already in a near form: 27 to 29, 38 and 52 lean on B67, 41 on X21 and X47, 45 on B61.
- Real but thin: 2. Text unit converters for the browser have users (64,708 for one, `wave3/want-extensions.md`), so the wish is real; it is folded into A as a setting.
- Left: A (1), C (37), B (15).

## 5. A. The podcast that turns Italian

**What it is.** You press play on the podcast you were going to hear anyway. The host talks as always, but now and then one word comes in Italian, in the host's own voice, where the sentence makes its meaning plain. Next week there are more, and some day whole sentences.

**What makes it possible.** Word-timed text on the device in seconds (rows 42, 44). Speech that goes on from a given clip in the same voice and in 30 languages without a language tag (row 12), or words changed inside a recording (rows 13, 15). Only the changed phrases are made new, a few in a hundred, so the cost is small (inference). VoxCPM2's card: "Provide reference audio + its transcript for audio-continuation cloning"; "No language tag needed; input text in any supported language directly"; open licence; about 8 GB of graphics memory, so today a laptop or a small server, not a phone (verified, limits inference). Podcasts are ordinary files at open addresses, so any player may fetch and change its own copy (inference). Not tested by me: whether the seam can be heard. This is the first thing to build, one afternoon's work.

**Do people want it?**
- On paper and on screen, yes. Toucan, which changes a few words on the web pages you read: 200,000 users, about 1,400 ratings, 3.5 stars (verified, stored copy of the store page of October 2026). An earlier researcher called it "the one idea in this register that people plainly love" and noted that nobody had solved the phone.
- Books done this way for sale: Prismatext, 142 US and 48 British ratings since November 2021 (verified, 27 December 2026). Weeve (Dublin) sold the same; its app no longer answers in the US, British or Irish store (verified). So the wish is real and moderate, not a flood.
- By hand: Yuhua Ji, Xiamen, told his small stepdaughter stories in Mandarin and "smuggled in" English "beginning from 1% to 2% and on to 60%", because she would not bear lessons but loved stories (verified, TESL Canada Journal 1999). Later in school classes in two provinces for three years; he reports only that teachers and parents were pleased, no figures.
- **What the trials say, and it is mixed.** Blair and Morini 2022: adults learning Spanish, 32 invented words. Explained in English only: learned best, on both days. In mixed sentences: on the second day significantly better than in Spanish only (verified, abstract; the paper is closed). That is a comparison for new things defined aloud, not for one foreign word in an English talk. 2014, 60 Iranian pupils, mixed text, five lessons: better than the usual lesson (abstract). Salig and others 2025: 177 people who already spoke both languages recalled 54.6% of details in mixed sentences and 45.4% in unmixed ones (verified, conference abstract). No trial of mixed listening for beginners over weeks was found.

**Does it exist?** Not found. Looked: Apple's US store (seven wordings answered, about eight refused), the German store (one wording, no hits), web in English (three) and Spanish (one), GitHub (six wordings), Hacker News, the model index's demo pages. Nearest: "Diglot Weave" by grumby42, November 2026, 0 stars: written dialogues that slide into Spanish and can be read aloud by the device's voice (verified). A fixed text, not your podcast, not the speaker's voice. "lexweave", July 2026, 2 stars, texts only. About ten podcast apps for learners show text beside foreign talk (TinyLingo 2 ratings, E-clair 3, Glisten 27, PolyPod 7, Lightcast 3, Aisten 154); none changes the talk (verified from store texts). Spotify and others translate a whole episode in the host's voice (reported). An assistant cannot do it when asked, because the sound has to be changed.

**Why nobody has.** The trick was a reading trick for fifty years. Doing it to somebody else's recording needed copied voices that cross languages inside one sentence; good open ones date from 2026 (inference).

**Best argument against.** You listen to relax, and a foreign word every half minute is a pebble in the shoe. It puts words in a real person's mouth: hosts may object, and a player that hands out changed copies has a rights problem, so every copy has to be made for one listener. Words learned this way are nouns, and the grammar of the two languages does not mix. Prismatext's 142 ratings in five years are a warning. And people who do not want a language, perhaps half of everybody, get nothing.

Scores: new 7, use 4, build 6.

## 6. C. The song that leaves you alone

**What it is.** You sing along to your own music as you always do. Once in a while, without warning, the song goes silent for a few bars, and you carry on alone; then it comes back exactly where it would have been, and you hear at once whether you are still with it.

**Do people want it?** This is the best evidence of people doing it by hand that I found.
- The Whitney Houston challenge: one delayed drum beat after a silence, to be hit on time. Began April 2025, came back in October 2025, "nearly 25,000 videos" under one tag, one clip of a sports channel with over five million views (verified, Daily Dot). The writer adds that it is "nice when a TikTok trend isn't harassing or maiming anybody". Still played in schools and on radio in December 2025 (titles, reported).
- The same with Hilary Duff's "Come Clean" in 2022, and a "music time-out" trend that drew warnings for drivers (titles only, reported; the pages refused).
- A singing toy with one trick can be big: "Reverse Audio: Sing Challenge", out 31 October 2025, had 37,905 US ratings on 27 December 2026; "Say The Word On Beat: Go!", out February 2026, had 1,716 (verified).
- **What it does not show:** all of this is one song, for a camera, in company, for some weeks. Nobody was found doing it daily with their own music, or asking for it.

**Does it exist?** For the one song, yes: a web page (5 votes on Product Hunt, 2025) and three code projects with 0 stars. As a metronome that falls silent: "Rhythm Sense Test", March 2026, 0 US ratings (verified). For any song you play: not found, but this is the weakest search of the three (Apple's US store answered three wordings and refused about eight; GitHub five wordings; web in English four times; no other language). Karaoke tools take the singer out for the whole song and let you turn him down by hand (kaout for the Mac, October 2026, 0 ratings; Singsong 6; verified).

**How.** Silence needs no sound model: a player that mutes, or pauses and jumps, comes back in the right place. In a browser an add-on can mute its tab; on the phone an app can do it with its own player or with files the person owns (inference; the developer pages of the music services were not opened). The finer form, in which only the singer leaves, needs splitting (rows 35, 58) and the untouched sound. Beats found on the device (row 62; Apple's Music Understanding of 2026) let it choose a good spot and say "a tenth of a second early".

**Why nobody has.** A missing idea, not a missing ability; the craze that showed the wish is twenty months old.

**Best argument against.** The volume knob does it. The one-song toys that exist are ignored, and the metronome version has no ratings at all. Unasked silence in the middle of a loved song may annoy more than it pleases, and in a car it is a distraction. Only people who sing or tap along get anything.

Scores: new 6, use 4, build 8.

## 7. B. The other half of the call

**What it is.** Somebody near you is on the phone and you can hear only their half. You put in your earphones, and in their pauses a second voice answers: invented, plausible, a little absurd. The half-talk you could not shut out becomes a small radio play.

**Why it might work.** Half a talk is worse than a whole one, and it is known why. Emberson and others 2010: hearing half a conversation lowers performance on tasks, hearing both halves does not (verified, abstract). Marsh and others 2018, read in the main parts: twice over, solving problems suffered under half a call compared with both quiet and the full call (p < .001), with no difference between the full call and quiet; the effect vanished when the speech was made meaningless, so the cause is that one keeps guessing the missing part (verified). So the guess, supplied, might bring relief. **That last step is my inference. Nobody has tested an invented half, and a wrong guess followed by the real next sentence may hold the attention even more.**

**Has anybody done it by hand?** Yes, as a prank: Greg Benson sat beside loud callers at an airport and spoke the missing half into his own phone; "Cell phone crashing at the airport" had over 3 million views within days in December 2013 (verified, Global News).

**Can it be done?** Researchers in Washington set the task in November 2025: rebuild the missing speaker's turn from one side. Sixteen judges, reading and not listening, chose a large model's invented turns at least as often as the real ones; a small tuned model lost clearly to the real ones (verified, arXiv 2511.03056, read in part). They want summaries and guidance, and worry about privacy; amusement is not mentioned. On a phone the pieces exist (rows 27, 34; N1 above), but the small model is just the kind that did badly. Sending a stranger's voice to a server is not acceptable, so it has to run on the device.

**Does it exist?** Not found: web in English (three) and German (one), Apple's store (five wordings answered, two refused), GitHub (three), Hacker News (four), the model index.

**Annoyance.** 42% of people over 55 and 33% of those of 16 to 24, in a poll of 9,468 in Asia and the Pacific, named loud phone talk by passengers among their three worst irritations (verified, YouGov, April 2017). It shows annoyance, not a wish for this.

**Best argument against.** You already have earphones in; you would play music, which ends the annoyance for nothing. It listens to a stranger without asking, which is unlawful in places if anything is kept and unpleasant everywhere. In a noisy carriage the words will often not be caught. It is a joke that is told in three evenings.

Scores: new 8, use 2, build 4.

## 8. Order

A, then C, then B. None is strong. A is the only one that needs this field's new abilities and also hangs on a habit of every day. C has the best evidence of people doing it by hand. B is the oddest, and is handed on for its evidence more than for its chance.

## 9. Counts

Web searches 21. Pages opened with the page tool: 11 tried, 9 read, two failed at the site. Everything else came from interfaces made for programs and open papers.
