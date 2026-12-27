# Snapshots of Apple's store from single past years, against the store of today

Notes of one researcher, begun 27 December 2026. Tags: (v) verified, the source was opened and says so; (r) reported by a secondary source; (i) inference.

## The source and how it was sieved

- Snapshot A, October 2021: the public set "apple-appstore-apps" (about 1.2 million apps of the United States store, one row each with name, maker, category, release date, last update, number of ratings). Opened whole. https://github.com/gauthamp10/apple-appstore-apps (v)
- Snapshot B, July 2017: "AppleStore.csv", a teaching set of about 7,200 apps, with the number of ratings. Opened whole. https://github.com/ChongHunYu/CSCI-171-LECT2-CSV-FILE (v)
- Today: Apple's lookup interface, asked with up to 150 to 200 numbers in one request. (v)
- Rows: A holds 1,230,376 rows, 546,056 of them with any rating at all; B holds 7,197. (v)
- Sieve 1: apps with 450 ratings or more in October 2021, without games, shops, finance, business, food, medicine, news, sport and social networks (14,439), and the rows of B with 50 or more that are not in A's part (986): 15,425 asked of the lookup interface on 27 December 2026. 3,910 no longer answer; 1,788 more answer but have had no new version since 27 December 2022. (v)
- Sieve 2: a word filter for brands, trackers, planners, keyboards and the like; the rest with 650 ratings or more were read by eye, name by name: 2,196 gone and 1,018 stale. (v)
- Sieve 3: apps with 100 to 449 ratings and an average of 4.0 or more, after a stronger word filter, with the small rows of B: 9,221 asked, 4,022 gone or without a new version since June 2020, read by eye.
- A warning: "gone" means gone from the United States store under that number. Some makers came back under another number. A rating count from 2009 to 2011 is often a fashion and not a habit. (i)

## The rows that passed the sieve

Number = ratings in the United States store in October 2021 (or July 2017 where marked). 'Gone' = the lookup interface no longer answers; 'still' = still sold, last version in that year. Every number is (v), read in the snapshot. Address of a row: https://apps.apple.com/us/app/id followed by the number. What a row is: from its name and, for the rows of 2017, from the maker's own text in the set; the others were not opened (i).


### Education

- 2009 to 2014 | Moon Globe | 400 ratings | still, last version 2014 | id333180321
- 2021 to 2021 | Leafsnap plant identification | 421 ratings | gone | id1563206729
- 2013 to 2018 | Petting Zoo by C. Niemann | 427 ratings | still, last version 2018 | id602773895
- 2009 to 2020 | Today In History Lite Edition | 654 ratings | still, last version 2020 | id312028719
- 2016 to 2020 | Win the White House | 709 ratings | still, last version 2020 | id1082836132
- 2013 to 2014 | REAL WHALES  Find the cetacean. | 862 ratings | gone | id740398192
- 2016 to 2021 | Tracing Projector | 1,027 ratings | still, last version 2021 | id1063062393
- 2019 to 2020 | Unwrap | 1,291 ratings | still, last version 2020 | id1440611372
- 2009 to 2020 | Cookie Doodle | 1,554 ratings | still, last version 2020 | id342128086
- 2016 to 2021 | Notes from the Universe | 3,180 ratings | still, last version 2022 | id980811665
- 2017 to 2021 | Hidden Pictures Puzzle Town | 3,592 ratings | still, last version 2021 | id1182886079
- 2013 to 2020 | In 24 Hours Learn Spanish Etc. | 3,807 ratings | still, last version 2020 | id731738416
- 2010 to 2019 | Star Walk HD - Night Sky View | 6,360 ratings | still, last version 2019 | id363486802
- 2013 to 2018 | Sky Live: Heavens Above Viewer | 10,257 ratings | still, last version 2018 | id693905898
- 2018 to 2020 | Learn to Sing - Perfect Pitch | 10,668 ratings | still, last version 2020 | id1409450884
- 2010 to 2019 | Groovy Grader | 39,019 ratings | still, last version 2019 | id376433959

### Entertainment

