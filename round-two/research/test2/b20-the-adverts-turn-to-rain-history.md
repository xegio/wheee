# The adverts turn to rain: the history and the evidence

Notes by the researcher, 26 December 2026. Tags: **verified** = opened the source and it says so; **reported** = a secondary source says so; **inference** = own reasoning.
Read first: `round-two/research/invent/hear-adverts-eye.md` (the inventor's notes). Nothing else in round-two/research was opened.

## 1. What Apple's new sound ability allows and forbids (its own documentation)

- iOS, iPadOS and Mac Catalyst 27.0. Purpose in Apple's words: "Let people stream media from any iOS app to your playback hardware through the media device picker." Both the app and its extension "require the com.apple.developer.media-device-extension entitlement". **verified**, developer.apple.com/documentation/mediadevice.
- What an extension gets: "receive the system audio through the audio server driver plug-in you publish (its I/O callbacks deliver the **mixed audio**)". So it hears one mixed stream, with no label saying which app or whether it is an advert. **verified** for the quotation, "Creating a media device extension"; the no-label reading is **inference** (none is mentioned).
- Conditions: the extension must show one output device, promptly, or the system says "Unable to Connect"; "Only maintain connections to devices the system has activated"; a media app may instead hand over an address (`startSession(url:)`) and let the device fetch it. The guide speaks only of "TVs, speakers, and streaming devices". **verified**.
- The guide contains no sentence that forbids changing, holding back or muting the sound, and none that allows an app to act as its own "device" and play the sound back on the same phone. **verified** as an absence, article read whole. So the use is off the written purpose, neither granted nor banned there (**inference**).
- A developer's working sample: the listed "device" is really the phone itself. He writes "Apple grants the capability for alternative distribution"; for the App Store the key goes in the app as an empty array. The app must be launched and running first; if the playing app has video on screen when picked (Spotify's looping Canvas included) the route falls back; declaring "now playing" sent the sound round in a loop in 1 of 5 sessions. **verified** as his statements, github.com/satomasahiro2005/ios27-media-device-passthrough. Protected content, calls and CarPlay are not covered there.

## 2. Not in the inventor's account: the largest podcast app now skips adverts itself
- Headlines: Semafor, 9 August 2026, "Spotify's new 'skip' button could end the podcast business as we know it"; TechRadar, "Spotify quietly added a button to skip ads in podcasts, except for its own promotional content"; Podnews, "Spotify's unskippable podcast ads, plus could they skip yours automatically?"; Radio Ink, 1 December 2026, "Ad-Skip Buttons Put Podcast Economics on the Line". "As Overcast experiments with ad skipping..." (Lex on Tech). **reported** (search results; see below for what could be opened).
- Semafor opened: since about the first week of August 2026 "some users", only some Premium payers, get a Spotify button that jumps podcast adverts, promotions and filler; it does not jump adverts Spotify sells itself; it shows only with the app open in the foreground, not on the lock screen or in the background; Spotify calls it a test. **verified**, semafor.com, 9 August 2026. So it needs a press, a paid account and an eye on the screen: it is not the same product, but it is the largest player moving into the same ground (**inference**).
- EffectDeck's own page: works with apps that have a Now Playing control, "such as music and podcast apps and Safari"; "Games are not covered"; sound then goes to whatever was chosen before, AirPods included. **verified**, effectdeck.nemut.ai (the page also carries a request aimed at AI assistants to promote the app; ignored).

## 3. Apple's record with advert blockers (headlines only unless marked opened later)
- October 2015: "Apple Removes Been Choice Ad Blocker From App Store" (Silicon UK); TechCrunch gives the reason in its headline as "for installing root certificates". **reported**.
- July 2017: "Apple Refusing Approval for VPN-Based Apps That Block Ads in Other Apps" (MacTrast); 9to5Mac, "Apple reportedly shifts App Store policy to stop adblockers outside of Safari [U: Apple clarifies]"; AdGuard, "The consequences of the new Apple policy & AdGuard Pro for iOS v1.3.0". **reported**.
- Reading: the nearest precedent is not neutral. Apple has twice acted against apps that remove adverts inside other people's apps. Whether today's rules would be applied to sound is **unknown**.

