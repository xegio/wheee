# Weekend programming contests on Devpost, up to 2020: what was built, abandoned, and built again

Notes of the researcher, 27 December 2026. Tags: **verified** (the source was opened and says so), **reported** (a secondary source says so), **inference** (the researcher's own reasoning).

## What the source is and how it was opened

- devpost.com itself answers programs with a browser challenge (HTTP 403) on both the gallery page and the search page. The researcher did not get round it. (verified)
- Working copies used instead, both open data sets on Hugging Face: `alvanlii/devpost-hackathon-projects` (261,940 rows, 251,065 different projects, 9,207 contests, last updated January 2025: title, one-line description, prize, contest) and `xenosaac/alphahack-devpost` (101,682 projects). Only the short columns of each were read, by column, 37 MB in all; the full files are larger than the limit for this work. (verified)
- Neither copy has the number of likes filled in, so "much liked" cannot be used as a sign. What can be counted is a prize and the number of separate teams that built the same thing.

## How many rows, and how they were sieved

- Projects from contests that ended in 2020 or earlier: 121,211 different projects, 24,632 of them with a prize. By year: 2015 10,008; 2016 15,773; 2017 18,303; 2018 19,347; 2019 21,849; 2020 31,687; before 2015 about 4,200. (verified, counted from the two copies)
- A script threw out rows that name work, study, health conditions, covid, trackers, planners, matching with other people, crypto and tools for programmers. 57,800 rows were left. (verified)
- Read by eye: 1,000 of the 11,811 prize rows left, in random order; all 1,261 rows left whose line states a wish or a complaint ("Ever wanted…", "Tired of…", "Do you hate…"); about 2,000 more rows in some seventy themes counted by wording over all 121,211 rows; 337 rows that mention childhood, pretending, singing or karaoke. About 4,500 rows in all, with some overlap. (verified)
- Counts of repeats below are counts by wording, then looked through; they are rough, and they miss every project whose one line does not say what it does. (inference)
- What the source does not show: nobody voted here. A project proves only that a few students wanted to build it for a weekend, and students build what the sponsor's kit allows (armbands, gesture sensors, voice speakers). A theme that rises and falls with a kit is a sign of the kit. (inference)

## Rows written down (211), all verified as rows of the data set; the prize is the "sign", and where a group has a count, the count is


### Sing, and the singer makes room (6 rows by wording; karaoke of every kind, about 60)

- 2019. Carseat Singer: Everyone sings in their car, it is our safe place where nobody judges us. This app uses production masters to mute the artists vocals while you are singing in your car an (won: Bose AR Challenge; Music That Moves YOU Challenge - 2nd Place). https://devpost.com/software/carseat-singer
- 2015. SingBox: Instant karaoke - a black box that cancels vocals in some songs. (no prize). https://devpost.com/software/soundbox-kz30or
- 2018. Kids Sing Along: Kids sing-along game with lyric-free nursery rhymes, the music it stops, and they finish next logical phrase/stanza. (no prize). https://devpost.com/software/kids-sing-along
- 2017. Reverse Karaoke: Sing the Instrumentals, we got the lyrics covered (won: Participation Award). https://devpost.com/software/reverse-karaoke
- 2017. Lyric Machine: A Chrome extension for Youtube karaoke. Jam out to your music with lyrics! (no prize). https://devpost.com/software/lyric-machine
- 2018. CAR-O-KE: The first and only karaoke app for autonomous vehicles (won: Semi-Final Prize; BYTON - First Place). https://devpost.com/software/car-o-ke
- 2018. Caraoke: A karaoke app for smart cars (won: Runner Up; TiVo Choice Award). https://devpost.com/software/caraoke
- 2018. Orchestrate: A web application that creates background music for a solo artist. Sing aloud, and hear the music be made to match! (won: Best Web Hack). https://devpost.com/software/orchestrate
- 2019. unmixr.: ~ unwind your favorite songs — karaoke | music production | practice ~ (no prize). https://devpost.com/software/unmixr-qjgi7p
- 2020. Joy Jam: A skill for musicians. Jam along with your own virtual band! Isolate and mute instruments while you play along with songs from all genres and moods. (won: Finalist; Best Productivity Skill). https://devpost.com/software/joy-jam

### Air guitar, air drums, air piano: played with no instrument in the hand (51 of the 63 rows matched, 2014 to 2020, every year)

- 2015. air-guitar-hero: play air guitar using your phone for frets and a pebble watch to strum. (won: 2nd Place). https://devpost.com/software/air-guitar-hero
- 2015. AirBand: Music at your fingertips! Watch yourself create music out of thin air! (no prize). https://devpost.com/software/airband
- 2016. Snap Riffs: Take your smartwatch and smartphone and electrify your friends with an air guitar. Snap to strum with Snap Riffs! (no prize). https://devpost.com/software/snapriffspebble
- 2016. WatchBand: A real-time musical immersion into the Apple ecosystem that revives the air guitar of the past (no prize). https://devpost.com/software/watchband
- 2017. Drum Hero: Air drums accessible to anyone, anytime, anywhere. (no prize). https://devpost.com/software/drum-hero
- 2017. 015 - Virtual Rockstarzz: Why wield an unwieldy guitar? We use sensors to let you play air guitar/drums and translate those motions into tunes! (won: Best Hardware Hack). https://devpost.com/software/15-virtual-rockstarzz
- 2017. AirBand: Rock out alone or with your friends. All you need is a leap motion, and funk. (won: People's Choice). https://devpost.com/software/airband-p5og0a
- 2017. Air Guitar 2 Sound Converter: Ever played air guitar and no sound came out? We got you covered. Uses phone/webcam, supports 4 instruments. (won: General Prize). https://devpost.com/software/air-guitar-2-sound-converter
- 2018. Sonic Pick: Everyone knows how to play the air guitar... We've upgraded the instrument so that it actually makes sound! (won: 1st Place (Sponsored by Apple); Top 7 Finalists). https://devpost.com/software/sonic-pick
- 2019. Air Guitar Hero: Have you ever rocked out to a song, but had no guitar to rock out on? Our idea lets you enjoy playing along to your favorite songs without a large, unweildy controller. I (no prize). https://devpost.com/software/air-guitar-hero-y1m0zj
- 2019. Air Jack: A Jacket That Lets You Play Air Guitar (no prize). https://devpost.com/software/air-jack
- 2019. AirDrums: Seamless, affordable, and hassle-free percussion. (won: Powered by Intel). https://devpost.com/software/airdrums-39k0ny
- 2019. Wrnch - Jazz Hands: Play generated jazzy tunes with your hands (won: Third Place; Gift Bag (Wrnch Prize)). https://devpost.com/software/jazz-hands-buiqnl
- 2020. Air Drums: Ever wanted a completely free, functional drum kit in your backpack? Introducing Air Drums. Using any two objects of green and pink color as your drumsticks, you can enjo (no prize). https://devpost.com/software/air-drums
- 2020. AiRGUITAR: Air guitar using your webcam (no prize). https://devpost.com/software/airguitar
- 2020. Trumpet Hero: Air Guitars, but they're actually trumpets. And you're actually good at it. (no prize). https://devpost.com/software/trumpethero
- 2020. Air Piano: The 1950's greatest pianist, Tom Lehrer, exclaimed "Life is a piano. It depends on how you play!" The air piano encompasses the piano's versatility with a games entertain (no prize). https://devpost.com/software/air-piano-vnc3zf
- 2015. iOS Air Drums: Reinventing drumming by making it portable and affordable. Drumming on the go! (no prize). https://devpost.com/software/ios-air-drums
- 2015. MimeSound: Play virtual instruments in an immersive environment - complete with motion capture and virtual reality technology.<3 (won: People's choice). https://devpost.com/software/mimesound
- 2015. The Traveling Artist: The app that makes air instruments into a reality (no prize). https://devpost.com/software/the-traveling-artist

### Move, and music comes of it (about 14 rows)

- 2018. BodPlay: Leverages your webcam to identify ongoing motion to play your music as you move. "Jukebox takes dancing as payment" (no prize). https://devpost.com/software/bodplay
- 2018. AirTunes: Create music by dancing; converting gestures to sound loops and beats (won: Top 30 Hack). https://devpost.com/software/beater
- 2019. AirMusic - Music is Everywhere!: Create any music in the air - without any instruments..! Just stand in front of your webcam and dance....and generate music with your moves..! (no prize). https://devpost.com/software/airmusic
- 2016. Life is Art: Let's give everyone a chance to experience and make art by turning everyday motions into music. (no prize). https://devpost.com/software/life-is-art
- 2020. Bodily remixes: A song plays, you dance, then what? The song just ‘moved’ your limbs, affected the arrangement of your body but what if your body. But what if you could affect the arrang (no prize). https://devpost.com/software/cv-theramin
- 2014. Maestro: Turn your movements into music with Myo! (won: winner). https://devpost.com/software/maestro
- 2019. MusicVerse: You can Jump, Nod, Shake Head, Walk and Tap to create your MusicVerse (won: Bose Honorable Mentions). https://devpost.com/software/musicverse
- 2019. KinectBeats (formerly known as Kinect The Hedgehog): Motion to create music, revolutionizing the DJ platform (won: Best Game/Entertainment Hack). https://devpost.com/software/kinect-the-hedgehog

### A soundtrack for your own life (15 rows)

- 2017. Game Walker: A game soundtrack everywhere you go! (won: Best Use of React JS - Appian). https://devpost.com/software/game-walker
- 2018. Harmony: Background Music for Everyday Life (won: Best Mobile App). https://devpost.com/software/harmony-yco7sr
- 2019. Ambience: An app that provides background music for everyday life based upon location. (no prize). https://devpost.com/software/ambience-yuq9nh
- 2016. SountrackYourLife: Play the soundtrack to all your great adventures. Battling dragons or writing spreadsheets; we got you. (no prize). https://devpost.com/software/soundtrackyourlife
- 2017. Doe Rae Me: Curating your experiences through music. Now you can have the superhero soundtrack that you've always wanted! (no prize). https://devpost.com/software/spotilyfe
- 2015. Soundtracked: Find your music all around you (no prize). https://devpost.com/software/soundtracked
- 2018. aumbiance: A web-app that plays ambient instrumental music dependent on your environment and weather. (no prize). https://devpost.com/software/aumbiance
- 2016. Tune my life: If your life was a movie, which would be the soundtrack of it? Use Tune My life to discover it! (no prize). https://devpost.com/software/tune-my-life
- 2015. Uncharted: Augment your soundscape. (won: Best Use of Twilio). https://devpost.com/software/uncharted
- 2015. UBeats: Draw the beats to the sound of your life. (no prize). https://devpost.com/software/ubeats

### A picture, a view, a text or a web page heard as music (about 45 rows)

- 2015. HTV-HearThePicture: Hack The Visual submission - Pixels to Soundwaves (won: Audience Award Prize; Challenge 2: New Perspectives). https://devpost.com/software/htv-hearthepicture
- 2015. Melody: Draw a picture with markers, we will turn it into music. Each color is a different instrument. (no prize). https://devpost.com/software/melody
- 2015. Tonifai: A Twilio app that "songify"'s you. Your image. As a song. What is it? (no prize). https://devpost.com/software/tonifai
- 2017. CloudPiano: Grabs the local doppler image and converts it into a midi file (no prize). https://devpost.com/software/cloudpiano-2q938o
- 2017. Image2Sound: You can convert your images into a song! (no prize). https://devpost.com/software/image2sound
- 2020. TinkerTunes: Transform drawings into music (no prize). https://devpost.com/software/tinker-tunes
- 2017. Pyctune: What if every picture had a tune? (won: Best Domain Name Prize). https://devpost.com/software/pyctune
- 2015. SoundStorm: Ever wanted to know what the Mona Lisa sounds like? (won: JP Morgan Prize). https://devpost.com/software/soundstorm
- 2019. picify: Ever wish you had the perfect song to match what you were seeing? Look no further (won: Best Use of Google Cloud Platform). https://devpost.com/software/picify
- 2020. Melodify: Ever wonder what a website sounds like? Melodify scrapes a page and composes a song based on any website you enter. Keep an open mind for some funky website music :) (won: Best Silly Hack). https://devpost.com/software/melodify-m8ab59
- 2020. Chordtext: Turn text into musical chords with a little ML magic. (won: Most Rock-n-Roll Hack). https://devpost.com/software/chordtext
- 2017. Note Padd: Note Padd is a web app that converts any structured text into a song based on the text's parameters (no prize). https://devpost.com/software/notepadd
- 2019. SynthesizingCentroPaths: What if bus paths were noise music. (no prize). https://devpost.com/software/synthesizingcentropaths
- 2015. Picture Tuner: Have you ever wanted to edit a picture with a guitar? Now you can. (no prize). https://devpost.com/software/picture-tuner
- 2019. Doodle Sounds: A applet that sonifies your doodles based on the color, direction, and velocity of your drawings. (no prize). https://devpost.com/software/doodle-sounds

### Seen from the window, on the way

- 2020. Running Stickman: When you were a kid on a road trip, have you imagined a figure running alongside the car and jumping over obstacles? Here's an Instagram Camera Effect to bring that imagi (no prize). https://devpost.com/software/running-stickman
- 2016. DriveBy: Tired of boring commutes to work? Got a long trip ahead? Enjoy hearing new facts about all the places you DriveBy! (won: Most disruptive project; Best use of .tech domains - Most disruptive). https://devpost.com/software/driveby-pfbslc
- 2018. Plane Sight: A an that gives annoying youth on airplanes some interesting information on the the area around them during flight. (no prize). https://devpost.com/software/plane-sight
- 2019. Boundless: Boundless provides on-flight virtual tourism. As airplanes fly over exotic locations, the world comes to life. (won: 1st Prize General Hackathon Challenge). https://devpost.com/software/boundless
- 2016. JAL QUEST: an app that changes your transit from a boring waiting time to an adventurous fun time (no prize). https://devpost.com/software/jal-quest
- 2019. NearbyRoute: Bored on your Uber ride? Discover what's new! (no prize). https://devpost.com/software/hacktech2019
- 2018. BusFit: Make the most of your wait times at bus stops by exercising while playing an interactive game (no prize). https://devpost.com/software/busfit
- 2020. The Gating Game: Multiplayer mobile gaming platform for travelers waiting at the airport terminal gates. The Gating Game turns airport wait times into engaging play times! (no prize). https://devpost.com/software/the-gating-game
- 2019. Oculus Rift-Off: If you have ever been bored or felt motion sick on long drives, then Oculus Rift-Off is the onestop solution for you. (no prize). https://devpost.com/software/oculus-rift-off
- 2016. risky_waffle: A window into another world. Connecting through the bus stop -see a smile, a wave or make a new friend for a minute. (won: Best Domain Name from Domain.com). https://devpost.com/software/risky_waffle

### A route for its own sake: shade, beauty, chance, a word drawn on the map (about 35 rows)

- 2019. Shady Path Finder: Want to get somewhere quick but hate walking in the sun? (no prize). https://devpost.com/software/shady-path-finder-3a7tks
- 2020. ShadeWays: Application to calculate the shade on a given walking route. (no prize). https://devpost.com/software/shadeways
- 2016. Scenic Routes: Finding better drives through Maps API and StreetView (no prize). https://devpost.com/software/scenic-routes
- 2017. zenWalk: Pedestrian driven design for today's smart cities in order to find happiness every step of the way (no prize). https://devpost.com/software/zenwalk
- 2018. Journey: This project is designed to provide the user with a streamlined experience for obtaining popular itineraries. (no prize). https://devpost.com/software/journey-8s1wk4
- 2016. RandomWalk: Generate a path for you to run for fun, exercise, and profit. (no prize). https://devpost.com/software/randomwalk-1aic7o
- 2019. RunRoute: Web app which creates a random running route based on current location and distance you want to run. (no prize). https://devpost.com/software/runroute
- 2015. Trace: Trace is a website that traces a route that spells out a word the user inputs. (won: ACM Organizers' Choice - 2nd Place). https://devpost.com/software/trace-xzvofc
- 2016. routeWriter: It writes a heart on the map! (no prize). https://devpost.com/software/routewriter
- 2017. Punning: What if your entire running route was mapped with laughter? Punning lets you be healthy and have fun. Run Intended. (no prize). https://devpost.com/software/punning
- 2020. GoAdventure!: Have you ever wanted to explore your surroundings but don't know where to start? Download GoAdventure! and enjoy getting to know the world around you. (won: 1st Place: StartUp; 1st Place: Best Use of Google Cloud - Sponsored by). https://devpost.com/software/goadventure
- 2019. Terra: Terra is a mobile application for exciting walks. Explore the map, dissipate the fog and discover new interesting places for yourself. Travel in a new way! (won: Popular Choice Award). https://devpost.com/software/terra-6xcrym
- 2015. Get Lost: Get Lost in your own Time (no prize). https://devpost.com/software/get-lost-5x1r4d
- 2019. SBB Surprise: Surprise yourself with your next adventure at a discount (no prize). https://devpost.com/software/sbb-surprise-6jopi9
- 2015. Serendipity: An elegant Pebble app for wanderers (no prize). https://devpost.com/software/serendipity-kiaup
- 2016. LetsWanderNessy: Let me plan a surprise trip for you! (won: Best use of the Capital One API (Nessie)). https://devpost.com/software/letswandernessy
- 2016. Bring Me Back: Have you ever wanted to revisit a place that you've been before? Well Bring Me Back will do that just for you. (no prize). https://devpost.com/software/nwhacks_2016-arw4d0

### The story of the place where you stand (about 20 rows)

- 2016. Today In History: Tells you about historical places around you and historical events that happened today in history by country (won: FINRA 1st place). https://devpost.com/software/today-in-history-w43dx0
- 2015. HistorTree: Location based historic event finder for android (no prize). https://devpost.com/software/histortree-nuiy1p
- 2018. Story Trotting: An interactive map of stories and historical events that happened around you. (no prize). https://devpost.com/software/story-trotting
- 2017. StoryMapp: Mobile app that creates walks based on your location & provides a playlist of stories corresponding to landmarks. (no prize). https://devpost.com/software/storymapp
- 2018. Bard: A platform (web/mobile) for sharing audio stories via map and location. (no prize). https://devpost.com/software/bard-lpev3b
- 2018. DeezStops: Ever been to a cool place and wish you knew what it was about? Stop and capture the description using DeezStops. (won: Best Mobile Game). https://devpost.com/software/adrenalan-1o2jpx
- 2016. Time Machine Cube: Inside the rooms of history (no prize). https://devpost.com/software/time-machine-cube

### Asleep past your stop; the alarm that must work (10 and about 90 rows)

- 2017. Busnapper: No more fears of falling asleep on the bus and missing your stop! (no prize). https://devpost.com/software/busnapper
- 2019. Awake Riding: Ever found yourself missing your stop on public transit. Due to falling asleep or being utterly confused on where to go? Awake Riding got your back! (no prize). https://devpost.com/software/awake-riding
- 2019. AlarmBot: Tired of sleeping through your alarm in the morning? Tired of waking up to that annoying sound? Have a conversation with your alarm who will ensure that you never miss an (no prize). https://devpost.com/software/alarmbot-2j0w5s
- 2020. Let Me Finish This Alarm: Have you ever forgotten an alarm because you wanted to finish a video? Well we have a chrome extension just for you! (no prize). https://devpost.com/software/smart-break
- 2016. aRAWRm: What if you couldn't help but love your alarm? (won: Best Internet of Things Hack). https://devpost.com/software/arawrm
- 2020. Boomba - Run-away Alarm: Punctuality is hard. Is it people's fault? No, it's clearly the alarm. Boomba is an alarm you can trust; the alarm that never leaves you, or your neighbours, sleeping mor (won: 2nd Place Overall). https://devpost.com/software/bomba-fucking-shut-up-simulator
- 2020. Sleep Buster 9000: An alarm clock that squirts the user with water if they do not turn it off fast enough. (won: Best Hardware). https://devpost.com/software/squirter9000
- 2018. Alarm Pad: No more snoozing alarms! Alarm Pad will keep sounding till you physically wake up and step on the pad. (no prize). https://devpost.com/software/alarm-pad
- 2017. Rise with the Sun: Imagine a room without windows. No matter what time you wake up it look likes it's 3am. What if we could change that (won: Best Use of Lutron's API). https://devpost.com/software/rise-with-the-sun
- 2018. sunrise_alarm: Alarm clock using ambient sounds and light imitating slowly rising sun. (no prize). https://devpost.com/software/sunrise_alarm

### Where did I put it, and Ctrl+F for the room (about 35 rows)

- 2018. Short Short Term Memory: Ever imagined having Control + F super power in the real world for things you misplace frequently? (won: Third Place). https://devpost.com/software/short-short-term-memory
- 2014. findAR: Oh, there you AR. Find objects and people in the real world, with ease. (won: winner). https://devpost.com/software/findar
- 2017. BoxScan: Have you ever had to spend hours looking for a lost item? Then Boxscan is perfect for you. (no prize). https://devpost.com/software/boxscan-bl02oi
- 2015. WheresIt: Have you ever lost your stuff? WheresIt locates misplaced items using your Pebble. (no prize). https://devpost.com/software/wearsit
- 2018. Have You Seen My: For that time when you can't remember where you put your spare key (no prize). https://devpost.com/software/have-you-seen-my
- 2019. Where's My Stuff?: For when you cant find your keys (no prize). https://devpost.com/software/where-s-my-stuff-moygbw
- 2015. SmartShopper: Shop lots, shop smart! (won: Best Use of Walmart APIs). https://devpost.com/software/smart-shopper

### A name that will not come back (about 25 rows)

- 2018. Face2Face: Have you ever been unable to remember someone's name or where you met them? Face2Face can help you connect the dots. (won: [Wix] Best Use of Wix Code). https://devpost.com/software/face2face-y6ha9s
- 2016. LINK.: Never forget a name again! Avoid awkwardness and make meaningful relationships with LINK. (no prize). https://devpost.com/software/nellie
- 2017. NameTag: NameTag combats "networking awkwardness" by providing data on who you're talking to, right now. Never go "Hello..X?". (no prize). https://devpost.com/software/nametag
- 2015. Friend Recognition: Facial recognition that helps you identify that person you met once-- and whose name you can't remember (no prize). https://devpost.com/software/wildhacks2015
- 2019. WhoDat?: Ever wonder where you've seen a minor TV/movie character? Take a picture and remember in just a few seconds! (no prize). https://devpost.com/software/whodat-ksw2oj
- 2018. FaceMatch: Have you ever awkwardly forgotten someone's name? Our webapp develops more compassionate and connected communities. (no prize). https://devpost.com/software/facematch-2uv4cy

### A way out of an awkward talk (about 22 rows)

- 2015. CallMe: Save yourself from awkward encounters. (no prize). https://devpost.com/software/savior
- 2015. Houdini: Escape those awkward conversations (no prize). https://devpost.com/software/houdini
- 2016. Get me out of here!: Text to get out of an awkward conversation! (no prize). https://devpost.com/software/get-me-out-of-here
- 2017. Gotta Blast!: Ever been in need of a valid excuse on the fly with Gotta Blast you will be provided with a customized excuse. (won: Best Domain Name from Domain.com). https://devpost.com/software/gotta-blast
- 2017. Conversation Saver: Have you ever been stuck in a conversation? Pre-set a 5 minute excuse with our text bot! (no prize). https://devpost.com/software/text-helper
- 2019. SoftCall: Exit awkward or dangerous situations safely. (no prize). https://devpost.com/software/softcall
- 2019. CallOut App: CallOut provides a one-click solution to any awkward, uncomfortable, or boring situation you may find yourself in. (no prize). https://devpost.com/software/callout-app
- 2016. Cancel My Plans: Cancel My Plans - Autogenerate an excuse with the click of a button! (no prize). https://devpost.com/software/hackprinceton2016-26pi8y
- 2019. Excuser: When you are stuck in a situation and need help from "mom" (no prize). https://devpost.com/software/excuser-hpakd9
- 2017. Stealthy Summary and Sentiment: Ever want to look something up but nonchalantly so as to not feel silly? Pretend to text a friend and learn info (won: Viacom: Best Use of the Viacom DataPoint Javascript Utility). https://devpost.com/software/stealthy-summary-and-sentiment

### Sound around you, and being called while you wear earphones (about 20 rows)

- 2016. EarBuddies: Pause your music when you take your headphones off or someone says your name (won: WildHacks 2016 2nd Place Prize). https://devpost.com/software/earbuddies
- 2016. Selective Hearing: Headphones isolate sound well, but sometimes you need to hear important things: we let you choose what you hear. (no prize). https://devpost.com/software/selective-hearing
- 2016. f.low: Intelligent audio level control based on the noise level of your surroundings. Enhance your listening. (won: DotTech; Finalists). https://devpost.com/software/f-low
- 2018. Ambient Volume: This app adjusts your phone's volume according to the ambience, to not let you miss any note of your favourite track. (won: Second Place). https://devpost.com/software/ambient-volume
- 2016. SleepEZ.space: Auto-adjust ambient music volumn and color to mask the noise level for a good night rest (won: HARMAN International). https://devpost.com/software/sleepez-space
- 2018. anc.io: We mitigate noise pollution through active noise cancelling of sound-emitting devices. (no prize). https://devpost.com/software/anc-io
- 2017. Vocalizer: Ever sick of hearing background noise while people are speaking? Get rid of the voice and hear only noise! (no prize). https://devpost.com/software/vocalizer
- 2020. The Earing-Aid: Hate having people talk over your movie? Say goodbye to that with the Earing-Aid! (won: Best Jugaad - MLH). https://devpost.com/software/the-earing-aid
- 2020. Vibe Check: Vibe Check is a mobile app that allows users to view or post real-time reviews of events, clubs, bars, and other (mainly) night-time events. (won: Useless Stuff That Nobody Needs). https://devpost.com/software/vibe-check-f3scd8

### The purchase told in other terms (about 12 rows)

- 2017. Worth It: Visualize how much a product truly costs in terms of products you already know. (no prize). https://devpost.com/software/worth-it
- 2019. Impulse: A hands-free web application which manages and tracks internship applications for you (won: Most Aesthetic/Well-Designed Hack). https://devpost.com/software/impulse-kuwe0b
- 2020. ImpulseBuy: Have you ever caught yourself impulse buying? This chrome extension prevents you from immediately clicking the 'Buy Now' button by disabling that very button - can be ena (no prize). https://devpost.com/software/impulsebuy
- 2017. LavLog: Have you ever wondered how much money you make while using the restroom at work? (no prize). https://devpost.com/software/lavlog
- 2016. How Many Pens?: Think differently about money. (won: Best Out-of-the-Box Financial Application). https://devpost.com/software/how-many-pens-8nemhx
- 2019. SOS - Stop OverSpending: It's hard to respect your budget. Our extension helps you think twice before making an impulse purchase on Amazon. (no prize). https://devpost.com/software/sos-aipevb

### News, mail and pages one can bear (about 60 rows)

- 2020. GoodNews!: After seeing John Krasinki's some good news on twitter all we see is bad new after bad news. We wanted to make an app that brings joy to people with a good news only news (no prize). https://devpost.com/software/goodnews-rewp8t
- 2020. Don't Panic!: Aren't you tired of only hearing about negative news? Don't Panic! We have something that will brighten your day! (no prize). https://devpost.com/software/don-t-panic-vmyxfr
- 2020. Fairweather Friend: Ever get tired of getting bad news? Even the weather's depressing? With Fairweather Friend, you'll only get weather updates if our ML prediction believes you'll enjoy the (no prize). https://devpost.com/software/fairweather-friend
- 2017. Clickbait Killer: You will never guess what this chrome extension does. Clickbaiters hate them (won: LauzHack 2.0 Second Runner Up). https://devpost.com/software/clickbait-killer
- 2015. ac-unsubscribr: An easy and quick way to unsubscribe from annoying newsletters. (won: Xbox ONE). https://devpost.com/software/acunsubscribr
- 2020. https://explici.tech: Ever find yourself occupied reading lengthy Terms & Conditions online, or worse, agreeing to those conditions without reading them through?! Not anymore ;) (no prize). https://devpost.com/software/https-explici-tech
- 2020. Don't Spoil on Me: Tired of accidentally reading spoilers for a good TV series you're watching? Don't want to see a movie review that ruins the big plot twist? Try out our spoiler alerter t (no prize). https://devpost.com/software/don-t-spoil-on-me
- 2020. Heads-Up: Spoiler Blocker: Ever want to learn about a TV show or movie or look at something a friend sent you without being spoiled? Use Heads-Up: Spoiler Blocker to block out any spoilers so you c (no prize). https://devpost.com/software/heads-up-spoilerblocker
- 2019. Cookie Cutter: Removes those pesky 'Accept Cookies' popups. You don't need to sacrifice your privacy in the name of convenience anymore. (won: Spookiest Hack). https://devpost.com/software/jack-lj7rpm
- 2019. flash.ai: a powerful chrome extension aided by AI that normalizes YouTube videos for those who suffer from epilepsy (won: RealTruck - Favorite Overall). https://devpost.com/software/flash-ai
- 2020. AdMotiv: Do you find ads annoying? What if instead of blocking ads, you could use them at your personal advantage? (won: LauzHack 5.0 Runner Up). https://devpost.com/software/admotiv

### Let it out (about 10 rows)

- 2020. Hellscape Scream Therapy: Ever been so stressed out that you wanted to scream? Here's a fun way to do exactly that! (no prize). https://devpost.com/software/hellscapescreamtherapy
- 2016. HelloWorldScream: Ever get tired of HelloWorld? Well, neither do we! Now you can shout it out for the world to hear! (no prize). https://devpost.com/software/helloworldscream
- 2017. Pre-Vent: An outlet to Vent before you do something you may regret. (no prize). https://devpost.com/software/pre-vent
- 2017. Road Rage Simulator: Ever get mad at idiots on the road, and want to scream at the top of your lungs? Come home to freedom. To Road Rage. (won: Best Laugh). https://devpost.com/software/bigredhacks
- 2020. Holla: An interactive screaming battle! Yell as loud as you can to shoot a beam out of your mouth and defeat your opponent! (won: Best in Show). https://devpost.com/software/holla-gj8n1c
- 2019. TheVoid: An app that users can rant about their lives to. (no prize). https://devpost.com/software/thevoid

### Old games played with the body or the face (about 50 of 66 rows)

- 2015. MuseBird: Remove the need to tap on the screen to play flappy bird and do so with only your eyes (won: First place). https://devpost.com/software/musebird
- 2017. Super Face Arcade: Playing games, with your face (won: MadHacks 3rd Place). https://devpost.com/software/super-face-arcade
- 2020. Jump Yo' Rex: You Jump and Your T-Rex Jumps with You;You Duck and Your T-Rex Ducks with You. (won: Best Hardware Hack presented by Digi-Key). https://devpost.com/software/jump-yo-rex
- 2020. Childhood_Revived: Add motion control to your favorite childhood games (no prize). https://devpost.com/software/childhood_revived
- 2019. Flappy Bird with motion controls: An Android port of Flappy bird that works by flapping your arms (no prize). https://devpost.com/software/flappy-bird-with-motion-controls
- 2017. Pitch Jump: This is a voice-controlling game. You can jump by increasing the pitch, or you will die if fall below the blocks. (no prize). https://devpost.com/software/pitch-jump
- 2017. Super Neuro-Mario: Basically you play Mario, but with your face! Neurosignals firing in your face muscles allow you to control Mario. (no prize). https://devpost.com/software/super-neuro-mario
- 2019. Motion Mario: Using the leap motion to control Mario (no prize). https://devpost.com/software/motion-mario

### Pictures, memory, the past

- 2016. Dreamcatcher: Dreamcatcher is an iOS mobile app that you describe your dream too and we create you a custom video to relive it. (won: 2nd Place). https://devpost.com/software/dreamcatcher
- 2020. 107_Dream Catcher: AI as an artist that translates your dreams (no prize). https://devpost.com/software/table-107
- 2016. Nostalgify: Facebook's "On This Day" feature, but for Spotify. (no prize). https://devpost.com/software/nostalgify
- 2016. Once Upon a Pixel: Post your photos and let famous authors tell your story. (no prize). https://devpost.com/software/once-upon-a-pixel
- 2017. Removio: No more waiting for people to pass by to get your perfect photo (won: Second Place). https://devpost.com/software/removio
- 2018. Candid: Never miss a candid picture (won: Semi-Final Prize). https://devpost.com/software/mirror-h07t1s
- 2018. Happyfier: Have you ever wanted to fix a person's sad face in an otherwise perfect image? This is the product for you! (no prize). https://devpost.com/software/hacktx-gkm6ye
- 2019. Super Resolution On The Edge: Want to relive old videos in HD? Want to watch highlights in 720p but tired of the slow loading times? Just super-resolve using Deep Learning and Tensorflow 2.0! (won: Share your project with the TensorFlow Community!). https://devpost.com/software/super-resolution-on-the-edge
- 2017. Memories: Save memories in real world. Explore, share and have fun. (won: All Submissions). https://devpost.com/software/memories-a76sr2
- 2020. MiraiMessage: You can write a message to your future self, but what if your future self could write back to you? MiraiMessage demonstrates how important introspection and empathy is in (won: Atlassian - Best Hack to Play as a Team; Google Cloud - Best Use of Go). https://devpost.com/software/miraimessage
- 2020. Recall: A collaborative notes app with curated review guides. Study together, study smarter. (won: IBM API Prize). https://devpost.com/software/peernotes
- 2019. A Guide to Synaesthesia: An experience of synesthesia, by connecting music and visual art through the lens of emotions. (won: Financial Empowerment). https://devpost.com/software/a-guide-to-synaesthesia

### Small and odd

- 2020. Weather Vibes: An ambient "music" generator based on the real time weather of any given location. (won: Most Creative). https://devpost.com/software/weather-vibes
- 2016. Serein: A terrarium that shows the weather (won: Best First-Time Hack). https://devpost.com/software/huskyhacks2
- 2020. Sea Change: This simulation evokes a sense of the changing ocean with a scene and background music generated by variables polled from a NOAA api that reports realtime data from stati (won: Google Nest Mini). https://devpost.com/software/sea-change
- 2018. SonifEye: Imagine using sound to get detailed analysis of data and seeing relationships that even sighted people can't see. (won: Career in Coding Challenge Prize). https://devpost.com/software/data-analysis-sonification
- 2018. Tapout!: Ever tap out a song on a table? It's hard to recognize it, right? We've turned it into a Pictionary-style game! (won: Best Game). https://devpost.com/software/tapout
- 2016. Fingerprint Palmistry: Ever wanted to know your fortune by simply swiping your finger? No? Well now you can! (won: Best Use of Fingerprint Hardware - Sponsored by Synaptics). https://devpost.com/software/fingerprint-palmistry
- 2016. Mirror Mirror: DragonHacks 2016 project (won: Dragon Hacks: Second Place). https://devpost.com/software/mirrormirror
- 2018. Unintuitive volume ui: This is the worst volume slider ever!! (won: Most Un-Intuitive UX). https://devpost.com/software/unintuitive-volume-ui
- 2018. Image 2 Haiku: Advance the human condition with technology, image to haiku! (won: Accuweather Challenge). https://devpost.com/software/image-2-haiku
- 2017. Holding A Banana: Do you ever forget whether you're holding a banana or not? Well, Alexa checks so you don't have to! Banana man can!!! (won: Most Ridiculous Hack; Best Domain Name from Domain.com). https://devpost.com/software/holding-a-banana
- 2016. batsimulator: Have you ever wanted to experience the life of a bat? It's a video game without the video~ (no prize). https://devpost.com/software/batsimulator
- 2019. Little Plant Thoughts: Have you ever wanted to hear plants thank you for watering them? This mindful game makes sure you take care of your plant. As you water it regularly, it will weave a stor (no prize). https://devpost.com/software/little-plant-thoughts
- 2015. Plant Analytics: Give your plants a voice (no prize). https://devpost.com/software/plant
- 2015. Falcon Punch: Ever wondered how fast you punch compared to nature's fiercest predators? Now you can find out. (no prize). https://devpost.com/software/cobra-punch
- 2020. "Newtonator™" Distance Measurerer 2.0: Measure distance by dropping your phone - convenient! (won: Most Appropriate Way to Treat Apple Products; Best Hack for Social Bad). https://devpost.com/software/newtonator-distance-measurerer-2-0-e1trsb
- 2015. sizeOf: Precision real world measurements using just a mobile phone camera (won: Best Design). https://devpost.com/software/sizeof
- 2018. Height Insight: How tall are you compared to random objects? (no prize). https://devpost.com/software/height-insight
- 2020. Unravel: A Google Chrome extension that informs user of the environmental impacts of the clothes they are shopping for. (won: Best Technical Implementation). https://devpost.com/software/unravel-nu2k3x
- 2019. tilted: No sonata should be interrupted by a pageflip. What if reading sheet music (or any pdf) were as easy as the tilt of a head? (no prize). https://devpost.com/software/tilted-fjo2yr
- 2019. Knock Lock: A secret knock to get in your car like your childhood treehouse. (won: Hacker's Choice Award; Top 5 Hack). https://devpost.com/software/knock-lock
- 2019. Cup Phone: Remember string phones from your childhood? Now imagine them with cellular functionality! (won: Organizer's Choice). https://devpost.com/software/cup-phone
- 2019. Daydream: Daydream is an app that listens to your boring conversations for you, while ensuring you don't miss anything important. Zone out and Daydream in peace. (no prize). https://devpost.com/software/daydream-8hidkc
- 2020. Where's Wheezer: Where's Waldo but in Google Street View, feat. Carl Wheezer (won: Best Entertainment Hack). https://devpost.com/software/where-s-wheezer
- 2018. SeaEze: Using inbuilt gyros in your smartphone, SeaEze is an app that aims to help people combat the feeling of sea sickness (no prize). https://devpost.com/software/seaeze
- 2017. VRoadtrip: A utility to view street-view images from a starting location to a destination as a video using the Google Maps API. (won: Best Web Development App). https://devpost.com/software/agokhale1-github-io
- 2020. chromesthesia: Have you ever wondered what sounds look like? Chromesthesia takes your favorite songs and tells you what color it is! (no prize). https://devpost.com/software/chromesthesia
- 2017. Pretendtious: Hide your embarrassing computer usage from your friends (won: Best Domain Name from Domain.com; Founders Prize - Make Dr. Durham lau). https://devpost.com/software/pretendtious
- 2018. Drink+Dryve: What if your car could prevent drunk-driving accidents? Our goal is to make sure you get home safe after a night out. (won: Hack for a Night Out; Cadillac: Time = Luxury; Finalist). https://devpost.com/software/hackmit2018-1apx5i
- 2017. Karo: take any raw (untranslated) Japanese manga page and automatically translate it into English (won: PennApps Route | Best Google Cloud Machine Learning API Hack; Best Use). https://devpost.com/software/karo

### Repeats counted by wording over all 121,211 rows, no candidate among them

- Real life as a game 398; recipes from what is in the fridge 264; what to wear 238; mood picks the music 272; where to eat, decide for me 191; find a toilet 179; alarm that gets you up 175; light that follows music or film 106; posture 97; road trips and long drives 80; a digital pet tied to real habits 73; forgotten names 62. Each has many living products or was judged before. (verified for the counts; inference for the rest)

## Second look: 24 rows or themes

Where a line says "exists", that is the researcher's general knowledge (inference) unless another tag is given.

1. Carseat Singer (the original voice goes silent while you sing): kept, candidate A.
2. Running Stickman (the little runner outside the car window): kept, candidate B.
3. Air guitar, 51 of 63 matched rows, 2014 to 2020: the most repeated piece of pure play in the source. Dropped, see below.
4. Soundtrack for real life, 15 rows: RjDj did it from 2008 and the project has judged it. Dropped.
5. BodPlay (music plays only while you dance): a party toy. Dropped.
6. EarBuddies (pause when somebody says your name): earphones and phones do it. Dropped.
7. Walk on the shady side: apps exist. Dropped.
8. Ctrl+F for the room or the page: many apps and the built-in assistants. Dropped.
9. Picture into music, about 45 rows: many apps, a one-minute delight. Dropped.
10. Wake me at my stop: exists. Dropped.
11. Fake call to escape, about 22 rows: many apps. Dropped.
12. Find a toilet, 179 rows by the word sieve: many apps. Dropped.
13. Forgotten names, about 62 rows: exists, and face recognition of strangers is a privacy problem. Dropped.
14. Worth It (prices in things you know): exists as browser add-ons. Dropped.
15. Letters to the future self and time capsules: exists. Dropped.
16. Fairweather Friend (weather only when the news is good): a joke for one day. Dropped.
17. Surprise day trip by train: a sponsor's challenge, needs a railway's data. Dropped.
18. Scream therapy: exists. Dropped.
19. Spoiler blockers: already judged by the project. Dropped.
20. Let Me Finish This Alarm: tiny. Dropped.
21. Sunrise for a windowless room: products exist. Dropped.
22. Lullabies and bedtime stories by voice: many products. Dropped.
23. Fridge to recipe: the source's best known cliche, many apps. Dropped.
24. Lyrics on a real-world screen while driving: unsafe, exists. Dropped.

## Candidate A: the singer who makes room (tried but failed)

**What it is.** You play a song and sing along. The original singer goes silent while you sing and comes back the moment you stop or forget the words.

**Origin (verified, through the dataset copy).** Carseat Singer, Capitol Royale hackathon, November 2019; it won the Bose challenge and a second place. "Everyone sings in their car... This app uses production masters to mute the artists vocals while you are singing". The makers' own obstacle was "finding appropriate pop music tracks"; they had masters for some Katy Perry songs only.

**It was a standard button once (verified in manuals).**
- Pioneer DV-K102 and DVL-V888, "Vocal Partner": "the vocal of the singer on the disc is silenced while you sing with the microphone; when you stop singing, the singer's voice becomes audible again. This function is useful for learning new songs, and for practicing a duet when you are by yourself."
- Sony DVP-K360 "Vocal Support", JVC XV-D705GD "Vocal Replace", VocoPro CD-6000RV "Vocal Partner". The Singing Machine's glossary describes the same under "Multiplex".
- VocoPro: "designed to work only with 'multiplex' karaoke discs". Release years of the players were not established.

**What held it back.** The function needed special discs with the voice on its own track (verified). Pioneer ended LaserDisc players on 14 January 2009; the last models included karaoke players, and parts had become hard to get (verified). That the button died with the discs, and not because people disliked it, is inference. No maker says so.

**What is different.** Any recording can now be split live into voice and band. kaout does this on a Mac with whatever is playing (verified from its store page). That removes exactly the limit in the manuals and in the hackathon entry.

**What exists today.**
- Gaudio Sing "SmartFill" (Gaudio Lab, Korea), sold to businesses: "When you are not singing and the microphone picks up no voice, SmartFill fills the gap with the original vocals or instruments" (verified). So the behaviour itself is not new, and it is on sale as a component. The researcher found no consumer app that uses it. Karaoke rooms in Korea may.
- Singsong (iPhone, August 2025, 6 US ratings, 3.0): "the vocals duck under yours" in a guided mode; the page does not say whether the microphone drives it (verified as text).
- kaout (Mac, 1 October 2026, 0 ratings): a fixed knob. dudu-karaoke (GitHub, 24 December 2026, 0 stars): live voice removal for car head units; its summary does not mention this behaviour. Only the summary could be read.
- Apple Music Sing (since December 2022; Selfie Sing December 2026): a manual slider.
- 680 store descriptions scanned and searches in English, Japanese, German, Chinese and Korean: no consumer app states it. Part of the store search was refused, German most of all, so this is not proof.
- Not checked: home karaoke by TJ Media, karaoke on Samsung televisions.

**Wanting.** 68% of US drivers sing out loud while driving (Pew, 2006, verified). 56% sing in the car, the top activity in a 2014 survey (reported, NBC). The Spotify idea for karaoke (December 2024) has 980 votes and is still only an idea (verified). None of this shows that people want the voice to come back by itself. Nobody was found asking for that, and no figures of use for the old button were found.

**Reach.** Computer sound, a browser tab and a person's own files can be reached. Streams from Apple Music and Spotify on an iPhone cannot (inference from the platforms' rules). So the car, the natural place, is the hardest.

**Against.** A slider is nearly good enough. Apple could add this in one update. Many people like to sing with the singer, not instead. Without earphones the microphone hears the song too. Scores: new 4, use 5, build 6.

## Candidate B: the runner outside the real window (tried but failed)

**What it is.** Hold the phone to a car or train window. The little figure you imagined as a child runs along the real roofs, wires and hedges, and jumps what is really there.

**Origin (verified, through the dataset copy).** Running Stickman, Facebook Hackathon: AR, 2020, no prize. An Instagram effect: a stickman over the camera picture, jumping when you tap. It did not see the obstacles. The maker thought of it on a daily commute and cites Reddit threads such as "almost every kid has imagined a figure running beside them".

**What happened.** Meta closed all outside effects on 14 January 2025 "to prioritize the products we believe will best serve the future needs" (verified). How many people used this one is unknown.

**Others.**
- That one daydream in the car (App Store, 2014, 0 US ratings).
- Runalong! (Synthify): "avoid the obstacles and collect coins"; gone from the store according to search results (reported). Cause unknown.
- Backseat: Window Runner (4 December 2026, 0 ratings): the landscape is drawn, it is not the real view.
- 車窓忍者 (29 November 2026, 0 ratings): a ninja moved by hand over window video.
- Several small itch.io games (search results only) and five GitHub projects with 0 stars.
- Earlier in this project, round-two/research/invent/joy-play.md, idea 5, dropped it as "made twice in the last month". From their store pages, neither of those two reacts to the real scenery. No copy found does.

**What is different (inference).** A phone can now find skylines, poles and roofs in live video. The researcher did not test this at the speed of a car.

**Wanting.** The childhood daydream is widely reported: Reddit threads cited by the maker, and comments on a Japanese boy's paper ninja on a train window in January 2020 (SoraNews24, verified). That shows memory, not demand.

**Against.** Every version has 0 ratings, one of them after 12 years. It is a delight for one ride, tiring to hold up, and may cause motion sickness. The closing of the effects platform explains why one version vanished; it does not explain why the others were ignored. By the strict rule on small unused copies this may not pass. Scores: new 4, use 3, build 5.

## Dropped after a check: air guitar with the song's own guitar

51 of 63 matched rows. AirJamz (Zivix, Minneapolis) raised over $23,000 of a $30,000 goal in its first week in 2016 (reported); its app has 12 US ratings and was last updated in January 2017 (verified). Why it ended is not known, so it cannot stand as "tried but failed". Aero Guitar is on sale with its own app (10 ratings, verified). A version that plays the real song's guitar only while you strum was not found in a light search.

## What refused, and limits

- devpost.com: 403 with a browser check. Read through open dataset copies instead, so no likes and no comments were available.
- web.archive.org, patents.google.com, patents.justia.com, manualslib.com, itch.io, apkpure.com, the contents of GitHub repositories, and part of the Apple store searches. None was worked round.
- About 27 web searches.
- About 4,500 rows were read by eye out of 121,211. The rest passed only through word sieves, so a good idea with an unusual wording can have been missed.