- in the set of 2017 | AI • Scry: a remote viewing application powered by an alien psyche. | 17 ratings (2017) | gone | id1081674942
- 2012 to 2015 | Magic Tricks Pro - Magic Trick Video Lessons | 107 ratings | gone | id524096379
- 2015 to 2021 | Tux Paint | 155 ratings | gone | id944855270
- 2011 to 2012 | Hypnoglyph | 172 ratings | gone | id433644547
- 2012 to 2017 | MyReef 3D Aquarium 2 HD | 178 ratings | still, last version 2017 | id496555672
- 2019 to 2019 | JFK Moonshot | 191 ratings | still, last version 2019 | id1460242290
- 2011 to 2017 | Paint for Cats | 198 ratings | gone | id427702410
- 2009 to 2014 | Crickets | 206 ratings | gone | id342130588
- 2018 to 2021 | Trick or Treat Map | 209 ratings | gone | id1439278434
- 2019 to 2021 | Fluid + | 293 ratings | gone | id1487815669
- 2016 to 2019 | GoT Map Recap | 331 ratings | gone | id1105547119
- 2011 to 2016 | Milk The Cow | 358 ratings | still, last version 2016 | id450733533
- 2018 to 2019 | Earth Online: Live Webcams | 377 ratings | gone | id1388089050
- 2009 to 2017 | Is it dark outside? | 381 ratings | still, last version 2017 | id336536208
- 2010 to 2013 | Strange Rain | 394 ratings | gone | id400446789
- 2017 to 2017 | Whack Your Boss Cartoon Land | 542 ratings | gone | id1198806318
- 2012 to 2018 | Virtual Candle HD | 658 ratings | gone | id495099731
- 2013 to 2017 | Movie Poster Mania | 682 ratings | gone | id733948370
- 2010 to 2017 | Halloween Spooky Sound Box! | 684 ratings | gone | id397618367
- 2009 to 2020 | Even More Cowbell | 726 ratings | gone | id315908878
- 2014 to 2016 | Tone Deaf Test: Check for pitch deafness | 761 ratings | still, last version 2016 | id872581104
- 2018 to 2020 | Weird Type | 777 ratings | still, last version 2020 | id1352785248
- in the set of 2017 | TEDiSUB - Enjoy TED Talks with Subtitles | 823 ratings (2017) | gone | id412403556
- 2017 to 2021 | Timesuck | 832 ratings | gone | id1289021352
- 2012 to 2014 | Tellagami | 941 ratings | gone | id572737805
- 2012 to 2019 | Thisissand | 943 ratings | still, last version 2019 | id569414555
- 2017 to 2020 | Digiloom | 954 ratings | still, last version 2020 | id1221786012
- 2011 to 2018 | Virtual Lighter | 1,028 ratings | gone | id430154748
- 2011 to 2018 | Real Fireworks Visualizer Pro | 1,088 ratings | gone | id489155416
- 2011 to 2012 | Bubble Wrap FREE | 1,321 ratings | still, last version 2012 | id466524746
- 2011 to 2020 | Where is Santa Lite | 1,454 ratings | still, last version 2020 | id486270850
- 2009 to 2009 | Cowbell Fever | 1,924 ratings | gone | id306437479
- 2011 to 2018 | Poop Analyzer | 1,959 ratings | still, last version 2018 | id455210043
- 2011 to 2017 | Fireplace 3D Lite | 2,022 ratings | still, last version 2017 | id485692954
- 2010 to 2018 | Let's create! Pottery HD | 2,493 ratings | still, last version 2018 | id380090605
- 2009 to 2009 | HAL 9000 | 2,547 ratings | gone | id304243321
- 2009 to 2018 | Mad Libs | 2,697 ratings | still, last version 2018 | id326885152
- 2010 to 2018 | Strobe Illusion | 2,698 ratings | gone | id383453939
- 2014 to 2014 | Reverser Cam - Backward Video Camera | 2,710 ratings | gone | id915039647
- in the set of 2017 | ReindeerCam | 3,379 ratings (2017) | gone | id568939466
- 2008 to 2008 | Trancit Lite Edition | 3,401 ratings | gone | id293885032
- 2018 to 2020 | Say BARK! | 3,434 ratings | still, last version 2020 | id1443866125
- 2009 to 2010 | FireworksToy | 3,726 ratings | still, last version 2010 | id346602357
- 2010 to 2010 | Dollar Origami Lite | 4,026 ratings | gone | id351499331
- 2013 to 2018 | Ghost Observer - AR Detector | 4,699 ratings | gone | id615256100
- 2010 to 2010 | STEAM DRAW | 5,056 ratings | still, last version 2010 | id405729136
- 2011 to 2018 | Action Movie FX | 5,602 ratings | gone | id489321253
- 2018 to 2020 | Dog whistle app translator | 5,697 ratings | gone | id1361960965
- 2014 to 2018 | Tractive Pet BlaBla | 6,160 ratings | gone | id880563033
- 2016 to 2021 | Talkr | 6,356 ratings | gone | id1035671344
- 2010 to 2010 | SQUEAK my voice | 7,131 ratings | still, last version 2010 | id403126613
- 2016 to 2019 | Ghost Detector - Haunted Radar | 9,560 ratings | still, last version 2019 | id1089084515
- 2010 to 2010 | NIGHT VISION! | 23,121 ratings | still, last version 2010 | id359094149
- 2018 to 2019 | Never Have I Ever. | 25,242 ratings | gone | id1381383825
- 2011 to 2021 | TV Time: Track Shows & Movies | 43,561 ratings | gone | id431065232
- 2010 to 2010 | REFLEX TEST! | 44,621 ratings | gone | id372970788
- 2009 to 2009 | Guitar FREE | 65,577 ratings | still, last version 2009 | id346858714
- 2010 to 2010 | Burglar Alarm... FREE! | 81,283 ratings | still, last version 2010 | id352009902
- 2010 to 2010 | LIE DETECTOR... FREE! | 100,051 ratings | still, last version 2010 | id356053562

