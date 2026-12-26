# Second hearing: the two ideas that were never checked

The researcher, 26 December 2026. Tags: **[V]** verified (source opened), **[R]** reported, **[I]** inference.

## 1. Why each was dropped (earlier notes)

- **Five Minutes Away.** [V] Never dropped on evidence. Its quick check was stopped to save usage (`third-batch-outcome.md`; `audit/method.md` section on kills: "Nothing"). Nearest thing in the inventor's note: Don't be late! - Delay Tracker, logged by hand, 0 ratings.
- **You keep saying that.** [V] The same: check stopped, nothing decisive found. Nearest: `know-yourself` on GitHub, September 2026, 0 stars.

## 2. Running log

### Five Minutes Away: first sweep
- Apple's store by script (US, JP, KR; the search answered 403 for about half the queries, so this is not complete), listing texts read:
  - [V] **Late Meter** (JP maker, 29 Nov 2026, 0 US ratings): "How many minutes have passed since they said they were almost here?" A joke taxi meter started by hand; has an extra charge for the "Almost here" scam. Same joke, no old messages.
  - [V] **Now leaving: lateness timer** (Aug 2026, updated 22 Dec 2026, 0 JP ratings): press start when you send "on my way", stop when you go out of the door; averages by week, month, year. This is the self-directed half of the idea, by hand.
  - [V] **MEETPING** (KR, Jan 2026, 0 ratings): lateness count and minutes per friend; everyone must join. Its opening line is the complaint: the friend who says "leaving now" and turns up 30 minutes later.
  - [V] **Ody** (KR, Dec 2025, 0 ratings), **Nearly ETA** (Dec 2026, 0): live arrival, the other person must share.
  - [V] **CommutePilot** (Oct 2026, 0): learns your real commute from hand check-ins. **Task estimate and record** (JP, 7 Dec 2026, 0): last time's real duration becomes the next estimate, by hand.
- [V] GitHub search, 17 phrasings: nothing pairs "on my way" with an arrival.
- [V] **Twist** (2012, 6 million dollars raised): learned your own times between two places from repeated trips and told the others. Not from messages.
- Web search in English and Japanese: chat analysers only. A US patent on "Electronic meeting time of arrival estimation" (11,144,886) and one on "Arrival predictions based on destination specific model" (10,801,850) turned up; page tool out of budget at first try.

### The wider form, "how long this really took last time": first sweep
- [V] **Arc Timeline** (iPhone, Nov 2016, last version 5 May 2026, 425 US ratings, 4.2): records places by itself; "average visit durations"; "Compare individual visit statistics to your averages". So the place half of the wider form has existed for ten years, on subscription, for people who install it beforehand.
- [V] **Where was I?** (Jan 2026, 20 US ratings): imports Google Timeline, "Per-location stay-duration chart". **Tovia** (Nov 2026, 2 ratings): visit durations. **Lobo** (Apr 2026, 2 US ratings): imports Google Timeline, chat over it.
- [V] **Timealyzer** (GitHub): time spent at one named place from a Google export, on the command line.
- [V] **Dawarich's timeline statistics page**, run by the researcher in a browser with a made-up month (30 working days, one shop visited 30 times for 38 to 62 minutes). It printed 155 km, "0 places visited", "Traveling: 0.0 hours". No duration per place, and it misread the present phone export as raw points.
- [V, from that page] Google moved Timeline onto the phone in late 2024 and kept by default only a short stretch, so many people no longer hold years of it.
- Nothing found works out job lengths (a passport, a wardrobe, a visit) from old mail, messages and photos. All others found ask you to time yourself.

### You keep saying that: first sweep
- [V] **know-yourself** (GitHub, instructions for an assistant with file access): takes WhatsApp, iMessage, mail and more, and finds your patterns. Its readme gives the best warning: a pattern held at 93%, then 46%, 8% and 0% when the matching rule was tightened; "a wrong finding about a person doesn't feel wrong. It feels like insight." It is about habits (apologising, softening), not about one thing told to many people.
- [V] **AI Psychologist's Notebook** (GitHub, July 2026): plan for the same, by upload; readme lists phases, not results.
- [V] **corpus-crm** (GitHub, Sept 2026): joins iMessage, WhatsApp, Instagram, Messenger, Gmail and photos, resolves the same person across them, about 30 views, open to an assistant's questions. The plumbing exists.
- [V] **iMessage Export & Analyze** (June 2026), **TalkRank** (KR, 13 KR ratings; combined statistics over several chats, top keywords): judge a chat, not your side across people.
- App Store searches for "have I told you this", "who did I tell": nothing. Japanese apps **Hanashitane** (Aug 2026, 0) and **Recall** (July 2026, 0) keep a hand-written note of what you told whom.

