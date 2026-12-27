# What became possible on earphones and watches, 2025 and 2026

Notes by the researcher, wave five, 27 December 2026. Tags: verified (opened the source and it says so), reported (second hand), inference (own reasoning).

## The register and how much of it was seen

- Apple's "Updates" index for the 27 releases, and the update pages for watchOS, Core Motion, HealthKit, AVFAudio, AVFoundation: read in full (verified, developer.apple.com/documentation/updates and its children).
- watchOS release notes 26, 26.1, 26.2, 26.4, 26.5, 27, 27.2, 27.3, 27.4 beta: read (verified). They hold very few new abilities; from 26.1 on nothing but shop and repair items.
- Session lists of Apple's developer conferences: 138 sessions in 2026, 122 in 2025, all titles read (verified).

- Makers' pages also read: Apple session transcripts 334/2025 (watchOS 26), 251/2025 (audio recording), 322/2025 (workouts on the phone), 369/2026 (Bluetooth distance); Media Device, AudioAccessoryKit, headphone motion, headphone activity, watch taps, long-running watch sessions, SensorKit lists; the whole HealthKit symbol index (6,806 entries, filtered by script for hearing, heart, sleep and wrist); Google's Android 16 and 17 and Wear OS 6 and 7 feature pages, the two Wear OS posts of May and August 2026, Health Connect release list; Samsung Health Sensor SDK and Data SDK release notes; Zepp OS 4.2; Pebble's developer page; Apple's announcement of the Series 12 watch.
- Lists of what outside developers made: GitHub, about 400 repositories found with 12 phrases, names and dates read (verified). Hacker News, 10 phrases.
- Rows looked at: about 260 session titles, 60 new-feature lines, 400 repositories. Rows that passed the test "touches an ordinary day and can be reached": 62, below.
- Could not open: Apple's user guide page for watchOS 27 (refused, 429); the Hearing Study pages of the University of Michigan (403); Apollo Neuro's help page (403); Android's gesture guide (404); Apple's store search was refused for most queries because all researchers share it, so store searches rest on web searches limited to store pages plus three store queries that answered. The comment counts and votes of the two Spotify requests are not shown on the pages. Bose and Sony publish no page for app makers that I found by search (inference, two searches only).

## What the register says: rows

Form: date | name | what a program can now do | where | limit. "V" is verified on the maker's page, "R" reported, "I" inference.