### Health & Fitness

- 2012 to 2017 | I Deserve a Donut | 712 ratings | still, last version 2017 | id529567174
- 2016 to 2016 | Rainscapes: the sounds of rain | 776 ratings | still, last version 2016 | id1093083054
- 2017 to 2019 | AutoWake. Smart Sleep Alarm | 784 ratings | gone | id1279650551
- 2021 to 2021 | Active Arcade | 875 ratings | still, last version 2022 | id1553158383
- 2012 to 2018 | Digipill: Guided Meditation | 1,038 ratings | still, last version 2018 | id578068250
- 2015 to 2020 | Sweat Deck | 1,478 ratings | still, last version 2020 | id964201026
- in the set of 2017 | Thunderspace 5k ~ Focus, Sleep, Relax, Meditate in a thunderstorm with | 1,690 ratings (2017) | gone | id636485814
- 2015 to 2020 | Zensong - Sounds of Earth | 1,923 ratings | gone | id955664489
- 2010 to 2016 | Progressive Alarm Clock | 1,950 ratings | still, last version 2016 | id362389803
- 2018 to 2021 | Bose Sleep | 2,392 ratings | gone | id1353923577
- 2014 to 2018 | Stand Up! The Work Break Timer | 2,958 ratings | still, last version 2018 | id828244687
- 2016 to 2021 | Weav Run: #1 Running Music | 4,053 ratings | gone | id1128018936
- 2010 to 2019 | Mindfulness Bell | 5,740 ratings | still, last version 2021 | id380816407
- 2015 to 2020 | Plume Labs: Air Quality App | 8,383 ratings | still, last version 2022 | id950289243
- 2016 to 2020 | Fan Noise Sleep Sounds | 9,353 ratings | still, last version 2020 | id1116451847
- 2018 to 2021 | EyeMeasure | 9,619 ratings | still, last version 2021 | id1417435049
- 2018 to 2021 | Word Therapy | 14,056 ratings | still, last version 2021 | id1343272447

### Lifestyle

