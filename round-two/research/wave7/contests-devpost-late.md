# Weekend programming contests, 2021 to 2026 (Devpost and others): what they hold

The researcher's notes, 27 December 2026. Every factual claim is tagged: verified (the source was opened and says so), reported (a secondary source says so), inference (the researcher's own reasoning).

## The source, and what opened

- Devpost's own project search and project galleries refuse this machine (answer 403, a page that asks for proof of a human). They were tried twice and left alone. (verified)
- Its public list of contests, https://devpost.com/api/hackathons, opens. (verified)
- Best open copy: "AlphaHack Devpost Dataset", https://huggingface.co/datasets/xenosaac/alphahack-devpost, collected in March 2026, with 11,972 contests. Its page claims 265,088 project rows and 101,682 different projects. (verified that the page says so)
- Three of its ten parts are larger than 100 MB and were not downloaded, by the house rule. The other seven hold 99,014 rows, all with different project numbers. The missing three parts are the larger share of the rows. (verified)
- The copy has a field for likes, but it is zero in every row that was read. So "much liked" cannot be counted here: the only signs in this source are prizes and how many teams built the same thing. (verified)

- A second open copy, https://huggingface.co/datasets/alvanlii/devpost-hackathon-projects, is one file of 372 MB and was not downloaded. Its public row-by-row interface was used instead for about 30 contests run by companies: 1,659 rows. One contest answered 503 and about 13 small ones were not reached before the time ran out. (verified)
- The page of the big 2024 model-maker's app contest (with its public vote) now leads to a sign-up page, so its entries could not be read. (verified)
- Other archives (ETHGlobal, lablab, Devfolio) answered but were not read for lack of time. The archive "beyond Devpost" is therefore thin here.

## How the rows were sieved

- Read by machine: 99,014 project rows. Of these, 60,943 are from 2021 to 2026, and 17,601 of those have a prize. (verified, own count)
- Titles and one-line descriptions were filtered by words, to take away work, study, medicine, money, public causes, tools for programmers and groups. That left 8,123 prize rows, then 3,734. (verified, own count)
- Read by eye: all but a few hundred of the 3,734 prize rows, about 930 rows from the groups below (prize or not), and 1,008 rows from company contests. In all about 5,000 rows. For most of them only the title and one line were read. The full text was read for about a dozen. (verified)
- Rows written down below: 204.

## How often teams built the same thing, 2021 to 2026

