# Wave five: place, nearness and maps in 2025 and 2026 (the researcher, 27 December 2026)

Tags: verified (the source was opened and says so), reported (a secondary source says so), inference (own reasoning).
Lists and downloads are in a scratchpad, not in the repository.

## 1. The register

What was read, all on the makers' own pages on 27 December 2026 (verified unless marked):
- Apple: the "updates" pages of Core Location (3 rows, none after June 2024), MapKit (8), Core Motion (8, none after September 2024), WeatherKit (about 15), ARKit (24), HealthKit (about 22); the framework pages of Nearby Interaction, Core Bluetooth, Wi-Fi Aware, AccessorySetupKit; the release notes of iOS 26 (241 rows, 25 on this field) and iOS 27 (296 rows, 20 on this field); "What's new in iOS 27" (whole page: it names nothing on place).
- Android: the feature pages of 16 and 17, the page on ranging between devices, the page on constrained satellite networks, the release lists of core-uwb and Health Connect, the Google Play services list from 2023 to December 2026 (about 3,600 lines, searched by word for place and nearness).
- Google Maps: release notes of Android SDK, iOS SDK, Places, Map Tiles, Routes, Weather. ARCore 1.48 to 1.58.
- Open data: Overture (36 monthly releases listed, the last three read), GTFS schedule and live revision lists (all rows of 2024 to 2026), Transitous sources, Mapterhorn sources, Panoramax programming page, Earth Engine catalogue and release notes, satellite embedding page.
- Rows in these registers: about 900. Looked at: about 900 by eye or by word search; written down: 66.
- Could not open: the session list of Apple's conference of 2026 (the page came without its list), Apple's page on positioning by fixed anchors (404), the joint Google Maps release list (404), Street View release notes (404), Panoramax's own statistics page (empty without a browser).

### Nearness between devices
1. Jun 2026, iOS 27, Channel Sounding in Core Bluetooth: metres to a Bluetooth 6.3 accessory. iPhone 17 or later only. "the system restricts Channel Sounding sessions to AccessorySetupKit-paired devices", so not to any earphone or stranger's phone. (verified)
2. Jun 2026, iOS 27, Channel Sounding in Nearby Interaction: the same plus a left-right angle when the camera helps. (verified)
3. Jun 2025, Android 16, RangingManager: one interface for distance and angle by Bluetooth channel sounding, Bluetooth strength, ultra-wideband, Wi-Fi round trip. (verified)
4. Android 16: distance to Wi-Fi 6 access points with protection (802.11az). Which floor of a building, if the building's points support it. (verified)
5. 2026, Android 17: Wi-Fi Proximity Detection as a further way of ranging. (verified)
6. 2026, Android 17: position indoors from fixed ultra-wideband anchors, also in the background with the location permission. Needs anchors in the building. (verified)
7. iOS: the same with Apple's phones ("Use anchor devices to improve the accuracy of indoor positioning"). Needs anchors. (verified, summary line only)
8. Android: background ranging only by ultra-wideband and only on supported devices. (verified, a limit)
9. Aug 2026, Play services 19.4.0: precision finding in the nearby ultra-wideband interface. (verified)
10. 9 Sep 2026, core-uwb: "odometry-based sensor fusion, which provides software angle-of-arrival estimation": a phone without the special aerials gets a direction by being walked about. (verified)
11. Dec 2025, core-uwb: reasons for a failed ranging. (verified)
12. iOS 17 and later: extended distance between two second-generation chips (iPhone 15, Watch Series 9 and later), good to about 50 m; own phone and own watch count as two devices. iPhone to watch gives distance on the watch, distance and direction on the phone. (verified; older than two years)
13. Jun 2025, iOS 26, Wi-Fi Aware: fast link between phones with no network, iPhone 12 and later. (verified)
14. Jun 2025, iOS 26: Bluetooth work goes on in the background while a Live Activity shows. (verified)
15. Jun 2025, watchOS 26: a watch app reaches an accessory set up on the phone. (verified)
16. Jun 2026, AccessorySetupKit: customised picker for discovered things. (verified)
17. 2026, Android 17: handing an activity on to the owner's other nearby device. (verified)
18. Nearby Connections, Play services 19.5.0 and 19.5.1, Aug and Sep 2026: removals and repairs. (verified)

