# Unanswered software wishes on Stack Exchange: notes

Status: finished, 26 December 2026. Written by the researcher. Every row is in [the ledger](wishes-stackexchange-ledger.md).

**Result in short.** 701 rows judged, 56 marked K. 45 of those 56 are one wish in different words. Two candidates, both with real weaknesses. One strong wish (switch off the commentator) fell because it was built in 2026, twice.

Tags: **verified** = the source was opened and says so. **reported** = a secondary source or a search result says so. **inference** = the researcher's own reasoning.

## What was obtained

- **Software Recommendations: complete.** Posts and comments from the Stack Exchange data dump of 30 September 2026 on the Internet Archive ([item](https://archive.org/details/stackexchange_20260930)). 23,367 questions; 18,209 have no accepted answer; 8,890 have no answer at all. (verified, counted from the file)
- **Android Enthusiasts, Ask Different and Super User: partly**, through the public interface api.stackexchange.com. The most voted 800, 800 and 1,200 questions without an accepted answer were requested, plus phrase searches. 3,532 different questions came back. The dump files of the first two broke off again and again while downloading and were given up. (verified)

## How rows were chosen

1. Software Recommendations: no accepted answer, no answer with 6 votes or more, no developer tag. That leaves 10,526. They were ranked by votes plus views divided by 3,000. The researcher read the first 1,150 titles and coded **every one of the first 400**.
2. From places 401 to 1,150, 39 rows were picked by eye. Another 28 came from a search for words about the physical world, and for answers that say nothing exists. These two groups are a selection, not a full pass.
3. Android 89, Ask Different 60 and Super User 40: the highest questions whose title reads like a wish.
4. 45 questions in the family "which program just did that?", found by phrase search, with or without an accepted answer. At least one also stands in section E.

**Not reached:** about 9,400 lower ranked questions in the filtered set, and most of Super User. **Coding was from titles and figures**; full texts were read only for about 35 rows. "N" is the largest group (297) and also holds how-to questions about one old version of a system.

**A limit of this register:** people here ask for a replacement of something they know. Only a handful of the 1,150 titles describe something new. Votes are also small: 41 is the highest score of any row that passed the filter. (verified for the file)

## Candidate 1: "What just did that?" (never done on a computer; partly done on Samsung phones)

**What it is.** Your computer makes a sound, flashes a black window, or throws you out of what you were typing. You press one key, and it tells you in one sentence which program did it, and offers to stop it.

**Who wants it**
- 45 questions on the three sites ask for exactly this about a sound, a flash, a stolen cursor, a camera light, a pop-up or a wake-up. Together they have 1,737,007 views. (verified, from the interface; views are not people)
- [Preventing applications from stealing focus](https://superuser.com/questions/18383): 221 votes, 132,235 views. [How to know which program has just played sound?](https://apple.stackexchange.com/questions/110702): 62 votes, 95,428 views. [A command window pops up and disappears](https://superuser.com/questions/1656773): 56,645 views. [Which app on an iPhone just made a sound?](https://apple.stackexchange.com/questions/232485): 5,910 views, no useful answer. (verified)
- A Samsung forum thread about one mystery sound has [292,342 views](https://us.community.samsung.com/t5/Galaxy-S-Phones/Phone-making-a-random-notification-sound-with-no-notifications/m-p/2322529/highlight/true). (verified)
- In their words: ["Is there any kind of 'What beeped?' application?"](https://boards.straightdope.com/t/anyone-know-of-a-what-beeped-app-for-mac/676668) (2013). "I would pay damn good money for something for my android phone" (same thread). ["I'd like some way to simply ask my Mac what the most recent alert was"](https://9to5mac.com/2017/07/13/identify-a-mac-sound-feature-request/) (2017). ["Or have a log of where each sound comes from?"](https://talk.macpowerusers.com/t/finding-where-a-sound-came-from/35244) (2023). [The same question to Microsoft](https://techcommunity.microsoft.com/t5/windows-10/windows-10-often-plays-unfamiliar-notification-sounds-without/m-p/4520586) in May 2026, answered with "turn off apps one by one". (verified)
- **The best evidence is a slice of it that exists.** [Appwatch](https://play.google.com/store/apps/details?id=com.tafayor.appwatch) on Android does one event only: which app showed that pop-up advert. It has over 10 million downloads and 4.5 stars from 164,000 reviews. [Its sister app](https://play.google.com/store/apps/details?id=com.tafayor.hiddenappsdetector) has over 5 million. (verified)

**What exists**

| Product | What it does | What is missing |
|---|---|---|
| [Nice Catch](https://www.sammyfans.com/2022/05/13/samsung-nice-catch-good-lock-2022/amp/), a module of Samsung's Good Lock, since 2020 or earlier | Lists which app vibrated, showed a message or an advert, woke the screen, changed a setting. Good Lock itself has [over 10 million downloads](https://play.google.com/store/apps/details?id=com.samsung.android.goodlock) (verified) | Samsung phones only. [Samsung's own list](https://www.samsung.com/in/support/mobile-devices/explore-good-lock-and-how-its-applications-enhance-your-samsung-device/) does not include sounds (verified). How many use the module is unknown |
| SoundSource ($45), eqMac, Windows volume mixer | Show who plays sound **now** ([Six Colors, October 2025](https://sixcolors.com/post/2025/10/how-to-tell-whats-playing-audio-on-your-mac/): Apple "doesn't offer a system-wide 'what's playing that sound' tool") (verified) | A beep is over before you look |
| Process Monitor, fs_usage, small focus loggers on GitHub | Record everything, or one kind of event | For experts; must be running before it happens |
| [Audio Log](https://chromewebstore.google.com/detail/audio-log/dabjhghjfjdajkmbealmmikaklobanfn) for Chrome | History of tabs that played sound; 33 users (verified) | Browser tabs only |
| [TrillMark](https://setapp.com/apps/trillmark) for Mac | Gives each app its own alert sound, keeps a short history (verified) | Only alerts that show a banner, which are not the mystery ones |
| [ShortcutDetective](https://daringfireball.net/linked/2020/02/24/shortcutdetective) | Which app takes a keyboard shortcut (verified) | One event |

Searched in English, Japanese, Chinese and Russian. Nothing was found that answers after the event, for all kinds of event, on a Mac or a Windows PC.

**Can an assistant do it?** A chat window cannot see which program made a sound a moment ago. (inference) An assistant built into the system could be given this.

**Why nobody has done it.** The tools are written by experts, one event at a time, and named after the event. (inference) No technical wall was found on a computer. On a Mac, [a documented property](https://developer.apple.com/documentation/coreaudio/kaudioprocesspropertyisrunningoutput) says whether a given program is sending out sound (verified that it exists; which version brought it was not confirmed).

**Limits**
- iPhone: not possible for an outside app. (inference)
- Android: [the interface that reports playing sounds](https://developer.android.com/reference/android/media/AudioPlaybackConfiguration) lists no method that names the app. (verified) So on Android the answer for a sound would be a good guess from other signs.
- It must run all the time and needs wide permissions.
- System sounds are played by the system itself for another program, so the first answer may be "Windows". Someone who tested this in December 2026 [describes it](https://itechtics.com/identify-programs-making-sound-windows). (verified)

**Best argument against.** It is a repair tool, not a joy. Most people hear a mystery beep a few times a month, shrug, and never think to install something. The people who care find the cause once and then have no more use for it. Samsung built nearly the whole idea and few seem to know it. And Apple or Microsoft could add it in one update.

Scores: people would use it 6, need is real 8, new 5, can be built 8.

## Candidate 2: "The missing player" (tried but failed)

**What it is.** You put real cards on your own table, stand your phone at one place, and it plays that hand. It sees the table through its camera and says aloud what it plays, so one person, or a couple who need a third, can have a real game.

**Who wants it**
- [The question of 2018](https://softwarerecs.stackexchange.com/questions/52022): "I prefer to play with real cards than on the computer (not to mention my grandchildren!), but sometimes there aren't enough people for a game. I wonder why no one has yet made a software to which you can show its hand..." 5 votes, 87 views, no answer. (verified) That is thin.
- Card games in general are common: 25% of Americans play standard card games at least monthly and 28% play board games at least monthly ([YouGov, June 2026](https://yougov.com/en-us/articles/54943-what-americans-think-about-board-games)). (verified) Playing alone was the third most common feature of board games published from 2020 to 2025 ([Wargamer on a study of 104,000 titles](https://www.wargamer.com/board-games/new-academic-research-shows-solo-board-games-bigger-than-you-might-think)). (reported)
- Nobody was found who counts how often a game fails for want of a player.

**Who tried.** Thomas Bothe, Technical University of Munich, bachelor thesis, 15 August 2014: [Interactive Schafkopf: Extending the Real Game with Virtual Players](https://collab.dvb.bayern/spaces/TUMinfar/pages/77832380/14SS+-+BA+Interactive+Schafkopf+Extending+the+Real+Game+with+Virtual+Players). It gives "a solution for replacing one human player in a real card game by an AI", with a webcam and a projector. (verified, abstract only) No product or later work was found. Why it stopped: it was a student project that needed a projector over the table, for one Bavarian game. (inference) Its user test could not be read.

**What exists.** App stores hold card games with computer opponents, and tools that recognise a card in a picture. No app was found in which the computer takes a seat at a table with real cards (English and German searches). Robots that play mahjong at a real table exist [in research](https://arxiv.org/abs/2603.25405). (verified)

**What is different now**
- No projector is needed: the phone can speak, and the human moves its cards. (inference; possible earlier, not done)
- Cards lying anywhere on a table can be found and named in live video with ordinary cameras; [a 2026 system](https://arxiv.org/abs/2607.02090) does it for trading cards and gives away its code. (verified, abstract)
- Playing engines for trick games such as Skat exist and are [still being improved](https://arxiv.org/abs/2512.15435). (verified, abstract)

**Best argument against.** Someone who wants to play alone already has thousands of apps that deal, shuffle and score at once. With real cards somebody must show the phone its hand without looking, move its cards and shuffle after every round. One misread card spoils the game. The wish was voiced by one person, and the closest attempt had no successor in twelve years.

Scores: people would use it 4, need is real 4, new 6, can be built 6.

## The wish that fell: switch off the commentator, or the laughter

It began with [Laugh track removal software](https://softwarerecs.stackexchange.com/questions/13466) (23 votes, 4,427 views, no working answer) and widened to "turn down one sound in what I watch". It had the best demand of anything found, and it is too late.

- **Demand:** in a survey of 2,002 UK consumers for the shop AO, 49% of football fans sometimes mute the commentary and 22% often switch the sound off ([Advanced Television, July 2026](https://www.advanced-television.com/2026/07/08/study-half-of-uk-football-fans-mute-the-commentary/)). (verified)
- **Earlier attempts:** filters for the vuvuzela horn in 2010 ([EyeTV](https://dc.fortune.com/2010/06/24/world-cup-vuvuzela-filter-the-future-of-internet-tv), and VuvuzelaOff for iPhone, 106 US ratings). In October 2014 the Swiss tinkerer Martin Born collected money for a [small box that removes commentators](https://www.turi2.de/aktuell/fussball-kommentatoren-sollen-schweigen/). (verified) How it ended could not be read.
- **Browser versions, almost unused:** [Voice Off](https://chromewebstore.google.com/detail/voice-off/fcbldjplcabocjkgapjjmapmmfnafjco), 65 users. [Laugh Track Remover](https://chromewebstore.google.com/detail/laugh-track-remover/nkekglpgplooilelpedjbheimoncmmjj), 108 users, 2.6 stars; it mutes everything while people laugh. [NoMusic](https://chromewebstore.google.com/detail/fepfnjijcojaoihcekfhonohejglmdbc), 2,000 users. [Commentary Off](https://chromewebstore.google.com/detail/x/lebnjckiniemeoakbkplpncbigapofpa), October 2026, with real separation on the computer itself: 38 users, 1 star from 2 ratings. (verified)
- **The large version is on sale.** Samsung's 2026 televisions let the viewer [set commentator and background separately](https://www.samsung.com/us/support/answer/ANS10013553/). (verified) [Xataka México](https://www.xataka.com.mx/territorio-samsung-mexico/mejores-funciones-teles-2026-samsung-esta-escondida-asi-puedes-callar-a-comentaristas) calls it one of their best functions, and hidden too deep. (verified) Since December 2026 the sports mode [covers eight sports](https://www.whathifi.com/tv-home-cinema/televisions/samsungs-ai-sports-mode-now-works-with-more-than-just-football-but-theres-a-catch). (verified) Peacock [announced the same](https://brobible.com/sports/article/peacock-audio-enhancements-announcers-fans) for its streams. (verified)
- **Verdict:** the new ability that would have made the difference has been used, by the largest television maker and by a small extension with the same promise.

## Other near misses

- **Race the driver of the train you are on** ([41 votes](https://softwarerecs.stackexchange.com/questions/4045), the highest of all rows that passed the filter). You drive a simulated train on your phone while the real one runs, and the smoother stop wins. A comment with 16 votes says "I don't believe such a thing exists as of today". Nothing was found in English or Japanese. Falls because it is a game for railway lovers, and the question has only 1,216 views.
- **Search everything I have ever read in my browser** (14 and 12 votes, two questions). Fetching.io, which one of them wants to replace, is one of several earlier tools. Not dug: other researchers of this project hold that ground.
- **Volume that follows the noise in the room** (2 votes). Not dug. Some headphones and televisions do it. (inference)
- **Photos without blur for shaking hands** (14 votes). Not dug. Newer phone cameras do much of it. (inference)
- **Tell me when I must turn back to be home in time**, however I wander (2 votes, 30 views). A pleasant idea with one voice.

## Never-done leads

- Drive a simulated version of the train or bus you are sitting in and be scored against the real driver by the phone's own motion sensor.
- A walk with no route, which speaks only when you must turn back to be home on time.
- "What just did that?" for the whole home: a listener that names the appliance that beeped.

## Searches and counts

34 of 35 web searches used, in English, German, Japanese, Chinese and Russian. App store searches were tried as well; Apple's interface refused some of them, so its result is incomplete.

## Could not open

- softwarerecs.stackexchange.com itself: a robot check. The data dump and the interface were used instead.
- Dump files for Android Enthusiasts and Ask Different: the download kept breaking off.
- wemakeit.com page of the 2014 box "no commentator", and its archived copy: script check, then refused. The outcome of the campaign is unknown. The article on basicthinking.de came back empty.
- SamMobile's article of September 2026 on finding which app makes notification sounds: script check, then the page budget was used up. It may describe a newer Samsung function.
- VideoHelp forum threads on laugh tracks and announcers: robot check.
- Sky forum and Product Hunt (StadiumVoice AI): script check.
- GitHub pages of the focus loggers and of two laugh-track removers: no access, so no star counts.
- apkmirror (downloads of Nice Catch), alternativeto.net, macmost.com, winhelponline.com, techbook.de: refused.