Counted by words in the title and one line, over 60,943 rows. These numbers are too high: in a check by eye roughly a third to a half of the hits in many groups were something else (a "radio" for drones, a "fridge" that is a game). Read them as an order, not as a measure. (verified as word counts; the share of false hits is the researcher's estimate)

| What | Rows | With a prize |
|---|---|---|
| what to wear | 197 | 60 |
| birds, plants, trees around you | 128 | 36 |
| stop endless scrolling | 127 (53 of them in 2025) | 32 |
| songs from your mood or face | 110 | 39 |
| queues and waiting | 107 | 22 |
| choose for me | 103 | 24 |
| jokes and pranks | 99 | 24 |
| alarms you must earn | 95 | 29 |
| posture | 89 | 43 |
| recipes from what is in the fridge | 84 | 35 |
| pets on the desk or screen | 84 | 29 |
| haggle, cancel, complain for me | 77 | 26 |
| stars and the space station | 67 | 19 |
| what is really in this product | 65 | 24 |
| which film tonight | 63 | 14 |
| handwriting (mostly false hits) | 61 | 20 |
| audio guide to where you stand | 60 | 17 |
| roast me | 47 (none in 2021, 24 in 2025) | 8 |
| podcast made for you | 46 | 16 |
| find a toilet | 46 | 12 |
| soothing sound | 45 | 14 |
| singing and karaoke | 42 | 15 |
| lost things | 39 | 8 |
| family memories | 36 | 12 |
| dubbing | 35 | 10 |
| terms and privacy pages in plain words | 33 | 11 |
| dreams | 30 | 10 |
| music for a walk or place | 30 | 9 |
| radio made for you | 30 | 9 |
| laundry | 28 | 7 |
| talk to past or future self | 28 | 6 |
| own year in review | 26 | 9 |
| picture into music | 22 | 8 |
| bedtime stories | 21 | 8 |
| tone of a message | 20 | 5 |
| time capsule | 19 | 8 |
| impulse buying | 17 | 8 |
| music into picture | 16 | 6 |
| live captions | 15 | 4 |
| what the pet says | 13 | 3 |
| slow eating | 12 | 3 |
| instruments played in the air | 12 | 3 |
| things that talk | 11 | 7 |
| scenic or shady way | 11 | 3 |
| spoiler blocker | 9 | 4 |
| good news only | 9 | 2 |

What this shows and does not show: students keep building what they themselves lack in a weekend, and juries give prizes to demonstrations. It does not show that anyone used the thing afterwards. All the ideas in the upper half of the table have shops full of apps today. (inference)

## The rows

Form: year, name, the maker's own line | sign (prize, and how many rows of the same group) | address. The sign is weak everywhere: likes are zero in the copy, so no row carries a count of people. All rows were read in the data copy, not on Devpost itself.

- 2021, **Recipeas**: Get numerous different recipes by inputting the ingredients you have in your fridge! | prize: Winner; 84 hits for "recipes from what is in the fridge", 35 with a prize | https://devpost.com/software/recipeas
- 2021, **Dr. Stero**: Journal about your feelings and receive music playlists according to your answers! | prize: Winner; 110 hits for "songs from your mood or face", 39 with a prize | https://devpost.com/software/dr-stero
- 2021, **MoodyMelody**: Have you ever wondered what your favourite tracks say about you ? Or, rather, how they make you feel? -Now you can get a pretty ... | prize: Winner; 110 hits for "songs from your mood or face", 39 with a prize | https://devpost.com/software/moodymelody
- 2021, **Posture Buddy**: Harnessing the power of machine learning to empower members of our community to speak up about the issues they face every day. | prize: Winner; 89 hits for "posture nag", 43 with a prize | https://devpost.com/software/posture-buddy-fmvk7e
- 2021, **FitCheck**: Never buy a pair of clothes online that you don't like again. FitCheck is an AR app that lets you try on clothes virtually! | prize: Winner; 197 hits for "what to wear / wardrobe", 60 with a prize | https://devpost.com/software/fitcheck
- 2021, **Shorty - Summarise Anything**: A tool to shorten the obscure terms and conditions of services, or anything else for that matter, that would aid customers in ... | prize: Winner; 33 hits for "plain words for terms and privacy policies", 11 with a prize | https://devpost.com/software/shorty-shorten-anything
- 2021, **Toilette**: Welcome to Toilette, an app similar to Yelp, but for finding bathrooms! We were inspired by the well-known application, Yelp. | prize: Winner; 46 hits for "find a toilet", 12 with a prize | https://devpost.com/software/toilette-search
- 2021, **Virtual PowerPoint Karaoke**: Pick a random PowerPoint thats already been uploaded or upload your own and try your best to make up a presentation on the spot! | no prize; 42 hits for "karaoke / singing", 15 with a prize | https://devpost.com/software/virtual-powerpoint-karaoke
- 2021, **Discord Karaoke Bot**: Sing along with your friends on discord. | prize: Winner; 42 hits for "karaoke / singing", 15 with a prize | https://devpost.com/software/discord-karaoke-bot
- 2021, **Auto MadLibs Generator**: With Natural Language Processing, you can play MadLibs by yourself, spoiler free. | no prize; 9 hits for "spoiler blocker", 4 with a prize | https://devpost.com/software/blind-madlib-generator
- 2021, **Colour-me**: Colour photos in just one single step. Bring life to those boring black and white photos! | prize: Winner; 8 hits for "old photos revived", 3 with a prize | https://devpost.com/software/colour-me
- 2021, **Hackathon 2021**: Match with an Older Version of Yourself | no prize; 28 hits for "talk to your past or future self", 6 with a prize | https://devpost.com/software/hackathon-2021
- 2021, **Wake Me Up**: The perfect alarm clock app for lazy people who just can't get out of bed! | prize: Winner; 95 hits for "alarm you must earn", 29 with a prize | https://devpost.com/software/wake-me-up-2ivhcd
- 2021, **Prague Pleasant Walk**: No more walking uphill in Prague! The project helps build a route from point A to point B that only consists of going downhill ... | no prize; 11 hits for "scenic or shady or quiet route", 3 with a prize | https://devpost.com/software/prague-pleasant-walk
- 2021, **hungr.ai**: “What should we eat for dinner tonight?” Can’t decide? hungr.ai is a web-based application that uses ai to identify what you may ... | prize: Winner; 103 hits for "choose for me (food, film)", 24 with a prize | https://devpost.com/software/hungr-ai-emsay1
- 2021, **Hackflix**: Hackflix is an app that helps you decide what to watch on Netflix. Provide Hackflix with your preferences and it filters the ... | prize: Winner; 103 hits for "choose for me (food, film)", 24 with a prize | https://devpost.com/software/hackflix
- 2021, **tama-got-u**: A virtual pet that cares | prize: Winner; 84 hits for "desk pet or companion on the screen", 29 with a prize | https://devpost.com/software/tama-got-u
- 2021, **Trick-or-Tree**: Our user-friendly scavenger hunt webapp takes the user through a treasure map of trees. Learn how to identify trees and all about ... | prize: Winner; 128 hits for "birds, plants, trees around you", 36 with a prize | https://devpost.com/software/trick-or-tree
- 2021, **ChUer**: At least 90% of time spent eating is spent chewing. With ChUer, we're gonna give you that time back. | prize: Winner; 12 hits for "chewing, eating pace", 3 with a prize | https://devpost.com/software/chuer
- 2021, **IngredientAlert!!**: Ingredient Lists. Necessary and everywhere. But we all know the struggle of staring at tiny font in the middle of a grocery ... | prize: Winner; 65 hits for "product honesty: recipe or size changed", 24 with a prize | https://devpost.com/software/ingredient-alert
- 2021, **Live Caption Everything**: This is a chrome extension which captions any audio coming from your browser and puts the text on the screen in a configurable ... | no prize; 15 hits for "captions for sounds / live captions", 4 with a prize | https://devpost.com/software/live-caption-everything
- 2021, **Mood Captioning**: Mood Captioning is an application used to illustrate different emotions through subtitles | prize: Winner; 35 hits for "dubbing / speaking translation", 10 with a prize | https://devpost.com/software/mood-captioning
- 2021, **Happy News**: AI-powered news that filters out the unhappy stuff. | prize: Winner; 9 hits for "news made kind", 2 with a prize | https://devpost.com/software/happy-news
- 2021, **GymGuru**: Queue too long? Use GymGuru to plan ahead and build your own prediction model! | prize: Winner; 107 hits for "wait time and queue", 22 with a prize | https://devpost.com/software/gymguru
- 2021, **ArtGlobe**: Where will ArtGlobe take you today? Give it a shake to reveal your fate. | prize: Winner; not counted in any group | https://devpost.com/software/artglobe
- 2021, **The Red Camouflaged Cloth**: The project is based on the disappearance of the color red when made read from the webcam. | prize: Winner; not counted in any group | https://devpost.com/software/the-red-camouflaged-cloth
- 2021, **NatureTV**: Nature livestreams to calm you | prize: Winner; not counted in any group | https://devpost.com/software/naturetv
- 2021, **Medusa**: Blur user-specific phobias and triggers! | prize: Winner; not counted in any group | https://devpost.com/software/medusa-rl0sdg
- 2021, **Image2Audio**: Because a picture is worth 1,000 songs | prize: Winner; not counted in any group | https://devpost.com/software/image2audio
- 2021, **Book Toons**: Looking for good music to listen to while you read your favorite book? With Book Toons, you can search for any book you are ... | prize: Winner; not counted in any group | https://devpost.com/software/book-toons
- 2021, **Chroma World**: Paint your beautiful travels! | prize: Winner; not counted in any group | https://devpost.com/software/travel-in-colours
- 2021, **Bizarro Google**: Tripling the time it takes to perform a search and more | prize: Winner; not counted in any group | https://devpost.com/software/bizarro-google
- 2022, **GreedyAnts**: We bring to you the GreedyAnts. An easy platform where you type in the ingredients you have and we provide the best delicious ... | no prize; 84 hits for "recipes from what is in the fridge", 35 with a prize | https://devpost.com/software/greedyants
- 2022, **Food Cycling**: An app that allows people to use the leftover portion of the food/ingredient to create their own recipe, beauty product, or ... | prize: Winner; 84 hits for "recipes from what is in the fridge", 35 with a prize | https://devpost.com/software/food-cycling
- 2022, **MusicVerse**: Let's Play the music as per emotion! | prize: Winner; 110 hits for "songs from your mood or face", 39 with a prize | https://devpost.com/software/later-uak123
- 2022, **Sit Up!**: With the fastening age of technology, where gamers, students, working professionals are constantly sitting on their digital ... | prize: Winner; 89 hits for "posture nag", 43 with a prize | https://devpost.com/software/sit-up
- 2022, **❤ Ducktor - Your Adorable Web Companion**: Ducktor blocks out bad image content and replaces it with... well... ducks. And more! From screen time reminders to duck ... | prize: Winner; 127 hits for "stop doomscrolling", 32 with a prize | https://devpost.com/software/ducktor-the-adorable-web-image-doctor
- 2022, **oxloo**: Democratising Oxford's toilets using Web3. | prize: Winner; 46 hits for "find a toilet", 12 with a prize | https://devpost.com/software/oxloo
- 2022, **StoryTelly**: Children story generator. Text and Animation | prize: Winner; 21 hits for "bedtime stories", 8 with a prize | https://devpost.com/software/storytelly
- 2022, **HokusAI**: Named after the famous painter Katsushika Hokusai (葛飾北斎) – think of the Great Wave painting – HokusAI is built to turn your ... | prize: Winner; 30 hits for "dreams", 10 with a prize | https://devpost.com/software/hokusai
- 2022, **Air Guitar**: Play the Guitar without having any physical instruments by just using hand gestures. | no prize; 12 hits for "air instruments / conducting", 3 with a prize | https://devpost.com/software/air-guitar-bxi0ut
- 2022, **Air Drum Sticks**: It is a combination of magic and 90's rock music. Just wave around your wand like a magician and let the music rock your ... | prize: Winner; 12 hits for "air instruments / conducting", 3 with a prize | https://devpost.com/software/air-drum-sticks
- 2022, **Hummingbird**: Tomorrow's anthem starts with a hum | no prize; 5 hits for "humming into music", 0 with a prize | https://devpost.com/software/hummingbird-jhrw6a
- 2022, **Twitter Extension**: Help prevent spoilers on Twitter | prize: Winner; 9 hits for "spoiler blocker", 4 with a prize | https://devpost.com/software/twitter-extension
- 2022, **SoundtrackOfLife**: Where is my BANGING SOUNDTRACK TO SPICE UP MY LIFE | no prize; 7 hits for "soundtrack to a book or page", 1 with a prize | https://devpost.com/software/soundtrackoflife
- 2022, **RemembVR**: RemembVR provides the opportunity to walk down memory lane -- reminiscing at old photos, listening to nostalgic music, and ... | prize: Winner; 8 hits for "old photos revived", 3 with a prize | https://devpost.com/software/remembvr
- 2022, **Time Capsule Tool**: Documenting your life stories one entry at a time. | no prize; 19 hits for "letter to the future / time capsule", 8 with a prize | https://devpost.com/software/time-capsule-tool
- 2022, **Chew Finder**: An application that allows you to discover and choose restaurants to eat based on your cravings using a dating app style feature. | no prize; 12 hits for "chewing, eating pace", 3 with a prize | https://devpost.com/software/chew-finder
- 2022, **Defused News**: In a world filled with negative news, positive news can be scarce. We have devised a platform that separates positive and ... | no prize; 9 hits for "news made kind", 2 with a prize | https://devpost.com/software/defused-news
- 2022, **Gmail Wrapped**: You've heard of Spotify Wrapped, well now there's Gmail Wrapped! See your most common email senders! | prize: Winner; 26 hits for "own year in review", 9 with a prize | https://devpost.com/software/gmail-wrapped
- 2022, **KR Washer Bot**: Kent Ridge's Washer Bot allows the residents of Kent Ridge Hall to view the laundry machines availability through a Telegram Bot | prize: Winner; 28 hits for "laundry", 7 with a prize | https://devpost.com/software/kr-washer-bot
- 2022, **The Giving Tree**: [a language model] project to suggest Christmas gift ideas or event plans | prize: Winner; 7 hits for "gift ideas", 2 with a prize | https://devpost.com/software/the-giving-tree-lceifq
- 2022, **dj-cta**: Are you waiting for your L train, and don't know what to listen to? DJ CTA will send you a Spotify track that's exactly as long ... | prize: Winner; 107 hits for "wait time and queue", 22 with a prize | https://devpost.com/software/dj-cta
- 2022, **Quibble: A Real Marketplace**: Have you ever wanted to negotiate for an online item, but there was no option to do so? Was a product's price too high for you? ... | prize: Winner; 77 hits for "haggle, cancel, complain for me", 26 with a prize | https://devpost.com/software/quibble-g4tmov
- 2022, **What's that movie**: The program takes an audio clip, which if it is a quote from a movie, the program returns the top 5 movies that have that quote ... | prize: Winner; not counted in any group | https://devpost.com/software/what-s-that-movie
- 2022, **The Broke Canvas**: Want to draw but can't afford the Canvas stuff? We've got you! | prize: Winner; not counted in any group | https://devpost.com/software/the-broke-canvas
- 2022, **Magic Mirror**: Modify webcam output to provide information and change user appearance. | prize: Winner; not counted in any group | https://devpost.com/software/cam-video-hud
- 2022, **Good-D-uck-Ba-D-uck**: A website to help tackle fly-tipping by reporting it nearby, so others can clean it up and score points | prize: Winner; not counted in any group | https://devpost.com/software/good-d-uck-ba-d-uck
- 2022, **Decision Royale**: A tournament-like decision-making web app that makes life easier. | prize: Winner; not counted in any group | https://devpost.com/software/decision-royale
- 2022, **Music Board**: A musical instrument made from a whiteboard and a webcam! | prize: Winner; not counted in any group | https://devpost.com/software/music-board-ym59oz
- 2022, **A moment in time**: What this piece is doing is trying to capture the place, time, and hopefully feeling that was in the air at the time when they ... | prize: Winner; not counted in any group | https://devpost.com/software/a-moment-in-time
- 2022, **Watch-a Say**: Do you ever wish there were captions for day-to-day conversations? We have created Watch-a Say: an ios app which allows you to ... | prize: Winner; not counted in any group | https://devpost.com/software/watch-a-say-8t239q
- 2023, **MyClosetIQ**: A fully conversational stylist at your fingertips, accompanied by a 3D fitting room, allowing you to try on clothes virtually. ... | prize: Winner; 197 hits for "what to wear / wardrobe", 60 with a prize | https://devpost.com/software/klozet
- 2023, **TOS-ter**: Using Large Language Models to summarize Terms of Service (TOS) agreements. | prize: Winner; 33 hits for "plain words for terms and privacy policies", 11 with a prize | https://devpost.com/software/tos-ter
- 2023, **Free2Pee**: Free2Pee is a free UVA community resource that promotes inclusivity and convenience. The application shows you where the nearest ... | prize: Winner; 46 hits for "find a toilet", 12 with a prize | https://devpost.com/software/free2pee
- 2023, **Faible**: Faible is an interactive AI children story generator for children 3-5 years old. Parents decide how the story begins and children ... | no prize; 21 hits for "bedtime stories", 8 with a prize | https://devpost.com/software/tbd-fw3pv6
- 2023, **Dreamscape**: The ultimate dream sharing platform - unlock your subconscious and visualize your dreams with cutting-edge AI. Embark on a ... | prize: Winner; 30 hits for "dreams", 10 with a prize | https://devpost.com/software/dreamscape-1qvx6o
- 2023, **Digimin - The Digital Theremin**: Theremins are variable, expensive, and overall not beginner friendly. Our device is an affordable alternative to an electric ... | no prize; 12 hits for "air instruments / conducting", 3 with a prize | https://devpost.com/software/digital-theremin
- 2023, **SongPotato**: Create songs with friends by picking an instrument and humming a tune. Then pass it along. When someone publishes, everyone is ... | no prize; 5 hits for "humming into music", 0 with a prize | https://devpost.com/software/tunetag
- 2023, **Read Along With Rascals**: Read Along With Rascals (RAWR) is a Progressive Web Application utilizing voice recognition to make books come to life. Key words ... | no prize; 7 hits for "soundtrack to a book or page", 1 with a prize | https://devpost.com/software/read-along-with-rascals
- 2023, **GoPortal**: Experience the city like never before! GoPortal lets you explore landmarks and shops through portals, leave digital assets, play ... | prize: Winner; 60 hits for "audio guide to where you stand", 17 with a prize | https://devpost.com/software/goportal
- 2023, **Silver Hollow Command Line Game**: In this command line game, users must explore the small town, collect items, and talk to the townspeople to figure out how to ... | prize: Winner; 11 hits for "object that talks", 7 with a prize | https://devpost.com/software/silver-hollow
- 2023, **Living Objects**: Ever wish your house hold items could come to life? Me neither. But too bad they decided to anyways. | prize: Winner; 11 hits for "object that talks", 7 with a prize | https://devpost.com/software/living-objects
- 2023, **Time Capsule**: Time Capsule lets you create custom time capsules with messages from past you! Check out this demo from 2 years, one that unlocks ... | prize: Winner; 28 hits for "talk to your past or future self", 6 with a prize | https://devpost.com/software/time-capsule-mhn5ic
- 2023, **Flop the Dog**: Flop is a dog you can chat to him and he will bark | no prize; 13 hits for "what the pet says / pet", 3 with a prize | https://devpost.com/software/flop-the-dog
- 2023, **Roast Generator**: Roast your friends and blame AI. | no prize; 47 hits for "roast me / be rude to me", 8 with a prize | https://devpost.com/software/roast-generator
- 2023, **ISS Tracker**: Ever wanted to catch a glimpse of the International Space Station as it passes by overhead? Catch a glimpse of ISS with automated ... | prize: Winner; 67 hits for "stars and sky", 19 with a prize | https://devpost.com/software/iss-tracker-r1g5q9
- 2023, **Watch your Mouth**: Before sending an impulsive tweet or text, imagine if the user could text our automated system powered by Twilio and Cohere, ... | prize: Winner; 20 hits for "text tone / what did they mean", 5 with a prize | https://devpost.com/software/watch-your-mouth
- 2023, **DeepDubbed**: DeepDubbed uses AI deep learning to realistically and accurately dub in hundreds of languages for free, with both full audio and ... | prize: Winner; 35 hits for "dubbing / speaking translation", 10 with a prize | https://devpost.com/software/deepdubbed
- 2023, **SoundScape**: A modern way to visualize your music. | no prize; 45 hits for "soothing sound maker", 14 with a prize | https://devpost.com/software/soundscape-b0n27v
- 2023, **PodMixt**: A customized podcast curated by an agent, focusing exclusively on topics of your interest, without any unnecessary content | prize: Winner; 46 hits for "podcast made for you", 16 with a prize | https://devpost.com/software/podmixt
- 2023, **Totally Normal Couch**: Sometimes people need to be forcibly made to take a break. This couch will chomp down on people when they lie down, holding them ... | prize: Winner; not counted in any group | https://devpost.com/software/totally-normal-couch
- 2023, **Pestie or Bestie**: For when you cant tell if a bug is a bestie or a pestie | prize: Winner; not counted in any group | https://devpost.com/software/pestie-or-bestie
- 2023, **Lazzzy**: Have you ever been bored in a call but were scared of turning off your camera and leaving since you won't know when you're called ... | prize: Winner; not counted in any group | https://devpost.com/software/lazzzy
- 2023, **McBroken**: Tired of going to McDonalds for a McFlurry just for the machine to be broken. No more! With McBroken you will see which McDonalds ... | prize: Winner; not counted in any group | https://devpost.com/software/mcbroken-f1p3hn
- 2023, **Think Twice**: Plan to purchase something online? Think Twice! | prize: Winner; not counted in any group | https://devpost.com/software/think-twice-ebmjlx
- 2023, **TrashGPT**: Use AI to spot which brands are the most littered and hold them accountable thanks to new Extended Producer Responsibility ... | prize: Winner; not counted in any group | https://devpost.com/software/trashgpt
- 2024, **ReGen**: Snap a photo of your fridge, and our AI suggests personalized recipes based on what you have. No more waste or last-minute ... | prize: Winner; 84 hits for "recipes from what is in the fridge", 35 with a prize | https://devpost.com/software/regen-0bokmj
- 2024, **MoodTune**: MoodTune – Where Music Meets Mood, and Every Beat Tells a Story. | prize: Winner; 110 hits for "songs from your mood or face", 39 with a prize | https://devpost.com/software/modetune
- 2024, **ChromaCloset**: Color- and temperature-coordinated styles with the clothes you already own! | prize: Winner; 197 hits for "what to wear / wardrobe", 60 with a prize | https://devpost.com/software/outfit-generator-iwcbka
- 2024, **Digipet**: Digipet, a virtual AI companion that helps you regulate your screen time. | prize: Winner; 127 hits for "stop doomscrolling", 32 with a prize | https://devpost.com/software/digipet
- 2024, **coders101**: The Terms and Conditions Summarizer Chrome Extension is an innovative tool designed to help users quickly understand the key ... | prize: Winner; 33 hits for "plain words for terms and privacy policies", 11 with a prize | https://devpost.com/software/coders101
- 2024, **Air Piano X**: A portable piano that allows you to practice playing piano everytime and everywhere. | no prize; 12 hits for "air instruments / conducting", 3 with a prize | https://devpost.com/software/air-piano-x
- 2024, **Music Transcriber**: Our product allows you to turn your voice/humming into a MIDI and subsequently any of four instruments. | no prize; 5 hits for "humming into music", 0 with a prize | https://devpost.com/software/music-translator
- 2024, **SurroundSound**: The perfect ambience is a snap away with SurroundSound. Simply take a picture, and let the app analyse your surroundings to ... | prize: Winner; 30 hits for "soundtrack for walk, drive, place", 9 with a prize | https://devpost.com/software/surroundsound-ydkz0b
- 2024, **TimeFrame**: Timeframe is an Augmented Reality (AR) Artificial Intelligence (AI) mobile application that reveals the history of places through ... | prize: Winner; 60 hits for "audio guide to where you stand", 17 with a prize | https://devpost.com/software/timeframe
- 2024, **Snapshot**: From black and white photography in the 1900s to colour, watch Elliot's life play out one snap at a time! | no prize; 8 hits for "old photos revived", 3 with a prize | https://devpost.com/software/snapshot-pxkmq1
- 2024, **Daily Dose**: Write a daily time capsule for your future self. | prize: Winner; 28 hits for "talk to your past or future self", 6 with a prize | https://devpost.com/software/daily-dose-7ks69p
- 2024, **Catackwanzard**: Junior challenge + Hackiest Hack submission An alarm clock app that is incredibly obnoxious to make students get out of bed | prize: Winner; 95 hits for "alarm you must earn", 29 with a prize | https://devpost.com/software/catackwanzard
- 2024, **No Leet, No Treat**: No Leet, No Treat is a Chrome extension designed to curb online impulse buying by adding a fun, brain-engaging challenge before ... | prize: Winner; 17 hits for "impulse buying", 8 with a prize | https://devpost.com/software/noleetnotreat
- 2024, **Expense Exposé**: Are you a chronic overspender? Do you suffer from consumerism? We'll take you on a humbling journey through your financial ... | prize: Winner; 17 hits for "impulse buying", 8 with a prize | https://devpost.com/software/expense-expose
- 2024, **Movie Wormz**: An AI-powered application that feeds movie recommendations for movie wormz 🐛 | prize: Winner; 63 hits for "which film / show", 14 with a prize | https://devpost.com/software/movie-wormz
- 2024, **Roast Me**: if your ego is as big as mine, you need something to keep it in check. RoastMe does exactly that | prize: Winner; 47 hits for "roast me / be rude to me", 8 with a prize | https://devpost.com/software/roast-me-jvi4nx
- 2024, **Satseer9000**: Sometimes the ISS is above you, sometimes its not. With our Satseer9000, now you can always be sure! | prize: Winner; 67 hits for "stars and sky", 19 with a prize | https://devpost.com/software/satseer9000
- 2024, **EatMindfull**: For stress eaters who experience over or undereating, EatMindfull is developing a wearable device that encourages mindful eating ... | no prize; 12 hits for "chewing, eating pace", 3 with a prize | https://devpost.com/software/eatmindfull
- 2024, **Text Message Sentiment Analysis**: Have you ever had a hard time interpreting the meaning or connotation of a text message? This app is meant to help you narrow the ... | no prize; 20 hits for "text tone / what did they mean", 5 with a prize | https://devpost.com/software/text-message-sentiment-analysis
- 2024, **Mental Health App**: Mindful is a mental wellness app designed to support users in managing stress and anxiety. Powered by advanced AI, it offers ... | prize: Winner; 45 hits for "soothing sound maker", 14 with a prize | https://devpost.com/software/mental-health-app-32izvu
- 2024, **Tufts Meal Plan Wrapped**: A colorful Spotify Wrapped-style summary of your Tufts meal plan! Find out which dining halls you visit most frequently, how much ... | prize: Winner; 26 hits for "own year in review", 9 with a prize | https://devpost.com/software/meal-plan-wrapped
- 2024, **Violet**: A handwriting-to-text converter that operates like an on-screen keyboard. Able to enhance all note-taking apps you may use :) | prize: Winner; 61 hits for "handwriting", 20 with a prize | https://devpost.com/software/violet-yrafct
- 2024, **Swift Gift**: For indecisive gift recipients, SwiftGift is the simple, intuitive wish list generator that provides relevant gift ideas while ... | no prize; 7 hits for "gift ideas", 2 with a prize | https://devpost.com/software/swift-gift
- 2024, **Windchime**: Use the wind as a composition tool | prize: Winner; not counted in any group | https://devpost.com/software/windchime
- 2024, **Shablam**: It's like Shazam, but for movies | prize: Winner; not counted in any group | https://devpost.com/software/shabam
- 2024, **JustBuyIt**: A Chrome extension for the indecisive shopper. | prize: Winner; not counted in any group | https://devpost.com/software/justbuyit
- 2024, **TimeTravlr**: Geo guesser for time! Guess the exact year of these pictures to help the time travelers get back home. | prize: Winner; not counted in any group | https://devpost.com/software/time-guesser
- 2024, **AnyRace**: Race anywhere in the world! (that you have pictures of) | prize: Winner; not counted in any group | https://devpost.com/software/tabletop-cars
- 2024, **PosterOven**: Generate posters with your favorite album's artwork. | prize: Winner; not counted in any group | https://devpost.com/software/posteroven
- 2024, **Talking Terry**: Discover your pocket genius – a hands-free phone with instant answers anywhere, powered by advanced AI and APIs. Portable, ... | prize: Winner; not counted in any group | https://devpost.com/software/talking-terry
- 2024, **Impromptu**: An accessible and intuitive platform that democratizes music education, enabling anyone, regardless of their educational ... | prize: Winner; not counted in any group | https://devpost.com/software/impromptu-mr0ah8
- 2024, **Finding a bench in Kitchener**: It's so hard! There's no benches. There's no washrooms. Bad UX! | prize: Winner; not counted in any group | https://devpost.com/software/finding-a-bench-in-kitchener
- 2024, **UR Poopin'**: Drop a poo in UR favorite loo! | prize: Winner; not counted in any group | https://devpost.com/software/ur-poopin
- 2025, **Moodify**: Moodify uses AI and Spotify to recommend songs that match how exactly how you feel: just type in a mood or upload an image. | prize: Winner; 110 hits for "songs from your mood or face", 39 with a prize | https://devpost.com/software/mood-board-d4hz2e
- 2025, **Questathon**: Questathon is a game where your body is the controller. Using just a webcam and Computer Vision, movement fuels gameplay — ... | prize: Winner; 127 hits for "stop doomscrolling", 32 with a prize | https://devpost.com/software/questathon
- 2025, **ExULA**: Find the worst offenders in terms of service, EULA's, and privacy policies. | prize: Winner; 33 hits for "plain words for terms and privacy policies", 11 with a prize | https://devpost.com/software/exula
- 2025, **MoodSong**: Overstimulated? Get adaptive audio relief. Our app uses your camera & AI to match sounds to your facial expression, calming your ... | prize: Winner; 22 hits for "picture into music", 8 with a prize | https://devpost.com/software/moodsong
- 2025, **Music Visualizer**: Music to Mood Based Abstract Art visualization | prize: Winner; 16 hits for "music into picture", 6 with a prize | https://devpost.com/software/music-visualizer-moqtck
- 2025, **HarmonAI**: Afraid to sing? HarmonAI is your pocket vocal coach! We turn your dream of perfect singing into reality. Get instant analysis to ... | prize: Winner; 42 hits for "karaoke / singing", 15 with a prize | https://devpost.com/software/harmonai-8hybqu
- 2025, **AuraTracks**: What if every photo you took had its own soundtrack? AuraTracks is a new way to soundtrack memories, discover music, and bring ... | no prize; 7 hits for "soundtrack to a book or page", 1 with a prize | https://devpost.com/software/project-aura-y49k2j
- 2025, **[C18] World Tutor**: Every object with stories, voices and interesting stories. | prize: Winner; 11 hits for "object that talks", 7 with a prize | https://devpost.com/software/world-tutor-r47sgt
- 2025, **Reconnect Generations**: Reconnect Generations preserves family members voice, stories, and legacy through AI-guided interviews, creating an interactive ... | prize: Winner; 36 hits for "family stories / memories kept", 12 with a prize | https://devpost.com/software/reconnect-generations
- 2025, **PhotoAlarm**: Alarm that requires photo or audio verification | prize: Winner; 95 hits for "alarm you must earn", 29 with a prize | https://devpost.com/software/photoalarm
- 2025, **BrokeBro**: A future version of yourself make you a voice call, when you are about to make an impulsive food order on doordash. | prize: Winner; 17 hits for "impulse buying", 8 with a prize | https://devpost.com/software/brokebro
- 2025, **Buyewon**: Stopping impulse buys, unless it’s Chaewon | prize: Winner; 17 hits for "impulse buying", 8 with a prize | https://devpost.com/software/buyewon
- 2025, **FreelanceFlow AI**: FreelanceFlow AI helps freelancers manage scattered leads by remembering conversations, prioritizing opportunities, and guiding ... | no prize; 2 hits for "what did I miss / replay what was said", 0 with a prize | https://devpost.com/software/freelanceflow-ai
- 2025, **Hackmyrun**: We generate personalized running routes on-demand—just enter your location and distance, and our app creates safe, scenic paths ... | prize: Winner; 11 hits for "scenic or shady or quiet route", 3 with a prize | https://devpost.com/software/hackmyrun
- 2025, **Desktop Kitty**: A cute mental-health supportive desktop pet | prize: Winner; 84 hits for "desk pet or companion on the screen", 29 with a prize | https://devpost.com/software/desktop-kitty
- 2025, **Photo Wrapped**: Photo Wrapped is an app inspired by Spotify Wrapped. It can create your photos into categories such as season, time, date etc. ... | prize: Winner; 26 hits for "own year in review", 9 with a prize | https://devpost.com/software/photo-wrapped
- 2025, **KaraokeFlow**: Self-paced karaoke | no prize; not counted in any group | https://devpost.com/software/karaokeflow
- 2025, **Road Trip Tunes**: Have you ever had nothing to listen to on a long, treacherous road trip? Well, look no further! Our application, Road Trip Tunes, ... | no prize; not counted in any group | https://devpost.com/software/road-trip-tunes
- 2025, **Musical Odyssey**: A program built to recommend popular songs from cities between two points on a journey | prize: Winner; not counted in any group | https://devpost.com/software/musical-odyssey
- 2025, **walk.fm**: Experience music in context as you walk around the world. | no prize; not counted in any group | https://devpost.com/software/the-music-around-you
- 2025, **Voice.ai**: AI Vocal Key recognizer: recognizes the key you're singing in and adjusts the chords accordingly | no prize; not counted in any group | https://devpost.com/software/deep-fake-detection-q518tr
- 2025, **MICDROP**: Micdrop brings the in-person energy of freestyle jam sessions to a digital space where artists can connect, create, and vibe in ... | no prize; not counted in any group | https://devpost.com/software/micdrop-m61psh
- 2025, **SoundSleep**: SoundSleep is an AI-powered app that detects disruptive noises like sirens and plays white noise to cover up the harmful noise, ... | prize: Winner; not counted in any group | https://devpost.com/software/soundsleep-g9sz0c
- 2025, **Frames**: Frames, a mobile application that allows users to link music to photos to spark the recollection of memories and feelings. | prize: Winner; not counted in any group | https://devpost.com/software/frames-wv0j6l
- 2025, **Dramatic**: Dramatic is a lightweight chrome extension that helps users understand references in movies/shows. With just a click, an ... | prize: Winner; not counted in any group | https://devpost.com/software/dramatic
- 2025, **Lickatron 3000**: have you ever wanted to feel the lick of a cow? | prize: Winner; not counted in any group | https://devpost.com/software/cowlick
- 2025, **Steal CSS**: Give me a webpage. I will steal its style and ruin it beautifully. | prize: Winner; not counted in any group | https://devpost.com/software/steal-css
- 2025, **Vinyl Vision**: Display your music from your record player! | prize: Winner; not counted in any group | https://devpost.com/software/vivis
- 2025, **1201-SF17 ThatsMyJam**: Turn any object into an instrument | prize: Winner; not counted in any group | https://devpost.com/software/that-s-my-jam
- 2025, **Dance Fighter**: What if Dance Battles were a little more violent? | prize: Winner; not counted in any group | https://devpost.com/software/dance-fighter
- 2025, **Song Quiz**: Guess your favorite songs by uploading any spotify playlist | prize: Winner; not counted in any group | https://devpost.com/software/song-quiz-0oxdcw
- 2025, **El Mundo al Reves - 123probandoprobando**: Portal al Mundo al Revés que analiza tu vida y crea tu versión alternativa en una realidad opuesta. Explora tu otro yo. | prize: Winner; not counted in any group | https://devpost.com/software/el-mundo-al-reves-123probandoprobando
- 2025, **NewsGuesser**: Guess the location of the news article based on partial information. | prize: Winner; not counted in any group | https://devpost.com/software/newsguesser
- 2026, **FridgeVisor**: Snap your meal, get gently roasted, then snap your fridge — FridgeVisor finds ingredients you already have to make your plate ... | prize: Winner; 84 hits for "recipes from what is in the fridge", 35 with a prize | https://devpost.com/software/fridgevisor
- 2026, **Hear Me Out**: [Model]-powered music therapy for mental health. Emotional stories become personalized songs with hand gesture audio controls, ... | prize: Winner; 110 hits for "songs from your mood or face", 39 with a prize | https://devpost.com/software/hear-me-out-zi8oqk
- 2026, **Slouch Detectors**: Real-time posture coaching that keeps your back in check — before the ache kicks in :p | prize: Winner; 89 hits for "posture nag", 43 with a prize | https://devpost.com/software/slouch-detectors
- 2026, **LitLink**: LitLink turns screen time into a reward - kids earn access to games and apps by reading and passing AI-generated quizzes about ... | prize: Winner; 127 hits for "stop doomscrolling", 32 with a prize | https://devpost.com/software/litlink
- 2026, **clickNclear - Terms & Conditions reader**: clickNclear is a browser extension that scans terms and conditions/other legal documents. It summarises the document and gives ... | no prize; 33 hits for "plain words for terms and privacy policies", 11 with a prize | https://devpost.com/software/clicknclear-terms-conditions-reader
- 2026, **Find My Toilet**: Nature doesn't wait, and neither should you. | no prize; 46 hits for "find a toilet", 12 with a prize | https://devpost.com/software/find-my-toilet
- 2026, **Shadow Tales**: Turn simple hand shadows into a living bedtime adventure. Camera sees the puppet, AI tells the next part of the story, and the ... | prize: Winner; 21 hits for "bedtime stories", 8 with a prize | https://devpost.com/software/shadow-tales
- 2026, **Digital Theremin**: Play music with your body. Hands control melody, head bangs drop 808 kicks, 🤟 summons a drone, double 🤟 for the drop. No touch, ... | prize: Winner; 12 hits for "air instruments / conducting", 3 with a prize | https://devpost.com/software/digital-theremin-91zyh3
- 2026, **Moodoodle**: What if your feelings had a soundtrack? Moodoodle transforms color and journal entries into instrumental soundscapes that mirrors ... | no prize; 22 hits for "picture into music", 8 with a prize | https://devpost.com/software/moodoodle
- 2026, **CineWave**: CineWave transforms any song into a cinematic visual experience by analyzing its mood, story, and emotional peaks to generate ... | prize: Winner; 16 hits for "music into picture", 6 with a prize | https://devpost.com/software/cinewave-nel3rq
- 2026, **LyricLab**: Choose your favorite songs, remix their lyrics to your liking, and start a virtual party room to start singing with friends! | prize: Winner; 42 hits for "karaoke / singing", 15 with a prize | https://devpost.com/software/your-kareoke
- 2026, **Sceneria - Rouland Marécar**: Transforming reading into an immersive experience. Generating tailored soundscapes to enhance your reading journey. | no prize; 7 hits for "soundtrack to a book or page", 1 with a prize | https://devpost.com/software/innovai-rouland-marecar
- 2026, **Explorations in Asynchronous GPS-Based Social**: Muzones - Your own IRL BGM! Assign your music to real world locations and create the soundtrack to your life!Echo - Read notes ... | no prize; 7 hits for "soundtrack to a book or page", 1 with a prize | https://devpost.com/software/two-location-based-community-apps-for-2-99
- 2026, **Heirloom**: Preserving memories, connecting generations | prize: Winner; 36 hits for "family stories / memories kept", 12 with a prize | https://devpost.com/software/heirloom-rfb26m
- 2026, **365**: 365 helps you escape the perfection of social media and embrace everyday life. You can choose to take daily photos, complete ... | prize: Winner; 19 hits for "letter to the future / time capsule", 8 with a prize | https://devpost.com/software/365-bw12ys
- 2026, **BuyBye**: How often do you see your peers online shopping in class? BuyBye is a browser extension that interrupts checkout, giving users 5 ... | prize: Winner; 17 hits for "impulse buying", 8 with a prize | https://devpost.com/software/buy-bye-jqnhtl
- 2026, **Wallet Guard**: Stop impulse purchases before they happen. Wallet Guard is a spatial AI tool that calls you at the right moment, encouraging you ... | prize: Winner; 17 hits for "impulse buying", 8 with a prize | https://devpost.com/software/wallet-warden
- 2026, **Commuter Hero**: Tired of your daily commute? Enhance it with gambling and scenic route randomization from Commuter Hero. | no prize; 11 hits for "scenic or shady or quiet route", 3 with a prize | https://devpost.com/software/commuter-hero
- 2026, **FindX**: FindX is an AI-powered lost and found platform that uses [a model] to automatically analyze photos of lost or found items, ... | prize: Winner; 39 hits for "find lost things at home", 8 with a prize | https://devpost.com/software/findx-4dvnf5
- 2026, **Dream Team V1**: A real-time multiplayer decision engine that eliminates group indecision and forces fast consensus on where to eat. | prize: Winner; 103 hits for "choose for me (food, film)", 24 with a prize | https://devpost.com/software/dream-team-v1
- 2026, **Star Link**: The stars didn’t disappear. We just stopped seeing them. We’re here to bring them back. | no prize; 67 hits for "stars and sky", 19 with a prize | https://devpost.com/software/star-link
- 2026, **BirdQuest: A Gamified Birding Platform**: With badges to track your birding progress, an interactive map, and a field journal, birding has never been this easy and ... | prize: Winner; 128 hits for "birds, plants, trees around you", 36 with a prize | https://devpost.com/software/birdquest-a-gamified-birding-platform
- 2026, **BiteWise**: A vibrating bracelet that tracks your eating tempo with accompanying app that helps with mindful eating. | no prize; 12 hits for "chewing, eating pace", 3 with a prize | https://devpost.com/software/bitewise-n3k50v
- 2026, **LabelSafe AI: A Beginner-Friendly Ingredient **: LabelSafe AI scans food labels, detects harmful ingredients, and shows a Safe Meter score to help users instantly understand how ... | prize: Winner; 65 hits for "product honesty: recipe or size changed", 24 with a prize | https://devpost.com/software/labelsafe-ai-a-beginner-friendly-ingredient-safety-analyzer-kwrvf4
- 2026, **Echo**: Echo is a browser extension that analyzes messages in real time, detects tone and emotion, and offers AI suggestions, helping you ... | no prize; 20 hits for "text tone / what did they mean", 5 with a prize | https://devpost.com/software/echo-u90tda
- 2026, **LexiconAI**: A Chrome extension that translates spoken foreign language from browser audio into live English subtitles, helping users learn ... | prize: Winner; 35 hits for "dubbing / speaking translation", 10 with a prize | https://devpost.com/software/lexiconai
- 2026, **Soundtrack**: A web app where you paste a YouTube link, describe what you're looking for, and instantly find matching sounds, music, and ... | no prize; 45 hits for "soothing sound maker", 14 with a prize | https://devpost.com/software/soundtrack-bakmqc
- 2026, **Podcast Production**: Upload your notes and produce a natural podcast in a selection of voices that you can listen to on the go | prize: Winner; 46 hits for "podcast made for you", 16 with a prize | https://devpost.com/software/podcast-production
- 2026, **Rewind Radio**: An application that creates a personalized playlist based on music from an Alzheimer patient's past to help them reconnect with ... | no prize; 30 hits for "radio made for you", 9 with a prize | https://devpost.com/software/rrr
- 2026, **Museum of Wonders**: A silly AI image/sketch to animation generator where you can bring your creations to life! | no prize; 7 hits for "draw it and it lives", 3 with a prize | https://devpost.com/software/museum-of-wonders
- 2026, **VisionCAD**: Converting hand-drawn sketches into 3D CAD models. | prize: Winner; 7 hits for "draw it and it lives", 3 with a prize | https://devpost.com/software/visioncad
- 2026, **Debugger's Nightmare Ide**: A cursed IDE simulator that turns debugging into chaos ,auto-injects errors into your code and reveals the correct solution if ... | prize: Winner; 99 hits for "one second / rude noise joke", 24 with a prize | https://devpost.com/software/debugger-s-nightmare-ide
- 2026, **WaitWaddle**: Ever felt bored on a customer support call? WaitWaddle makes your waiting time worth it, make money while having fun! | no prize; 107 hits for "wait time and queue", 22 with a prize | https://devpost.com/software/waitwaddle
- 2026, **DoomPortal**: DoomPortal: Your future self travels back in time to roast you for doom scrolling. No escape. | no prize; not counted in any group | https://devpost.com/software/doomportal
- 2026, **Unusable Phone**: The Most Counter Intuitive phone UI ever! | prize: Winner; not counted in any group | https://devpost.com/software/unusable-phone
- 2026, **SynthCV**: SynthCV uses computer vision to turn a webcam and any sheet of paper into a virtual synthesizer, eliminating the need for ... | prize: Winner; not counted in any group | https://devpost.com/software/synthcv

