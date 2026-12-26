# Proof attempt: "What just did that?" and "Photograph the map on the sign"

Written by the researcher, 26 December 2026. Job: prove each thing exists. Tags: verified / reported / inference.
"Verified" means the page was opened through a page reader and said so.

## Running log of finds
- TrillMark (Mac, sold through Setapp and alone at 7.99 dollars, v1.1.4, macOS 14+): gives each app its own sound and a labelled colour flash with the app's name; reads Notification Center banners; short history of recent notifications. Notifications only. verified https://setapp.com/apps/trillmark
- SamMobile, 4 Sept 2026: Samsung's own answer to "which app is making notification sounds" is Notification History (app name, time, last 24 h). verified https://www.sammobile.com/?p=16670915
- Straight Dope thread, 18 Dec 2013: "Anyone know of a what beeped? app for Mac" - no app named, someone wants the same for Windows and Android. verified https://boards.straightdope.com/t/676668
- FOSS4G talk, 2 Sept 2026, "You are here - but what if I'm not?": new web app shows your GPS position on a photo of a physical map after THREE CALIBRATION POINTS BY HAND. verified https://talks.osgeo.org/foss4g-2026/talk/RUSQQV/
- GPS Trail Map (iOS, 2020 to 2023, 2 US ratings): photo of a trail map, user walks and places at least two pins; tokens. verified https://apps.apple.com/us/app/id1540707573

### Map apps found in the App Store by API lookup (US counts unless said; all read in Apple's own store record on 26 Dec 2026) - verified
| App | Id | US ratings | JP ratings | First / latest | Alignment |
|---|---|---|---|---|---|
| GPS Tracks | 425589565 | 17,952 | 111 | 2011-05 / 2026-12 | "map overlays ... from images, files, or your camera, with georeferencing"; by hand (inference) |
| NomadTracks | 6764303399 | 22 | 1 | 2026-06 / 2026-12 | "Photograph a paper map, drop a few control points, done" |
| Matchy Maps | 6759603627 | 7 | 0 | 2026-03 / 2026-06 | user slides photo over digital map |
| Map Map | 6470704614 | 2 | 0 | 2024-04 / 2024-04 | user aligns overlay |
| GPS Trail Map | 1540707573 | 2 | - | 2020-12 / 2023-09 | walk and drop two pins |
| Paper Map GPS / Kamidoko | 6779239045 | 0 | 0 | 2026-07 / 2026-08 | stand and tap in 3 places; aimed exactly at zoos, parks, campuses |
| YouAreHere - GPS on Map | 6757002429 | 0 | - | 2025-12 / 2025-12 | match two points |
| Overlaid | 6760342247 | 0 | 0 | 2026-04 / 2026-12 | "Assisted Align": user taps the same landmark twice |
| Maply | 6764419885 | 0 | 0 | 2026-06 / 2026-06 | paid "Automatic alignment tools", method NOT described; "zoo plan, campus map, trail map" |
Six of these nine are from the last thirteen months: the hand-aligned form is being rebuilt about every two months and nobody rates it. inference
- FocusWatch (Mac, MIT, v1.0.0): menu bar log of every focus change, app name and time, flags switches under two seconds. verified https://gh.r-mj.com/abstractcase/focuswatch (mirror)
- Six Colors, Oct 2025: macOS has no system-wide way to see which app is making a sound; SoundSource (45 dollars), eqMac show it while it plays. verified https://sixcolors.com/post/2025/10/how-to-tell-whats-playing-audio-on-your-mac/

### FIRST IDEA: THE THING EXISTS (one search, "Mac app logs which app made a sound", found five)
- What Beeped? https://apps.apple.com/us/app/what-beeped/id6799177048 ; What Just Pinged Me? https://apps.apple.com/us/app/what-just-pinged-me/id6800805715 and https://whatjustpingedme.com/ ; audiotrace (Windows + Mac) https://github.com/distantorigin/audiotrace ; sound-viewer https://github.com/JasonGross/sound-viewer ; soundradar https://github.com/fuego-wtf/soundradar ; how-to https://dev.to/zernonia/which-app-made-that-beep-tracing-system-sounds-on-macos-3987 (details below)
- **What Beeped?** (Mac App Store, James Alan Rome, first 25 Aug 2026, v1.1.9 on 4 Dec 2026, free + one-time unlock). 0 ratings in US, UK, Germany, Japan, Korea, Brazil. Its words: "Never wonder which app or browser tab just made a noise"; banner names app, process, duration, browser tab, output device; paid: history, jump to the app, "Custom App Filters & Muting" (reads as ignoring in the tool, not silencing the app: inference). verified (App Store record)
- **What Just Pinged Me?** (Mac App Store, Kelly Dornhaus Games, first 20 Aug 2026, v1.4 on 27 Aug 2026, free, macOS 15+). 0 ratings in the same six countries. "Something on your Mac just made a noise. What was it?" names web page, app behind helper process, system notification, background script; records and replays the sound; menu bar click. Sounds only. verified (App Store record)

