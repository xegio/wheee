# Seed: models that make music, voice, pictures and speech translation in real time

By the researcher, 26 December 2026. Marks: **verified** = I opened the source and it says so. **reported** = a search result's title or a secondary source says so. **inference** = my own reasoning.

## 1. The facts

(see the end of this section for pages that could not be opened)

- An open music model released 8 December 2026 listens to a live sound (instrument, humming) and plays a matching part. It works 320 ms ahead, so its part lands in time. It runs on a MacBook with an Apple chip. Weights are free to use with credit (CC BY 4.0). No measurements published yet; the claims are the maker's. **verified** as a secondary account dated 10 December 2026 (https://rits.shanghai.nyu.edu/ai/magenta-realtime-3-listens-and-plays-along-320-ms-ahead/)
- Its forerunner (June 2026) runs on a laptop and is steered by text, sound and MIDI with about 200 ms delay. **reported**, titles (https://magenta.tensorflow.org/magenta-realtime-2 ; https://mer.vin/2026/06/magenta-realtime-2-open-local-live-music-model-with-midi-and-200ms-latency/)
- A live speech-to-speech translation service for developers opened on 9 June 2026, 70+ languages, streaming. **reported**, titles (https://ai.google.dev/gemini-api/docs/live-api/live-translate ; https://9to5google.com/2026/06/09/gemini-3-5-live-translate-meet/)
- One flat photo becomes a scene with depth in under a second, with an open model from December 2025 that others have converted to run on Apple phones. **reported** (https://9to5mac.com/2025/12/17/apple-sharp-ai-model-turns-2d-photos-into-3d-views/ ; https://huggingface.co/pearsonkyle/Sharp-coreml)

## 2. First ideas, one line each

1. The whisperer: a foreign song plays, and between the lines a quiet voice in your ear says what is being sung, as Polish television does with films. (earphones, car)
2. The other side's commentators: your team's match with the rival country's radio voices, in your language, in step with your television. (television and phone)
3. The world's radio, understood: turn the dial and every station speaks your language. (phone, home speaker)
4. Talk that melts: the podcast you fall asleep to keeps its voice and its tune, but the words slowly stop meaning anything. (earphones, bed speaker)
5. Hear your own language as a foreigner does: five minutes in which your own radio turns to sounds. (earphones)
6. The window you miss: your own photo of a loved view on the television, with the light and the weather that place has now. (television, old tablet)
7. Slide your own voice across a map of accents, or back through the centuries. (phone)
8. The noise joins the band: the drill, the train and the dishwasher become the rhythm of the music in your ears. (earphones)
9. Read any book aloud and an orchestra scores it, following your voice. (phone, speaker, bedtime)
10. The cinema organist: a silent film, or your own home video, on the television, and your one finger on the phone always plays the right accompaniment. (television)
11. The band that follows you: play three bad notes on any instrument and good players join in. (laptop)
12. A choir of you: hum one line and hear forty of you in a cathedral. (earphones)
13. Hum and be a cello. (earphones)
14. Lean into the old photo: the television is a window, and the picture shifts as your head moves. (television)
15. The photograph at life size: hold up the phone in the old living room and see 1978 through it, at true scale. (phone)
16. Grandfather in your language: the family tape, in his own voice, but understood. (computer)
17. Tell a kitchen you remember until it is right: "no, the window was on the left". (television, voice)
18. The song you love, sung in your own language by the same voice. (phone)

STATUS: finished. 25 web searches, all used. The shared page reader refused most of my requests (its hourly budget was spent), so only three web pages were opened in full. Store entries were read through Apple's own store search and lookup; "failed" searches there are marked. GitHub was searched through its own search. No app was run. I did not search Google Play directly.

Pages I wanted and could not open: the maker's pages for the music model of June 2026 and for the live translation service; Apple's forum answer on whether outside apps may use its photo depth scenes; the 2026 JMIR Formative Research paper that came up for "falling asleep to podcasts" (e95064), so I do not know what it says; the Spotify idea page asking for lyric translation, so its votes are unknown; US patents 10,762,928 ("Cognitive media playback") and 5,151,080.

## 3. The two that survived

### A. Talk that melts (earphones or bedside speaker, at night). Never done, as far as found.

**What it is.** You put on the podcast you always fall asleep to. For some minutes it is normal; then the same people go on talking in the same warm voices, but the words slowly come apart until there is nothing left to follow, only company, and at last it sounds as if they were in the next room.

**Wanting.**
- 38% of 1,000 Americans asked say they cannot sleep in silence; 49% of Gen Z rely on sound to fall asleep. **reported** (Talker Research, in Tom's Guide, page opened)
- One sleep podcast, Nothing Much Happens, has about 200 million downloads and up to 200,000 listeners on a day; there are now hundreds of such shows. **verified** that The Hustle says so. They are made to be dull on purpose: people already look for talk with the meaning taken out (inference).
- mySleepButton (2014, 215 US ratings) and several copies play random words so that the mind has nothing to hold. **verified**, store entries.
- According to PubMed's abstract of Legendre and others 2019, the sleeping brain "amplifies meaningful speech compared to irrelevant signals" in light sleep, and stops doing so in deep sleep. **verified**, abstract only (https://doi.org/10.1038/s41562-018-0502-5). That gives a reason to remove the meaning and keep the voice, but the study did not test falling asleep. **inference**

**Search for it.** Web in English, German and Chinese, plus a patent wording; Apple's store in the US, Germany, Japan, Korea and China (the Japanese and British searches partly failed); GitHub, six wordings, nothing.
- Sleepcast! (5 US ratings, May 2025): sleep timer, volume fade, motion check. Mixle (2 ratings, Feb 2025): puts rain on top of the podcast and fades both. Overcast, Castbox and others: timers. **verified**, store entries. None changes the words.
- Patents exist on lowering or pausing playback when the listener dozes (11,423,899; 11,483,619; 9,665,169). **reported**, titles. 10,762,928 is unread and could be nearer.
- Two colleagues wrote the same idea down independently (`need-night-tired.md`, idea 2; `dev-app-sound.md`, idea 1). The first found nothing in two searches.
- A general assistant does not do it when asked: it does not sit in the player at night.

**How (inference, not built).** Podcast feeds are open, so a player may fetch the file and work on it beforehand, on the phone. Simplest: cut the speech at syllables and swap more and more of them for others by the same speaker with like pitch and length, so the melody of the sentence stays. Better: a speech model that keeps voice and rhythm and replaces the sounds. Last stage is plain filtering and room echo. Nothing has to happen live. Films, streaming services and another player's sound are out of reach on an iPhone.

**Why nobody has done it (inference).** Player makers work at keeping words clear. Sleep firms make their own shows. Everyone treated the problem as "when to stop", not "what to take away".

**Against it, hard.** Many people want the content: the thread is what keeps their worries away, and when the words go, the worries may come back. Half-understood speech can be harder to ignore than clear speech, and can sound eerie. A quiet timer is free and good enough. Overcast could add it in a month. No study shows that it brings sleep sooner. I found nobody asking for exactly this.
**Numbers.** New 6, use 6, build 7. **Cheapest test:** make three versions of one episode by hand (normal, volume fade, melting) and give them to fifteen people who already sleep to podcasts; ask after a week which one they put on.

### B. The whisperer (earphones, car). Never done, as far as found.

**What it is.** A song in a language you do not know is playing while you walk, cook or drive. In the gaps between the lines a quiet voice tells you what was just sung, like a friend leaning over; once you know the song, it falls silent.

**Wanting.**
- Musixmatch, whose pages stress translations in 60+ languages, has 9,158 US ratings; Genius 79,763. **verified**, store entries; the ratings are for the whole apps.
- Spotify brought lyric translation to everyone in February 2026 after a user request thread at least 15 pages long. **reported**, titles; votes not read.
- At least five add-ons for Firefox and Chrome do nothing but translate Spotify lyrics. **reported**, titles; users not read.
- In Poland foreign films on television are heard with one calm voice speaking the translation over the original. General knowledge, no source opened. It shows that people can like a voice laid over a voice.
- Every one of these needs eyes on a screen. Music is mostly heard while the eyes are busy (colleague's note, `joy-music.md`, finding 2).

**Search for it.** Web in English and Japanese; Apple's store in the US, Japan, Germany, Poland, Russia, Turkey, Spain and Korea (some failed); GitHub, five wordings.
- SongSense (8 US ratings, Jan 2026), LyricsForMe (Korea, 0), vibeduck (Germany, 0), Song Lyrics Translator (0), LyriGo (5): translated lines on a screen in time with the song. **verified**, store entries or their first lines. None says that it speaks.
- RadioSerra (2 US ratings, March 2026) speaks a translation over foreign radio but by design goes quiet when a song starts. **verified**. It is the nearest in form.
- Live translation in earphones is built for conversation; I found no page that says what it does with singing. **reported**, titles only. **An open door:** if it handles singing, much of this falls.
- A general assistant can tell you what a song means. It does not drop the line into the right gap.

**How (inference).** Lines with their times come from a lyrics service; the player tells the app where the song is; the app lowers the music for a moment and speaks. The wording must be cut to fit the gap: the sense of a verse in six words, not a full translation. Rap and dense songs have no gaps, so there it says one line per verse.

**Why nobody has done it (inference).** Lyrics firms license words for screens. Everyone copied karaoke, which is for the eyes.

**Against it, hard.** Talking over a song you love is close to a crime; many will switch it off in the first minute. Not knowing the words is part of the pleasure. It is used once or twice for a song, so its life depends on a flow of new foreign songs. English speakers hear few of these, though the rest of the world hears many. Spoken lyrics need a licence, and lyric owners sue. Spotify already has the lines, the times and a talking host, and could do it in weeks.
**Numbers.** New 6, use 5, build 6. **Cheapest test:** ten songs prepared by hand, twenty people, one walk; count who plays a second song with the voice still on.

## 4. Dropped, with the reason

- 3 The world's radio, understood: exists. RadioSerra speaks it; Radio CC (Nov 2026, 0) and RajiTabi (24 Dec 2026, 0) show subtitles in Japan. **verified**. Technically solved this year; I have no evidence of wanting beyond Radio Garden's 2,347 US ratings.
- 6 The window you miss: YoWindow (1,047 US ratings, 2013) is a landscape that follows the real weather; Samsung has a wallpaper that changes your own photo with weather and hour (**reported**, titles); Chronoscape (Aug 2026, 0 ratings) does chosen places; television apps do stock video. **verified** for the store entries. Only "your photo, that place's weather, on a television" is left, a step on top of things already there. The best of the dropped.
- 8 The noise joins the band: RjDj and its followers did it from 2008; Roomtone (June 2026, 0 ratings) and soundtronics (0) do it now. **verified** for the last two. Better music from a model is a difference, but nothing shows that people went on wanting it.
- 11 The band that follows you: eight public projects between 10 and 13 December 2026, days after the new model (sidejam, 16 stars). **verified**, GitHub. It needs a strong computer.
- 5 Hear your own language as a foreigner: videos of it have been popular for years (**reported**), but it is five minutes of wonder, once. Its mechanism lives on in A.
- 2 The other side's commentators: general live translators advertise it (Seagull, title only); useful on a few evenings a year and the radio rarely keeps step with the picture.
- 7 Your voice across accents or centuries: accent changers are many (Eleven Labs, Krisp, Kapwing, titles); a laugh, not a second visit.
- 9 Read aloud and be scored: Novel Effect does it for chosen children's books (general knowledge, not checked); parents only.
- 10 The cinema organist: charming, but nobody was seen wanting it. Not searched.
- 12 A choir of you, 13 Hum and be a cello: Voice Band did it in 2010 (2 US ratings), Voice Synth since 2013 (3,073). **verified**. Wireless earphones answer too late.
- 14 Lean into the old photo: TheParallaxView (2018, 330 ratings) shows the head-following trick. **verified**. Apple shows depth photos itself (general knowledge).
- 15 The photograph at life size: Core Memory is close (`judged-so-far.md`); twice a year at most.
- 16 Grandfather in your language: dubbing services do it when given the file.
- 17 The remembered kitchen: an assistant that draws does it when asked.
- 18 The song sung in your language: song makers that take lyrics do it; rights are the wall.