### Satellite
19. Android: any app may opt in to constrained satellite networks; it must be frugal; video is unsuited. (verified)
20. Android 17: further rules for constrained satellite networks. (verified)
21. Galileo high-accuracy service and signed signal. (memory only, not read; no phone interface found)

### Place, address, map
22. Jun 2025, MapKit: geocoding requests, an address object, short and full forms of a place name. (verified)
23. Jun 2025, MapKit: cycling routes and times for any app. (verified)
24. Jun 2024, MapKit: an identifier that follows a place for its lifetime. (verified)
25. Jun 2024, MapKit: search for physical features and landmarks. (verified)
26. Jun 2024, Core Location: diagnosis of why no position comes. (verified)
27. 2026, iOS 27: place descriptions pass between apps through intents (PlaceDescriptorEntity). (verified)
28. iOS 26: navigation app may be the owner's choice, shown in iOS 27 suggestions. (verified in part)
29. 2026, Android 17: a one-session precise location button. (verified by another note of this wave)
30. Places: entrances and road-side points of a place. Which door, not which building. (verified)
31. Places: the station object, with agencies and lines. (verified)
32. Places: businesses that will open in the future, and the opening date. (verified)
33. Places: where a moved shop went. (verified)
34. Places: 180 new kinds of place. (verified)
35. Places: summaries of reviews and of a neighbourhood, India, US, UK, Japan. (verified)
36. Places: addressDescriptor, "relational information about a place's location, including nearby landmarks", in India, experimental elsewhere. (verified)
37. Map Tiles: photorealistic 3D root requests went from 300 to 10,000 a day and "significantly increased" again. (verified)
38. Map Tiles: separate, larger allowance for Street View tiles, Feb to Mar 2026. (verified)
39. Aug 2026, Maps 3D for Android (play-services-maps3d 0.2.2), with camera height modes. (verified)
40. Nov 2025 and Jan 2026, Maps for iOS and Android: public transport layer. (verified)
41. Weather: one interface since Apr 2025, alerts Nov 2025, forecast by the minute (experimental) 2026. (verified)
42. Routes: route tokens keep to the planned route. (verified)
43. ARCore 1.48 to 1.58: nothing new for place; depth in metres in 1.56. (verified)
44. iOS 27, ARKit: tracks a known object as it moves (trackingObjects). (verified)
45. Jun 2025, ARKit: names of surfaces are the same for planes, meshes and rooms. (verified)

### Open data that became good
46. 16 Dec 2026, Overture: 99.0 million places, monthly, free to download. (verified)
47. 18 Nov 2026, Overture: 10.3 million more buildings in a month. (verified)
48. Overture: lasting identifiers for buildings and places, with a registry. (verified)
49. Mapterhorn: free terrain tiles, 30 m for the globe, 0.25 to 2 m for much of Europe, Canada, Australia and more. (verified)
50. Mapterhorn: free picture tiles from above. (verified)
51. Transitous: one free interface to timetables and live times of many countries, built on open feeds; answers without a key. For open-source and non-commercial use (reported by an earlier note). (verified that it answers)
52. GTFS live, Aug 2026: pictures in service alerts. (verified)
53. GTFS live, Jun 2026: a trouble's own period apart from the period of its notice; cause "special event". (verified)
54. GTFS live, 2024 to 2025: detours as they happen (trip modifications), new and replacement trips. (verified)
55. GTFS, Apr 2026: safe durations for on-demand trips. (verified)
56. GTFS, 2025: cars allowed, station access, who may ride at which fare, pay by bank card. (verified)
57. Panoramax: open street pictures with a search by place and time, no key. (verified)
58. 2025, Google satellite embedding: every 10-metre square of land described by 64 numbers a year, 2017 to 2024, free licence. (verified; licence and files checked below)
59. 2026, custom satellite embeddings, samples. (verified)
60. Global building heights: open buildings over time (2024), GlobalBuildingAtlas (2025). (first verified, second reported)
61. Canopy heights and tree cover, several sets 2025 to 2026. (verified)
62. Surface water every few days from Sentinel and Landsat (OPERA). (verified)

