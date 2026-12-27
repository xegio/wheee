# What became possible on Apple's platforms in sound and camera, 2025 and 2026

Notes by the researcher, wave five, 27 December 2026. Tags: verified (I opened the source and it says so), reported (second hand), inference (my own reasoning).

## 1. The register, and how much of it I saw

- Apple's session lists: 122 titles for 2025 and 138 for 2026, group labs included. All 260 titles read. Of 26 transcripts fetched I read 7 whole and 7 in part. Verified, https://developer.apple.com/videos/wwdc2025/ and /wwdc2026/
- Apple's "Updates" page (June 2026) and 18 of its per-framework pages. Several of these pages stop at the heading and hold no entry for 2025 or 2026 (camera and playback framework, audio framework, music recognition, photo library), so for exactly this field the register is thin and I went to sessions and to single symbol pages instead. Verified.
- Release notes: phone 26 and 27, television 26 and 27, watch 26 and 27: only the "New Features" headings and the lines about sound, camera and photos.
- About 35 single symbol pages asked for the version in which they appeared.
- No difference list between versions could be had (the address answers 404). So I cannot say how many new symbols exist; the rows below are what sessions, release notes and symbol pages name.

## 2. The rows

Form: name | since | what it lets a program do | limit. All verified at Apple's page unless marked. P = phone and tablet, M = Mac, T = television box, W = watch.

Sound, routing
1. Media device extension | P 27 (June, shipped Sept 2026) | an app appears in the output picker and receives the live sound of any app | container app's "sole purpose" must be the extension; no other managed permission
2. Real-time sample handling in it | P 27 | sound through an audio server plug-in, picture through screen capture | same
3. AVSystemRouting | P 27 | a player app can start and control playback on such a device, with a data channel | the player must adopt it
4. Now Playing framework, media sessions | all 27 | richer content types on the lock screen, continuous sounds | own playback only
5. Remote media sessions | P 27 | a speaker elsewhere shown and steered on the lock screen | needs a server and push
6. Audio input picker | P 26 | choose the microphone inside the app, with live level | -
7. High-quality recording from the ear buds | P 26 | full-band sound from the buds as if from a clip-on microphone | buds with the H2 chip
8. Far-field input option | P 26.2 | prefers far-field pick-up | documentation one line
9. Audio Mix in third-party apps (Cinematic framework) | P M T 26 | speech and surroundings of a spatial recording apart, live | recording must be spatial: phone 16 and later
10. `inFrameBackgroundStem` | P M T 26 | "Isolates background plus foreground sounds outside the camera field of view in a stem" | same
11. Ambience-only stem as four-channel sound | P M 26 | the place without the people | same
12. AUAudioMix unit | P M 26 | the same separation outside the player, 4 channels in, 5 out | not on television
13. Spatial recording with own writer | P 26 | an app may write spatial files itself, sound-only files (.qta) too | phone 16 and later
14. File and live samples at once | P 26 | record and process at the same time | -
15. Music Understanding: beats and bars | all 27, watch too | beat times of any own file | needs the file, not a protected stream
16. - key by time range | 27 | same
17. - structure: sections, segments, phrases | 27 | same
18. - pace | 27 | same
19. - instrument activity: voice, drums, bass | 27 | same
20. - loudness, as a live stream | 27 | the only one of the six that comes while it listens
21. Music picker | P 27 | subscribers and non-subscribers pick songs inside another app | non-subscribers see their library only
22. Keeping plays out of the listening history | earlier or 27, not checked | -
23. Accessory kit for other firms' ear buds, head tracking | P 27 | EU only
24. Speech on calls: translation option | P 26 | an app's calls may use the system's translation | -

Speech
25. SpeechAnalyzer with a new model | P M T 26 | long, distant speech to text, on the device, free | not on the watch
26. word times down to the sample | 26 | every word can be found and cut in own films | language list
27. SpeechDetector | 26 | "is there speech?" as a cheap test | -
28. DictationTranscriber | 26 | older languages without the settings step | -
29. Input straight from a file, asset or capture device | 27 | less code | -
30. Generated subtitles in any system player | P M T 27 | English subtitles for own and streamed films, translated subtitles on P and M | English sound only
31. Subtitle style shown while choosing | 27 | -
32. Advanced dictation preview | P 27 | for the user, not the developer
33. Braille translator | 26 | text to braille

