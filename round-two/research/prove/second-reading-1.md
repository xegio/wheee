# Trying to knock down: "Walk towards your own music" (Follow the Music)

Written 26 December 2026 by a research agent (Claude), a fresh pair of eyes on the one candidate in `hunters/second-reading.md`.
Marks: **verified** = I opened the source and saw it. **reported** = someone else says so and I did not see the original. **inference** = my own reasoning.

STATUS: finished.

## 0. Verdict

**Falls: the same thing exists, with little use.** It should not be in the report as a "tried but failed" candidate whose time has come.

1. **What is different now has already been used, by someone else, for exactly this.** Ord 2.0 (17 November 2026, free) does every part of the candidate, almost in the candidate's own words. It has 1 rating in the world's largest store and 0 in 17 other countries (verified).
2. **The main reason given for the earlier failures does not hold well.** People were offered their own music as the guide before: byEar in Japan let you pick the song (2020, 4 ratings, missed by the first researcher), and a left-and-right version with other apps' music has been possible on Android since 2018 (verified for the ability). So "they could only steer their own beeps" is not the full cause (inference).
3. **The best field test found no gain over a plain voice.** Attracktion (2020), 22 people on real walks: a music guide was "on par with spoken turn-by-turn navigation instructions" (abstract verified). The first notes do not mention it.
4. **The need is being met for free by large companies.** Meta's glasses (31 August 2026) and Naver Map (19 June 2026, 31 million users a month) now speak walking directions with the phone in the pocket (verified). Google Maps already did.
5. **Apple's written rule for the new door is against it.** The app that holds the permission must have as its "sole purpose" the delivery of the extension (verified). Ord got through all the same.

Fair to the other side: Ord 2.0 is five and a half weeks old and its maker does not list it among the projects on his own front page. One rating is weak evidence about demand. What is strong is that the idea is taken, by a free app.

Confidence that this is new: 1 out of 10.

## 1. Wordings used (written before searching)

| Who | Names |
|---|---|
| Ordinary person | walk towards the music; follow the sound; music tells you where to turn; directions without looking at the phone |
| Developer | spatial audio navigation; head-tracked AirPods navigation; media device extension; stereo panning by GPS bearing |
| Researcher | navigation by music; auditory beacon; eyes-free navigation; pedestrian wayfinding by sonification |
| Patent lawyer | presenting audio media in a directional playback state; controlling virtual directionality of sound relative to a path; binaural navigation cues |
| Chinese | 空间音频导航, 听声辨位 导航, 音乐 步行导航, 耳机 头部追踪, 声音 导航 散步, 听音 寻路 |
| Japanese | 音で道案内, 立体音響 道案内, 空間オーディオ ナビ, 音のコンパス, 音楽 道案内 イヤホン, 地図を見ない ナビ |
| Korean | 공간 음향 길찾기, 음악 도보 길안내, 이어폰 길안내, 에어팟 내비게이션, 입체음향 내비, 소리 방향 산책 |
| German | Navigation Musik Fussgaenger Kopfhoerer, 3D Audio Navigation zu Fuss, Klang Kompass |
| French | navigation audio spatial pieton, marcher musique guidage ecouteurs, guide sonore marche boussole |
| Spanish, Portuguese, Russian, Hindi | navegación audio 3D caminar, brújula sonora; navegação som 3D, bússola sonora; навигация звук наушники, звуковой компас; संगीत नेविगेशन पैदल |

## 2. Limited searches and what each found

| Place | How | Found |
|---|---|---|
| Apple's store | About 130 calls by script, 20 countries (us, gb, ca, au, de, at, ch, fr, jp, kr, in, br, pt, es, mx, cn, tw, hk, ru, nl), 1,318 different apps, descriptions filtered by script and the hits read. Calls that failed were repeated with the same or close words. The store returns few or no hits for long phrases in Chinese, Japanese, Korean and most European languages | Ord, byEar, Audinav, PingPing, HearWalk, Sempervia, waveOut, EchoScape, Eyes Japan, VoiceVista, the Soundscape heirs, Sonic Compass |
| Google Play | 3 web searches limited to play.google.com (English, Japanese) | Soundscape (1K+), waveOut (1K+), Sonic Compass (500+), SoundSpace (100+, tilt the phone to move the music, no route). None steers your music on a route |
| GitHub | 31 wordings by the API, 2 web searches limited to the site | SoundPath, AirCompass, SonarNav, AudioGhost, EchoPath, iOS 27 pass-through samples. All 0 or 1 star, where stars could be read |
| Chrome, Firefox and Edge stores | 1 web search limited to them | Only tools that pan the sound of tabs |
| Hacker News | 14 wordings, stories and comments | Nothing about this idea. No thread on Ord |
| Product Hunt | 2 searches | PingPath, Soundscape. Nothing the same |
| Reddit | Refused by the search tool | Not checked |
| X | Cannot be searched | Not checked. The maker of Ord uses X, so any launch post is unseen |
| Patents | 1 web search, 4 patents opened. Google's patent search refused scripts | Google and Apple patents on exactly this, see section 4 |
| Papers | OpenAlex (8 wordings and two "who cited this" lists), arXiv (2) | Six earlier music-guide studies, see section 5 |
| Large companies | 5 web searches | Meta, Naver, Google and Amap speak directions. Nobody moves your own music |

