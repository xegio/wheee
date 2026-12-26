# Seed: the car (one device or ability)

Written by the researcher, 26 December 2026. Tags: **verified** (source opened and it says so), **reported** (secondary source or search extract), **inference** (own reasoning).

The shared page reader had used up its hourly budget when this work began, so many facts rest on search extracts and are marked reported.

## Ideas written down (invented from the ability)

What the car has that a chat window lacks: it moves along a known line at a known speed and heading; a windscreen that faces a computable piece of sky and land; four or more loudspeakers; a closed room where nobody hears you; the same road 200 times a year; a length known in advance.

1. **Elsewhere.** Your commute is laid on a great road far away. You start the car and are 40 km west of Samarkand; the radio plays the station you would really pick up there now; tomorrow you go on from where you parked.
2. **Sightline.** A voice that speaks only a few seconds before something worth seeing comes into the windscreen: the first sight of the sea over the crest, the full moon rising straight down the road, the far mountain clear today for nine seconds on the left.
3. **The road plays.** The drive is the score: a band that answers bends, speed, lights and tunnels, and plays best when you drive smoothly.
4. **The second voice.** Teaches you, by ear and in the car, to sing the harmony to songs you love; the guide voice fades as you hold the line.
5. **Hands-free looper.** Hum a bass line, tap the wheel, sing on top; it has become a song when you park.
6. **Invisible borders.** A soft tone and one line when you cross something nobody can see: a watershed, a dialect line, the edge of the last ice sheet, an old kingdom.
7. **That!** One word at something you pass; on parking you get what it was.
8. **The loud room.** Learn a noise you would never practise at home: a loud whistle, yodelling, beatboxing, an accent.
9. **This road's radio, 1974.** Old local broadcasts of the town you are passing.
10. **Same road, other century.** The sounds that would have been around you here in 1750, or in the ice age.
11. **What grows there.** Fields named from open crop maps: that is barley, and it will be beer.
12. **Ends as you park.** A story that stretches and shrinks so that its last line falls as you stop.
13. **The virtual glass of water.** You hear it slosh; try to arrive with a full glass.
14. **The chase.** A thriller in which your real red lights and motorway miles are the plot.
15. **A year of one road.** Two hundred commutes, each with one new thing about the same road.
16. **The road's own note.** The drone of tyre and motor becomes the bass of the music.
17. **How many greens.** Guess the lights ahead, by voice, against yourself.
18. **Learn a poem by heart** by the time you arrive, line by line.

## Found in the stores (Apple's search interface, United States, 26 December 2026; all verified from the listing)

- **AudioDrive: Drive & Make Music** (Monoblank, Turkey, August 2024, updated November 2026): 636 US ratings, average 3.88. Music that swells with speed and sways in bends, from its own song library. This is idea 3, alive and with some use. Idea 3 goes.
- **Rods** (April 2026): 189 ratings, 4.56. Rally pace notes for every corner, by voice, on CarPlay. Shows that people like a voice that speaks *ahead of* the road. It speaks of corners and hazards, not of what there is to see.
- **Here 'n There** (July 2025, 1 rating), **Road Ahead**, and Autio, Wexplo, RoadTales and others already in the project's files: stories tied to the place you are at. Closes ideas 15 and most of 9.
- **Backseat Geologist** (July 2025, 96 ratings), **Rockd** (190): the rocks beside the road. Closes half of idea 6.
- **DriveForever** (28 November 2026, 61 ratings in four weeks, 3.49): drive a toy car anywhere on Earth on the phone's screen. Played by hand, not while driving.
- **Drive & Listen** (website, 2020): filmed drives through foreign cities with that city's radio. Reported in Jalopnik, PCWorld and Yahoo as a thing people could not stop using. Watched at a desk, not driven.
- **Sing Harmonies** (2010, 24 ratings, last update 2020): three songs, more for sale.

## The facts: what an ordinary developer may do in a car, December 2026