- 2018 to 2021 | Once - Immersive Diary Book | 155 ratings | gone | id1281467712
- 2017 to 2018 | Skrite - Social Sky Messages | 388 ratings | gone | id1237066466
- 2015 to 2021 | Kiwake: smart alarm clock | 779 ratings | still, last version 2021 | id951876055
- 2016 to 2017 | Photos 365 | 809 ratings | still, last version 2017 | id1073336027
- 2009 to 2019 | Drawing on Sand | 953 ratings | gone | id319657561
- in the set of 2017 | Alarmy Pro (Sleep If U Can) - Alarm Clock | 964 ratings (2017) | gone | id609598558
- 2018 to 2021 | Longwalks - daily question app | 1,119 ratings | gone | id1412531085
- in the set of 2017 | Louvre HD | 1,129 ratings (2017) | gone | id504170504
- 2011 to 2012 | Fire it up FREE - Bow Drill for iPhone , iPad and iPod touch | 1,216 ratings | still, last version 2012 | id478252968
- 2017 to 2021 | Mori Journal | 1,950 ratings | gone | id1163980954
- 2017 to 2021 | Dog ID - Dog Breed Identifier | 3,600 ratings | still, last version 2021 | id1235741773
- 2013 to 2019 | Step Out! Smart Alarm Clock | 6,119 ratings | still, last version 2019 | id673120263
- 2016 to 2021 | Tingles - ASMR & White Noise | 7,967 ratings | gone | id1181126709
- 2019 to 2021 | AroundMe | 23,874 ratings | still, last version 2021 | id290051590
- 2015 to 2021 | Project Color™ The Home Depot | 40,914 ratings | gone | id1002417141

### Music

- 2010 to 2019 | Air Harp | 192 ratings | gone | id364524199
- 2012 to 2018 | Song Data | 193 ratings | gone | id530392488
- 2016 to 2020 | Reverse Song Player | 226 ratings | still, last version 2020 | id1087432789
- 2020 to 2020 | Elapsed Beats | 245 ratings | gone | id1509747217
- 2014 to 2020 | PolyFauna 2 | 342 ratings | gone | id793263070
- 2015 to 2019 | PlayGround • Organic Remix | 678 ratings | gone | id963753435
- 2011 to 2020 | KORG iKaossilator | 860 ratings | still, last version 2020 | id452559831
- 2014 to 2016 | SingTrue: Learn to sing in tune, pitch perfect | 986 ratings | still, last version 2016 | id914239183
- 2010 to 2017 | PatternMusic MXXIV | 1,021 ratings | gone | id363598148
- 2012 to 2021 | Figure - Make Music & Beats | 1,188 ratings | still, last version 2021 | id511269223
- 2016 to 2017 | Violin Magical Bow | 1,266 ratings | gone | id1084281087
- 2021 to 2021 | Don't forget the lyrics | 1,462 ratings | gone | id1551100248
- 2014 to 2019 | Christmas Piano! | 1,967 ratings | still, last version 2019 | id733259128
- 2016 to 2021 | Houdini Playlists | 1,995 ratings | gone | id1123530435
- 2013 to 2021 | What the Song: Instant Tune ID | 3,386 ratings | gone | id618084065
- 2020 to 2021 | Echo RadioBox – Live Stations | 4,066 ratings | gone | id1473084740
- 2012 to 2016 | Tiny Piano - Free Songs to Play and Learn! | 6,308 ratings | still, last version 2016 | id477014214
- in the set of 2017 | Google Play Music | 10,118 ratings (2017) | gone | id691797987
- 2013 to 2021 | Pacemaker - AI DJ app | 13,344 ratings | gone | id593873080
- 2019 to 2021 | Spotify Stations: Stream radio | 31,639 ratings | gone | id1453043471
- in the set of 2017 | I Am T-Pain 2.0 | 32,650 ratings (2017) | gone | id314652382
- 2017 to 2020 | Current Rewards: Offline Music | 53,999 ratings | gone | id1213495204

### Navigation

- 2018 to 2021 | Microsoft Soundscape | 387 ratings | gone | id1240320677
- in the set of 2017 | Localscope - Find places and people around you | 868 ratings (2017) | still, last version 2016 | id409869453
- 2010 to 2018 | Ship Finder | 3,044 ratings | gone | id363360636

