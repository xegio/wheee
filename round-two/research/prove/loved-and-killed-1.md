# Trying to knock down "The television goes quiet by itself when the adverts start"

Work of a fresh agent acting as prosecutor. 26 December 2026. Labels: **[V]** verified (I opened the source and saw it), **[R]** reported (someone else says so, or I saw only a search listing), **[I]** inference (my own reasoning).

The candidate (group claimed: tried but failed): a phone lies near the television. When an advert break starts it turns the volume down to a whisper over the home Wi-Fi. When the show is back it turns it up. Any channel, any service, no box, cable or computer.

## Verdict

**Falls: the same thing exists, with little use.** [I]

1. **AdHush on Android is this product, to the detail.** It is "a phone by the TV, no cables". It turns the sound down and not off, "so the microphone keeps hearing the set". It works over Wi-Fi with Samsung, LG, Sony, Roku, Vizio, Google TV, Hisense, Philips, Sharp and DLNA sets. It already uses what the candidate calls "different now": speech turned into text on the phone, and a small language model on the phone. [V] It has 5 stars on GitHub. [V]
2. **The first researcher saw AdHush but missed the flood around it.** GitHub's own search shows about 25 new projects since 1 July 2026 that mute television or streaming adverts. The highest has 5 stars. Most have none. [V] One more is a phone app that listens (Commercial Killer). One more is a normal iPhone store app for this very moment (AdFade, 24 November 2026, 2 ratings). [V] This is the pattern the project already knows: cheap to make now, many copies, no users.
3. **The key evidence for "what is different now" does not carry the weight put on it.** The study behind "the words alone are enough" reached its best score, 87.8, by judging **40 seconds of speech at a time**. [V] Streaming breaks average just over one minute. [V] The notes did not mention the 40 seconds.
4. **Two of the three "different now" points are not new.** A free phone app that listened and silenced the television over the home network existed in France on 7 January 2013. [V] Turning down to a level "to audibly notice when the principal program resumes" is in a US patent filed in 2003. [V]
5. **The "loved and killed" half is about another product.** ReplayTV, AutoHop, SkipMode and the Japanese recorders all skip adverts in **recordings**. [V] They do nothing for live viewing or streaming. Their popularity is not evidence for a phone that lowers the sound for a minute.

**In fairness.** [I] AdHush is four months old, must be sideloaded, and has ten methods to choose from. Five stars after four months is weak evidence about demand. Nobody has yet offered an easy, automatic one in a store and seen it fail. The need is real in surveys. But nothing I found shows that people want it enough to set it up, and nothing shows that it works through a phone microphone.

**How sure I am that it is new: 2 out of 10.**

**Narrower form that might survive** [I]: a normal iPhone or Play store app that does it *automatically* for any set. I found none. That is a difference in packaging, not in idea.

## 1. Ten ways to name this thing

| Who | Wording |
|---|---|
| Ordinary person | "mute the ads by itself", "quiet the commercials", "turn the telly down in the adverts", "tell me when the game is back on", "loud commercials" |
| Developer | "commercial detector", "auto mute tv ads", "ad duck volume webOS / Roku ECP", "adblock for TV", "ad break mute Home Assistant" |
| Researcher | "commercial detection in broadcast audio", "radio advertisement detection", "ad avoidance, tuning, presence, attention" |
| Patent lawyer | "monitoring a program stream and performing a task when target content is recognized", "audio hush level", "commercial ending notification" |
| Chinese | 电视 广告 静音, 广告 自动 静音, 广告 结束 提醒, 電視廣告 自動靜音 |
| Japanese | CM ミュート, CM 消音, CM 音量 自動, CM明け 通知, CM自動飛ばし |
| Korean | TV 광고 자동 음소거, 중간광고 알림, 광고 볼륨 줄이기 |
| German | Werbung stumm Fernseher, Werbung leiser, Werbepause, Werbung vorbei |
| French | couper le son de la pub, pub télé muet, fin de la pub |
| Spanish, Portuguese, Italian, Russian, Turkish, Polish, Hindi | silenciar anuncios tele, silenciar comerciais tv, pubblicità tv muto, выключить звук рекламы, tv reklam sessiz, wycisz reklamy tv, टीवी विज्ञापन म्यूट |