Apple, CarPlay Developer Guide (**verified**, https://developer.apple.com/download/files/CarPlay-Developer-Guide.pdf ; a search result dates the current edition October 2026):
- Categories: audio, communication, driving task, electric charging, fuelling, navigation, parking, public safety, food ordering, video, voice-based conversational.
- "No gaming or social networking" for every CarPlay app.
- The microphone is closed: "In general, recording is not supported while in CarPlay." Only navigation and voice-based conversational apps may listen, and only while the voice control screen shows. So the singing and looping ideas (4, 5, 8) cannot run as CarPlay apps except in the conversational category.
- Conversational apps must not "show text or imagery in response to queries".
- Driving task apps must "actually help with the drive, not just be tasks that are done while driving". So a wonder app cannot enter by that door.
- Audio apps "must be designed primarily to provide audio playback services". This is the open door for play and wonder: sound that starts by itself. The guide says nothing against an audio app choosing its sound by the phone's position (**inference** from silence).
- "Notifications should be used sparingly in CarPlay and must be reserved for important tasks required while driving."
- An app with no CarPlay entitlement can still play sound through the car by Bluetooth or the CarPlay audio route, like any phone app (**inference**).

Google, Android for Cars, post of May 2026 (**verified**, https://developer.android.com/blog/posts/whats-new-in-android-for-cars-unifying-platforms-and-unlocking-premium-experiences ): video while parked on Android Auto later in 2026 on Android 17; ordinary phone widgets come to Android Auto "this year"; media apps built from templates; conversational voice templates "will be coming", so not there yet. No figure for the number of cars on that page, and I found none I could open.

**What the facts mean.** While the car moves, both makers leave an outside developer one wide door: sound that starts by itself. Games are refused by Apple, and the microphone is closed except to conversational apps and navigation. So the best car idea is a new kind of radio.

## Tests of the best four

### Elsewhere (idea 1). Survives.
Looked: Apple's stores in the US, Japan and Germany; Google Play through web search; GitHub through web search; web searches in English, Japanese, German, French and Chinese. Nothing found that moves you along a faraway road by the distance you really drive, with that place's radio. Two of the store's answers were errors, so the store search has holes.
The two halves each have a public, apart from each other:
- *Local radio of a place you are not in, while a road goes by*: Drive & Listen (filmed drives, 2020), Internet Roadtrip (May 2025: "only a thousand or so people are playing at a time", with the radio of a small college in Maine; **verified**, TechCrunch), Radio Garden.
- *Real distance laid on a faraway road*: The Conqueror and others, for walkers, runners and cyclists only (**verified**, Medium article of 6 July 2021).
- *The two joined, inside a game*: ETS2 Local Radio, open source, "Radio from wherever you are in ETS2/ATS" (**reported**, GitHub's own title line). Players of a truck game built a tool so that the radio changes as they cross a border. It has been rebuilt by a second person. Nobody made it for the real car.

**Coverage test, done by the researcher (own calculation on Radio Browser, the open station list, 26 December 2026: 69,868 stations, 25,035 with a position).** Share of the road that has a station within 80 km / within 200 km:

| Road | Length, straight lines | 80 km | 200 km | Worst gap |
|---|---|---|---|---|
| Chicago to Los Angeles (Route 66) | 3,108 km | 69% | 100% | 150 km |
| Lima to Ushuaia | 5,201 km | 50% | 87% | 385 km |
| Istanbul to Xi'an | 7,351 km | 30% | 54% | 977 km |
| Cairo to Cape Town | 8,653 km | 19% | 43% | 599 km |

So Route 66 and the Andes work at once; the Silk Road and Africa need a quiet stretch, a national station or a voice for half the way. Positions in the list are partly entered by volunteers, so some are wrong (**inference**).

### Sightline (idea 2). Falls, mostly.
- Guideling (9 November 2026, 0 ratings) already "follows the road ahead, and a few seconds before you reach something worth knowing about ... tells you about it, while you can still look" (**verified**, listing). Racconto (October 2026, 0 ratings) and Shaka Guide (24,560 ratings, fixed tours) are near.
- What would be new is computing what the terrain really lets you see, and the sky. A study of what is visible from a US state's roads exists, and hobby code for sight lines is plentiful (**reported**, titles).
- **I tested the sky half by calculation.** A bright moon low in the windscreen on a 2 x 30 minute commute at 45 degrees north: median 3 working days a year with clear skies assumed, 0 for one home in ten, 9 at the upper end. Too rare to carry a product. A low sun ahead is glare and danger, not a treat.

### The road plays (idea 3). Falls.
AudioDrive has 636 US ratings and is kept up. Car makers have sold the same thing (Mercedes-AMG Sound Drive, Volkswagen's 2013 experiment: from memory, not checked).

### The second voice (idea 4). Falls.
Harmony Helper, VocalHarmony, Acapella, Howli (May 2026, 6 ratings in Germany), Blend and Moises' backing vocal separator all come up at once (**reported**, search titles). In CarPlay the microphone is closed to it.

## Later finds on Elsewhere

- **TuneJourney** (Binary Banana, iPhone 8 December 2026, 0 US ratings; **verified**, listing): the closest radio app. World radio by city, street videos filmed there, city facts, and "Follow the International Space Station live and let it pick your next station as it flies overhead". So its makers already let a moving thing choose the station. The listing says nothing of your own car, a road or CarPlay. They could add this in weeks (**inference**).
- **Radio Garden** (2,347 US ratings; **verified**, listing): has a "Balloon Ride" that drops you somewhere at random, and sells CarPlay as part of its paid tier. You choose stations; nothing moves with you.
- "Road Trip Radio" on Google Play: title only, page not opened. Must be read before anyone says "never".

## What I hand back: one idea

**Elsewhere** (never done, as far as found). Scores out of 10: new 7, used 5, built 8.
- **What it is.** Choose a great road once. From then on your real miles carry you along it, and the car's radio plays what is on the air there at this minute, changing as you pass from town to town.
- **An ordinary day.** You start the car at 7.40. A voice says one sentence: "You are leaving Tucumcari; it is 12.40 at night there and minus three." Then the night presenter of a small New Mexico station talks. Eleven miles on, it crackles and the next town comes in. You park; tomorrow it goes on from there. The changeover crackle, the hour, the weather and the language are the pleasure.
- **How met.** A ten-second clip of a wet ring road with a desert station playing; the way Drive & Listen spread. **Why again.** You start the car anyway, and you are somewhere else than yesterday. No record to keep: the phone counts the distance.
- **Why nobody did it.** A missing idea, not missing technology: positions, open station lists and car audio have been there for ten years (**inference**). Radio people think in stations, fitness people in steps, and travel-audio people in the place where you really are.
- **Best argument against, and it is strong.** Radio Garden has offered the world's stations in the car, and most people still choose their home station, a podcast or their own music: they want to understand the words, and traffic news. The fun may be the idea and not the listening, over in a week, as Drive & Listen was for many. Much small-town radio is the same hit music with adverts. A commute of 15 miles each way needs about 160 trips, four months of working days, to do Route 66 (inference), and a trip of ten minutes hears one station. Streams die, and some countries limit foreign stations. Two thirds of the Silk Road has no station within 80 km.
- **What would settle it.** One week, twenty drivers, one road, counting who still has it on by Friday.
- **Would an assistant do it when asked?** No: it would have to follow the car, hold the place between days and switch live streams. It could tell a tale about the place.

## Why the others were dropped

2 Sightline: Guideling does the core; my own calculation shows the moon half is too rare. 3 The road plays: AudioDrive, 636 ratings. 4 The second voice: at least five apps. 5 Hands-free looper: microphone closed in CarPlay, delay over the car's speakers (inference), and few people loop; not searched properly (store error). 6 Invisible borders: rocks are done by Backseat Geologist; on a commute you cross the same line every day. 7 That!: an assistant with maps answers it. 8 The loud room: microphone closed; many voice trainers. 9 Radio of 1974: recordings survive for few towns (inference). 10 Other century: once is enough. 11 What grows there: a fact, not a pleasure to return to. 12 Ends as you park: already judged under joy-music and the voices radio. 13 Glass of water: Toyota made it in Sweden about 2010 (from memory, not checked); nothing different now. 14 The chase: near StoryPath, 0 ratings; and it may push people to speed. 15 A year of one road: a crowd of story apps with 0 to 5 ratings. 16 The road's own note: already dropped as "In Tune with the Hum". 17 How many greens: already near joy-play's idea 17; Apple refuses games. 18 Poem by heart: an assistant does it when asked.

## Could not open

The shared page reader refused: Apple's WWDC26 session 212, AppleInsider on voice apps, the ETS2 Local Radio page (so no user count), the AAA driving survey for 2025 (so no minutes per day), The Conqueror's page (so no participant count), TuneJourney and Road Trip Radio on Google Play. Web searches gave titles without extracts, so "not found" rests on titles and on store listings. Apple's store search returned errors for roughly a third of the queries.

Web searches used: 21.