### Photo & Video

- in the set of 2017 | Pikazo – AI art that YOU control | 56 ratings (2017) | gone | id1100723148
- in the set of 2017 | Snug for Instagram - Preview your photos | 58 ratings (2017) | gone | id1025000402
- 2016 to 2021 | SnapSound - Unmute your life | 134 ratings | gone | id1125954062
- 2013 to 2018 | TimeShutter - Daily Selfies | 256 ratings | still, last version 2018 | id731784824
- in the set of 2017 | CatPaint | 649 ratings (2017) | gone | id339462921
- 2011 to 2021 | Tiny Planet Photos and Video | 908 ratings | still, last version 2021 | id425996445
- 2015 to 2018 | Flow Speed Control | 971 ratings | still, last version 2018 | id946716690
- 2012 to 2019 | Lapse It Pro | 1,142 ratings | still, last version 2019 | id536495161
- 2015 to 2018 | VOUN | 1,581 ratings | still, last version 2018 | id955099767
- 2018 to 2019 | O2Cam: Take photos that breath | 1,776 ratings | still, last version 2019 | id1407731945
- 2014 to 2020 | Hyperlapse from Instagram | 2,123 ratings | gone | id740146917
- 2016 to 2021 | Slow Fast Motion Video Editor | 3,416 ratings | still, last version 2021 | id1087854607
- 2015 to 2020 | Burn Video -Memories Delivered | 3,470 ratings | still, last version 2021 | id1040524545
- 2019 to 2021 | Moving Pictures | 4,027 ratings | gone | id1474879280
- in the set of 2017 | Fyuse - 3D Photos | 4,126 ratings (2017) | gone | id862863329
- in the set of 2017 | PHHHOTO - Look Alive | 4,280 ratings (2017) | gone | id871169596
- in the set of 2017 | Smilebox Moments - Collages, Stickers, Filters, Frames & Animations | 4,510 ratings (2017) | gone | id452830319
- in the set of 2017 | 360 Panorama | 10,463 ratings (2017) | gone | id377342622
- 2013 to 2018 | Photo Quilt Auto Collage Maker | 11,612 ratings | gone | id680258201
- in the set of 2017 | Moments - private albums with friends and family | 11,955 ratings (2017) | gone | id991346515
- 2012 to 2020 | Groovebook: Book of Prints | 13,446 ratings | gone | id561452319
- 2017 to 2019 | Night Vision Thermal Camera | 16,897 ratings | still, last version 2019 | id1246242106
- 2019 to 2020 | Famous Voice Changer | 23,229 ratings | still, last version 2020 | id1459496546
- 2016 to 2019 | VHS Glitch Camcorder | 36,785 ratings | gone | id1079944301
- in the set of 2017 | Vine Camera | 90,355 ratings (2017) | gone | id592447445

### Productivity

- 2012 to 2018 | Haiku Deck | 350 ratings | gone | id536328724
- 2018 to 2021 | Catch Santa Claus | 426 ratings | still, last version 2022 | id1444632591
- 2009 to 2013 | Beam It! | 666 ratings | gone | id321049045
- 2014 to 2015 | ALPACA - delete photos efficiently, organize camera roll and save memo | 678 ratings | still, last version 2015 | id934444072
- 2011 to 2018 | Text Full Screen | 691 ratings | still, last version 2018 | id430228940
- 2009 to 2019 | Coin Flip Plus | 730 ratings | gone | id299847543
- 2018 to 2018 | Decision Maker! | 819 ratings | gone | id1350190187
- 2011 to 2015 | Skitch - Snap. Mark Up. Send. | 1,777 ratings | gone | id490505997
- 2015 to 2018 | Klok - Time Zone Converter | 2,692 ratings | gone | id965118917
- 2020 to 2021 | WTMP: Who touched my phone? | 3,903 ratings | gone | id1544390316
- in the set of 2017 | Ever - Capture Your Memories | 12,755 ratings (2017) | gone | id703177890

### Reference