32 web searches in all, one of them refused.

## 3. Near matches

| Closeness | Name | What it does | Differs | Use |
|---|---|---|---|---|
| **10** | **Ord 2.0** (Riley Walz, 17 Nov 2026, free) | "Walking directions that live in your music." Any app's sound comes from the way to go, "swings round the corner just before you reach it", and "falls behind you" if you go wrong | Nothing of substance. Adds a bell at turns | 1 rating in the US, 0 in 17 other countries (verified). No press found |
| 8 | Audinav (Audiodimension, France, Dec 2024; 2.0 on 4 Nov 2026) | "Get guided solely with music or radio", AirPods with head tracking | Its own music and radio, not any app | 0 ratings in 7 countries (verified) |
| 7 | **byEar, a compass of sound** (Connectome Design, Japan, 28 May 2020) | "Put on earphones and you hear **the song or sound you chose** from the direction of the pin" | Direction only, no turns; the phone must point the way you walk; I do not know which songs it can take | 4 ratings in Japan, 0 elsewhere. Last update 28 July 2020 (verified) |
| 7 | SoundPath (students, South Korea, Oct 2024) | Android: your chosen music moves left and right along a Mapbox walking route, plus vibration | A music file you load; no head tracking | GitHub, 1 star. Its report wishes for Spotify |
| 5 | Sempervia (Oct 2026) | Cycling; its own chords come from the direction of each road | Its own music; cycling | 1 rating (US) |
| 5 | PingPing: AudioNav (Aug 2026) | A left or right cue for a shared map place, "while keeping your preferred map app and music running" | A cue on top of your music | 1 rating in Korea, 0 elsewhere |
| 5 | HearWalk, 循声漫步 (China, 16 Dec 2026) | Cues lead you to a surprise place, on top of music and podcasts | A cue; mainly surprise walks | 0 ratings |
| 4 | waveOut (2021) | A sound to follow | Its own sounds; the camera must see the street | 2 US ratings; 1K+ on Google Play |
| 4 | AirCompass, SonarNav, AudioGhost (GitHub, 2026) | Stereo cues for turns, or a sound fixed at a place | Own cues; prototypes | 0 stars for AirCompass; the others unread |
| 3 | Meta glasses, v128 (31 Aug 2026) | Spoken walking directions; in the same update an optional spatial sound | The voice says the turn; nothing is said about sound coming from the turn | Large company; widely rolled out |
| 3 | Naver Map spoken walking directions (19 June 2026) | The phone goes in a pocket or bag and you wear earphones (the newspaper's description, my translation) | A voice, not your music | 31 million users a month for the app |
| 3 | Soundscape and heirs, VoiceVista | A beacon from the place you want | For blind people; own sound | VoiceVista 213 US, 119 German; Soundscape Community 82 US, 117 French |

**The pattern named in the brief holds:** at least eight small apps and projects since late 2024, all with 0 to 2 ratings. The only ones with real use are for blind people.

## 4. The five questions

### (a) The attempts
- **The research systems were more, and later, than the first notes say.** After gpsTunes (2005) and ONTRACK (2007) came Navigation-by-Music (New Zealand, 2006), "Oh music, where art thou?" (Eindhoven, 2011, Android), EyeSound (Japan, 2012), Guided by music (Aalto University and Nokia, 2016), NavigaTone (2018) and Attracktion (2020). None was sold as far as I can find.
- **Soundscape.** Confirmed. Microsoft: "As we evolve our research portfolio, it is natural to end or transition some projects" (verified, Microsoft's own page). It says nothing about low use.
- **Bose AR.** Confirmed. A spokesperson: "Bose AR didn't become what we envisioned" (verified as quoted in Digital Trends). I did not find the words "not for broad, daily use" in the pages I opened.
- **Ord 1.0.** It existed (15 and 25 November 2024, verified in the version history). I found no copy of its first description, so what it did is unknown. "It steered by its own sound" stays an inference.

### (b) The need
- **Google's own study (12 people, 2026) is described wrongly in the first notes.** They say a sound that plays only when you face the wrong way beat Google Maps' voice. In the study that sound came **together with** spoken directions that name landmarks, written by a language model. The sound was never tested alone. And when you face the right way the sound is off, on purpose, so that people can "listen to their own audio while walking". That is a design against moving the music (verified).
- **The PLOS ONE study (195 students, what people did) cuts the other way too.** Its main finding is that a plain map did as well as step-by-step guidance. In its survey (222 people, what they said) 44% prefer the plain map, and 76% in places they know (verified). It counts looks at the phone. It does not show that people mind them.
- For the need: a Korean reporter wearing Meta glasses wrote that the spoken directions seemed to be buried when he played songs (verified, one person). So voice and music do get in each other's way.

### (c) What is different now
- **True and dated.** Apple's Media Device framework is new in iOS 27 (verified). A maker of another such app writes that until iOS 27 "an app could not sit in the system audio path at all" (verified).
- **It does not cleanly remove the cause.** byEar and SoundPath used the walker's chosen music and still found no users.
- **"Android has no such door" is only half right.** Since Android 9 (2018) an app can attach an effect with separate left and right gain to another player's sound (DynamicsProcessing, verified). Wavelet does this to other apps' music, has a "channel balance" control and more than 5 million downloads (verified). So the simple left-and-right form was open for eight years. It works only with players that announce themselves (verified, Pragmatic Audio).
- **The new door is narrow.** You must pick the output by hand. "The app must be open for the output to work." Spotify with its looping videos on, and other video apps, may refuse (verified, Pragmatic Audio).
- **Apple's rule.** "The container app's sole purpose must be the delivery and installation of the media device extension", and it cannot hold any other managed permission (verified). A navigation app does not fit those words (inference). This is a risk for any copy.

### (d) Who already uses what is different now
Ord 2.0. See section 3.

### (e) Large companies
- None ships the music version (searched, not found).
- **Google patented it in 2015.** "Binaural navigation cues", US 9,464,912 and 9,746,338, EP 3 292 378 B1 (granted 4 October 2023). Claim 1: play the audio media normally while no change of course is needed, and make the same media come from the direction to face when one is (verified). Google let the second US patent lapse for unpaid fees on 6 October 2025.
- **Apple patented it from September 2017.** US 11,709,068 B2, "Spatial audio navigation", granted 25 July 2023, listed as active. Claim 1: a mobile device controls the virtual direction of sound so that it "is moved continuously along the path". Claim 5 names music, an audio book and a podcast (verified). It looks close to the candidate (inference, not legal advice).
- So two companies that own the maps, the phones and the earphones have had this for nine to eleven years and have not shipped it. That is a sign of weak demand or of poor results (inference).
- Voice in the pocket is shipping: Meta, Naver, Google Maps, and Amap's talking companion for walkers (April 2026, in testing).

## 5. Sources the case rests on, re-opened

| Source | Notes claim | Source says | Measured |
|---|---|---|---|
| Ord, App Store page | Rebuilt 17 Nov 2026, 1 US rating | True. It is the candidate itself | Ratings |
| Google, Navig-AI-tion (arXiv 2603.13200), read by extracts | The sound cue beat Google Maps' voice, 12 people | The cue **with** landmark speech beat it. No gain in knowing where you are. Mostly software engineers | What people did (going off route), and ranking |
| Savino and others 2026 (PLOS ONE), read by extracts | About 13 looks, 1.27 against 1.05 wrong turns | No significant difference between the two ways; many prefer the plain map | What people did; survey is what they said |
| Navigation-by-Music 2006, read through a page reader | Not in the notes | 10 students, 24 of 28 walks reached the target, about 75% slower than an expert, lost "during quiet parts" of songs. Enjoyment 7.2 of 10 | What people did, and ratings |
| Attracktion 2020, **abstract only** | Not in the notes | 22 people in the field; on par with spoken directions in path, errors and effort; liked for "serendipity" | What people did, and ratings |

The 2006 result matters for podcasts: speech is full of pauses, and the guide is silent in a pause (inference).

## 6. What I could not check
- What Ord 1.0 did in 2024. The web archive is blocked here.
- Any posts on X or Reddit about Ord. Downloads of any iPhone app (only ratings are public).
- The full papers of Attracktion, NavigaTone, EyeSound, Guided by music, ONTRACK. The Hasselt library was down for maintenance.
- Apple's US 12,264,931 (not opened; the related 11,709,068 was read).
- Huawei and Xiaomi stores, WeChat mini-programs: only by two general web searches in Chinese.
- Whether byEar could play songs from a streaming service.
- Meta's release notes for v128 in the original; I read four reports of them.