## 2. Limited searches run

| Where | What | Result |
|---|---|---|
| Apple's search interface, by script | About 65 wordings in 12 countries (us, gb, au, ca, in, de, fr, jp, kr, cn, tw, br; the last few of my list, es, mx, it, ru, tr, pl, nl, se, had not finished). About 980 apps, descriptions scanned. 2 queries gave no answer | **AdFade** (by hand, one tap). Control, Skipsy, PupQuiet as neighbours. No automatic one [V] |
| Google Play search pages, by script | 36 wordings, 15 languages. 575 apps, all descriptions scanned | Smart Remote Live. Three or four "loud adverts down" volume levellers for Android TV. No automatic one for any television [V] |
| GitHub search interface, by script | 36 wordings. 71 projects read by title | **About 25 new since July 2026** [V] |
| Hacker News search | 12 wordings, stories and comments | Three small posts: 19 January 2024 (1 point), 28 January 2025 (12 points), 1 December 2026 (24 points) [V] |
| Chrome Web Store, Firefox | 1 limited web search. 9 Chrome pages tried, 5 opened; 2 Firefox pages opened | Same tiny pattern: AutoMute 4 users, WhisperAds 17, Streaming Ad Muter 26, QuietBreak 3, TivySkip 2 [V] |
| Product Hunt | 1 limited web search | Only MUTR [R] |
| Patents | 1 web search, 5 pages tried, 3 opened | See section 5 [V] |
| Open web | About 25 web searches in English, German, French, Japanese, Chinese, Korean | FreeMute, Adblock-tv (France), a Reddit builder, Pi projects [V] |

**A limit you should know.** The shared allowance of web searches ran out while I was working. My last three searches (iPhone test versions; Chinese makers such as Xiaomi, Hisense and Skyworth; Japanese home-made devices) were refused. I did not search X, WeChat, Xiaohongshu, the Edge store, Google Scholar or Espacenet. My check of large companies rests on two web searches plus the first researcher's three.

## 3. Near matches

Closeness is my own judgement. [I]

