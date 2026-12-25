# Round two research: what became possible in the last two years

Written by one of the nine round-two researchers on 2026-12-25. Needs found here carry the label `NP-` so that they do not collide with the numbers other strands use.

Every statement is marked **verified** (I opened the source in this session and saw it), **reported** (someone else says so, or I am recalling it without having opened a source today) or **inference** (my own reasoning).

## How I worked

I started from the technology and not from the people. First I read the release notes and announcements of 2025 and 2026 for the large models, the two phone systems, earbuds, watches and glasses, and wrote down what software could not do in December 2024 and can do now. Then, for each new ability, I asked which widespread need it opens, and searched for anyone who has shipped that.

I searched in English, Chinese and Japanese. I read 51 sources and logged each one with `tools/readlog.py`. I did not use any memory tool and did not look for anything about the people who run the project. I did not open `build-requirements.md`.

Most pages were read through the page-fetch tool, which hands back a summary written by a small model. Where I say "verified", I mean that the summary of the page I opened says it. I did not see the raw page except for the one paper I downloaded as a PDF.

## Part 1. What software can do now that it could not do in December 2024

| Ability | State in December 2024 | State in December 2026 | Source and tag |
|---|---|---|---|
| Watching through a camera and talking about it | Just arriving. ChatGPT added video to voice mode for paying users in December 2024 (reported, from recall, not opened today). | Free on every Android phone and iPhone. Gemini Live camera and screen sharing reached all users, free ones included, by 30 May 2025. | [9to5Google, 30 May 2025](https://9to5google.com/2025/05/30/gemini-live-camera-screen-wide/), verified |
| The camera speaking first, without being asked | Not possible. Every camera assistant waited for a question. | Only just possible, and only for developers. Gemini 4 Live was announced on 2 December 2026 with "proactive video": the model watches a live feed and speaks up "when the scene changes". It is a developer preview. Aira is testing it for blind users. Google has not said whether it will reach the Gemini app or its glasses. | [9to5Google, 2 Dec 2026](https://9to5google.com/2026/12/02/gemini-4-live/), [Digital Trends, 3 Dec 2026](https://www.digitaltrends.com/phones/gemini-4-live-is-learning-to-describe-the-world-to-blind-users-before-they-ask/), verified |
| Natural speech both ways | Good in English, with a delay of about a second. | Time to first sound 0.39 seconds in Gemini 4 Live, regional accents, 70 or more languages, and the voice assistant can keep working after the person hangs up and speak up later about finished tasks and "open loops". | [9to5Google, 2 Dec 2026](https://9to5google.com/2026/12/02/gemini-4-live/), [Google blog, 14 Dec 2026](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/), verified |
| Acting for a person on a phone screen | Research previews on desktop only (reported, from recall). | Shipped, but narrow. Android: Gemini operates "a curated selection of apps in the food delivery, grocery, and rideshare categories in the US and Korea" on the Galaxy S26 and some Pixel 10 phones. iPhone: Siri AI in iOS 27 takes "app actions" through functions that app makers expose, in English first, not in China, and in the EU not on the iPhone. | [Android Developers Blog, 25 Feb 2026](https://developer.android.com/blog/posts/the-intelligent-os-making-ai-agents-more-helpful-for-android-apps), [Google blog on Gemini Intelligence](https://blog.google/products-and-platforms/platforms/android/gemini-intelligence/), [Apple Newsroom, June 2026](https://apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/), verified |
| Acting on any app, with no permission from the app maker | Not possible on a phone. | Tried in China and stopped. ByteDance's Doubao phone assistant launched in December 2025 and shut its system-level agent on 14 December 2026 after 155 apps refused to be controlled. See NP-4. | [人人都是产品经理, 16 Dec 2026](https://www.woshipm.com/it/6510932.html), verified |
| Long private memory | Short lists of saved facts (reported, from recall). | Assistants read a person's mail, messages, photos and calendar (Apple "personal context", Google "Personal Intelligence") and remember past conversations. | [Apple Newsroom, June 2026](https://apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/), [9to5Mac list](https://9to5mac.com/2026/09/18/apple-intelligence-has-20-brand-new-features-in-ios-27-heres-the-full-list/), verified |
| Listening to the room and keeping only a summary | Only on failed gadgets (Humane pin, pendants; reported, from recall). | Shipped by Apple in beta. Apple Watch Series 12 has Live Rewind (the last 15 seconds of nearby speech as text, on a double press) and Siri Recap (a short summary of what was said around the wearer). "Audio is not recorded or stored." English only, not in the EU or China, not for under-18s. | [Apple Support 148354](https://support.apple.com/en-us/148354), [Macworld test](https://macworld.com/article/3279031/no-and-5-other-apple-watch-live-rewind-testing-takeaways.html), verified |
| Capable models on the device with no connection | Text only, on a few top phones (reported, from recall). | Gemma 4 runs on the phone and takes text, images and audio, in more than 140 languages, "up to 4x faster" with "up to 60% less battery" than before. It is the base of Gemini Nano 4. The page does not use the word "offline". | [Android Developers Blog, 2 Apr 2026](https://developer.android.com/blog/posts/announcing-gemma-4-in-the-ai-core-developer-preview), verified |
| Live translation in the ear | Phone apps, turn by turn. | In ordinary earbuds. Apple shipped Live Translation on AirPods with iOS 26 in September 2025 (five languages at launch, with limits in the EU). Google's Live Translate covers more than 70 languages in any headphones. | [AppleInsider, 9 Sep 2025](https://appleinsider.com/articles/25/09/09/live-translation-will-also-work-with-airpods-4-and-airpods-pro-2), [9to5Google, 2 Dec 2026](https://9to5google.com/2026/12/02/gemini-4-live/), verified |
| Hearing one voice in a noisy room | Hearing aids and AirPods Pro (reported). | Meta glasses amplify the voice of the person in front of the wearer (Conversation Focus, 16 December 2025, United States and Canada, early access first). | [TechCrunch, 16 Dec 2025](https://techcrunch.com/2025/12/16/metas-ai-glasses-can-now-help-you-hear-conversations-better), verified |
| Glasses with a camera and an assistant | Meta only. | Meta had over 90% of shipments in the first half of 2026. Google and Samsung's first glasses went on sale on 10 December 2026 from $395. | [Counterpoint Research](https://www.counterpointresearch.com/en/insights/samsung-google-finally-enter-ai-glasses-prioritizing-focused-launch-over-scale), verified |
| Reading any handwriting or document | Already good in the large models (inference). | Built into the phone: VoiceOver scene descriptions, Siri reading the screen. I found no widespread need left open here, and I did not search it deeply. | [9to5Mac list](https://9to5mac.com/2026/09/18/apple-intelligence-has-20-brand-new-features-in-ios-27-heres-the-full-list/), verified for the features, inference for the conclusion |
| Making video and 3D | Short silent clips (reported, from recall). | Video with sound and 3D scenes from photographs exist (reported, from recall; I opened no primary source on this today). I found no widespread unmet need that this opens and that I would stand behind. Generated how-to video is not reliable enough to follow. | inference |

### What this table means for the project

1. **The large companies shipped most of the obvious uses in 2026.** Looking and asking, translating in the ear, summarising a conversation, acting in a few apps, remembering personal context, and replaying the last 15 seconds are all in products from Apple, Google or Meta as of this month. (verified, sources above)
2. **The newest ability is the assistant that speaks first.** Until 2 December 2026 every camera assistant was, in Digital Trends' words, "like a quiz": the person asks, then it answers. "Knowing what to ask is half the problem." Proactive video is a developer preview and is in no consumer product that I could find. (verified)
3. **Acting in any app is technically solved and commercially blocked.** The model can operate the screen. The app makers refuse. (verified, see NP-4)
4. **Much of what shipped is shut out of the EU and China, and is in English only.** Siri AI is not on the iPhone in the EU. Live Rewind and Siri Recap are not in the EU or China. A need marked "probably exists" below may still be unserved for some two billion people. (verified for the restrictions, inference for the count)

## Part 2. The needs

### NP-1. Hear how your own voice sounds while it is happening

**The need.** People raise their voice, speed up or turn harsh without noticing, and learn of it from the other person's face. They need to notice in the moment, while they can still stop.

**Who and how many.** Nearly all parents. Straus and Field (Journal of Marriage and Family, 2003) asked 991 American parents, and the press release says almost all reported yelling, screaming or shouting at their children as discipline. I read only the press release, which gives no percentages, ages or sampling method. ([Newswise](https://www.newswise.com/articles/psychological-aggression-toward-children-almost-universal-in-american-families), verified for what the release says) Round one's long list already holds that 22% of adults in 144 countries felt anger the previous day and that tensions and arguments are half of all daily stressors (N099; reported, from the long list).

**What people do today.** They apologise afterwards, or nothing.

**What exists or was tried.**
- **Amazon Halo "Tone"**, December 2020 to April 2023. A wristband listened to the wearer all day and reported three adjectives for how they sounded, such as "stern, dismissive, skeptical". Amazon sold it "as a way users can understand how they sound to people around them". (verified in [Yeung et al., EAAMO 2023](https://par.nsf.gov/servlets/purl/10517278); I read the abstract and introduction of the PDF, not the whole paper) The same paper tested it with 768 clips of actors and found that over 75% of the words it used for men were positive and fewer than 50% of the words for women were. (verified) Amazon's next band, the Halo View of September 2021, had no microphone. An analyst said Tone "was probably what most customers didn't really care for", a privacy researcher said some users "thought it was creepy", and Amazon said the removal was not for privacy reasons. ([Android Central](https://www.androidcentral.com/halo-view-amazon-privacy-tone), verified) Amazon closed the whole Halo division in 2023. (verified in the paper)
- **Vibes for Watch** (Valence Vibrations). Emotion labels with a vibration every 10 seconds, North American English only. 31 ratings, 3.7 stars, no new features since July 2024, $8.99 a month. ([App Store](https://apps.apple.com/app/vibes-by-valence/id1610209299), verified)
- **I'm Not Yelling, You're Yelling.** The phone vibrates and chimes when the voice passes a loudness the person sets. 3 ratings. ([App Store](https://apps.apple.com/app/id6760736529), verified)
- **YapAlert** (2 ratings) and **PulseAware** (1 rating) coach talk share, pace and "voice tension" in meetings. ([YapAlert](https://apps.apple.com/app/id6759427850), [PulseAware](https://apps.apple.com/us/app/pulseaware/id6762320993), verified)
- **Cogito**, in call centres. It tells agents in real time to slow down or interrupt less. Humana reported a 28% gain on a customer-satisfaction measure; the article gives no method. ([MIT Technology Review, 2017](https://www.technologyreview.com/2017/01/31/154294/socially-sensitive-ai-software-coaches-call-center-workers/), verified for what the article says)

**Why it is unmet.** It was built and failed. Halo told people afterwards, in adjectives, with a bias against women's voices, through a company's cloud. The small apps need the person to open an app and start a session before the argument, which nobody does.

**What changed.** A model that takes audio now runs on the phone itself (Gemma 4, April 2026, verified). Apple processes ambient audio in a sealed part of the phone and keeps none of it (verified). So the listening can happen with nothing leaving the device. It could report physical facts (louder, faster, talking over) in place of a judgement of emotion. (inference)

**Best argument against.** A loudness alarm has been buildable for ten years and the ones that exist have one to three ratings. Under lesson 4 that is a sign of weak demand. People may not want to be told. Halo's history says always-on listening to tone is felt as creepy even when it is opt-in.

**Same day, no record:** yes.

### NP-2. Be stopped before the mistake, while your hands are busy

**The need.** A person doing an unfamiliar task with their hands cannot ask for help about a mistake they do not know they are making. They need someone watching who speaks up first.

**Who and how many.** Anyone cooking, repairing, assembling, giving a medicine or doing a care task for the first time. Round one's list holds that 84.4% of parents made a dosing error and 31% of people use an inhaler correctly (N072; reported, from the long list). People with dementia are the group it was first tried for.

**What people do today.** They watch a video first and then do the task from memory, or they ask a camera assistant questions they think of.

**What exists or was tried.**
- **COACH** (University of Toronto). According to PubMed, a 2008 study used a camera and artificial intelligence to prompt six older adults with moderate-to-severe dementia through handwashing. Those with moderate dementia did 11% more steps alone and needed 60% fewer interactions with a caregiver; 78% of the system's actions were judged clinically correct. I read the abstract only. ([DOI](https://doi.org/10.1186/1471-2318-8-28), verified for the abstract) I found no product that came of it.
- **SousChef Live**, a hackathon entry of March 2026. It watches a phone camera at about one frame a second and interrupts without being asked: "Pause — curl your fingertips for safety." It needed three layers of its own to do this because the model would not speak first. Not a product. ([Devpost](https://devpost.com/software/souschef-live), verified)
- **Gemini 4 Live proactive video**, developer preview, 2 December 2026. (verified, above)
- **Gemini Live, ChatGPT and Meta glasses** answer when asked. (verified for Gemini Live)

**Why it is unmet.** The technology was not ready until this month.

**What changed.** A model that watches video and decides by itself when to speak (2 December 2026). Free camera sharing on every phone (May 2025).

**Best argument against.** Google will put this in the Gemini app and its glasses, perhaps within months. An assistant that interrupts wrongly is worse than none. One that misses a dangerous mistake invites blame. The strand on the body and making things may have found the same need from the other side.

**Same day, no record:** yes.

### NP-3. Have something watched or listened for while you do something else

**The need.** People need to be in two places: at the stove and at the door, in the waiting room and on the phone, under headphones and within earshot. They need to say "tell me when the pot boils over", "tell me when they call my number" or "tell me when the baby stirs" and walk away.

**Who and how many.** Everyone who cooks. The United States has about 187,500 cooking fires in homes a year, 51% of all residential building fires, and unattended equipment is the leading factor at 37% of the larger ones (2017 to 2019). ([US Fire Administration](https://usfa.fema.gov/statistics/reports/fire-causes/cooking-fires-residential-buildings-v21i5.html), verified) I found no measure of how often people miss a called name or an announcement.

**What people do today.** They stay and watch, set a timer, or take the risk.

**What exists or was tried.**
- **AI Vision Monitor App** (aicameras.win). Point a phone at a scene, describe the event in words, get a notification. One upvote on Product Hunt, launched 2025. ([Product Hunt](https://www.producthunt.com/posts/1050383), verified)
- **Clearcam**, **imlore**, **AI Security Camera & Viewer**: old phone as a camera with fixed kinds of alert and written summaries. None says the person can describe the event in words. All have zero or one rating. ([Clearcam](https://apps.apple.com/app/clearcam/id6743237694), [imlore](https://apps.apple.com/us/app/imlore/id6756594533), [AI Security Camera](https://apps.apple.com/us/app/id6755069421), verified)
- **Ring** said in June 2025 that it "intends to implement a custom anomaly alert" that lets the owner define what counts as unusual. I did not confirm that it shipped. ([TechCrunch](https://techcrunch.com/2025/06/25/ring-cameras-and-doorbells-now-use-ai-to-provide-specific-descriptions-of-motion-activity), verified)
- **Google Home Live Search** (March 2026) answers a question about a camera now ("is there a car in the driveway?"). It needs fixed cameras and the $20-a-month plan. The article describes no standing alerts. ([eWeek](https://www.eweek.com/de/news/google-home-gemini-live-search-smart-camera-ai/), verified)
- **Apple Sound Recognition** listens for sirens, alarms, doorbells and the person's name. (verified in [Apple Support](https://support.apple.com/en-us/148354)) It does not take a described event.
- For sound, I searched for an app that listens for a described announcement and found none; the results were flight trackers. ([AirWait](https://apps.apple.com/us/app/airwait/id6761611045), verified that it does not listen)

**Why it is unmet.** The technology was costly and slow until this year, and the tiny apps that exist are unknown.

**What changed.** Proactive video (December 2026). Models that take audio and images on the phone (April 2026), which would let a spare phone watch without sending video anywhere.

**Best argument against.** It exists in tiny form, so "never done" is false. The camera companies and Google are one release away. If the watcher misses the pot, the harm is real, and nobody should rely on it for a child or a bath.

**Same day, no record:** yes.

### NP-4. Have things done in apps for you when you cannot work the apps yourself

This is new information about N039, N006 and N027 in round one's list.

**The need.** People who cannot manage app screens (many old people, people who read little, people with poor sight or unsteady hands) need to say what they want and have it done in the apps that hold their tickets, appointments, bills and money.

**Who and how many.** From round one's list: 3.1 billion people live under mobile coverage and do not use mobile internet, 64% of unbanked adults could not use an account without help, and 64% of UK over-60s get help from family and friends at least some of the time. (reported, from the long list)

**What people do today.** They ask a child, a neighbour or a shop agent, or go without.

**What exists or was tried.**
- **Doubao phone assistant** (ByteDance with ZTE's Nubia). A technical preview launched in December 2025 and sold out in a day. It operated any app as a person would: train tickets, orders, downloads. WeChat, Taobao and Dianping restricted it soon after launch. A consumer version in September 2026 gave app makers 30 days to object, and 155 apps refused, including the most used apps of Tencent, Alibaba and Meituan. In November 2026 China's industry ministry issued a notice under which an agent may not operate an app whose developer has not declared consent. On 14 December 2026 the system-level agent was shut down and buyers were compensated. ([人人都是产品经理, 16 Dec 2026](https://www.woshipm.com/it/6510932.html), verified)
- **Gemini on Android.** Works in a curated set of food, grocery and ride apps, in the United States and Korea, on the newest phones. (verified, above)
- **China Telecom's "cloud smart phone"**, shown on 4 December 2026. A person dials a number and says what they want; an agent in the cloud books a taxi, orders food or compares prices, with "over 600 skills". The article is promotional, gives no user numbers and does not mention hospital registration or bills. ([Sina Finance, 7 Dec 2026](https://cj.sina.com.cn/articles/view/8411466186/1f55cc9ca072055tmp), verified)
- **Google Play's rule.** Using the accessibility interface so that an app can "autonomously initiate, plan, and execute actions or decisions is strictly prohibited", except for apps declared as accessibility tools for people with disabilities. ([Google Play policy](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en), verified)

**Why it is unmet.** There is a reason, and it is not technical. The app makers do not consent, and the regulators and the app store back them. What the large companies ship covers ordering food and rides for people who could do it themselves. The apps that excluded people most need (hospital, bank, government, utility) are the ones agents are kept away from.

**What changed.** Models can operate a screen. The one opening I found is the app store's exception for accessibility tools. (verified for the exception; inference that it is an opening)

**Best argument against.** A year of the best-funded attempt ended in shutdown eleven days ago. A product here depends on permission that the app makers have shown they will not give, and mistakes with money or medical bookings are costly.

**Same day, no record:** yes.

### NP-5. A second pair of eyes at the moment of pressing send, pay or book

**The need.** People make slips at the instant of committing: the message goes to the wrong chat, the flight is booked for the wrong day, the money goes to the wrong account. They need the slip caught before the button, not regretted after.

**Who and how many.** The evidence is polls by companies, and it is weak.
- 58% of 2,000 professionals in the United States and United Kingdom had sent a work email to the wrong person; they blamed tiredness (43%) and distraction (41%). The poll was run by Tessian, which sold a product against this. ([TechRadar, July 2020](https://techradar.com/news/nearly-half-of-employees-have-made-a-mistake-that-had-cybersecurity-repercussions), verified)
- 33% of Canadians said they had made a booking error online, 10% wrong dates and 8% wrong passenger details. YouGov for Flight Centre Canada; sample size not given. ([Travel Market Report, Jan 2025](https://www.travelmarketreport.com/canada/articles/travel-fails-1-in-3-canadians-make-booking-errors-when-planning-trips-online), verified)
- A quarter of people had at some time sent money to the wrong account and one in ten in the past year; 28% of those never got it back. From a payments firm, method not stated. ([Mirror via inkl](https://www.inkl.com/news/204million-lost-last-year-to-money-being-sent-to-the-wrong-bank-account), verified for what the article says)
- About 60% of 227 Japanese women in their twenties and thirties had sent a LINE message to the wrong person. ([Appllio, 2017](https://appllio.com/line-sending-mistake), verified)

**What people do today.** They re-read, or they do not.

**What exists or was tried.**
- **Tessian** warned office workers about a wrong recipient. It was sold to companies only and was bought by Proofpoint. (verified that it was acquired, from the search result titles; reported for the rest)
- **Don't Send** scores the tone of a message the person pastes in. It does not catch slips. ([App Store](https://apps.apple.com/us/app/dont-send/id6760171502), verified)
- **Siri AI** in iOS 27 can read the screen when asked. (verified) **Gemini "Proactive Assistance"**, found in app code in April 2026, would use the screen and notifications to make suggestions; the report does not describe checking for errors, and it had not shipped. ([PhoneArena](https://www.phonearena.com/news/google-wants-to-be-proactive-not-reactive_id179989), verified)
- I searched in English and Japanese for a consumer product that checks a booking, payment or message against what the person meant, and found none. One search result named a Chrome extension called "Smart Checkout Guard"; I could not open its page.

**Why it is unmet.** Until 2026 nothing on a phone could read the screen and also know, from the person's messages and calendar, what they meant to do. (inference)

**What changed.** On-device models that read the screen, and assistants with personal context (both 2026, verified).

**Best argument against.** Each person meets this rarely, so the checker would run all day to help a few times a year. Only the maker of the phone system can see across apps; the iPhone does not let another app read the screen. An assistant that interrupts when nothing is wrong was tried in the 1990s and hated. The numbers above are vendors' polls. Of the six needs this is the one I am least sure nobody has shipped.

**Same day, no record:** yes.

### NP-6. Ask a question by voice on any phone, with no internet and no reading

Other strands may have found this from the side of the people. I report what the technology side shows.

**The need.** People with a basic phone, no data or little reading need to ask a question aloud in their own language and hear an answer.

**Who and how many.** 3.1 billion under coverage and not using mobile internet (N006; reported, from the long list).

**What exists or was tried.**
- **Viamo's "Ask Viamo Anything"**, on a toll-free voice line in Zambia. From May 2023 to January 2025 about 36,000 people asked about 614,000 questions; 59% were women and 78% were under 25; 95% of questions got a reply in about 3 seconds; the topics were health (23%) and education (21%) first. The speech worked in English only, in a country where about 2% speak English as a first language. The report gives no measure of accuracy and no cost per question. ([GSMA and Viamo, March 2025](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/wp-content/uploads/2025/03/GSMA_Viamo_Voice-First-Generative-AI-for-Impact_2025.pdf), verified through the fetch tool's reading of the PDF) Viamo's page for 2025 gives no user numbers. ([Viamo](https://viamo.io/our-2025-impact/), verified)
- **1-800-ChatGPT** (December 2024, United States). I could not open OpenAI's help page to confirm it still runs. (reported)
- **China Telecom's cloud smart phone** by voice call (December 2026). (verified, above)

**Why it is unmet.** It is met in pilots. The limits were speech in local languages and who pays for each call.

**What changed.** Speech models now cover 70 to 140 languages and answer in under half a second (verified, above).

**Best argument against.** The remaining problem is money and telecom contracts, which software does not solve. One person cannot adopt it alone; a telecom company has to carry it.

**Same day, no record:** yes.

## Part 3. Needs I looked at and would now leave alone, with what is new about each

- **"What did they just say?" (instant replay of real life).** Tried in 2013: the app Heard kept the last five minutes of sound ([App Store listing](https://apps.apple.com/us/app/heard-the-plan-b-for-memory/id615420427) seen in search results only, not opened; reported). Now shipped by Apple as Live Rewind: 15 seconds of nearby speech as text, with a chime that bystanders hear. A tester found it "surprisingly accurate" and "not yet accurate enough to depend on". It needs the newest watch and an iPhone 16 or later, in English, outside the EU and China. (verified, [Apple Support](https://support.apple.com/en-us/148354), [Macworld](https://macworld.com/article/3279031/no-and-5-other-apple-watch-live-rewind-testing-takeaways.html))
- **N075 (remember what the clinician said) and N085 (remember a one-off thing).** Apple's Siri Recap now summarises what was said around the wearer, and Gemini Live "speaks up proactively about finished tasks, and open loops". Both remove the record the person had to keep. Both are in beta or days old. (verified)
- **N044 (find things put down).** Google showed glasses that recalled where a hotel keycard was, in a demonstration. The hands-on review of the glasses sold from 10 December 2026 mentions no such memory. Meta was reported in 2025 to plan hours-long "super sensing" that could remind a wearer of forgotten keys; I found no confirmation that it shipped. ([nextpit](https://www.nextpit.com/news/google-new-glasses-featuring-on-device-display-gemini-memories), [9to5Google hands-on](https://9to5google.com/2026/11/12/google-glasses-hands-on/), [UploadVR](https://uploadvr.com/next-gen-ray-ban-meta-2026-super-sensing-facial-recognition-live-ai), verified for what each says)
- **N089 (bring names to mind).** The New York Times reported in February 2026 that Meta planned "Name Tag", face recognition in its glasses, as soon as 2026, while weighing "safety and privacy risks". I found no launch. There is a good reason this has not been done. ([Android Authority](https://www.androidauthority.com/meta-smart-glasses-facial-recognition-name-tag-3640904/), verified)
- **Hearing one voice in noise.** Shipping from Meta and Apple. (verified for Meta)

## What I could not find or open

- Meta's own page "Everything We Announced at Meta Connect 2026" returned a server error. I used Meta's newsroom page of the same day, which covers only the display glasses.
- The University of Pittsburgh page on harsh verbal discipline (Wang and Kenny) could not be read by the fetch tool, and PubMed returned nothing for it. I did not use its numbers.
- Straus and Field (2003): press release only. The paper itself was not opened.
- OpenAI's help page on 1-800-ChatGPT returned an error.
- App Store pages fetched with curl returned an empty shell; I read them through the fetch tool. The Chrome Web Store page for "Smart Checkout Guard" returned the store's home page.
- The GSMA report on Viamo could not be downloaded as a PDF with curl; I read it through the fetch tool.
- I did not read Reddit or forums in this strand. I did not search patents.
- I opened no primary source today for video and 3D generation, for ChatGPT's video mode of December 2024, or for the first computer-use previews. Those rows of the table are from recall and are marked so.
- I did not confirm whether Ring's custom alerts or Arlo's custom detection shipped.
- For NP-1, NP-3 and NP-5 my search for existing products was a few queries each, in one to two languages. A deeper search could still find one.