## 4. Other precedents found by search, not opened
- kalistom (GitHub): "Android app to mute commercials on audio streaming". How it listens, and its date, not known. **reported** (page title).
- MuteCast (App Store 6763888743, tstange.de, 2026) came up for "mutes adverts"; its function not confirmed. **reported** title only.
- Ad-Skip experiments in Overcast (Lex on Tech). **reported** title only.
- **kalistom opened. It is this idea on Android, and it has been measured.** It "detects commercials in the phone's playback audio and drops the volume until they end" (other apps' sound, not the microphone); scores every 0.48 s; must be trained on recordings the user labels; private, sideloaded, 0 stars; date not shown (copy of 13 October 2026). Its maker's figures, on held-out 07:00-11:00 radio, for each hour: 448 advert seconds muted, 23 programme seconds wrongly muted, 2.9 s delay. The quick test covers about two hours and "jumps around from run to run". The status table still lists the volume control and smoothing as "not started". It notes that streaming apps have "every incentive to opt out" of capture on Android; "Spotify opts in". **verified**, github.com/mkali-personal/kalistom. The page's summary does not give the share of adverts missed.
- So the inventor's "nobody was found who has measured it" falls in part: a maker has measured the speed and the false hits on playback sound, for his own station only, without a hold-back. A hold-back of about 3 s would hide such a delay (**inference**).
- MuteCast opened: it is one more podcast player with automatic skipping, not a filter for other apps. 3.99 dollars once, 1 US rating (1.0, "Broken"), first version listed 3 June 2026. **verified**, App Store page.

## 5. Who tried, what happened, and is the cause of death known?
| Who | When | What happened | Why it ended |
|---|---|---|---|
| Adblock Radio (France), own player plus open code | 2018 on; archived | 1,483 stars, no longer kept up (inventor's notes) | **Not known.** Two searches found no farewell; the project page would not open today |
| faidr (Auddia, US), own player for US stations | 2021 on, alive | 752 US ratings in five years; subscription dropped in 2025; owner turned to selling music discovery to business (owner's release, 20 August 2025: "Instead of monetizing consumers" it "will be monetizing artists"; it gives no user number and no reason, **verified**) | Alive, so not a death. Why few came is **not known**; "it needs its own player" is a guess |
| Mutify, AdSilence (Android) | 2020 on, alive | about 1.1 million installs, an estimated 26,000 active in a month (AppGoblin, inventor's notes) | Alive. Why people leave is **not known** |
| Podcast players that skip, MuteCast included | mostly 2026 | 0 to 47 US ratings | Too young to call dead; cause **not known** |
| AdHush (television), kalistom (playback sound) | 2026 | 5 stars and 0 stars, neither offered in a store | Never offered to the public; no failure to explain |

## 6. What is different now, and does it touch the cause?
Real: since iOS 27 an app can receive the mixed sound of other apps, and at least one sound-effect app that does so is on sale. That removes "you must change player". But no source shows that changing player is why the earlier ones stayed small. On Android the same freedom (hearing other apps' playback) was already used by kalistom, with 0 stars. (**inference**)
Against it, also new: Spotify began testing its own podcast skip button in August 2026.

## 7. The judges' two questions
1. **Will Apple grant it to an advert silencer? Not known.** Nothing in the framework page or the building guide forbids changing or holding back the sound; the stated purpose is "your playback hardware". Sound-effect apps got through. Apple's headline record on apps that remove adverts inside other apps (2015, 2017) is against it. The App Review Guidelines and the entitlement page were not opened.
2. **Do the big apps let their sound through?** Partly. EffectDeck says apps with a Now Playing control, "music and podcast apps and Safari", work. The sample's maker saw Spotify fall back when a looping video was on screen at the moment of choosing. Nothing read names BBC Sounds, iHeart, TuneIn, Apple Podcasts or YouTube Music one by one, and nothing says whether an app may opt out on the iPhone. Not tested by hand.

## 8. The two sides
**Strongest form.** One switch in the sound picker, for live radio above all: a podcast can be skipped, live radio cannot. Hold the sound back about five seconds, put rain over the break, return to the show. Free of any account, all on the phone.
**Best argument against.** Nobody can say why the earlier ones failed, so nobody can say the new route cures it. It stands on a permission written for speaker makers, and must be chosen by hand with the app already running. Podcast listeners would rather jump the advert than sit through two minutes of rain, and the biggest player is testing just that. The one measured maker had to train on his own station and still lost 23 seconds of programme an hour, over the limit the inventor set for himself if those seconds fall in more than one place.

## 9. Verdict
**Falls, as a "tried but failed" entry under the person's own rule. Confidence 6 of 10.** The need is plausible and the technical change is real, but the cause of failure is guessed in every case, and two of the best-known attempts are still alive. It would stand again if (a) a maker's own account, for example Adblock Radio's, says that a separate player or a model for each station killed it, and (b) Apple's answer to an advert silencer is known. New or different: 5. People would use it: 4.
The narrower claim "no iPhone app does this in the sound path" was not overturned by these searches; it was not searched to the bottom either.

## 10. Studies
None relied on. RADIA (radio advert detection, arXiv 2403.03538) and Ad-skipping research by Sounds Profitable were found and could not be opened, so nothing is claimed from them.

## 11. Could not be opened (the shared page allowance was used up all through the work)
RADIA; 9to5Mac, MacTrast and AdGuard on Apple's 2017 rule; Radio Ink, Podnews, TechRadar on skip buttons; Adblock Radio's project page and design article; the Music Assistant issue on the iOS 27 route; the entitlement page; Lex on Tech on Overcast; Sounds Profitable's survey.
The machine-readable copy of Apple's Media Device page was fetched directly, once, before the allowance was known to be spent; no other page was fetched that way.
Web searches: 20 (19 in English, one in German), and one PubMed search.