### WINDOWS: the exact idea, all three halves (sound, flash, stolen focus), exists on GitHub (reported: from GitHub's own one-line descriptions in search results; pages being opened below)
- **whodingit** https://github.com/jinwovo/whodingit : "New ding, who dis? Names the Windows app behind a mystery sound, a flashing console window or a stolen focus."
- **lastblip** https://github.com/a842869143-source/lastblip : "What just happened on Windows? Trace focus switches, mystery sounds and USB disconnects. Pin the last minute..." (English and Chinese)
- **noise-snitch** https://github.com/rwrife/noise-snitch : tray app, "which app just made that sound".
- **tlk-wsmf** https://github.com/Talkdedsec/tlk-wsmf : "Finds out which Windows application steals your keyboard focus, and stops it." English and Turkish.
- **audiotrace** https://github.com/distantorigin/audiotrace : "Native Windows tray and macOS menu bar app that shows recent sound events and their source apps."
### HOME BEEPS
- ChirpFinder (App Store 6816735697), BeepDetect (6761551923), ChirpHound (6777020126), "Why Is It Beeping?" https://bentreder.com/android-apps/why-is-it-beeping/ , https://whichbeep.com/ , https://beepfinder.com/ , https://findthatnoiseapp.com/
- App Store counts (US / UK / Germany): ChirpFinder 1 / 0 / 0 (first Oct 2026); BeepDetect 1 / 0 / not found in the German record (Apr 2026); ChirpHound 1 / 0 / 0 (Jun 2026). All smoke or CO alarm finders, not general "which appliance". verified
- **Built into every iPhone since iOS 16**: Settings, Accessibility, Sound Recognition: user adds a "Custom Alarm" or "Custom Appliance or Doorbell", enters a NAME, plays the sound once near the phone; the phone then notifies. So "name which appliance beeped" ships on a very large installed base, but each sound must be taught beforehand; it cannot name an untaught mystery beep. first part verified https://support.apple.com/en-la/guide/iphone/iphf2dc33312/16.0/ios/16.0 ; last sentence inference

### MAP IDEA: automatic alignment elsewhere
- **Mapdex** (web, for GIS and archives, not for walkers): reads coordinate ticks by OCR and matches place names; accepts a "photo of the plan"; its own test: 44 of 70 USGS sheets placed automatically (63 percent), median error about 12 m; otherwise dropped near the town it reads and dragged by hand. No live position mentioned. No user numbers. 5 dollars for the first download. verified https://mapdex.ai/use-cases/ai-georeferencing
- Consequence: even clean, printed, to-scale government sheets fail about four times in ten; an illustrated zoo map, shot at an angle, is harder. inference
- Claimed change, checked: Apple's Vision text recognition runs wholly on the phone and returns strings, confidence and a box for each. It does NOT know what a map is, does not look names up, does not align anything. verified https://developer.apple.com/documentation/vision/recognizing-text-in-images.md . Matching names to open map data and fitting a distorted drawing is left to the app maker. inference
- lap-web https://github.com/wiki0831/lap-web : browser georeferencer for "a trail map, drone image, historical map or scanned paper map (photo...)", "Line it up on a real map", exports GeoTIFF for GIS. reported (GitHub description)

### Not opened, so open questions (page-fetch allowance shared by all researchers ran out; no way round it was tried)
- github.com/danvk/mapsnap : came up for "auto georeference OCR labels OpenStreetMap"; three tries, never opened. MUST be read before anyone says "never done".
- navigateanymap.eu and Google Play nl.vanderplank.navigateanymap : alignment method and installs unknown.
- github.com/hodzic/gpsmap ; github.com/jasontitus/streetzim/pull/28 (reads a sign offline and finds the place) : not read.
- Maply PRO "Automatic alignment tools" : what it does is not described; needs the app in hand.
- whodingit, lastblip, noise-snitch, tlk-wsmf, audiotrace, sound-viewer, soundradar : only GitHub's one-line description read; stars, dates and keyboard shortcut unknown.
- Google Play install counts were not obtained for any app. Samsung, Microsoft Store and patents were not searched in depth.
- 17 of 37 store searches in the first pass were refused by Apple's rate limit; Brazil's and Britain's searches gave nothing. Counts by app number for other countries did work.

### Verdict 1, "What just did that?": FEW USERS. The "nothing does this" claim falls.
At least eight tools do it, two of them ordinary free Mac App Store apps since August 2026 with zero ratings in six countries; whodingit covers sound, flash and stolen focus on Windows in one tool. Home form: teaching the phone a named appliance has shipped on iPhone since iOS 16; smoke-alarm finders exist with one rating each. It is not "tried but failed" with a lesson either: the tools are too new to have failed. No measured evidence that many people want it was found, only questions in forums and columns (2013 and 2025 opened; more seen in results only).
Strongest honest form: a feature inside the operating system, or one signed installer for both systems whose difference is the last step: it explains and permanently silences the culprit. That is a better version, not a new thing.

### Verdict 2, "Photograph the map on the sign": PART ONLY. The hands-free form was not found, moderate confidence.
Photo of a map with a live dot on it: done many times, by GPS Tracks (17,952 US ratings) as one of its features and by eight small apps with 0 to 22. Missing part: lining up with no taps from the user, by reading names. One paid app claims undescribed automatic tools and one web service does it for GIS sheets without a live dot.
Strongest honest form: one photo, names read, location used to fetch the open map around you, three or more matches found, dot shown with an honest uncertainty circle, and one tap "I am here" when the match is weak. Do not promise "by itself" for drawn maps.
- Searches used: 33 of 40. Languages searched: English, Japanese, Chinese, Korean, German (Spanish and Portuguese only inside Apple's store).