- 2013 to 2020 | ISS Finder | 354 ratings | gone | id670637083
- in the set of 2017 | Barefoot World Atlas | 1,161 ratings (2017) | still, last version 2020 | id489221652
- 2013 to 2020 | Bird Song Id USA songs & calls | 1,242 ratings | still, last version 2020 | id681091523
- 2011 to 2020 | Calendarium - About this Day | 1,741 ratings | still, last version 2020 | id482136387

### Travel

- 2009 to 2018 | Hidden Mickeys: Disney World | 187 ratings | gone | id323374595
- in the set of 2017 | HISTORY Here | 685 ratings (2017) | gone | id463240522
- 2015 to 2020 | Texas Historical Marker Guide | 786 ratings | still, last version 2022 | id882607297

### Utilities

- 2014 to 2014 | Cliff Height Timer | 154 ratings | gone | id893030245
- 2018 to 2020 | Mow Magic | 157 ratings | gone | id1236482567
- 2015 to 2019 | Stair Help | 157 ratings | still, last version 2019 | id1029967951
- 2019 to 2019 | Find My Headphones Pro | 751 ratings | still, last version 2019 | id1450242877
- 2013 to 2016 | Rocket Alarm | 766 ratings | gone | id705079162
- 2014 to 2020 | Color Name AR Pro | 784 ratings | still, last version 2020 | id904152346
- 2012 to 2021 | Paint Tester | 1,141 ratings | still, last version 2021 | id545366469
- 2014 to 2017 | Hanx Writer | 1,208 ratings | still, last version 2017 | id868326899
- 2012 to 2018 | SpeakToSnooze Alarm Clock HD | 1,516 ratings | still, last version 2018 | id529000772
- 2013 to 2017 | Tydlig | 2,195 ratings | still, last version 2017 | id721606556
- 2010 to 2020 | Decibel Meter Pro | 5,449 ratings | gone | id382776256
- 2010 to 2010 | CHALK DRAW FREE! | 6,737 ratings | still, last version 2010 | id368721682
- 2016 to 2016 | Whistle on Tap | 8,453 ratings | still, last version 2016 | id1141343425
- 2017 to 2021 | AirMeasure - AR Tape & Ruler | 8,864 ratings | gone | id1251282152
- 2010 to 2014 | Find My iPhone | 10,300 ratings | still, last version 2014 | id376101648
- 2010 to 2010 | What does MY BIRTHDAY MEAN?! | 42,144 ratings | still, last version 2010 | id359023732

### Weather

- 2011 to 2020 | Red Clock. | 321 ratings | gone | id473001837
- 2012 to 2015 | Avalanche Forecasts | 324 ratings | gone | id501231389
- 2015 to 2021 | Sundial Solar & Lunar Time | 3,144 ratings | gone | id976460540
- 2014 to 2020 | LOL - HumorCast Weather | 4,711 ratings | still, last version 2020 | id898671386
- 2017 to 2019 | Real Thermometer | 41,879 ratings | gone | id1272049393
- 2012 to 2021 | Dark Sky Weather | 276,271 ratings | gone | id517329357

A few of these rows were let through although they lean on a brand or on friends (TV Time, Google Play Music, Never Have I Ever); they are here for their numbers and were not taken further.

## What the whole source shows

- Of 15,425 apps with 450 ratings or more (50 in the 2017 set), 3,910 (25 %) are gone from the United States store in December 2026 and another 1,788 (12 %) have stood still for four years. (v)
- The most rated of the dead belong to channels, banks, telephone companies and shops. The well-loved small ones are mostly photo effects, voice toys, sleep sounds and children's play, and nearly all of those have living copies. (i, from reading about 7,200 names)
- A striking family: apps that promise a sense the phone did not have. Lie detector (100,051 ratings, 2010), night vision (23,121, 2010; 16,897, 2017), a thermometer (41,879, 2017), ghost detectors (9,560; 4,699), dog translators (6,160; 5,697; 3,434). They were fakes or jokes, and people came in tens of thousands. The useful question is which of these promises has become possible. One has: the thermometer. (counts v, rest i)

## Second look

