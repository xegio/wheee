# Did You Miss It?

Deep search on one candidate. 26 December 2026.

Tags: **[V]** verified, I opened the source and saw it. **[R]** reported, someone else says so, or I saw it only in a listing or a summary, or an earlier search in this repository verified it and I did not open it again. **[I]** inference, my own reasoning.

**The candidate.** With one-time consent the phone holds back some of today's notifications without saying which. It watches whether you go looking for them. At night it says: "I held back 63 of 90. You went looking for 2. Shall the other 61 stay gone?"

**The sharpest form left uncovered by the quick check.** An unannounced random holdout with a behavioural readout. Did you open that app or that conversation before the reveal? Calls, codes, alarms and named people are never held. A nightly count. One tap to keep the unsought sources quiet.

This builds on `round-two/research/quick-checks/did-you-miss-it.md`. I did not repeat its searches, with one slip: I read the F-Droid notification category again (the same 38 apps, nothing new).

---

## 1. Verdict in short

**Never done, in this exact form.** [I, from everything below]

- I found no app, system feature, open-source project, patent or research prototype that hides notifications from its owner as a test and then shows the owner the result. [V that I looked in the places in section 3. Absence is not proof.]
- **But the method itself is old and in daily use, from the other side.** Instagram randomly dropped notifications to its own users with 50 percent probability and watched whether they came anyway (published 2022) [V]. Senders run this test on you. Nobody runs it for you. That gap is the real novelty, and it is narrow.
- **And Instagram reads the same signal the opposite way.** To Instagram, "you came anyway" means the notification was not needed. To this candidate, "you went looking" means it was missed. One signal, two opposite readings. That is a serious fault in the measure, not a detail. [I, from V]
- The end result (unwanted notifications go quiet by themselves) is already shipped by Apple, Google and Chrome.
- How sure: about 7 in 10 that nothing public does the kernel.

Scores (1 to 10): **new 6, people would use it 2, can be built 4.** Reasons in section 11.

---

## 2. What I searched, and in which languages

About 40 web searches, about 150 store and service queries, and about 49 sources opened, on top of the quick check's 75 searches and 35 sources.

Languages: English, Chinese, Japanese, Korean, German, Russian, Spanish on the web. French and Portuguese in one mixed web search. Store searches also in French, Portuguese, Hindi, Indonesian, Turkish and Arabic. The web search tool is US-only, so other languages came back thin. That is a real limit.

---

## 3. Limited searches run

| Place | How | What came back |
|---|---|---|
| Google Play | Its own search page, read directly. The quick check could not do this. About 80 terms in 13 language and country pairs (US, Japan, Korea, Taiwan, Hong Kong, Germany, France, Mexico, Brazil, India, Russia, Indonesia, Turkey, Egypt). 761 different apps. Every description downloaded and scanned by keyword in several languages. | Nothing does the kernel. Dozens of filters, batchers and logs. |
| Apple App Store | Apple's search service, 9 countries, about 38 calls, 628 different apps, descriptions scanned. | Nothing does the kernel. Six more small apps built on the iOS 27 notification trigger, 0 or 1 ratings each. |
| GitHub | Its repository search, 17 wordings, plus 2 web searches limited to the site. 20 READMEs fetched and scanned for holdout, shadow, regret, experiment. | Nothing does the kernel. About 20 tiny triage and digest projects since mid-2026, 0 or 1 stars each. |
| Hacker News | Its search service, 9 wordings, stories and comments. | Nothing. |
| Product Hunt, Devpost, Chrome and Firefox stores, screen-time apps | One web search each. | Nothing. Thin. |
| Patents | 5 patents opened on Google Patents. 4 web searches. 9 queries to its search service, of which about 7 answered. It then refused with "Sorry". | Nothing claims hiding as a test and showing the owner the result (section 4.4). Not a proper patent search. |
| Papers | Web search, OpenAlex, PubMed. arXiv's own search service returned nothing useful. | No study hides notifications from its owner without saying so. |
| Web in other languages | Chinese, Japanese, Korean, German, Russian, Spanish, French with Portuguese. | Guides to settings, BuzzKill, DoNotNotify, history apps. |

