# The plain sensors of a phone: what they allow, ideas, and tests

Researcher's notes, 26 December 2026. Every claim is tagged: verified (source opened and it says so), reported (a search result, store listing summary or secondary source says so), inference (own reasoning).

## 1. Facts about the sensors

(The shared page reader was at its hourly limit for nearly the whole run. Two maker's pages were opened. Everything else in this list is marked for what it is.)

- Google's list of phones for augmented reality: "As of November 2026, over 85% of active devices support the Depth API", that is, of active phones that support Google's augmented reality at all, without a special depth sensor. (verified through a page reader, https://developers.google.cn/ar/devices?hl=en)
- Apple's phones with a depth scanner (LiDAR) are the Pro models since iPhone 12 Pro. (reported, https://support.apple.com/en-kg/guide/iphone/aside/iphc07537a89/26/ios/27) Plain floor and wall finding needs no scanner. (inference from general knowledge) Room scanning is therefore a minority ability; placing a thing on the floor is not.
- About one in four active smartphones in the world is an iPhone. (reported, Counterpoint by way of MacRumors, 11 February 2026)
- Air pressure: Apple offers relative height, absolute height and ambient pressure to any app. (reported, titles of developer.apple.com/documentation/coremotion/cmaltimeter.md and cmambientpressuredata.md) A developer complains that the update rate is too slow for sport. (reported, forum thread 123983)
- Distance to another device: Android has one ranging interface over several radios. (reported, https://developer.android.com/develop/connectivity/ranging) How many phones have the exact kind was not established.
- Light: the iPhone gives ordinary apps no light reading; Android does. (researcher's general knowledge, not checked)
- Tags: an iPhone reads a tag with a web address on it with no app open; Android too. (researcher's general knowledge, not checked)

- Apple's list of what was new for developers in June 2026 has nothing new for the barometer, the compass, NFC or near-device ranging. The additions are in language models on the device (they now take pictures as input), music analysis and app actions. (verified, https://developer.apple.com/documentation/updates.md)
- So the sensors are the same as for years. What changed is what can READ them: a free model on the phone, sound recognition, speech. (inference)

## 2. Ideas written down, sensor by sensor

### Barometer (feels about one step of a stair; most iPhones since 2014, many Androids)
1. The house breathes: in a closed house the phone on the desk feels the pressure pulse of a door opening somewhere, and says softly "someone came in" to a person in noise-cancelling earphones.
2. The lift goes somewhere else: every lift ride is a dive or a rocket launch, in step with the real movement.
3. Down through time: on the metro escalator the phone counts the metres below the street and says what lies at that depth, Roman floor, river, clay with sharks' teeth.
4. The tune of the hill: the shape of a walk as a melody.
5. The air on your head: how much the air above you weighs now, and how much was added overnight.
6. Swing: the phone in the pocket hears how high a child or an adult swings.

### Compass and magnetometer
7. A fridge magnet as a knob: any magnet near the phone becomes a control for music or light.
8. The magnet in the wooden animal: a toy with a magnet glued in; the phone under the table knows which one stands there and turns it into a story.
9. Hear the electricity: the magnetism of trams, lifts and fridges as sound, a walk through an unheard city.
10. The phone knows the place it is lying by the steel around it: put it down on the bedside table, the counter, the piano, and each place starts its own thing without a tag.
11. The magic trick: the phone really does know in which hand the coin with the magnet is.
12. Straight on: face any way and hear what lies on that line right round the world.

### Light sensor (Android gives it to any app; the iPhone does not)
13. Does the fridge light really go out? Leave the phone in a place nobody can see and it tells you what happened there.
14. The light of this room, kept: a room's light over one day, played back on a lamp or a television years later.
15. The shadow instrument: play notes with the shadow of a hand.
16. Hear the lamps: every lamp flickers, and each has its own note.
17. The candle that a real draught blows about.

### Accelerometer and gyroscope
18. The small animal on your chest: lay the phone on your chest and it is a sleeping cat; it purrs through the phone's motor, feels your breathing, stirs when you fidget and falls asleep as you calm.
19. The ride draws: every train or bus ride leaves one drawing made by its own bumps and curves.
20. Carry the flame: a candle on the screen to be carried across the house or across the town without its going out.
21. The car is a ship: engine, waves and gulls that follow the real turns and stops, for a passenger.
22. The box with something in it: feel by tilting what is inside.
23. Footsteps in the table: the phone on a table feels who is walking.

### Microphone as a meter
24. The note of the room: sing up slowly in the bathroom; the phone finds the note at which the room sings back, and moves a song you like to that note.
25. The stethoscope: press the phone on a wall, a pipe, a tree, a cat, and hear the inside in the earphones.
26. How full is it: the rising note of a bottle, a bath, a flask.
27. The kitchen as an orchestra: music in the key of the extractor hood.
28. Sing in a cathedral: your voice in the earphones in the real echo of a named building.
29. Hear the high birds again: sounds above your hearing moved down.

### Depth and room scanning
30. True size: say or share anything (a giant squid, a prison cell in the book you are reading, hail of 13 centimetres, a Vermeer) and see it at its true size on the floor or wall in front of you.
31. Walk your old home: your former flat laid out at true size in an empty field, with its creaking boards and kitchen radio in the earphones.
32. Marble run through the real furniture.
33. Rain in the room: water that runs off the real table.
34. The tide in the street: water as high as it was, or will be.
35. The robbed room: the phone moves nothing but asks what has changed since yesterday.

### Distance and direction to another device
36. Hot and cold alone: hide one of your own two devices blindfold and find it by sound.
37. The air string: phone and watch as the two ends of an instrument whose note is the distance between them.
38. The camp fire: a phone in the middle of the room that is warmer and louder as you come near.
39. The wand: point the watch hand at a lamp and it obeys.
40. The leash: the headphones fade when you walk away from your bag.

### Touching a tag
41. The jar of dead cards: old travel cards, hotel keys and work passes still have a living chip; each starts one memory or one record.
42. The library book that answers when touched.
43. The last page: touch the book you are reading and hear where you were.
44. The present that speaks: a voice in any object.
45. The passport's own picture: look at the photograph inside the chip.

### All of them at once
46. Blindfolded: the phone shuts its eyes (no camera, no map). You put it somewhere: the fridge, the bus, under the cat, on the piano. It feels the cold hum, the dark, the steel, the tilt, thinks aloud, asks questions and guesses where it is. You try to fool it.
47. The creature that has only a phone's senses and keeps asking to be taken to places it has never felt.

## 3. Tests of the best four (searches: English, Japanese, German, Chinese; App Store search and lookup in the US, Japan and Australia; GitHub search)

### Idea 30, True size
- Apple's store, read 26 Dec 2026 (verified, store interface): AR Animals: Life-Size 3D Zoo, 34 fixed animals, true size or toy size, 4 US ratings and 0 Japanese, released April 2025, updated November 2026. dinosAR, dinosaurs up to life size, 1,316 US ratings since 2017. Dimensions AR, an empty box from typed numbers, 4 US ratings since 2018. ConsoleLens, games consoles at 1:1, 0 ratings. Will It Fit?, 1 rating. EZAR, your own 3D file at true scale, 0 ratings. Augment, 3D models at actual size for shops, 501 ratings since 2012.
- Google's search showed animals in 3D "in your space" from 2019. At the end of April 2024 most models vanished or, in the updated headline, became "really hard to find"; some remained. (reported, titles and addresses only: 9to5google.com/2024/04/30/google-3d-animals-list/ and of 9to5google.com/2024/05/01/google-3d-animals-objects-removed/, also itc.ua and mobilesyrup.com; the page itself refused by the shared limit)
- A paper of UIST 2026 from the University of Washington, "PreviewAR: Sketching Spaces for Scale-Aware Product Discovery in AR". (reported, title only)
- Google Arts & Culture shows some paintings at true size on the wall (133,479 US ratings for the whole application). (ratings verified; the feature is from the researcher's general knowledge)

### Idea 18, The small animal on your chest
- At least seven cat-purr applications use the phone's motor (verified, store interface, US ratings on 26 Dec 2026): Purr 48 (since 2015), ASMR Cat: RonRon 30 (tells you to lay it on chest or belly), Breezy 15, Purring Cats 12, PurrVibe 6, Gentle Kitty II 0, Purrfect Cat 0. None of the descriptions says that the cat feels you breathe.
- BellyBio (2010, last version November 2015, 41 US ratings) felt the belly breathe through the motion sensor and made music of it. (verified, store interface)
- So both halves exist and both are nearly unused. Joining them is new, but nothing real is different now. A phone is hard, flat and light: people pay for fur (Casio's Moflin). Dropped.

### Idea 46, Blindfolded
- Searches in English, Japanese and German found place-guessing games for the PLAYER (GeoGuessr and its kin), hide-and-seek with phones (スマホかくれんぼ, 7 ratings in Japan, 2020) and sensor tool boxes (phyphox, Sensy). None in which the phone itself guesses.
- Research has let language models read raw sensor data to say where a device is or on what surface (reported: arXiv 2403.06201; MultiSurf-GPT, arXiv 2408.07311; ContextLLM).

### Idea 1, The house breathes
- Barometers do feel doors: Microsoft Research paper of 2014 (hotmobile14b.pdf), a sensor maker's page, "Barometers can hear" (arXiv 2008.03872) and at least five US patents on detecting a door by air pressure. (reported, titles only). A home user's application, Notifya, does door and presence detection (reported, Home Assistant forum).

- Outcome for idea 1: dropped. It is known and patented, it needs a closed building, a slow sensor on the iPhone, and an app that is running at the time. A cheap door sensor does it better. (inference)

### More on idea 30, wanting
- Life-size animals draw people: Monster Park AR 11,427 US ratings, ARvid 7,945, Animal Safari AR 1,436, dinosAR 1,316, Jurassic AR Camera 1,179. (verified, store interface, 26 Dec 2026) Many of these are 2017 to 2020 applications: the crowd came once. (inference)
- News sites kept a running list of Google's 3D animals and renewed it in 2021 and 2024. (reported, addresses of 9to5google pages)
- Size comparison films are a genre of their own on YouTube (MetaBallStudios). No figure could be opened. (reported)
- DatumDeep, March 2026, "How deep can things go?", 300 things placed at their true depth in the sea, 0 British ratings. (verified, store interface) A warning: a charming idea about scale does not find people by itself.
- Not found in English, Japanese or Chinese: an application where you name ANY thing, or share a sentence with a measurement in it, and get it at true size in front of you. About eight web searches and six store searches; several further store searches were refused, so this is weaker than a hard search.
- An assistant can state the size, and can write a file or page that opens in the phone's viewer. That is possible but clumsy. (inference)
- Best argument against: the phone is a small window for a big thing; you see a whale's flank through a letterbox. People look three times and stop. And Google or Apple can add it to their assistant in one release.

### More on idea 46
- Best argument against: a trick for one evening. The phone cannot feel cold (the fridge must be guessed from hum, dark, steel and a door thud), and in most places, a quiet table say, there is little to feel. A wrong guess is funny three times. An assistant in voice mode can already guess a place from sound alone; what it lacks is the steel, the tilt, the shaking, the air pressure and the light.
- Wanting is argued from relatives only: Akinator (the machine that guesses whom you think of) still stands among the leading US trivia games in the fourth quarter of 2025 (reported, title and result list of a Sensor Tower page; its rank and figures could not be opened). Nobody has been seen doing this by hand. (inference)

## 4. Every idea, and why it was dropped

1. House breathes: known, patented, unreliable; see above.
2. Lift as a dive: sweet, but a lift ride is 20 seconds and the app must be opened first.
3. Down through time: one search found no copy (nearest DatumDeep and Deep Time Walk, 17 British ratings), but it needs a careful record for each city and serves only metro riders. The best of the dropped ones; NOT hard-searched.
4. Tune of the hill: heard once. 5. Air on your head: a number, not a pleasure. 6. Swing: the phone falls out of the pocket.
7. Magnet knob: magnets upset the compass, and a button is easier. 8. Magnet in the wooden animal: Tonies and tags do it better. 9. Hear the electricity: samples too slowly to hear most of it; an artist's headphones do it properly. 10. Place known by its steel: phones may not listen all day in the background; a tag for a few cents does it surely. 11. Magic trick: sold in magic shops (general knowledge). 12. Straight on: close to "The far ear", already written by another researcher.
13. Fridge light: folded into 46. 14. Light of the room: needs a phone left for a day. 15. Shadow instrument: old toy. 16. Hear the lamps: once. 17. Candle in a draught: old toy.
18. Animal on the chest: both halves exist and are nearly unused; nothing is different now.
19. The ride draws: motion drawing apps are old; nobody asks for the drawing. 20. Carry the flame: a children's party game, one use. 21. Car as ship: the passenger must have the phone fixed; car makers and Holoride tried the field (general knowledge). 22. Box with something in it: handed in by another researcher. 23. Footsteps: once.
24. Note of the room: too near to the dropped "In Tune With the Hum". 25. Stethoscope: many exist. 26. How full: the ear does it already. 27. Kitchen orchestra: as 24. 28. Sing in a cathedral: exists on the web for heritage places (general knowledge), and wireless earphones lag. 29. High birds again: a free app for iPhone exists (general knowledge), for people with hearing loss.
30. True size: HANDED BACK.
31. Walk your old home: strong feeling, but once or twice in a life, and plan viewers at 1:1 exist. 32. Marble run: many. 33. Rain in the room: a demonstration. 34. Tide in the street: exists as climate campaigns. 35. What has changed: memory game with much work.
36. Hot and cold alone: the maker's own finder does it. 37. Air string: needs both devices, played once. 38. Camp fire: as 37. 39. Wand: blocked by the makers' closed home systems. 40. Leash: exists as "left behind" alerts.
41. Jar of dead cards: charming, but a sticker costs cents and is no harder; many tag-to-song projects exist. 42. Library book: libraries hold the numbers. 43. Last page: a bookmark. 44. Present that speaks: many exist. 45. Passport picture: exists.
46. Blindfolded: HANDED BACK, with a low score for use.
47. The creature with a phone's senses: another pet to look after; the good part went into 46.

## 5. Could not open
The page reader refused at nine attempts on: the Android 17 beta post, MacRumors' list of 250 changes, both 9to5google pages, the Google blog post on dinosaurs, MetaBallStudios' figures, the SoftBank article on real-size viewing, the PreviewAR paper. Apple's store search refused about ten of thirty queries. 24 web searches used.