### A turned form of the second idea: "What you haven't told her"
Same raw material (only what you wrote, across people), used the other way round: before you ring or meet someone, it shows the news of yours that others have heard and she has not. "You told five people about the new flat. Not your sister." It also warns "she has had the dentist story twice".
- [V] According to PubMed, Gopie, Craik and Hasher 2010 ([DOI](https://doi.org/10.1037/a0019703)), abstract: knowing whom you told a thing ("destination memory") is a separate and weak skill; older adults were worse at it and more confident they had *not* told someone when they had. Facts told to pictures of famous people in a laboratory, not friends.
- Search results, not opened [R]: Raeo ("Remember what your friends told you, before you see them"), Kept Journal ("remember what they told you, weeks later"), BetterFriend, Obliga, Intriq. All about what *they* said, and by hand as far as the titles tell. A page on succeedsocially.com is titled "It's Common To Not Be Able To Recall Details Of Your Life Or Recent Activities Right Away".
- [V] GitHub, 7 phrasings: nothing.
- [V] **Raeo** (page opened in the browser; iPhone, waiting list, beta): reads your calendar, briefs you before you meet a friend, but on what is going on in *their* life, and only from what you tell it afterwards. **Kept Journal** (iPhone and Android): talking points about them, from notes you dictate. Neither looks at your own news or old messages. **Obliga**: calendar chores.
- [V] succeedsocially.com describes going blank when asked what you have been up to: "It's just how memory works." It gives no tool, and says to treat it as minor.
- [V] **LINE Yahoo** showed a prototype on 28 August 2026 that makes a short video of memories from chat and album; rollout planned within fiscal 2026. Large owners of messages are starting to look back through them.

### The most important find: Textlore
[V] Page opened in the browser, front page and comparison page read, demo search looked at, program neither downloaded nor run (house rule). https://textlore.app/, last updated 22 October 2026, version 1.1, made in Chennai by one maker, Mac with macOS 26, 29 dollars once.
- Reads iMessage **and** WhatsApp for Mac together, on the machine, with Apple's own on-device model. "The first full scan of a long history can take hours."
- **Recs**: what friends told you to try, "sorted by how many people recommended it". That is counting one thing across many people, the machinery of "You keep saying that", pointed at the friends instead of at you.
- **Promises**: "What you said you'd do, and how late it is." That is pairing what was said with what was done, the machinery of "Five Minutes Away", pointed at to-dos.
- Its page names neither "what you keep telling people", nor "whom you have not told", nor how long "on my way" really is.
- Users: no number given; "20 left at $29" suggests sales in tens (inference). Its download counter could not be read.
- What it means: both ideas are buildable today on a Mac, and one maker is one feature away from each. It also shows that the need has not yet pulled a crowd.

### Evidence that people do export chats for fun
[V, Apple US listing data, 26 Dec 2026] The Cringe: Chat Wrapped, 1,177 ratings since May 2026; NARYA: Chat Wrapped & Recap, 283 since January 2025. So exporting a chat on a phone to be amused by it is something thousands do. These count messages and reply times. None whose listing was read turns "five minutes" into minutes.

## 3. What could not be done
- The page tool refused all but three requests (shared allowance used up). Not opened: US patents 11,144,886, 10,801,850 and 9,672,270; the MacStories and TidBITS reviews of iOS 27's Siri; an article headed "Siri Can Send Your WhatsApp Messages. It Still Can't Read Them."; the YouGov page headed "Brits say longest they've waited is 46 min, but admit to leaving others waiting for just 19 min" [R, title only]; the "dear model" essay on the reflex to check whether you have already told someone a story.
- Apple's search refused about half the queries. Google Play was not searched by itself. Reddit not reached.
- No assistant was asked. So "an assistant would not do it" is inference throughout.
- 24 web searches, English, Japanese, Chinese, Korean, German.

## 4. Verdicts

### A. Five Minutes Away: stands as never done, in a narrower and funnier form; the wider form falls
**Strongest honest form, "What Tom means".** On the phone, you share one chat (WhatsApp exports a single chat from its menu; background knowledge, not checked today). In a minute you get Tom's phrase book, measured: "'Five minutes': 19. 'Just leaving': 41, from 38 times. 'I'll ring you tomorrow': rang 3 times out of 11. 'One drink': home at 1.10." Every line opens the messages behind it. One for yourself too.
*Defender.* Nobody measures words against what happened next; every chat analyser counts messages. Three makers in Japan and Korea built the joke or the complaint by hand since January 2026. Full value on day one, one person, no log.
*Prosecutor.* You already know Tom is late. Arrivals often leave no message, so many lines rest on three cases. Live location answers the real question. An assistant given the exported chat could probably do it if asked (inference, untested), so what is left is only that nobody thinks to ask. After Tom, three more friends, and then it is done. Turned on a partner it is a charge sheet. The hand-made neighbours all have 0 ratings.
**The wider form falls.** For places and trips: Arc Timeline has compared each visit with your average since 2016 (425 US ratings), and newer ones do it from a Google export. For one-off jobs (passport, wardrobe): no product found, but the first and last mail about one matter is a single question that an assistant with the mailbox can answer, and the need is a few times a year. It is not "tried but failed" either: the makers are alive, and nothing named explains a change.
New 7, wanted 4, buildable 7.

### B. You keep saying that: stands as never done as first written, but weak
*Defender.* No tool found counts how many different people heard the same thing from you. Nobody else can know it, since each friend heard it once. A symptom, a wish to leave, a wish to move.
*Prosecutor.* A mirror looked into once. Computer only. The nearest maker watched a "93%" pattern fall to 0% when the matching was tightened, and warns that a wrong finding "feels like insight". You usually know that you want to leave your job. No evidence found that anyone does this by hand or asked for it.
New 6, wanted 3, buildable 5.

### C. Turned round: "What you haven't told her"
You are ringing your mother. "Since you last wrote to her: the new flat (you told five people), the bicycle crash (three), Sam's exam. She has had the dentist story twice."
*Defender.* The same raw material, but it is met again before every call or dinner; a wrong line costs nothing; it is warm and not a verdict. Going blank at "what's new?" is common enough to have its own advice page. The tools that exist keep *their* news, by hand. An assistant would need your whole outgoing post, split by person, and subtract.
*Prosecutor.* The large hole: it cannot hear what you said aloud, so for the people you ring most it is wrong most. The people for whom it is right are those you write to seldom. Some things were kept from her on purpose, and the app will offer them. Computer only today. Search was thinner than for A: 5 web searches, 7 on GitHub, a few in Apple's store.
New 6, wanted 5, buildable 5.

**Overall.** Neither kill was real: no product does either idea. But the reason to hesitate is wanting, not newness. A is the best thing to laugh at; C is the best thing to keep. Neither is strong enough to lead the list alone.
