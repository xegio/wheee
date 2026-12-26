# Earphones as a device in their own right

Notes of the researcher, 26 December 2026. Tags: verified (source opened), reported (secondary source or search title only), inference.

## Facts about the device

(see "Facts" at the end of the file, filled in as pages could be opened)

## Ideas written down

1. Your own places as background sound: the sea, garden and cafes inside your own videos, voices lifted out, spun into an endless bed for sleep and work.
2. The band falls in: start humming or singing a song and the backing joins at your key and speed.
3. A cathedral for your voice: talk, hum or sing and hear it ring as in a cathedral, cave or canyon; echo is late by nature, so wireless delay does not spoil it.
4. The player that sees you nod: it learns which songs move your head and steers by that, with no buttons.
5. The barber chair: a spoken, touching-close haircut or face massage in sound that waits for you to tilt your head.
6. Worth taking them out for: a soft chime when something lovely is outside your closed-off ears (a blackbird, bells, a busker).
7. Music made from the world around you (RjDj, 2008): the street becomes the instrument.
8. The sea that breathes with you: waves follow your breath as sensed at the ear, then slow it.
9. A dance caller for any song: steps called half a beat ahead, only you hear.
10. Any audiobook or podcast seated around you, each voice in its own chair.
11. The narrator: one line now and then about your own day, in the voice of a novel.
12. Stars by ear: lie down, turn your head, hear which star you face.
13. Audience in your ear: applause and laughter for finishing the washing-up.
14. The announcement catcher: only your own train or gate gets through the music.
15. A whispered name for each bird as it sings.
16. Games played by head alone in a queue or a dull meeting.
17. Dusk for ears: the day's noise faded to quiet over an hour before bed.
18. Your videos with the picture off: step back into the sound of a remembered evening, able to turn your head in it.
19. The ghost crowd: sing in the kitchen and a stadium sings the chorus back.
20. Conversation rest: after a long talk, one minute of designed silence.

## Search log, first half