1. Room thermometer: below, kept.
2. The song that falls silent while you go on singing, to see whether you are still in time when it returns. Sign: Don't Forget The Lyrics, 1,462 ratings in one year (2021), gone. Groove Trainer, a browser add-on, does exactly this on any video: random silence, then back, "so that you are perfectly in sync when the music comes back". 12 users, no ratings, July 2025. (v) https://chromewebstore.google.com/detail/groove-trainer/mmiingdndmgbcfiagocmoifdjnebheln Dropped: exists, unused, no named cause.
3. Weav Run, music that remakes itself to your step: 4,053 ratings, 2016 to 2021, gone. No account of its end found in one search. Close to X22 in the judged list. Dropped.
4. Spotify Stations, a radio that starts by itself: 31,639 ratings, closed 16 May 2022 (r). Close to the radio already judged. Dropped.
5. I Am T-Pain 2.0: 32,650 ratings (2017 set), gone. The wish is served today: Volmix 16,490 ratings. (v) Dropped.
6. HISTORY Here and Texas Historical Marker Guide: 685 and 786. Many guides do it now: VoiceMap 3,476, ExploreHere 814. (v) Dropped.
7. Strange Rain: 394 ratings at 2.99 dollars, 2010 to 2013, gone. Other rain apps have thousands of ratings. The maker's account of the end was not found. Dropped: a work of art, not a tool.
8. Tone Deaf Test: 761 ratings, standing still since 2016 and still there with 970; Tone, a trainer, has 10,434. (v) Dropped.
Not looked up further: Groovebook (13,446), Hyperlapse (2,123), Pacemaker (13,344), Fyuse (4,126), Dark Sky (276,271). These were bought, folded into larger products or depended on another firm's music (from general knowledge, not checked here).

## Candidate: The phone that listens for the temperature (tried but failed)

**What it is.** Put the phone down in any room; it makes one short sound and tells you how warm the air really is, there and then. It hears how fast sound travels between its own speaker and its own microphones, and sound travels faster in warm air.

**Wanting.**
- Snapshot A: Real Thermometer 41,879 ratings between August 2017 and October 2021, last changed April 2019, now gone. (v)
- iPhone today: HD Thermometer 13,215 ratings in the United States; Thermometer++ 7,346 there and 15,170 in Germany; a digital thermometer 9,178 in Japan; Indoor Thermometer, first out September 2025, already 3,449. (v) They show the weather outside, or a guess.
- Android today, read on Google's pages 27 December 2026: Thermometer++ Room Temperature 10M+ installs and 238,000 reviews; Thermometer Indoor & Outdoor 10M+ and 22,100, average 3.0; two at 5M+; six at 1M+. (v) Added up, about 38 million installs at the least for apps that promise a room's temperature, one person often counted more than once. (i)
- The makers say themselves that it is not a measurement: "the only way to accurately measure the ambient temperature is when you start Thermometer app right after you wake your device that has been sitting on stand-by for at least an hour." (v, com.bti.tempMeter) "Our indoor reading is an estimate, not a direct measurement." (v, answer of the maker of com.roomthermometer.interior, 25 November 2026)
- People: "Uses AI to guess at indoor temp, which is pointless. I was trying to get the temperature of an unheated building" (Ross Ferkett, 24 November 2026, 12 found it helpful). "I love the idea of an app that can read the room temperature, but this one simply cannot do it" (Jason Kindler, 7 January 2022). "Imaginary reading. Is never correct by several degrees when testing the indoor thermometer. It is a joke." (rethomps1, 21 December 2026) "It showed the temperature in the room that I was in at 85°F. Which is at least 20° above" (GregginSF, 30 December 2025). "Use it daily. Great app. Would pay $50 a year for ad free" (Granger McGregor, 4 December 2026). (v)
- What this does not show: nobody was found asking for a measurement by sound. Installs are not use. Many come for the weather outside or for fever. And very many are content with the guess: averages of 4.2 to 4.6.