| Name | Maker, date | What it does | How it differs | Use | Close |
|---|---|---|---|---|---|
| **AdHush, Android app** | socrtwo (US), begun 28 Aug 2026, version 0.28.5 of 20 Sept, repository touched 18 Dec | A phone by the television hears adverts, turns the set down over Wi-Fi, brings it back. Ten methods, among them words, a language model on the phone, jingles, silences | Not in a store. Three-minute wizard. No iPhone app. Its notes say a "real commercial break end to end" was "not yet observed" in the one described test, while the front page says "running in real living rooms" | 5 stars | **9** |
| **Commercial Killer** | jimcollinsworth, 14 Aug to 26 Nov 2026 | Android phone listens and looks, decides on the phone ten times a second, mutes the set | A workbench for experts. Mutes by infrared or a web call, so most phones cannot. Mutes, does not lower | 1 star | 7 |
| **AdFade** | Kyle Schoof, 24 Nov 2026, US App Store | You tap COMMERCIAL: the set mutes or goes low over Wi-Fi and your music plays. Tap again to return. Samsung, LG, Vizio. 0.99 dollars a month | **You** press the button, twice | 2 ratings | 6 |
| **Smart Remote Live, No-Ads IPL** | Ashutosh Agarwal, India | Phone mutes the set in breaks of live cricket, for satellite or streaming | Timed from the maker's side, live sport only | 10,000+ downloads, 17 reviews, 4.0. "didn't work for me" (29 Nov 2026) | 7 |
| **Howzat** | rushi, India, Jan to Sept 2026 | A Mac listens by microphone and mutes known cricket adverts; can call a home system | Needs a Mac and recorded adverts | 0 stars | 6 |
| **AdMute TV** | killerz3, Dec 2026 | App on an Android television. Mutes or lowers the sound during adverts in YouTube, Prime Video, Hulu, JioHotstar. Knows from the player's own state and on-screen "Ad" text | On the set, sideloaded, streaming only | 0 stars | 6 |
| **ad-mute-tv, tv-admute, roku-ad-mute, hulu-mute, Commercial Break (Samsung), AdShut, TV hyper muter, sports-ad-muter, dmking0728/adhush, ad-muter** | Oct to Dec 2026 | Each mutes one brand or one service automatically | Need a computer, a Pi, a camera or a developer setting | 0 or 1 star each | 5 |
| **Skipper** | fivestarspicy, 11 Dec 2026 | A Pi that covers and mutes adverts in live sport. The maker reports 97 to 98% of advert seconds hidden and 1 to 2% of game seconds hidden by mistake, on 49 recorded games | A box, YouTube TV only. Uses the **picture** | 0 stars | 5 |
| **Free Mute** | France, 7 Jan 2013 | Android phone hears a whistle or a snap of the fingers and silences the Freebox | You give the signal | Free on Google Play then; no trace looked for since | 5 |
| **Auto Volume Control & TV Tools** | Google Play | On Android televisions: "loud ads down, quiet dialogue up" | Levels loudness, does not know adverts | 50,000+ downloads | 4 |
| **Volume Leveler for TV, Hushlevel, Steadio** | Dec 2026 | The same | The same | 100+ each | 4 |
| **PupQuiet** | ecohome.one, 25 Oct 2026 | iPhone hears bangs and quiets the set over Wi-Fi | Bangs, not adverts | 0 ratings | 5 |