- Idea 4 is found. Bop (github.com/201549BL/bop, version 0.1.0, Mac only) uses AirPods to notice nodding to music and saves those songs to a Spotify playlist. verified (readme). Same as the core of my idea; steering what plays next is the only part left. Dropped.
- Idea 5: search in English found only fixed recordings of the virtual barber (one famous from 2007) and two hobby Mac projects of October 2026 with 0 stars (takimunk/asmrx3000, jtdevos/audiotoys). reported (repository titles).
- Idea 1: neighbours by title: Blankie (guide "Record your own ambient sounds"), Looplight (guide "How to make an ambient soundscape from your own recordings"), myNoise, ISURR (describe a place and hear it). reported.
- Idea 1, nearest is myLoop (24 March 2026, German maker, 0 US ratings on 26 December 2026): seamless loops from your own recordings; it can import "the sound of videos", removes rumble and hiss, "Magic Loop: endless variation". verified (store record). It starts from sounds you chose to record or import one at a time. Its text says nothing about going through your photo library by itself or about lifting voices out. Its maker built it for "the distant storm in Jesolo". Searches in German and Japanese gave only sound removers and stock sea sounds. reported.
- Idea 3 is found as a setting: Reverb & Voice FX (20 August 2026, 11 US ratings) lets you "plug in headphones and hear your voice through the effects in real time", with cathedral among 12 spaces. verified (store record). Dropped.
- Idea 8 is found: Soundings ("hear your breathing as the tide", dev.to post) plus many breathing-paced sea apps. reported.
- Idea 18 and spatial scenes: Spatial Scenes (2020, 19 US ratings, last changed October 2020) did head-turning scenes with stock places and stopped. verified (store record).
- Idea 7: RjDj (2008) and Hear (2016) existed; Yo a o (yo-a-o.com, "Reactive Audio App") exists now. reported.
- Idea 2: Chinese and English searches gave accompaniment added after recording (Apple's Music Memos of 2016; web tools; Appcompanist, where a hand sets the pace). No product that starts by itself when you start singing. reported.
- Idea 5: Japanese search gave fixed ear-cleaning recordings and a studio plug-in, none that waits for the head. reported.

## Facts

- Any iPhone app (iOS 14 on), and Mac and Watch apps, can read the head's movement from motion-capable Apple earphones through CMHeadphoneMotionManager, with the user's permission, and can hear when they connect or disconnect. verified: https://developer.apple.com/documentation/coremotion/cmheadphonemotionmanager.md (stored copy of 22 December 2026). The page names no compass heading.
- Since June 2024 an app can place its sounds in a space that stays still while the head turns, and use the wearer's own spatial profile; both need an entitlement. The newest AVFAudio update item is still that of June 2024. verified: https://developer.apple.com/documentation/updates/avfaudio.md (stored copy of 18 December 2026).
- Apple also documents a headphone activity manager (walking, running, still). reported (title only).
- A developer request titled "System audio taps on iOS, iPadOS and tvOS (FB26040184)" suggests that iPhone apps still cannot listen to other apps' sound. inference from a title: https://developer.apple.com/forums/thread/865530. An earlier note in this project says an app can on iOS 27 pass other apps' audio through and place it; the two were not reconciled.
- iOS 27 (2026) added a custom equaliser and heart rate from the earphones without a watch. reported (titles): https://9to5mac.com/2026/06/08/ios-27-gives-airpods-custom-eq-and-heart-rate-sync/
- iOS 26 gave other apps the Audio Mix tools of Photos, which set speech and background apart. reported (title): https://www.idownloadblog.com/?p=1042817
- December 2026: Google opened Magenta RealTime 3, a music model that plays along with live audio on a laptop. Titles give "40ms" and "320 ms look-ahead". A phone version was not found. reported (titles): https://huggingface.co/google/magenta-realtime-3 ; https://comfyui-wiki.com/en/news/2026-12-08-magenta-realtime-3 ; https://www.orcarouter.ai/blog/magenta-realtime-3-release
- How many people own such earphones, and what Android gives an ordinary app: not established. The pages could not be opened.

## Handed back

### A. The band falls in (idea 2). Never done, as far as found.
You start humming or singing while you cook or walk, and after a bar or two a band comes in under you, in your key, at your speed; slow down and it slows down; stop and it ends with you.
- Why earphones: the band is only in your ears, so the microphone hears you alone and the song keeps going without feedback. The band must play ahead of time to cover the wireless delay, which a steady beat allows. inference.
- Before: Apple's Music Memos (2016) put drums and bass under a recorded idea afterwards. reported (sspai.com/post/32700 title). Appcompanist needs a hand. reported. Karaoke always asks the singer to follow the track. inference.
- What is different: an open model of December 2026 that listens and plays at once. reported.
- Wanting: singing alone in shower and car is common talk and there are surveys, but the figure could not be opened. A wide public pays for karaoke apps and machines. inference, no number. This is the weakest part.
- Against: many people do not want a clear hearing of their own thin voice. Hummed pitch wanders, so the wrong chord will come often. The model is reported as running on laptops, not phones. Using the earphones' microphone may lower the sound quality. Playing a known song's chords needs rights. And since the model is weeks old and open, a dozen people may be building this now.

### B. Your own places, to sleep and work to (idea 1). A small copy exists for the hand-made form.
The app goes through the videos you already have, finds the ones with sea, rain, crickets, a cafe or your own garden behind the talk, lifts the voices out, and gives you that place as an endless sound.
- Nearest: myLoop, see above. What is new is that the sounds are found for you and cleaned of talk, so the first evening needs no recording and no editing.
- Wanting: Bloomberg's title of 17 August 2023 says white noise podcasts cost Spotify 38 million dollars a year; stock sea-and-rain apps have thousands of ratings (Rain Sounds 11,286; Nature Soundscapes 8,214, US, 26 December 2026, verified in store records). Whether people want their OWN place rather than a better-recorded stranger's sea is unproven; myLoop's 0 ratings speak against.
- Against: clips are short, windy and full of handling noise; stock sea sounds better. A photo app could add it in a week.

### C. The barber chair (idea 5). Not found in the interactive form.
You sit back, close your eyes, and a barber talks quietly and cuts your hair in sound. When he says "tilt your head to the left" he waits until you have done it, and the scissors stay where they are as you turn.
- Nearest: fixed recordings (the 2007 "virtual haircut", many ASMR videos), two hobby Mac projects with 0 stars, Spatial Scenes (19 ratings, last changed 2020).
- Wanting: touch-close sound has a lasting public since at least 2007, and Japanese stores sell ear-cleaning recordings. reported, no figure established.
- Against: part of the public finds such sound unpleasant. Free videos are good enough, and being asked to move may spoil the drowsiness. It is a niche pleasure, not one for the vast majority. Only English and Japanese were searched.

## Why the others were dropped

- 3: exists as a preset with live microphone. 4: Bop does it. 7: RjDj, Hear, now Yo a o; the charm wore off, and nothing found shows a lasting wish. 8: exists in many forms.
- 6: not found in one English search. Liked for its poetry, but people shut the world out on purpose, a phone in a pocket hears badly, and an app on the iPhone probably cannot open the earphones by itself. inference. Best of the dropped.
- 9: steps without seeing them are hard to learn; not searched. 10: nobody asks for it. 11: a joke that is funny once. 12: phone star maps do it with a picture; earphones give no known compass heading.
- 13: a joke that is funny once. 14: close to "choose which sounds reach your ears", already judged. 15: Merlin is near; it serves bird lovers only. 16: head-controlled games exist (from memory, not checked). 17 and 20: a timer does it. 18: Spatial Scenes shows weak interest, and most old videos hold no sound with directions. 19: becomes a setting inside A.

## Could not open

The shared page allowance refused about fourteen requests over the whole session: MacRumors on iOS 27, the Magenta RealTime 3 page and two articles on it, Looplight, Yo a o, Wikipedia on RjDj, the American Standard shower survey. Apple's store search answered three times and refused four times. GitHub repository data (stars of Bop) was refused. Web searches used: 25.
