# Changing the sound of any other app: facts, ideas and tests

By the researcher, 26 December 2026. Marks: **verified** = I opened the source and it says so (or an earlier note in this project did and is named). **reported** = a secondary source says so. **inference** = my own reasoning.

STATUS: finished. 25 web searches used. The shared page reader refused most requests (its hourly budget was spent), so six decisive pages stayed unread; they are listed at the end.

## 1. The facts

- iPhone: Media Device framework, iOS 27 (September 2026). An app's extension appears in Control Center like a speaker; the system sends it the sound of whatever is playing, the app changes it and plays it on through the real speaker or earphones. **verified** (pragmaticaudio.com, 6 October 2026; Apple's framework page read by an earlier researcher)
- Chosen by hand; stays chosen until a restart; if the app is not running, iOS goes back to the old output after about six seconds. **verified** (same)
- Apps with a video loaded may be refused: Spotify with moving covers on, YouTube (sometimes), VLC (always). **verified** (same)
- Sound arrives as stereo, 48 kHz. **verified** (same, for that app)
- Rule on Apple's page: the containing app should do nothing else than deploy the extension and explain it. **verified** by an earlier researcher (`hunters/second-reading.md` 3.1). Apps with more functions are in the store all the same.
- Apps already living on it, all equalisers or effect boxes (Apple's store search, US, 26 December 2026, **verified**): Sound Relay Equalizer (20 ratings, 11 Nov 2026), AurisPEQ (39, 11 Nov 2026), RippleFX (14, 5 Nov 2026), Audiomaxxer (6, 12 Dec 2026).

## 2. Ideas from the ability, one line each (written before searching for copies)

1. Words that blur as you drift off: the podcast or film you fall asleep to loses its loud peaks, then its brightness, then its words, until only the warm voice is left. (earphones, bed)
2. Night Shift for sound: after dusk everything the phone or computer plays gets softer edges, as f.lux did for light.
3. In tune with the song: while music plays, every key you type and every chime of your computer is a note that fits that song at that second.
4. The song next door: any song you have on, live, as if it came from an empty mall, the flat below, a car in the rain, a radio in 1962.
5. Your own music breathes: a swell hidden in it that slows from your pace to six breaths a minute, and you follow without trying.
6. Take the words out: the singer vanishes from your own music while you read or write, and comes back when you stop.
7. Voices only: strip the music from any video (for those who avoid instruments, or cannot follow speech over music).
8. No mouth sounds: smacks, sniffs, swallows and breaths taken out of every voice.
9. The voice you can stand: a slider that warms a narrator or podcaster whose voice you cannot bear.
10. Say that again: the last twenty seconds of anything, slower and clearer, on one press.
11. Slower speech without falling behind: stretch the words, eat the pauses, in any app and in live radio.
12. The news, sung: any speech turned into melody live.
13. Pull one player forward: bass, drums, voice sliders on whatever is on.
14. Turn your head and hear the player you look at.
15. The singer steps back when you sing.
16. Commentator off, crowd on.
17. An audience for one: a cinema's laughs and gasps around you when you watch alone.
18. Laughter track removed.
19. Notched music for ringing ears, on any streaming service.
20. Your footsteps are the drummer, in time with and tuned to any song.
21. Old mono records opened out around you.
22. The song as it sounded to you at 20 (lost treble given back).
23. A choir joins: harmony voices added to any singer.
24. Swear words turned into a harp, when children are in the car.
25. Loudness war undone: squashed songs given back their quiet.

Added to the facts, from the code page of satomasahiro2005/ios27-media-device-passthrough (**verified**): the check for a video on screen runs only when the output is picked; a video started afterwards does not break it. Apple must grant the entitlement. The app has to stay running. No delay figure and no memory figure is given. Calls and games are not mentioned; that they do not come through is **inference**.

## 3. Trying to prove that the best four exist (first notes)

**A. Words that blur as you drift off (ideas 1 and 2 joined).** Searches in English, German, Japanese, patents, GitHub, Apple's store. Found: Mixle (2 US ratings; own podcast player, rain over the podcast, the volume fades, goes back to where you fell asleep, reads the watch), Sleepcast! (5 US ratings; timer that stretches when you move) - **verified**, store texts. Both are players of their own and only lower the volume. A patent application "Fade-out of audio to minimize sleep disturbance" (US 2022/0273909) - **reported**, title. "Prevent loud ads from disrupting sleep playlists" is a request in Spotify's forum - **reported**, title. Nothing found that takes the words away while the voice stays.

**B. In tune with the song (3).** Found: KeyKey (1 rating; every key a note, fixed scales), TapWriter Pro, KeyClicker, TapKeys, KeyPop (0 each), Menu Band (0) - **verified**, store texts. None listens to the song that is on. Notifications blended into the playing music: Carnegie Mellon's adaptive ringtones (2024), a Georgia Tech study, MIT's SoundSignaling (2018), a patent (US 8,452,344) - **reported**, titles. Research only, as far as found. Keytune (Product Hunt) and several Steam programs still to be read.

**C. The song next door (4).** Reverbify, Audio FX, slowed + reverb, AmbientVibe, Outside Sound (browser add-ons) - **reported**, titles; Music Sonic (11 ratings since 2016) - **verified**; RippleFX already has reverb "environments" for any app on iOS 27 - **verified**. Falls as new.

**D. Your own music breathes (5).** An MIT Media Lab study of 2019 made music that slows breathing; US 11,395,627 covers changing media so that breathing changes - **reported**, titles. Aria Breath (21 ratings), Allos (4), Breath Player (49 since 2018), Breathwork Music (0) - **verified**, store texts: all use music of their own.

**E. Take the words out (6, 7).** Many browser add-ons and apps remove voices (Karafilt, Sing, AI Vocal Remover, Karaoke Monster) - **reported**, titles. Falls as new.

**F. The voice you can stand (9).** Storytel's Voice Switcher does it for its books (**reported**, title of its help page); voice changers are many, for makers. For a podcast in any app: nothing found in one search.

## 4. More facts, by system

| System | Hear other apps | Change and replace their sound | Mark |
|---|---|---|---|
| iPhone, iPad (iOS 27) | yes, through the output picker | yes; stereo; picked by hand; app stays running; trouble with video apps; "does not work through CarPlay yet" and not on AirPlay speakers such as HomePod in two makers' words | **verified** (store texts of AurisPEQ and Sound Relay; Audiomaxxer says it does send to AirPlay receivers) |
| Mac | yes, "Apple's modern system-audio APIs", one permission | yes, whole system, "no drivers, no virtual devices" | **verified** (store text of AudiosteerEQ, June 2026); the process-tap page with its mute setting is **reported**, title |
| Windows | yes, per program (Microsoft's "application loopback" sample) | needs a driver or a virtual device | first **reported**, title; second **inference** |
| Android | yes, where the playing app allows it | only by a workaround (RootlessJamesDSP; its page has sections "Limitations" and "Spotify patch") | **reported**, title; the rest **inference** |
| Television, home speaker, games console | nothing found for outside developers | nothing found | **inference**, not searched |

- Three months after the change, everything found on it in the store is an equaliser with trimmings (EffectDeck, Pragmatic, Sound Relay, AurisPEQ, RippleFX, Audiomaxxer) or a walking guide (Ord). The most rated has 39 ratings. **verified** for the ones opened.
- The sound that arrives is the finished mix. An app can slow it or hold it back, but cannot run ahead of it. So matching a song to a faster step is impossible this way. **inference**
- Not established: how many iPhones run iOS 27; delay in milliseconds; memory allowed; whether calls or games pass; whether instruments can be split live inside this path on a phone. No one in the store claims to do that last thing on it.
- **What this device fact means for ideas (inference).** The iPhone door is real but heavy: open the app, pick an output, keep it alive, avoid video. It suits something you put on for an hour (bed, a walk), not something you reach for. On a computer, merely *listening* to the sound is far easier than changing it, and leads to fresher ideas: things that react to what is playing.

## 5. The ideas handed back

### 1. In tune with the song (computer). Never done, as far as found.
**What it is.** You have music on while you type. Every key you press now sounds as a soft note - piano, harp, a plucked bass - that fits the chord of the song at that second, so that writing an email becomes quietly playing along with the band.

**How.** The computer listens to its own sound, works out the twelve-note content and the beat about ten times a second, and gives each key a note from the chord that is sounding. No music on: no notes. The words typed are never kept; only that a key went down. **inference**

**Wanting.**
- Bongo Cat, a free cat on the taskbar that drums when you type, was among the biggest things on Steam; a headline says 210,000 players at once. **reported**, titles (PC Gamer, dlcompare, Windows Central). It shows that people keep a small thing on all day only because it answers their typing.
- People buy typing sounds: Klack, 4.99 dollars, "Featured in Forbes". **verified**, store text; no sales figure. Many others have 0 ratings.
- People already tap along on desks and wheels. **inference**
- KeyKey's maker writes: "Sometimes I catch myself typing extra just to keep the tune going." 1 US rating. **verified**

**What was found.** Searches in English and Japanese, GitHub, Apple's store.
- Chordana Tap (Casio, October 2013, last changed June 2020): analyses the chords of your own music files; you tap a pad and it always fits. 5 ratings in the US, 4 in Japan. Protected songs were shut out. **verified**. This is the nearest relative: same pleasure, but a separate thing to sit down to, and only for files.
- Typing makes notes without listening to the music: KeyKey (1), Piano Keyboard - Typing Music (280 since 2014), typing-composer and others on GitHub (0 or 1 star), Keytune (1 vote). **verified**
- Notices blended into the music: Carnegie Mellon 2024, MIT 2018, Georgia Tech. Research. **reported**, titles.
- Chord finders with many users show the chords but do not play for you: Chordify 34,297 US ratings, Chord ai 5,949. **verified**
- Unread and possibly nearer: Keytones on Product Hunt, eight Steam programs (their store gave no answer).

**Does an assistant do it when asked?** No. It lives in the fingers and in the second.

**Why nobody has done it (inference).** Makers of typing sounds chase the click of a real keyboard; makers of chord tools serve musicians. Hearing the computer's own output without installing a driver came to the Mac only in the last few years.

**Against it, hard.** It is a toy. Typing is bursty and unmusical: at sixty words a minute it is five notes a second, a patter that may spoil a song you love. Musicians will hear every wrong guess. People with music on while working want *less* in their ears. Typing-sound apps are mostly unused, so the need may be Bongo Cat's cat and not the typing. Wireless earphones add a delay between finger and note that can kill the feeling; it may need wires or loudspeakers. Reading key presses frightens people and needs a strong permission. It is no use to those without a computer, so "the vast majority" is a stretch.

**Numbers.** New 6, use 4, build 8. **Cheapest test:** one weekend's build for ten people; count who still has it on after two weeks.

### 2. The voice stays, the words go (earphones or bedside phone). Never done, as far as found.
**What it is.** You fall asleep to a podcast, a series or the radio in whatever app you like. Over twenty or thirty minutes shouts and loud adverts are pressed flat, the sound grows darker, and the words slowly melt into a murmur in the same voice, like hearing people you love talk in the next room.

**How.** Hold the loudness level, take away the high sounds, then smear the syllables, on a slow curve; stir and press once, and the words come back. All known signal work, no model needed. **inference**

**Wanting.**
- 52.7% of 1,250 US adults named television as their bedtime routine (Sleep Foundation poll, 2 to 3 June 2022). **verified**. It does not say how many fall asleep to it.
- "Prevent loud ads from disrupting sleep playlists" is a request in Spotify's forum; Pocket Casts' forum has two requests for even loudness. **reported**, titles.
- A page of figures says 38.2% of regular podcast listeners fall asleep to audio, but gives the same figure for two different things and links only to front pages. **I do not trust it and do not count it.**
- NightFlow's maker built an app only to stop "TV talking until morning"; 1 US rating. **verified**

**What was found.** English, German, Japanese, patents, GitHub, Apple's store.
- Mixle (2), Sleepcast! (5), NightFlow (1): own players or added rain; volume only. **verified**
- "f.lux for audio": f.low (2016, 3 stars) and QuietTime (2021, 4 stars, limits the volume). **verified**, entries.
- Volume faders for computers for over ten years (Sweet Dreams, VolumeOut). **reported**
- US 2022/0273909, "Fade-out of audio to minimize sleep disturbance". Title only; **may cover the darkening**. Must be read.
- Nothing found that keeps the voice and removes the meaning.

**Does an assistant do it when asked?** No.

**Why nobody has done it (inference).** Until September 2026 a phone app could do this only to its own podcasts; on an iPhone it could not touch another app. Sleep apps sell their own content. And everybody thinks of falling asleep as "turn it down", not as "take the words out".

**Against it, hard.** The free ways are good enough for most: a sleep timer, low volume, a dull podcast one knows. The story *is* what quiets some minds; when words fail, their thoughts may come back, or they may strain to hear, which wakes them. No study was found that a murmur sends people to sleep faster. The iPhone door is clumsy at the worst moment of the day, breaks on video apps, and cannot reach the television, where most people do this. Apple could add a slider. Special sleep players have hardly any users.

**Numbers.** New 6, use 5, build 7. **Cheapest test:** twenty people, their usual podcast processed beforehand as a file, one week with and one without; ask which they want tonight.

## 6. All the ideas, and why the rest were dropped

| Idea | Why dropped |
|---|---|
| 1, 2 | Joined: handed back as "The voice stays, the words go" |
| 3 | Handed back as "In tune with the song" |
| 4 The song next door | Strong pleasure, but reverb "environments" for any app are in RippleFX (November 2026), and browser add-ons do the rest |
| 5 Your own music breathes | Not found as a product for one's own songs, but breathing apps with music sit at 0 to 49 ratings; pumping a loved song spoils it; one study and a patent stand near. The best of the rest |
| 6 Take the words out | Instrumental lists are free and endless; voice removers are many |
| 7 Voices only | A real wish for some, a feature of many voice removers; not searched on its own |
| 8 No mouth sounds | Strong need in a few; delicate to do without damaging the voice. Not searched |
| 9 The voice you can stand | Storytel does it for books; remaking a real person's voice is ethically awkward |
| 10 Say that again | Players have a back button; only live sound would gain |
| 11 Slower speech without falling behind | Japanese radios have done it for years (**inference**, memory); players have speed controls |
| 12 The news, sung | A joke for one evening |
| 13 Pull one player forward | Exists many times for files and in browsers; live inside a phone is unproven |
| 14 Hear the player you look at | Near "the band placed around your room", already dropped |
| 15 The singer steps back | Apple Music has a voice slider and new singing features in iOS 27 (**reported**) |
| 16 Commentator off | Television makers already sell it as a setting (**inference**, memory) |
| 17 An audience for one | Needs no sound from other apps; faked laughter puts many off. Not searched |
| 18 Laughter track removed | Leaves holes in the scene; one evening's fun |
| 19 Notched music for ringing ears | Medical claim with contested effect; any of the new equalisers can cut a notch by hand |
| 20 Your footsteps are the drummer | Earphone delay ruins it; music from one's own movement was dropped before |
| 21 Old mono opened out | Pleases collectors |
| 22 The song at 20 | Hearing profiles are built into phones and earphones (**inference**) |
| 23 A choir joins | Effect for one evening |
| 24 Swear words into a harp | Muting add-ons exist; needs the words before they are heard |
| 25 Loudness war undone | For enthusiasts; near the equalisers |

## 7. Not opened, in order of importance

1. producthunt.com/posts/keytones (could be idea 1).
2. US 2022/0273909 (could be the darkening half of idea 2).
3. Steam entries 4718830, 4333170, 4965600, 4312750, 4563620, 2332930, 2407850, 1960320 (could be near idea 1).
4. developer.apple.com/forums/thread/865530 (a wish for proper sound taps on iPhone and Apple's answer) and Apple's session 312 of June 2026.
5. dlcompare.com on Bongo Cat's 210,000 players; Spotify's forum page on loud adverts.
6. RootlessJamesDSP's list of limits; Android 17's rules on background sound.
Not searched: Google Play directly, Reddit, X, Chinese sources.
