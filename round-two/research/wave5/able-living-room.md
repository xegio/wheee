# What became possible in the living room and the home, 2025 and 2026

Notes by the researcher, wave five, 27 December 2026. Tags: verified (I opened the source and it says so), reported (second hand), inference (my own reasoning).

## 1. The registers, and how much of them I saw

- Google's Home interfaces, Android release notes, January 2025 to 4 December 2026: about 40 dated entries, all read. Verified, https://developers.home.google.com/apis/release-notes
- Home Assistant monthly releases 2026.1 to 2026.12: twelve posts; every heading read, the lines about television, infrared, vacuum, camera, meter and matter read, the rest not. Twelve posts of 2025 seen as titles only. Verified, https://www.home-assistant.io/blog/categories/release-notes/
- The common standard for home devices: release posts of 1.5 (20 November 2025) and 1.6 (17 June 2026). 1.5 read whole; of 1.6 a member company's description read. Verified.
- Samsung's home platform release notes 2025 and 2026: about 45 dated entries, all read. Mostly testing and certification. Verified, https://developer.smartthings.com/docs/release-notes
- Google's casting interface, release notes 2025 and 2026: about 12 entries read. Verified, https://developers.google.com/cast/docs/release-notes
- Roku system notes 14.5 to 16.1: headings and summaries of 9 releases read. Verified.
- Apple television 26 and 27 release notes: "New Features" headings; plus 7 per-framework update pages (home, energy, game controller, playback, group activities, screen capture, music recognition). Verified. Several stop at June 2024.
- Amazon's talking assistant, developer post of 23 July 2026: read. Verified.
- Not opened: LG's television release notes (404), Samsung's television "what's new" (404), Android television release notes (404), Amazon's television system notes (404), Nintendo's developer notes (closed), Hue's reference (sign-in).

Correction to the reading log: the page logged as "Get Clear TV Dialogue at Night without Waking the Apartment" is really titled "Hear the Whisper Without Waking the House: Four Fixes for TV Dialogue".

## 2. The rows

Form: date | name | what it lets a program do | limit. Verified at the maker's page unless marked. Rows 1 to 31 are Google's Home interfaces for Android, https://developers.home.google.com/apis/release-notes.