### Rows from company contests (second copy)

- PartyRock contest, 2024, **Find your inner potato**: Every person is unique, just like a potato. Are you big, small, cooked or fried? Raw maybe? Or not a potato at all, just pretendin | prize: 'Experimental Entertainment 3rd Place' | https://devpost.com/software/find-your-inner-potato
- Snap Lensathon, **Dan Sing Sing MV Maker**: DAN☆SING! is a tool to help you create music video with your Bitmoji 3D avatar with few clicks. You would make your short videos a | prize: 'Best App - Express themselves' | https://devpost.com/software/dan-sing-sing-mv-maker
- Snap Lensathon, **Snap Tonight**: Hope to see you tonight! | prize: 'Honorable Mention' | https://devpost.com/software/snap-tonight
- Chrome built-in models contest, 2024, **VibeReads**: Have you ever felt your mood deserves the perfect story? Whether it’s a warm mystery or a bold quest, VibeReads matches your vibe  | no prize | https://devpost.com/software/vibereads
- PartyRock contest, 2024, **MovieMadness**: "Discover your next favorite movie or TV series with MovieMadness. Choose genre, era, and enjoy personalized recommendations insta | no prize | https://devpost.com/software/moviemadness
- Chrome built-in models contest, 2024, **Papaya CookieMonster**: AI-powered Extension to Destroy Cookie Banners; Executes User Cookie Consent Preferences Seamlessly Across Websites | no prize | https://devpost.com/software/papaya-cookiemonster
- Chrome built-in models contest, 2024, **Neutrafy - Break free from biased headlines**: 8 out of 10 people get their news only from headlines. Neutrafy transforms emotionally-charged news headlines into neutral languag | no prize | https://devpost.com/software/neutrafy
- PartyRock contest, 2024, **Leftover Chef**: This app will help you find recipes using leftovers and available ingredients to promote reduction of food wastage. | no prize | https://devpost.com/software/leftover-chef
- Alexa skills for ageing contest, **Memories**: Relive photo, video and audio memories uploaded by friends and family. Then get ready to be be quizzed! Memories has two modes. Qu | prize: 'Runner Ups (Best Overall)' | https://devpost.com/software/my-memories
- Alexa skills for ageing contest, **Storyteller Cafe**: At "Storyteller Cafe" isolated older adults can chat with 4 virtual friends about interesting trivia or join in fun stories, keepi | prize: "Category Prize: Best Let's Connect Skill" | https://devpost.com/software/storyteller-cafe-version-2-0
- PartyRock contest, 2024, **MemeFusionGenerator**: Unleash Infinite Laughter: Your Personal Meme Playground with AI-Enhanced Fusion! | no prize | https://devpost.com/software/memefusiongenerator
- PartyRock contest, 2024, **Immersive Reading Experience**: This project can embody the story of a book. | no prize | https://devpost.com/software/immersive-reading-experience
- Snap Lensathon, **IMAGINARY FRIENDS**: Bring objects around you to life with AI & AR | prize: '2nd Place' | https://devpost.com/software/imaginary-friends
- virtual reality headset contest, 2024, **Kitchen**: Calm your mind while cleaning! This game blends soothing sounds, breathing exercises, and gentle activities to turn kitchen chores | prize: '1-year free of 1Password Families' | https://devpost.com/software/kitchen
- Chrome built-in models contest, 2024, **privacy policy analyzer**: No one reads privacy policy. This extension summarises it for you. | no prize | https://devpost.com/software/privacy-policy-analyzer