---

## 4. The closest things

### 4.1 The method, run by senders on their users

- **Instagram, 2022** [V, [Meta Engineering](https://engineering.fb.com/2022/10/31/ml-applications/instagram-notification-management-machine-learning/)]. "Each notification was randomly sent or dropped", with 50 percent probability. The aim was to find people who would come anyway, and send them fewer. Volume was cut with no drop in use. Used for the daily digest. I saw no sign that users were told.
- **Spotify, 27 August 2026** [V, abstract only, [arXiv 2608.26804](https://arxiv.org/abs/2608.26804)]. The same family of method for recommendations shown on screen: 7 percent fewer of them.
- An industry article of February 2026 describes "uplift" tests on notifications as known practice at Pinterest, Twitter and LinkedIn [R, [HackerNoon](https://hackernoon.com/stop-optimizing-for-clicks-the-case-for-uplift-modeling-in-notifications)].
- **Facebook's year-long test** of fewer notifications: use fell at first, then came back and rose [R, quotes in [a blog](https://exde601e.blogspot.com/2023/01/notifications-why-less-is-more.html) and a machine summary of the original. No numbers given].

### 4.2 Research prototypes for the owner

- **Reflective Spring Cleaning** (University of British Columbia, 2022) [V, read in full]. Shows a person their own notification numbers and which notifications a change would have caught. Nothing hidden. The nearest thing to "here is the number, shall I keep it so".
- **PrefMiner** (University College London, 2016) [V]. Learns rules from what you dismiss and asks you to accept each one. 18 people took part and 16 were analysed, over 15 days. 179 rules suggested, 56.98 percent accepted. About 12 of 71 notifications a day filtered. **Correction to the quick check:** it says "never a product". The paper says the app was put on Google Play.
- **NotiModes** (Poguntke and others, 2020) [V]. Holds back or delays, chosen openly by the user. See section 6.

### 4.3 Products and system features

| Name | What it does | Use | Tag |
|---|---|---|---|
| Android app hibernation | An app you do not use for a few months can no longer send you push notifications. Automatic, Android 12 and later. | Every recent Android phone | [V](https://developer.android.com/topic/performance/app-hibernation) |
| Android 17 QPR2, 10 November 2026 | "Notification intelligence": summaries, organizer and cooldown under one heading. Pixel 6a and later. | Pixel phones | [V](https://9to5google.com/2026/11/10/android-17-qpr2-pixel/) |
| Chrome, iOS 12 and Android 9 prompts, YouTube test, Xiaomi | Silence or ask about what you ignore. | Very large | [R] from the quick check |
| FilterBox | Blocks from your behaviour, full history. A December 2026 review complains of an unclear filtering process. | 100K+ downloads, 4.0 stars, 3.34K reviews | [V](https://play.google.com/store/apps/details?id=com.catchingnow.np) |
| BuzzKill | Rules you write. $3.99. | 100K+, 4.5 stars | [V] |
| notifyAI (Dowble) | Recommends apps to mute from how you use them. | 1K+ | [V](https://play.google.com/store/apps/details?id=com.dowble.nbubble) |
| Quell, 1 December 2026 | "Shows how many notifications you received and how many Quell held back". The nearest wording to the nightly count. | 10+ | [V](https://play.google.com/store/apps/details?id=com.appkickstarter.quell) |
| Notification History & Log (nDroids) | "How many you never open". | 1K+ | [V](https://play.google.com/store/apps/details?id=com.techprojects.notificationhistoryapp) |
| Karui (iPhone and Mac) | Quiets promotions, daily summary of what it kept quiet. Needs a Focus and a Shortcut set by hand. | 5 US ratings | [V] |
| nocap (GitHub) | Learns from taps and swipes, hides junk on the phone. | 0 or 1 stars | [V](https://github.com/SamarS1ngh/nocap) |
| Google Post Box, October 2019 | Batches. "This experiment is no longer active." | Dead | [V](https://experiments.withgoogle.com/post-box) |
| Daywise, 2019, from the makers of the app used in the Fitz study | Batches. Its Play page now gives "not found". I did not find out why. | Dead | [V] for the missing page |

**The pattern.** LaterBell 10+, Notification Batch 10+, NotiSift 10+, Hush 10+, Focus Digest 1+, Timastra 1+, Notification Filter Pro 50+, Pull 50+, com.notiai 100+, LessBuzzAI 1K+, BatchBox 1K+. Many are from the past year. This is the same "many tiny apps, almost no users" pattern seen across this round. [V for the counts, I for the reading]

### 4.4 Patents (abstracts and first claims read)

- US 8,655,321 (Microsoft): ignored often enough, then no longer shown. It is shown first. [V]
- US 9,306,888 (Facebook): filters third-party notifications by what the user clicked. [V]
- US 10,462,281 (Intel): suppresses a notification when your behaviour shows you already know. [V]
- US 11,237,885 (Google): notes that people open apps on their own just to check, and times notifications to cut that. [V]
- US 10,853,736 (Microsoft, LinkedIn): separates "would have come anyway" from "came because of the notification". The nearest in logic. For the sender's benefit. [V]
- US 11,574,339, on modelling the lift from push notifications: title only. US 10,832,160 (IBM): claims not read. [R]

---

## 5. Is there a need?

- **People get far more than they think, and want about half.** Fitz 2019: people wanted about half of what they thought they got, and underestimated what they got. [V] Janzen 2022: 18 of 21 underestimated. [V] Dekker 2025: about 150 a day among people aged 18 to 30. [V]
- **Dismissing does not mean useless.** Visuri 2019, 40 users, 113,197 notifications: 44.2 percent of dismissed ones were rated of top importance, against 49.2 percent of clicked ones. [R, read through a machine summary] This is the best point in favour of the candidate: "shown and ignored", which phones use today, is a poor measure. It also warns that behaviour in general is a poor stand-in for importance.
- **People do want a say.** Fitz warns of "dangers of paternalistic interventions". [V]

So the need for fewer notifications is real. The need for a *hidden test* to get there is not shown by anything I read. [I]

---

## 6. Does this help work? Studies, and what each measured

No study tests the candidate. These are the nearest.

- **Fitz and others 2019** [V, read in full, [PDF](https://static1.squarespace.com/static/57a40c19414fb54f51f8095f/t/614a55faa7b89e25f4e48ad1/1632261627146/2019+Fitz+Batching.pdf)]. 237 finishers in India, 1 week baseline and 2 weeks of treatment. 108 more people (31 percent) did not finish. **Almost all self-report.** Only unlocks were logged, and the authors "did not capture reliable data on usage". Three batches a day: less inattention (d = -0.65), less stress, better mood, but MORE fear of missing notifications (d = 0.68). No notifications at all: more anxiety (d = 0.56), and no gain in attention. Logged unlocks 37.2 against 57.3 a day, overall test p = .059. People could open any app at any time. Nobody counted whether they did. Everyone was told what would change.
- **Pielot and Rello 2017** [V, read in full, [arXiv](https://arxiv.org/pdf/1612.02314)]. 30 volunteers, one day off, one normal day. **Self-report.** Planned as a week, but too many people refused. 8 of 30 said they missed something important or urgent. 12 checked the phone more. 22 meant to change their settings. Two years later 13 of those 22 said they had.
- **Dekker and others 2025** [V, read in full, [thesis chapter](https://pure.uva.nl/ws/files/318963945/Chapter_2.pdf)]. The randomised, preregistered trial. 205 people aged 18 to 30, one week. **Phone use logged.** No change in checking (about 86 a day) or screen time (over 5 hours). More fear of missing out (d = 0.89 for notifications), falling day by day. Less checking from habit, as they felt it (d = 0.43). 44 of 158 in the treatment group were dropped because they did not cut their notifications by 75 percent.
- **Iqbal and Horvitz 2010** [V, read in full, [PDF](https://www.erichorvitz.com/shamsi_iqbal-eric_horvitz_cscw_2010.pdf)]. 20 Microsoft staff, email alerts off for a week. **Behaviour logged.** The nearest anyone came to measuring "went looking". On average nothing changed (21.9 against 19.3 looks an hour). Under the average, 12 people looked about 41 percent less and 8 looked about 131 percent more. 17 of 18 wanted alerts back. They knew alerts were off.
- **Janzen and McGrenere 2022** [V, read in full, [PDF](https://www.cs.ubc.ca/labs/edapt/papers/janzen2022.pdf)]. 21 people who were already bothered, 4 weeks. **Logs and interviews.** All 21 changed settings just from seeing their own numbers. 9 of 21 accepted a suggested change. 13 felt better. The logs show no clear average fall (3,989 to 3,669 per two weeks, spread 2,451). 20 of 21 would use such a tool, but only every 2 to 6 months.
- **Poguntke and others 2020, NotiModes** [V, [PDF](https://www.mmi.ifi.lmu.de/pubdb/publications/pub/schneegassch2020MuC/schneegassch2020MuC.pdf)]. 18 of 35 quit, saying they felt too restricted. This was with modes they chose openly.
- **Li and others 2022** [V, abstract only, [doi](https://doi.org/10.1145/3478868)]. 35 people. They would rather have an alert silenced than delayed. The person's own actions improve prediction by 39 percent.

**Does knowing about the test change behaviour?** Probably. Pielot (12 of 30), Dekker and Fitz (more fear of missing out), and Iqbal (8 of 20 looked far more) all had people who knew. A person told "I am hiding some, I will not say which" has a new reason to check everything. Nobody has measured that. [I]

---

## 7. Would people accept a phone that hides things without saying which?

- **In a laboratory, consent given ahead to being misled is accepted.** According to PubMed: a pain study that told people beforehand "we may mislead you" lost no recruits, and most of those people preferred it ([Martin and Katz 2010](https://doi.org/10.1016/j.pain.2009.12.004)) [V, abstract]. A survey of 47 people from a similar study found little concern ([Goo 2020](https://doi.org/10.1093/pm/pnz081)) [V, abstract]. In interviews about a drug trial it was the most accepted form, though some said people would guess the hidden part ([Dowrick 2007](https://doi.org/10.1186/1472-6963-7-64)) [V, abstract]. None of these is about one's own phone, for weeks, with a boss or a school on the other end. [I]
- **On phones, people leave.** 18 of 35 quit NotiModes. Pielot could not find people for a week. One of Janzen's people dropped out for fear for her business. [V]
- **Tools that experiment on their own user lose them.** SleepBandits: over 5,000 downloads, 48 reached a result [R, verified earlier in `can-you-tell.md`]. HabitLab, which swapped its tricks without warning: on the first day after the switch 36 percent left, against 18 percent. Explaining it halved the loss. Reasons given: a wrong picture of what the tool was doing, and loss of control [V in the key parts, [PDF](https://hci.stanford.edu/publications/2018/habitlab/habitlab-cscw18.pdf)]. The candidate's whole trick is not explaining.

---

## 8. Can it be built?

**Android: partly.**

- An app with notification access can read, remove and snooze notifications. An app with usage access can see which app was opened and when ([Android reference](https://developer.android.com/reference/android/app/usage/UsageStatsManager)) [V]. Both are granted by hand in Settings.
- **The big obstacle: the phone plays the sound before any app can remove the notification.** LaterBell says so in its listing: "Android plays a notification's sound before it tells any app about it." Hush says "a blocked notification may beep for a split second". Four others describe the same limit (Notification Filter Pro, Notification Filter Manager, com.notiai, Timastra) [V]. LaterBell adds that held notifications are lost when the phone restarts [V]. A beep with nothing behind it gives the test away. Ways round it: set the tested apps to Silent by hand first, or keep the phone in Do Not Disturb and play the sound yourself for what is let through. Both add setup and a new way to miss a real alert. [I]
- **"Did you open that conversation" cannot be seen.** Usage access shows the app, not the chat inside it. [I, from the reference]
- One-time codes are blanked for ordinary apps since Android 15 ([Android 15 changes](https://developer.android.com/about/versions/15/behavior-changes-all)) [V]. A blanked notification can simply always be let through.
- Red dots and unread counts inside apps, a watch, a laptop or an email copy all give the test away. [I]
- Makers' battery savers kill background apps [V from listings]. Then the test stops without anyone knowing. [I]

**iPhone: barely.** iOS 27 lets a Shortcut run when a chosen app sends a notification ([Apple](https://support.apple.com/en-us/149045), [MacStories](https://www.macstories.net/stories/ios-and-ipados-27-review/13/)) [V]. Another Shortcut can run when an app is opened, as "one sec" style apps use ([dev.to](https://dev.to/eliguzz/building-an-open-source-one-sec-alternative-breaking-the-shortcuts-infinite-loop-thanks-to-ios-26-ka4)) [V]. So both halves exist, set up by hand for each app. But a notification silenced by a Focus still sits in Notification Center, so nothing is truly hidden. [I, not checked on a phone]

**What must never be held.** Calls, codes, alarms, calendar, named people, health and medicine, home security, bank fraud alerts, child's school, delivery at the door, travel changes, emergency alerts. The list is long. What is left is mostly promotions and feeds, which the phone makers already sort. [I]

**The numbers do not come quickly.** [I, my own arithmetic]

- To tell 5 openings a day from 6 takes about 86 days with and 86 without.
- To tell a source opened 20 percent of the time from one opened 10 percent takes about 200 notifications held and 200 shown.
- Only the easy case is quick: if 30 held notifications from one source are never looked for, the true rate is probably under 10 percent. But those are the sources whose app you never open, and the phone's own screen already shows that.
- One day, "63 held, 2 sought", supports no conclusion about any single source.

**Is Android "the vast majority"?** In the world, yes, roughly. In the richest countries, no. Share of phone web traffic, November 2026 ([StatCounter](https://gs.statcounter.com/os-market-share/mobile/)) [V]. This is traffic, not a count of phones.

| Android % / iPhone % | |
|---|---|
| World | 72.0 / 28.0 |
| India, Pakistan, Brazil, Philippines, Nigeria | 94.7 / 5.2, 90.4 / 9.6, 88.3 / 11.7, 87.6 / 12.5, 86.0 / 14.0 |
| Indonesia, Turkey, Mexico, Russia, Spain, China | 78.8 / 21.2, 78.4 / 21.6, 75.9 / 24.1, 72.7 / 27.3, 71.5 / 28.5, 70.0 / 29.9 |
| Germany, France, Italy, Saudi Arabia, Korea | 69.0 / 31.0, 65.3 / 34.7, 63.5 / 36.5, 60.5 / 39.5, 55.4 / 44.6 |
| UK, Sweden, Switzerland, US | 48.4 / 51.6, 45.1 / 54.9, 44.4 / 55.7, 43.1 / 56.9 |
| Japan, Australia, Canada | 39.6 / 60.4, 39 / 61, 35.3 / 64.7 |

**Who could build it well?** Only the maker of the phone, because only it can stop the sound. [I]

---

## 9. Why has nobody done it, and what is different now?

Why not [I]:

1. **Whoever hides a message owns the harm.** One missed school call, one missed shift, and the trust is gone. A phone maker will not take that on for a test.
2. **An outside app cannot hide cleanly,** because the sound comes first.
3. **The measure is weak,** and pointing it at the owner does not mend it.
4. **The companies that have the method have no reason to show you the result.**
5. **It is not needed.** "Ignored many times, so ask" is simpler, safe, and shipped in 2018.

What is different now: codes are blanked since Android 15, the iPhone has a notification trigger since autumn 2026, and small apps are cheap to write. None of these touches the five reasons above. Reading, removing and app-use access have been in Android for over ten years [I, general knowledge]. Someone could have built this in 2015.

---

## 10. An ordinary day

*The good version.* Mina sets it up on Sunday. She names six people and four apps that must never be held. On Tuesday her phone is a little quieter. She does not notice. At 21:30 a card says: "I held back 41 of 88. You opened 3 of those apps before now. Here are the other 38." She sees eleven from a shop, nine from a game and six from a news app. She taps "Keep these quiet". It takes twenty seconds. She does it four nights and then forgets the app.

*The likely version.* The phone beeps twice on Tuesday with nothing there. She opens three apps to find out what it was. The app counts that as "went looking". On Wednesday a neighbour writes in a group chat that the water will be off. It was held. She never looked, because she did not know. The card at night says she did not miss it. She removes the app. [I, both]

---

## 11. The best argument against, unsoftened

1. **You cannot go looking for what you do not know exists.** The parent evening, the price rise, the water being turned off. "Not sought" is then exactly what a harmful miss looks like. The card would say "you did not miss it" on the very day you did.
2. **"Went looking" is mostly habit.** People check about 86 times a day with or without notifications. They will open the chat app anyway. The test would call the noisiest group chat "missed" and the school app "not missed".
3. **It is not needed.** All 21 people in the Vancouver study changed their settings just from seeing their own numbers. Many Android phones already have that screen: Digital Wellbeing shows notifications received and times opened, by app ([Google](https://support.google.com/android/answer/9346420?hl=en)) [V]. iPhone Screen Time shows which apps send the most notifications and which app was opened first after each pick-up ([Apple](https://support.apple.com/en-asia/guide/iphone/view-your-screen-time-summary-iph24dcd4fb8/14.0)) [V].
4. **The free old way is better.** Turn everything off for a week and turn back on what you miss. [Zapier's guide](https://zapier.com/blog/turn-off-notifications) says exactly that [V]. A writer at [Xataka Móvil](https://www.xatakamovil.com/movil-y-sociedad/he-desactivado-absolutamente-todas-notificaciones-mi-movil-semana-despues-tengo-claro-que-camino-no-retorno) did it in August 2026, missed one padel match, and never went back [V]. It works on every phone, costs nothing, and you know it is happening.
5. **It is a one-time job sold as a daily habit.** People wanted such a tool every 2 to 6 months.
6. **It asks for the two most private permissions on the phone, in order to hide things from you.**
7. **Dozens of plainer filters have 1 to 1,000 downloads.**

*Does the person already know the answer?* They do not know the numbers. They mostly do know which apps are junk.
*Would a general assistant do it when asked?* It can walk you through settings. I found none that holds back notifications as a test, in a light search. It would not need to: "which apps should I mute?" plus a picture of the Digital Wellbeing screen gets most of the value. [I]

**Why these scores.** New 6: the exact thing was not found in about 190 fresh searches, but the method is a known industry one and the result is shipped. Use 2: every nearby thing is either built into the phone or nearly unused, and in one study half the people quit a gentler, open version. Build 4: a rough Android version is a few weeks' work, but it beeps, cannot see conversations, barely works on iPhone, and measures the wrong thing.

---

## 12. One candidate or two? A sharper version?

One idea with two halves. The hidden test is the new half and the weak half. The nightly count is the useful half and it exists (Quell, Karui).

- **Narrowest version not found:** hold back, silently, only sources that are already on Silent and whose app you have not opened for two weeks. After two weeks show the full list: "Here are 34 things from 9 senders that I held. Tap any you would have wanted." No taps, and they go for good. This mends fault 1, because the person sees the items before judging. It avoids the beep. But it gives up the behavioural measure, which was the only new part. It becomes a slow digest, close to what Android hibernation does by itself. [I]
- **The better story** may be the framing, not the tool: "the apps already run this test on you." Worth a sentence somewhere. Not a product. [I]

I would not take it further.

---

## 13. What I could not find or open

- No study of hidden holding of notifications, and none of whether telling people about it changes their checking.
- US 10,832,160 claims and US 11,574,339 beyond the title. Google Patents refused after a few pages.
- Visuri 2019 and the Facebook year-long test only through machine summaries or quotes.
- Li 2022, Martin and Katz, Goo, Dowrick, and Spotify: abstracts only.
- Why Daywise closed. ACM pages, Android Authority, SamMobile, Product Hunt and Apple's developer forum refused me.
- Chinese Android stores and mini-programs cannot be searched from outside. Several App Store searches failed after retries (two in Korea, one in China, one in India, two in the US).
- Whether Play has a rule that limits notification access: I found none, but I am not sure I looked at the right page.
- I tried nothing on a real phone. App descriptions are the makers' own words.

## 14. Sources

Every source I opened is in `reading-log.md`. The main ones are linked above.
