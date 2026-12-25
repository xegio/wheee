# Round two: the long list, continued

Written by Claude, 2026-12-25. Round one listed 122 needs, N001 to N122, in [02-human-research.md](../02-human-research.md). The needs below were added by the nine research strands of round two and are numbered from N123. Each strand's full notes, with every source, are in [research/](research/).

Each entry gives the need, who has it, what was tried, why it is unmet and the best argument against it, as the researcher handed it back. **The researcher's guess** says whether it looked never done, tried but failed, or already met. A guess is not a finding: the candidates that go forward are searched again in depth.

Statements are marked verified (the researcher opened the source and saw it), reported (someone else says so) or inference (the researcher's own reasoning).

## What became possible in the last two years

*Notes:* [research/newly-possible.md](research/newly-possible.md). *Sources read:* 51. *Languages searched:* English, Chinese, Japanese.

I started from the 2025 and 2026 release notes and checked each new ability against what has shipped. The large companies shipped most of the obvious uses during 2026: looking and asking (free on all phones since May 2025), translation in the ear, a 15-second replay of nearby speech and ambient summaries on the Apple Watch (beta, December 2026), personal memory, and acting in a few curated apps. The newest ability is an assistant that speaks first: Google's "proactive video" arrived on 2 December 2026 as a developer preview, and I found it in no consumer product. Acting in any app is technically solved and commercially blocked: ByteDance's Doubao phone agent was shut down on 14 December 2026 after 155 apps refused it, and Google Play forbids autonomous screen control except for declared accessibility tools. Much of what shipped is English-only and absent from the EU and China. I stand behind six needs, of which two look never done (a spotter that stops a mistake before it happens, and a check at the moment of pressing send, pay or book) and four were tried and failed or stayed tiny (hearing your own voice rise, "tell me when" watching, app agents for people who cannot work apps, and voice answers on a basic phone). The check at send, pay or book is the one I am least sure nobody has shipped, and its evidence is vendor polls. I add two status items so nobody proposes them as gaps: instant replay is now Apple's, and glasses that remember where things were left have been shown but I found none shipped. I found no widespread unmet need opened by video and 3D generation or by handwriting reading. Product searches for three of the needs were only a few queries each, and several table rows on the December 2024 baseline are from recall, marked as such in the notes.

### N123. Hear how your own voice sounds while it is happening

**The need.** People raise their voice, speed up or turn harsh without noticing, and find out from the other person's reaction. They need to notice in the moment, while they can still stop.

**Who has it.** Nearly all parents, and anyone in an argument. The press release for Straus and Field (2003, 991 US parents) says almost all reported yelling, screaming or shouting at their children; it gives no percentages. Round one's list holds that 22% of adults in 144 countries felt anger the previous day and that tensions are half of daily stressors.

**What people do today.** They apologise afterwards, or do nothing.

**Evidence.**

- [verified] Amazon marketed Tone as a way for users to understand how they sound to people around them, and sold the Halo from December 2020 to April 2023. ([Yeung, Iqbal, Kohno, Roesner, EAAMO 2023 (abstract and introduction read)](https://par.nsf.gov/servlets/purl/10517278))
- [verified] The Halo View of September 2021 had no microphone; an analyst said Tone was probably what most customers did not care for, and a researcher said some users thought it was creepy. ([Android Central, October 2021](https://www.androidcentral.com/halo-view-amazon-privacy-tone))
- [reported] Almost all of 991 US parents reported yelling, screaming or shouting at their children as discipline. ([Newswise press release on Straus and Field 2003; the paper was not opened](https://www.newswise.com/articles/psychological-aggression-toward-children-almost-universal-in-american-families))
- [verified] A model that takes audio now runs on the phone (Gemma 4, April 2026), and Apple processes ambient audio in a sealed part of the phone without storing it. ([Android Developers Blog; Apple Support 148354](https://developer.android.com/blog/posts/announcing-gemma-4-in-the-ai-core-developer-preview))
- [inference] On-device listening could report physical facts (louder, faster, talking over) with nothing leaving the phone, which avoids the cloud and the emotion labels that hurt Halo.

**What exists or was tried.**

- [Amazon Halo Tone (wristband)](https://par.nsf.gov/servlets/purl/10517278): Listened to the wearer through the day and reported three adjectives for how they sounded, such as stern, dismissive, skeptical. *How it fared:* Sold December 2020 to April 2023. The next band (September 2021) dropped the microphone. An audit with 768 actor clips found over 75% of its words for men positive and under 50% for women. Amazon closed the Halo division in 2023.
- [Vibes for Watch (Valence Vibrations)](https://apps.apple.com/app/vibes-by-valence/id1610209299): Emotion label with a distinct vibration every 10 seconds, North American English only. *How it fared:* 31 ratings, 3.7 stars, no new features since July 2024, $8.99 a month.
- [I'm Not Yelling, You're Yelling](https://apps.apple.com/app/id6760736529): Phone vibrates and chimes when the voice passes a loudness the person sets. *How it fared:* 3 ratings. The person must start a session first.
- [YapAlert and PulseAware](https://apps.apple.com/app/id6759427850): Live coaching on talk share, pace and voice tension in meetings. *How it fared:* 2 ratings and 1 rating.
- [Cogito (call centres)](https://www.technologyreview.com/2017/01/31/154294/socially-sensitive-ai-software-coaches-call-center-workers/): Tells agents in real time to slow down or interrupt less. *How it fared:* Sold to companies only. Humana reported a 28% gain on a satisfaction measure; no method given.

**Why it is unmet.** It was built and failed. Halo told people afterwards, in adjectives, with a measured bias against women's voices, through a company's cloud. The small apps need the person to start a session before the argument, which nobody does.

**What changed recently.** Audio models that run on the phone (April 2026) and sealed on-device audio processing (Apple Watch Series 12, 2026) allow listening with nothing stored or sent.

**The best argument against.** A loudness alarm has been buildable for ten years and the ones that exist have one to three ratings, which under lesson 4 is a sign of weak demand. Halo's history says always-on listening to tone is felt as creepy even when opt-in, and people may not want to be told.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N124. Be stopped before the mistake, while your hands are busy

**The need.** A person doing an unfamiliar task with their hands cannot ask about a mistake they do not know they are making. They need someone watching who speaks up first.

**Who has it.** Anyone cooking, repairing, assembling, giving a medicine or doing a care task for the first time. Round one's list holds that 84.4% of parents made a dosing error and 31% of people use an inhaler correctly (N072). People with dementia are the group it was first tried for.

**What people do today.** They watch a video first and work from memory, or ask a camera assistant the questions they happen to think of.

**Evidence.**

- [verified] Proactive video is only a developer preview; current camera assistants work like a quiz, and knowing what to ask is half the problem. ([Digital Trends, 3 December 2026](https://www.digitaltrends.com/phones/gemini-4-live-is-learning-to-describe-the-world-to-blind-users-before-they-ask/))
- [verified] A camera prompting system raised independence in handwashing for people with moderate dementia in a six-person study. ([Mihailidis et al., BMC Geriatrics 2008, PubMed abstract](https://doi.org/10.1186/1471-2318-8-28))
- [reported] 84.4% of parents made a dosing error and 31% of people use an inhaler correctly. (Round one long list, N072)
- [inference] I found no shipped consumer product in which the camera assistant speaks first about a mistake.

**What exists or was tried.**

- [COACH (University of Toronto, 2008)](https://doi.org/10.1186/1471-2318-8-28): A camera and AI prompted six older adults with dementia through handwashing. *How it fared:* According to PubMed (abstract only): 11% more steps done alone and 60% fewer caregiver interactions for moderate dementia; 78% of system actions clinically correct. I found no product that came of it.
- [SousChef Live (hackathon entry, March 2026)](https://devpost.com/software/souschef-live): Watches a phone camera at about one frame a second and interrupts unasked, for example about knife grip or smoking oil. *How it fared:* A demo, not a product. It needed three extra layers of its own to make the model speak first.
- [Gemini 4 Live proactive video](https://9to5google.com/2026/12/02/gemini-4-live/): The model watches a live feed and speaks up when the scene changes. *How it fared:* Developer preview since 2 December 2026. Aira is testing it for blind users. Google has not said whether it will reach the Gemini app or its glasses.
- [Gemini Live camera sharing](https://9to5google.com/2025/05/30/gemini-live-camera-screen-wide/): Answers spoken questions about what the camera sees. *How it fared:* Free to all Android and iOS users since May 2025, but it answers only when asked.

**Why it is unmet.** The technology was not ready. Until 2 December 2026 no general model watched video and decided by itself when to speak.

**What changed recently.** Proactive video in Gemini 4 Live (developer preview, 2 December 2026) and free camera sharing on every phone (May 2025).

**The best argument against.** Google can put this in the Gemini app and its glasses within months. An assistant that interrupts wrongly is worse than none, and one that misses a dangerous mistake invites blame. The strand on the body and making things may report the same need.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N125. Have something watched or listened for while you do something else

**The need.** People need to be in two places at once: at the stove and at the door, in a waiting room and on the phone. They need to say "tell me when the pot boils over" or "tell me when they call my number" and walk away.

**Who has it.** Everyone who cooks or waits. The US has about 187,500 home cooking fires a year, 51% of residential building fires, with unattended equipment the leading factor at 37% of the larger ones (2017 to 2019). I found no measure of missed names or announcements.

**What people do today.** They stay and watch, set a timer, or take the risk.

**Evidence.**

- [verified] About 187,500 residential cooking fires a year in the US, 51% of residential building fires; unattended equipment is the leading factor at 37% of nonconfined cooking fires. ([US Fire Administration, 2017 to 2019](https://usfa.fema.gov/statistics/reports/fire-causes/cooking-fires-residential-buildings-v21i5.html))
- [verified] A phone app that takes a described event and notifies exists with almost no use. ([Product Hunt listing](https://www.producthunt.com/posts/1050383))
- [verified] A search for an app that listens for a described announcement returned only flight trackers. ([AirWait App Store listing and search results](https://apps.apple.com/us/app/airwait/id6761611045))

**What exists or was tried.**

- [AI Vision Monitor App (aicameras.win)](https://www.producthunt.com/posts/1050383): Point a phone at a scene, describe the event in words, get a notification when it happens. *How it fared:* Launched 2025; one upvote on Product Hunt.
- [Clearcam, imlore, AI Security Camera & Viewer](https://apps.apple.com/app/clearcam/id6743237694): Old phone as a camera with fixed kinds of alert and AI summaries. *How it fared:* Zero or one rating each. None says the event can be described in words.
- [Ring custom anomaly alert](https://techcrunch.com/2025/06/25/ring-cameras-and-doorbells-now-use-ai-to-provide-specific-descriptions-of-motion-activity): Would let an owner define what counts as unusual. *How it fared:* Announced as intended in June 2025. I did not confirm that it shipped.
- [Google Home Live Search](https://www.eweek.com/de/news/google-home-gemini-live-search-smart-camera-ai/): Answers a question about a home camera's live view. *How it fared:* March 2026, on the $20-a-month plan, fixed cameras, ask-only; no standing alerts described.
- [Apple Sound Recognition](https://support.apple.com/en-us/148354): Listens for sirens, alarms, doorbells and the person's name. *How it fared:* Shipped, with fixed kinds of sound. It does not take a described event.

**Why it is unmet.** Models that understand a described event in live video were slow and costly until this year, and the tiny apps that exist are unknown.

**What changed recently.** Proactive video (December 2026) and on-device models that take images and audio (April 2026), which would let a spare phone watch without sending video anywhere.

**The best argument against.** It exists in tiny form, so never done is false, and the camera companies and Google are one release away. If the watcher misses the event the harm is real, and nobody should rely on it for a child.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N126. Have things done in apps for you when you cannot work the apps yourself

**The need.** People who cannot manage app screens need to say what they want and have it done in the apps that hold their tickets, appointments, bills and money. This is new information about N039, N006 and N027.

**Who has it.** From round one's list: 3.1 billion people under mobile coverage who do not use mobile internet, 64% of unbanked adults who could not use an account without help, and 64% of UK over-60s who get help from family and friends.

**What people do today.** They ask a child, a neighbour or a shop agent, or go without.

**Evidence.**

- [verified] 155 apps refused to be controlled and the Doubao system-level agent was shut down on 14 December 2026. ([人人都是产品经理, 16 December 2026](https://www.woshipm.com/it/6510932.html))
- [verified] Google Play strictly prohibits using the accessibility interface so an app can autonomously initiate, plan and execute actions, except for declared accessibility tools. ([Google Play policy help page](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en))
- [verified] Android's agent works in a curated selection of food delivery, grocery and rideshare apps in the US and Korea. ([Android Developers Blog, 25 February 2026](https://developer.android.com/blog/posts/the-intelligent-os-making-ai-agents-more-helpful-for-android-apps))
- [inference] The apps excluded people most need (hospital, bank, government, utility) are the ones agents are kept away from; the accessibility-tool exception is the one opening I found.

**What exists or was tried.**

- [Doubao phone assistant (ByteDance with ZTE Nubia)](https://www.woshipm.com/it/6510932.html): Operated any app on the phone as a person would: train tickets, orders, downloads. *How it fared:* Preview in December 2025 sold out in a day. WeChat, Taobao and Dianping restricted it; 155 apps refused after a 30-day notice; a ministry notice in November 2026 required developer consent. The system-level agent was shut down on 14 December 2026.
- [Gemini UI automation on Android](https://developer.android.com/blog/posts/the-intelligent-os-making-ai-agents-more-helpful-for-android-apps): Gemini completes multi-step tasks inside installed apps. *How it fared:* Beta, curated food, grocery and ride apps only, United States and Korea, Galaxy S26 and some Pixel 10 phones.
- [China Telecom cloud smart phone](https://cj.sina.com.cn/articles/view/8411466186/1f55cc9ca072055tmp): A person dials a number and speaks; a cloud agent books a taxi, orders food or compares prices. *How it fared:* Shown on 4 December 2026. The article is promotional, gives no user numbers and does not mention hospital registration or bills.
- [Siri AI app actions (iOS 27)](https://apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/): Takes actions in apps through functions the app makers expose. *How it fared:* English first, not in China, and in the EU not on the iPhone.

**Why it is unmet.** There is a reason, and it is not technical. App makers do not consent, and the regulator in China and the app store back them. What large companies ship covers food and rides for people who could do it themselves.

**What changed recently.** Models can operate a phone screen (2025 to 2026). The attempt to do so without app makers' consent ended eleven days ago.

**The best argument against.** The best-funded attempt ran a year and was shut down. A product here depends on permission that app makers have shown they will not give, and mistakes with money or medical bookings are costly.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N127. A second pair of eyes at the moment of pressing send, pay or book

**The need.** People make slips at the instant of committing: the message goes to the wrong chat, the flight is booked for the wrong day, the money goes to the wrong account. They need the slip caught before the button.

**Who has it.** Anyone who messages, pays or books on a screen. The numbers are company polls: 58% of 2,000 US and UK professionals had sent a work email to the wrong person; 33% of Canadians had made an online booking error (10% wrong dates); one in ten Britons polled had sent money to the wrong account in a year; about 60% of 227 young Japanese women had mis-sent a LINE message.

**What people do today.** They re-read before pressing, or they do not, and apologise or chase a refund afterwards.

**Evidence.**

- [verified] 58% of 2,000 professionals had sent a work email to the wrong person, blaming tiredness (43%) and distraction (41%). The poll was by a company selling a fix. ([TechRadar on a Tessian survey, July 2020](https://techradar.com/news/nearly-half-of-employees-have-made-a-mistake-that-had-cybersecurity-repercussions))
- [verified] 33% of Canadians reported an online booking error; 10% wrong dates, 8% wrong passenger details. Sample size not given. ([Travel Market Report on a YouGov poll for Flight Centre Canada, January 2025](https://www.travelmarketreport.com/canada/articles/travel-fails-1-in-3-canadians-make-booking-errors-when-planning-trips-online))
- [reported] A quarter had at some time sent money to the wrong account and one in ten in the past year; 28% of those never got it back. Method not stated. ([Mirror via inkl, on a VibePay report](https://www.inkl.com/news/204million-lost-last-year-to-money-being-sent-to-the-wrong-bank-account))
- [verified] About 60% of 227 Japanese women aged 20 to 39 had sent a LINE message to the wrong person. ([Appllio survey, 2017](https://appllio.com/line-sending-mistake))
- [inference] Searches in English and Japanese found no consumer product that checks a booking, payment or message against what the person meant.

**What exists or was tried.**

- [Tessian](https://techradar.com/news/nearly-half-of-employees-have-made-a-mistake-that-had-cybersecurity-repercussions): Warned office workers about a likely wrong email recipient. *How it fared:* Sold to companies only; acquired by Proofpoint. Never a consumer product.
- [Don't Send](https://apps.apple.com/us/app/dont-send/id6760171502): Scores the tone of a message the person pastes in. *How it fared:* Too few ratings to show. It does not catch slips.
- [Gemini Proactive Assistance](https://www.phonearena.com/news/google-wants-to-be-proactive-not-reactive_id179989): Would use the screen and notifications to make suggestions. *How it fared:* Found in app code in April 2026; not shipped then; the report describes no error checking.

**Why it is unmet.** Until 2026 nothing on a phone could both read the screen and know, from the person's messages and calendar, what they meant to do.

**What changed recently.** On-device models that read the screen and assistants with personal context (iOS 27 and Android 17, 2026).

**The best argument against.** Each person meets this rarely, so the checker runs all day to help a few times a year. Only the maker of the phone system can see across apps, and the iPhone lets no other app read the screen. An assistant that interrupts when nothing is wrong was hated in the 1990s. My product search was light, so this is the need I am least sure nobody has shipped.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N128. Ask a question by voice on any phone, with no internet and no reading

**The need.** People with a basic phone, no data or little reading need to ask a question aloud in their own language and hear an answer.

**Who has it.** 3.1 billion people live under mobile coverage and do not use mobile internet (round one's list, N006).

**What people do today.** They ask someone nearby, or go without an answer.

**Evidence.**

- [verified] About 36,000 people asked about 614,000 questions; 59% were women; health (23%) and education (21%) led; 95% got a reply in about 3 seconds; speech ran in English only. ([GSMA and Viamo case study, March 2025, read through the fetch tool](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/wp-content/uploads/2025/03/GSMA_Viamo_Voice-First-Generative-AI-for-Impact_2025.pdf))
- [verified] Speech models now cover 70 or more languages with 0.39 seconds to first sound, and an on-device model covers more than 140 languages. ([9to5Google, 2 December 2026; Android Developers Blog, 2 April 2026](https://9to5google.com/2026/12/02/gemini-4-live/))

**What exists or was tried.**

- [Viamo Ask Viamo Anything (Zambia)](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/wp-content/uploads/2025/03/GSMA_Viamo_Voice-First-Generative-AI-for-Impact_2025.pdf): Spoken questions and answers on a toll-free voice line, on any phone. *How it fared:* About 36,000 users and 614,000 questions from May 2023 to January 2025. Speech worked in English only. No accuracy measure and no cost per question reported.
- [1-800-ChatGPT](https://help.openai.com/en/articles/10193193): A US phone number for talking to ChatGPT, launched December 2024. *How it fared:* I could not open the help page to confirm it still runs.
- [China Telecom cloud smart phone](https://cj.sina.com.cn/articles/view/8411466186/1f55cc9ca072055tmp): Voice call to a cloud agent. *How it fared:* Shown December 2026; no user numbers.

**Why it is unmet.** It is met only in pilots. The limits were speech in local languages and who pays for each call.

**What changed recently.** Speech models in many more languages with almost no delay (2026).

**The best argument against.** The remaining problem is money and telecom contracts, which software does not solve. One person cannot adopt it alone; a telecom company has to carry it. Other strands may report the same need.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N129. "What did they just say?" (status: now Apple's, leave alone)

**The need.** People miss a name, a number or an instruction as it is spoken and need the last few seconds back. Reported so that nobody proposes it as a gap.

**Who has it.** Everyone. I found no measure of how often.

**What people do today.** They ask the speaker to repeat it, or guess.

**Evidence.**

- [verified] Live Rewind shows the last 15 seconds of speech as text; audio is not recorded or stored; English only; not in China and not initially in the EU. ([Apple Support 148354](https://support.apple.com/en-us/148354))
- [verified] A tester found near-perfect text for clear speech, soundalike errors for mumbled speech, and nothing at 6 to 8 metres. ([Macworld](https://macworld.com/article/3279031/no-and-5-other-apple-watch-live-rewind-testing-takeaways.html))

**What exists or was tried.**

- [Heard (iPhone app, 2013)](https://apps.apple.com/us/app/heard-the-plan-b-for-memory/id615420427): Kept the last five minutes of sound. *How it fared:* Seen in search results only, not opened. It never became widely used.
- [Apple Watch Live Rewind](https://support.apple.com/en-us/148354): Shows the last 15 seconds of nearby speech as text on a double press, with a chime bystanders hear. No audio is stored. *How it fared:* Beta with watchOS 27.3, Series 12 or Ultra 4 with iPhone 16 or later, English only, not in the EU or China, not for under-18s. A tester called it surprisingly accurate and not yet dependable.

**Why it is unmet.** It is no longer unmet where Apple offers it. Earlier attempts lacked on-device transcription and a way to tell bystanders.

**What changed recently.** Apple shipped it in beta in late 2026, together with Siri Recap, which summarises what was said around the wearer.

**The best argument against.** Apple owns this. What remains is 15 seconds, one language, the newest watch, and no EU or China.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N130. Glasses that remember where you put things, and who someone is (status of N044 and N089)

**The need.** People need to be told where they last put their keys or what the name of the person in front of them is. New information on two needs the re-screening brought back.

**Who has it.** Everyone (N044, N089 in round one's list).

**What people do today.** They search, retrace their steps, or bluff.

**Evidence.**

- [verified] Google demonstrated glasses recalling an object's location; the product on sale since 10 December 2026 is not described as doing so. ([nextpit; 9to5Google hands-on, 12 November 2026](https://9to5google.com/2026/11/12/google-glasses-hands-on/))
- [verified] Meta held over 90% of AI glasses shipments in the first half of 2026. ([Counterpoint Research](https://www.counterpointresearch.com/en/insights/samsung-google-finally-enter-ai-glasses-prioritizing-focused-launch-over-scale))

**What exists or was tried.**

- [Google Android XR glasses "Memories" demonstration](https://www.nextpit.com/news/google-new-glasses-featuring-on-device-display-gemini-memories): Recalled where a hotel keycard was without being told to remember it. *How it fared:* A prototype demonstration. The hands-on review of the glasses sold from 10 December 2026 mentions no such memory.
- [Meta "super sensing"](https://uploadvr.com/next-gen-ray-ban-meta-2026-super-sensing-facial-recognition-live-ai): Would keep the assistant watching for hours and remind the wearer of forgotten keys. *How it fared:* Reported in May 2025 as planned for 2026. I found no confirmation that it shipped.
- [Meta "Name Tag"](https://www.androidauthority.com/meta-smart-glasses-facial-recognition-name-tag-3640904/): Face recognition in glasses to tell the wearer who someone is. *How it fared:* Reported by the New York Times in February 2026 as possible that year, with safety and privacy risks under review. I found no launch.

**Why it is unmet.** Battery life for hours of watching, and for names a good reason not to: recognising faces of people who have not agreed.

**What changed recently.** Both large glasses makers have shown or planned it since 2025; neither is confirmed shipped as of December 2026.

**The best argument against.** It needs glasses most people do not own, and the two companies that make them have already built it in the laboratory.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- Meta's page 'Everything We Announced at Meta Connect 2026' (server error); I used the Meta newsroom page of the same day instead
- University of Pittsburgh page on Wang and Kenny's harsh verbal discipline study (fetch tool failed, PubMed returned nothing); its numbers are not used
- Straus and Field 2003 paper itself; only the press release was read, which gives no percentages
- OpenAI help page on 1-800-ChatGPT (error), so its current status is unconfirmed
- Chrome Web Store page for 'Smart Checkout Guard' (returned the store home page)
- App Store pages and the GSMA Viamo PDF could not be read with curl; both were read through the fetch tool's summary
- Yeung et al. 2023 on Amazon Halo Tone: abstract and introduction read, not the whole paper
- COACH dementia study: PubMed abstract only
- No primary source opened today for video and 3D generation, ChatGPT video mode of December 2024, or the first computer-use previews; those are from recall
- Whether Ring's custom anomaly alerts or Arlo's custom detection shipped
- Whether Meta's 'super sensing' or 'Name Tag' shipped
- Reddit, forums and patents were not searched in this strand

## Needs people have stopped noticing

*Notes:* [research/stopped-noticing.md](research/stopped-noticing.md). *Sources read:* 36. *Languages searched:* English, German (one query), French (one query), Chinese (one query), Japanese (two queries).

I listed the roles one person plays for another (the nomenclator who whispers names, the secretary, the steward, the advance man, the agent who bargains, the truth-teller, the escort, the watchman, the relay caller) and searched for whether software has taken each. The main finding is that almost every role was filled during 2026, several of them between September and December by the largest companies: Apple Watch "Live Rewind" replays the last 15 seconds of speech, Siri Recap and Amazon Bee write the memo, Ambi recognises a voice and recalls the last conversation, Google "Ask Maps" does the advance man's job, and CarEdge and Meta Muse bargain. For nearly every remaining role there is at least one very small app less than a year old, so nothing from this strand can honestly be called "never done"; I offer no never-done candidate. The roles still open are the ones about the person themself, which nobody asked the human-staffed assistants of 2015 for: being told how you come across, being caught in the act, being walked home, and having bills and pay checked unasked. The strongest "tried but failed" case is the honest mirror: Amazon Halo Tone (2020 to 2023) did it and was shut down, Apple deliberately strips tone from its summaries, anonymous-feedback apps (Sarahah, Gas) topped the charts and collapsed, and Nirva, with $33 million, was due to ship a new attempt this month. The second is a voice that stays on the line on the way home: 72.3% of 1,000 US women ride-hailing users surveyed say they fake calls or texts at night, while bSafe has 208 US ratings after fifteen years. I add new evidence on two round-one needs: N047 (the Chinese check-in app Sileme topped the paid chart in January 2026, was pulled and returned) and N089 (name recall is now nearly taken). Weak points: the list of roles is my own and no history or anthropology source was read; two key studies were read as press releases only; several surveys were paid for by interested parties; use is judged from US App Store rating counts; I did not search in Spanish, Portuguese, Arabic, Hindi or Korean. Nothing here came from memory tools, and I did not open build-requirements.md.

### N131. The honest mirror: find out how you actually come across

**The need.** Other people know that you interrupt, talk too long or sound curt when tired, and they almost never say so. People need an observer who tells them, privately and specifically, after an ordinary day of talking.

**Who has it.** Every adult who talks with others. No prevalence survey found. Appetite is shown by anonymous-feedback apps: Sarahah claimed 300 million accounts, Gas over 5 million downloads in weeks.

**What people do today.** Nothing, or ask a friend who softens it. Executives pay a coach. Teenagers used anonymous-feedback apps until those were pulled for bullying.

**Evidence.**

- [verified] Only 2.6% of participants told a survey-taker about a visible smudge on their face; in five experiments (1,984 people) would-be givers underestimated how much others wanted feedback, more so for consequential feedback. Measures stated desire in hypothetical, recalled and one paired task; release read, not the paper. ([APA release on Abi-Esber, Gino et al., JPSP 2022 (EurekAlert)](https://www.eurekalert.org/news-releases/946947))
- [verified] Sarahah ('frankness'), built for honest feedback, hit number 1 on the US App Store in 2017, claimed 300 million accounts, was removed by Apple and Google in February 2018 after a bullying petition and closed messaging in 2021. ([Wikipedia: Sarahah](https://en.wikipedia.org/wiki/Sarahah))
- [verified] Gas (compliments only) was the most downloaded iPhone app in October 2022 and is defunct; its predecessor tbh was bought by Facebook and closed in 2018 for low usage. ([Wikipedia: Gas (app)](https://en.wikipedia.org/wiki/Gas_(app)))
- [verified] Amazon said many Halo Band members named Tone a favourite feature, 'informing how they interact with colleagues in the workplace, their children, and even their significant other'. ([Android Central](https://www.androidcentral.com/halo-view-amazon-privacy-tone))
- [verified] Apple's Siri Recap removes 'content suggestive of conversation tone' and does not attribute speakers. ([Apple Support](https://support.apple.com/en-ie/148354))
- [inference] A software observer avoids the cruelty that killed the crowd versions and helps one person alone.

**What exists or was tried.**

- [Amazon Halo Tone](https://www.aboutamazon.com/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing): Wristband microphone listened to the wearer all day and reported how they 'sound to others' (positivity, energy), launched August 2020. *How it fared:* Microphone dropped from the second band in 2021; whole Halo line shut 31 July 2023 during company cuts. No usage figures found.
- [Sarahah, tbh, Gas](https://en.wikipedia.org/wiki/Sarahah): Anonymous feedback or compliments from peers. *How it fared:* Each topped the charts, then was removed, closed or shut within about a year.
- [Poised, Yoodli](https://geekwire.com/2026/yoodlis-next-act-ai-that-can-teach-workers-almost-any-job-skill/): Speaking feedback on video calls and practice sessions. *How it fared:* Reported from search results only: Yoodli moved to company role-play training; neither hears in-person talk.
- [Nirva](https://techcrunch.com/2026/10/22/nirva-raises-33m-for-a-pendant-that-only-listens-to-you/): Pendant that listens only to the wearer's speech, keeps no audio, and shows insights on emotions and communication style; $249. *How it fared:* Raised $33 million; orders from November 2026, first shipments due end of 2026. No user reviews found yet.

**Why it is unmet.** The technology was not ready (Halo judged pitch and tempo, not words or turn-taking), and there is a real reason for caution: listening near other people and telling a person unwelcome things. Apple chose to leave it out.

**What changed recently.** On-device separation of the wearer's voice from others, and language models that can say something specific about what was said and who held the floor. Inference, supported by Nirva's and Apple's descriptions.

**The best argument against.** A funded start-up is shipping exactly this now, and Amazon gave up on it. People may not want to hear it, and there is no measured demand.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N132. The kick under the table: a private signal the moment you start

**The need.** People resolve not to shout at the children, interrupt or talk over others, and do not notice when they begin. They need a discreet cue at that moment, like a spouse's kick under the table.

**Who has it.** Parents, partners, managers, anyone who has made such a resolution. No survey found; this is the weakest-evidenced need here.

**What people do today.** Resolve to do better next time; rely on a partner to signal.

**Evidence.**

- [verified] Amazon's own example for Tone: a father checking he is not taking stress out on his family, which 'takes a burden off my wife, as she doesn't have to be the one to tell me'. ([About Amazon, 27 Aug 2020](https://www.aboutamazon.com/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing))
- [verified] 'I'm Not Yelling You're Yelling' (US App Store, 1 April 2026) 'gently lets you know when your voice begins to rise'; 3 ratings. 'CalmParent Coach: Stop Yelling' (Dec 2025) has none and is a button, not a detector. ([Apple iTunes lookup, 25 Dec 2026](https://itunes.apple.com/lookup?id=6760736529&country=us))
- [inference] Loudness cueing is used for people with Parkinson's disease and autistic children, so this is a disability aid everyone needs in a weaker form.

**What exists or was tried.**

- [Amazon Halo Tone live mode](https://www.androidcentral.com/halo-view-amazon-privacy-tone): Live reading of tone in the Halo app. *How it fared:* Ended with Halo in July 2023.
- [I'm Not Yelling You're Yelling](https://apps.apple.com/app/id6760736529): Real-time alert when your voice rises. *How it fared:* 3 ratings after eight months.
- [Poised](https://poised.com/): Live cues on video calls only (reported). *How it fared:* Not checked.

**Why it is unmet.** Needed an always-listening microphone on the body and a silent signal; both are now ordinary on watches. Nobody large has tried in person.

**What changed recently.** Watches and pendants that listen only to the wearer on the device (Apple S11 audio features, Nirva), with a wrist tap as the cue. Inference.

**The best argument against.** No number for demand; a buzz when you raise your voice may just annoy, and volume is a crude stand-in for what matters.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N133. A voice that stays on the line on the way home

**The need.** People travelling alone at night want someone on the phone who knows where they are and would act if something went wrong. Today most fake it.

**Who has it.** Mainly women. 72.3% of 1,000 US women ride-hailing users fake calls or texts at night; 67% of US women in another survey name walking alone at night as their main safety fear. Round one N003 has the 22-country figure.

**What people do today.** Phone a friend, pretend to be on a call, share location, text on arrival.

**Evidence.**

- [verified] 72.3% use fake phone calls or deceptive texting when riding alone at night; 43.6% of Gen Z women on every ride. Pollfish, n=1,000, April 2026, paid for by a plaintiff-recruiting group. ([Stacker, 26 May 2026](https://stacker.com/stories/social-issues/survey-finds-3-5-women-have-felt-unsafe-rideshare-most-using-fake-phone-calls))
- [verified] 67% name walking alone at night as primary fear; 70% text or call friends or family about their whereabouts; 38% take precautions daily. Paid for by a safety-device maker; sample size not given. ([Security Today, 19 Aug 2025](https://securitytoday.com/Articles/2025/08/19/Walking-Alone-at-Night-is-the-Greatest-Safety-Fear-of-Women-Nationwide.aspx))
- [verified] bSafe, on the App Store since September 2011, has 208 US ratings and was last updated January 2025. ([Apple iTunes lookup](https://itunes.apple.com/lookup?id=459709106&country=us))

**What exists or was tried.**

- [bSafe](https://apps.apple.com/us/app/id459709106): Personal safety app (fake call and follow-me reported). *How it fared:* 208 US ratings in fifteen years.
- [Companion](https://cloud.googleblog.com/2016/04/never-walk-home-alone-again-with-Companion-app-and-Google-Maps.html): A friend watches your walk on a map (reported). *How it fared:* In the news 2015 to 2016; ending not established.
- [Comforto, Safe-Talk, SafelyHome](https://apps.apple.com/us/app/-/id6754062249): Artificial 'boyfriend call' or scripted fake calls (2023 to 2025). *How it fared:* 0 to 1 ratings each.

**Why it is unmet.** Until about 2025 a synthetic voice could not hold a natural conversation, so a fake call was a recording. There is also a good reason for caution: a voice does not stop an attacker and implies a safety it cannot give.

**What changed recently.** Real-time voice models that converse naturally, know the phone's location and could raise an alarm on a code word or on silence. Inference.

**The best argument against.** Fifteen years of low use for bSafe is the 'exists with little use' warning; a real friend or pretending is free; both surveys were paid for by interested parties.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N134. The steward: pay, bills and receipts checked without checking yourself

**The need.** People assume their payslip, till receipt and tradesman's invoice are right and rarely look. They need the mistakes found for them.

**Who has it.** Every wage earner and bill payer. 40% of 1,006 UK workers had a payroll mistake in a year; 26% of 1,000 Australians check payslips regularly; 28% of British people who hired a trader in 18 months had a problem.

**What people do today.** Trust it. 48.1% of Australians who do not check say they trust the employer.

**Evidence.**

- [verified] 40% of 1,006 UK workers had a payroll mistake in the past 12 months (Remote survey). ([Startups.co.uk, 4 Sep 2024](https://startups.co.uk/news/pay-day-errors/))
- [verified] 26% of Australians check payslips regularly (19% of casuals); of those who found a mistake, 47% wrong pay amount, 31.1% missing overtime or penalty rates; A$353 million recovered by the Fair Work Ombudsman in 2024-25. Reckon sells payroll software. ([HRD Australia, 23 Apr 2026](https://www.hcamag.com/au/specialisation/payroll/most-australians-are-not-checking-their-payslips-report-finds/572809))
- [verified] 28% of people who hired a trader for home work in the last 18 months had an issue (summary page, not the PDF). ([Citizens Advice, 7 Jul 2026](https://www.citizensadvice.org.uk/wales/policy/publications/built-to-fail-how-the-home-repairs-market-is-failing-consumers/))
- [reported] Consumer Reports found over 150 expired or misleading sale tags in 26 Kroger shops (headline only). ([Yahoo](https://www.yahoo.com/news/consumer-reports-visited-26-krogers-104700792.html))

**What exists or was tried.**

- [Check My Pay (US, 2020)](https://apps.apple.com/us/app/check-my-pay/id1516076157): Payslip checking app. *How it fared:* 36 US ratings in six years.
- [WageWatch, ResolvePay, PayForge, Salarix, Check your PayCheck](https://apps.apple.com/app/id6744068979): Payslip checkers, 2019 to 2026. *How it fared:* 0 to 5 ratings each.
- [PayslipIQ (UK and Ireland), fiche-paie.fr (France)](https://payslipiq.co.uk/ie/check): Reads a photo of a payslip, explains each line and flags inconsistencies. *How it fared:* Use unknown.
- [ChatGPT dots](https://openai.com/index/introducing-dots/): OpenAI's own example is checking a shop's price-match policy and asking for the refund (from round one's notes). *How it fared:* Weeks old on paid plans.

**Why it is unmet.** A payslip can only be checked against hours worked and the contract, which is a record the worker must keep. Bills and receipts need only access. People's stated reason for not checking is trust.

**What changed recently.** Agents that already hold a person's email and bank feed can check every bill as it arrives, unasked. Inference.

**The best argument against.** Seven years of payslip checkers with almost no use, and the big agents are the natural owners of bill checking.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** no.

### N135. What was agreed out loud, in writing before you part

**The need.** 'Get it in writing' is the oldest advice for dealing with builders, landlords and borrowers, and people rarely do it because writing it up on the spot is awkward.

**Who has it.** Anyone who hires a trader, rents or lends. No survey of verbal-only agreements found; nearest figure is Citizens Advice's 28% with a trader problem.

**What people do today.** Rely on memory and goodwill; argue later.

**Evidence.**

- [verified] 28% of people who hired a trader in 18 months had an issue (summary page). ([Citizens Advice, 7 Jul 2026](https://www.citizensadvice.org.uk/wales/policy/publications/built-to-fail-how-the-home-repairs-market-is-failing-consumers/))
- [verified] Lexigogo 'proofs & agreements' has been on the App Store since 2018 and has 2 US ratings; Handy Contracts (2025) 13; Trusta (2026) none. ([Apple iTunes lookup](https://itunes.apple.com/lookup?id=1417939508&country=us))

**What exists or was tried.**

- [Lexigogo](https://apps.apple.com/us/app/-/id1417939508): Quick agreements and proofs between two people. *How it fared:* 2 US ratings in eight years.
- [Siri Recap, Amazon Bee](https://support.apple.com/en-ie/148354): Summarise any conversation, which could then be sent to the other party (inference). *How it fared:* New in autumn 2026.

**Why it is unmet.** Probably weak demand at the moment of agreeing: asking to write it down signals distrust.

**What changed recently.** Conversation summaries now exist without anyone typing.

**The best argument against.** I would not stand behind this strongly: eight years, two ratings, thin evidence of need, and the 2026 recap features cover most of it.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N136. Noticed quickly when living alone (new evidence on N047)

**The need.** A person living alone needs someone to find out fast if they fall ill or die. New evidence shows the demand is large and includes the young.

**Who has it.** One-person households; the report gives 125 million people living alone in China. Round one: 37.5% of EU and 28% of US households.

**What people do today.** Daily check-in apps; hope a neighbour or employer notices.

**Evidence.**

- [verified] Sileme ('Are you dead?'), a daily check-in that emails a contact after two days of silence, topped Apple's paid chart in China for several days in mid-January 2026 with users up 800-fold, was removed on 15 January, and returned in May renamed 'Zaime Zaime' with a wristband, a physical button, about 10 million yuan of funding and a Hangzhou district pilot. ([UDN / CNA, 26 May 2026](https://udn.com/news/story/7333/9526912))
- [verified] At least eight copies appeared on the US App Store between January and April 2026; the most used ('I'm Alive') has 17 ratings. ([Apple iTunes lookup](https://itunes.apple.com/lookup?id=6758555169&country=us))
- [inference] Every version found needs a daily check-in. A phone already knows whether it was used today, so a version with no check-in is the obvious next step; one brief search found none.

**What exists or was tried.**

- [Sileme / Zaime Zaime](https://udn.com/news/story/7333/9526912): Daily check-in with alert to a contact. *How it fared:* Chart-topping, pulled, relaunched with hardware and a city pilot.
- [I'm Alive, Still OK, Corlo, Alive and others](https://apps.apple.com/app/id6758555169): Copies for other markets, 2026. *How it fared:* 0 to 17 US ratings.

**Why it is unmet.** It is being met by check-in; the part without any check-in was not found but was searched only briefly.

**What changed recently.** Sileme's January 2026 success showed that people will pay for it.

**The best argument against.** Already a crowded copy-cat field, and phone makers' check-in and fall-detection features sit next to it.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** no.

### N137. Who is this, and what did we last talk about (new evidence on N089)

**The need.** People forget the names and circumstances of people they have met. The powerful had an aide to whisper them.

**Who has it.** Everyone; round one N089 has names and words at about 4% of recorded memory failures.

**What people do today.** Bluff, avoid using the name, or ask again.

**Evidence.**

- [verified] Ambi's 'People' update of 1 December 2026 builds a profile of each person from authorised conversations and, if it recognises the voice, brings up relevant details during the conversation. ([The Next Web](https://thenextweb.com/news/ambi-ai-conversation-memory-speaker-recognition))
- [verified] Meta's NameTag face recognition is in the Meta AI app for glasses but not switched on; Meta says nothing has shipped. Over seven million Meta glasses were sold in 2025. ([The News, 6 Jun 2026; MacRumors, 13 Feb 2026](https://www.macrumors.com/2026/02/13/meta-facial-recognition-smart-glasses/))
- [verified] JVCKenwood demonstrated a camera earphone that whispers the name and company of someone you met before when you say a trigger phrase (CEATEC, October 2025; a demonstration). ([Gizmodo Japan](https://www.gizmodo.jp/2025/10/jvckenwood_earphone_ceatec.html))
- [verified] Apple's Siri Recap and Live Rewind do not identify or attribute speakers, by design. ([Apple Support](https://support.apple.com/en-ie/148354))

**What exists or was tried.**

- [Ambi People](https://thenextweb.com/news/ambi-ai-conversation-memory-speaker-recognition): Voice recognition of known people with recall of past conversations. *How it fared:* Weeks old; use unknown.
- [Meta NameTag](https://www.thenews.com.pk/latest/1404948-meta-quietly-adds-facial-recognition-nametag-to-smart-glasses-raising-privacy-concerns): Face recognition on smart glasses. *How it fared:* Built, not released; strong opposition from privacy groups.

**Why it is unmet.** A good reason not to: identifying other people by face or voice is a privacy and legal problem. That is fading as a barrier.

**What changed recently.** Shipped by a start-up in December 2026 and ready to switch on at Meta.

**The best argument against.** The names half of N089 should not go forward as never done.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N138. Someone else to do the bargaining

**The need.** Most people dislike haggling so much that they pay more to avoid it. The rich have agents who bargain for them.

**Who has it.** In five US experiments, 95% of people chose not to negotiate up to 51% of the time.

**What people do today.** Pay the asking price; choose no-haggle sellers; lately, ask a chatbot in the showroom.

**Evidence.**

- [verified] 'Across five studies, we found that 95% of individuals choose not to negotiate up to 51% of the time'; savings of 21% to 36% of the price were needed before negotiating seemed worthwhile. Experiments on stated choices; release read, not the paper. ([Indiana University release on Hunsaker, Zhang and Lee (EurekAlert)](https://www.eurekalert.org/news-releases/1110732))
- [verified] CarEdge's negotiating agent, launched July 2025, reports over 137,000 sessions and about $40 million saved (company figures, unaudited); 32% of its approaches got no dealer reply. ([Canadian Auto Dealer, 9 Sep 2026](https://canadianautodealer.ca/?p=77874))
- [verified] Dealers report buyers photographing deal sheets and asking a chatbot while sitting in the showroom. ([AutoSuccess, 19 Jun 2026](https://www.autosuccessonline.com/ai-is-reshaping-automotive-negotiations/))

**What exists or was tried.**

- [CarEdge AI negotiator](https://caredge.com/ai-buying-agent): Contacts several dealers and negotiates the out-the-door price. *How it fared:* 137,000 sessions claimed in about 14 months.
- [Meta Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/): Offers to 'negotiate on their behalf' and lower bills (round one's notes). *How it fared:* About 6.9 million daily users reported in December 2026.

**Why it is unmet.** It is no longer unmet for cars and bills.

**What changed recently.** Agents that email and phone businesses, 2025 to 2026.

**The best argument against.** Taken; listed so that nobody proposes it as never done.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N139. Catching what was just said without asking again

**The need.** People miss a name, a number or a sentence many times a day and either ask again or pretend. An aide who was listening could simply repeat it.

**Who has it.** Everyone: in 12 languages someone asks for a repair about once every 1.4 minutes of informal talk. How often people wanted to ask and did not is not measured.

**What people do today.** Say 'huh?', or nod and hope.

**Evidence.**

- [verified] In 48.5 hours of informal conversation among family and friends in 12 languages from 8 families, a repair was initiated about once every 1.4 minutes. Read through the page-fetch tool's stored copy. ([Dingemanse et al., PLOS ONE 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759))
- [verified] Apple Watch Live Rewind shows the last 15 seconds of speech as text on a double press; announced 9 September 2026, beta, English only, not in the EU or China, adults only. ([Apple Support; Android Authority](https://support.apple.com/en-ie/148354))

**What exists or was tried.**

- [Kapture wristband and Heard app (2013)](https://techcrunch.com/2013/09/06/kapture-aims-to-build-a-wearable-mic-that-can-always-capture-up-to-the-last-60-seconds-of-conversation/amp/): Kept the last minute or minutes of audio (search results only). *How it fared:* Not established.
- [Apple Live Rewind](https://www.androidauthority.com/apple-watch-live-rewind-feature-3709558/): Text of the last 15 seconds, on the watch, nothing stored. *How it fared:* Three months old, beta.

**Why it is unmet.** It needed on-device speech recognition and a privacy design; Apple shipped both.

**What changed recently.** Shipped September 2026.

**The best argument against.** Taken by the largest phone maker; listed so that nobody proposes it as never done.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- No history-of-service or anthropology source was read; the list of human roles is my own background knowledge
- No survey of how many people want feedback on how they come across, or a private cue in the moment
- Usage figures for Amazon Halo Tone, Nirva, Ambi and Apple Live Rewind
- How the Companion walk-home app ended
- Whether a check-in app that needs no check-in (phone activity only) exists: searched once, found none, not a never-done claim
- Full text of Abi-Esber et al. 2022 and of Hunsaker, Zhang and Lee: releases only
- Citizens Advice 'Built to fail' PDF: summary page only
- Pages that returned nothing or a robot check: APA press release, Motor1 (twice), Android Authority on Meta face-recognition code, The Ladders, the NCMR journal page, New Statesman on Companion
- Reddit, Product Hunt and Google Play were not tried; app use is judged from US App Store rating counts only
- Not searched in Spanish, Portuguese, Arabic, Hindi or Korean
- Indoor wayfinding, hearing in noise, regretted messages and machine-noise diagnosis were searched once each and not read in depth

## Time and effort that leaks away unmeasured

*Notes:* [research/lost-time.md](research/lost-time.md). *Sources read:* 50. *Languages searched:* English, Japanese, German (one search), Spanish (one search), Chinese (one search).

Only waiting for services has been measured properly (US time diaries: the poor wait at least six hours a year more than the rich; Latin America: 5.4 hours per government transaction). Every figure for searching, losing, redoing and deciding comes from a company selling a remedy; the best are 14 minutes a session choosing what to watch, and Tokyo's 4.85 million objects handed to police in 2025. Live search moved several things out of "unmet" this year: phones now wait on hold for you, and "show the computer once and it repeats the task" shipped in July 2026 after 35 years of failed tries. Google shipped "remember where I put it" twice in 2026, and both versions need the person to say where they put it, which is round one's lesson again. Nothing on sale finds an untagged thing without being told, or warns you before you walk away from one; both need a camera that is already on, so a phone alone cannot do it. A device that hands you the missing word mid-sentence worked in a 20-person MIT study in 2024 and was never sold. Watching for an appointment slot is the clearest proof that people pay to stop waiting, and Britain banned it in May 2026 because one person's watcher takes another's slot. I return nine needs: three are never done or close to it, four were tried and failed or stayed tiny, one is unknown, and one now probably exists. I left out deciding what to eat or wear (no sound measurement, many products), parking and indoor wayfinding (weak or narrow evidence).

### N140. Be told where a thing is without ever having said where it was put (new facts about N044)

**The need.** People need to find an untagged thing they put down (glasses, keys, a remote, a document) without having attached anything to it or told anything where it went.

**Who has it.** Everyone. The only counts are tag sellers' surveys: a 2017 TrackR survey of 2,350 Japanese adults claimed about 145 hours a year, with the phone looked for once or twice a week. Round one's notes report a Polish diary study in which losing things was about 4% of recorded memory failures, so it is common but not the largest failure.

**What people do today.** Ring the phone, retrace steps, ask the household, or buy a tag for the two or three things worth tagging.

**Evidence.**

- [verified] Find Hub's Remembered tab needs the person to say where the item was put; the writer says not to expect the phone to work it out. ([Pillitteri news site (Google's own post not opened)](https://pasqualepillitteri.it/en/news/14586/android-find-hub-gemini-remembers-items))
- [verified] Gemini for Home Saved info: 'Remember the emergency flashlight is in the basement closet'; camera searches are for pets and cars. ([Online Tech Tips, December 2026](https://www.online-tech-tips.com/gemini-for-home-personal-memory-pet-finding/))
- [verified] TrackR survey of 2,350 Japanese adults: about 145 hours a year; 75.7% call the time wasted. ([BCN+R, 2018 (seller's survey)](https://www.bcnretail.com/market/detail/20180212_51548.html))
- [reported] Meta's planned always-on mode would run for hours against about 30 minutes in 2025. ([The Information via UploadVR](https://www.uploadvr.com/next-gen-ray-ban-meta-2026-super-sensing-facial-recognition-live-ai/))
- [verified] Meta's Muse agent for glasses (September 2026) does not mention remembering where objects were left. ([Meta blog, read through the fetch tool](https://www.meta.com/blog/muse-personal-agent-ai-glasses/))
- [inference] The same-day benefit holds only for someone who already wears or owns a camera that is on.

**What exists or was tried.**

- [Google Find Hub 'Remembered' (September 2026)](https://pasqualepillitteri.it/en/news/14586/android-find-hub-gemini-remembers-items): The user says aloud where they put something and Gemini files it in a tab; no tracker needed. *How it fared:* Shipped on Android 16 and later. It is a spoken note the person must make, so it is a record to keep. Use not known.
- [Gemini for Home 'Saved info' (December 2026)](https://www.online-tech-tips.com/gemini-for-home-personal-memory-pet-finding/): Remembers household facts the user tells it; camera history search covers pets and cars. *How it fared:* US paying subscribers only, rolling out. Does not find objects by itself.
- [Microsoft Seeing AI 'Find My Things'](https://www.microsoft.com/research/story/find-my-things/): A blind user teaches the phone a personal item, then holds the phone up and is guided to it. *How it fared:* Available in Seeing AI. Needs teaching beforehand and the item must be in camera view.
- [Looki L1 chest camera (January 2026, $199)](https://basic-tutorials.com/reviews/gadget-reviews/looki-l1-review/): Records a 5 to 30 second clip every one to three minutes for 9 to 13 hours and offers a searchable timeline. *How it fared:* On sale. Three reviews I read did not test finding an object; one is titled 'captures more than it understands'. Bystander privacy is the main complaint.
- [Meta Aria Gen 2 research glasses workshop (February 2026)](https://about.fb.com/news/2026/02/helping-people-with-memory-loss-with-ai-glasses/): Veterans with memory loss said research glasses could help recall where they left keys or phone. *How it fared:* Research only. Meta's September 2026 agent for glasses does not list it.
- [Encode-Store-Retrieve prototype (Cambridge, 2023)](https://arxiv.org/html/2308.05822v2): Answered questions about past events from head-worn video. *How it fared:* Beat people's own recall in a small study. Never a product.

**Why it is unmet.** It needs a camera that is already looking when the thing is put down. A phone in a pocket sees nothing; glasses managed about 30 minutes of continuous looking in 2025; bystanders object to being filmed.

**What changed recently.** Models that can describe video cheaply; glasses selling in millions; Google and Meta both planning always-on modes. But the two features Google shipped in 2026 both need telling.

**The best argument against.** Without a worn or fixed camera that is on all day there is nothing to remember, so a phone-only product falls back to a record the person keeps. The most-lost things (phone, remote) can already be rung.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N141. Be told before walking away that something is being left behind

**The need.** People need a warning at the moment they leave a seat, a room or a vehicle without something they arrived with, for things that carry no tag.

**Who has it.** Everyone who carries things. In Tokyo alone, 4.85 million objects were handed to police in 2025 and owners reported 225,236 phones lost, 610 a day.

**What people do today.** Pat pockets, ask 'have you got everything?', and rely on separation alerts for tagged or electronic things only.

**Evidence.**

- [verified] Tokyo 2025: 4.54 million reports, 4.85 million objects, 225,236 phones reported lost, 119,516 phones returned. ([nippon.com citing the Metropolitan Police](https://www.nippon.com/ja/japan-data/h02746/))
- [inference] I found no product on sale that warns about untagged things being left behind. (One search in English; not exhaustive)

**What exists or was tried.**

- Tag separation alerts (AirTag and similar): Alert when the phone moves away from a tagged item. *How it fared:* Widely used, but only for things with a tag or a radio.
- [Meta 'super sensing' mode (reported plan)](https://www.uploadvr.com/next-gen-ray-ban-meta-2026-super-sensing-facial-recognition-live-ai/): Described as able to remind you to pick up your keys if you forgot. *How it fared:* Reported as planned in May 2025. I found no sign it shipped.
- Patents, e.g. 'Notifying users of missing items at time of leaving a location': Titles seen in search results. *How it fared:* I could not read the files (scanned images). No product found.

**Why it is unmet.** The same sensing problem as LT-1, plus a harder judgement: knowing what the person arrived with.

**What changed recently.** Always-on glasses are planned by Meta and Google; nothing else.

**The best argument against.** False alarms would make people switch it off, and it needs the same always-on camera that bystanders object to.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N142. After losing something away from home, ask once, not at every place one has been

**The need.** People who lose something outside the home need one enquiry to reach every shop, station, taxi and venue they passed through, instead of phoning each.

**Who has it.** In Tokoyo-scale terms: about half of phones reported lost in Tokyo in 2025 went back to owners. No count exists elsewhere that I found.

**What people do today.** Phone or fill a form at each place in turn, or give up.

**Evidence.**

- [verified] find passed one million returns in two and a half years. ([Ryutsuu News, December 2025](https://www.ryutsuu.biz/it/r120572.html))
- [inference] Outside Japan nobody offers the person one enquiry across venues. (One English search; other languages not searched)

**What exists or was tried.**

- [find (Japan), lost-property cloud for venues](https://www.ryutsuu.biz/it/r120572.html): Runs lost-property enquiries by chat for railways, shops, taxis and airports. *How it fared:* Started May 2023; one million returns by November 2025, up from 300,000 a year earlier. Bought by the venue, not the person.
- [DoNotPay 'Find lost items' (2021 page)](https://donotpay.com/learn/lost-items): Claimed to chase lost items for the user. *How it fared:* No sign of use; the company was later penalised by the US regulator for overclaiming (from my own knowledge, not checked today).

**Why it is unmet.** Each venue keeps its own desk. A person-side helper had to phone and fill forms, which software could not do until recently.

**What changed recently.** Assistants that place phone calls and fill forms for a person (Pine AI, 2026), and phones that already hold where the person has been that day.

**The best argument against.** It happens to one person a few times a year, and in Japan the venues are solving it from their side.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N143. Be handed the word, the name or the fact while still speaking (new facts about N089)

**The need.** People need the missing word, name or fact supplied quietly in the middle of a sentence, without stopping to look it up.

**Who has it.** Nearly everyone, about once a week, more often with age; proper names set it off most.

**What people do today.** Say 'what's-his-name', talk around the word, or look it up afterwards.

**Evidence.**

- [verified] Tip-of-the-tongue states are nearly universal, occur about once a week, increase with age, are often set off by proper names and resolve about half the time. ([Brown 1991, abstract only](https://pubmed.ncbi.nlm.nih.gov/2034750/))
- [verified] Memoro: 20 participants, 15 preferred it, two modes including one with no spoken query. ([arXiv full text, read in part](https://arxiv.org/html/2403.02135v1))
- [reported] NameTag code is in Meta's companion app but the feature is not launched. ([The News citing Wired, June 2026](https://www.thenews.com.pk/latest/1404948-meta-quietly-adds-facial-recognition-nametag-to-smart-glasses-raising-privacy-concerns))
- [inference] Nothing does this in ordinary earbuds. (Not searched exhaustively)

**What exists or was tried.**

- [Memoro (MIT Media Lab, CHI 2024)](https://arxiv.org/html/2403.02135v1): A bone-conduction headset listens, and at the press of a ring button whispers the missing item without a question being asked. *How it fared:* In a study of 20 people in live conversation, 15 preferred it to no system; it cut interaction time and kept conversation quality. It knows only what it has heard. Never sold.
- [Even Realities G2 'Conversate'](https://www.tomsguide.com/computing/smart-glasses/i-zoned-out-and-stopped-listening-to-my-fiancee-and-the-even-realities-g2-made-sure-she-never-knew): Shows live summaries and cues on the lens during a conversation. *How it fared:* On sale on one small brand of glasses. Use not known.
- [Meta 'NameTag' face recognition](https://www.kaspersky.com/blog/meta-smart-glasses-nametag-privacy-concerns/56104/): Would put a name to a face seen by the glasses. *How it fared:* Leaked February 2026; code found in the companion app June 2026; not launched and under attack on privacy.

**Why it is unmet.** A general word needs no memory of the person and could be supplied today. A name needs a record of whom one has met or face recognition, and that is where the objection lies.

**What changed recently.** Speech recognition and language models fast enough to answer inside a pause; open-ear earbuds are common.

**The best argument against.** Each lapse costs seconds and resolves by itself half the time. A whisper in the ear may disturb speech more than the gap does. Names, the most wanted part, need face recognition.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N144. Not have to tell the whole story again on the next call

**The need.** People with a problem that takes several calls need the earlier calls (what was said, the reference number, what was promised) carried into the next one, so they do not start again.

**Who has it.** Anyone with a dispute or fault that outlasts one call. A vendor survey of 2,465 UK consumers put poor service at 9.7 hours a year each, and 49% were frustrated by transfers.

**What people do today.** Scribble a reference number, or nothing, and explain again.

**Evidence.**

- [verified] 9.7 hours a year per British consumer on long waits, repeating information and slow systems. ([News report of a ServiceNow survey (vendor)](https://www.comparethecloud.net/news/uk-consumers-lose-445-million-hours-a-year-on-hold-servicenow-research-finds))
- [reported] Time on the phone with customer service in the US is up 60% in two decades. ([Groundwork Collaborative press release, February 2026](https://groundworkcollaborative.org/news/hidden-fees-and-wasted-time-new-report-shows-the-annoyance-economy-costs-americans-165-billion-a-year/))
- [inference] No product builds a running account of a dispute from the person's own calls. (Light search only)

**What exists or was tried.**

- [Pixel Call Notes](https://support.google.com/phoneapp/answer/15257579?hl=en): Transcribes and summarises a call on the device. *How it fared:* Pixel 9 and later in six countries; summaries in English and Japanese. One call at a time; it does not join calls into a case.
- [Pine AI (2026)](https://myclaw.ai/blog/pine-ai-review): Makes the call for you to lower a bill, cancel or chase a refund. *How it fared:* On sale; takes 25% of savings on some plans; the company called may insist the customer joins. Use not known.

**Why it is unmet.** Companies were expected to fix it on their side. The customer's side was impossible until phones could transcribe calls on the device.

**What changed recently.** On-device call transcription (2024 to 2025) and calling assistants (2026).

**The best argument against.** Recording calls is restricted in many places, and calling assistants may make the whole call unnecessary. I did not search this one hard.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** no.

### N145. Decide what to watch tonight without the quarter of an hour

**The need.** People who sit down without a programme in mind need to be watching something they like within a minute or two, across all the services they pay for.

**Who has it.** Streaming households. Viewers in six countries report 14 minutes a session looking; 12 in the US, up from 10.5 in 2023; 19% give up.

**What people do today.** Scroll each service in turn, ask a partner, re-watch something familiar, or give up.

**Evidence.**

- [verified] 14 minutes global, 12 US, 26 France; 19% abandon. ([Gracenote, November 2025 (seller of programme data; self-report)](https://gracenote.com/newsroom/new-gracenote-report-highlights-impact-of-ineffective-content-discovery-on-consumer-happiness-with-streaming/))
- [verified] 49% of Gen Alpha chose chatbots as best source for recommendations. ([Nielsen/Gracenote 2026](https://www.nielsen.com/news-center/2026/gen-alpha-leads-shift-to-ai-powered-entertainment-search-discovery-and-recommendations/))
- [inference] Services have no interest in a cross-service answer.

**What exists or was tried.**

- [Netflix 'Play Something' (2021 to early 2023)](https://www.tomsguide.com/news/netflix-just-killed-a-feature-that-seemed-like-a-great-idea): One button that started a title chosen for the viewer. *How it fared:* Removed. Netflix said too few people used it and that members arrive meaning to watch a particular title or genre.

**Why it is unmet.** Each service gains by keeping the viewer inside its own catalogue, so nobody who owns the screen wants to answer the question across services.

**What changed recently.** 49% of 13- and 14-year-olds now name a chatbot as the best source of recommendations, above the services' own screens.

**The best argument against.** Every large company is working on it and the time is still rising, which suggests the difficulty lies in the person, not the tool. Two people choosing together is not a one-person problem.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N146. Have something keep checking for an opening, so the person does not have to

**The need.** People waiting for a scarce slot (a driving test, a specialist, a visa appointment) need something to watch for a cancellation so they do not refresh a page for weeks.

**Who has it.** Just under a third of British learner drivers used a third party to book, with a 22-week average wait in September 2025. In Nanjing, scalpers resold specialist slots for over 1,000 yuan.

**What people do today.** Refresh the booking page, or pay a tout or an app.

**Evidence.**

- [verified] Just under a third of learners book through third parties; up to £500; 22-week average wait. ([National Audit Office, December 2025](https://www.nao.org.uk/press-releases/watchdog-urges-dvsa-to-address-driving-test-delay-backlog-and-cut-waiting-times/))
- [verified] Third-party booking banned from 12 May 2026. ([GOV.UK](https://www.gov.uk/government/news/end-of-the-road-for-unofficial-driving-test-booking-services))
- [reported] The same market exists for visa appointments. (Search result titles only)

**What exists or was tried.**

- [UK driving-test cancellation finders](https://www.gov.uk/government/news/end-of-the-road-for-unofficial-driving-test-booking-services): Apps and bots that watched for and grabbed cancelled test slots. *How it fared:* Very widely used; some learners paid up to £500 for a £62 test. Made illegal on 12 May 2026.
- [Hospital slot-grabbing software, China](https://www.news.cn/legal/20250623/7535bef43e3c4868a970e109995e1fa1/c.html): Booked a specialist slot in 0.02 seconds for a fee. *How it fared:* 22 arrests in Nanjing in May 2025.

**Why it is unmet.** It is met, illegally. Where slots are scarce one person's watcher takes another person's slot, so providers and governments ban it.

**What changed recently.** The UK ban in 2026; general assistants that can watch a page on a schedule.

**The best argument against.** This is a need software can meet and probably should not. I include it because it is the clearest proof that people pay to stop waiting.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** no.

### N147. Have the yearly re-shop of insurance, phone and broadband done for you

**The need.** People need their recurring contracts compared and moved or renegotiated each year without filling the same quote forms and waiting on the phone.

**Who has it.** UK figures only: about £4 billion a year in 'loyalty penalty' over five markets, with over 12 million payers in home insurance; four years later 1 in 7 still overpaid for mortgage, broadband or mobile.

**What people do today.** Most do nothing and pay more; some use comparison sites and haggle by phone once a year.

**Evidence.**

- [verified] Loyalty penalty around £4 billion a year; over 12 million in home insurance. ([Competition and Markets Authority, 2018](https://www.gov.uk/government/publications/tackling-the-loyalty-penalty/tackling-the-loyalty-penalty))
- [verified] 1 in 7 still overpaying four years on. ([Citizens Advice](https://www.citizensadvice.org.uk/policy/publications/overcharging-consumers-in-a-cost-of-living-crisis-the-loyalty-penalty-4-years-on))
- [verified] An auto-switcher told a customer in 2021 there was nothing cheaper to move to. ([loveMONEY](https://www.lovemoney.com/news/117572/energy-bills-auto-switching-sites-energy-firm-bust))

**What exists or was tried.**

- [UK energy auto-switchers (Look After My Bills, weflip, Flipper, Switchcraft)](https://www.lovemoney.com/news/117572/energy-bills-auto-switching-sites-energy-firm-bust): Switched a household's energy supplier each year without being asked. *How it fared:* Stopped working in the 2021 energy crisis, when nothing cheaper existed. Look After My Bills is reported to have ceased (search result title; page did not load).
- [Pine AI (2026)](https://myclaw.ai/blog/pine-ai-review): Phones the provider to negotiate a bill. *How it fared:* On sale in the US; 25% of savings on some plans. Use not known.

**Why it is unmet.** Energy was the only market where switching could be automated, and that market broke. Insurance and telecoms need forms and phone calls.

**What changed recently.** Assistants that fill quote forms and telephone.

**The best argument against.** The gain comes at renewal, not the same day, and it is nearer to money than to time. Regulators have partly fixed it (the UK banned insurance price-walking in 2022, from my own knowledge, not checked today).

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** no.

### N148. Hand over a screen chore after doing it once

**The need.** People who do the same sequence of clicks or taps again and again need to show it once, or have it noticed, and then have it done for them.

**Who has it.** Office workers: over 40% say a quarter of the week goes on manual repetitive tasks; 67% feel they do the same tasks over and over (both sellers' surveys). Phone users are not counted anywhere.

**What people do today.** Do it by hand. Macros and shortcut builders exist and few people use them.

**Evidence.**

- [verified] Record a Skill: user records and narrates; Claude repeats; user-initiated. ([Android Authority, 21 July 2026, read through the fetch tool](https://androidauthority.com/claude-cowork-record-skills-feature-3689919))
- [verified] Showing a task beat describing it in a 12-person study. ([Alloy, arXiv 2025](https://arxiv.org/html/2510.10049v1))
- [verified] Over 40% of workers spend a quarter of the week on repetitive tasks. ([Smartsheet (seller's survey)](https://www.smartsheet.com/content-center/product-news/automation/workers-waste-quarter-work-week-manual-repetitive-tasks))

**What exists or was tried.**

- [Claude 'Record a Skill' (July 2026)](https://androidauthority.com/claude-cowork-record-skills-feature-3689919): Records the screen while the user does and narrates a task, and saves it as something Claude can repeat. *How it fared:* Rolling out to paying subscribers on the desktop app. The user must start the recording.
- [Chrome Skills (April 2026; automatic from December 2026)](https://techcrunch.com/2026/12/10/gemini-in-chrome-can-now-automatically-apply-saved-ai-skills/): Saves a prompt as a one-click tool that Gemini now applies when relevant. *How it fared:* Shipped in Chrome. Use not known.
- Eager (Apple research, 1991): Noticed the user repeating an action and offered to finish the job. *How it fared:* Research system, never a product (from search results and my own knowledge; paper not opened).

**Why it is unmet.** For 35 years software could replay clicks but could not cope when the screen changed. That changed in 2025 and 2026.

**What changed recently.** Models that operate a screen. This need moved from failed to shipped during 2026.

**The best argument against.** It now exists from two of the largest companies. What is left (noticing the repetition unasked, and phones) is a feature they can add.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- Full text of Holt and Vinopal 2023 on waiting (journal returned an error, preprint server refused); abstract only
- Any independent measurement of time spent looking for things at home, deciding what to eat, or deciding what to wear; all figures are sellers' surveys
- Meta's Connect 2026 announcement page would not load, so what Meta's glasses shipped in September 2026 is not certain
- Patent files on left-behind alerts (scanned images, unreadable)
- Carta Healthcare release on patients repeating information (access denied)
- Two pages on the fate of UK auto-switching services (did not load)
- The Eager 1991 paper and the original tip-of-the-tongue diary studies were not opened; figures are from a review abstract
- Reddit and Product Hunt were not tried
- No searches in French, Portuguese, Korean, Hindi or Arabic
- How much Microsoft Recall is used, and the list of dead parking apps, were not checked

## The body as a skill, and making things

*Notes:* [research/body-senses-making.md](research/body-senses-making.md). *Sources read:* 52. *Languages searched:* English, Chinese, Japanese.

This strand looked at skills of the body and of making things, where people never see or hear themselves from outside and have no teacher beside them. The main finding is a warning: in 2025 and 2026 the app stores filled with small "AI coach" apps for almost every skill I tried (car noises, instrument practice, handwriting from a photo, knitting, pruning, clothing fit, hands-free recipes), so "nobody has built it" is rarely true; what is still rare is help that watches or listens continuously, speaks first, and needs no "start a session" step. Two things changed in late 2026: Apple Watch Series 12 now listens to everyday speech on the device (Live Rewind and Siri Recap, which already meets the "I missed what they said" need), and Google's Gemini 4 Live got a "proactive video" mode that speaks up when the camera scene changes, so far only as a developer preview (3 Dec 2026). I hand back eight needs. Three have no shipped product that I could find: a how-to that keeps pace with your hands and interrupts when you go wrong (closest is Vid2Coach, a research prototype for blind cooks), a watcher for family carers doing nursing tasks, and seeing a generated video of yourself doing the skill correctly (research only, with mixed results). Four were tried and failed or stayed tiny: tone of voice heard from outside (Amazon Halo Tone 2020 to 2023, now being retried by Nirva with 33 million dollars), eating pace (HAPIfork 2013, earbud prototype 2026), toothbrushing coverage without a special brush (Oral-B Genius camera 2017), and movement seen from outside (Peloton Guide, Lululemon Mirror, Coach's Eye, Hudl Technique). One is uncertain: checking a breastfeeding latch by camera, where I found nothing and there are good reasons for caution. On the two needs round one passed to this strand: N082 (hands-on care tasks) comes back as a real gap; N063 (learning to swim, 55% of adults worldwide cannot) does not, because a phone cannot be in the water with a frightened beginner. Weak spots: I searched in English, Chinese and Japanese only, several studies were read as abstracts, and I tested no app's accuracy.

### N149. A how-to that keeps pace with my hands and speaks up when I go wrong

**The need.** When people follow a video or written instructions for a hands-on task (cooking, a repair, assembling, a craft), they keep stopping to pause, rewind and compare, and nobody tells them at the moment they do a step wrongly. They need the instructions to wait for them and to notice the mistake before it is baked in, glued or closed up.

**Who has it.** Nearly everyone who cooks, repairs or assembles from instructions. In a 2018 Pew survey, 87% of US YouTube users said the site is important for figuring out how to do things they have not done before, and 51% said very important, across all age groups (41% of users aged 65 and over said very important).

**What people do today.** They prop the phone up, pause and rewind with a knuckle or elbow, re-watch, and find mistakes at the end. Some ask a general assistant (Gemini Live, ChatGPT) to look through the camera, but must think to ask. Small apps turn a recipe video into spoken steps.

**Evidence.**

- [verified] 87% of US YouTube users say the site is important for figuring out how to do things they have not done before; 51% say very important. ([Pew Research Center, 7 Nov 2018](https://www.pewresearch.org/internet/2018/11/07/many-turn-to-youtube-for-childrens-content-news-how-to-lessons/))
- [verified] When how-to videos involve physical activity, people 'inconveniently alternate between controlling the video and performing the tasks'; users of voice control are frustrated because they do not know which commands exist. Lab study, 12 participants. ([Chang, Huh, Kim: RubySlippers, CHI 2021 (abstract, introduction and formative study read)](https://kixlab.github.io/website-files/2021/chi2021-RubySlippers-paper.pdf))
- [verified] A research system (Vid2Coach) turns a how-to video into a smart-glasses assistant that extracts steps and completion criteria, watches progress and gives proactive feedback; 8 blind or low-vision participants made 58.5% fewer cooking errors than with their usual methods. ([Huh et al., arXiv 2506.00717 (abstract, introduction and study summary read)](https://arxiv.org/abs/2506.00717))
- [verified] Meta's live demo of glasses guiding a cook through a sauce failed on stage at Connect 2025: the assistant kept skipping to a later step. ([Yahoo Tech / PCMag, Sept 2025](https://tech.yahoo.com/ai/articles/dont-ai-cook-sauce-meta-200419892.html))
- [verified] Gemini 4 Live has a 'proactive video' option that watches a live camera feed and can 'speak up when the scene changes', as a developer preview only; Google has not said whether it will reach the Gemini app or its glasses. ([Digital Trends, 3 Dec 2026](https://www.digitaltrends.com/phones/gemini-4-live-is-learning-to-describe-the-world-to-blind-users-before-they-ask/))
- [inference] No consumer product ties a specific how-to to the person's real progress and interrupts on a mistake; the many small apps only read out the next step on a voice command or a finger snap. (My searches of App Store listings and news, Dec 2026)

**What exists or was tried.**

- [Vid2Coach (UT Austin research prototype, 2025)](https://arxiv.org/abs/2506.00717): Turned how-to videos into a glasses-based assistant with proactive progress feedback for blind and low-vision cooks. *How it fared:* Research only; 8 participants; not a product.
- [Meta AI 'Live AI' on Ray-Ban glasses](https://tech.yahoo.com/ai/articles/dont-ai-cook-sauce-meta-200419892.html): Voice guidance through a recipe using the glasses' camera. *How it fared:* Public demo failed in Sept 2025; guidance was voice-only and lost track of the step.
- [Robam AI cooking glasses (China, March 2026)](https://www.news.cn/tech/20260313/3344c83279484eab9c32fc218fce109e/c.html): Glasses that work with Robam's own connected stoves and promise heat adjustment and reminders to turn food. *How it fared:* Launched; tied to one maker's appliances; no usage figures found.
- [iFixit FixBot (Dec 2025)](https://www.engadget.com/general/ifixits-new-app-uses-ai-to-help-you-repair-your-stuff-130000091.html): Talks the user through a repair by voice, drawing on 125,000 guides. *How it fared:* Live; does not watch the hands or detect mistakes.
- [SaySo, StepChef, YellChef, CookFlow and similar (2025-2026)](https://apps.apple.com/app/id6758558171): Turn a video or recipe into a checklist advanced by voice or a finger snap. *How it fared:* Tiny; SaySo shows 1 rating.
- [Gemini Live visual guidance (Aug 2025) and proactive video (Dec 2026)](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/): General assistant that sees through the camera, draws arrows on screen, and now can speak first in a developer preview. *How it fared:* Widely used as a general assistant (daily users doubled in six months, per Google); not built around following a given how-to.

**Why it is unmet.** The technology was not ready: until December 2026 camera assistants answered only when asked and lost track of steps. Tracking progress against a particular video's steps in real time was a research problem.

**What changed recently.** Proactive video in Gemini 4 Live (developer preview, Dec 2026); Guided Vision trained on human interpreters (Oct 2026); glasses with cameras on sale from Meta and Google; Vid2Coach (2025) showed the pipeline works for cooking.

**The best argument against.** Google and Meta are heading straight for this and will build it into their own assistants and glasses; a phone must be propped up to see the hands, which is the same friction that sank Oral-B's camera toothbrush; and a wrong interruption while someone holds a knife or a hot pan is worse than none.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N150. Being shown, while I do it, whether I am doing a care task on a relative correctly

**The need.** Family members are sent home to give injections, change dressings, manage feeding tubes and move a frail person, with a few minutes of instruction or none. They need someone to watch and say 'yes, like that' or 'stop' while they do it. This is round one's N082, looked at again.

**Who has it.** About 20 million people in the US alone: half of the 40 million family caregivers perform medical or nursing tasks. A Thai project cites 18 million informal caregivers in Thailand. Most people become a carer for a parent or partner at some stage of life.

**What people do today.** They watch a nurse once at discharge, search YouTube, phone a helpline, and hope. AARP publishes how-to videos.

**Evidence.**

- [verified] Half of the 40 million US family caregivers perform medical or nursing tasks including injections, tube feedings and equipment; 82% manage medications, 51% help with mobility aids, 48% prepare special diets. ([AARP press release on Home Alone Revisited, 17 Apr 2019 (release read, not the full report)](https://www.aarp.org/press/releases/2019-4-17-aarp-20-million-family-caregivers-performing-complex-medical-nursing-tasks))
- [verified] 'They are largely alone in learning how to perform these tasks... About half of family caregivers are worried about making a mistake.' (Susan Reinhard, AARP) ([Same AARP press release](https://www.aarp.org/press/releases/2019-4-17-aarp-20-million-family-caregivers-performing-complex-medical-nursing-tasks))
- [verified] Learn2Care offers 300+ courses and a chat 'AI Care Coach' aimed at paid caregivers and agencies; nothing in the listing watches a task being done. ([App Store listing](https://apps.apple.com/ca/app/id6775801192))
- [verified] A Thai student project proposes AI wound detection for family carers and cites over 18 million informal caregivers in Thailand. ([MIT Solve entry 'Housepital Care', June 2025](https://solve.mit.edu/solutions/101295))
- [inference] I found no product that watches a family carer perform a task and corrects it. (My searches, Dec 2026 (English only))

**What exists or was tried.**

- [Learn2Care (2026)](https://apps.apple.com/ca/app/id6775801192): Course library and chat coach for professional caregivers. *How it fared:* No ratings shown; aimed at agencies, not families; does not watch.
- [Housepital Care (Thailand, 2025)](https://solve.mit.edu/solutions/101295): Student project for wound detection and elder-care tracking. *How it fared:* Competition entry; no evidence of a shipped product.

**Why it is unmet.** It needed a nurse at the bedside, and software could not watch hands until now. Makers also fear liability if the software approves a wrong injection.

**What changed recently.** The same change as the first need: camera assistants that can follow a procedure and speak first (Dec 2026), and the Vid2Coach method of turning a trusted video into checkable steps.

**The best argument against.** The stakes are medical. A wrong 'that looks fine' could harm a patient, regulators may treat it as a medical device, and frightened carers may want a human voice more than a correct one. The evidence is from the US and is seven years old.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N151. Seeing myself do it right

**The need.** Learners copy a stranger whose body and voice are nothing like theirs and cannot picture themselves succeeding. They need to be shown their own body or hear their own voice performing the skill correctly, as a model to copy.

**Who has it.** Anyone learning a movement, a way of speaking or a song: potentially most people, though the evidence so far covers exercise, public speaking and pronunciation only.

**What people do today.** They watch tutorials of other people, film themselves and compare by eye, or pay a coach who demonstrates.

**Evidence.**

- [verified] In two experiments, people who watched a tutorial with their own face on a more skilled body performed better at six exercises than after watching someone else, 'regardless of the order'; a second study found higher confidence and perceived competence in public speaking. ([University of Bath press release on the FakeForward studies, Oct 2023 (the paper itself was not opened)](https://www.bath.ac.uk/announcements/deepfake-shows-its-positive-face/))
- [verified] In a 1-week (N=28) and a 4-week (N=31) study of AI self-modelling for exercise, the visual version gave early gains and sustained higher performance, but improvement slowed after two weeks; an audio version had no significant effect. ([He et al., arXiv 2602.23688, Feb 2026 (abstract read)](https://arxiv.org/html/2602.23688v1))
- [verified] In 28 novices learning a wrestling takedown, watching oneself versus another person made no significant difference on twelve movement measures. ([Frontiers in Psychology 2025 (abstract read)](https://www.frontiersin.org/articles/10.3389/fpsyg.2025.1596660/full))
- [verified] For pronunciation, learners imitate best a voice like their own; practice with one's own voice given a native accent improved fluency and comprehensibility in a classroom study. ([Ding et al., Speech Communication 2019 (abstract and introduction read)](https://psi.engr.tamu.edu/wp-content/uploads/2019/11/1-s2.0-S0167639319302675-main.pdf))
- [inference] I found no product that generates a video of the user performing a physical skill correctly; searches returned only apps that analyse the user's real video. (My searches, Dec 2026)

**What exists or was tried.**

- [FakeForward (University of Bath, 2023)](https://www.bath.ac.uk/announcements/deepfake-shows-its-positive-face/): Put the learner's face on a skilled performer in exercise and public-speaking tutorials. *How it fared:* Research only; positive short-term results.
- [AI self-modelling study (Tsinghua, 2026)](https://arxiv.org/html/2602.23688v1): Generated ideal-self portrayals for exercise over four weeks. *How it fared:* Research only; gains fade after two weeks.
- [YourBestAccent (2025) and Golden Speaker Builder (2019)](https://psi.engr.tamu.edu/wp-content/uploads/2019/11/1-s2.0-S0167639319302675-main.pdf): Let learners hear their own voice with a native accent. *How it fared:* The voice form exists as a small product (reported from listings; Product Hunt page blocked).

**Why it is unmet.** The technology was not ready: making a convincing video of a particular person's whole body doing a movement was not possible on a phone. Deepfakes also carry a bad name.

**What changed recently.** Video generation from a single photo or short clip became good and cheap in 2025 and 2026, and voice cloning became trivial.

**The best argument against.** The evidence is thin and mixed: a lift in motivation and immediate performance, a null result for real skill learning, and an effect that fades in two weeks. It may be a novelty. It also invites misuse, since it builds a deepfake of the user.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N152. Hearing how I sound to others at the moment I say it

**The need.** People cannot hear their own tone, volume or pace as others do, and learn that they sounded sharp, loud or rushed only when someone is already hurt. They need a quiet signal at the moment the voice turns, the way a friend touches an arm.

**Who has it.** Almost everyone who speaks to children, partners, colleagues or customers. I did not find a clean prevalence figure; Amazon said many Halo users named Tone a favourite feature for exactly these relationships.

**What people do today.** Nothing, or they rely on a partner or colleague to tell them afterwards. A few start a session in a small volume-meter app.

**Evidence.**

- [verified] Amazon Halo's Tone analysed pitch, intensity, tempo and rhythm of the wearer's voice 'to predict how others would perceive and describe the customer's tone of voice' and gave daily summaries; Amazon's medical officer used it 'to gut check that I am not taking any stress out on my family'. ([Amazon announcement, 27 Aug 2020](https://www.aboutamazon.com/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing))
- [verified] Amazon said 'Many Halo Band members shared that Tone is one of their favorite features, informing how they interact with colleagues in the workplace, their children, and even their significant other'; an academic said opinions were 'quite evenly split' between useful and creepy. The second Halo device dropped the microphone. ([Android Central, Oct 2021](https://www.androidcentral.com/halo-view-amazon-privacy-tone))
- [verified] Amazon shut the whole Halo line in mid-2023; the internal memo cited a crowded market and the economy. ([BGR, Oct 2026](https://www.bgr.com/2292234/why-amazon-stopped-making-halo-fitness/))
- [verified] Nirva raised $33M for a $249 pendant that is 'always passively listening to your own speech', tracks 'tone, pitch, volume, and speed' and shows insights on communication style in an app; orders from Nov 2026. ([TechCrunch, 22 Oct 2026](https://techcrunch.com/2026/10/22/nirva-raises-33m-for-a-pendant-that-only-listens-to-you/))
- [verified] A phone app that vibrates when voice volume crosses a threshold has 3 ratings and requires starting a session; a pace app taps the wrist when speech speeds up. ([App Store listings: I'm Not Yelling You're Yelling; PaceCoach](https://apps.apple.com/app/id6760736529))
- [verified] Apple Watch Series 12 listens to everyday conversation on the device for Live Rewind and Siri Recap, stores no audio, and its notes are made 'without adding emotion or tone'. ([Apple Support 148354; TechCrunch 2 Nov 2026](https://support.apple.com/148354))

**What exists or was tried.**

- [Amazon Halo Tone (2020-2023)](https://www.aboutamazon.com/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing): Wrist band that listened all day and summarised how the wearer's voice sounded, in adjectives. *How it fared:* Divisive (useful to some, creepy to others); microphone dropped from the next device in 2021; whole line shut in 2023 for business reasons. User numbers not found.
- [ParentGuardian (Microsoft Research and UC San Diego, 2014)](https://www.thestar.com.my/Tech/Tech-News/2014/06/09/New-app-monitors-temper-behaviour-in-parents/): Wristband sensed a parent's stress and the phone showed calming techniques. *How it fared:* Research only; sensed heart rhythm, not voice.
- [Above AI necklace (2025)](https://www.under30ceo.com/before-openai-builds-an-ai-device-this-founder-already-did-how-aboves-ai-necklace-is-everyones-new-relationship-and-business-coach/): Necklace analysing tone, cadence and affect and offering reflections. *How it fared:* Only a promotional profile found; no independent review or usage figure.
- [Nirva pendant (2026)](https://techcrunch.com/2026/10/22/nirva-raises-33m-for-a-pendant-that-only-listens-to-you/): Pendant that listens only to the wearer and reports emotion and communication style in an app. *How it fared:* Funded with $33M; due to ship to early users at the end of 2026; too new to judge.
- [I'm Not Yelling You're Yelling; PaceCoach; CalmParent Coach (2025-2026)](https://apps.apple.com/app/pacecoach/id6758337168): Session-based volume or pace nudges; heart-rate stress alerts for parents. *How it fared:* Tiny (3 ratings or none).

**Why it is unmet.** Halo gave the feedback hours later as a list of adjectives, needed a new band and a subscription, and sent voice analysis through Amazon, which felt invasive. Later apps need the person to start a session, which nobody does before losing their temper.

**What changed recently.** Always-on listening on the wrist is now a mainstream, on-device feature with no audio stored (Apple, Sept-Nov 2026); pendants that filter out other people's voices exist; Apple deliberately left tone out, so the space is open on the watch people already wear.

**The best argument against.** Being told by a machine that you sound angry may make people angrier, and tone classifiers are unreliable across cultures, accents and sexes. Half of Halo's users found it creepy. A well-funded company (Nirva) is already trying, so this is neither new nor proven. Apple may never let third-party apps listen all day.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N153. Being told during the meal that I am eating too fast

**The need.** People who eat fast do not notice their pace while eating and cannot keep counting chews. They need a gentle signal during the meal, from something they already wear.

**Who has it.** A large share of adults; the 23 studies in one meta-analysis each found enough self-described fast eaters to compare groups. I did not find a single worldwide prevalence figure.

**What people do today.** They are told to slow down by family, try to put the fork down between bites, or count chews, and give up within days.

**Evidence.**

- [verified] Across 23 observational studies, people who eat quickly had a BMI 1.78 higher on average and odds of obesity 2.15 times those who eat slowly. This is a cross-sectional association, not proof that slowing down causes weight loss. ([Ohkuma et al., Int J Obes 2015 (abstract only, via Europe PMC)](https://doi.org/10.1038/ijo.2015.96))
- [verified] Ordinary earbuds' bone-conduction sensor detects chewing (F1 0.97); spoken prompts during meals in a 13-day field study of 14 people significantly increased chews per swallow and reduced eating speed, with signs of carry-over on days without prompts. ([Fang et al., Earinter, arXiv 2602.09522, Feb 2026 (abstract and introduction read)](https://arxiv.org/html/2602.09522v1))
- [verified] The paper states rapid eating is 'common yet difficult to regulate in situ, partly because people seldom notice pace changes and sustained self-monitoring is effortful'. ([Same paper](https://arxiv.org/html/2602.09522v1))
- [verified] A developer writes 'I eat too fast. It's something that's been an issue in my life for as long as I can remember' and describes matching a slower eater's pace and counting chews as hard to keep up. ([DEV Community post 'How's My Eating?'](https://dev.to/zacharysturman/hows-my-eating-39jh))
- [verified] The HAPIfork vibrated and lit red when bites came less than 10 seconds apart. ([The Medical Futurist review](https://medicalfuturist.com/slow-eating-for-balanced-weight-management-the-hapifork-review))

**What exists or was tried.**

- [HAPIfork (2013)](https://medicalfuturist.com/slow-eating-for-balanced-weight-management-the-hapifork-review): A fork that buzzed when bites came too fast. *How it fared:* Worked as designed but needed its own fork, charged and carried; never became common (its later fate was not verified today).
- [Earinter (Tsinghua research, 2026)](https://arxiv.org/html/2602.09522v1): Earbud chewing detection with spoken prompts during the meal. *How it fared:* Research prototype; 14 people for 13 days.
- [SlowEat, Chewing Diet (App Store)](https://apps.apple.com/app/id6742094566): Mindful-eating apps; what they sense is unknown because the pages would not load. *How it fared:* Reported from listing titles only.

**Why it is unmet.** It needed a special utensil or a wrist device that only counted bites of the dominant hand. Chewing could not be sensed with ordinary hardware until earbud sensors were repurposed.

**What changed recently.** A February 2026 paper shows chewing can be detected with commodity earbuds and that prompts during the meal change pace within days; earbuds with bone-conduction or motion sensors are widely owned.

**The best argument against.** People do not wear earbuds at the table, especially when eating with others, and a voice saying 'slow down' at dinner is unwelcome. The health benefit of slowing down is not proven by the association studies. It sits close to diet tracking, which the brief wants left out.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N154. Knowing which teeth I missed, with the brush I already own

**The need.** People brush twice a day for life without ever being shown how, and habitually skip the same areas. They need to be told, while brushing or straight after, which parts they missed, without buying a special toothbrush.

**Who has it.** Nearly everyone. In a 2017 UK survey paid for by a tracker maker, 48% of adults were said to miss at least a quarter of their teeth and 61% said no dentist or hygienist had ever shown them how to brush.

**What people do today.** They brush by habit, use a two-minute timer, or buy a connected electric brush whose app they stop opening. A hygienist comments once or twice a year.

**Evidence.**

- [verified] 48% of UK adults said to miss at least a quarter of their teeth when brushing; 61% never shown how to brush by a dental professional. Commissioned by Brushlink, which sells a brushing tracker. ([Dentistry Today, 2 Nov 2017](https://www.dentistrytoday.com/nearly-half-of-adults-miss-a-quarter-of-their-teeth-when-they-brush/))
- [verified] Oral-B's Genius 8000 used the phone's front camera to check brushing zones, but 'you have to mount your phone to your bathroom mirror' every time. ([Engadget, 5 Jan 2017](https://www.engadget.com/2017/01/05/dnp-oral-bs-latest-smart-toothbrush-has-one-fatal-flaw/))
- [verified] A wrist-worn motion sensor can identify which of nine mouth areas are being brushed with a manual brush (19 participants). ([ITmedia report on mTeeth, Dec 2021 (Japanese)](https://www.itmedia.co.jp/news/article/2112/13/1211213038/))
- [verified] Earbud motion sensors identify six tooth areas with 84.3% average accuracy during manual brushing. ([BrushBuds, UbiComp Companion 2024 (abstract and contributions read)](https://mobile-systems.cl.cam.ac.uk/papers/BrushBuds24.pdf))
- [reported] P&G released an 'AI plaque checker' in Japan that shows missed spots. ([Forbes Japan headline, 9 Feb 2025 (body text did not extract)](https://forbesjapan.com/articles/detail/76939))

**What exists or was tried.**

- [Oral-B Genius position detection (2016-2017)](https://www.engadget.com/2017/01/05/dnp-oral-bs-latest-smart-toothbrush-has-one-fatal-flaw/): Phone camera on the mirror tracked which zones were brushed. *How it fared:* Reviewers called the phone mount a fatal flaw; Oral-B later moved sensing into the brush.
- [Brushlink (UK, 2017)](https://www.dentistrytoday.com/nearly-half-of-adults-miss-a-quarter-of-their-teeth-when-they-brush/): Clip-on tracker for any toothbrush. *How it fared:* Launched; current status not checked.
- [mTeeth (2021) and BrushBuds (2024)](https://mobile-systems.cl.cam.ac.uk/papers/BrushBuds24.pdf): Detect brushed areas from a watch or from earbuds with a manual brush. *How it fared:* Research prototypes.
- [Truthbrush, Tooth Buddy (Apple Watch apps)](https://apps.apple.com/us/app/truthbrush/id1521192393): Watch apps for brushing; what they detect is unknown because pages would not load. *How it fared:* Reported from listings only.

**Why it is unmet.** It needed a special brush or a phone fixed to the mirror, and the feedback was a coloured map in an app that people stopped opening. Sensing with what people already wear is recent and still coarse (six to nine areas).

**What changed recently.** Watch and earbud sensing of brushing areas has been shown in research (2021, 2024); watches are worn on the brushing wrist by many people and can speak or tap without a phone in the bathroom.

**The best argument against.** This is the clearest case of 'exists, with little use after years': the largest toothbrush makers have pushed coaching for a decade and people still do not use it. Half of people wear a watch on the non-brushing wrist or not at all, and 84% accuracy over six areas may not be enough to trust. The main survey was paid for by a vendor.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N155. Seeing my own movement from outside, with a coach's comment

**The need.** People practising a sport, a lift, a dance or a physiotherapy exercise cannot see their own body and do not know what to look for on a video of themselves. They need to be told, straight after the attempt, the one thing to change.

**Who has it.** Everyone who practises a physical skill without a coach. I did not find a figure; the scale of investment (Lululemon paid $500 million for Mirror) shows how large companies judged it.

**What people do today.** They film themselves and guess, post clips to forums for strangers to judge, or pay for occasional lessons.

**Evidence.**

- [verified] Peloton ended sales of the Guide, its camera that tracked strength movements, on 30 July 2025; the reviewer says it 'never quite found its groove'. ([The Clip Out, July 2025](https://theclipout.com/peloton-says-goodbye-to-the-guide))
- [verified] Lululemon bought Mirror for $500 million in 2020 and ended sales in 2023. ([Connect The Watts, 3 Oct 2023](https://connectthewatts.com/2023/10/03/lululemon-cancels-fitness-mirror/))
- [verified] TechSmith stopped selling Coach's Eye in Sept 2021 and ended support in Sept 2022; Hudl Technique was bought by OnForm in May 2021 and shut down that year. ([Coachway comparison page, Nov 2026 (written by a competitor)](https://coachway.io/articles/coachs-eye-alternatives/))
- [verified] Many phone-only form apps appeared in 2025-2026 (Firefly, FitForm, DeepSwing, SportsReflector, BodyBlind); BodyBlind replays each golf swing automatically and gives one spoken cue. ([App Store search listings and BodyBlind listing](https://apps.apple.com/app/bodyblind/id6756037746))
- [inference] None of the small apps shows evidence of wide use, which by the project's own rule points to weak demand or feedback that is not yet good enough to trust. (My reading of the listings)

**What exists or was tried.**

- [Peloton Guide (2022-2025)](https://theclipout.com/peloton-says-goodbye-to-the-guide): TV camera that tracked strength movements. *How it fared:* Repeated price cuts; sales ended July 2025.
- [Mirror by Lululemon (2018-2023)](https://connectthewatts.com/2023/10/03/lululemon-cancels-fitness-mirror/): Wall mirror with classes and camera. *How it fared:* Bought for $500M in 2020; sales ended 2023.
- [Coach's Eye (to 2022) and Hudl Technique (to 2021)](https://coachway.io/articles/coachs-eye-alternatives/): Slow-motion playback and drawing on video. *How it fared:* Both retired; they showed the movement but left the judging to the user.
- [Firefly, FitForm, DeepSwing, SportsReflector, BodyBlind (2025-2026)](https://apps.apple.com/app/bodyblind/id6756037746): Phone-only AI form feedback. *How it fared:* Many and small; no usage evidence found.

**Why it is unmet.** The hardware was expensive and fixed in one room; the video tools gave no judgement; pose tracking could count repetitions but could not say what a coach would say.

**What changed recently.** Models that can watch a clip and explain in words what is wrong, running on a phone with no extra hardware.

**The best argument against.** It is crowded and close to fitness, which the brief wants left out. A decade of products with little lasting use suggests most people do not want their form corrected, or do not trust a machine to do it. Nothing here is a surprise.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N156. Knowing whether the baby is latched properly

**The need.** In the first days, a mother cannot see the latch from her own angle and does not know whether pain and fussing mean it is wrong. She needs someone to look and say what to adjust, at 3 a.m., when no consultant is there.

**Who has it.** Most women who give birth and try to breastfeed. In one US study of 532 first-time mothers, 92% reported at least one breastfeeding concern on day 3 and 52% reported difficulty with the infant feeding at the breast.

**What people do today.** They wait for a midwife or consultant visit, send photos to a helpline, watch videos and 3D animations, ask in forums, and many stop earlier than they meant to.

**Evidence.**

- [verified] Of 532 first-time mothers, 92% reported at least one breastfeeding concern at day 3: difficulty with infant feeding at the breast (52%), pain (44%), milk quantity (40%). 'Infant feeding difficulty' at day 7 had the largest attributable risk for stopping (32%). ([Wagner et al., Pediatrics 2013 (abstract only, via Europe PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3784292))
- [verified] Coddle offers guided latch support plans, tracking and access to lactation consultants; 10 ratings; nothing in the listing looks at the latch through a camera. ([App Store listing](https://apps.apple.com/app/id6739933571))
- [reported] UC San Diego built an AI tool that detects breastfeeding complications such as nipple damage from phone photos. ([Search result titles (JMIR AI 2024; UCSD news), pages not opened](https://ai.jmir.org/2024/1/e54798))
- [verified] A Europe PMC search for latch with computer vision or deep learning returned 36 papers; none of the first six assessed latch from video. ([Europe PMC search, 25 Dec 2026](https://europepmc.org/search?query=breastfeeding%20latch%20deep%20learning%20computer%20vision))
- [inference] I found no product or prototype that checks a latch through a camera. (My searches, Dec 2026 (English only))

**What exists or was tried.**

- [Coddle (2025-2026)](https://apps.apple.com/app/id6739933571): Guided plans, chat assistant, tracking, access to consultants. *How it fared:* 10 ratings; no camera check.
- [UC San Diego photo tool for breastfeeding complications (2024)](https://ai.jmir.org/2024/1/e54798): Classifies breast conditions from photos to speed up remote lactation care. *How it fared:* Research; about the breast, not the latch.

**Why it is unmet.** Partly a good reason not to: the latch is mostly hidden by the baby's face, a consultant also listens for swallowing and feels, and filming this is very private. Partly that nobody has tried.

**What changed recently.** Camera assistants that can give spoken guidance in real time and run with strong privacy promises; nothing specific to this need.

**The best argument against.** It may not be possible to judge a latch from outside with a camera, a wrong reassurance could leave a baby underfed, it sits inside health care which the brief asked this strand to leave out, and it serves one stage of one group's life. I rate it the weakest of the eight.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- Reddit: not attempted, known to refuse automated reading
- Product Hunt pages (YourBestAccent and others): bot check
- PubMed Central pages (P&G connected-toothbrush app data study PMC11640869; Wagner 2013): bot check, abstracts read through Europe PMC where available
- Springer article s12903-025-05907-5 on toothbrushing: 503 error
- Zhihu articles on Robam AI cooking glasses: empty page (Xinhua read instead)
- UC Davis EatSmart CoChef page: bot check
- App Store pages for SlowEat, Truthbrush, Speak Quieter, StepChef: empty
- Fitbit community thread asking for a signal when the voice is raised: page loaded without the thread
- The FakeForward paper itself (only the University of Bath press release was read)
- The full AARP Home Alone Revisited report (only the press release was read)
- Usage figures for Amazon Halo Tone, and the share of connected-toothbrush owners who keep using the app: not found
- The CHI 2019 paper on voice navigation of how-to videos (KAIST repository page did not load)
- Posture wearables (Lumo Lift and similar): not researched in depth
- No searches in Korean, Spanish, German, Hindi or other languages
- No app was tested for accuracy

## People who work with their hands or on their feet

*Notes:* [research/hand-work.md](research/hand-work.md). *Sources read:* 54. *Languages searched:* English, Japanese, German, Spanish, Hindi.

This strand found seven needs, and only two of them (H2 and H3) look like real "tried but failed" openings; the rest are either already appearing in small 2025-26 apps or have a strong argument against. The clearest pattern is that answering a manual worker's question is now done by general assistants (33% of 1,000 trade workers in a 2026 vendor survey already use one on the job), but nothing catches the mistake or hazard the worker did not know to ask about. Studies support the size of that blind spot: US construction workers recognised about 47% of hazards in photographs, and workers in their first month have over three times the lost-time injury risk. Heat is the strongest same-day, no-record candidate: 2.4 billion workers are exposed, a 2026 study found riders felt comfortable while under moderate-to-severe heat stress, and the US government's app is unmaintained with a 2.6-star rating. A large Japanese survey (4,342 manufacturers) shows the skill most at risk is the knack that veterans cannot put into words, and only 21.7% of firms use any digital tool to pass it on. Market-price services for farmers are a documented failure (no effect in a randomised trial; Esoko stopped selling prices in 2016), which is new information about N008. Nearly every "point the camera and ask" idea I tested (engine sound, hazard photos, screw identification, code checking) already has apps from the last 18 months with tens to thousands of downloads, so I left out part identification, site translation, delivery-door finding and hours-proof apps. The main weakness of this strand is that forums were barely reachable, so there is little unprompted worker voice, and kitchens, shops, cleaning and paid care work are thinly covered. Nothing here came from memory tools; I did not use them.

### N157. Experienced eyes on the work before it is covered up

**The need.** People who work with their hands want to know a piece of work is right before the wall is closed, the engine is reassembled or the customer has gone. The experienced person who would glance at it and say 'not like that' is usually not there.

**Who has it.** Tradespeople, mechanics, assemblers, cooks, and anyone doing a repair at home. In a 2026 survey of 1,000 trade workers in four countries, 49% said work in their field comes back for rework at least sometimes and catching mistakes was the first thing they wanted from AI.

**What people do today.** Ask a colleague or supervisor (60.5%), send a photo to a friend in the trade, or go ahead on a best guess (28%). Half of lookups take 16 minutes or more.

**Evidence.**

- [verified] Survey of 1,000 skilled-trade workers (US, UK, Germany, France; 28 May to 14 June 2026): 49% say jobs come back for callback or rework at least sometimes; 60.5% get unstuck by asking a colleague; 51% of lookups take 16+ minutes; 28% proceed on best judgment; reducing mistakes ranked first among wanted AI uses; 33% already use ChatGPT, Gemini or Claude on the job; smart glasses ranked last as a device, phone first at 71%. Vendor survey; I read two trade-press reports, not the report itself. ([Plumbing & Mechanical, 28 June 2026; Repairer Driven News, 14 July 2026](https://www.pmmag.com/articles/107553-new-survey-reveals-the-job-tradespeople-most-want-ai-to-solve-in-the-field))
- [verified] Japanese manufacturers name 'the ability to cope when trouble or something unexpected happens' as a skill needing to be passed on (65.2% of 4,342 firms). ([JILPT 調査シリーズ No.271, summary page](https://www.jil.go.jp/institute/research/2026/271.html))
- [verified] Catching a mistake from first-person video without being asked is an open research problem; a September 2026 paper says the standard test is so weak that a fixed-time rule that never looks at the video competes. Abstracts only. ([arXiv 2609.20638; arXiv 2511.13261](https://arxiv.org/abs/2609.20638))
- [reported] US construction rework is about 5% of project cost, over $31 billion a year. ([Cited in the Plumbing & Mechanical article from an industry benchmark](https://www.pmmag.com/articles/107553-new-survey-reveals-the-job-tradespeople-most-want-ai-to-solve-in-the-field))
- [inference] General assistants already answer when asked; what is missing is noticing the mistake the worker did not know to ask about.

**What exists or was tried.**

- [Daqri (industrial AR headsets, remote expert)](https://techcrunch.com/2019/09/12/another-high-flying-heavily-funded-ar-headset-startup-is-shutting-down): Headsets that overlaid instructions and let a remote expert see the worker's view; raised about $275 million. *How it fared:* Shut down September 2019 and sold assets.
- [Google Glass Enterprise Edition](https://www.theregister.com/2023/03/16/google_enterprise_glass_discontinued/): Glasses for frontline workers with video calling to an expert. *How it fared:* Sales stopped 15 March 2023, support ended 15 September 2023.
- [CodeBuddy: Field Compliance AI](https://play.google.com/store/apps/details?id=com.codebuddy.app&hl=en): Show it the work, ask hands-free, get an answer tied to the code. *How it fared:* 10+ downloads on Google Play in December 2026.
- [Meta Ray-Ban Live AI](https://dig.watch/?p=202774): Assistant that sees what the wearer sees and answers aloud. *How it fared:* A January 2025 review found it often states the obvious; not aimed at work.
- Viture Helix (with Nvidia): Enterprise safety glasses announced June 2026 with real-time guidance and warnings. *How it fared:* Announced only; known to me from search-result titles, pages refused.

**Why it is unmet.** The earlier products needed a human expert on the other end and headsets an employer had to buy. The new ones answer only when asked. Speaking up unasked, without false alarms, is not yet solved.

**What changed recently.** A phone can now look at finished work and talk about it; camera glasses cost a few hundred dollars; a third of trade workers already use a general assistant on their own initiative.

**The best argument against.** A general assistant with a camera already does the asked-for half, so the gap is only the unasked half, and that may not be reliable enough for wiring or gas, where a wrong 'looks fine' is worse than silence. Workers ranked glasses last as a device.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N158. Know when the heat has gone too far, because your own feeling does not tell you

**The need.** People working in heat need a warning that does not depend on how they feel, because feeling comfortable and being under heat strain go together more often than expected.

**Who has it.** More than 2.4 billion of the world's 3.4 billion workers are exposed to excessive heat at some point in their work (ILO, 2020 figures); also anyone gardening, playing sport or walking in a hot spell.

**What people do today.** Go by feel and thirst, and by what the foreman or the piece rate allows. In Japan employers issue wristbands.

**Evidence.**

- [verified] ILO: 2.4 billion workers exposed; 22.87 million occupational injuries and 18,970 deaths a year attributable to excessive heat; 26.2 million people with chronic kidney disease linked to workplace heat; nine in ten exposures happen outside heatwaves. ([ILO press releases, April and July 2024](https://www.ilo.org/resource/news/climate-change-creates-cocktail-serious-health-hazards-70-cent-worlds))
- [verified] Delivery riders in Nanjing showed persistent moderate-to-severe heat stress across three midday heatwaves while many reported feeling comfortable; 'subjective self assessment alone may be insufficient'. News page only; number of riders not given. ([UCL Bartlett news, October 2026](https://www.ucl.ac.uk/bartlett/news/2026/oct/delivery-riders-may-face-hidden-heat-risks-during-heatwaves-new-study-finds))
- [verified] The OSHA-NIOSH Heat Safety Tool is 'not receiving updates at this time'; it uses the heat index, which assumes shade (full sun can add up to 15°F) and ignores workload. It has 316 App Store ratings averaging 2.6. ([NIOSH app page; App Store listing](https://www.cdc.gov/niosh/heat-stress/communication-resources/app.html))
- [reported] Japan made workplace heat measures compulsory from June 2025. ([Search-result title, Smartwatch Life](https://www.smartwatchlife.jp/75895/))
- [inference] I found nothing that gives one worker, on an ordinary phone without a wearable, a warning tuned to the sun and effort of the work they are doing.

**What exists or was tried.**

- [OSHA-NIOSH Heat Safety Tool](https://apps.apple.com/us/app/osha-niosh-heat-safety-tool/id1239425102): Shows heat index and a risk level for the phone's location. *How it fared:* No longer updated; 316 ratings, 2.6 stars.
- [ClimApp (Lund, DTU, TNO and others)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8583482): Personal heat and cold warning from forecast plus the user's activity, clothing, body and acclimatisation; free, 10 languages. *How it fared:* Research app from about 2019 to 2021; I could not find uptake or whether it is maintained.
- [Canaria Plus and hamon band S (Japan)](https://www.smartwatchlife.jp/56737/): Wristbands that alarm on signs of heat strain, for building sites and factories. *How it fared:* On sale and listed in a November 2026 round-up; hardware bought by employers.
- Kenzen and similar patches: Sweat and heart-rate sensors sold to employers. *How it fared:* Known to me from titles only; 2024 coverage centred on privacy.

**Why it is unmet.** The public apps know the weather and nothing about the person. The devices that know the person are sold to employers. A phone alone cannot measure core temperature.

**What changed recently.** Hotter summers and new rules; hourly local forecasts; phones and cheap watches with motion and heart-rate sensors that could estimate effort.

**The best argument against.** The worker often cannot stop when warned, because pay by the piece and the foreman decide. A warning without the power to act may only add worry. Without a body sensor the estimate may be too rough to trust.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N159. Be told about the danger you did not know to look for

**The need.** A person new to a job, a site or a task does not see about half of what could hurt them, and nobody is standing next to them to point it out.

**Who has it.** Every worker in a first month and anyone doing an unfamiliar manual task at home. Round one counted about 395 million work injuries a year (N011).

**What people do today.** Sit through induction and toolbox talks, then learn from near misses.

**Evidence.**

- [verified] 287 workers from 57 US construction workplaces, shown 16 site photographs containing 120 expert-identified hazards, recognised about 47% in their four best categories and under 10% of chemical and radiation hazards. Measured on photographs, not live sites. Full text read. ([Uddin, Albert and others, IJERPH 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7663096))
- [verified] Ontario claims data 1999-2008: workers in their first month have over three times the lost-time injury risk of those with more than a year in the job; highest for new workers over 45. Institute summary read, not the paper. ([Institute for Work & Health](https://iwh.on.ca/node/274))
- [verified] Vision-language models give frequent false struck-by warnings, driven by objects appearing together and not by where they are. Abstract only. ([arXiv 2611.04112](https://arxiv.org/abs/2611.04112))
- [inference] A worker who does not know a hazard is there will not think to photograph it, so a tool that waits for a photo misses the cases that matter.

**What exists or was tried.**

- [CompScience Safe Work Plan](https://www.ishn.com/articles/115289-compscience-launches-ai-powered-job-safety-platform-for-frontline-workers): Worker photographs the worksite and describes the job; it returns hazards and safeguards in seconds. *How it fared:* Launched April 2026 by a business insurer, for its employer customers; no usage figures.
- [HSI image hazard recognition](https://hsi.com/blog/ai-image-hazard-recognition-ehs): Finds visible hazards in job-site photos inside employer safety software. *How it fared:* Sold to safety teams; no usage figures.
- [Construction Safety Analysis (independent app)](https://apps.apple.com/app/id6759195163): Upload a site photo, get hazards with UK guidance references. *How it fared:* Free, no ratings on the App Store.

**Why it is unmet.** The tools are sold to safety departments and wait for a photo. False alarms are common. Nothing speaks up on its own for the individual.

**What changed recently.** Models that read a scene from one phone photo, from 2024-25; several products launched in 2026.

**The best argument against.** It already exists in weak form and a general assistant can do it if asked. A tool that cries wolf will be ignored within a week.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N160. Learn the knack the old hand cannot put into words

**The need.** People learning a craft need to know what 'right' looks, sounds and feels like, and the person who knows cannot explain it. The learner needs something to check their own eye and ear against.

**Who has it.** Every apprentice and new hire in a manual trade, and every amateur. 52.6% of 4,342 Japanese manufacturers name the knack as what must be passed on. Informal apprenticeship is the main training route in much of West Africa.

**What people do today.** Stand beside the master for years; watch videos, which cannot look back at the learner's work. Firms keep older workers on (54.8% in Japan).

**Evidence.**

- [verified] JILPT survey, Nov-Dec 2025, 4,342 manufacturers: knack (カン・コツ) 52.6%; ability to put a skill into words 33.4%; main measure is re-employing older workers 54.8%; making skills visible in text or digital form 31.2%. Summary page read. ([JILPT 調査シリーズ No.271](https://www.jil.go.jp/institute/research/2026/271.html))
- [verified] Only 21.7% of firms use digital technology for passing on skills. ([MONOist, 3 July 2026](https://monoist.itmedia.co.jp/mn/articles/2607/03/news055_3.html))
- [verified] Car mechanics in Soubré, Côte d'Ivoire, diagnose by sight, hearing, smell and feel; the boss takes apprentices on each test drive to train their senses. Ethnographic blog. ([IDS](https://www.ids.ac.uk/opinions/long-term-informal-learning-in-workshops-exploitation-or-necessity/))
- [verified] 47% of trade workers say a new hire takes seven months or more to reach full productivity (vendor survey). ([Repairer Driven News, 14 July 2026](https://www.repairerdrivennews.com/2026/07/14/survey-49-of-trade-workers-say-mistakes-caught-by-ai/))
- [inference] New information for N117: the bottleneck is the veteran's ability to verbalise, so a system that watches and asks could do the verbalising for them.

**What exists or was tried.**

- [EngineEar: Car Health App](https://play.google.com/store/apps/details?id=app.engineear&hl=en): Records an engine and says whether the sound is unusual. *How it fared:* 100+ downloads on Google Play.
- [AI Car Engine Sound Analyzer](https://play.google.com/store/apps/details?id=com.engineear.ai&hl=en): Same idea, 50-second guided recording. *How it fared:* 10K+ downloads.
- Skoda Sound Analyser (2020): Phone app that compares engine sound to stored patterns. *How it fared:* For dealer technicians only; known to me from search-result titles, pages refused.

**Why it is unmet.** The knowledge is in the senses. Until recently software could not hear or see well enough, and the master's standard was never recorded anywhere.

**What changed recently.** Models that take sound and video as input; a wave of small listening and looking apps in 2025-26.

**The best argument against.** Much of the knack is touch and force, which a phone cannot sense. For sound and sight, the tiny download counts suggest weak demand or poor accuracy.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N161. Get the mix and the dose right from the container in your hand

**The need.** People handling pesticides and cleaning chemicals need to know how much to use and what not to combine, without reading a label they cannot read or doing a sum they cannot do.

**Who has it.** Over 870 million farm workers likely exposed to pesticides, with more than 300,000 deaths a year attributed to poisoning (ILO); cleaners and domestic workers; anyone diluting bleach or weedkiller at home.

**What people do today.** Ask the shopkeeper, copy the neighbour, measure by bottle cap.

**Evidence.**

- [verified] ILO: over 870 million agricultural workers likely exposed to pesticides; more than 300,000 deaths annually attributed to pesticide poisoning. ([ILO, April 2024](https://www.ilo.org/resource/news/climate-change-creates-cocktail-serious-health-hazards-70-cent-worlds))
- [verified] Of 210 small-scale vegetable farmers at Lake Ziway, Ethiopia, nearly 69% did not read or follow label directions and 95% did not know the toxicity colour codes. Interview answers with field observation. ([Journal of Health and Pollution, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8276729))
- [verified] Of 125 farmers in Chitwan, Nepal, literate farmers were more likely to read labels (adjusted odds ratio 3.56). Abstract and methods read. ([2016 study via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5154692))
- [verified] 39% of US survey respondents in May 2020 did something unsafe with household cleaners to prevent infection. Pandemic conditions, so it overstates ordinary times. ([CDC MMWR via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7315790))

**What exists or was tried.**

- [Speech dialog app for pesticide safe use (City University of Hong Kong Shenzhen Research Institute)](https://gcgh.grandchallenges.org/grant/ai-small-scale-farmers-speech-dialog-application-pesticide-safe-use): Planned: speak a question, photograph the label or scan the barcode, hear guidance. *How it fared:* Grand Challenges grant dated 28 July 2023; I could not find the result.
- [CABI Crop Sprayer app](https://blog.plantwise.org/2023/06/15/use-the-crop-sprayer-app-to-improve-your-integrated-pest-management-strategy/): Calculates sprayer calibration from numbers the user types. *How it fared:* Page refused; known from title only.

**Why it is unmet.** Calculators assume the user can read the label and knows the tank size and field area. Labels are often not in the farmer's language.

**What changed recently.** A phone can now read a crumpled label in any script and speak the answer in a local language.

**The best argument against.** A general assistant can already read a label aloud. A wrong dose spoken with confidence could do harm. The real constraint may be the dealer's advice and the price, not the arithmetic.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N162. Know today's fair price before you sell or say yes (new information on N008)

**The need.** People who sell their produce or their labour one deal at a time need to know what it is worth today before they agree. This was built several times and failed for reasons worth knowing.

**Who has it.** Small farmers, market sellers, day labourers and gig drivers. Round one counted nearly 300 million workers earning under US$3 a day (N008).

**What people do today.** Ask neighbours and other traders, or take what is offered.

**Evidence.**

- [verified] Randomised evaluation of Reuters Market Light SMS service in India: 'no effect of the intervention on prices, crop losses, or cultivation practices'; about 25,000 subscribers at the time. J-PAL summary read, not the paper. ([J-PAL summary of Fafchamps and Minten](https://www.povertyactionlab.org/evaluation/improving-price-negotiations-and-profits-through-sms-based-agricultural-information))
- [verified] Esoko's market-price product lost money and it stopped selling prices as a stand-alone service at the end of 2016, because collecting prices with field staff cost too much. ([ICTworks, January 2018, quoting Esoko's then chief executive](https://ictworks.org/esoko-agricultural-market-prices-failures))
- [verified] Uber and Lyft began warning drivers in July 2025 that third-party apps which filter offers could cost them their accounts; Uber's suit against GigU in Brazil failed. ([The Hustle, 28 July 2025](https://thehustle.co/news/the-third-party-apps-uber-and-lyft-are-trying-to-kill))
- [inference] The price services failed because information alone did not change the farmer's bargaining position; the driver apps work and are being shut out.

**What exists or was tried.**

- [Reuters Market Light](https://www.povertyactionlab.org/evaluation/improving-price-negotiations-and-profits-through-sms-based-agricultural-information): 75 to 100 SMS a month of prices, weather and advice for about US$1.50. *How it fared:* No effect on prices received in a randomised trial.
- [Esoko](https://ictworks.org/esoko-agricultural-market-prices-failures): Market prices by phone across West Africa from 2007. *How it fared:* Stopped selling prices in 2016; split into other businesses.
- [Mystro, Maxymo, GigU](https://thehustle.co/news/the-third-party-apps-uber-and-lyft-are-trying-to-kill): Read each ride or delivery offer and accept or reject by the driver's rules, $5 to $19 a month. *How it fared:* In use, but platforms threaten to deactivate drivers who use them.

**Why it is unmet.** A price by text did not change what farmers were paid. Gathering prices by hand cost more than users would pay. For drivers, the platform controls the screen.

**What changed recently.** Voice advisers now reach farmers at scale and prices could be gathered from users themselves.

**The best argument against.** The trial says information was not the binding constraint: the farmer still had one buyer and no transport. It fits a minority of people, not the vast majority.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N163. A voice for company through long hours of solitary or monotonous work

**The need.** People whose hands are busy and whose minds are idle for hours want someone to talk with, for company and to stay alert.

**Who has it.** Long-distance drivers, night guards, cleaners, pickers, machine minders. Round one found 48% of EU workers do monotonous work (N013).

**What people do today.** Hours-long phone and conference calls with family and friends, radio, podcasts.

**Evidence.**

- [verified] A Fresno truck driver spends at least eight hours a day, six days a week, on calls with friends and calls it 'a call of empathy' that keeps him awake; another spends 27 hours a week on the phone with family. Some employers forbid calls and enforce it with in-cab cameras. ([CalMatters, 6 August 2026](https://calmatters.org/health/mental-health/2026/08/trucker-mental-health-long-phone-calls/))
- [reported] 48% of EU workers do monotonous work. (Round one long list, N013)
- [inference] People already meet this with other people where they can; general voice assistants can now hold a long conversation.

**What exists or was tried.**

- Phone calls and group calls:  *How it fared:* Widely used by drivers who have someone to call and are allowed to.
- Voice modes in general AI assistants:  *How it fared:* Available; I did not look for evidence of use by manual workers.

**Why it is unmet.** Only partly unmet: some employers ban calls, and family is asleep on the night shift.

**What changed recently.** Voice assistants that can sustain conversation, since 2024-25.

**The best argument against.** People meet it with other people, which is better, and AI companions are a crowded field.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- Reddit and trade-forum threads: the search tool returned almost none and the one forum link tried was dead, so there is little unprompted worker voice
- Full Bourne AI survey report and questionnaire (read two trade-press reports of it only)
- Full ServiceTitan 2026 State of AI in the Trades report (behind a form)
- Full JILPT report No.271 (read the summary page and first two tables)
- The UCL Nanjing delivery-rider heat paper itself (news page only, no sample size)
- NIOSH and GAO documents on worker wearables (refused)
- Cochrane page on manual handling advice (refused)
- Pages on the Skoda Sound Analyser and on Viture Helix glasses (refused; known from search-result titles only)
- Springer 2026 paper on pesticide advice (refused) and CABI Crop Sprayer page (refused)
- Usage figures for the OSHA-NIOSH heat app beyond its 316 ratings, and for ClimApp, Jornaler@ and the DOL timesheet app
- Whether Amazon Part Finder still exists
- Outcome of the 2023 Grand Challenges pesticide speech-app grant
- Solid evidence on kitchens, shops and markets, cleaning and paid care work
- Evidence on phone-based drowsy-driving detection (one search run, nothing read)

## The two ends of life

*Notes:* [research/young-and-very-old.md](research/young-and-very-old.md). *Sources read:* 42. *Languages searched:* English, Japanese, Korean.

I read about 42 sources in English, Japanese and Korean on children, teenagers and people over 80; all are in reading-log.md. At the old end, large companies moved in during 2026: Google launched "Simple Guide" in Gemini Live in Japan on 6 October 2026 (a voice that sees the camera or screen and talks an older person through the phone, the remote or small print), and six makers now sell captioning glasses. What is left open is narrower: the gist of a group conversation, the name of a face, the pace of speech, a voice that carries, an answer to a repeated question, and a seat and a toilet on the way. At the young end, the law is turning against the obvious product: New York has banned toys with built-in chatbots for five years from 22 February 2027. The strongest sign of an unmet need in children was a device, the screenless Tin Can telephone, reported to have sold hundreds of thousands in its first year. Two things were tried and stalled for reasons that have since changed: face-to-name help (OrCam closed its glasses division in July 2024) and voice repair (Whispp left assistive technology in July 2026). One exists only in Japan: phones that slow the caller's speech, sold since 2006. I left out baby-cry translators, because a study found the cause is not readable from the sound. The young end is thinner than the old end, several studies were read as abstracts only, and the telephone-dread need is the weakest of the ten.

### N164. Pick up the thread of a group conversation after losing it

**The need.** A person who hears badly loses the thread when several people talk, and then nods along. They need to be told quietly what the talk is about now, so they can come back in.

**Who has it.** Most people over 80. In a US national sample of 2,803 people aged 71 and over with measured hearing, 65.3% had hearing loss: 76.7% at 80 to 84, 91.0% at 85 to 89 and 96.2% at 90 and over. Only 29.2% of those with hearing loss used a hearing aid.

**What people do today.** They pretend to follow, or withdraw. A few buy captioning glasses or use a transcription app.

**Evidence.**

- [verified] 65.3% of US adults aged 71 and over have measured hearing loss, 96.2% at 90 and over; 29.2% of those with loss use a hearing aid (36.9% at 85 and over). ([Reed et al. 2023, JAMA Network Open, n=2,803, full text read through Europe PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10383002/))
- [reported] A writer with hearing loss says nearly everyone with hearing loss pretends to understand, most of all with more than two people talking. This is one person's account, not a measurement. ([Gael Hannan, Hearing Health Matters, 2019](https://hearinghealthmatters.org/better-hearing-consumer/2019/hearing-loss-secret/))
- [verified] Six captioning-glasses products are on sale; XRAI's founder began after watching his 96-year-old grandfather fail to follow talk at a family dinner. ([HearingTracker review, updated 8 June 2026](https://www.hearingtracker.com/resources/hear-with-your-eyes-five-ar-live-captioning-glasses))
- [verified] Captions on a phone require shifting attention away from the speaker. ([Jain et al., ASSETS 2018, parts read](https://soundability.eecs.umich.edu/img/portfolio/Jain_DHHMobileContexts_ASSETS18.pdf))
- [inference] No product or study was found that shows only the current topic or a short catch-up during a live conversation. (Two web searches in English)

**What exists or was tried.**

- [XRAI Glass (captions on glasses or phone)](https://apps.apple.com/us/app/xrai-glass/id6447922836): Shows every spoken word as subtitles; an assistant can summarise a conversation. *How it fared:* Alive, but 36 ratings on the US App Store after about four years, which I read as very little use.
- [Captioning glasses from Xander, LEION, AirCaps, Captify and Meta Ray-Ban Display](https://www.hearingtracker.com/resources/hear-with-your-eyes-five-ar-live-captioning-glasses): Live captions in the lens, $499 to $5,000. *How it fared:* On sale in 2026. I found no figures on use by people over 80.

**Why it is unmet.** Everything built gives every word. Captions pull the eyes away from the speaker, and a person of 88 at a dinner table cannot read a stream of text and watch faces at once. I found no product or study that gives only the topic or a one-line catch-up on request.

**What changed recently.** Speech recognition now separates speakers in noise, and a model can summarise the last minute of talk in a second or two.

**The best argument against.** It is a small step from the summary feature XRAI already has, so it may exist somewhere I did not find. Captioning glasses have sold poorly, which may mean the oldest will not wear any such device.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N165. Know who is in front of you

**The need.** To be told the name of the person approaching and how you know them, when sight no longer shows faces or memory no longer supplies names.

**Who has it.** People with macular degeneration and other central vision loss, and people with memory loss. I found no prevalence figure for the difficulty itself. This adds to N089 in the long list.

**What people do today.** They rely on voice, hairstyle or a companion, risk offending people by seeming to ignore them, and withdraw from social life.

**Evidence.**

- [verified] In interviews with 21 people with macular degeneration (mean age 83.5), patients described repeated failures to recognise who someone was, fear of offending by seeming to ignore people, and social withdrawal, even with mild vision loss. ([Lane et al. 2018, PLoS ONE, abstract and methods read](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6312296/))
- [verified] OrCam closed its glasses department in July 2024 to focus on hearing products. ([Ctech, 28 July 2024](https://www.calcalistech.com/ctechnews/article/hy0rv6qya))
- [reported] Meta plans a face-recognition feature called Name Tag for its glasses, and EssilorLuxottica sold more than seven million Meta glasses in 2025. ([MacRumors, 13 February 2026, citing the New York Times](https://www.macrumors.com/2026/02/13/meta-facial-recognition-smart-glasses/))

**What exists or was tried.**

- [OrCam MyEye](https://www.calcalistech.com/ctechnews/article/hy0rv6qya): A camera clipped to glasses that read text and recognised enrolled faces. *How it fared:* OrCam closed its glasses department in July 2024, in its third round of lay-offs that year, saying language models had made its low-vision products largely redundant.
- [Meta "Name Tag"](https://www.macrumors.com/2026/02/13/meta-facial-recognition-smart-glasses/): Planned face recognition on Ray-Ban Meta glasses, limited to people the wearer knows through Meta or who have public accounts. *How it fared:* Reported in February 2026 as planned for as soon as 2026; first meant for a conference for blind people, which did not happen. I did not confirm a release.
- [CrossSense](https://www.nesta.org.uk/blog/ai-smart-glasses-companion-winner-of-longitude-prize-on-dementia/): An assistant on smart glasses for people with dementia that identifies objects and guides daily tasks. *How it fared:* Won the £1 million Longitude Prize on Dementia in March 2026; due for public release in early 2027. The page does not say it recognises people.

**Why it is unmet.** A special device was costly and marked the wearer out. Recognising faces in public is also a privacy and legal risk, which is why Meta held back earlier.

**What changed recently.** Ordinary-looking camera glasses are now common (more than seven million Meta glasses reported sold in 2025), and recognition of a small set of faces enrolled by the family can run on the device.

**The best argument against.** Privacy law and public unease may block it, and Meta may ship it first. A family has to enrol the faces, which is a one-time setup someone must do.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N166. Hear speech at your own pace

**The need.** To have fast or mumbled speech slowed and made clear on the telephone, on television, in a voicemail or an announcement.

**Who has it.** Older listeners, who are said to lose more than younger ones when speech is fast. I did not manage to read a study that measures this, so I have no figure.

**What people do today.** They ask people to repeat themselves, turn the volume up, or give up on the call. In Japan they can buy a phone that slows the caller's voice.

**Evidence.**

- [verified] The Raku-Raku Smartphone me F-03K lists Yukkuri Voice, which slows the other person's speech so that fast talkers can be followed. ([Fujitsu product page, in Japanese](https://www.fmworld.net/product/phone/f-03k/telephone.html))
- [verified] The earlier Raku-Raku Phone Basic had a Slow Voice feature and belonged to a very successful line of phones for older people. ([TechRadar](https://www.techradar.com/news/world-of-tech/future-tech/phone-and-communications/mobile-phones/japan-s-phone-for-the-aged-slows-down-voices-154699))
- [verified] SoftBank's SoftVoice alters an angry caller's tone in real time while keeping the content, launched commercially on 2 February 2026. ([SoftBank News](https://www.softbank.jp/en/sbnews/entry/20260219_01))
- [reported] Older listeners understand fast speech less well than younger ones. (Search results for studies of time-compressed speech; no study read)

**What exists or was tried.**

- [Fujitsu Raku-Raku phones: Yukkuri Voice, Hakkiri Voice, Awaseru Voice](https://www.fmworld.net/product/phone/f-03k/telephone.html): Slows the other person's speech during a call, sharpens it in noise, and tunes it to the user's age. *How it fared:* On Japanese phones for older people since 2006 and still listed on a 2018 model. A search in English for the same outside Japan found only patents.

**Why it is unmet.** Outside Japan nobody appears to have carried it over. In a face-to-face conversation, slowing makes the sound fall behind the lips, which limits it to calls and broadcasts.

**What changed recently.** Speech can now be re-spoken in real time, not only stretched. SoftBank launched a system in February 2026 that changes the tone of a caller's voice while keeping the words; the same technique could re-speak a rushed or mumbled voice clearly.

**The best argument against.** It already exists in Japan, so it is not new. I could not verify how much it helps, and twenty years without spread may mean demand is weak.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N167. Be understood when your voice has grown weak, hoarse or slurred

**The need.** To be heard and understood, in person and on the telephone, when age or illness has made the voice quiet or unclear.

**Who has it.** About 18.8% of older adults have a voice disorder, and 33.0% of those in institutions, by a meta-analysis of 13 studies.

**What people do today.** They repeat themselves, let others speak for them, and go out less.

**Evidence.**

- [verified] Voice disorders affect an estimated 18.79% of older adults, 33.03% in institutions. ([Systematic review and meta-analysis, 2023, abstract only](https://pubmed.ncbi.nlm.nih.gov/37285381/))
- [verified] Among 134 Japanese adults aged 65 and over, those reporting both a voice problem and a hearing problem went out about one day a week less after a year. ([1-year longitudinal study, 2026, abstract only](https://pmc.ncbi.nlm.nih.gov/articles/PMC12981953/))
- [verified] Whispp moved from assistive technology to device licensing in July 2026. ([Tech Funding News, 7 July 2026](https://techfundingnews.com/whispp-raises-5m-pivot-device-licensing/))

**What exists or was tried.**

- [Whispp](https://techfundingnews.com/whispp-raises-5m-pivot-device-licensing/): An app that turned whispered or damaged speech into a clear voice during calls. *How it fared:* In July 2026 it raised €5 million to move from assistive technology to licensing its software to device makers, and said its assistive mission was "waiting for the right foundation".

**Why it is unmet.** Sold as an app to people with a diagnosis, the market seems to have been too small to carry a company. Nobody has offered it to the far larger number whose voice is simply old. That is my reading of the pivot.

**What changed recently.** Voice reconstruction now runs on the device in real time, and the one company that built it is licensing it to phone makers.

**The best argument against.** If phone makers build it in, there is nothing left to make. I did not check Voiceitt or Google's Project Relate, which may already serve this.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N168. Get a calm, true answer to the question you keep asking

**The need.** A person with dementia asks the same question again and again because the answer does not stay. They need a patient answer each time, and the worry behind it met.

**Who has it.** People with dementia, most of all in the mild stage. Among 1,707 people with dementia whose carers used an online symptom tracker, 47.3% had repeating chosen for tracking, and in 90.5% of those it was repeated questions.

**What people do today.** The family answers until worn down. Some use clocks that show the day, notes and whiteboards.

**Evidence.**

- [verified] Verbal repetition was the most common of 60 symptoms chosen for tracking (47.3% of 1,707), more common in mild dementia (57.2%); repeated questions made up 90.5% of it; 34.1% ranked it the most important symptom. The sample is carers who chose to use an online tracker. ([Reeve et al. 2017, International Psychogeriatrics, abstract and results read](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5426314/))
- [verified] Answering a repeated question with the same answer is not sufficient; carers should look for the underlying cause. ([Hamdy et al. 2018, abstract only](https://pmc.ncbi.nlm.nih.gov/articles/PMC5813854/))
- [verified] DementiaBuddy's MERI uses familiar voices, photographs and memories and classifies six emotional states. ([Cyprus Mail, 6 December 2026](https://cyprus-mail.com/2026/12/06/a-kinder-voice-the-cyprus-team-using-ai-to-support-those-with-dementia))

**What exists or was tried.**

- [DementiaBuddy (MERI), Cyprus](https://cyprus-mail.com/2026/12/06/a-kinder-voice-the-cyprus-team-using-ai-to-support-those-with-dementia): A voice that uses familiar voices, photographs and personal memories to reassure, and brings in a person when needed. *How it fared:* Described in the press in December 2026. I found no figures on use.
- [SPASCA, Singapore](https://research.a-star.edu.sg/articles/highlights/a-tireless-friend-in-dementia-care/): A research avatar built because repeated questions wear carers down. *How it fared:* A research project.
- KindredMind and MentiaCompanion: Appeared in search results as companions for people with dementia. *How it fared:* Not read; Product Hunt refused automated reading.

**Why it is unmet.** Until speech models could hold a gentle conversation and be given one person's facts, only a human could do this. Several small teams started in 2025 and 2026 and none is proven.

**What changed recently.** Voice models that can be given a person's own facts and speak in a familiar voice.

**The best argument against.** Clinicians say giving the same answer again is not enough, because the question usually stands for a worry. There are also ethical doubts about a machine speaking in a relative's voice to someone who cannot tell the difference.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N169. Go out knowing there is a seat and a toilet on the way

**The need.** Older people stay at home because they cannot be sure of a place to rest or a toilet on the way. They need a route they can trust before they set out.

**Who has it.** One in five people in the UK are said to go out less than they would like for fear of not finding a toilet, and 43% of those with a condition needing frequent visits. Of almost 600 older Londoners surveyed in 2022, nine in ten think about toilets before leaving home.

**What people do today.** They keep to routes they know, drink less, or do not go.

**Evidence.**

- [reported] Age UK London says one in five people do not leave home as much as they would like for fear of not finding a toilet (43% of those with relevant conditions), that nine in ten of almost 600 older Londoners consider toilets before leaving home, and that UK public toilets are down 19% since 2016. The one-in-five figure is from another body and I did not see the original. ([Age UK London, London Loos campaign](https://ageuk.org.uk/london/projects-campaigns/out-and-about/london-loos))
- [verified] Benches, transit and everyday amenities are one of three things that shape older people's walking routes; most studies are qualitative, which limits use in routing algorithms. ([Scoping review, 2025, parts read](https://dutpartnership.eu/sites/default/files/2025-10/Route%20choice%20to%20inform%20navigation%20system%20design%20and%20accessibility%20analysis%20for%20older%20pedestrians-%20a%20scoping%20review.pdf))

**What exists or was tried.**

- [Silver Ways (HeiGIT and partners)](https://heigit.org/?p=40855): A routing system for older walkers, built from mapping workshops in Mannheim, Uppsala and Kayseri. *How it fared:* A research project as of October 2025; no consumer product.
- Toilet-map apps: Maps of public toilets. *How it fared:* They exist; I did not check their coverage or use.

**Why it is unmet.** The data was missing. A scoping review found that what is known about older walkers' route choices is mostly qualitative and so is not built into routing software. Nobody had mapped benches, steps and open toilets street by street.

**What changed recently.** Software can now read street-level pictures and open map data to find benches, steps and toilets. That is my inference; I did not find it done.

**The best argument against.** Mapping apps could add a "benches and toilets" option at any time, and the real shortage is of toilets, not of knowledge about them.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N170. Get through a frightening night as a child

**The need.** A child lies awake afraid and often tells no one. They need something that helps them calm down that night.

**Who has it.** Most children. Of 176 Dutch schoolchildren aged 4 to 12, 73.3% reported night-time fears, and their parents greatly underestimated them.

**What people do today.** Night lights, audio players, calling a parent, or lying awake.

**Evidence.**

- [verified] 73.3% of 176 children aged 4 to 12 reported night-time fears; parents markedly underestimated them. ([Muris et al. 2001, abstract only](https://pubmed.ncbi.nlm.nih.gov/11125721/))
- [verified] A review of 29 treatment studies found night-time fears usually fell quickly after a few sessions of cognitive-behavioural techniques. ([Gordon et al. 2007, abstract only](https://pubmed.ncbi.nlm.nih.gov/16935400/))
- [reported] An Australian study found 64% of 8- to 16-year-olds had night-time fears and a third had told no one. ([Parenting Science, citing Gordon et al. 2007](https://parentingscience.com/nighttime-fears/))
- [verified] New York's five-year ban on toys with built-in chatbots takes effect on 22 February 2027. ([Malwarebytes, 26 November 2026](https://www.malwarebytes.com/blog/ai/2026/11/why-new-york-is-banning-ai-chatbot-toys))

**What exists or was tried.**

- Night lights and audio players: Light and recorded stories. *How it fared:* Common. My search for anything that responds to the child found only patents for night lights; the search was thin.
- [Toys with built-in chatbots](https://www.malwarebytes.com/blog/ai/2026/11/why-new-york-is-banning-ai-chatbot-toys): Talking plush toys and robots for children of 3 to 12. *How it fared:* Some gave unsafe or sexual answers in tests and one leaked about 50,000 chats. New York banned them for five years from 22 February 2027.

**Why it is unmet.** The known treatments are a few sessions with a therapist, which few children with ordinary fears ever get. A machine that talks to a child at night is the product the law is now turning against.

**What changed recently.** Voice software could teach the simple techniques that work (imagery, self-talk), but the legal climate for children's products worsened in 2026.

**The best argument against.** A frightened child should have a parent, not a device, and these fears are a normal part of growing up. Regulators are banning machines that talk to children.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N171. Arrange to see a friend without an adult doing it for you

**The need.** Children of 8 to 12 want to reach their friends and make their own plans to meet, and have no means of doing so that their parents accept.

**Who has it.** Of 522 US children aged 8 to 12 surveyed in March 2025, 61% had never made plans with friends without adults helping and 87% wished for more time with friends in person outside school.

**What people do today.** Parents arrange it by text among themselves, or the children meet online in games.

**Evidence.**

- [verified] 61% of 8- to 12-year-olds have not made plans with friends without adults helping; 87% wish for more in-person time with friends outside school; 72% would rather be together in person without screens. ([Harris Poll, 522 US children, March 2025](https://theharrispoll.com/briefs/what-children-are-saying-about-phones-freedom-and-friendship/))
- [reported] Tin Can launched in April 2025 at $100, sold "hundreds of thousands" by the end of 2025 and raised $12 million. ([Wikipedia, citing Bloomberg and GeekWire](https://en.wikipedia.org/wiki/Tin_Can_(phone)))

**What exists or was tried.**

- [Tin Can](https://en.wikipedia.org/wiki/Tin_Can_(phone)): A $100 telephone with no screen that calls approved numbers over Wi-Fi, launched in April 2025. *How it fared:* "Hundreds of thousands" reported sold by the end of 2025; raised $12 million in December 2025. US and Canada only.

**Why it is unmet.** The only tools were smartphones, which parents of this age group increasingly refuse, and the landline had gone.

**What changed recently.** Parents turned against smartphones for children, and a device maker brought the landline back.

**The best argument against.** Tin Can serves it, it is a device and not software alone, and it only works if the friend has one too. It does not pass the test of helping one person alone.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N172. Make a telephone call you dread

**The need.** Many teenagers and young adults avoid live telephone calls, and so put off appointments, jobs and complaints that need one.

**Who has it.** 23% of UK 18- to 34-year-olds say they never answer calls and 61% prefer a message. The figures are for young adults, not teenagers, and come from a comparison site's survey.

**What people do today.** They message, ask a parent to call, or go without. One UK college runs classes where students practise calling shops.

**Evidence.**

- [verified] 23% of UK 18- to 34-year-olds never pick up calls; 61% prefer to receive a message; 56% assume an unexpected call means bad news. ([Uswitch, 30 April 2024; sample size not seen](https://www.uswitch.com/media-centre/2024/04/Call-me-maybe-quarter-young-people-never-answer-phone/))
- [reported] A UK college runs sessions on phone confidence, and a travel firm says its young agents take fewer than half the calls of older ones. ([Fortune, 19 February 2025](https://fortune.com/2025/02/19/gen-z-is-afraid-of-talking-on-the-phone-college-launched-class-overcome-telephobia/))

**What exists or was tried.**

- [Phone-confidence classes at a UK college](https://fortune.com/2025/02/19/gen-z-is-afraid-of-talking-on-the-phone-college-launched-class-overcome-telephobia/): Role-play of calls and practice calls to shops and restaurants. *How it fared:* Reported in 2025; one college.

**Why it is unmet.** It was treated as a matter of manners, not a need. Practice needed another person to play the other side.

**What changed recently.** Voice assistants can now play the other side of a call for rehearsal, and some can place a call for the user. I did not check a product made for this.

**The best argument against.** General voice assistants may already cover it, and software that makes the call for you could deepen the avoidance. This is the weakest of the ten.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N173. New about N039: be talked through a machine or a screen

**The need.** Older people need someone patient to tell them what to press on a phone, a kiosk or a remote control, without a queue watching. This is N039 from the long list, with new evidence that a large company now serves most of it.

**Who has it.** In Seoul's 2023 survey, 59.6% of older kiosk users had had difficulty and only 19.1% of those aged 75 and over had ever used one. NTT Docomo's free smartphone classes passed 20 million attendances in July 2025.

**What people do today.** They ask family, go to classes in phone shops, pay more to use a counter, or give up.

**Evidence.**

- [verified] Among older people in Seoul, 59.6% had difficulty at kiosks; the top reason was being conscious of the person behind (53.6%); 19.1% of those aged 75 and over had ever used a kiosk. ([Seoul Digital Foundation 2023 survey of 5,500 adults, as reported by ZDNet Korea, in Korean](https://zdnet.co.kr/view/?no=20240613094051))
- [verified] Docomo smartphone classes passed 20 million cumulative attendances at the end of July 2025. ([NTT Docomo press release, in Japanese](https://www.docomo.ne.jp/binary/pdf/info/news_release/topics_250904_x0.pdf))
- [verified] Google launched Simple Guide for older people in Gemini Live in Japan on 6 October 2026. ([Google Japan blog, in Japanese](https://blog.google/intl/ja-jp/company-news/technology/simpleguide/))

**What exists or was tried.**

- [Google Simple Guide in Gemini Live (Japan)](https://blog.google/intl/ja-jp/company-news/technology/simpleguide/): The person shares the camera or screen and a voice explains how to work the phone, a remote control or a document, and reads small print. *How it fared:* Launched on 6 October 2026 on Android. Too new for figures on use.
- [Docomo smartphone classes](https://www.docomo.ne.jp/binary/pdf/info/news_release/topics_250904_x0.pdf): Free classes in phone shops since 2018, mainly for older people. *How it fared:* 20 million cumulative attendances by July 2025, which shows the size of the demand.

**Why it is unmet.** It needed a person at the shoulder. The part still open is the queue: the top reason older people in Seoul gave for trouble at kiosks was being conscious of the person behind them, not the machine.

**What changed recently.** Voice assistants that see the screen or the camera arrived in 2025, and Google packaged one for older people in October 2026.

**The best argument against.** Google now does it, free, on the phone the person already owns.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- PubMed and PubMed Central pages returned a browser check; I read those papers through Europe PMC or as abstracts only.
- Globes (first report of OrCam's closure), the Alzheimer's Society page on CrossSense and Product Hunt (KindredMind) refused automated reading.
- Tom's Guide and AARP pages on new products for older people returned only menus.
- I did not open the Japanese Cabinet Office white paper on older people's daily difficulties or the Chinese oldest-old survey (CLHLS).
- I found no survey asking people over 80 directly what they miss most.
- I did not manage to read a study of how much slowing speech helps older listeners.
- Chouinard 2007, Muris 2001, Gordon 2007, Hamdy 2018, the voice-disorder meta-analysis and the Japanese voice-and-hearing study were read as abstracts only.
- I did not check Voiceitt, Google Project Relate, KindredMind, MentiaCompanion or toilet-map apps.
- Reddit was not tried.

## Everyday life in Asia, from sources in its own languages

*Notes:* [research/asia-own-languages.md](research/asia-own-languages.md). *Sources read:* 53. *Languages searched:* Japanese, Chinese (simplified, one traditional-script source), Korean, Hindi, Indonesian, Vietnamese, Tagalog, Bengali, Urdu, English (two fact checks only).

I searched in Japanese, Chinese, Korean, Hindi, Indonesian, Vietnamese, Tagalog, Bengali and Urdu and read 53 pages; Pakistan, the Philippines and Vietnam stayed thin, and the evidence is surveys, company releases and news, not academic studies. The strongest new need is having a hard thing said for you: 16.6% of Japanese job-changers paid a resignation agency in 2023-24 (Mynavi), and I found no software that speaks to a person in your own life for you, but the largest agency's ex-president was convicted in August 2026 for unlicensed legal business, so there is a real legal limit. Dread of phone calls is large and rising (64.4% of Japanese office workers, 40.8% of Korean Gen Z), but it is being met right now: SK Telecom's A.ll has placed calls from the user's own number since 15 December 2026, and Meta, Google and Pine AI do the same in the US. Help at an unfamiliar screen also arrived in the last three months: Google's "Simple Guide" in Japan (6 October 2026) and Seoul's voice agent for nine apps (13 August 2026); I found nothing made for public kiosks. Two fresh failures matter for any candidate that acts for the user: the Doubao phone assistant shut its app-operating agent on 14 December 2026 after 155 apps refused it and China's ministry required apps to opt in, and Chinese AI glasses have high return rates and no function buyers say needs glasses. Getting back money from friends has had a request button in Korea since 2017 and the problem persists; indoor wayfinding was tried and failed and is being rebuilt in China (106 malls on Baidu and Huawei, November 2026); the daily "what to eat" choice is now handled in China by Meituan's agent, which reads the person's past orders so no record is kept by the person. On needs from round one, Korea's state already does much of N107/N116 (one application returns a dead person's accounts, debts, taxes, pension and land; 1.5 million users by 2023), N028/N030 (benefit alerts from state records, conversational since 23 December 2026) and N023 (on-device fraud warnings during a call, on by default on recent Samsung phones). The living-alone check-in (N047) went viral in China in January 2026 and by May had turned into a municipal service for old people, and Korea's AI check-in call has reached only 70,000 people in four years, so it looks like weak paying demand. India's Astrotalk (1,823 crore rupees revenue, 91% from per-minute consultations) is the largest proof I saw that people pay repeatedly for personal counsel about a decision, though it is plainly served. For A1 and the kiosk half of A3 my search for an existing product was short and should be repeated before either is called never done.

### N174. Have a hard thing said for me to someone in my own life

**The need.** People need to resign, refuse, ask or complain to a manager, landlord, relative or friend, and many cannot bring themselves to say it. In Asia they pay human stand-ins to say it for them.

**Who has it.** Japan: 16.6% of regular employees aged 20-59 who changed jobs in the year to mid-2024 used a paid resignation agency (18.6% of people in their twenties, 25.9% of sales staff); 23.2% of companies had someone leave through one in the first half of 2024. China: Xianyu says 40 million people a year buy a stand-in or skill service on its platform. The underlying need (dread of a confrontation) is general; I have numbers only for Japan.

**What people do today.** They put it off, stay in the job, pay a human agency (about 20,000 yen in Japan, from memory), or ask a relative to make the call.

**Evidence.**

- [verified] 16.6% of job-changers used a resignation agency; reasons: pressed to stay 40.7%, cannot say it myself 32.4%, expect trouble 23.7%. Survey 4-18 July 2024; the page did not show the sample size and I did not read the full tables. ([Mynavi Career Research Lab](https://career-research.mynavi.jp/reserch/20241003_86953/))
- [reported] 56 non-lawyer companies listed resignation agency as a business by May 2026, 32 of them founded in 2025. Momuri's ex-president was convicted on 28 Aug 2026 for paid referral of 174 clients to lawyers. 30.4% of companies said they would not deal with a non-lawyer agency. Non-lawyers may pass on the wish to resign but may not negotiate. ([J-CAST News citing Tokyo Shoko Research](https://www.j-cast.com/2026/09/03517649.html?p=all))
- [reported] Xianyu opened a 'service stand-in' channel in Dec 2026 with 800+ service types; 19 million providers, 40 million yearly buyers (platform figures). ([Hunan Daily](https://m.voc.com.cn/xhn/news/202612/34555228.html))
- [verified] A Japanese search for an AI resignation agency returned human agencies and one article openly labelled as fiction about an invented service. ([ITmedia AI+](https://www.itmedia.co.jp/aiplus/articles/2504/21/news129.html))
- [inference] The need is general and Japan only makes it visible because the service has a name, a price and a survey.

**What exists or was tried.**

- [Momuri and about 55 other Japanese resignation agencies (human)](https://www.j-cast.com/2026/09/03517649.html?p=all): Tells the employer on the client's behalf that the client is resigning. *How it fared:* Large uptake from 2022; arrest in Feb 2026 and conviction in Aug 2026 of the best-known operator; law firms now offer it at 19,800 yen; 30% of companies say they will not deal with non-lawyer agencies.
- [Pine AI, Meta Muse, Google Call for Me (US)](https://tech.ifeng.com/c/8yMWqoeZu0s): AI telephones companies to dispute bills, get refunds, book. *How it fared:* Live in late 2026, but aimed at companies, not at people in the user's own life.

**Why it is unmet.** Voice agents good enough to hold such a call are under two years old. There is also a good reason for caution: speaking for someone in a dispute is regulated legal work in Japan, the other side may refuse to deal with an agent, and resigning by machine is easy to regret.

**What changed recently.** Consumer voice agents that place real calls shipped in late 2026 (SK Telecom A.ll, Meta Muse, Google, Pine).

**The best argument against.** A chat assistant can already write the message, which may be most of the help. The human trade is hitting a legal wall that software would hit too. The numbers are from one country and one kind of conversation.

**The researcher's guess:** never done. **Help the same day without keeping a record:** yes.

### N175. Make and take telephone calls without dread

**The need.** A phone call demands an answer at once with no time to think. A large and growing share of working-age people dread making and receiving calls.

**Who has it.** Japan: 64.4% of 1,000 office workers with a landline are uneasy with the phone (57.8% in 2023); 72.5% of those in their thirties. Korea: 40.8% of 765 Gen Z respondents report call phobia (30.0% in 2022).

**What people do today.** They let it ring, text instead, ask someone else to call, or go without the booking or the answer.

**Evidence.**

- [verified] 64.4% uneasy with the phone, up from 57.8%; 56.1% find the ringing unpleasant, up from 44.8%; calls taken per person per day fell from 7.4 to 3.87; mistakes passing calls on 27.6%, up from 17.3%. Internet survey 17-19 June 2026 by a company that sells AI answering. ([Softsu press release](https://prtimes.jp/main/html/rd/p/000000106.000028096.html))
- [reported] 40.8% of 765 Korean Gen Z had call-phobia symptoms in 2024 (30.0% in 2022, 35.7% in 2023); main reason is having to answer at once. ([Asia Business Daily citing Yonhap and Albacheonguk](https://view.asiae.co.kr/en/article/2026061108561321682))
- [verified] SK Telecom's A.ll, launched 15 Dec 2026, calls from the user's own number after the user approves the person and the purpose, and reports back in the app; limited to matters needing no identity check. ([ZDNet Korea](https://zdnet.co.kr/view?no=20261214115024))
- [verified] LINE Yahoo sells an AI that answers restaurants' phones in Japan from 22 Oct 2026, 10,000 yen a month. ([Impress Watch](https://www.watch.impress.co.jp/docs/news/2150496.html))
- [reported] Some shop staff hang up when they hear an AI voice (Meta Muse, Nov 2026). ([IT Home via Phoenix](https://tech.ifeng.com/c/8y3R9ly8xnl))

**What exists or was tried.**

- [SK Telecom A.ll (Korea)](https://zdnet.co.kr/view?no=20261214115024): Places calls for the user from the user's number. *How it fared:* Launched 15 Dec 2026 to SK Telecom customers; too new to judge.
- [Meta Muse, Google Call for Me, Genspark, Pine AI](https://tech.ifeng.com/c/8y3R9ly8xnl): Place calls to businesses. *How it fared:* Live in 2026; some calls are hung up on.

**Why it is unmet.** Mostly met for outgoing errands since late 2026. The call you must take yourself (an unknown number, a manager, a work call to pass on correctly) is not helped.

**What changed recently.** Real-time voice models; carriers and phone makers shipping call agents in 2026.

**The best argument against.** It exists now from very large companies, and the Japanese survey was run by a seller of AI answering.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N176. Get through an unfamiliar machine or screen while standing in front of it

**The need.** Kiosks, table tablets, hospital check-in machines, self-checkouts and booking apps each work differently. People freeze with a queue behind them, give up, or ring a son or daughter, who becomes the family help desk.

**Who has it.** Korea: kiosks rose from 210,033 (2021) to 536,602 (2023); about 18% of older people can order at one, under 10% of those 75 and over; 96% of people aged 60+ use a smartphone yet still ask children to book trains and clinics. Japan: 39.3% of 1,200 people value ordering 'without hurry' on their own phone, highest (45.0%) among people in their twenties.

**What people do today.** Ask staff or a volunteer, ask a child by phone, attend a kiosk class, avoid the shop, or (one Japanese man) memorise barcode positions so staff will not come over.

**Evidence.**

- [reported] Kiosk counts 2021 and 2023; 18% of older people can order or check in at a kiosk (2023 national survey of older people). ([Kuki News](https://v.daum.net/v/20251202060313356))
- [reported] 96% of people 60+ use a smartphone (Gallup Korea 2026, 1,700 people), but bookings go through their children. ([Financial News](https://www.fnnews.com/news/202607141416401654))
- [verified] Seoul AI Foundation released a voice agent on 13 Aug 2026 that operates nine apps for older and disabled people. ([Seoul city media hub](https://mediahub.seoul.go.kr/archives/2019253))
- [verified] Google began rolling out 'Simple Guide' in Gemini Live in Japan on 6 Oct 2026: share the camera or screen and it talks the person through operating an app or reads small print. ([Google Japan blog](https://blog.google/intl/ja-jp/company-news/technology/simpleguide/))
- [reported] Doubao phone assistant shut its system-level agent on 14 Dec 2026; 155 apps refused to be operated; the ministry ruled in Nov 2026 that apps must opt in. ([Woshipm](https://www.woshipm.com/it/6510932.html))
- [reported] 39.3% name 'order without hurry' as a benefit of mobile ordering; 45.0% of people in their twenties (STORES, Oct 2024). ([Netshop Tantousha Forum](https://netshop.impress.co.jp/node/13754))
- [inference] I found no product made for the public-kiosk moment (one Korean search).

**What exists or was tried.**

- [Google Gemini Live 'Simple Guide' (Japan)](https://blog.google/intl/ja-jp/company-news/technology/simpleguide/): Guides the person's own hand by voice from a shared camera or screen. *How it fared:* Rolling out since Oct 2026; no usage figures found.
- [Malhamyeon Cheokcheok (Seoul AI Foundation)](https://mediahub.seoul.go.kr/archives/2019253): Voice agent that operates nine apps. *How it fared:* Released Aug 2026; public project; no usage figures found.
- [Doubao phone assistant (ByteDance and ZTE)](https://www.woshipm.com/it/6510932.html): Operated any app by simulated taps. *How it fared:* Launched Dec 2025, blocked by major apps, shut down 14 Dec 2026.

**Why it is unmet.** Until 2025 no software could look at an arbitrary screen and explain it aloud in real time. Software that presses the buttons itself is being blocked by app owners and by regulation.

**What changed recently.** Live camera and screen understanding in consumer assistants (2025-26).

**The best argument against.** Google shipped the phone-screen half ten weeks ago. The kiosk half may be a use of the same feature, not a product.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N177. Get back money a friend, relative or colleague owes me without spoiling things

**The need.** Small sums fronted for meals, gifts and trips do not come back, and people would sooner lose the money than ask.

**Who has it.** Korea: 75% of 1,376 office workers had money a colleague had not returned; 56.1% just wait. Japan: 28.6% of 500 lenders were not repaid in full. US: 76% of Gen Z fronted a cost and were not repaid (Zelle 2026, reported at second hand).

**What people do today.** Wait, hint, write it off, or look up polite wording.

**Evidence.**

- [verified] 75% of 1,376 had unreturned money from a colleague; meals 36.9%; 30.7% owed 100,000 won or more; 56.1% simply wait; survey run with Kakao Pay to launch its request feature. ([Kakao press release, 2017](https://www.kakaocorp.com/page/detail/8331))
- [reported] Of 500 people who had lent money, 47.4% lent to a friend; 11.8% were partly repaid and 16.8% not at all. ([Financial Field](https://financial-field.com/living/entry-111353))
- [reported] Zelle 2026 report: 76% of Gen Z fronted costs and were not repaid; 33% find asking stressful. ([UDN quoting New York Post](https://udn.com/news/story/6812/9644242))
- [verified] Indonesian advice articles on asking politely exist because people feel 'sungkan'. ([Medcom.id](https://www.medcom.id/ekonomi/bisnis/JKR2dG8K-bingung-nagih-utang-ini-contoh-kalimat-sopan-yang-tetap-efektif))

**What exists or was tried.**

- [Kakao Pay 'jjoreugi' request card and settle-up](https://www.kakaocorp.com/page/detail/8331): Sends a request for a named amount into the chat with a cute card. *How it fared:* In place since 2017; no usage figure found.
- Venmo and Zelle requests (US): Request button. *How it fared:* Widely used, yet Zelle's own 2026 report shows the problem persists.

**Why it is unmet.** The button exists. The hard part is that the request visibly comes from the lender.

**What changed recently.** Payment apps already hold who paid for whom, so no record need be kept, and an agent could ask in a neutral voice.

**The best argument against.** Request buttons have existed for nine years and are plainly not enough, which may mean the obstacle is social and software cannot move it.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N178. Find the way inside a large building, and find the parked car

**The need.** Stations, hospitals, malls and car parks are where maps stop working, and people lose time and miss appointments.

**Who has it.** Japan: 51.4% of 615 readers of a transport site had got lost in Shinjuku station, and 46.5% even of those who do not think they get lost easily (self-selected poll, 2019). I found no national survey.

**What people do today.** Follow signs, ask staff or strangers, photograph the parking bay, allow extra time.

**Evidence.**

- [verified] 51.4% of 615 had got lost in Shinjuku station. ([Norimono News](https://trafficnews.jp/post/92317))
- [verified] In 2017 NTT Data wrote that no indoor navigation app exists because Wi-Fi, beacons, dead reckoning and image matching each fail on accuracy, cost or equipment. ([NTT Data](https://www.nttdata.com/jp/ja/trends/data-insight/2017/0706))
- [reported] Baidu Maps indoor navigation launched on Huawei phones on 7 Nov 2026 in 22 cities and 106 malls; Huawei claims indoor positioning in 17,000 buildings and shop-level navigation in 260+ malls. ([IT Home](https://ithome.com/1/023/790.htm))
- [verified] One Shanghai hospital's AI companion opens an AR route to the consulting room; other big hospitals do not; a relative still could not read the waiting screen. ([Huxiu / IT Times](https://m.huxiu.com/article/4859981.html))
- [verified] Baidu Maps offered parking-bay navigation, reverse car finding and indoor AR in malls from 2022. ([China News Service via Sina](https://t.cj.sina.com.cn/articles/view/1784473157/6a5ce64502002ht9h))

**What exists or was tried.**

- [Beacon, Wi-Fi and magnetic indoor positioning (many firms, 2010s)](https://www.nttdata.com/jp/ja/trends/data-insight/2017/0706): Blue dot indoors. *How it fared:* Never became general; each building must be fitted and mapped.
- [Baidu Maps and Huawei indoor navigation (China)](https://ithome.com/1/023/790.htm): Shop-level and parking-bay navigation. *How it fared:* Alive and growing but a patchwork: 106 malls at launch in Nov 2026.

**Why it is unmet.** Coverage depends on each building owner mapping and equipping the building.

**What changed recently.** A camera with a vision model can read the signs already on the walls, which needs nothing from the building (my inference). Phone positioning indoors also improved in 2026.

**The best argument against.** Chinese map companies are rebuilding it now with better positioning, and the size of the need rests on one self-selected poll.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N179. Decide what to eat or cook today

**The need.** The choice comes round one to three times a day and wears people down more than the cooking.

**Who has it.** Japan: of 1,293 married working people who make their own meals, 58.8% feel poor at cooking and the most stressful part is thinking up the daily menu (27.2%, first of all items). No national figure found for China or Korea.

**What people do today.** Repeat a small set of dishes, scroll recipe sites, ask the family, order in.

**Evidence.**

- [verified] Thinking up the daily menu is the top stress in meal preparation (27.2%), ahead of clearing up (14.7%). Internet survey, Jan 2024, by a meal-delivery guide. ([Nile Inc. press release](https://zaikei.co.jp/releases/2342884/))
- [reported] Meituan's Xiaomei agent, rebuilt Dec 2026, reads the user's past orders with consent and proposes and places orders that match taste, price and habit from first use. ([Photon Planet via Sina](https://finance.sina.cn/stock/jdts/2026-12-21/detail-inkewuys8592638.d.html))
- [verified] me:new writes a week's menu and shopping list for a family; reviewer found instructions thin. ([Business Insider Japan](https://www.businessinsider.jp/post-280337))

**What exists or was tried.**

- [me:new and other Japanese menu apps](https://www.businessinsider.jp/post-280337): Generates weekly menus from stated family and tastes. *How it fared:* Exist for years; the complaint remains the top one in surveys.
- [Meituan Xiaomei (China)](https://t.cj.sina.com.cn/articles/view/5927375974/1614c946600101fsyw): Chooses and orders meals from the person's own order history. *How it fared:* Public test Sept 2025, personal-agent version Dec 2026; too new to judge.

**Why it is unmet.** Menu apps start from nothing and ask the person to tell them everything. The record of what a person actually eats sits with delivery and grocery platforms, which keep it to themselves.

**What changed recently.** Platforms are putting agents on top of their own order history (China, 2025-26).

**The best argument against.** It is a planner in a crowded field, and the one version that needs no record belongs to the platform that holds the data.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N180. Be noticed quickly if something happens when I live alone (new facts on N047)

**The need.** People living alone fear that nobody would know for days if they fell ill or died.

**Who has it.** One-person households (N047). The Chinese app's makers aimed at young people living alone in big cities; the Korean service reaches old people through local governments.

**What people do today.** Daily messages to family, municipal emergency buttons, or nothing.

**Evidence.**

- [reported] The Chinese check-in app 'Sileme' spread nationwide, was renamed Demumu in Jan 2026, and by May 2026 had become a check-in platform for old people on trial in one Hangzhou district with a physical button and neighbourhood staff; the report says a commercial path is hard. ([Red Star News via Tencent News](https://news.qq.com/rain/a/20260525A02AG100))
- [reported] Naver CareCall, an AI that phones old people living alone, is used by about 170 Korean local governments and has reached 70,000 people in total since 2021; Izumo city in Japan adopted it in 2026. ([Newsis citing Naver Cloud](https://www.newsis.com/view/NISX20261222_0003918625))

**What exists or was tried.**

- [Sileme / Demumu / Zaime Zaime (China)](https://news.qq.com/rain/a/20260525A02AG100): Daily check-in; alerts a contact after missed days. *How it fared:* Viral in Jan 2026, removed from the store for a time, turned into a municipal service for the old by May 2026.
- [Naver CareCall (Korea)](https://www.newsis.com/view/NISX20261222_0003918625): AI telephone check-in call. *How it fared:* Paid for by local governments; 70,000 cumulative recipients in four years.

**Why it is unmet.** The feeling is strong but the person does not pay; the payer turns out to be a local government, and reach stays small.

**What changed recently.** A phone can now check in without the person doing anything (the Chinese version calls it 'sensing-free' check-in).

**The best argument against.** By the plan's own fourth lesson this is 'exists, with little use after years', which signals weak demand.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N181. Read what the doctor wrote on a handwritten prescription (new facts on N072 and N032)

**The need.** In South Asia most prescriptions are handwritten and patients, and sometimes pharmacists, cannot read the medicine name or dose.

**Who has it.** Patients in India, Bangladesh and Pakistan, well over a billion people. Not the world's majority, because other countries print prescriptions.

**What people do today.** Carry the paper from pharmacy to pharmacy until someone can read it.

**Evidence.**

- [verified] Punjab and Haryana High Court (Aug 2025) held a legible prescription to be part of the right to health. ([Law Trend (Hindi)](https://lawtrend.in/?p=315051))
- [verified] Bangladesh High Court ordered legible prescriptions in Jan 2017; a 2025 report says the rule is widely ignored and describes a patient going from pharmacy to pharmacy. ([Risingbd (Bengali)](https://www.risingbd.com/amp/news/627869))
- [verified] Google showed a research prototype in India in Dec 2022 that highlights medicines in a photographed prescription; TechCrunch says many firms had tried with little to no success. ([TechCrunch](https://techcrunch.com/2022/12/18/google-can-now-decode-doctors-bad-handwriting))
- [inference] I did not find what became of Google's prototype.

**What exists or was tried.**

- [Google Lens prescription prototype (India, Dec 2022)](https://techcrunch.com/2022/12/18/google-can-now-decode-doctors-bad-handwriting): Detected and highlighted medicine names in a photo of a prescription. *How it fared:* Shown as a prototype 'not ready for the public'; I found no launch.

**Why it is unmet.** A wrong reading of a drug or dose can kill, so no company will promise it.

**What changed recently.** Vision models read handwriting far better than in 2022, and Google's Japanese 'Simple Guide' (Oct 2026) reads prescription small print aloud, with a disclaimer.

**The best argument against.** The safety risk is a good reason not to build it, and the fix is printed prescriptions, which courts are already ordering.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N182. Round-one needs that Asia already meets (N107, N116, N028, N030, N023, N068)

**The need.** Several needs that an English search would call unmet are met in Korea, Japan or China by the state or a large company. They should not be chosen as 'never done'.

**Who has it.** Korea: 1.5 million users of the one-stop inheritance lookup from 2015 to 2023. Japan: Ubie claimed 10 million users a month in May 2024.

**What people do today.** Use these services where they exist.

**Evidence.**

- [reported] Korea's Safe Inheritance One-Stop Service: one application within a year of a death returns the dead person's financial accounts, taxes, pension, land, buildings and prepaid funeral plans; about 1.5 million users 2015-2023. ([Bravo My Life citing three ministries](https://bravo.etoday.co.kr/view/atc_view/15983))
- [verified] From 23 Dec 2026 Korea's Government24 AI secretary answers 'what benefits can I or my parents get' from state records, issues ten certificates on request, in six languages. ([Kyunghyang Shinmun](https://khan.co.kr/article/202612221600001))
- [reported] Samsung phones in Korea warn of suspected voice phishing during a call, on-device and on by default on recent models; KT says its app prevented about 3,000 frauds in 46.8 million calls in 2025. ([Byline Network citing the ministry](https://byline.network/2026/02/12-535/))
- [reported] Ubie asks about 20 questions and names likely conditions and nearby clinics; 10 million monthly users (company claim, May 2024). ([Walkerplus interview](https://www.walkerplus.com/article/1201955/))
- [verified] KakaoTalk summarises unread group chat: experiment from Dec 2023, a normal button in every room from July 2026. ([Kakao press release](https://www.kakaocorp.com/page/detail/12082?lang=KOR))

**Why it is unmet.** Met where the state holds joined-up records on every resident and offers them back. Elsewhere it is unmet because no single body holds the records, not because nobody thought of it.

**The best argument against.** These are services of a state or a platform that owns the data; a one-person app cannot copy them without that data.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- Blocked or broken: webtan.impress.co.jp report of the Softsu survey (read the company release instead), nhadautu.vn, news1.kr, 36kr.com, newsclick.in, ditoday.com, atsoho.com, one removed livedoor page, one korea.kr page that timed out
- Reddit, Product Hunt and the GitHub API were not tried
- Urdu search returned only questionnaires and training guides; Tagalog search returned English-language Philippine pages that I did not open; Hindi results were mostly English-language Indian pages, so Pakistan, the Philippines and Vietnam are thin
- No national survey found for getting lost indoors, for the daily meal decision in China or Korea, or for money owed by friends in China or India
- No app-store reviews or download figures checked for any product
- No academic study read in full; evidence is surveys, company releases and news, and several surveys were run by a company with something to sell
- Sample size of the Mynavi resignation-agency survey was not on the page I read
- What became of Google's 2022 prescription-reading prototype
- For A1 and the kiosk half of A3 the search for an existing product was only one or two queries, so 'never done' is not yet proven

## Everyday life in Africa, Latin America and the Middle East

*Notes:* [research/africa-latam-mideast.md](research/africa-latam-mideast.md). *Sources read:* 53. *Languages searched:* Spanish, Portuguese, Arabic, French, Swahili, Turkish, Hausa, Persian, English.

I searched in Spanish, Portuguese, Arabic, French, Swahili, Turkish, Hausa, Persian and English, read 53 sources, and hand back ten needs; nothing was committed or pushed. The one I would look at first is a spoken, own-language coach for the first minutes after an injury: Saudi surveys show most people, including health workers, put honey or toothpaste on a burn, and in Uganda there was no working emergency number to talk a bystander through it. The second is an agent that asks around for you (which pharmacy or shop has the scarce thing today); Google does this by phone call in the United States only, and Zapia is starting it in Latin America. Three attempts died or stalled for reasons worth knowing: WhereIsMyTransport (informal transit, $27 million raised, closed October 2023), Google's Datally (removed 2019), and voice-only assistants for small traders in Nairobi. Four needs that an English search would call unmet are already served locally: fatwa phone lines answering thousands of private questions a day in Turkey and about 960,000 a year in Egypt, Paraná's price app fed by tax invoices, Brazil's one-step lock for a snatched phone, and Nigerian locked-savings apps. Two facts constrain anything built for these regions: 67% of 1,997 Latin American mobile plans zero-rate an app such as WhatsApp, and since 15 January 2026 WhatsApp bars general-purpose AI assistants, so a new assistant must live in its own app on paid data. Speech technology moved in 2026 (Gemini live translation in 70 languages with code-switching, Swahili in Google Meet), but Hausa, Yoruba and Zulu are still missing from the shipped lists I saw. The weakest entries are account and number recovery, where I found no survey counting the problem, and informal transit, where I found nothing that has changed since the failure. A lead on searching old voice notes did not hold up and is left out. Two bargaining experiments were read as abstracts only and the Inter-American Development Bank red-tape study as a press release only.

### N183. Be talked through the first minutes of an injury, by voice, in your own language

**The need.** When a child is scalded or someone is cut, choking or bitten, people need to be told right then what to do and what not to put on it. Where there is no emergency dispatcher on the phone, folk remedies fill the gap.

**Who has it.** Every household; sharpest where no dispatcher exists. In a Saudi nationwide online survey of 2,758 people, 77.4% knew of or used traditional burn remedies, and among those with a burn history who applied water only 5.8% cooled it for more than 15 minutes. In Uganda bystanders and traffic police were first responders in over 90% of emergencies.

**What people do today.** Treat it themselves from memory, family advice or social media; most never reach a clinic. In rich countries the emergency call-taker gives spoken instructions.

**Evidence.**

- [verified] Saudi nationwide internet survey, n=2,758: of 1,550 with a burn history 63.9% applied water, and of those only 5.8% for more than 15 minutes; 77.4% of respondents knew of or used traditional remedies, honey chosen by 69.9% and toothpaste by 53.7% of them; 51.1% were university graduates. Self-selected sample; measures reported practice. ([Kattan et al., Burns & Trauma 2016 (read in full on PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5094133/))
- [verified] Of 1,438 Saudi health-care workers and medical students, 65.4% would apply a traditional remedy to a burn, 66.8% knew cool water was the first step and 82.3% wrongly thought antibiotics help. ([PMC7586629](https://pmc.ncbi.nlm.nih.gov/articles/PMC7586629))
- [verified] Of 461 people in Al-Ahsa who dealt with a burn in five years, 63% treated themselves, 75.1% never went to hospital, and the main source of self-treatment information was the internet and social media. ([Clin Pract 2022](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8870400/))
- [verified] Uganda had no functional toll-free emergency number at the time of a national survey; traffic police and bystanders were first responders in more than 90% of emergency cases. ([BMC Health Services Research 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7346654))
- [verified] GPT-4o and Claude 3.5 scored perfectly on recognising and triaging five written first-aid vignettes; GPT-4o left out naloxone for opioid overdose. English text only, no real users, no speech. ([Cureus 2025](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12597125/))
- [verified] The same folk remedies (egg, margarine, honey, toothpaste) are listed in a Chilean review of the Latin American literature; I read only the matching passages. ([Confluencia, Universidad del Desarrollo](https://revistas.udd.cl/index.php/confluencia/article/download/471/433/902))
- [inference] A frightened person does not type a question; the value is in a hands-free voice that asks what happened and leads, which is what a dispatcher does.

**What exists or was tried.**

- [First Aid - IFRC (Red Cross and Red Crescent app)](https://apps.apple.com/us/app/first-aid-ifrc/id1312876691): Topic-by-topic first aid to read, in English and 26 more languages. *How it fared:* 29 ratings on the US App Store; no download figure found. It has to be read and navigated during the emergency.
- [ChatCPR and AI AR-glasses first-aid prototypes](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12382044/): Research prototypes coaching CPR or first aid by voice or glasses. *How it fared:* Proof of concept only (ChatCPR known to me from a search-result title, May 2026); no shipped product found.
- General voice assistants (Gemini Live, ChatGPT voice): Will answer a first-aid question if asked. *How it fared:* Not built to lead an emergency, and not available in Hausa, Yoruba or Zulu on the lists I saw.

**Why it is unmet.** Until 2025 no system could hold a spoken, real-time conversation in these languages. Liability also keeps health bodies to static text. I did not do an exhaustive product search, so 'never done' is not proven.

**What changed recently.** Real-time speech models in 70 languages that cope with code-switching (Google, 2026); published evidence that current models recognise and triage first-aid cases correctly; 11,000 hours of open African-language speech (WAXAL, February 2026).

**The best argument against.** A wrong instruction in an emergency can kill, and the builder carries that. A general assistant may already be good enough once it speaks the language, leaving no room for a product. Injuries are rare events for any one person, so the app is not opened often and may not be on the phone when needed.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** yes.

### N184. Have someone ask around for you: who nearby has it today, and is the trip worth making

**The need.** People need to know which pharmacy, shop or office actually has the thing or can do the thing today, before they spend hours and fares going from one to the next. The places can be reached by phone or WhatsApp but publish no stock.

**Who has it.** Anyone hunting a scarce medicine, part or service; in Latin America a single government transaction takes 5.4 hours on average and 25% need three or more interactions. Everyone, in a weaker form, wherever shops do not publish stock.

**What people do today.** Walk or ride from shop to shop, phone around, or post a plea in a neighbourhood WhatsApp or Facebook group and wait.

**Evidence.**

- [verified] In Egypt people 'often spend hours visiting multiple pharmacies' for missing medicines; the drug authority runs a free site and hotline 15301 that replies by SMS with where a drug is available. ([Cairo 360](https://www.cairo360.com/?p=1806177))
- [verified] Spain's FarmaHelp lets a pharmacist ask nearby pharmacies for a medicine in short supply; it grew from 5,000 to over 10,000 pharmacies in 2023 and located almost 50,000 medicines that year. ([Consejo General de Farmacéuticos](https://www.farmaceuticos.com/revista/tu-consejo-informa/farmahelp-cuenta-ya-con-mas-de-10-000-farmacias-que-ayudan-a-los-pacientes-a-localizar-sus-medicamentos-en-falta/))
- [verified] Latin America and the Caribbean: a government transaction takes 5.4 hours on average, only half are settled in one interaction, 25% take three or more, and 40% failed at their last online attempt. Press release read, not the full study. ([Inter-American Development Bank, El fin del trámite eterno](https://www.iadb.org/es/noticias/digitalizacion-de-los-tramites-reduciria-la-corrupcion-y-los-costos-de-la-burocracia-en))
- [inference] I found no equivalent of AI calling or messaging businesses on a person's behalf for Arabic, French-speaking Africa, Swahili or Hausa.

**What exists or was tried.**

- [Google 'Ask for me' / 'Have AI check pricing'](https://techcrunch.com/2025/07/16/google-rolls-out-ai-powered-business-calling-feature-brings-gemini-2-5-pro-to-ai-mode): AI phones local businesses and reports availability and prices. *How it fared:* Rolled out to all US Search users on 16 July 2025; the article names no other country.
- [Zapia (Uruguay)](https://startups.com.br/negocios/inteligencia-artificial/como-esta-a-zapia-depois-das-mudancas-nas-regras-do-whatsapp/): Assistant born inside WhatsApp; the 2026 version can ask suppliers for a product or service on the user's behalf. *How it fared:* Says over 8 million users, 30% in Brazil; pushed out of WhatsApp in January 2026 and now runs only in its own app.
- [Egyptian Drug Authority medicine finder](https://www.cairo360.com/?p=1806177): State lookup of where a missing medicine is in stock. *How it fared:* Running; no usage figure found.

**Why it is unmet.** Small shops have no online stock, so only asking works, and until 2025 software could not hold a phone call or a chat with a shopkeeper. Where it exists it is English and US-only.

**What changed recently.** Voice agents that can phone a business (Google, 2025) and agents that message suppliers (Zapia, 2026).

**The best argument against.** It exists already in the United States and Google can extend it. Shopkeepers may ignore or resent machine callers. WhatsApp's January 2026 rule keeps third-party general assistants off the channel shops actually use.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N185. A reader and a scribe for people who do not read, in the mixed language they actually speak

**The need.** People who read poorly, or not in the official language, need letters and messages read to them and need their own complaint, application or reply written from what they say. This sharpens N032 and N039: the writing half is paid for today, and the block is the spoken language, not the reading.

**Who has it.** Adults with low literacy and speakers of languages that offices do not use; the long list already cites the global counts. Paid scribes still work outside ministries in Rabat and courts in Adana.

**What people do today.** Pay a scribe, ask a child, a shopkeeper or a mobile money agent, or send voice notes and avoid text altogether.

**Evidence.**

- [verified] About thirty public scribes work at Bab el-Had in Rabat for people who come from across Morocco; one charged 60 dirhams for a complaint to the justice ministry; only one in a row of eight used a computer. ([Al Jazeera (Arabic), January 2022](https://www.ajnet.me/misc/2022/1/17/على-رصيفي-العصر-والشارع-كتاب-عموميون))
- [verified] Petition writers outside Adana's courthouse still type petitions from 100 lira; one says a court clerk may reject an AI-written petition the citizen cannot explain. ([Gazete Vatan (Turkish), August 2024](https://www.gazetevatan.com/galeri/adanada-yok-olmaya-yuz-tutmus-meslegin-son-temsilcileri-yapay-zekaya-meydan-okuyor-2168036))
- [verified] A voice business assistant placed in seven small Nairobi businesses failed: speaking sales aloud before customers was awkward, recognition broke in noise and mixed languages, and the model did not know local usage such as 'bob'. ([ICTworks on the Dukawalla study (secondary summary; original paper not read)](https://www.ictworks.org/why-voice-only-interfaces-are-failing-small-businesses-in-lmics/))
- [verified] WhatsApp's own voice-note transcription on Android covers Arabic, Spanish, Hindi, Portuguese, Russian and, newly, variants of English, German, French, Italian and Japanese. No African language. ([WABetaInfo, 2026](https://wabetainfo.com/whatsapp-is-rolling-out-new-languages-for-voice-transcriptions/))
- [verified] New internet users needed help 75% of the time, most often with transactions and accounts; 78% of the teaching they got was rote (73 users, 2,500+ logged moments). ([Google Next Billion Users study](https://services.google.com/fh/files/misc/informal_teachers_pivotal_role_new_internet_users.pdf))
- [verified] Senegalese farmers who do not read use WhatsApp voice notes in groups reaching about 15,000 people. ([Next Nature, 2023](https://nextnature.org/en/magazine/story/2023/whatsapp-voice-notes-revolutionize-senegal-s-agricultural-landscape))

**What exists or was tried.**

- [Voice lines and voice bots for low-literacy users (Viamo, Dukawalla and others)](https://www.ictworks.org/why-voice-only-interfaces-are-failing-small-businesses-in-lmics/): Spoken menus and assistants in local languages. *How it fared:* Dukawalla failed in the field for social, noise and language reasons. I could not open the GSMA and Viamo report, so Viamo's reach is not verified.
- [LuzIA and Zapia in WhatsApp](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform): Transcribed voice notes and answered questions inside WhatsApp. *How it fared:* Barred from WhatsApp from 15 January 2026; Zapia moved to its own app.
- [Meta AI and Gemini](https://tech-ish.com/2026/10/23/google-meets-spoken-translation-now-covers-63-languages-including-swahili/): General assistants with voice. *How it fared:* Swahili and Amharic arrived in Google's spoken translation in 2026; Hausa, Yoruba, Kikuyu, Luo and Zulu are not on the list.

**Why it is unmet.** The technology was not ready: recognisers assumed one language at a time and did not know local speech. Official offices also distrust machine-written papers.

**What changed recently.** Google reports real-time speech in 70 languages that handles code-switching (2026); WAXAL released 11,000 hours of speech in 21 Sub-Saharan languages (February 2026).

**The best argument against.** The general assistants will absorb this as their language lists grow, and Meta controls the one channel these users have free data for. Using a voice tool in public is socially awkward, as Dukawalla showed. The need is already in the long list as N032 and N039.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N186. Take a private question of conscience or a worry to someone trusted and get an answer within a minute

**The need.** People want to ask a trusted authority a private question about what is right or allowed in their own situation, and hear an answer straight away. In Turkey and Egypt this is a free public service used at great scale; elsewhere it mostly does not exist.

**Who has it.** Turkey's line takes 4,000 to 6,000 questions on an ordinary day and over 16,000 to 18,000 a day in Ramadan. Egypt's Dar al-Ifta recorded 959,459 fatwas in 2025.

**What people do today.** Phone the fatwa line, ask through e-government or the mufti's app, or open a fortune app. Outside these cultures: friends, forums, or nobody.

**Evidence.**

- [verified] Diyanet's Alo 190 line: 4,000 to 5,000 questions a day normally, over 18,000 a day in Ramadan, record 19,208 on 3 March 2025; callers connected in about 30 seconds on average. ([NTV (Turkish), 8 March 2025](https://www.ntv.com.tr/turkiye/alo-fetva-hattina-rekor-cagri,8D8vC5pghUi3NGEjfKNwHg))
- [verified] In 2026 the line had 350 counsellors (130 women); an AI tool retrieves the council's existing ruling for the counsellor, who relays it to the caller. ([Daily Sabah, 26 February 2026](https://www.dailysabah.com/turkiye/turkiyes-fatwa-line-answers-16000-daily-queries-during-ramadan/news/amp))
- [verified] Dar al-Ifta in 2025: 959,459 fatwas, of which 383,494 by internet, 315,048 by live telephone and 130,810 by recorded telephone; family questions led. ([Dar al-Ifta year-end statement (Arabic)](https://www.dar-alifta.org/ar/Articles/Details/10857/))
- [reported] Faladdin, a Turkish coffee-cup fortune app in Turkish, Arabic and English, is described as having more than 15 million users, with readings generated by software from a photo. ([Webtekno (Turkish); figure not checked elsewhere](https://www.webtekno.com/faladdin-falci-baci-nasil-calisiyor-h77970.html))
- [inference] Both channels let a person bring a private worry to something they accept as an authority without it being called counselling. Diyanet kept a human between the AI and the caller.

**What exists or was tried.**

- [Alo 190 Fetva Hattı (Diyanet, Turkey)](https://www.ntv.com.tr/turkiye/alo-fetva-hattina-rekor-cagri,8D8vC5pghUi3NGEjfKNwHg): National phone line answering religious questions. *How it fared:* Thriving; nationwide call centre since 2021.
- [Dar al-Ifta phone, web and app services (Egypt)](https://www.dar-alifta.org/ar/Articles/Details/10857/): Rulings by phone, internet and in person. *How it fared:* About 960,000 in 2025.
- [Faladdin](https://www.webtekno.com/faladdin-falci-baci-nasil-calisiyor-h77970.html): Software fortune readings from a photo of a coffee cup. *How it fared:* Reported at over 15 million users.

**Why it is unmet.** It is met where an institution with standing exists to answer. Elsewhere there is no body whose answer people would accept, and that standing cannot be supplied by software.

**What changed recently.** The Turkish line now uses AI retrieval behind its human counsellors (2026), which shows how to scale without removing the person.

**The best argument against.** The value is the authority of the answerer, not the speed. A product without that standing is one more chatbot, and one that claims it is dangerous. It is specific to communities that share an accepted authority.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N187. See what is draining a prepaid balance, and stop it

**The need.** People who buy data and airtime in small prepaid amounts need to know why it ran out and how to make it last. They suspect the operator and cannot check.

**Who has it.** Prepaid users across Africa and much of Latin America and the Middle East. Nigerian operators logged 413,587 complaints in the first half of 2026, 23,391 of them specifically about data depletion at the three largest. People in low-income economies spend about 20 times the income share on mobile data that people in rich ones do.

**What people do today.** Switch mobile data off between uses, buy social-only bundles, use modified apps, complain to the operator or regulator.

**Evidence.**

- [verified] 413,587 consumer complaints to Nigeria's four operators in January to June 2026; data-depletion complaints: MTN 12,212, Airtel 9,806, Globacom 1,373. ([Nigerian Communications Commission figures via allAfrica and Techeconomy](https://allafrica.com/stories/202609300212.html))
- [verified] Part of the drain comes from weak signal and congestion forcing retransmission, so the user pays several times for one page; settings do not fix it. ([TechCabal opinion piece, 22 July 2025](https://techcabal.com/2025/07/22/real-reason-behind-data-drain/))
- [verified] Low-income economies spend about 20 times the share of income on a mobile data basket as high-income ones; least developed countries' median is 6.1% of income per head against a 2% target. ([ITU Facts and Figures 2026](https://www.itu.int/itu-d/reports/statistics/2026/10/13/ff26-affordability-of-ict-services/))
- [verified] Google's Datally was taken off the Play Store in October 2019. ([9to5Google](https://9to5google.com/2019/10/17/google-datally/))

**What exists or was tried.**

- [Datally (Google, 2017 to 2019)](https://9to5google.com/2019/10/17/google-datally/): Showed and limited each app's data use, for the 'next billion users'. *How it fared:* Removed from the Play Store in October 2019. I did not find Google's stated reason; Android has its own data saver.

**Why it is unmet.** There is a good reason: a phone app can see which app used the megabytes but cannot see or audit what the operator billed. The remaining gap is on the operator's side.

**What changed recently.** Nothing that helps a phone app. Complaints remain high and the Nigerian regulator is auditing operators.

**The best argument against.** Already tried by Google and dropped. The part people most want, proof of what they were charged for, is outside any app's reach. It matters little to people on unlimited plans, so it is not a need of the vast majority.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N188. Get your digital life back after losing the phone or the number

**The need.** When a phone is lost or a SIM lapses, people lose the number that every account hangs on, and often the account itself was set up by a shopkeeper with a password they never knew. They need a way back in that does not depend on remembering or on the old number.

**Who has it.** Not counted in any source I found. Prepaid users whose numbers are reassigned after about three months unused, and new internet users whose phones and accounts were set up by someone else.

**What people do today.** Go back to the phone shop, pay for an unlock, open a new account and ask everyone for their numbers again.

**Evidence.**

- [verified] Nigerians report long-held numbers reassigned after about three months of inactivity; the report treats this as widespread and links it to fraud and privacy breaches. ([ICIR Nigeria, 8 June 2025 (I read the opening cases, not the full article)](https://www.icirnigeria.org/regulatory-gaps-on-phone-number-recycling-fuel-data-breaches/))
- [verified] New internet users most often need help with online transactions, setting up and maintaining accounts, and hardware trouble. ([Google Next Billion Users study, 73 users](https://services.google.com/fh/files/misc/informal_teachers_pivotal_role_new_internet_users.pdf))
- [verified] Phones are set up by shopkeepers or relatives, and users hand the phone over for permissions without knowing what was done. This study is from urban India, outside my strand. ([PoPETs 2026](https://www.petsymposium.org/popets/2026/popets-2026-0043.pdf))
- [inference] Search results in Spanish are dominated by guides and paid tools for getting past Google's factory-reset lock, which suggests many locked-out owners; I did not measure it.

**What exists or was tried.**

- Platform recovery flows and passkeys: Recover an account by old number, email or device. *How it fared:* Assume the person still has the number or a second device, which is what was lost.

**Why it is unmet.** There is a good reason: anything that makes recovery easy for the owner makes takeover easy for a thief, and only the platform or the operator can change the rules.

**What changed recently.** Nothing I found.

**The best argument against.** My evidence is thin: one news report, one study outside the region and no count. A third-party app cannot restore an account it does not control. Platforms keep recovery hard on purpose.

**The researcher's guess:** unknown. **Help the same day without keeping a record:** no.

### N189. Be guided through transport that has no map, timetable or fixed fare

**The need.** Riders of minibuses, shared taxis and three-wheelers need to know which vehicle to take, where to stand, what the fare should be and when to get off. None of it is written down.

**Who has it.** Most city commuters in Africa and many in Latin America and the Middle East. In Accra informal transport carries more than 70% of daily commuters and tro-tros alone make an estimated 3.5 million passenger trips a weekday.

**What people do today.** Ask the conductor, other passengers or a relative by phone; newcomers overpay and get lost.

**Evidence.**

- [verified] Accra: informal transport serves more than 70% of daily commuters; about 3.5 million tro-tro passenger trips a weekday; some areas are not shown on Google Maps. ([MIT Atlas of Popular Transport](https://atlasofpopulartransport.mit.edu/accra))
- [verified] WhereIsMyTransport mapped formal and informal transport in 50 cities, raised over 27 million US dollars, had 140 staff and stopped operating in October 2023 after failing to raise a round. ([TechCabal; Disrupt Africa](https://techcabal.com/2023/10/26/whereismytransport-shutting-down/))
- [verified] Maseru and Gaborone minibus networks have no network planning and no fare regulation. ([World Bank transport blog](https://blogs.worldbank.org/transport/improving-paratransit-through-digital-innovation))

**What exists or was tried.**

- [WhereIsMyTransport (South Africa and Mexico, 2016 to 2023)](https://disrupt-africa.com/2023/10/30/sas-whereismytransport-closes-after-failing-to-secure-investment/): Mapped informal routes, sold data to cities and ran passenger apps. *How it fared:* Closed October 2023 for lack of funding. I found no passenger numbers.

**Why it is unmet.** Routes and fares change and nobody is paid to keep the data current; riders are poor and cities did not pay enough.

**What changed recently.** I found nothing decisive. Cheaper mapping from phone traces is my own guess, not something a source showed.

**The best argument against.** The best-funded attempt failed and I cannot say what is different now. Regular riders already know their routes; only newcomers need it. People with formal transit are served by map apps, so it is not a need of the vast majority.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N190. Know the going rate before agreeing a price, where nothing has a price tag

**The need.** Where prices are bargained, people need to know what the thing usually costs before they agree, because the price depends on who is asking.

**Who has it.** Everyone who buys in markets or takes unmetered taxis, daily; everyone, less often, when hiring a tradesperson or buying a used car. No count found.

**What people do today.** Ask a local friend, send someone who looks local, haggle and hope, or use a ride-hailing app where there is one.

**Evidence.**

- [verified] In Senegal 'the driver announces double the real fare, you offer half, and the negotiation begins'; outsiders generally pay more; ride-hailing apps are valued for price transparency without haggling. ([au-senegal.com (French)](https://au-senegal.com/se-deplacer-en-taxi-au-senegal,079.html))
- [verified] Lima taxi field experiment: men faced higher opening prices and more rejections than women. Abstract only. ([Castillo et al., NBER w18093](https://www.nber.org/papers/W18093))
- [verified] Ghana taxi field experiments: drivers accepted lower prices from co-ethnic passengers. Abstract only. ([American Political Science Review](https://resolve.cambridge.org/core/journals/american-political-science-review/article/does-electoral-competition-exacerbate-interethnic-or-interpartisan-economic-discrimination-evidence-from-a-field-experiment-in-market-price-bargaining/D0E5FEE73DC561F56730000B23E65F00))
- [verified] Paraná's Menor Preço shows the lowest current price of over 3.8 million products in about 100,000 shops within 20 km, fed in real time by more than 4.5 million electronic tax invoices a day. ([Bem Paraná](https://www.bemparana.com.br/consumidor/aplicativo-menor-preco-atualiza-em-tempo-real-o-valor-de-38-milhoes-de-produtos/))

**What exists or was tried.**

- [Menor Preço (Nota Paraná, Brazil)](https://www.bemparana.com.br/consumidor/aplicativo-menor-preco-atualiza-em-tempo-real-o-valor-de-38-milhoes-de-produtos/): Live shop prices drawn from tax invoices; nobody enters anything. *How it fared:* Running statewide; I did not get a user count.
- [Ride-hailing apps in Dakar (Heetch, Yango, Yassir, Bolt)](https://au-senegal.com/se-deplacer-en-taxi-au-senegal,079.html): Fixed, visible fare. *How it fared:* Established for connected city users.

**Why it is unmet.** A going rate needs a stream of real prices. Crowdsourced price apps die because nobody keeps reporting. Paraná solved it only because the state sees every receipt.

**What changed recently.** Nothing verified. Language models can estimate a plausible range from general knowledge, but I found no evidence on how accurate that is for local informal prices.

**The best argument against.** No data source exists for informal prices, and a wrong 'going rate' is worse than none. Ride-hailing has already removed the largest daily case in cities. My evidence of harm is two abstracts and a travel guide.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

### N191. Keep small savings out of reach of requests from relatives, and of yourself

**The need.** People who are asked for money by extended family every month need a way to put some of it where they honestly cannot get at it, so that refusing costs no relationship.

**Who has it.** In PiggyVest's 2024 survey 46% of Nigerian income earners gave to extended family monthly and 25% occasionally. The long list's N118 has the Ugandan hidden-income experiment.

**What people do today.** Lock money in a savings app, join a rotating savings club, buy goods instead of holding cash, or give.

**Evidence.**

- [verified] 46% of Nigerian income earners pay 'black tax' monthly and 25% occasionally; about 43% do not save at all. ([Nairametrics on the PiggyVest Savings Report 2024](https://nairametrics.com/2024/11/01/over-70-of-nigerian-income-earners-pay-black-tax-monthly-or-occasionally-report/))
- [verified] 2025 edition: a third of earners pay consistently and another third occasionally; only 6% feel financially secure. ([PiggyVest Savings Report 2025](https://piggyvest.com/reports/2025))
- [inference] The figures come from a company that sells locked savings, so they are from an interested party.

**What exists or was tried.**

- [PiggyVest (Nigeria)](https://piggyvest.com/reports/2025): Savings app with locked pots. *How it fared:* Established; I did not verify its user count.

**Why it is unmet.** It is met in Nigeria and, by reputation, in Kenya and Egypt. I did not check elsewhere.

**What changed recently.** Nothing new found.

**The best argument against.** It is a banking product, not software one person can use alone, and it already exists. A lock also blocks the saver in a real emergency.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** no.

### N192. When the phone is snatched, lock the handset, the line and the bank apps in one step

**The need.** A stolen unlocked phone gives the thief the bank. People need one action, from any other device, that shuts the handset, the number and every money app at once.

**Who has it.** Every smartphone owner who banks on it. Brazil's service had 3.73 million registered users and 197,800 block requests in two years.

**What people do today.** Outside Brazil: phone the operator and each bank in turn from a borrowed phone, if they remember the numbers.

**Evidence.**

- [verified] Celular Seguro: 3.73 million registered users and 197,800 block requests by 23 December 2025; one request blocks handset, line and banking apps; blocking without prior registration was added. ([Olhar Digital, 24 December 2025](https://olhardigital.com.br/2025/12/24/seguranca/celular-seguro-aplicativo-completa-2-anos-com-quase-200-mil-bloqueios/))

**What exists or was tried.**

- [Celular Seguro (Brazilian Ministry of Justice, since December 2023)](https://olhardigital.com.br/2025/12/24/seguranca/celular-seguro-aplicativo-completa-2-anos-com-quase-200-mil-bloqueios/): One request reaches operators and banks. *How it fared:* Running and growing.

**Why it is unmet.** It needs banks and operators to agree to act on one signal, which took a government to arrange. Phone makers' own locks cover the handset but not the bank or the line.

**What changed recently.** Brazil showed in 2023 to 2025 that it can be done nationally.

**The best argument against.** It is an agreement between institutions, not something one person's software can do. Phone makers have added theft locks that cover part of it.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- JamiiForums Swahili thread on operators and data (Cloudflare block)
- GSMA and Viamo report 'Voice-First Generative AI for Impact 2025' (blocked)
- PhoneArena on Datally's removal (blocked); used 9to5Google instead
- El Toque on Cuba's medicine crisis (blocked)
- The Standard (Kenya) on subscribers losing inactive lines (403)
- Al-Ahram on Dar al-Ifta's 2024 figures (blocked)
- Retail Insider on AI calling businesses (blocked)
- JMIR 2026 paper e113397 (empty page)
- News-Medical on the ChatCPR proof of concept (page did not render; known from the search-result title only)
- WhatsApp help page on transcript languages (error); used WABetaInfo instead
- TecMundo on why Brazilians send so many voice notes (fetch failed)
- Mehr News (Persian) on petition writers outside Tehran courts (fetch failed; title only)
- La Tribuna (Honduras) 'no hay sistema' (blocked)
- Reddit and Product Hunt were not tried
- No survey found that counts people who lost an account or phone number in these regions
- No usage figures found for the Egyptian Drug Authority medicine-finding service or the IFRC first aid app
- Full text not read: NBER w18093 (Lima taxis) and the APSR Ghana taxi experiment (abstracts only); IDB 'El fin del trámite eterno' (press release only)
- Hausa search returned only how-to blogs and a paid e-book title, nothing citable as evidence

## The graveyard: real needs, failed products

*Notes:* [research/graveyard.md](research/graveyard.md). *Sources read:* 44. *Languages searched:* English.

I went through about 150 dead products, withdrawn features, failed crowdfunded devices and unshipped research prototypes, set aside the ones the other strands already cover (Halo Tone, name recall, lost things, hold-waiting, calls made for you, Facebook M), and searched the rest in depth. The main finding is uncomfortable: wherever a product died because content was too dear to make by hand or because every website had to adopt a standard, five to twenty tiny language-model apps now do the same thing, mostly released in 2026 and mostly with zero ratings (audio tour guides, outfit raters, readers of terms and conditions, fake-review checkers). So "the reason it failed has gone away" is not enough on its own. The clusters I would still stand behind are those where something else is missing: a large company held back on purpose, the data needs sensing a small app cannot simply call, or the product must act for the person across many companies. Strongest is a walking route after dark chosen for light and overlooked streets: Microsoft patented it in 2012 and never built it, SketchFactor was shouted down in 2014, Google had a "Lighting" layer in test code in 2019 and I found no launch, while 82% of British women feel unsafe in open spaces after dark and the best current app has about 1,000 users. Second is finding silent high blood pressure from the phone alone: the Apple Watch feature cleared in September 2025 notifies 41.2% of undiagnosed cases (I read the validation paper in full), the FDA loosened its wellness rules on 6 January 2026, and a camera-only app approved in Europe in October 2024 has still not reached people. Others I hand back with honest doubts: trust in reviews at the moment of buying (Fakespot closed in July 2025 for lack of a business model), refunds owed but never claimed (Paribus and Earny faded), what illness is going around locally (Flu Trends, Sickweather), knowing what you agree to (P3P), a child's ear at night (a 2019 research app that never shipped), the story of a place (Detour, Field Trip), and tonight's events, which Meta's IRL app is due to fill in April 2027. I left out outfit checks (Alta Daily has 24,333 ratings), street-level local digests (Patch's machine-written newsletters have nearly a million subscribers), proactive assistants and candid cameras as met or being refilled. All searching was in English, several sites refused automated reading, and some histories are from my own recollection and are marked as such in the notes. I used no memory tool and looked up nothing about the people running the project.

### N193. Walk somewhere after dark by the route a careful local would choose

**The need.** Map apps give the quickest way on foot. After dark most women and many men want the lit, overlooked, busy way, and in a place they do not know they cannot tell which that is.

**Who has it.** Anyone on foot after dark, women most of all. Great Britain: 82% of women and 42% of men feel unsafe walking alone in parks or open spaces after dark (ONS 2022); 63% of women and 34% of men avoid travelling alone in the dark; nearly three quarters of girls and young women aged 14 to 21 sometimes take a longer way home. Round one's N003 records the same direction in 22 countries.

**What people do today.** Take the longer way they know, phone a friend while walking, share their location, or do not go.

**Evidence.**

- [reported] 82% of women and 42% of men feel unsafe walking alone in parks or open spaces after dark (ONS 2022); 63% of women avoid travelling alone in the dark; nearly three quarters of girls and young women 14 to 21 sometimes take a longer route ([UCL News article citing ONS, the National Travel Attitudes Study and Plan International UK; I did not open the surveys](https://www.ucl.ac.uk/news/2025/dec/comment-whats-safest-way-walk-home-night-weve-created-ai-powered-app-shows-you))
- [verified] Google Maps test code in December 2019 contained a 'Lighting' layer to highlight well-lit streets; how lighting data would be collected was not revealed ([LEDinside, 10 December 2019, reporting XDA Developers](https://www.ledinside.com/news/2026/07/googleamaps_streetlighting))
- [verified] SketchFactor met an outcry over racist and classist tones before its release in August 2014 ([Next City, 12 August 2014](https://nextcity.org/urbanist-news/sketch-factor-app-racism))
- [verified] Google Maps and Apple Maps 'do not incorporate nighttime lighting conditions'; unmodified phones can map pavement light levels; lighting data changed route choice in a 13-person study ([Breda et al., NightLight, CHI 2025 (abstract and introduction read)](https://makeabilitylab.cs.washington.edu/media/publications/Breda_NightlightPassivelyMappingNighttimeSidewalkLightDataForImprovedPedestrianRouting_CHI2025.pdf))
- [verified] Safest Way has about 1,000 users in beta and its makers say 'Our model is designed to support decision-making not guarantee safety' ([UCL News, December 2025](https://www.ucl.ac.uk/news/2025/dec/comment-whats-safest-way-walk-home-night-weve-created-ai-powered-app-shows-you))
- [verified] WalkSafe+ has 687 ratings, Safest Way 8, Walkable 2 ([Apple App Store lookup, 25 December 2026](https://itunes.apple.com/search?term=walksafe&country=gb&entity=software&limit=5))
- [inference] The reason the 2012 and 2014 attempts were attacked is largely removed when the score comes from light and street appearance, though any score will still be accused of marking places down

**What exists or was tried.**

- [Microsoft patent for pedestrian route production (granted January 2012)](https://www.npr.org/2012/01/25/145337346/this-app-was-made-for-walking-but-is-it-racist): Walking directions that could steer around areas above a crime threshold *How it fared:* Nicknamed the 'avoid ghetto' app and attacked as redlining; never built (reported from headlines; NPR refused my request)
- [SketchFactor (August 2014)](https://nextcity.org/urbanist-news/sketch-factor-app-racism): Let users mark places as 'sketchy' on a map *How it fared:* Met an outcry over 'racist and classist tones' before release; early entries were 'thinly veiled, racialized complaints'. Withdrawn within about a year (closing date from recollection)
- [Google Maps 'Lighting' layer (found in test code, December 2019)](https://www.ledinside.com/news/2026/07/googleamaps_streetlighting): Would draw brightly lit streets in yellow, with India as the likely first country *How it fared:* I found no launch in seven years. The report named the obstacle: how Google would collect and keep lighting data was 'not revealed'
- [WalkSafe+ (UK, 2022)](https://itunes.apple.com/search?term=walksafe&country=gb&entity=software&limit=5): Crime map and safer walking routes *How it fared:* 687 ratings in the British App Store on 25 December 2026
- [Safest Way (UCL team, 2025)](https://www.ucl.ac.uk/news/2025/dec/comment-whats-safest-way-walk-home-night-weve-created-ai-powered-app-shows-you): Scores each street from street-light and CCTV locations, land use and street photographs judged by a vision-language model, and routes by the score *How it fared:* Beta, about 1,000 users, 8 App Store ratings; London and Derry fully mapped
- [Walkable: Safe Route Planner (April 2026)](https://apps.apple.com/app/id6762026493): Safe route planner *How it fared:* 2 ratings

**Why it is unmet.** The earlier attempts used other people's fear or crime counts as data, and both turn into a map of poor and minority neighbourhoods, so they were shouted down. Nobody had a measurement of what makes a street feel safe at night: light, open shops, other people, windows. The one company with the reach to do it has had the idea in its code since 2019 and has not shipped it.

**What changed recently.** Street photographs can now be scored for how safe a place looks: in the UCL team's 2025 study of 500 street photographs a vision-language model's ratings correlated highly with people's. A CHI 2025 paper (NightLight) showed that the light sensor already in every phone can map how bright each pavement is as people walk, and that a map with that data changed the routes 13 participants chose. So the missing data can be measured from the street itself, not from who lives there.

**The best argument against.** The need is to be safe, and a route chosen for how it looks may not be safer; the makers say so themselves. A wrong 'safe' label could send someone the wrong way. Google has had this in its code since 2019 and not shipped it, which suggests a legal or reputational reason I could not see. Citymapper is reported to offer a 'main roads' option already.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N194. Find out that your blood pressure is high from the phone you already own (new evidence on N069)

**The need.** High blood pressure cannot be felt, and hundreds of millions of people who have it do not know. They need to be told without owning a cuff or a watch and without going anywhere.

**Who has it.** About 1.3 billion people have hypertension; round one found 600 million adults with it are unaware, most in low- and middle-income countries, where people own a phone and not a watch.

**What people do today.** Nothing until a clinic or pharmacy visit happens to include a reading. Owners of a recent Apple Watch now get a passive notification.

**Evidence.**

- [verified] Apple's study enrolled 2,229 adults without a hypertension diagnosis; 1,863 had usable data; reference was twice-daily home cuff readings averaged over 30 days; sensitivity 41.2% overall and 53.7% for stage 2; specificity 92.3% overall and 95.3% for normal pressure; sensitivity lower under age 60. The feature does not measure blood pressure ([Apple, Hypertension Notification Feature validation paper, September 2025, read in full](https://www.apple.com/sg/health/pdf/Hypertension_Notifications_Validation_Paper_September_2025.pdf))
- [verified] For adults under 30 an alert raises the chance of having hypertension from 14% to 47% and no alert lowers it to 10%; for those 60 and over an alert raises it from 45% to 81% and no alert lowers it only to 34%; about 59% of undiagnosed cases get no alert ([University of Utah Health news release, 9 February 2026, on a JAMA paper I did not open](https://healthcare.utah.edu/newsroom/news/2026/02/new-study-reveals-gaps-smartwatchs-ability-detect-undiagnosed-high-blood))
- [verified] On 6 January 2026 the FDA said non-invasive products estimating blood pressure for wellness uses can qualify as general wellness products, departing from its mid-2025 warning letter; products that screen, alert or reference a disease stay outside ([Covington & Burling alert, 8 January 2026; IEEE Spectrum, 12 February 2026](https://www.cov.com/news-and-insights/insights/2026/01/fda-issues-revised-guidance-on-general-wellness-products))
- [verified] Aktiia received a CE mark in October 2024 for a camera-only blood pressure app needing no cuff or calibration ([TechCrunch, 11 October 2024](https://techcrunch.com/2024/10/11/aktiia-trained-ai-on-11-billion-data-points-of-blood-pressure-and-now-a-clinically-certified-app-is-coming))
- [verified] Hilo's July 2026 US launch combined a wrist device, an app and a cuff, marketed as a wellness product ([HLTH, 23 July 2026](https://hlth.com/insights/news/hilo-launches-blood-pressure-monitoring-system-in-the-u-s))
- [inference] The people who are unaware mostly own a phone and not a watch, and nothing reaches them yet

**What exists or was tried.**

- [Instant Blood Pressure (Aura Labs, 2014 to 2015)](https://ftc.gov/news-events/press-releases/2016/12/marketers-blood-pressure-app-settle-ftc-charges-regarding): Paid iPhone app claiming to read blood pressure from a finger on the camera *How it fared:* The FTC settled charges over its accuracy claims in December 2016 (reported from the press-release title; the page would not open)
- [Senosis Health (bought by Google, August 2017)](https://www.mobihealthnews.com/news/alphabet-acquires-senosis-stealthy-health-app-serial-entrepreneur-shwetak-patel): Phone-only tests for lung function, jaundice and anaemia from a University of Washington laboratory *How it fared:* I found none released to the public under those names (reported from headlines)
- [Aktiia, now Hilo: camera-only app](https://techcrunch.com/2024/10/11/aktiia-trained-ai-on-11-billion-data-points-of-blood-pressure-and-now-a-clinically-certified-app-is-coming): Reads blood pressure from a fingertip on the phone camera in 90 seconds, no cuff, no calibration; European CE mark October 2024, 'likely to come to market in 2025' *How it fared:* In July 2026 the company's US launch was a wristband plus app plus cuff, sold as a wellness product; I found no public phone-only release
- [Apple Watch Hypertension Notifications (cleared September 2025)](https://www.apple.com/sg/health/pdf/Hypertension_Notifications_Validation_Paper_September_2025.pdf): Watches the optical pulse signal for 30 days and sends one notification if it shows signs of hypertension; gives no reading *How it fared:* Shipping. In Apple's own study it notified 41.2% of people with hypertension and stayed silent for 92.3% of those without

**Why it is unmet.** The technology was not ready: a camera on a finger does not see pressure, and the first app to claim it was false. The regulator also treated any blood-pressure number as a medical device, which kept small makers out.

**What changed recently.** A passive optical method was validated and cleared in September 2025. On 6 January 2026 the FDA reversed its mid-2025 position and said non-invasive products that estimate blood pressure for wellness uses can be general wellness products, while still excluding screening, alerts and disease claims. A camera-only method has held a European approval since October 2024 but has not reached people.

**The best argument against.** Missing about six in ten cases gives false comfort. A phone-only reading may never be accurate enough; the 2014 app is the warning. A cuff is cheap and a pharmacy check is often free, so the real gap may be getting checked at all, not the instrument. The watch method takes 30 days, so the help is not the same day.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** no.

### N195. At two in the morning, tell whether a child's earache needs a doctor

**The need.** A parent with a crying child at night needs to know whether there is fluid behind the eardrum, using only what is in the house.

**Who has it.** Parents of young children. Ear infections are the most common reason parents bring children to a paediatrician, according to the US National Institutes of Health as quoted by the University of Washington.

**What people do today.** Guess, give a painkiller and wait, or go to an out-of-hours clinic.

**Evidence.**

- [verified] The app needs no hardware beyond a piece of paper, detected middle-ear fluid with 85% probability, and was presented as a way for parents to decide whether to take a child to the doctor ([University of Washington news release, 15 May 2019; I did not open the paper](https://www.washington.edu/news/2019/05/15/smartphone-app-can-hear-ear-infections/))
- [reported] Ear infections are the most common reason parents bring children to a paediatrician ([Same release, citing the National Institutes of Health](https://www.washington.edu/news/2019/05/15/smartphone-app-can-hear-ear-infections/))
- [inference] No consumer version shipped in seven years (I found none in searches; not confirmed with the authors)

**What exists or was tried.**

- [University of Washington phone app with a paper funnel (2019)](https://www.washington.edu/news/2019/05/15/smartphone-app-can-hear-ear-infections/): Plays soft chirps into the ear through a folded paper funnel and listens to the echo with the phone's microphone; detected fluid with 85% probability, 'on par with current methods used by specialists' *How it fared:* Published in Science Translational Medicine; the university page is now archived; I found no app for parents and could not confirm the fate of the spin-out

**Why it is unmet.** It is a diagnostic aid for children, so it needs medical-device clearance, which a university team cannot pay for. The technology worked in the study.

**What changed recently.** Less than for the other needs. Phone makers now obtain clearance for screening features (hearing test, sleep apnoea, hypertension), and Google publishes a general model of health sounds. The January 2026 FDA guidance does not open this door because it excludes screening.

**The best argument against.** Many ear infections clear up alone and guidelines often advise waiting, so the test changes less than it seems. A missed case in a small child is a serious error. The reason for failure, regulation, has mostly not gone away.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N196. Know whether the reviews in front of you can be believed, at the moment of buying

**The need.** Nearly every online purchase leans on reviews, and a large share of them are fake. A buyer needs to know, on that page, how far to trust them.

**Who has it.** Nearly every online shopper. In a January 2026 US survey 84% said they trust online product reviews; separate 2026 research found 82% of consumers met fake reviews at least once in a year and put about 30% of online reviews as fake or ungenuine.

**What people do today.** Read the worst reviews, look for patterns by eye, or ask a chat assistant, which may be run by the shop itself.

**Evidence.**

- [verified] Fakespot raised $7 million, was bought by Mozilla in 2023, was built into Firefox, and closed in July 2025 for lack of a sustainable business model despite its popularity; a study using it found about 43% of best-selling Amazon products had unreliable reviews ([Michael Tsai's blog, 2 July 2025, quoting a longer history](https://mjtsai.com/blog/2025/07/02/fakespot-shuts-down))
- [reported] 84% of Americans say they trust online product reviews and 33% trust them more than two years ago (Omnisend with Cint, January 2026, over 1,000 respondents); 82% met fake reviews in a year and about 30% of reviews are fake or ungenuine (Capital One research, March 2026) ([Digital Commerce 360, 8 April 2026; I did not open either survey](https://www.digitalcommerce360.com/2026/04/08/omnisend-report-ai-slop-fake-trust-online-reviews/))
- [verified] Users were disappointed by the closure ('I used it a lot') ([Reader comments on the same blog post](https://mjtsai.com/blog/2025/07/02/fakespot-shuts-down))
- [inference] A checker that cannot tell a machine-written fake from a real review would sell false confidence

**What exists or was tried.**

- [Fakespot (2016 to 1 July 2025; owned by Mozilla from 2023)](https://mjtsai.com/blog/2025/07/02/fakespot-shuts-down): Graded the reliability of reviews on a product page; built into Firefox as Review Checker *How it fared:* Closed because 'Mozilla couldn't find a sustainable business model for Fakespot despite its popularity'
- [FakeFind, ReviewShield and other successors (2025 to 2026)](https://chromewebstore.google.com/detail/dnmbjnfogodihbkgigcbdldkmdghpfkg): Review checkers using language models *How it fared:* Small; I could not read their user counts

**Why it is unmet.** Money, not demand. Nobody pays for it, and the shops that could pay are the ones being checked.

**What changed recently.** Analysing a page of reviews costs far less than in 2023. But machine-written fakes no longer read unnaturally, which was the signal Fakespot used, so the task has also become harder.

**The best argument against.** It may no longer be possible to do honestly, because machine-written fakes look real. And 84% say they trust reviews, so most people do not feel the need. Shopping assistants in the large chat products already summarise reviews.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N197. Get back money you are owed without having to file the claim

**The need.** Shops and airlines refund a price drop, a delay or a fault only if asked, through a different form at each company. Most people never ask, so the money stays with the company.

**Who has it.** Anyone who shops online or flies. A 2019 FTC study is reported to have found that about 9% of people entitled to money from a class-action settlement claim it. I found no figure for price-drop refunds.

**What people do today.** Nothing, in most cases. A few keep receipts and check prices by hand.

**Evidence.**

- [verified] Paribus was founded in 2014, monitored purchase receipts for price-adjustment claims, and was acquired by Capital One in October 2016 ([Wikipedia](https://en.wikipedia.org/wiki/Paribus))
- [reported] The early services launched with a strong demo, ran into 'the long tail of retailer-specific integration work' and stopped filing claims; before language models the only way was hand-coded integrations per retailer ([ClaimIt's own blog, 2026: an interested party](https://claimitai.vercel.app/blog/what-happened-to-paribus))
- [reported] About 9% of people entitled to class-action settlement money claim it ([Title of a Top Class Actions article of 12 September 2019 on an FTC study; neither would open](https://topclassactions.com/lawsuit-settlements/lawsuit-news/ftc-study-finds-settlement-claims-rate-9/))
- [inference] This differs from having bills checked for mistakes: here the money is owed under the company's own published policy

**What exists or was tried.**

- [Paribus (2014; bought by Capital One in October 2016)](https://en.wikipedia.org/wiki/Paribus): Read purchase receipts in the person's email and claimed the refund when a price dropped *How it fared:* Folded into Capital One's shopping tools; by a competitor's account the automatic claim filing 'quietly receded'
- [Earny (about 2015; raised $9 million in 2017)](https://techcrunch.com/2017/12/05/earny-raises-9m-to-refund-your-purchases-when-prices-drop/): The same *How it fared:* Went through 'similar transitions' by the same competitor's account; not independently confirmed
- [ClaimIt (launched 1 June 2026)](https://claimitai.vercel.app/blog/what-happened-to-paribus): 'The AI agent that watches every purchase and files price-protection claims for you', across 26 companies *How it fared:* Very new and very small; its site sits on a free developer address

**Why it is unmet.** Each company's claim process is different and keeps changing, so each needed hand-built code and staff: 'There are no clean APIs. The work scales linearly with the number of retailers.' The services cut the costly companies one by one until no claim filing was left.

**What changed recently.** An agent that can read a form and fill it in makes the cost per company small. The 2026 assistants that phone and message companies for a person could do this, but I found none that watches a person's purchases without being asked.

**The best argument against.** The amount per person may be small. Companies can end the policies, block agents or make claims harder, as they did before. It needs access to all of a person's email, which many will refuse. The money arrives days later, not the same day.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** no.

### N198. Know what illness is going around where you live this week

**The need.** People deciding whether a child's fever is 'the thing that is going round', whether to visit a frail relative or whether to keep a child home have no plain local answer.

**Who has it.** Parents, carers of old or ill relatives, and anyone unwell. I found no measure of how many people want this.

**What people do today.** Ask other parents, watch local television's 'what's going around' segments, or guess.

**Evidence.**

- [verified] Google Flu Trends stopped publishing on 9 August 2015 after consistently overestimating flu; a 2022 study found it did worse than assuming this week equals last week ([Wikipedia](https://en.wikipedia.org/wiki/Google_Flu_Trends))
- [verified] Sickweather filed for Chapter 7 bankruptcy with liabilities of $438,482; 2021 revenue was $173,250 ([Technical.ly, 16 December 2022](https://technical.ly/startups/sickweather-bankruptcy/))
- [verified] A Google model best matched observed flu hospital admissions among 39 models in the CDC's 2025-26 season evaluation ([Google blog, 30 September 2026](https://blog.google/innovation-and-ai/models-and-research/google-research/google-science-ai-flu-forecasts/))
- [reported] Public wastewater dashboards exist but are described as hard for consumers to interpret ([One person's idea write-up of 6 April 2026, not a study](https://bullwinkle.js.org/HustleIdeas/research/2026-04-06-0800/))
- [verified] The two current consumer apps have 12 and 0 ratings ([Apple App Store lookup, 25 December 2026](https://itunes.apple.com/lookup?id=6532594294,6760133442&country=us))

**What exists or was tried.**

- [Google Flu Trends (2008 to August 2015)](https://en.wikipedia.org/wiki/Google_Flu_Trends): Estimated flu activity from search queries in 29 countries *How it fared:* Missed the 2009 pandemic, overestimated flu from 2011 to 2013 (twice the recorded doctor visits at one point), and stopped publishing
- [Sickweather (about 2012 to 2022)](https://technical.ly/startups/sickweather-bankruptcy/): Mapped illness from social-media posts; worked with the Weather Channel *How it fared:* Chapter 7 bankruptcy in December 2022 with debts of $438,482 after raising about $2 million
- [Kinsa HealthWeather](https://talk.tidbits.com/t/kinsa-s-healthweather-us-defunct/26120): Illness map from connected thermometers *How it fared:* A forum thread asks whether it is defunct; not confirmed
- [bub - Health Risks Forecast (December 2024) and InfectRisk (March 2026)](https://itunes.apple.com/lookup?id=6532594294,6760133442&country=us): Local health-risk forecasts *How it fared:* 12 ratings and 0 ratings in the US App Store

**Why it is unmet.** The technology was not ready. The signal was what people typed or posted, which follows news and fear more than illness.

**What changed recently.** Sewage testing for flu, RSV, COVID and other infections has been routine since 2020 to 2022 and measures the illness itself with no input from anyone. Forecasting improved: a Google model was the best of 39 in the US disease agency's 2025-26 flu forecasting challenge.

**The best argument against.** I found no evidence of how many people want it; it may be parents and the anxious only. The best data is American, depends on government funding and covers a sewage catchment, not a school. Two tiny apps with almost no ratings is a sign of weak demand, though both are young.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N199. Know what you are agreeing to before you click 'I agree'

**The need.** People accept terms, policies and contracts many times a week without reading them. They need the two or three clauses that would surprise them pointed out at that moment.

**Who has it.** Everyone online. In the best-known experiment 74% of 543 US undergraduates skipped the privacy policy of an invented service, and those who opened the terms spent 51 seconds on a 16-minute text.

**What people do today.** Click agree. A few paste the text into a chat assistant.

**Evidence.**

- [reported] 543 undergraduates; 74% skipped the privacy policy; readers spent 73 seconds on a 30-minute policy and 51 seconds on 16-minute terms; those who reached a clause giving up their first-born child signed anyway ([PCWorld, 13 July 2016, on Obar and Oeldorf-Hirsch, 'The Biggest Lie on the Internet'; I did not open the paper](https://www.pcworld.com/article/415643/goodbye-firstborn-children-this-study-shows-how-wordy-terms-of-service-hurt-users.html))
- [verified] P3P was recommended in 2002, had very few implementations, and was made obsolete on 30 August 2018; it failed 'due to the difficulty and lack of value' ([Wikipedia](https://en.wikipedia.org/wiki/P3P))
- [verified] At least six add-ons that read terms with a language model were listed in 2025 to 2026 ([Search results from the Chrome Web Store, Firefox add-ons and Product Hunt; listings seen, user counts not readable](https://www.producthunt.com/products/agreeguard-ai-terms-privacy-analyzer))
- [inference] The need is strongest where there is a real choice and real money: a tenancy, a loan, an insurance policy, a subscription that renews

**What exists or was tried.**

- [P3P (W3C standard, 2002) and the Privacy Bird add-on](https://en.wikipedia.org/wiki/P3P): Sites would publish their privacy practices in a machine-readable form so a browser could warn the user *How it fared:* 'Very few implementations'; only Internet Explorer supported it; declared obsolete in 2018
- Terms of Service; Didn't Read (2012): Volunteers grade the terms of well-known services *How it fared:* Still running and small (from recollection, not checked today)
- [AgreeGuard, TermAlert, Terms Ninja, Fine Print, Consentify, Policy Guard (2025 to 2026)](https://chromewebstore.google.com/detail/termalert/iijcgppmmeimkfcpgckdajlnhldjohff): Browser add-ons that read terms with a language model *How it fared:* Listed in the stores; I could not read their user counts

**Why it is unmet.** P3P needed every site to describe itself honestly in a new format, and they did not. Volunteers cannot keep up with millions of sites.

**What changed recently.** A language model reads the ordinary text, so no site has to cooperate. From 10 December 2026 Chrome can apply a saved instruction by itself when relevant (from the 'newly possible' strand's notes), so a browser could do this without being asked. I could not confirm any browser does it as a built-in feature.

**The best argument against.** The experiment shows people sign even when they have read the clause, because there is no alternative to the service. Knowing does not give a choice. Any chat assistant will already summarise a pasted contract.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N200. Be told the story of the place you are standing in

**The need.** People walk past buildings, streets and landscapes whose history they would enjoy and never learn, at home and when travelling.

**Who has it.** Travellers and curious locals. I found no measure of the size of the need.

**What people do today.** Read a plaque, search on the phone, join a guided tour, or ask a phone or glasses assistant 'what is that building?'

**Evidence.**

- [verified] Detour had about 120 tours, never gained a sizable following, and closed on 31 May 2018 after its content was sold to Bose ([TechCrunch, 24 April 2018](https://techcrunch.com/2018/04/24/bose-acquires-andrew-masons-walking-tour-startup-detour))
- [verified] Field Trip launched in September 2012 and was shut down in 2019 ([Wikipedia and Engadget, 13 July 2019](https://en.wikipedia.org/wiki/Field_Trip_(application)))
- [verified] Of ten AI audio tour apps looked up, eight had zero ratings ([Apple App Store lookup, 25 December 2026](https://itunes.apple.com/lookup?id=6804512978,6763531734,6828185235,6778813799,6758920965,6479697130,6754854930,6756260682,6717595950,6751321190,6757325508&country=us))
- [inference] Ten new apps with no users suggests the cost of content was not the only obstacle

**What exists or was tried.**

- [Field Trip (Niantic inside Google, 2012 to 2019)](https://www.engadget.com/2019-07-13-niantic-to-shut-down-field-trip.html): Ran in the background and showed a card when the person came near something interesting *How it fared:* Last updated 2015; shut down in 2019 so the company could prioritise augmented-reality games
- [Detour (Andrew Mason, 2014 to May 2018)](https://techcrunch.com/2018/04/24/bose-acquires-andrew-masons-walking-tour-startup-detour): Professionally produced audio walks that followed the walker's position *How it fared:* About 120 tours; 'never able to gain a sizable following'; ranked in the 400s to 700s among travel apps; sold to Bose and closed
- [Ten AI audio guide apps (2024 to 2026): Storia Tours, AIGuide Tours, MyGuide, Guidude, Wexplo, Narrando, Guide Wizard, Herodot AI and others](https://itunes.apple.com/lookup?id=6804512978,6763531734,6828185235,6778813799,6758920965,6479697130,6754854930,6756260682,6717595950,6751321190,6757325508&country=us): Generate narration for any place *How it fared:* Eight had no ratings, one had 1, one had 9

**Why it is unmet.** Each Detour tour was a small radio documentary, so there were 120 for the whole world. Field Trip was dropped for a more profitable product.

**What changed recently.** Narration for any spot can be generated at no cost, and earbuds and camera glasses are common. The result so far is many apps and almost no users.

**The best argument against.** The need is occasional, mostly on holiday. Generated history can be wrong and nobody on the spot can check it. Phone and glasses assistants already answer when asked. I rank this below the others.

**The researcher's guess:** tried but failed. **Help the same day without keeping a record:** yes.

### N201. Find out what is on near you tonight that you would enjoy

**The need.** Local events are scattered over posters, venue pages and social posts, so people learn about them afterwards.

**Who has it.** City dwellers with free evenings. The founder of one failed product concluded that many people do not look at all.

**What people do today.** Scroll social media, ask friends, or stay in.

**Evidence.**

- [verified] 'People also don't proactively seek out events to attend as you might suppose'; those with little free time see more options as 'mentally taxing impositions'; most people resist committing in advance ([Plancast founder's post-mortem, TechCrunch, 22 January 2012, read in full](https://techcrunch.com/2012/01/22/post-mortem-for-plancast/))
- [verified] YPlan sold for £1.6 million after raising about £31 million ([TechCrunch, 21 October 2016](https://techcrunch.com/2016/10/21/time-out-for-yplan))
- [verified] Meta's IRL events app is listed with an expected release of 27 April 2027; Facebook Local was discontinued in 2021 ([IBTimes UK, December 2026](https://www.ibtimes.co.uk/meta-irl-standalone-event-discovery-app-1836291))
- [verified] Fever became a connected app in Gemini for US users on 13 August 2026 ([Fever newsroom](https://newsroom.feverup.com/en-US/269240-fever-joins-gemini-live-experiences-now-just-a-conversation-away/))

**What exists or was tried.**

- [Plancast (2009 to 2012)](https://techcrunch.com/2012/01/22/post-mortem-for-plancast/): Let people share their plans so friends could discover events *How it fared:* Never grew past early adopters; the founder wrote a detailed post-mortem
- [YPlan (2012 to 2016)](https://techcrunch.com/2016/10/21/time-out-for-yplan): A curated list of things to do tonight, with booking *How it fared:* Raised about £31 million; sold to Time Out for £1.6 million in shares after a £6.2 million yearly loss
- [Facebook Events app, later Facebook Local (2016 to 2021)](https://www.ibtimes.co.uk/meta-irl-standalone-event-discovery-app-1836291): Stand-alone local events app *How it fared:* Discontinued in 2021
- [Fever inside Google Gemini (13 August 2026, United States)](https://newsroom.feverup.com/en-US/269240-fever-joins-gemini-live-experiences-now-just-a-conversation-away/): Ask the assistant for something to do tonight and get Fever's listings *How it fared:* Live; limited to what Fever sells
- [Meta IRL (listed December 2026)](https://www.ibtimes.co.uk/meta-irl-standalone-event-discovery-app-1836291): 'Things to do, in real life': maps, personal recommendations, filters by date and free entry *How it fared:* App Store shows a planned release of 27 April 2027

**Why it is unmet.** Gathering the long tail of events by hand cost more than ticket commissions earned, and people open such an app rarely.

**What changed recently.** A model can read posters, venue pages and social posts, and the company that holds most of those posts has listed an events app for April 2027.

**The best argument against.** The founder who tried hardest said most people do not look for events. Meta is a few months from launch with the data nobody else has. I include this so it can be struck off with a reason.

**The researcher's guess:** probably exists. **Help the same day without keeping a record:** yes.

**What this strand could not find or open.**

- NPR, the FTC's own press release and class-action report, Top Class Actions, Fast Company, Springer (Scientific Reports), MobiHealthNews, Wareable, eMarketer and Android Headlines refused automated reading; facts resting on them are marked reported from search-result titles
- User counts in the Chrome Web Store for the AI readers of terms and the fake-review checkers
- What became of the University of Washington ear-infection app, of the Senosis phone tests inside Google, and whether Kinsa's illness map still runs
- The original papers behind the 'biggest lie on the internet' experiment, the JAMA analysis of the Apple Watch hypertension feature, and the ear-infection study in Science Translational Medicine (I read press accounts only)
- Any figure for how much money goes unclaimed in price-drop refunds, and any survey of how many people want to know what illness is going around
- Whether Google Maps or Apple Maps added a lit-streets walking option in any country in 2026: I found no report of one, which is not proof
- The 2026 field of news apps that tell you only what changed (Circa's successors): not surveyed
- Dead products in China, Japan, Korea and India: all searching was in English
- Several histories are from my own recollection and were not checked today: SketchFactor's closing date, Bose ending its audio-glasses programme, Terms of Service; Didn't Read, Privacy Bird, Google Schemer, Sosh, Upcoming, and shops withdrawing price-match policies

