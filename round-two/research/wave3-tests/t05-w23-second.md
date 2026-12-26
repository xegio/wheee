# T05, W23 "Half an ear": second test

Written by the researcher, 26 December 2026. Tags: verified (source opened and says so), reported (secondary), inference.

## Leads the first test left open

- **SportNaad is not the thing** (verified, full App Store description through Apple's lookup, 26 December 2026). First release 30 November 2026, version 2026.12.1, 0 US ratings, seller SPORTNAAD LTD. It is AI speech written ball by ball from the T20 cricket score, in English or Hindi, for "at work, on the bus, in the kitchen". Every ball is spoken clearly. No murmur, no rise with excitement, no step back, and not the real commentators. It "can run a minute or so behind the TV pictures". It does show a maker selling to the same ordinary moment.
- The website sportnaad.com was refused (shared page budget spent).

## The study, read through the page tool (arXiv 2609.17923)

The page tool's reading of the whole paper, not my own eyes on the PDF. Verified in that sense.
- 317 videos of 8 sports (American football, baseball, basketball, ice hockey, racing, rugby, soccer, volleyball), about 2 hours each, cut in 2-second clips. A "highlight" is whatever the official highlight reel contained.
- Best sound-only model: mean average precision 41.79, overlap (IoU) 27.49. Voice only 37.39; background only 33.52. Best single pick per match right in 86.9% of cases.
- Highlights are only about 1.5 dB louder on average than the rest, with large overlap. The authors say fixed thresholds do not suffice.
- **It over-fires.** 7.53% of clips are highlights; the best sound model marks 21.58%, 2.87 times too many, in fragments.
- Whole recordings, offline. Nothing on live use, delay or listeners.
- Meaning (inference): 21.58% of two hours is about 26 minutes of "clear" speech, not "perhaps ten clear bursts". Missing no goal and staying quiet pull against each other.

## Searches
- Apple store: 5 of 7 wordings answered (US, India, Korea, China), 2 refused. Nothing that does it. GitHub, 12 wordings on names and descriptions: nothing. Hacker News, 5 wordings: nothing relevant.
- Web in English, Japanese, Korean, Chinese: nothing that does it.
- "Musen" and "Soccer RadioTv Sync" (16 April 2026, 1 US rating) opened through Apple's lookup because a search threw them up: not this (verified). The second only delays radio to match the TV picture.

## The mechanism is 31 years old

- **AudioStreamer, MIT, CHI 1995** (verified through the page tool). Three recorded news streams at once. The streams you do not attend to stay in the background. At a salient moment (story boundary from captions; change of speaker plus pause for BBC radio) the program sounds a short tone and raises that stream by 10 dB, fading over about 5 seconds. That is "murmur until something happens" for radio news, as a laboratory prototype. Not live sport, not triggered by excitement, nothing found on stepping back.
- No formal user test. Informal reactions split: exciting to some, confusing, tiring and impenetrable to others (verified).
- **US patent 7982806, "Broadcast receiver"** (verified through the page tool; owner and dates not shown). Listens to the sound of a second channel for highlight scenes such as scoring and swaps that channel, picture and sound, into the foreground. Excitement by sound alone bringing a background broadcast forward. No murmur, no step back.
- French and Spanish wordings: nothing that does it. GitHub, 6 more wordings limited to code touched since 1 May 2026: nothing.
- **HypePulse** (verified, Product Hunt page): free Chrome extension for cricket fans who work or study with other tabs open. A "Hype Score" from run rate and recent events; a notification only at the most intense moments. Match data, not sound; plays no commentary. Launched about 9 months before the page was read; almost no votes shown. Same need, met by an alert.
- Google Play searched by one site-limited web search: talkSPORT, Cricket Voice Commentary, Commentary: We Speak Sports, Cricket Radio, Rugby Radio Live, AudioLiveScore, a store feature on football sound. Titles only, except AudioLiveScore.
- **AudioLiveScore** (verified, Google Play page, updated 8 December 2026, 100+ downloads, maker GBVision of Prague): spoken play-by-play in six languages. Nothing on murmur or rising.
- Browser add-ons that mute or lower sport streams: titles seen are for adverts and for levelling volume, none for excitement (reported, not opened).

## The iPhone door

- **Sound Relay Equalizer** (verified, App Store description, released 11 November 2026, 20 US ratings, needs iOS 27). Passes the sound of any app through its own equaliser after the user picks it in Control Center. So changing another app's sound on an iPhone does work for a small maker.
- Its stated limits (verified): the app must be running; after a restart it must be opened once or started by a Shortcut; if headphones drop it goes silent; AirPlay speakers such as HomePod are not supported. The restart problem is milder than the idea's text says.

## More prior art for the mechanism

- **US patent 9693030, "Generating alerts based upon detector outputs"** (verified through the page tool; claims priority to a 2013 provisional filing; owner not shown). The viewer keeps playback muted or low; when a chosen topic's words appear in a watched part of the picture the volume goes up, example level 1 to level 10, then back down. Trigger is text on screen, not voices. No step back found.
- **Nomadic Radio, MIT, 2000** (verified through the page tool). A news broadcast can play in the background, but what comes forward is messages, not moments of the broadcast. Two novice users, 2 to 3 hours over 3 days, opinions only. Not this idea.
- **US patent 5946050, Samsung, about 1996** (verified). Listens to a broadcast for a keyword while a circular buffer keeps the sound from before it. Used to find a web address or start a recording, not to raise the sound.
- US7817017 "Television audio monitor": the page came back without text. **Not read.** US11910060 and US11025985: refused; first pages not read.
- Brad Templeton's February 2026 essay on machine help for televised sport: opened, nothing on this idea.

## The second study (arXiv 2501.16100), read through the page tool

- About 700 five-second football sound pieces, half highlight and half not. 89% is accuracy on that evenly split test. Offline; architecture withheld under a secrecy agreement; the authors list crowd noise and chants after a goal as false alarms, and quiet crowds as misses.
- What 89% means in a real match (inference, my arithmetic): if 7.5% of the match is highlight, as in the first study, and the rate is 89% both ways, about 4 in 10 "highlights" flagged would be real.
- So the idea's evidence is weaker than its text says: both studies are offline, neither measured missed goals, delay or listeners, and the larger one over-fires almost threefold.

## Why nobody has done it

- The sound trick was known in 1995 (verified), so it is not a new idea in the laboratory. Excitement by sound has been patented for television (verified).
- On iPhone the door really was shut until iOS 27 (reported by the idea's researcher; the open door is verified through Sound Relay). On Android and the web, a radio app holding its own stream could have done it for years (inference). No broadcaster did, as far as found.
- The likely reason is good substitutes (inference): a goal alert costs nothing, and commentators already shout, so a low radio does a crude version. Radio and television also have people who do the selecting, such as goal round-up programmes that cut to the ground where something happens (general knowledge, not checked here).

## Verdict

**Stands as never done, as a product; weakly.** Confidence that no product does it: about 70%. New or different: 5 (the core move is in a 1995 prototype and in patents; the unintelligible murmur, the excitement trigger and the step back together were not found anywhere). People would use: 3.

Two parts of the description should be corrected if it is kept: "perhaps ten clear bursts and miss no goal" has no support, and it reaches sports fans who like commentary, not "the vast majority of people".

**Strongest honest form.** A switch inside an app that already carries the live commentary: "murmur until it matters". Match data decides that something happened, since that is reliable for goals and wickets; the sound decides where to step back to and when to sink again. The listener sets how often it may surface. It should be sold as calm company, not as never missing anything. First test: one recorded match, about ten fans, murmur against the same radio turned low, counting goals missed, false rises and which they would keep. If low volume does as well, drop it.

**Best argument against.** Nobody was found asking for it in two rounds of searching. HypePulse, for the same working fan, drew almost no votes. The 1995 listeners split, some finding the shifting voices confusing and tiring. Stepping back also puts the listener behind the match, so a phone alert or a neighbour's shout may come first (inference).

## What was not done

20 web searches (English, Japanese, Korean, Chinese, French, Spanish). 12 pages opened, two without text; about a dozen other tries refused because the shared page budget was spent. Not opened: sportnaad.com, the iOS 27 article, Apple's forum threads, FootballPen, Football Lover FM. Apple's store refused 5 of 11 wordings. The stores of China and Korea were asked once each, with no results; no Chinese Android store or Korean or Chinese forum was searched directly. GitHub was searched on names and descriptions, not code.