1. Jan 2025 | Streaming interface | a program is told when homes, rooms, devices are added or changed | consent per home
2. Jan 2025 | Batching (experimental) | many lamps or plugs told at one instant | same
3. Mar 2025 | Dates in automations | rules between dates | same
4. Apr 2025 | Entity filters | a rule picks devices by itself ("all lamps in this room") | same
5. May 2025 | Repeating events by clock and by sun | rules on sunrise, sunset, hour | same
6. May 2025 | Rename devices and rooms | same
7. May 2025 | Announced: camera history, written descriptions of what a camera saw, search in them | https://developers.googleblog.com/en/bringing-gemini-intelligence-to-google-home-apis | announced for developers; in the camera guide of Dec 2026 I found live view, snapshots, sound triggers and settings, and no way to read the descriptions
8. Jun 2025 | Wall buttons start things (SyntheticSwitch) | same
9. Jul 2025 | Rules that run a set number of times, then end | same
10. Sep 2025 | Cameras: live picture, two-way talk, start and stop recording | same
11. Sep 2025 | Rich parameters in rules | same
12. Oct 2025 | Find and switch on a hub by program | same
13. Dec 2025 | Weather as a trigger or condition | same
14. Dec 2025 | Camera settings: night view, sensitivity, chime | same
15. Dec 2025 | Use without a hub | taken away again March 2026
16. Feb 2026 | Some rules run inside the home | by device and hub
17. Feb 2026 | Doorbell chime themes | Google's own bells
18. Feb 2026 | Own values stored with a device | same
19. Feb 2026 | A program can ask which kinds of device it was granted | same
20. Mar 2026 | Camera's connection state | same
21. Apr 2026 | Suggested automations | same
22. Apr 2026 | Zones in the camera picture | same
23. Apr 2026 | Camera sound triggers: dog bark, glass, person talking, smoke alarm | camera or doorbell needed, https://developers.home.google.com/apis/android/device/camera
24. May 2026 | Doorbell quick replies, visitor announcements | same
25. Jun 2026 | Still pictures from cameras | live ones are slow and use battery
26. Aug 2026 | The whole Android kit leaves beta | "GA quality"; Play services 26.28 or later
27. Aug 2026 | If and else, computed values in rules | same
28. Sep 2026 | A home server for personal agents | user turns it on
29. Oct 2026 | Curves of light through the day | brightness and warmth only
30. Oct 2026 | A group of lamps as one | same
31. Nov 2026 | Group commands inside the home without the internet | through a hub
32. Dec 2026 | Television type with LevelControl (volume), playback, app launch, channel | optional for the maker, https://developers.home.google.com/apis/android/supported-device-types
33. Dec 2026 | Speaker type with volume and playback | same page
34. Dec 2026 | Vacuum type with ServiceArea (named rooms) | names and start, not the drawn map
35. Dec 2026 | Occupancy sensor type | needs the sensor
36. Nov 2025 | Common standard 1.5: cameras | https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/
37. Nov 2025 | 1.5: one way for blinds, gates, garage doors with exact position
38. Nov 2025 | 1.5: soil sensors
39. Nov 2025 | 1.5: price, tariff and carbon of the current, live and forecast | power companies must supply it
40. Nov 2025 | 1.5: meters that report history
41. Nov 2025 | 1.5: large messages, so pictures
42. Jun 2026 | 1.6: ambient sensing: 10 activities, 12 kinds of object, 21 sounds (tap running, clapping, cough) | "provisional status", so nothing on sale can be certified, https://research.samsung.com/blog/CSA-Matter-1-6-Release-Ambient-Sensing-More-Intuitive-Setup-Multi-Ecosystem-Experiences-and-Context-Driven-Control
43. Jun 2026 | 1.6: up to ten sensed things in one event | provisional
44. Jun 2026 | 1.6: set-up by touch, sharing between makers' systems | reported
45. Jan 2026 | Samsung: routines handed over by a link | for certified partners, https://developer.smartthings.com/docs/release-notes
46. Jun 2026 | Samsung: access by user consent, events pushed; paid access is coming | same
47. Mar 2026 | Home Assistant: send a vacuum to a room | https://www.home-assistant.io/blog/2026/03/04/release-20263/
48. Mar 2026 | Home Assistant: wake word on an Android phone | experimental
49. Apr 2026 | Home Assistant: infrared out, as a common layer | needs a small sender
50. May 2026 | the same for radio remotes
51. Jun 2026 | infrared in: hears any old remote | needs a receiver, https://www.home-assistant.io/blog/2026/06/03/release-20266/
52. Sep 2026 | why a thing changed, not only that it did
53. Sep 2026 | golden hour and blue hour as triggers
54. Sep 2026 | LG television: picture off, sound on
55. Oct 2026 | outside assistants connect in one click
56. Nov 2026 | Marketplace of add-ons inside it | https://www.home-assistant.io/blog/2026/11/04/release-202611/
57. Nov 2026 | cameras of the common standard; talk through cameras (preview)
58. Nov 2026 | switches without batteries
59. Dec 2026 | say something to one room or one floor | https://www.home-assistant.io/blog/2026/12/02/release-202612/
60. Roku 14.1 | the owner must set "Control by mobile apps" to "Enabled" before an app may press keys | a new hurdle, https://developer.roku.com/docs/developer-program/dev-tools/external-control-api.md
61. Roku 15.0 | an app can ask whether the player steers the television's volume
62. Roku 16.0 | open connections both ways between a channel and a server
63. Roku 16.1 | an app on the network can READ the volume, 0 to 100, for each output | 16.1 is still with testers under secrecy, says the release page
64. Oct 2025 | Google casting: suggests the device you probably mean | Android 14 and later, https://developers.google.com/cast/docs/release-notes
65. Jul 2026 | casting wakes a sleeping television | some devices
66. Jul 2026 | Amazon's assistant: makers of devices and services may bring their own tools | brands, not a home developer; no way found to hear the room, https://developer.amazon.com/alexaplus/blogs/2026/07/alexa-plus-new-ways-to-build-experiences
67. Jun 2026 | Apple's home app writes descriptions of camera recordings | storage plan of 2 TB or more, not offered to other apps
68. Jun 2026 | Apple: power data of cars and heating appears in the home app | with an entitlement
69. Sep 2026 | Apple: which camera faces the way the screen faces | -
70. Jun 2026 | Apple: distance to an accessory by Bluetooth | session title only, not opened
71. 2026 | Samsung televisions: Microphone, VoiceInteraction and MachineLearning interfaces listed | when they came is not shown; which sets have them not checked
72. 2025 and 2026 | Movement in the home from the radio of the router: Comcast | reported by several; no outside developer's way in was found

