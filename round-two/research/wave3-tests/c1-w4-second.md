# C1 / W4 "Any song in your own key": second test
Researcher: the researcher (second test). Date: 26 December 2026.
Tags: verified = opened the source; reported = secondary source; inference = own reasoning.

## Running notes
- verified: Apple's Media Device framework page (iOS 27.0): "lets you make your playback hardware available to the system. People can then stream to it from any iOS app". Extension may "receive real-time audio and video samples by conforming to RealtimeSampleHandling". 
- verified: Apple's entitlement page: "An app that holds this entitlement can't hold any other managed entitlements." and "The container app's sole purpose must be the delivery and installation of the media device extension."
- verified: Transpose in Chrome Web Store, opened by the researcher 26 Dec 2026: 1M users, 4.0, 1.1K ratings, version 6.5.8 updated 15 December 2026. Works on YouTube, Spotify and other sites; pitch, speed 25-400%, A-B loops. Computer browser only.
- verified: KeyPitch (Chrome): 10K users, 4.9 from 140 ratings, updated 24 Dec 2026; pitch, speed, loop on YouTube, Spotify, Apple Music, SoundCloud web players.
- verified: PitchPilot (Chrome): 36 users, 3 ratings; sings a few bars, finds vocal range, computes the transposition - but moves CHORDS on tab pages, not the sound.
- verified: Vocal Gauge (iPhone, first 24 Aug 2022, 5 US ratings): database of songs' vocal ranges + "Put In Range" button gives the new key; does not change the recording.
- verified: Vocal Coach: Sing in Tune (iPhone, first 14 Dec 2026, 0 US ratings): measures range, then "songs moved into your key", files on the phone only.

### Counts on Spotify's board (all verified, read from the pages' own data, 26 Dec 2026)
- "Ability change speed/pitch of song" (idea 5794066, 4 Jan 2024): score 220 votes, 49 comments, 87,228 views, status "Live Idea". The quoted comment ("sometimes songs I love singing along to just aren't the right pitch for my voice", 30 Sep 2024) has a score of 1. Most other commenters want speed, slowed/sped-up edits, instrument practice or dance.
- "[All Platforms] Change playback speed when listening to music" (29 Jul 2019): 656 votes, 95 comments, 48,294 views, "Live Idea".
- "Pitch Adjustment" (14 Jul 2026): 0 votes, 0 comments, 96 views, "Live Idea".
- Developer thread "Please continue supporting iOS/Android streaming SDKs" (opened 12 Aug 2022 by florom, Amazing Slow Downer): score 557, 946 replies, 201,523 views; last reply 31 Oct 2026; still asked for on 20 Feb 2025.

### The maker's words (verified, first post, 12 Aug 2022)
- "it makes it possible to access the raw audio samples and this way process the sound and then playback the processed audio using our regular audio playback engine. With your new SDK this is not possible."
- "We have many users that uses Spotify. Many users switch from other streaming services ... to Spotify just to be able to slow down streaming music in real time."
- florom, 6 Mar 2023: "ASD does not support YouTube or any other audio streaming service except Apple Music (iOS only) ... I'm the developer of ASD."
- A user, 15 Dec 2022: "The lack of any official response on this thread is really disappointing."
- Singers in the thread: RocknRollChick 7 Sep 2022 "I use the Amazing Slow Downer to change keys easily for songs I sing in my band"; theflashgirl 7 Sep 2022 "I am a singer".

### iOS 27 "output device" apps with a pitch or key control (verified in Apple's store data, 26 Dec 2026)
- RippleFX (6826358651): first 5 Nov 2026. "Pitch Control - Adjust audio pitch to your preference." No speed, no loop, no voice. Ratings US 14, India 5, UK 1, Japan 1, Germany 1, Brazil 1, Korea 0.
- EffectDeck (6812467517): first 17 Sep 2026. Over 100 effects; store text names no pitch shifter (the first test found it in the EffeTune list). Ratings Brazil 41, Japan 24, US 23, Germany 10, India 4, UK 2, Korea 2.
- Tini: Equalizer & Bass Booster (6837731861): NEW, first 4 Dec 2026. Premium: "Pitch (change the key without changing the speed)" on "the sound of every app", Spotify and YouTube named. UK 1, Germany 1, others 0-2.