## Marked for a second look (24)

KaraokeFlow; Voice.ai (key recogniser); Bobcat; Road Trip Tunes; Musical Odyssey; walk.fm; Muzones; Windchime; Prague Pleasant Walk; SynthCV; Music Board; ThatsMyJam; Read Along With Rascals; What's that movie; Shablam; BrokeBro; DoomPortal; SoundSleep; Living Objects; IMAGINARY FRIENDS; World Tutor; Shadow Tales; Image2Audio; BiteWise.

## The best eight, checked against today

1. **The band that waits for you** (KaraokeFlow, 2025, https://devpost.com/software/karaokeflow): karaoke where the backing follows the singer's pace. The makers say the following of speed is still to do and the thing is "not fully live yet" (verified). It was the best find until the last check. **It exists.** Metronaut (Antescofo, Paris; phone app since 2017; 1,225 US ratings, average 4.39, updated 23 December 2026) says "with AI Tempo, Metronaut listens and adapts the accompaniment to your playing in real time, just like a real musician" (verified, https://metronautapp.com). Voice is on its list of instruments. Its page for male voice offers "The Sound of Silence" and "Can't Help Falling in Love" and promises "accompaniments that adapt to your performance" (verified, https://metronautapp.com/discover/instrument-male-voice-68). In 2023 the makers told a singer in a store reply: "It will make the accompaniment adapt to you as you sing!" (verified, https://apps.apple.com/us/app/id1202148484). What is left is only "the same with the original recordings and no sheet music", which is a feature. Falls.
2. **Songs of the places you drive through** (Road Trip Tunes, Musical Odyssey 2025; before them Roadtrip Mixtape, 2012, whose maker counted about 100,000 artists in about 15,000 cities, verified). Exists: RoadyGoat (April 2026, 5 US ratings), Trip Tunes (May 2024, 67), Music Journeys (2019, 14) (verified in the store). Falls: it is there and few use it.
3. **A wind chime moved by the real wind outside** (Windchime, 2024, prize). Exists: Sonaur (December 2025, 12 ratings), Super Real Wind Chime (2016, 140, not tied to the weather) (verified in the store). Falls: small wanting.
4. **A walk that never goes uphill** (Prague Pleasant Walk, 2021). Citymapper has a setting for walking round hills (reported). Only for hilly towns. Falls on the majority rule.
5. **Any sheet of paper is an instrument** (SynthCV 2026, Music Board 2022, ThatsMyJam 2025). Exists: Doodle Sounds - Paper Piano (2014, 53 ratings, verified). Falls: a toy for one evening.
6. **Read aloud and the room makes the sounds** (Read Along With Rascals, 2023). Exists and is loved: Novel Effect, 10,018 US ratings (verified). Falls.
7. **Name the film from a sound** (What's that movie 2022, Shablam 2024, both prizes). Exists: ClipFix: Movie Shazam (May 2024, 24 ratings, verified). Falls.
8. **Your later self rings you when you are about to buy** (BrokeBro 2025; DoomPortal 2026; Wallet Guard 2026). 17 rows about impulse buying, 8 with a prize. Blockers and delay timers are common (reported). A voice that nags is not something a person opens gladly in week two (inference). Not carried on. The store was not searched for the exact form.

Not checked in the stores: things in the house that talk (Living Objects, World Tutor, IMAGINARY FRIENDS), hand shadows that become a story (Shadow Tales, 2026, for parents of small children only), and a picture turned into fitting songs.

## More on number 1, for whoever meets it again

- A master's thesis built it for singers in Barcelona in 2010: Panos Papiotis, https://zenodo.org/records/3753005. It found the right phrase 57.8 per cent of the time, over 114 phrases in 7 songs, with one singer. After sudden changes it took 5 to 10 seconds to be together again. The tempo part had no formal test. (verified; main chapters read, not every page)
- SmartMusic had it for instruments and voice for years ("Follow Me") and left it out of its new version in 2016: "Follow Me only works on pieces whose accompaniments are MIDI-based and it requires heavy setup from the user to work well." (verified, https://www.makemusic.com/wp-content/uploads/2016/04/164566dea9e28698b79b54ce6de4b44a.pdf). That singers were served by it was not verified.
- Cadenza (Boston) had about $800,000 from investors, about 200 pieces and about 30,000 users in January 2016 (reported, https://www.bostonglobe.com/business/2016/01/06/cadenza-app-orchestra-your-phone/01kuVlbGy7BVnbp8SD4G2J/story.html). Today's app under that name has 1 US rating (verified).
- Appcompanist (268 US ratings) has the singer steer the pace by hand (verified).
- Among the karaoke apps none was found that follows the singer. The big ones have large use in the US store: Simply Sing 519,986 ratings, Smule 184,305, StarMaker 115,279 (verified, 27 December 2026). So singing at home is a wide habit. But nobody was found asking for a band that waits. Searched in English, German and Japanese.
- Musicians do it by habit: "it became obvious we had to follow the singers, no matter what" (verified, https://www.notreble.com/buzz/2012/04/18/following-the-singer-a-guide-to-dealing-with-rhythmically-challenged-vocalists/).

## Result

No candidate. The source is large, but it repeats what the shops already sell. The few odd entries are either served today or are jokes for one evening. The one entry that stood up to most checks fell to a product that is alive, has a catalogue with well-known songs for voice, and does the thing itself.

## Tools and limits

- Web searches used: 25. Whole pages through the page reader: 2 (three more were refused because a shared allowance was used up).
- The store's search interface refused many requests (403). Look-ups by number worked. So the German, Japanese and Spanish stores were not searched properly.
- Could not be opened: Devpost search, galleries and project pages; three data parts over 100 MB; help.makemusic.com; an Illinois thesis on SmartMusic; a 2012 magazine article (gone).