**Who tried.**
- Ondo - Thermometer, by Simon and Andy Barnard, father and son, SCB Associates, Kenilworth, England. Out 4 February 2019, last changed 30 March 2019, 1.99 dollars, 13 ratings with an average of 1.9 in October 2021. (v, snapshot A) Gone from the United States and British stores; the website still stands. (v)
- Sound Thermometer PRO, by Aexol, 23 November 2020, 0.99 dollars, no rating, gone. (v, snapshot A) Its page could not be opened, so how it measured is not known.
- Samsung built a real air thermometer into the Galaxy S4 (2013) and left it out of the S5 (r, a comment on Hacker News of 29 October 2015 says it was to make the phone waterproof; the forum pages could not be opened).
- AcuTe, Nanyang Technological University and Huazhong University, 2020: first with a single phone, with program text on GitHub, 14 stars, last touched August 2021. No product found. (v)

**What held it back.** Ondo needed a wired headset, an old bank card and four elastic bands to hold the earpiece at a fixed distance, and a first setting at a known temperature. Its own help page: "Even a very small movement will change the temperature reading. Consider securing the microphone and earpiece using some blu tack or modelling clay." (v, https://www.ondo.app/support) The makers have not said why they stopped; that the rig sank it is an inference from their help page and the average of 1.9.

**What is different.**
- No rig: AcuTe measures between the parts of one phone, whose distance cannot shift. Median error 0.3 °C, or 0.6 °C with loud noise around, by the abstracts of the papers of 2020 and 2021. (v for the abstracts; the papers themselves were not open and were not read)
- The sound can be turned into a soft hiss in place of a chirp. (v, abstract)
- The first setting remains: AcuTe's own guide says the distance "should be calibrated at known temperature". (v) A way out that nobody has tested: a phone that has lain untouched all night is as warm as the room, and Android tells apps the battery's temperature. The app could set itself once, that night, and afterwards measure in a second with a warm phone. (i) Or one table for each model of phone: a difference of 0.1 mm in 150 mm makes about 0.4 °C. (i, own sum)
- Honest: the method has been public for six years and nobody made it into a product.

**What the two papers that were read do not show.**
- Cai and others, SST, 2020: two devices in a straight line, median error 0.6 °C on phones, tried in a car between 9 and 30 °C, four volunteers. It says of a single phone: "The answer is no" - weaker signal, half the distance, about 1 °C. AcuTe came later from the same group and claims to have solved it. (v)
- Guo, Mtemp, thesis, Massachusetts 2021: a single Galaxy S9+, median 1.2 °C, but with a reflector moved by a small robot in an incubator; over 4 °C when the volume is low. "It can still be a difficult task for common users." (v)
- None tried phones in cases, hands, wind, or recent iPhones. Whether an iPhone gives an app the raw sound of two microphones was not checked.

**Does it exist?** Searched: Apple's store in English, German and Japanese (acoustic thermometer, sonic thermometer, thermometer uses sound, Raumtemperatur messen, 室温計); Google's store with five wordings in three languages, 28 descriptions read by script for the words sound, microphone, speaker, acoustic: none; the web in English and Chinese; GitHub. No living app that measures by sound. Several of the searches of Apple's interface came back empty and could not be repeated, the Chinese and French ones among them. (v) An assistant in a chat window cannot do it: it has no sensor. (i)

**The best argument against it.** Millions already have a free app that guesses well enough for them, and those who care buy a thermometer for a few euros. If the phone is off by two degrees in a case or on a sofa, it joins the pile of fakes in people's eyes. Many speakers and microphones differ, so it means measuring phone model after phone model. The university has filed for a patent and licenses the method. And it is useful more than it is exciting: after the first week of trying the fridge, the car and the window it may be opened only on very hot and very cold days.

## What refused

- The shared page reader answered once; the other nine attempts met the hourly limit: the MacRumors thread of lost apps, Gizmodo's list, Apple's forum thread on room temperature, an Android forum on the Galaxy S5. So the lists of apps lost in 2017 were not read; the set of July 2017 with the makers' own texts stood in for them (1,107 rows gone, all skimmed by script and most read by eye).
- AppSpy refused (Sound Thermometer PRO). The Wayback Machine answered "too many requests".
- Apple's search interface returned nothing for about a third of the questions.