### How the owner moves
63. HealthKit, Jun 2025: a workout with live measures on the phone alone. (verified)
64. Core Motion, Jun 2024: the activity and motion of the earphones, also on the watch. (verified)
65. Health Connect 2025 to 2026: activity intensity, richer exercise parts, past and background reading. (verified)
66. Gait, stairs, steadiness: no new row in Apple's or Google's lists of 2025 and 2026. Walking steadiness is from 2021. (verified as an absence in the pages above)

**What the register says as a whole** (inference): distance between devices is only sold to people who own two suitable devices or an accessory; indoor position needs somebody else's anchors; satellite helps only out of coverage. The part that really changed for one person with one phone is the open data: land, buildings and vehicles, described everywhere and free.

## 2. Ideas written before sieving (one line each; row numbers in brackets)

Nearness (1 to 12)
1. The radio in the kitchen grows as you walk away and shrinks as you come back, so it is as loud at your ear everywhere (own phone and own watch).
2. Warmer, colder: hide the old phone, the child finds it by heartbeat in the hand.
3. A tape measure between your two hands: "it was this big". (accuracy about 10 cm: no)
4. An instrument played by the distance between wrist and phone.
5. The suitcase that taps your wrist when it moves without you.
6. The camera that fires when you have stopped moving at the right distance.
7. The phone left on the pan: leave the kitchen and your wrist knows.
8. The floor you are on, said by the building's Wi-Fi.
Satellite (19, 20)
9. One line of your book, fetched each evening where there is no network.
10. A postcard from nowhere: one small picture sent by satellite at the top.
Addresses and doors (22 to 36)
11. Which door: the last fifty metres shown before you leave.
12. New in your street: what opens next month within ten minutes' walk.
13. Where did my bakery go: the moved shop.
14. The street where two of your days crossed.
15. Your town's shops as they turn over: what each window was before.
Land and pictures in three dimensions (37 to 39, 49, 50)
16. Stand taller: lift the phone and the view rises above the roofs, in the direction you face.
17. What is behind that hill.
18. The farthest thing you can see from this window, with its name and its distance.
19. Take the stairs of your own tower: your day's climbing, seen as a view from that height.
20. The model village of where you live, with the real buses, trains, planes, boats, rain and light, on the television.
21. Your childhood street as the same living model, at its present hour.
22. The place you will be on holiday, alive on the shelf for the weeks before.
23. Where she is: the little town of somebody far away, in her light and her weather, on your kitchen shelf.
24. Your bus comes round the corner of the model a minute before it comes round the real one.
Open data of places and vehicles (46 to 57)
25. Take the next bus, whatever it is: the phone tells you when to get off and gets you home by six.
26. What went past the window: train, plane, boat, named.
27. What is that smell: what lies upwind of you at this minute.
28. Good smells: bakeries, roasters and limes upwind of your walk, now.
29. The tunnel is coming: say goodbye, forty seconds.
30. Your message sends itself in the gap between two tunnels.
31. The rain that fell on you on Monday: where it is now on its way to the sea.
32. Invisible lines: you have just crossed the watershed.
33. The side of the bus with the sea.
34. A detour as an outing: what the changed route passes today.
35. The last bus as a bedtime story: which vehicle is alone on the road in your town now.
Land described by numbers (58 to 62)
36. Somewhere like that, but near: touch a place in your own holiday photos and get the spots within an hour of home that are most like it.
37. The twin of your street on another continent.
38. The place near you that is least like everything you know.
39. The field that changed: what in your surroundings is not what it was seven years ago.
40. The lake is back: water that came and went near you this month.
41. The walk with the tallest trees.
How the owner moves (12, 63 to 66)
42. A page that stays still on a shaking bus.
43. A voice message that waits while you are on the stairs.
44. The phone that knows by the walk that it is not in your pocket.
45. Street stones: the ground as your steps feel it, drawn as a line.

## 3. Sieve