All rows **[V]** (own page, own README, or the store's data), except where a README was read only in its first part: tv-admute, Commercial Break (Samsung), The Clicker, Lower That, Football Ad Blocker, roku-ad-mute, ad-mute-tv.

**An observation.** [I] The makers who say it works look at the picture, at the "Ad" badge, or at what the television itself reports. One reads the sound's bitrate from a Roku once a second. Another found that YouTube switches off seeking during adverts. A phone that only listens uses the weakest signal in the room. AdHush's design notes say so: accuracy "will be materially below" the version with a cable. [V]

## 4. The attempts, checked

| Claim in the notes | What I found | Holds? |
|---|---|---|
| Mitsubishi and Toshiba dropped automatic skipping in spring 2011 after the broadcasters' attack of 19 November 2010 | J-CAST, 10 February 2011: the date and the attack are right. Mitsubishi said the function was "under review" from the spring models, did not deny it meant stopping, and said it decided "comprehensively" itself. Toshiba would not say. The page also asks whether nothing really changes because similar functions stay [V] | Yes. But it is skipping in recordings |
| AutoHop was sued and then bargained away | Wikipedia: works only on recordings of prime-time shows. Limits of 72 hours (ABC), 7 days (CBS), 7 days (Fox) after first airing. Not removed [V] | Yes, as "limited", not killed |
| TiVo ended free SkipMode on 2 November 2026 | The announcement of 4 September 2026 says so, and says a **paid** version will be tested with a 30-day trial. It worked only on finished recordings of popular prime-time shows. I found nothing after 2 November [V] | Partly. It is becoming paid, not dying |
| Fernsehfee failed because it needed a box and a signal service | The maker's press text of 6 September 2013 quotes tests in which the blocker worked without fault, for 99 euros. So a legal, praised, working one still faded. Insolvency headlines are from February and March 2026, twelve years later, and name the tax office [V] | The reason is not shown. This points towards weak demand [I] |
| Commercial Break: "appeal somewhat limited" | Right. The reviewer also says why: "I don't really need their help to do that", because he has a pause button. Quartz, the same day: "seems like it serves a rapidly dying market" [V] | Yes. **The notes say no stated reason was found. Two reviewers gave one: too small a need** |
| The independent ones needed people or servers to watch each channel | Commercial Break and Werbung vorbei detected breaks by algorithm, on servers. Only TV Werbefrei and ZAPP were done by hand [V for the first two and ZAPP; R for TV Werbefrei, page would not open] | Yes |
| MuteMagic discontinued, no reason found | Tech Junkie says so, and that users were "very satisfied" although it was "not accurate 100% of the time" [V] | Yes |

**Missed by the first researcher**: Free Mute (France, 2013), Adblock-tv (Michael Guilhermet, France, January 2020: a Pi and a camera watching the channel logo; never sold), an ESP32 camera project (January 2025), a Reddit builder asking in May 2026 whether anyone would pay. [V]

## 5. Sources re-opened

**A. RadIA (arXiv 2403.03538, March 2024), read again in full.** This carries "what is different now".
- The notes say: words alone are enough to tell most adverts; score 87.8 out of 100 on clean radio.
- The paper says: 87.76 came from a model trained on hand-marked adverts, on 184 hours of seven Spanish radio stations, judging **windows of 40 seconds**. "The inference performs best with the lengthiest window." Shorter windows lose context. It ran on a large graphics card, not a phone. [V]
- It measured the system's output against hand marking. It says nothing about people. It was not live.
- So with a break of about one minute, a phone that waits for 40 seconds of words quiets little of it, and brings the show back late. Other signals would have to do the work. Those signals (silence, loudness, jingles) are old. [I]

**B. McGranaghan, Liaukonyte and Wilbur, Marketing Science 2022, read again (University of Delaware copy).** This carries the need.
- 1,155 US homes, 3,659 people, July 2016 to June 2017. It measured what people **did**: the set's channel, who was in the room, whose eyes were on the screen. All the numbers in the notes are right. [V]
- It does not measure muting, and the paper never mentions it. Channel tuning was worked out from the **sound**. A silenced set could not be matched that way. The 96.3% may therefore already mean that few people mute. The paper does not discuss it. [I]
- The numbers can be read against the candidate. People leave the room or look away, at no cost, and look at the screen for 7.7% of advert seconds. That is an old, free way of not minding. [I]

**C. The mute survey (All About Cookies, March 2026, 1,000 US adults).** What people **said**: 74% look at the phone, 38% leave the room, 32% stay and mute. No question wording, no method beyond "a survey platform". [V, through a page reader] A second survey, Sharethrough, December 2021, 1,000 people in the US and Canada: 36% "often mute", and of those 46% because adverts are too loud or annoying. [V, TV Tech] Both are stated behaviour. I found no measurement of how often people really mute.

**D. "A small language model on the phone is free for app makers."** True, but Apple's documentation says a request can be refused when the app is **in the background** and over the system's limit. [V] So the app would have to stay open on the screen all evening, on the device that 74% say they pick up in the breaks. [I]

**E. Patents.** MUTR's US 9,743,138: all three independent claims need "a dongle configured to plug into an output port". A phone app seems to fall outside. [V for the text; I, not legal advice, for the conclusion] US 7,012,652 (hush level, 2003) has expired. US 7,872,691 (commercial ending notification) would not open.

## 6. Large companies

- Two searches (Samsung, LG, Hisense, Vizio; Google TV, Fire TV, Roku, Alexa) found no one shipping or announcing it. [R] They sell adverts, so they have a reason not to. [I]
- The loudest part is being fixed by law and by volume-levelling apps on the set. [V for the apps]

## 7. What I could not check

- Anything after TiVo's change on 2 November 2026.
- Whether AdHush or Commercial Killer work in a real room. Neither publishes a measured score by phone.
- Downloads of AdHush's Android file (GitHub's release data was not open to me).
- Whether YouTube pauses an advert when you mute the set (the Roku thread did not load).
- Reddit, X, WeChat, Xiaohongshu, Edge add-ons, Google Scholar, Espacenet.
- The Apple stores of Spain, Mexico, Italy, Russia, Turkey, Poland, the Netherlands and Sweden.