Camera
34. Square front camera, any shape without turning | P 26, phone 17 and later | landscape portrait of oneself with the phone upright
35. Smart framing monitor | P 26 | recommends the frame from faces and gaze | photo format only
36. Bud stem as shutter | P 26 | a click in the ear takes the picture; own sound back | active camera session only
37. Camera Control sliders | P 18 | app's own slider under the finger | phone 16 and later
38. Cinematic capture for apps | P 26 | live blur and focus pull
39. Deferred start | P 26 | camera opens faster
40. 24 and 48 megapixel with depth | P 26, 27 | -
41. Lens smudge detection | all 26, watch 27 | tells a dirty lens in an old picture as well
42. RAW 9 development by a learned model | 27 | -
43. Genlock, locked frame time, timecode | P 26 | several phones in step
44. Pro video storage | P 27 | -
45. External display set to the camera's format | P T 26 | -
46. Which cameras face the same way as a view | P 27.1 (Sept 2026) | points to a folding phone (inference)
47. Face metadata alongside AR frames; rear light during face tracking | P 27 | -
48. Tracking a scanned object at full frame rate | P 27 | your own mug followed by the camera
49. Clean rebuilding of plain objects from photographs | 26 | -
50. Star rating on photos readable and writable | P 27 | reported by an Apple engineer in the lab
51. Spatial reframing | 27 | NO interface for others (engineer's answer in the camera lab)
52. Keywords in photos | 27 | NO interface (same)

Picture and screen
53. Tap to cut out any object | P M T 27 | point, box, lasso or scribble | model download
54. Vision on the watch | W 27 | -
55. Document reading with structure | 26 | -
56. On-device language model takes pictures | P M 27 | captions, questions about own photos, free, offline
57. Larger model on Apple's servers | 27 | -
58. Screen capture framework on the phone and the television | P T 27 | an app sees the whole screen while others are in front, after the system picker | asked for each time; protected films black (inference)
59. Rolling fifteen-second buffer | P M T 27 | "holds up to 15 seconds of rolling capture in memory" and saves it on request | same
60. Camera view over own capture | P 27 | own app only
61. Learned slow motion, more frames | P 26, T 26 | -
62. Learned enlargement of old films, live variant | P 26 | -
63. Motion blur, noise filter over time | P 26 | -
64. Several players in step | 26 | two own films side by side

Around the moment
65. Alarms that break through silence, own sound, own countdown | P 26 | any app may ring; permission once
66. Live activities at a set time | P 26 | -
67. Relevant widgets by kind of place | W 26 | -
68. Controls from the phone on the watch | W 26 | -
69. Call-like conversations, group and hold | P 26, 27 | -
70. Long jobs that go on after the app is left; background use of the neural engine by permission | P 26, 27 | -
71. Distance to a Bluetooth object | P 27 | object must support it
72. Journaling suggestions with own groupings | P 26 | -

72 rows.

## 3. Ideas written before sieving

From 9 to 13 (spatial recordings that phone owners hold without knowing)
1. **Outside the picture**: hear only what was said beyond the edge of the frame, above all by the one who held the camera.
2. Turn your back on the film: with ear buds, turning round in the room lets you hear what was behind the camera.
3. The place without the people: your holiday as an endless soundscape.
4. The empty room: grandmother's kitchen, the voices taken out, only clock and pan.
5. Map of a room by its sound: which side was the sea on?
6. Whisper finder: the smallest thing anyone said in your films.
From 7, 36 (buds)
7. A click in the ear as "again": the phone films the last seconds only after you click.
8. Sing into the buds in the shower, hear it back as a record.
9. Walk and click: a click in the ear marks what you hear, a bird, a phrase, and keeps the ten seconds before.
From 1 to 3
10. Table music: the song steps back when somebody at the table speaks and fills the silence afterwards.
11. The singer hands you the microphone: the voice fades only while you sing.
12. Radio commentary held back until it fits the picture.
13. The party downstairs: your own music as it sounds from bed when the grown-ups are still up.
14. One house, one song: which room is it in?
15. Any podcast as a voice on the other end of an old telephone.
From 15 to 20
16. A timer made of whole songs that ends when the eggs are done.
17. Your song's landscape ahead on the lock screen.
18. Only the last chorus: a walk through your own collection by its best thirty seconds.
19. Two of your songs that would fit together, played as one.
20. Pictures that change on the bar, faces at the chorus.
21. The dish-washing conductor: your wrist sets the pace.
From 25 to 31
22. A sentence built from words your own family really said: "happy - birthday - Anna", each word from another film.
23. Every "say cheese", every count to three of your life, in a row.
24. The word you say too often, in your own voice, thirty times.
25. First appearance of a word in your home films.
26. Lost lines: what somebody said while everyone was looking at the cake.
27. Silent reading of your own films: the family as a subtitled foreign film, with style.
From 34 to 48
28. A dirty-lens tour: pictures in your library softened by a thumb, wiped clean.
29. The picture that takes itself when everybody laughs.
30. Your teapot has something to say: scan one thing once, it answers when looked at.
31. A mirror that lags five seconds behind.
32. Slow glass: hold up the phone and the street goes at a quarter of its speed; let go and it catches up.
33. The sun crossing your kitchen floor, seen in a minute.
From 53, 56
34. Tap the floor and see it wet, in snow, in grass.
35. Museum label under each of your own photos.
36. The same cup through ten years of pictures.
37. The thing at the edge: what nobody looked at in your pictures.
From 58, 59
38. **What was that?**: one press shows the last fifteen seconds of your screen: the post that vanished when the feed reloaded, the message that slid away.
39. The contact sheet of a scroll: an hour of feed as forty tiny pictures.
40. The hour's receipt: twelve cats, nine quarrels, one friend.
41. Television that notices the same actor from last week's series.
42. A second look at every advert you skipped, once a month, as a joke museum.
From 61 to 72
43. Your two children at the same age, side by side, in step.
44. Slow motion of one ordinary second a day.
45. An alarm made each night from one of your own mornings.
46. An alarm that is a phone call from yourself last night.
47. The keys that get louder as you get warmer (needs the object to support it).
48. Old clips sharpened while you sleep, one waiting at breakfast.

48 ideas.

## 4. The sieve

- Fell because the project judged it or a near twin already: 3, 4 (B68), 11 and 13 (sound door list of wave two; reverb rooms are in RippleFX), 16 (exists since 2011; Music Timer, May 2026, 1 US rating), 17, 20 (B50), 23 and 25 (B23), 35, 41, 43 (B83), 45 and 46 (X37, X46), 48 (X37).
- Fell because only Apple could do it: 12 on protected television sound, 47, anything from 51 and 52.
- One evening: 2 alone, 5, 24, 28, 31, 32, 34, 42, 44.
- Left: 1 (with 2 and 26 inside it), 10, 22, 38 with 39 and 40.

Added during the search, 49: **How the picture was taken**: the posed photo stands still and you hear the seconds around it, spoken by whoever held the camera. It joined idea 1.

## 5. Trying to prove that the best four exist

20 web searches (English, Japanese, German), Apple's store search (US, Japan; it refused about half of my requests with error 403, so the store side is thin), store lookups by number, GitHub code and repository search, Hacker News. Google Play was not searched. Two archived pages were blocked by this machine's rules and I left them.

**A. Table music (idea 10): falls.** Silenz (Mac, first 2018, now "smart-pauses your audio" when someone speaks, for headphones, 0 US ratings); AutoVolume Lite (2011, 2 ratings); Noisapp (2014, by movement, 2); Tempo (2019, 7); PupQuiet (October 2026, turns down Sonos, LG and Roku sets on a bang, 0). Verified, store lookups. An earlier note of this project has ImHear for the Mac, 3 stars. Nothing found for talk at a table over a loudspeaker, but fifteen years of near copies without users and no named cause. On the phone the extension may do nothing but be an extension (verified), so the listening half stands outside the rule.

**B. What was that? (38): falls as new.** Replay Recorder (21 July 2026, 2 US ratings): "constantly buffers your screen so you can save the last 15 to 90 seconds anytime"; ScreenRewind (January 2024, 2 ratings), both for games. Verified. The wish was real: Instagram ended its own reload on opening, which the press calls the "rug pull" (reported, titles in TechRadar, Gizmodo, Android Central, about November 2024). So the biggest maker removed the worst case. Recording must also be started by hand, and shows as recording.
  39 and 40, contact sheet and receipt of a scroll: no copy found in one search; Scroll Counts (13 ratings) counts swipes. Dropped: must be started before each scroll, and few will want the bill.

**C. A sentence in your family's own words (22): stands only thinly.** For films: Crumbles and ClipDis (2014; ClipDis on Hacker News 9 Dec 2014, 5 points), MUBI Remix (2021), all with other people's films (reported, titles). What became of the companies: not found. For your own files: Videogrep, a command-line tool of 2014 with offline speech recognition since 2022, 352 Hacker News points in both years (verified). It does the core of this on your own videos today, for people who type commands. No phone app over one's own library found, by one web search and two store searches. No evidence found that people cut together words of their family by hand: the birthday-video guides I saw by title ask guests for new clips. Not handed back.

**D. The one holding the camera (1, 26, 49): not found in this form.** Nearest:
- Span: Live Photo Memories (2 December 2026, 0 US ratings, verified): "picks a few Live Photos at random from your library. As each one comes to life, you hear the wind, a laugh, a half-finished sentence". Random, moving, not the speaker behind the lens.
- LifeSampuru (June 2025, 1 US rating, verified): tap thumbnails of live photos to layer their sounds.
- Laughify (June 2026, 8, verified): laughs only.
- Voice Excavation (November 2026, 1 star, verified by an earlier researcher): one named person's voice from files you hand over, seen or unseen.
- Apple's Photos: In-Frame does the opposite, it takes the unseen voices away ("Reduce sounds and voices from sources not visible in the video frame", MacRumors, reported). Its counterpart is not offered to the user; developers have had it since September 2025 as `inFrameBackgroundStem`.
- GitHub: that name occurs in 14 Swift files, all bindings, copies of Apple's sample or tests; no app that uses it by itself (verified, search result; private apps are invisible).

Evidence of wanting, D:
- Shutterfly, 1,001 parents, April 2026, self-report, seller of photo products: 73% of mothers and 67% of fathers say they are usually behind the camera; 15% and 23% feel they are in enough photos; one mother in five not in a photo with her children for several months. Verified. It asks about pictures, never about voices.
- A man who lost both parents: "I found their voices on some random cat photos I did, or cake photo, or even router password photo." LADbible, 9 April 2024. Verified. One story.
- Zoya Patel, SBS, 9 June 2020: "You barely see my parents in our home videos because they're always behind the camera"; she hears "Dad's narration over the top of our sleeping faces". Verified through the page tool. She is also bored after a few hours.
- Newspapers retell, year after year, live photos that gave away what was said (Yahoo, Upworthy, AOL, Pedestrian; reported, titles). That shows surprise and embarrassment, not a wish.
- An Apple camera engineer in the 2026 lab: "My mom didn't know for years that she was taking live photos." Verified, transcript.

Evidence against, D, and it is strong:
- "When Photos Talk" (CHI 2025 extended abstracts, 212 iPhone users asked, 15 interviewed): some enjoy laughter and nature sounds, but "the majority deem the audio track unnecessary or risky, especially when it includes private conversations". Abstract verified; full text not reached.
- The CBC's "Seeing Dad through his lens": the father behind the camera "barely speaks in these videos". Verified through the page tool.
- Tom's Guide found that In-Frame left the man behind the camera audible, and advised against Audio Mix beyond five feet. Verified through the page tool. So Apple's separation leaks. For picking out the nearest voice a leak matters less than for removing it (inference, untested).
- Your own library is mostly filmed by you, and many people dislike their own recorded voice (from memory, not looked up). The gold is in what your partner, parents or children filmed and sent.
- Live photos sent through most chat services arrive as still pictures (from memory). Films keep their sound.
- Whether live photos carry four-channel sound was not found. For them the speaker behind the lens has to be told by nearness, which nobody has shown to work (inference).

## 6. The candidate

**The one holding the camera.** You open one of your own pictures and it stays still, while you hear the few seconds in which it was taken, in the voice of the person behind the lens: "Look at me. No, both of you. If you smile there is ice cream." The phone has gone through every live photo and film by itself and kept only the ones where somebody outside the picture speaks.

Why different from B4 (voice behind the camera): nobody is named, nobody need have died, no list of a person's seconds; it is the making-of of the posed picture. And since September 2025 the system itself hands an app the sound from outside the frame, which nobody in this project had seen.

Second week: a new picture is taken nearly every day; the picture of the day on the home screen has a voice behind it. That is a hope, not evidence. Hardest argument: most people who were asked find this sound useless or risky, and the free app that plays live photos with sound has no ratings after 25 days.

Scores: new 5, use 4, build 7. Cheapest test: fifteen people, their own last thousand pictures, a script on a laptop, twenty finds each; ask a week later who has opened it again unasked.

## 7. New facts for lines already judged

- B4: Apple's framework separates sounds outside the camera's field of view (row 10). Recordings since iPhone 16 are spatial by default (MacRumors, reported).
- B68 and wave two's place sounds: the ambience-only stem (row 11) does the lifting-out of voices that these ideas needed a model for.
- Any screen idea dropped because the phone's screen could not be read: since iOS 27 it can, after one system prompt (rows 58, 59), and the television box too. What the television box lets an app see of other apps I did not test or read.
- A bud's stem is a button for any app with the camera running (row 36).

## 8. Not opened or not done

Full text of the CHI paper; crumbles.co and clipdis.com in the archive; Google Play; half of the store searches (error 403); the watch and television "what's new" sessions beyond their first half; the full list of changed interfaces, which has no public address that I found.
