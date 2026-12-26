# b20 The adverts turn to rain: test by a fresh researcher (26 December 2026)

Job: prove that it exists. Tags: (verified) = I opened the source; (reported) = secondary source or search result only; (inference) = my reasoning.

## Log of findings

- iOS 27 "Media Device" extension passes other apps' sound to an app as samples. Sample project ios27-media-device-passthrough says it was tested on an iPhone 16 with iOS 27.0, and that Apple grants the "Media Device Sharing Extension" capability; if the playing app shows video when the route is picked, the system goes back to the speaker. (verified, https://github.com/satomasahiro2005/ios27-media-device-passthrough, page copy of 19 December 2026)
- Apple's own page describes the ability as a way for people "to find, connect to, and control your media device": TVs, speakers and streaming devices. The extension publishes a virtual output device whose callbacks "deliver the mixed audio". It needs the entitlement com.apple.developer.media-device-extension in app and extension. The page says nothing about processing the sound and playing it back on the same phone, nothing about protected content and nothing about adverts: neither allowed nor forbidden there. (verified, https://developer.apple.com/documentation/mediadevice/creating-a-media-device-extension.md, copy of 21 December 2026)
- Two apps in the App Store take other apps' sound this way and need iOS 27 (verified, Apple's public store lookup, 26 December 2026; ratings US/GB/DE/JP/KR/BR):
  - EffectDeck, first 17 Sept 2026, latest 21 Dec 2026, free: 23/2/10/24/2/41. Its text: apps that "never report themselves as playing", most games among them, go straight to the speaker. Hosts user-written JSFX scripts and AUv3 plug-ins, so an advert ducker could run inside it.  No advert function named.
  - Sound Relay Equalizer, first 11 Nov 2026, latest 12 Dec 2026, free: 20/0/0/0/0/0. Six-band equalizer. No advert function.