- Already in the project's record: 9 to 12 of the "way back" kind (X17), B19 and B43 near 26, X22 near 29, "invisible borders" (the car notes), the model village (one line in the play notes: "not searched"), smell with the wind (live-facts notes: "needs local complaint data", "not searched").
- 1 to 8: two devices of one maker, small gain. Rows 1, 2 and 8 forbid the rest: only accessories paired through the system, and in the background only ultra-wideband. Dropped.
- 11 to 13: the makers of the maps do them. 12 and 13 are one question to an assistant.
- 25: secret walks and days out exist by the dozen (record of an earlier note: Wherewalk, tocotoco, MysteryHike; Randonautica 13,796 US ratings). The live bus is a new turn on it, but it needs a free afternoon and a town with buses.
- 27: wind and places are free now, but nothing can check the answer.
- 31: one evening. River Runner did the path; the slow version is prettier than it is wanted.
- 36: see below. 20 (with 21 to 24): see below.

## 4. Trying to prove that the best four exist

Searches: 20 web searches (English, German, Japanese, French). Apple's store search answered about ten questions and then refused; its look-up by number still answered. GitHub's search answered; reading single repositories was not open to this session, and was left alone. Google's store was only seen through web search.

### A. The model village of where you live (idea 20 to 24): exists, in two halves, both new
What people want, counted (verified on the pages named):
- isometric.nyc, a hand-guided toy map of New York: 1,325 points and 241 comments on Hacker News, 22 Jan 2026.
- isometriccities.com, read 27 Dec 2026: "157 maps · 117 cities · 45 countries", each made by a person for a town, almost all since that January. A comment of mid November 2026 gives the same page as "98 maps". So people build their own town by hand, at the cost of nights and model fees.
- Small San Francisco (Nov 2026, 386 points): real buses, trains, boats, planes, sun and fog; "Any Muni stop can become a departures board you put up on a TV or an old iPad"; an iPhone app promised. London trains in 3D (Jul 2026, 156 points; "I had it open on my desktop for most of the day"). Helsinki (Dec 2026, 158). Tokyo (392 points in 2019, 628 in 2022, 292 in 2023). Asked for in the comments: "I love it, and I want it for my city, and hell the whole world!"; "Is there an Apple TV app available"; "Do you think you'd ever do it with other cities??"
- Miniatur Wunderland, Hamburg: 1,594,016 visitors in 2024, 25 millionth on 7 Mar 2025 (maker's press page).
What this does not show: Hacker News is not the public, points are one click, a visit is not a habit, and the word "slop" is frequent in the San Francisco comments.
What exists:
- **Littlehood** (Mac, 8 Nov 2026, 0 US ratings on 27 Dec 2026; 14.99 dollars a year) "turns any address on Earth into a living, isometric pixel-art wallpaper", with the real sun and "the real weather where your place is". Store page: "Live trains and ships in Finland and Norway, from open data." People and cars are invented. **Littlehood Walk** (iPhone, same day, 0 ratings). (verified)
- **Tracé** (4 Dec 2026, 7 US ratings): real or timetable vehicles on a 3D map in "over 600 cities", as a bus app. (verified)
- Earth Marquee (24 Nov 2026): buildings and weather for the whole Earth, invented traffic, sells advertising walls. DayCity, Atlantis AI (37 US ratings), ClimeArt (2): a painted town with the weather. TRAVIC (Freiburg): vehicles of the world on a flat map since 2014; today "currently doing maintenance work". Google's Immersive View shows weather and modelled traffic (from memory).
- Not found: any address on Earth with its real vehicles; nothing at all of the kind for a television outside San Francisco.
Can it be built? Own test, 27 Dec 2026, about 05:30 UTC: one request each to the open interface Transitous for the vehicles in a box of about 3 km round 18 places over two minutes. All 18 answered. Moving with live times: Berlin 63 of 73, Lyon 55 of 87, Lisbon 17 of 23, Boston 31 of 39, Warsaw 102 of 182, Sydney 173 of 218, Istanbul 10 of 65, Leeds 3 of 25, a village in Bavaria 3 of 18. Timetable only: Osaka 70, Seoul 814, Jakarta 544, Nairobi 280, Mumbai 10, Sao Paulo 5, Denver suburb 2; Mexico City 1. (verified, own measurement) Its policy: "Your project is open-source", "Your project is not commercial"; and "we will not add vibecoded apps". (verified)
Verdict: the strict rule of the project is against it: Littlehood does it for any address and lacks only the true vehicles outside two countries. Its maker can add them in a week. It is seven weeks old, so its silence says nothing yet.

### B. Somewhere like that, but near (idea 36): the core exists as a map for the curious; the use does not
- **Similar Earth** (similar.earth, May 2026, 2 stars): drop a pin, get a heat map of the whole Earth. Vineyards, mangroves, avocado farms. Nothing seen on days out, own photos or home. (verified from the maker's post; the page itself shows only its title to a reader)
- Other tools on the same data for land work: VectorScope (8 stars, Aug 2025), AlphaEarthSimilarity (0). Google's own tutorial shows the search. (verified)
- Spot Scout (2026): describe in words the kind of place, it reads terrain. Nearest in spirit. No use figure. (verified page)
- Photo apps in quantity say where a picture was taken, or sell a flight there; none found that says where the like of it lies near you. Searched in English, German, Japanese.
- A general assistant names the famous pairs that magazines name. It does not know the unnamed pond 47 km away, and has no way to measure likeness. (inference)
- By hand: "looks like abroad, but is here" is a standing kind of article: ADAC's Pincamp "doubles in Germany", Stuttgarter Zeitung, Volksstimme, web.de; JAL and Rurubu in Japan. (reported, titles in search results)
- Expedia's "dupes" (Nov 2023): flight searches for the five top places on its own list more than doubled in a year; the survey of 20,000 people did not ask about it. A seller's figure about cheaper cities, not about landscape. (verified)
Own test, 27 Dec 2026 (verified, own measurement). Free files, CC-BY 4.0, years 2017 to 2025, read directly from the open copy at Source Cooperative. A 160-metre grid, the average of 3 by 3 squares, year 2024. 12 files, 99 MB and 23 seconds for everything within 95 km of London; 9 files, 104 MB and 16 seconds for 80 km round Munich. Likeness from 0 to 1, best three at least 8 km apart:
| Loved place | Near London | Near Munich |
|---|---|---|
| Wilseder Berg, Lueneburg Heath | 0.96 Crowthorne, 0.96 Pirbright, 0.95 Chobham: the Surrey heaths, right | 0.85 Siegenburg |
| Lake Bled, shore | 0.86 gravel pits near Reading | 0.97 Starnberger See, 0.97 Tegernsee, 0.97 Kochelsee: right |
| Black Forest woods, Feldberg | 0.58: nothing | 0.95 Jachenau, Unterammergau, Kreuth: right |
| Camargue marsh | 0.88 Hoo, 0.88 Chichester harbour, 0.85 Paglesham: Thames and south-coast marsh, right | 0.72: nothing |
| Plitvice | 0.77 Chiltern woods | 0.95 Isar at Baierbrunn, 0.93 Murnau: plausible |
| Val d'Orcia | 0.76 chalk downs of north Hampshire: plausible | 0.79 |
| Douro vineyards | 0.56: nothing | 0.61: nothing |
| Etretat cliffs | 0.98 plain fields in Sussex and Kent: **wrong**, the grid saw the field behind the cliff | 0.86 fields |
So it finds land cover well, it knows when there is nothing ("0.56"), and it is blind to a cliff, a view, a quiet, and to whether one may go in: Pirbright and part of Crowthorne are army land (from memory). It would need the shape of the ground (Mapterhorn) and paths (OpenStreetMap). "Right" is judged from the names on the map and from memory of the areas, not by anyone who stood there.

### C. What is that smell (27)
Smell Pittsburgh (2016, 23 US ratings) and Smell MyCity (8) collect reports. News of whole towns asking is steady (Chicago suburbs, Tulsa March 2026, Calgary, San Francisco: titles only, reported). No product found that looks upwind. Dropped: it would name a guess that nobody can check, a few times a year, and an earlier note judged the same.

### D. Stand taller (16)
Not found under that description in one search; aerial views with a phone exist in quantity as sample code and apps. Needs Google's paid tiles; one evening's delight. Dropped. E. The tunnel is coming (29): not found in one German search, but the networks are closing the gaps in the tunnels, and the use is small. Dropped.

## 5. What to hand back
1. Somewhere like that, but near. The best argument against it: likeness of land is not likeness of a day; people loved the lake because they were on holiday. It is a weekend thing at most, and a similar map with the whole Earth in it has two stars.
2. The model village with the true vehicles: strongest proof of wanting that this researcher met, and weakest claim to be new.
No "tried but failed" candidate: none with a named cause was found in this field.