### FOUND: the lost ability is back, with Spotify's blessing, in djay
- verified (algoriddim.com/spotify, 26 Dec 2026): djay plays the whole Spotify catalogue "on iPhone, iPad, Mac, Android, Windows". Key features listed on that page: "A full suite of DJ tools, loops, tempo & pitch changer, and 30+ audio effects." Works with the free version plus Spotify Premium: "essential DJ tools like the mixer, filters & effects, cue points, looping". Not available with Spotify: "Neural Mix (stem separation), recording, analyze library ..., Match". "80+ Million Downloads" (maker's figure, whole app). iOS 15 or later, Android 10 or later.
- verified (MusicRadar): djay had Spotify from 2014 and lost it on 1 July 2020: "it's been a great journey, but soon it will be time to say farewell."

### FOUND: Sony patent on the exact idea
- verified (Google Patents): US12412593B2 "Audio transposition", Sony Group Corp, priority 16 June 2020, granted 9 September 2025, expected expiry January 2042. Claim 1: a device that "in real time" separates a recording into vocal and accompaniment and transposes the output by comparing the song's vocal range with that of "a user that is singing", choosing "a smallest transposition ... that reduces a signing effort of the user". Claim 6: the output may be the original recording itself. The text names a smartphone as a possible device.
- verified (djay iOS manual, "Key lock and changing key"): "djay lets you control the key of any track"; "you can change the tempo without changing the pitch"; "You can also manually shift the key of a track up or down". The manual does not list Spotify as an exception; the Spotify page lists only stems, recording, batch analysis and Match as unavailable. Not tested on a phone. Whether key shift is free or needs Pro was not established.
- verified (Apple's store data, 26 Dec 2026): djay text opens "Now with Spotify and Apple Music integration"; lists "Advanced time-stretching and pitch shifting". Ratings US 79,264 (4.7), UK 16,625, Japan 10,713, Germany 10,503, Brazil 3,092, India 1,429. These are ratings of a DJ app; how many use it to sing or practise is unknown.
- The return date was not found in a source opened here; the page gives djay 5.6 as the first version.
- A singer is not told any of this: djay is sold to DJs, has no voice measurement and no fitted key. (inference)

### What the questions come to
1. History.
 - Amazing Slow Downer: App Store since 27 March 2009, 467 US ratings, 3.9; lost Spotify 1 Sept 2022; Spotify never answered in the pages read (5 of 32 pages read). It now streams Apple Music: "New - Support for streaming 'Apple Music' audio!" but "'Pitch change' and 'Equalizer' are not available when playing 'Apple Music' songs." (verified)
 - djay: Spotify 2014 to 1 July 2020, then restored (above). (verified)
 - Capo: never had streaming. Maker: "Capo ... cannot work with songs that are protected by DRM"; "if an app can 'look inside' the song, it can also make a full copy of it. That's the core issue here". (verified)
 - Anytune: alive, first 10 March 2011, 8,595 US ratings, 4.8. Its help pages refused; whether it ever had Spotify is not established.
 - Riffstation: end not established; the archived page was blocked, searches gave no maker statement.
 - So the real cause was permission from the music service, not technology. Permission has since been given to a DJ app. (inference)
2. Route. Apple's framework hands an app live samples of another app's sound, so pitch can be changed (three shipped apps do). Apple's pages describe nothing that lets the receiving app tell the player to go slower or back. An app could slow or repeat what it has already received from its own buffer, falling behind the player; it cannot run ahead. No shipped iOS 27 output app offering this was found. (inference)
   Permission: "The container app's sole purpose must be the delivery and installation of the media device extension." A singing or practice app is outside the plain words; equalizer apps with extras have nevertheless been approved (RippleFX, Tini, Sound Relay, EffectDeck), so the rule is not enforced strictly today. (inference from verified store entries)
   Trouble: Spotify with Canvas on "cannot connect"; YouTube "may disconnect" (verified, EffectDeck's GitHub page and Pragmatic Audio).
3. Other devices. Browser: Transpose, 1M users (verified); KeyPitch 10K. Android: internal capture works for YouTube Music, Apple Music, Deezer, Amazon Music, but Spotify, Chrome and SoundCloud block it (RootlessJamesDSP readme, verified; 100K+ downloads on Google Play). No Android key changer for other apps' sound was found. djay does Spotify on Android.
4. Wanting. Spotify speed/pitch idea 220 votes; speed idea 656; pure pitch idea 0; the singer's comment 1. Developer thread 557 votes, 946 replies, 201,523 views, mostly instrument players, teachers, dancers: in 150 posts sampled, about 12 mention singing, vocals or key and about 82 instruments, learning, teaching or dance (rough word count, overlapping). Deezer: "Pitch shift/transpose music up or down", 30 Nov 2021, by someone who wants music "to better fit my vocal range": 2 votes, 321 views, 3 replies (verified). Apple Music: two discussion threads seen by title, text not served. YouTube Music: no countable request found.
   A comment of 22 July 2026 says Spotify added then removed a speed control about two months earlier; one of 17 Sept 2026 says "They put the tempo fader in the individual song's settings". (reported by users)
5. Form. Giving back key and speed is the wish people voted for, but djay already does it for Spotify and Transpose does it in the browser. Fitting the key by itself is the only part left, and the wish for it is nearly uncounted.

### Automatic fitting: who already does it
- Simply Sing (own versions), PitchShift "Find my key" (own files) from the first test; Vocal Coach: Sing in Tune (own files, 14 Dec 2026, 0 US ratings); PitchPilot (chords, 36 users); Tom Certo: Find Your Key (names the key only, 8 Sept 2026, 0 US ratings); Vocal Gauge (names the key, 5 US ratings). All verified.
- Not found: any product that fits the key by itself on Spotify or Apple Music playback.

### Not opened
Apple developer forum threads 844017, 840821, 838802, 832161, 850435 (empty without scripts, then the page tool refused); Anytune help pages; AppleVis thread on Spotify speed and pitch; Firefox add-on Match My Tone; Singing Carrots add-on (store returned an empty page); JPH03164799A (Google Patents refused). About fifteen Apple store searches refused with 403, so Korean, Chinese, German and Portuguese store coverage is thin.

### Verdict: falls (confidence 8 of 10 for the "tried but failed" claim; 6 of 10 that no product joins the two halves)
What died in 2022, changing key and speed of Spotify songs on a phone, is offered again in djay, a very widely used app, with Spotify's consent. What is left is one missing convenience: choosing the semitones from your voice.