Earphones
1. Sep 2020, still current | CMHeadphoneMotionManager | read turning, tilting and acceleration of the head | iPhone, iPad, Mac (macOS 14), Apple Watch, with motion-capable Apple or Beats earphones | must ask, "NSMotionUsageDescription"; no compass direction found on the page. V
2. Jun 2024 | CMHeadphoneActivityManager | whether the wearer walks, runs or is still, from the earphones alone | iOS 18, macOS 15, watchOS 11 | same question. V
3. Jun 2024 | connect and disconnect watching without a motion session | know that earphones went in or out | same. V
4. Jun 2024 | listener head tracking in the audio engine | sound that stays put as the head turns, with one property | needs the head-pose entitlement. V
5. Jun 2024 | personal spatial profile | sound fitted to this person's ears | entitlement. V
6. Jun 2025 | high-quality recording from AirPods | small lapel microphone quality in any recording app: "bluetoothHighQualityRecording" | iOS 26. V
7. Jun 2025 | stem press as camera button | start and stop recording by squeezing the earbud | iOS 26, camera apps only. V (session text names it)
8. Jun 2025 | workout sessions on the phone | live heart rate on the iPhone from "any device ... that supports the heart rate GAT profile, like ... the Powerbeats Pro 2" | iOS 26 | inside a workout session, with Health permission. V
9. Sep 2025 | AirPods Pro 3 heart sensor | the same door as row 8 | R (Apple's page fetched, wording not checked)
10. iOS 26.4 (2026) | AudioAccessoryKit | other makers' earphones tell the phone they are in the ear, and send head tracking | EU customers only. V
11. Jun 2026 | iOS 27 Media Device | one app receives the sound of any other app | special entitlement; known to the project already. V
12. Jun 2026 | custom equaliser, name recognition, heart rate to gym machines | the maker only. R
13. 2025 | pause when you fall asleep | the maker only; no public way to ask "is the wearer asleep" was found in the HealthKit or Core Motion index. V for the absence in those two indexes
14. 2024 | nod and shake to answer calls and Siri | the maker only as a gesture, but row 1 gives the raw movement. V/I
15. Hearing test results | HKAudiogramSample can be read with permission. V (index)
16. Since 2019, held for years | headphoneAudioExposure | how loud the earphones were, stretch by stretch: "Samples can be automatically detected by an iPhone or Apple Watch". V. Example samples on a library's page last 2 seconds and 4.6 minutes. V as an example only
17. Android 13 on | TYPE_HEAD_TRACKER | "Note that this sensor type is typically not available for apps to use." So head movement is closed on Android. V
18. Feb 2026 | Galaxy Buds 4 head gestures | calls and Bixby only, One UI 8.5. V. No door for apps found
19. Android 16 | ear microphones or phone microphone for Bluetooth hearing aids; volume of surroundings | users, not apps. V
20. Android 5 on | MediaController.getPlaybackInfo().getCurrentVolume and onAudioInfoChanged | an app the user lets read notifications sees title and volume of whatever plays, in any music app | V
21. Jul to Dec 2026 | outsiders read AirPods and Sony motion on Windows, Linux and Android without the maker | 617, 650 and 140 stars | grey, may break. V (GitHub list)
22. Autumn 2026 | "silent speech": the motion sensor in AirPods reads a silently mouthed sentence | one hobby repository, 4 stars. V that it exists, not that it works

Watches
23. Jun 2025 | the phone app's controls appear on the watch even without a watch app | watchOS 26. V
24. Jun 2025 | RelevanceKit | a card comes up at a kind of place ("a grocery store, cafe, or even a beach"), at a sleep time or a workout | watchOS 26. V
25. Jun 2025 | map search and routes on the watch. V
26. Jun 2025 | pushed updates to widgets. V
27. Jun 2026 | heartRateVariabilityRMSSD | new measure of beat variation, all 27 systems. V
28. Sep 2026 | Series 12 "measures heart rate every five seconds, all day long" | dense heart history without a workout | reading it through HealthKit is inference
29. Jun 2026 | workout zones live. V
30. Jun 2026 | users can grant "limited history or full history" of health data. V. A limit for ideas that need years
31. Jun 2026 | Vision framework on the watch. V
32. Jun 2026 | language models on the watch through Apple's cloud. V
33. Jun 2024 | double tap assigned to any button: handGestureShortcut. V
34. Sep 2026 | single tap of finger and thumb | selects in the Smart Stack; no page for apps found. V for the feature
35. Aug 2026 | Modifier.oneHandedGesture | double pinch and wrist turn for outside apps | Wear OS 7, Pixel Watch 3 and newer; "available to all Wear OS device manufactures". V
36. May 2026 | Wear widgets, Live Updates bridged from the phone, output switcher. V
37. Jul 2025 | Samsung: skin conductance and multi-frequency body impedance, continuous | Watch4 and later; "partner apps". V
38. Samsung | continuous skin temperature, beat intervals, raw light signal | the same partner door. V
39. Mar 2026 | Samsung Health Data SDK 1.1.0, also on phones of other makers. V
40. Jun 2023 | 800-per-second movement in batches during a workout. V
41. Sleep stages, wrist temperature asleep, breathing disturbances can be read after the night. V (index)
42. Time in daylight, loudness of surroundings, held for years. V (index)
43. Watch taps | thirteen or so fixed patterns only; no free patterns on Apple's watch. V
44. Smart alarm session | app wakes at a set time within 36 hours and must tap; "Each app can only support one type". V
45. watchOS 11 | AirPods motion readable on the watch itself. V
46. SensorKit | sleep sessions, headphone motion, face measures | research studies only (inference from the framework's purpose; page lists the sensors). V for list
47. 2025, 2026 | Pebble back, open firmware, ring with webhooks. V
48. Zepp OS 4.2 | heart zones, track navigation. V

Phone and wrist together
49. Jun 2026 | Bluetooth distance in metres and direction | iPhones with the N1 chip, accessory with Bluetooth 6.3, "when your app is in the foreground". V
50. Jun 2025 | Android 16 RangingManager | one door to four ways of measuring distance. V
51. Jun 2025 | Android 16 haptic curves | shape of strength and pitch of a buzz over time. V
52. Android 17 | position by time differences of ultra-wideband beacons. V
53. Jun 2026 | Music Understanding | rhythm, pace, loudness, key, instruments of a file. V
54. Jun 2026 | Now Playing framework, media sessions on watch, lock screen and car. V
55. Jun 2025 | SpeechAnalyzer: long speech to text on the device. V (session title)
56. Jun 2025 | AlarmKit: real alarms for outside apps. V (session title)
57. Jun 2026 | Siri hands a spoken audio wish to any player app. V
58. Jun 2025 | foreground and background balance ("Audio Mix") for own recordings. V
59. Jun 2026 | generated subtitles. V (session title)
60. Mar 2025 | Health Connect: skin temperature, history reads, mindfulness. V
61. Dec 2026 beta | Health Connect 1.0 test helpers only: nothing new. V
62. Last play date of each library song: MPMediaItem.lastPlayedDate. V. With row 16 this gives loudness of a play that is already over.

What the rows teach (inference): the new senses of 2025 and 2026 (sleep, one voice raised, name heard, readiness) stay with the makers. What an outsider gets is older and duller: head movement since 2020, loudness since 2019. And the head movement was taken up in a rush in summer and autumn 2026: dozens of posture coaches, head mice, nods to approve a computer agent, one motorcycle game, one earbud used as a paddle. A plain "nod to do X" idea is no longer free.

## Ideas written before sieving (44)

Row number in brackets. "x" and a word say why it went.

1. [16,62] The songs you turned up: the list of songs your own hand made louder. KEPT
2. [1,8] The songs your head nodded to: a list made by your neck. x needs the app running all day; folded into 1 as an extra
3. [1,13] The voice that comes back when you wake at three. KEPT, weak
4. [1,11] Drums come in when you nod, in any song. x one evening; entitlement
5. [1] Turn over in bed for side B: left ear a story, right ear rain. x a tap does it
6. [1,20] On the Mac each window is heard from where it stands; face the match and you hear the match. x two-screen workers only; a repository already moves the focus by head (airfocus, Nov 2026)
7. [1] Shake your head and the next piece comes; nod and it tells more. x exists in kind since autumn 2026, and the earbud has a button
8. [1] A nod for the next step of a recipe with floury hands. x voice does it, small
9. [21] One earbud in the fist as the bat for television games. x a paddle game does it (poddleball, Sep 2026)
10. [1] An earbud under a soft toy's collar and the toy answers when lifted or thrown. x young families only; swallowing danger
11. [1,4] Stand in the choir: neighbours sing around you and the left one leans in when you go flat. x singers only
12. [1] Look out of the train and nod at the castle: what is that? x an assistant with position nearly does it; no compass in the earphones
13. [1,2] Each step plays the next note of the tune. x old idea, phone could do it since 2008
14. [8] A thriller that waits for your pulse to settle before the next scare. x tried in games, a delight for one evening, must be a workout
15. [8,53] Music that is one beat slower than your heart. x many
16. [28] The minute of the day your heart jumped, matched with your photographs. x judged (B51)
17. [28,27] The calmest quarter hour of your week, and where you were. x a tracker
18. [42] The quietest place of your life so far, from years of noise readings you never looked at. x one evening, watch owners only
19. [42] The loudest night of your life, with its pictures. x the same
20. [42] The hours you spent under the sky, as a picture of last summer. x a tracker
21. [15] Hear this song as you will at seventy. x one evening
22. [15] Hear dinner as your father hears it. x one evening
23. [49,50] The kitchen phone that speaks louder as you walk away and softer as you come back, by the watch on your wrist. x nobody asks; earphones solve it
24. [50] The phone on the table as an instrument, your wrist's distance as the pitch. x one evening
25. [50] Hide the phone, the watch taps warmer and colder. x one party
26. [24] The watch says one true odd thing about the kind of place you are in. x lists; assistant
27. [35] Double pinch to keep the last ten seconds you heard. x earlier waves (W9)
28. [33] Pinch to say "I liked that" to anything at all, sorted at night. x a log
29. [51] Textures you can stroke on the glass: cat, bark, velvet. x exists
30. [43] A poem's rhythm on the wrist while you read it. x small
31. [37,38] The watch that shows your hand warming as you calm down. x known biofeedback, partner door
32. [38] Which of tonight's songs gave you goose skin. x partner door; Samsung only; raw signal weak. Extra for 1
33. [45] Swim or run with only watch and earphones and be answered by nods. x exists for coaches
34. [6] A voice letter recorded on a walk that sounds as if made in a room. x exists
35. [6,1] Your own running commentary while you walk your old streets, placed where you looked. x a record to keep
36. [22] Say it without a sound in bed or on the bus and it is typed. x one unproven hobby trial; whisper typing exists; a maker's job
37. [1,3] Take one earbud out and the other falls to a murmur instead of stopping. x small
38. [1] The film's sound moves you: lean and the car leans. x one evening
39. [1,57] Freeze dance for one. x exists
40. [54] What everyone in your house has turned up. x others must join
41. [16,53] The bar in the song where you always reach for the volume. KEPT inside 1
42. [16,62] The song you used to play loud and now play soft. KEPT inside 1
43. [44,41] An alarm that starts the loudest song you love at the volume you love it. x small, extra for 1
44. [1,2] The walk home that plays only songs you once turned up while walking. KEPT inside 1

Sieve: 1 and 3 had anything left of use, novelty and reach. 6 and 23 were the next two and were searched as well.

## Proof attempts

Web searches: 24 allowed, 23 used. English, German and Japanese.

### 1. The songs you turned up
- Two people asked Spotify for the raw material of it. "I hear a song that I like and I crank the volume and jam out. I almost never stop my coding to switch screens to like the screen. ... if ... the volume is increased by more than X%, then 'like' the song automatically for me, as I guarantee that I never crank the volume on songs that are just so-so." (verified, community.spotify.com 3460550; date and votes not shown, no replies seen). "people naturally play favorite songs louder" (verified, idea 7138596, status "Live Idea", no comments in the stored copy). Two people is very few.
- Spotify thought of it first: patent application US 20170270125 (first filed 15 March 2016): "increased volume corresponds to increased preference, and vice-versa" (verified through a page tool, not word by word). It is about playing music to suit a mood. No product that shows the list was found.
- Statistics apps read what was played, not how loud: stats.fm 48,009 US ratings, Song Stats 911, PlayTally 386 (verified, Apple's lookup, 27 Dec 2026). The store pages of TuneTrack and stats.fm for Apple Music do not contain the words volume, loud or health (verified by script).
- GitHub: "headphoneAudioExposure" 0 repositories, "loudest songs apple health" 0, "headphone audio exposure songs" 0, "auto like song volume" nothing (verified; the search covers names and descriptions only).
- German and Japanese searches: only the same Spotify request and ordinary playlist makers (verified as search results).
- Not done: a search inside Google Play itself, because no way in was open.
- An assistant cannot do it when asked: it does not hold how loud you played what (inference).

Does loudness mean liking? One study, read in full: Serpanos, DiBlasi and Butler, Audiology Research 2025, doi 10.3390/audiolres15030068. 50 people aged 21 to 90 set their own level on a phone: 71.2 dB for sounds they enjoyed, 64.4 for acceptable, 50.7 for unpleasant (verified). The levels were read from the iPhone's own headphone level display, the same source this idea would use. What it does NOT show: the sounds were music, speech and machine noise, so "enjoyed" was mostly "music". It does not compare a loved song with a so-so song. The authors name missing calibration and a fixed order of tasks as limits. So the step from "I like this sort of sound" to "I love this song" rests on two forum voices and common experience.

Reach on the iPhone: HKQuantityTypeIdentifierHeadphoneAudioExposure, "Samples can be automatically detected by an iPhone or Apple Watch" (verified); last play date of library songs, "The most recent play date of the media item" (verified), after the music library question. So on the first evening each library song has one play with a time, and the phone knows how loud the earphones were then. Weak: one play per song. Better: Last.fm users have every play with its time (inference, not opened); Spotify gives an app only the last 50 plays (verified, range 0 to 50) and sends the whole history as a file on request (inference from general knowledge, not checked). iOS 27 lets the user give only limited history (verified).
Reach on Android: an app allowed to read notifications gets the title of what plays and the volume of the session, from any music app, from the day it is installed (verified, MediaSessionManager and MediaController pages). No past on the first day: the list begins that evening. This is a real weakness against the "first day" bar.
Not known: how finely Apple cuts the loudness into stretches (one library's example shows 2 seconds and 277 seconds); how long phones keep it (I looked for a setting that deletes after days and did not find the answer).
Noise: a bus, a quiet mastering, or a volume knob on the car or the speaker which the phone never sees.

### 3. The voice that comes back when you wake at three
- People ask for the hand-made form. "if I wake up midway through the night I can just hit play and it'll only resume for a short while longer as I fall back to sleep"; another: a shortcut "requires me to wake up just a bit more to be able to reach out to the bedside table and do it" (verified, Pocket Casts forum, three threads, last active 2024). About seven people in three threads, partly a loss after the Castro app faltered. The simple form, press once and the timer starts again, exists (Castro; Podcast Republic by hours; a staff member marked one thread resolved).
- 62% of 651 people in an online survey used music to help them sleep (verified in the abstract, doi 10.1371/journal.pone.0206531). It does not say they wake and want it again. The usual figures on night waking were not read: the full text refused.
- What detects sleep and stops: Apple (2025), Smart Sleep Timer (8 US ratings), Sleepcast! (5), SleepStop for Garmin, Ozlo's earbuds ("start immediately, after a timer, when you fall asleep, or after streaming ends") (verified). None says it starts again when you wake (verified for the pages read).
- Machines for babies start again at a cry (Cloud B, Hutton Rebeir and others, from search results: reported). So the thing exists and is bought, for babies.
- Apollo Neuro has a "Stay Asleep" feature, a buzz on the body; page refused (reported, contents not known). This is the nearest thing for adults.
- Against: telling a waking from a turn in bed is poor by movement alone (inference), a false start wakes the sleeper, a single press on the earbud does the job, and many simply let it run all night.
- Worth more as an addition to the standing candidate "talk that melts into a murmur": the murmur goes on all night, and the words come back when the head lifts from the pillow. Then a false start costs little, because the sound never stopped.

### 6. The window you face is the one you hear
Nothing found that does it for ordinary windows on a Mac; a repository of 8 Nov 2026 moves the focus by head. Nobody was found asking. Few people. Dropped.

### 23. The kitchen phone that follows your distance
Three store hits had nothing to do with it; not searched further. Nobody was found asking. Dropped.

## Verdict
One candidate worth a second look (1), with modest wanting. One weak (3), better as a part of an existing candidate. Neither is owed to an ability of the last two years: both rest on data and sensors from 2019 and 2020 that nobody pointed at this use. The new senses of 2025 and 2026 are shut to outsiders.
