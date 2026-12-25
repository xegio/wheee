# Quick check: does "Did You Miss It?" already exist?

Written by one of the round-two prosecutors (Claude), 25 December 2026. A quick, hard attempt to prove the idea exists. About 75 searches and 35 sources opened.

**The idea.** With one-time consent the phone holds back some of today's notifications without saying which, watches whether you go looking for them, and at night says: "I held back 63 of 90. You went looking for 2. Shall the other 61 stay gone?"

**Tags.** verified = I opened the source and saw it. reported = someone else says so, or I saw only a search result. inference = my own reasoning.

## Verdict

**Close things exist, but none is the same.** (inference from everything below)

I found no product, feature, extension, open-source project, patent or research prototype that does the three things together: (1) holds notifications back without saying which, as a test; (2) measures whether the person went looking; (3) reports the count and asks whether the rest should stay gone.

What I did find is that every part around that kernel is taken:

- **"The phone judges by what you did, then asks or acts."** Shipped by Apple (2018), Google Android (2018), Chrome (2025) and YouTube (test since 2025). They judge by whether you ignored notifications you were shown. This idea judges by whether you sought notifications you were not shown. An ordinary person would call the result similar ("my phone already asks whether to keep the ones I ignore"). They would not call the method the same.
- **"A filter holds things back and shows a summary later."** Many apps, some large (FilterBox 100K+ downloads, Nap 10K+), and the systems themselves (Pixel organizer, Apple's Reduce Interruptions, Xiaomi's Unimportant Notifications).
- **"An AI sorts your notifications."** The pattern from the rest of this round holds here too: at least six tiny apps, with 10+ to 1K+ downloads or 0 to 5 ratings.

How sure: about 7 in 10 that no product does the kernel. The gaps are Google Patents (refused), Chinese app stores, and the fact that Google Play has no search of its own that I could use.

## A correction to the inventor's notes

The inventor wrote "Not possible on iPhone". That is now out of date in part. verified from the makers' App Store descriptions: iOS 27 added a "Notification automation" to Shortcuts, and apps use it to receive the text of notifications from apps the person picks. Renotify (29 Sep 2026, 1 rating) says it "uses the Notification automation in iOS 27 Shortcuts". NotiKeep (13 Oct 2026, 0 ratings), Notification History Archive (22 Sep 2026, 0 ratings), Notified (18 Oct 2026, 1 rating) and Clary (23 Nov 2026, 0 ratings) say the same in other words. Karui Notifications (28 Sep 2026, 5 US ratings) goes further: with the Shortcut plus a Focus it keeps promotions quiet, lets friends through, and gives "a daily summary of what Karui kept quiet". The limits these makers state: only apps the person adds, only text, previews must be on, and "iOS may skip a notification when many arrive at once". I did not open Apple's own pages. Whether an iPhone app can also see that the person later opened the sending app, I did not check. Without that, the "you went looking for 2" half cannot be built on iPhone. (the last sentence is inference)

## Near matches, closest first