What the rows say together (inference). The new doors are for steering, not for sensing. An ordinary app may now move the volume, lamps, plugs, blinds and vacuum of very many homes after one consent, on Android since August 2026 without the word "beta". What the home senses (descriptions, radio motion, the vacuum's drawn map) mostly stays with the maker. So a new idea for outsiders must bring its own sense, and the sense everybody owns is the phone's microphone, or two of them.

## 3. Ideas, one line each

From volume and playback of the television (32, 33, 60 to 63):
1. The television stays quiet where somebody sleeps: a second phone listens there and keeps the volume just too low to be heard in that room.
2. Hear your own evening as the bedroom hears it: ten seconds, live, through the wall.
3. Soft rain in the bedroom that swells only when the television bangs.
4. The film waits while you talk and goes back one sentence.
5. Stand up and it stops, sit down and it goes on, told by the phone in the pocket.
6. Knock on the table: once for pause, twice for quieter.
7. The advert sinks to a whisper on any set.
8. You snore and the set fades over twenty minutes instead of stopping with a jolt.
9. A tap on the wrist thirty seconds before the scene you do not want to watch in this company.
10. The same tap five seconds before a fright.
11. The lowest volume at which you still catch every word tonight.
12. The match grows louder only when something happens.
From lamps (2, 4, 5, 29, 30, 31):
13. Blow the lamp out like a candle.
14. Strike a match by the phone and the lamp catches, flickers and settles.
15. The lamp is alive: curious when you come in, drowsy late, startled by a slammed door.
16. A cloud passes over the room on each full hour, so that the evening has a shape.
17. The clouds outside pass over a windowless room too.
18. The light of another place, now: your childhood town's dusk in your lamps.
19. The house goes dark behind you at walking pace.
20. The credits roll and the lights come up as slowly as in a cinema.
21. The lamp reads along: storm, cave, morning.
22. The lamps ring silently like church bells.
From several devices at once (2, 4, 18, 27):
23. A ghost story played by your own lamps, plugs, blinds and vacuum.
24. The room moves house: harbour, night train, attic, by lamps, blinds and sound together.
25. The house yawns: everything slows a little at your usual bedtime.
26. An orchestra of appliances: the hum of the fridge gives the key.
From the vacuum (34, 47):
27. It grumbles about what it found, in a voice.
28. Hide and seek with it.
29. It carries a speaker from room to room, so that the story comes and goes.
30. It draws a picture on a deep carpet.
From cameras and sounds (7, 10, 23, 25):
31. The day before your front door, told as a nature film.
32. The dog's day alone, in one minute of sound.
33. Doorbell bells that change with weather and season.
34. The house's own birds: what sang near the doorbell.
From meters and tariffs (39, 40):
35. The house's resting pulse: walk round pulling plugs and hear the tone sink.
36. The country puts the kettle on: feel the half-time surge of the whole grid.
37. The washing machine tells you which hour today has wind in it.
From infrared and old remotes (49, 51):
38. Any old remote takes the group photograph.
39. The dead remote in the drawer turns pages, music and recipe steps.
40. Every guest gets an old remote as a quiz buzzer.
From radio and distance (64, 70, 72):
41. Hot and cold: find the hidden thing by sound that warms.
42. The lamp leans toward you: brighter as the book comes nearer.
43. The room knows that somebody else is up, and a lamp glows under the door.
44. The sound of the set stays centred on the chair you sit in.

## 4. The sieve

Dropped, with the reason:
- 4: browser copy SpeakStop, 39 users, pauses, rewinds slightly, resumes when you speak (verified, https://chromewebstore.google.com/detail/speakstop-voice-auto-paus/nadnifjjhphfkaapmokidhpmkhainhio). None found for a television, but the same pause in earphones is known here for being unwanted. No named cause.
- 6: Knocki, 8,897 backers in 2016, in this project's own ledger. Its end was not researched. The phone that would feel the knock is itself the remote.
- 7: levelling and advert apps: Auto Volume Control & TV Tools, 50K+ downloads, 845 reviews, 4.7 (verified).
- 8: near NightFlow, "Fades in sound when TV stops", 1 rating, 2.99 dollars (verified), and to an idea already judged.
- 9, 10: FilmScout, first released 16 July 2026, "warns you about 30 seconds before a flagged scene arrives", 1 rating (verified). For frights an app, extensions and a site are noted elsewhere in this project.
- 13, 14: lamps that go out when blown on are old: Huawei and Opple sold one with a "blow sensor" (verified, https://www.homecrux.com/huawei-opple-led-candlelight-with-blow-sensor/123099), Breeze 2017 and others (reported). No app for existing bulbs found in English, Japanese or German, but the wish is thin.
- 15: Apple's laboratory lamp of 2025 moves its arm (reported); a bulb has only brightness. Nobody was found asking.
- 23: Hue Haunted House, since 2017, 47 ratings (verified). One evening a year.
- 16 to 22, 24, 25, 42: need several steerable lamps, which most homes lack, and a hobbyist rule does each.
- 27 to 30: need a vacuum; in Britain 7% of richer and 2% of poorer homes had a smart one (verified, YouGov, https://yougov.com/en-gb/articles/52781-in-britains-smart-homes-a-few-devices-dominate-the-market).
- 31: the makers' own daily summary comes close, and outsiders cannot read the descriptions as far as I could see.
- 35: one evening, and energy apps do it. 36: one evening. 38 to 41: rare moments.
- 43, 44: no way in for outsiders.

Left: 1, with 2 and 3 inside it.

## 5. The one that is left: quiet where somebody sleeps

What it is. You leave an old phone, a tablet or a watch in the bedroom, or at the wall to the neighbour. While you watch, it hears how much of your television arrives there and turns the set down only as far as that room needs, and up again when it can.

Permission. "With the Permissions API, the user can, using their Google Account, grant Home APIs apps access to devices in their home." (verified, https://developers.home.google.com/apis/android/permissions). Limits named there: an unverified app may be granted only by registered test users, at most 100; after approval "Any user can grant permission". The same page also says: "The Google Home Developer Console is not yet available for registration." If that line is current, nobody new can launch through this door today, and an app must speak to each brand of set directly, as PupQuiet does. The television type lists LevelControl as OPTIONAL, so not every set moves. On Roku the owner must enable control by apps. That an iPhone app can move most brands is shown by PupQuiet, whose listing names LG webOS, Roku, Google TV, Sonos and "many Samsung and Sony TVs" (verified that it says so; not tried).

Wanting.
- Preply, 1,265 Americans, reported in the press in November 2022: "29% prefer to watch their content at home quietly, leaving subtitles on so as not to disturb roommates or family" (verified, https://preply.com/en/blog/americas-subtitles-use/). Preply sells language lessons; the sample leans young (46% Millennials).
- The YouGov subtitle study (30% of 35,000 Britons keep subtitles on) lists other reasons first. One woman says: "I have always lived in flats or house shares and don't want to disturb neighbours with loud TV." (verified, https://yougov.com/en-gb/articles/55819-most-young-people-now-watch-tv-and-movies-with-the-subtitles-on). It gives no share for this reason.
- Hacker News: "maybe a whole house volume (TV's, Doorbell, Phones, Microwave) level control to keep kids asleep" (5 Sept 2019, comment 20883274, verified). "If my kids are asleep we turn the TV volume down" (8 Dec 2020, 25351153). A comment of 10 Sept 2024 (41505833) describes an evening of action films with children asleep, "turning volume up and down eight times per minute".
- SmartThings forum, 16 Oct 2016: a father wants the set lowered by noise level (verified, https://community.smartthings.com/t/active-sound-meter/60168). That is noise in the same room.
- The Gadgeteer, 4 Dec 2026: "A bedroom door right off the living room calls for a different fix ... because the person on the other side can still hear clearer speakers" and "A quieter peak can still carry through a wall" (verified). It recommends headphones.
- What this does not show: nobody was found asking for a microphone in the other room. The 29% have already solved it with subtitles.

Exists? Searched: web in English, German and Japanese (one search each on this wording, two more in English), Google's store with nine wordings, Apple's store with four that answered and more that were refused, GitHub with five wordings, Hacker News, the Home Assistant forum.
- SleepBaby (SLC Studio, Android, updated 13 July 2026, "10+ Downloads"): lowers the set in loud scenes for a sleeping child. The phone lies "about 60-80 cm from your TV" (verified, https://play.google.com/store/apps/details?id=com.sleepbaby.sleepbaby). Same wish, but it cannot know what arrives in the bedroom.
- PupQuiet (App Store, October 2026, too few ratings): mutes booms for dogs, phone near the set (verified).
- VolumeLock.tv (2026): a ceiling with a code; it speaks to hosts, landlords, parents (verified).
- NO PRODUCT was found that measures in the other room.
- TWO INVENTORS HAD EXACTLY THIS. Dolby, US 11,463,832, priority 9 January 2018, granted 4 October 2022: "As a first device in a first location generates sound, a second device in a second location detects the propagated sound. The first device then adjusts its output based on the detected sound." It names a sleeper in the other room and a mobile telephone as the second device. Fujifilm Business Innovation, US 11,405,735, filed 16 June 2020, granted 2 August 2022: names a sleeping child, a film in the next room, and the door that is open or shut. Both shown as active (verified, https://patents.google.com/patent/US11463832 and https://patents.google.com/patent/US11405735). No sign was found that either became a product.
- Claim 1 of the Dolby patent I read speaks of attenuating frequency bands; claim 1 of the other needs a calibration with test patterns and subtraction between the rooms. A plain volume key driven by a simple comparison may fall outside both. Inference, not legal advice; other members of the family were not read.
- An assistant asked in a chat cannot do it: it has no ear in the other room.

Best argument against. Headphones, subtitles, night mode and a volume number one knows by heart already do it, free. The first bang is through the wall before the set is turned down. People may learn the right number on the first evening and never open it again. SleepBaby, the nearest thing, has some ten downloads. Many sets draw a bar on the picture at each change.
Answer, partly (inference): films differ, doors stand open or shut, and the dishwasher or a fan in the hall lets you have more sound. The first bang can be softened by learning the ceiling in the first minutes, not by speed.

Not tested: that a phone hears quiet television sound through a wall well enough while its owner sleeps beside it; how a phone listens all evening without the system stopping it.

## 6. Count
Rows 72 (listed), ideas 44, handed back 1. Web searches 23. Of the two patents: abstract, first claims and the parts on need and set-up were read, not the whole text. SleepBaby's and PupQuiet's listings were read whole; neither was tried.
