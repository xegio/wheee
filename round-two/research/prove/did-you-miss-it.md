# Trying to prove that "Did You Miss It?" already exists

Work of a fresh agent acting as prosecutor. 26 December 2026. Labels: **[V]** verified (I opened the source and saw it), **[R]** reported (someone else says so, or I saw only a search listing), **[I]** inference (my own reasoning).

The candidate: with one-time consent the phone hides some of today's notifications without saying which, watches whether you go looking, and at night says "I held back 63 of 90. You went looking for 2. Shall the other 61 stay gone?" The sharpest form: hold only sources already on Silent whose app you have not opened for two weeks, then show the full list once.

## Verdict

**Stands only in a narrower form.** [I]

- I could not knock it down. I found no product, feature, open source project, patent or prototype that hides a person's notifications from them as a test and then shows them what they did not look for. [V that I searched the places below. Not proof that none exists.]
- "Never done" is still too broad. Three of its four parts are done:
  - The hidden random test exists and runs on people now. Instagram did it to its users. [V]
  - "You never came to this app, so its notifications stop" is built into Android 12 and later. [V]
  - "Here is how many I held back" is in Quell, JunkNot, BuzzOff, Nap and Karui. [V, makers' own words]
- **What is left as new**: the test is run for the person, and the person sees the result. That is one screen and one idea, not a new ability. [I]
- **The sharpest form loses that part.** Without the "went looking" count it is a filter with a list at the end. An ordinary person would say "my phone does that when I stop using an app". [I]
- **How sure I am that the narrow form is new: 7 out of 10.** The same as the first researcher. The shared web search allowance ran out after about 25 of my searches, so my web side is thin. My store and code side is not. [I]
- Being new does not make it good. I found nothing that weakens the first researcher's case against it, and one thing that strengthens it (section 6). [I]

## 1. Ten ways to name this thing

| Who | Wording |
|---|---|
| Ordinary person | "mute apps and see if I notice", "which notifications would I miss", "notification diet", "declutter notifications", "too many notifications" |
| Developer or IT person | "scream test for notifications" (turn it off and wait for the scream), "holdout", "shadow mode", "A/B test on yourself", "NotificationListenerService plus UsageStatsManager" |
| Researcher | "withheld notifications", "n-of-1 trial of notifications", "micro-randomized trial", "counterfactual value of a notification", "notification necessity", "notification deprivation" |
| Patent lawyer | "withholding a subset of notifications and determining whether the user accesses the application without the notification" |
| Chinese | 悄悄屏蔽 部分通知 看你会不会去找, 通知 断舍离, 无用通知, 减少通知, 通知 实验, 不常打开 应用 建议关闭通知 |
| Japanese | 通知 こっそり 止める, 通知 断捨離, いらない通知, 通知 減らす 実験, 通知 ダイエット |
| Korean | 알림 몰래 숨기고 찾는지 확인, 알림 다이어트, 불필요한 알림, 알림 줄이기, 알림 디톡스 |
| German | unnötige Benachrichtigungen, Benachrichtigungen reduzieren, Mitteilungen aufräumen |
| French | notifications inutiles, réduire notifications, détox notifications |
| Spanish, Portuguese, Italian | notificaciones innecesarias, notificações desnecessárias, notifiche inutili |
| Russian, Hindi, Polish, Vietnamese, Thai, Turkish | ненужные уведомления, फालतू नोटिफिकेशन, powiadomienia filtr, lọc thông báo, จัดการการแจ้งเตือน, bildirim filtre |

The first researcher did not use "scream test" outside the quick check, or "necessity", "regret", "bouncer", "quarantine", "fasting", "diet" in Asian languages, or the email cousin. I started there.

## 2. Limited searches run

| Where | What I did | Result |
|---|---|---|
| Google Play, its own search pages, by script | 96 terms in 17 language and country pairs. 1,213 different apps, of which **855 the first researcher had not seen**. Every description read by script, the close ones by eye | Nothing the same. New small ones: JunkNot, BuzzOff, Shushr, NotiNook [V] |
| Apple's search interface, by script | 116 calls in 20 countries. 1,882 different apps, of which **1,553 not in the first researcher's 628**. Descriptions read by script. About 20 calls failed or came back empty | Nothing the same. No iPhone app holds back as a test [V] |
| GitHub search interface | 41 narrow wordings, 36 broad ones (530 more projects), 10 that search inside the README text. English, Chinese, Japanese, Korean | Nothing the same in the descriptions. At least 40 tiny quiet, digest and filter projects since mid-2026, nearly all with 0 or 1 stars [V] |
| Hacker News search interface | 28 wordings, stories and comments, plus the discussion of "The Last Quiet Thing" | Nobody built or proposed it. One person wished for the narrow form (section 4) [V] |
| arXiv, OpenAlex, PubMed | 11, 20 and 2 wordings | No study hides notifications from their owner and then shows them the result [V] |
| Google Patents | 5 claim-like queries to its search service, 4 answered, then it refused with "Sorry". Two mirror sites also refused | Nothing relevant. Thin [V] |
| Ordinary web search | About 25 searches in English, Chinese, Japanese and Korean, then the shared allowance ran out | Settings guides, BuzzKill, DoNotNotify [R] |
| Product Hunt, Indie Hackers | One page read on each | NotificationHell and Utodia. Neither is the same [V] |
| Chrome, Firefox and Edge extension stores | **Not searched by me.** The allowance ran out first. The first researcher made one search | Gap |
| Reddit and X | One mixed web search, nothing from either site. The second search was refused | Gap |

## 3. Near matches

Closeness is my own judgement. 10 means the same thing. [I]

| Name | What it does | How it differs | Use | Close |
|---|---|---|---|---|
| **Android app hibernation** ([Android](https://developer.android.com/topic/performance/app-hibernation)) [V] | If you do not use an app for a few months it can no longer send you push notifications. Automatic, Android 12 and later. **Dismissing its notifications does not count as use**, so the phone already judges by "did you ever come to it" | Months, not days. Nothing is hidden before that. No count, no list, no question about notifications | On recent Android phones. No figure found | 6 |
| **Instagram's random test** ([Meta](https://engineering.fb.com/2022/10/31/ml-applications/instagram-notification-management-machine-learning/), 31 Oct 2022) [V] | Each eligible notification of one kind (the daily digest about stories) was dropped at random with 50 percent probability. Instagram then watched who was active anyway | For the sender. The article does not say users were told. "Came anyway" means "not needed", the opposite reading | Instagram's own users. No number given | 6 |
| **JunkNot** ([Google Play](https://play.google.com/store/apps/details?id=com.junknot.app)), updated 2 Nov 2026 [V] | Blocks what you point at, learns, keeps a junk folder, sends a weekly summary of how many were blocked. The paid version blocks by itself "before you ever see it" | Judges by content and by your taps. No test. No "you went looking" | 500+ downloads | 5 |
| **Quell** ([Google Play](https://play.google.com/store/apps/details?id=com.appkickstarter.quell)), 1 Dec 2026 [V] | Shows how many you received and how many it held back | You choose what is held | 10+ | 5 |
| **Reflective Spring Cleaning** (CHI 2022) [V, results read in full] | Shows a person their own notifications and which ones a change would have caught | Nothing hidden | 21 people, 4 weeks | 5 |
| **PrefMiner** (2016) [R, from the first researcher] | Learns from dismissals and asks you to accept each rule | Works on what was shown | 16 people analysed | 5 |
| **Windows 11 notification suggestions** ([Windows Central](https://www.windowscentral.com/software-apps/windows-11/windows-11-will-soon-suggest-which-toast-notifications-to-turn-off), test builds of 2023) [V] | Watches whether you interact with pop-ups and suggests turning them off for apps where you do not. **Not in the earlier notes** | Works on what was shown | Part of Windows 11. No figure found | 5 |
| **Outlook "Clutter"** ([Microsoft](https://support.microsoft.com/en-us/office/use-clutter-to-sort-low-priority-messages-in-outlook-7b50c5db-7704-4e55-8a1b-dfc7bf1eafa0)) [V] | The email cousin. The server tracks what you read and moves what you would probably ignore out of sight. **Not in the earlier notes** | Email. A folder you can open at any time. No test, no result shown | Microsoft points people to Focused Inbox if they have no Clutter folder | 4 |
| **BuzzOff**, **Shushr**, **NotiNook**, **Nap** (Google Play) [V] | Hold by rule or by session, then give a summary of what was held | You set the rules | 10+, 10+, 100+, 10K+ | 4 |
| **Hushline** ([GitHub](https://github.com/leothefleo49/Hushline)), December 2026 [V, through a page summary] | Small model on the phone that learns from opens and swipes. Hidden items are logged and can be restored | No test | 0 stars | 4 |
| **Snowball** ([TechCrunch](https://techcrunch.com/?p=1189013), July 2015) [V] | Replaced the Android notification screen, hid annoying ones by default, planned to learn. **Not in the earlier notes** | Hidden ones sat in a second pane. No test | 250,000 downloads of the earlier version. I did not check when it closed | 4 |
| **Desert Island** ([Google](https://experiments.withgoogle.com/desert-island), October 2019) [V] | A day with only the apps you choose. "This experiment is no longer active" | Open challenge, about apps | Ended | 3 |
| **Utodia** ([Indie Hackers](https://www.indiehackers.com/post/i-built-an-app-that-cut-my-notifications-by-70-in-24-hours-android-early-access-e50b389e00)) [V] | A model on the phone silences noise | No test described | "5 users over 7 days" | 3 |

**Large companies, last six months.** Android 17 QPR2 (10 November 2026) only gathers summaries, organizer and cooldown under one heading. Android 17 QPR3 Beta 5 and Beta 6 (1 and 16 December 2026) list nothing like this. "Notification rules" found in Android 17 Beta 3 are rules you write. Huawei's own help pages describe settings by app and by type only. [V for each page. For Samsung I read one article of March 2026. For Apple, Xiaomi, OpenAI, Meta, Amazon and ByteDance I ran one or no searches and opened no maker's page.]

**The pattern again.** One GitHub term, "quiet notifications android", returned 42 projects changed since October 2026. 41 of them have 0 or 1 stars, and about 30 are about calmer notifications. One of them (muse-noti-bridge, 22 November 2026) already feeds filtered notifications to Meta's Muse. [V for the listing, I for the reading]

## 4. One person asking for the narrow form

On Hacker News, 7 April 2026, in answer to a comment about BuzzKill: "I wonder if I could have it hide notifications from apps that I haven't interacted with in 24 hours. I would do that for ALL of the delivery and transportation apps." ([thread](https://news.ycombinator.com/item?id=47669885)) [V]

This cuts both ways. Somebody wants it. But they want a plain rule, not a hidden test, and it is one condition added to an app that already has 100K+ downloads. [I]

## 5. Sources re-opened

1. **Instagram, 2022.** The notes say: 50 percent at random, watched who came anyway, sent fewer, no drop in use. **It holds.** Two limits to add. It was only one kind of notification, the daily digest about stories. The article gives no numbers for people, time or volume ("substantially"). It measured what people did (being active), by the company's own account. [V, read in full]
2. **Reflective Spring Cleaning (Janzen and McGrenere, 2022).** The sample, the 18 of 21 who had underestimated, the 9 of 21 who took a suggestion, the 13 of 21 who felt better, and the log averages (3,989 to 3,669, spread 2,451) all hold. **Two statements in the notes are stronger than the paper:**
   - "All 21 changed their settings just from seeing their own numbers." They were in a live video session with a researcher, who showed suggestions, asked if they wanted to change anything and explained where the settings were. They had been recruited because they felt they got a lot, and most already changed settings now and then. So "seeing the numbers was enough" is not shown.
   - "20 of 21 would use it, but only every 2 to 6 months." 20 of 21 said they would likely use something like it. The two, three and six months come from three single quotes. The paper says all wanted it only rarely, and that it did not measure how often.
   It measured both: logs (no clear change) and what people said (the improvement). [V, methods, findings, discussion and limits read in full]
3. **Iqbal and Horvitz, 2010.** 20 people, one organisation, email alerts off for a week. 21.9 looks an hour before, 19.3 after, no significant difference. 12 looked less (about 41 percent), 8 looked more (about 131 percent). 17 of 18 wanted alerts back. **It holds.** It measured what people did, by log. [V, read in full]

Smaller checks that hold: NotiModes, 18 of 35 left because they felt restricted [V]. LaterBell's own words that Android plays the sound before any app is told [V]. Quell, 10+ downloads, 1 December 2026 [V].

## 6. What the prosecution adds

- **Android already uses the same signal.** For hibernation, a dismissed notification is not use; opening the app is. So "you never came looking, so it goes quiet" is in the phone, slower and safer. [V for the rule, I for the reading]
- **The sharpest form tests only the easy cases.** A source that is silent, from an app not opened for two weeks, is one the person has already judged. The answer is known before the test starts. [I]
- **It could be copied in a week.** BuzzKill, FilterBox or Quell need one more condition ("app not opened for N days") and one list. [I]
- **One number is fairer to the candidate.** "Seeing the numbers was enough" was the strongest evidence that the test is not needed. It is weaker than the notes say (section 5). It still does not show that a hidden test is needed. [I]

## 7. What I could not check

- The extension stores, Reddit, X and most of the open web, because the shared search allowance ran out. I did not go round the limit.
- Patents beyond 4 answered queries. US 10,832,160 and US 11,574,339 still unread. Google Patents gave "Sorry" and "not found".
- Three GitHub projects whose names or README text suggested they might be close: AttentionTwin, PhoneWhisperer, notification_auditor. The page service was at its limit twice for each. Their one-line descriptions, where they have one, do not describe a hidden test. notification_auditor (1 star, May 2026) says it "learns your notification hygeine and habits". Somebody should open these three.
- WeChat mini-programs, Xiaohongshu, and the Huawei and Xiaomi stores. No way in from here.
- SamMobile, two Android Authority pages, NewsBytes and Eleven Forum refused me.
- I tried nothing on a phone. App descriptions are the makers' own words.