| Name | Kind | What it really does | Closeness (10 = same) | How it differs | Use | Tag |
|---|---|---|---|---|---|---|
| Chrome: automatic removal of notification permission | Feature of a large product (Google, announced 10 Oct 2025, Android and desktop) | Removes a site's permission by itself when the person does not engage and the site sends many. Tells the person. Can be undone or turned off. | 5 | Judges by ignoring shown notifications, not by a hidden test. Sites only, not apps. No daily count of what you went looking for. | All Chrome users. Google says under 1% of notifications get any interaction, and its test showed "only a minimal change in total notification clicks". | verified |
| PrefMiner | Research prototype (University College London, 2016) | Learns rules from what you dismiss, then asks you to accept each rule. | 5 | Asks openly, rule by rule. Never hides anything as a test. | Never a product. In its field study 179 rules were suggested and 56.98% accepted. | reported (figures seen in the authors' 2017 survey, not in the original paper) |
| iOS 12 prompt (2018) | Feature of a large product (Apple) | "Apple will send you alerts asking you if you would like to continue receiving notifications from a particular app if you've been getting a lot of notifications and haven't been interacting with them." | 5 | Shows everything. Asks per app. No hidden test, no count. | Every iPhone since 2018. | verified from MacRumors' guide |
| Android 9 prompt (2018) | Feature of a large product (Google) | If you keep dismissing an app's notifications, Android may offer "Stop notifications" under one of them. | 5 | Same as above. | Every Android phone since 2018. | verified from Slate |
| FilterBox | Product (Android) | "Offline AI" that "will analytics your behaviors on your phone, learns from your usage patterns", blocks in real time, keeps a full history. | 5 | Blocks openly and you can see everything in the history. No test of whether you went looking. No nightly verdict. | 100K+ downloads, updated 12 Dec 2026. | verified |
| Smart Notifications Organizer | Product (Android) | Uses usage-stats access to "learn your habits", holds low-priority notifications, shows a "Batch Summary". | 5 | No hidden test. No report of what you sought. | 10+ downloads, updated 28 Nov 2025. | verified |
| Karui Notifications | Product (iPhone and Mac) | Judges each notification, keeps promotions quiet, lets friends through, "a daily summary of what Karui kept quiet". | 4 | An AI decides by content. It does not measure whether you went looking. | 5 US ratings, first released 28 Sep 2026. | verified |
| YouTube push test | Feature of a large product (test since early 2025) | Stops pushing alerts from channels you rarely engage with, even if you chose "All". | 4 | Silent, but never tells you and never asks. Run for the company, not for you. | "A small group of users". | verified from Android Central |
| Pixel Notification Organizer; Android 17 "Notification Intelligence" | Feature of a large product (Google) | Sorts promotions, news, social and suggested content into silent bundles. On by default on Pixel 9 and later in six countries. In Aug 2026 grouped with summaries and cooldown under one heading. | 4 | Sorts by content type. Nothing is hidden and nothing is measured. | Pixel 9 and later. | verified from Google's help page and Droid Life |
| Apple "Reduce Interruptions" and priority notifications (iOS 18.1 to iOS 27) | Feature of a large product | "Silences notifications that are less important", judged by the model. | 4 | Judged by content. No test, no report. | Apple Intelligence iPhones. | verified from Courier's guide, which quotes Apple Support |
| Xiaomi "Unimportant Notifications" (MIUI, back in HyperOS 2.0, Oct 2024) | Feature of a large product | Files low-priority notifications into one folded section by itself. | 4 | Folds, does not hide. No test. | Xiaomi phones. | verified from XimiTimes; how it decides was not stated |
| Nap | Product (Android) | Dismisses notifications of apps you choose during a "nap" and gives a summary at the end. | 4 | You choose the apps. Nothing secret. | 10K+ downloads, last updated Oct 2025. | verified |
| Echo Notification Lockscreen | Dead product (2014) | Sorted notifications into work, social, media, priority and spam; the phone woke only for priority. | 3 | Sorting, not testing. | Makers claimed 25% daily use among first users. I did not check when it died. | verified from TechCrunch |
| OffHours | Product (Android) | Holds work-app notifications on a schedule and "keeps held counts inside the app". | 3 | A schedule you set. | 5K+ downloads, updated 23 Dec 2026. | verified |
| NotifyFlow | Product (Android) | Rules, history, "track how many distractions you avoid". | 3 | Rules you write. | 1K+ downloads, updated 16 Nov 2026. | verified |
| NotifAI, NotiBrain, Aura Filter | Tiny language-model apps (Android) | Summaries and AI sorting. | 3 | No test. | 100+ downloads; 10+ downloads; 2 upvotes on Product Hunt. | verified |
| Samsung Device Care ad blocking (One UI 8.5, May 2026) | Feature of a large product | Detects apps that send frequent ad notifications and puts them into deep sleep. | 3 | Judges the app, not your behaviour. | Samsung phones on One UI 8.5. | verified from GSMArena |
| Notification Digest Manager | Firefox add-on (Jan 2026) | Queues website notifications into two daily digests. | 3 | Open batching. | 0 daily users. | verified from Mozilla's listing data |
| US patent 10,832,160 (IBM, priority 27 Apr 2016, granted 10 Nov 2020) | Patent | Picks a delivery time from the user's past responses, and classes each response as attended, deferred or ignored. | 3 | Every notification is still delivered. No claim covers holding one back to see whether the user seeks it. | Not applicable. | verified through a summarising fetch of a stored copy of the Google Patents page (dated 21 Oct 2026); I did not read the claim text word for word |

## The limited searches I ran, and what each found

**(a) Apple's search interface.** About 40 queries in nine countries (us, gb, jp, kr, cn, de, fr, br, in), in English, Japanese, Korean, Chinese, German, French and Portuguese. 361 different app descriptions scanned by keyword (held back, withheld, went looking, did you miss, experiment, quietly, batch, digest, summary and their equivalents). Wordings included "notification filter", "notification batch digest", "hold notifications", "notification experiment", "notification detox", "fewer notifications", "do I need this notification", "did you miss it notifications", "notification summary AI quiet", "silence notifications learn", "notification triage", "通知 整理 AI", "알림 정리 AI", "通知 过滤 智能", "Benachrichtigungen filtern KI". Found: Karui (above) and six new iPhone notification-history apps built on the iOS 27 Shortcuts automation. Several queries returned nothing or failed after four tries (three US wordings on the first pass, "résumé notifications silencieux" in France, "notification filter AI" in India). Nothing does the kernel.

**(b) Google Play, by web search limited to the site.** Four wordings (held back or withheld with a daily report; learns which you never open; experiment, challenge or trial with "see if you miss"; audit of which you never tap). Opened eleven listings: Nap, NotifyFlow, Smart Notifications Organizer, NotiBrain, NotifAI, FilterBox, OffHours, and four that turned out to be unrelated (Notice, Proofite, and two that gave no page). Nothing does the kernel.

**(c) GitHub.** Fourteen queries to GitHub's own repository search ("notification holdout android", "notification experiment suppress android usage stats", "notification scream test", "withhold notifications", "notification detox android", "notification filter learn dismiss android", plus Chinese and Japanese wordings, and five broad ones filtered by description). The narrow ones returned 0 to 2 repositories, none relevant. The broad ones returned too many to read. Two web searches limited to github.com found Bundel (bundling), the Digital Wellbeing Experiments toolkit, and a notification logger. Nothing does the kernel.

**(d) F-Droid.** Read the whole notification category: 38 apps. Filters (NotiFilter, DoNotNotify, Alertly), loggers, readers, forwarders. Nothing does the kernel. (verified)

**(e) Chrome Web Store and Firefox add-ons.** Two web searches limited to the stores. Found one Firefox add-on, Notification Digest Manager, with 0 users. The Chrome Web Store search returned only a "do not disturb" extension.

**(f) Hacker News.** Thirteen queries to the Algolia interface ("notification scream test", "withhold notifications experiment", "notification holdout personal", "held back notifications", "which notifications do I actually need", "notification manager android", "notifications batching", "notification digest", "notification filter AI", and by product name). The largest thread in this field is "Show HN: DoNotNotify" (5 Jan 2026, 347 points, 169 comments). I scanned all 169 comments and the 46 on its follow-up by keyword. People asked for a digest mode and for AI sorting. Nobody proposed or mentioned a hidden test. (verified by keyword scan, not by reading every comment)

**(g) Product Hunt.** One web search limited to the site. Result titles: Daywise, DoNotNotify, Aura Filter, NotifyFlow, NotiKeep, NotiLens, Faraday, Notification Hub. Product Hunt pages refused me. I read Aura Filter through a copy on hunted.space.

**(h) Patents.** Four web searches with claim-like wordings (withholding or suppressing a subset and determining whether the user launches the application; a test period; a report of suppressed notifications). Google Patents refused direct reading. Titles returned, not read: "Adaptive notifications" (EP 2698016, US 8,655,321), "Filtering notifications from a third party application ... based on an action of the user" (US 9,306,888), "Technologies for user notification suppression" (US 10,462,281), "Determining whether and/or when to provide notifications ... to mitigate computationally wasteful application-launching behavior" (US 11,237,885). An Apple application published 6 Aug 2026 covers deciding in real time whether to interrupt, and a summary of what was missed (verified from MacRumors; not the same idea).

**(i) Research.** Five queries to OpenAlex and three web searches. Read the related-work part of a 33-page August 2026 paper on what people want from intelligent notification systems (interviews and workshops) and keyword-scanned the 2017 survey of intelligent notification systems by the PrefMiner authors. Both describe deferring to a better moment, predicting attention, and learning rules from dismissals. Neither describes holding notifications back unannounced and then showing the person what they did not seek. (verified for those two documents; I did not read either in full)

**(j) Other languages by ordinary web search.** Chinese, Japanese, Korean, German, Russian, and Spanish with Portuguese. Results were guides to system settings and write-ups of BuzzKill, DoNotNotify and Daywise. Nothing does the kernel.

## The large assistants and phone makers

- **Google (Android, Pixel, Chrome).** Has the nearest things: the 2018 "Stop notifications" prompt, the Pixel Notification Organizer (on by default), "Notification Intelligence" as a settings heading since Android 17 QPR2 Beta 4 (28 Aug 2026), user-written "Notification rules" seen in Android 17 Beta 3, and Chrome's automatic removal. None hides notifications as a test. (verified)
- **Apple.** The 2018 prompt, Reduce Interruptions, priority notifications, summaries. iOS 27 uses new models for the same features. A patent application of Aug 2026. No hidden test. (verified from secondary sources, not from Apple's own pages)
- **Samsung.** Ad-notification blocking in Device Care (May 2026). Priority notifications in One UI 9 are reported; I did not open a source.
- **Xiaomi.** Unimportant Notifications. (verified)
- **ChatGPT, Meta AI, Copilot, Alexa, Doubao, Huawei, Honor.** One English and one Chinese search found no notification-holding feature from any of them. I opened no page for these, so this is "not found in a light search", not "does not exist".

## What I could not check

- Google Patents refused me. US patent 10,832,160 was read only through a summarising fetch of a stored copy. The four other patents named above are scanned images at the patent office and I could not read their text.
- Google Play has no search I could use directly. I relied on web searches limited to the site, which miss small apps.
- Product Hunt, Indie Hackers, AlternativeTo and one Android Authority page refused me. I did not try Reddit.
- Chinese app stores and mini-programs cannot be searched from outside.
- I tried no app by hand. All descriptions are the makers' own words.
- I did not read the studies behind the need. That is another researcher's job.
- Whether Daywise is still alive, and when Echo died, I did not check.

## The sharpest form nobody covers

The unannounced holdout with a behavioural readout. The phone picks, at random and without saying which, a share of today's notifications from sources it has no reason to protect. It never holds calls, codes, alarms or named people. It records one fact for each held item: did you open that app or that conversation before the reveal? At night it gives the count, lists what you sought and what you did not, and offers one tap to keep the unsought sources quiet.

What is different from everything found is the measure. Existing systems learn from "shown and ignored". This learns from "hidden and not sought". Nothing found uses that measure, and nothing found shows the person their own number.

## Is it worth a hard search?

Yes, but with low expectations. (inference)

- For: after about 75 searches in the places where small products live, nothing does the kernel, in any of eight languages.
- Against: the end result is the same as features that Apple and Google have shipped since 2018 and that Chrome shipped in 2025. The systems are closing in (Notification Intelligence, Notification rules, Reduce Interruptions). Filters with far simpler promises have tiny use, except FilterBox and Nap. So the hard search should spend most of its effort on whether people would accept it and whether the measure can be taken reliably, not on existence.
- New fact for that search: the iPhone is no longer fully shut. Since iOS 27 (autumn 2026) iPhone apps can receive notification text through a Shortcuts automation, and one app (Karui) already filters with it. Whether an app can hold back single notifications at random and see a later app-open needs checking.
