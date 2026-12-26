# Changing the sound of any other app: facts, ideas and tests

By the researcher, 26 December 2026. Marks: **verified** = I opened the source and it says so (or an earlier note in this project did and is named). **reported** = a secondary source says so. **inference** = my own reasoning.

STATUS: in progress.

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