- MuteCast (iPhone, first 12 May 2026, latest 10 Dec 2026): own podcast player with automatic skipping; ratings US 1, GB 0, DE 0. Near, not the same: needs its own player. (verified, store lookup)
- faidr: US 752 at 4.65, GB 6, DE 1, JP 0, KR 1, BR 0; still updated 16 Dec 2026. (verified, store lookup)
- onda: Ad-Free Radio (first 22 Nov 2026): US 18, GB 1, DE 4. The name misleads: its text says stations "may include their own advertising". Not the same. (verified, store lookup)
- Radio Adfree (Germany, first 25 Mar 2026, latest 23 Dec 2026): DE 48, AT 7, US 4, GB 3, JP 0. No match despite the name: its text says adverts that stations and podcasts build into their own programme stay in. Own player. (verified, store lookup)
- Search results only, pages refused when tried (reported): kalistom, "Android app to mute commercials on audio streaming" (github.com/mkali-personal/kalistom); QuietBar, Pauza, SpotiTuna, Smutefy, spotishush (mute Spotify adverts on Mac or in a browser); radio-ad-detection-system (switches station); US patent 10,594,418 of 17 March 2020, "Voice operated electronic device that blocks radio commercials and substitutes alternate audio content"; US 10,129,594 of 13 Nov 2018, "Content-activated intelligent, autonomous audio/video source controller".
- EffectDeck's issue list (titles only, reported): "YouTube can fail to activate EffectDeck and show Unable to Connect" (issue 3); "Known limitation: picking the device while paused, or while video is on screen, drops back to the speaker" (issue 1). A third equalizer on the same route: Audiomaxxer (GitHub, hreinssondev).
- EffectDeck's project page: works with anything that has playback controls in Control Center; its diagram names Spotify, a podcast app and Safari. Spotify fails to connect with Canvas (moving artwork) switched on; YouTube may disconnect. It says iOS decides the routing and the app cannot. 38 stars. (verified, https://github.com/satomasahiro2005/effectdeck, copy of 9 October 2026)
- Big find for the podcast half: Overcast, a large existing iPhone podcast app, was reported to be launching advert skipping called "Smart Skip" (reported, headlines: podnews.net/article/overcast-smart-skip-ad-skipping; Radio Ink 1 Dec 2026 "Ad-Skip Buttons Put Podcast Economics on the Line, PPA Says"). To check: is it out, free, automatic?
- Confirmed: Overcast version 2026.12 (3 Dec 2026) carries "Smart Skip (Premium): quickly skip many inserted ads and repeated segments". Ratings: US 48,685 at 4.54, GB 6,225, DE 5,331, JP 380, KR 60, BR 624. It is a big player with its own library: does podcasts, "many inserted ads", paid; does not do radio, music apps or other podcast apps. (verified, store lookup, 26 Dec 2026)
- Small skipping players, all needing their own player (verified, store lookup; US/GB/DE/JP/KR/BR): Skipper (Jan 2026) 47/4/0/0/0/0; Herd (Mar 2025) 30/7/1/0/0/0; PodSkip (Jun 2026) 8/0/2/0/0/0; STFUAI (Oct 2026) 3/1/0/0/0/0.
- **The closest thing found: Kalistom (Android, GitHub, phase 0 passed 9 Sept 2026).** Private app that detects commercials in the phone's own playback sound, by sound and not by notification text, and lowers the volume until they end. Scores every 0.48 s, built on the YAMNet sound model. Tests: Galaxy S23, Android 16; captured the Israeli broadcaster Kan cleanly; says Spotify allows capture; trained on one Hebrew morning programme. 0 stars, no release, never on Google Play. Its own plan lists the recorder as done, evaluation next, the finished model and the part that turns the volume down as not started. So: same idea on the other phone system, unfinished, no users; silence, not rain; no hold-back mentioned. (verified, https://github.com/mkali-personal/kalistom, copy of 13 Oct 2026)
- More sound-based makers on GitHub, from search results only (reported): ha-radio-ad-detector (Home Assistant, switches station), SmartRadio, Aerial ("a radio that listens along ... skips ads", own player), shutup-ads (sports streams), radio-adblock (FM), Adetector, radiocut (recordings). Hacker News 2022: "Turn the radio volume down for adverts and DJs talking" (item 33990612).
- More apps on the iOS 27 route, all equalizers: PodLabLive, Audiomaxxer, EffectDeck, Sound Relay. None names adverts (reported for the first two).
- Ad-silence (Android): 100K+ installs, 3.5 stars from about 447 reviews, updated 29 Sept 2026. Mutes by keywords in notifications. Complaints: sound does not come back when music resumes; one app shows no notification before its adverts, so there is nothing to match. (verified, https://play.google.com/store/apps/details?id=bluepie.ad_silence&hl=en_US)

## Verdict: part only

**Exact form (iPhone, any app's sound, listens for adverts, puts something else in their place): not found.** But the claim "nobody does this" is false for the idea itself: Kalistom was building it on Android from September 2026, by sound, from the phone's own playback, and nobody uses it.

What well-used things do today, and what they lack:
- Overcast Smart Skip (December 2026, paid): skips many inserted podcast adverts. Lacks: live radio, music apps, other podcast apps, adverts read by the host (last point is inference from "inserted ads"). Skipping also beats rain for a recording, because it gives the time back (inference). This removes most of the podcast half for keen listeners.
- Ad-silence (Android, 100K+ installs): silences adverts inside music apps. Lacks: adverts inside a radio or podcast stream, iPhone.
- faidr (US, 752 ratings): covers adverts on live radio with music. Lacks: your own app, and any real use outside the US.

What is left: live radio, plus free music apps on iPhone.

## The judges' questions

1. Will Apple grant it? Apple's page neither allows nor forbids it. The ability is written for outside devices such as speakers and televisions; two equalizers that play the sound back on the same phone are in the store in all six countries looked up, so same-phone use has passed review at least twice (verified). An advert silencer has not been tested by anyone I found. A refusal on the ground of interfering with other companies' services is possible (inference). I could not open the entitlement page, the review guidelines or the licence terms.
2. Do the big apps let their sound through? Not every time. Spotify fails to connect while Canvas is on; YouTube may disconnect; a video on screen at the moment of choosing drops back to the speaker (verified, two project pages, October and December copies). Podcast apps and Safari are named as working in a diagram. I found no published test of iHeartRadio, TuneIn, BBC Sounds, Global Player, radiko or Apple Podcasts. Apple's page does not say what happens to protected sound.
3. AirPlay speakers are not supported by one of the two (Sound Relay says so, verified), which hurts "with a speaker". The person must also pick the route in Control Center, and the app must be running (verified, Sound Relay).

Could an outsider build it? Yes: one-person makers have already built the sound path (verified). The advert detector is the hard part: Kalistom's trade-off table exists because muting the programme by mistake is a real cost, and it was trained on one morning programme (verified that it trains so; the rest is inference).

## Evidence of wanting

- 100K+ installs for a clumsy Android silencer; several home-made mutes for Mac and Home Assistant; many small skipping players in 2026; a 48,685-rating app adding skipping as a paid feature. The wish to be rid of audio adverts is real.
- Against: the listening apps made only for this have single or double figures of ratings (Skipper 47, Herd 30). faidr has had five years and 752 ratings. I found nobody asking for rain or birdsong in place of adverts.
- Not for the vast majority: only people who hear adverts in an app on an iPhone with iOS 27. It does nothing for a car or kitchen radio, for people who pay, or for stations without adverts (inference).

## Strongest honest form

"Live radio without the shouting, in the radio app you already use, on the iPhone": tried but failed, not never done. What is different now is real: the sound arrives clean from any app that accepts the route. It should drop podcasts, claim a few named stations or countries where it was measured, and show its error rate. It only stands if a test on real radio apps shows the route holds for an hour and the detector rarely covers the programme.

## Where I looked, and gaps

31 web searches in English, German, Japanese, Chinese, Korean and Spanish; Apple's public store records for US, GB, DE, JP, KR, BR; GitHub, Google Play and patent titles through search. Portuguese only by one store wording, unanswered. About half the App Store word searches gave no answer, so the store check is weak. Refused by the page limit: the entitlement page, the Hacker News thread, Aerial, Podnews on Overcast, Radio Ink, Mutify. Confidence that no finished iPhone version exists: 7 of 10; another could be weeks old and missed.
