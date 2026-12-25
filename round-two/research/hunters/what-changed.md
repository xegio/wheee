# Round two, hunter: "tried but failed", starting from what changed

Written on 25 December 2026 by one of three hunters. My way in: list what became possible, allowed or cheap for an app since about 2024, then ask which dead or unused product each change would rescue, then check whether someone has already rescued it.

Every statement is marked **verified** (I opened the source in this session and saw it), **reported** (someone else says so, or I recall it and did not open a source today) or **inference** (my own reasoning).

I did not open `build-requirements.md`, did not use any memory tool, and did not look for anything about the person who commissioned the work.

## The short answer

**No candidate from this way in passes all six conditions. I hand back none.**

I paired 74 lines of dead or unused products with the change that might rescue each (Part 2). I searched ten of them properly and four more by a quick sweep (Part 3). Every one failed, and all but one failed the trap check: the "different now" version already exists and is unused, or already exists and is used, or a large company ships it.

The reason is the same each time (**inference**, from the checks below):

1. **When the change is an ability of the phone, the phone maker ships the obvious use itself**, usually in the same release. Hearing help, live translation, call screening, waiting on hold, signed photographs, "add the photographer", instant replay of speech.
2. **When the change is a rule, one of two things happens.** Either the rule makes the regulated company show the fix itself (cancel buttons, recall notices, price disclosure, identity wallets). Or the rule opens data behind a compliance wall that few makers cross, and where they crossed it nobody came (EU data portability).
3. **When the change is a price, the tiny apps arrive within months and stay unused.** I found the pattern from lesson 4 in every price-driven idea I checked: 5 to 40 small apps with zero to fifty ratings.

So "what changed since 2024" is a poor place to look for a rescue. A change that is public enough for me to list is public enough for a thousand makers and for Apple and Google to have acted on.

## Part 1. What changed, with dates

### Rules

| Change | Date | What it lets an app do | Tag and source |
|---|---|---|---|
| EU Digital Markets Act, Article 6(9): data portability | Obligations from 7 March 2024 (date **reported**, recall) | With the user's permission, a third-party app gets "continuous and real-time access" to what the user did on Google, Amazon, Apple's App Store, Booking, TikTok, Meta and LinkedIn. Free of charge. | **verified**, [European Commission developer portal](https://digital-markets-act.ec.europa.eu/developer-portal/end-user-data-portability_en) |
| Google's Data Portability API | Opened for the DMA in 2024 (**reported**) | Scopes include Search activity, YouTube activity, Chrome history, Maps activity, Play purchases and Shopping activity. All of those are "Restricted": the app needs a security assessment and yearly re-verification. | **verified**, [Google overview](https://developers.google.com/data-portability/user-guide/overview), [scopes](https://developers.google.com/data-portability/user-guide/scopes) |
| Where Google's sharing with third parties works | as of 25 Dec 2026 | The 27 EU countries, Switzerland and the United Kingdom. Not for under-18s. One-off, 30 days or 180 days. Elsewhere only the manual Takeout download. | **verified**, [Google Account Help](https://support.google.com/accounts/answer/14452558) |
| TikTok's Data Portability API | 4 March 2024 | Recurring or one-time transfer of posts, profile, activity and direct messages. European Economic Area only. The developer must show a "well-defined use case". | **verified**, [TechCrunch](https://techcrunch.com/2024/03/04/tiktok-rolls-out-data-portability-api-ahead-of-europes-dma-regulatory-deadline/) |
| DMA Article 7: messaging interoperability | WhatsApp third-party chats from November 2025; mixed group chats 4 December 2026 | A small messenger can exchange messages with WhatsApp users in Europe, if both sides switch it on. Groups are limited to 20 people. | **verified**, [MacRumors, 4 Dec 2026](https://macrumors.com/2026/12/04/whatsapp-group-chats-balsio-europe) |
| EU digital identity wallets | Deadline 24 December 2026 | Every EU country must offer a wallet. On 16 September 2026 only 3 of 27 had. Italy had almost 8 million monthly users. Germany plans January 2027. The Netherlands put it off to late 2027 after a pilot with 57 users. Businesses must accept the wallet by 24 December 2027. | **verified**, [Euronews, 16 Sep 2026](https://www.euronews.com/my-europe/2026/09/16/eu-digital-wallet-24-of-27-members-will-miss-the-deadline) |
| EU Data Act | Applies from 12 September 2025 | Owners of connected products (cars, appliances, wearables) can get the data the product makes and pass it to a third party. | **verified**, [European Commission](https://digital-strategy.ec.europa.eu/en/news/eu-data-act-gives-users-control-over-data-connected-devices) |
| US ban on fake reviews (FTC rule) | In force late 2024 | Nothing new for an app. It lets the FTC fine sellers. By July 2026 the FTC had alleged breaches of the rule against two companies and sent warning letters in December 2025. | **verified**, [DLA Piper, 27 Jul 2026](https://www.dlapiper.com/en/insights/publications/2026/07/ftcs-2026-enforcement-approach-to-fake-reviews-takes-shape-takeaways-for-companies) |
| UK ban on fake reviews (Digital Markets, Competition and Consumers Act) | Enforced from April 2025 | Nothing new for an app. The regulator sent 54 advisory letters and opened 5 investigations in March 2026. | **verified**, [CMA blog, 17 Apr 2026](https://competitionandmarkets.blog.gov.uk/2026/04/17/direct-consumer-enforcement-one-year-on/) |
| US "click to cancel" rule | Struck down by a court in 2025. The FTC began again in March 2026. About 30 states have their own renewal laws. | Not in force. | **verified**, [Jones Day, May 2026](https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses) |
| US open banking rule (CFPB section 1033) | The October 2024 rule is being rewritten. A new proposal went for White House review in August 2026. | Not in force. | **verified**, [Consumer Finance Monitor, 6 Aug 2026](https://www.consumerfinancemonitor.com/2026/08/06/cfpb-sends-new-section-1033-open-banking-proposal-to-oira-for-review/) |
| EU product safety rule (GPSR): sellers must tell buyers directly about a recall | 13 December 2024 | **reported** (recall). The Commission page I tried returned "page not found". | reported |
| EU pay transparency directive; New York's notice on prices set from personal data; EU instant payments rule; California's broker deletion service | 2025 to 2026 | **reported** (recall, not opened today). In each the rule makes the regulated party, or the state, do the job. | reported |

### Abilities built into phones, watches and earbuds

| Change | Date | Tag and source |
|---|---|---|
| Apple's Foundation Models framework takes images on the device. Small developers (under 2 million first-time downloads) can use Apple's larger model on Private Cloud Compute "at no cloud API cost". | Announced 9 June 2026 for iOS 27 | **verified**, [Apple Developer](https://developer.apple.com/wwdc26/guides/ios/), [Apple Newsroom](https://www.apple.com/au/newsroom/2026/06/apple-aids-app-development-with-new-intelligence-frameworks-and-advanced-tools/) |
| Android 17: nothing in the list of new features opens a new kind of consumer app. The list is profiling, a contact picker, satellite networks, a volume stream for assistants, Handoff, and an indoor-positioning interface that needs equipment in the building. | 2026 | **verified**, [Android Developers](https://developer.android.com/about/versions/17/features) |
| AirPods Pro as an over-the-counter hearing aid | FDA authorised the software 12 September 2024 | **verified**, [FDA](https://www.fda.gov/news-events/press-announcements/fda-authorizes-first-over-counter-hearing-aid-software) |
| Live translation of calls, FaceTime and messages, on the device | Announced 9 June 2025 for iOS 26 | **verified**, [Apple Newsroom](https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/) |
| Call screening and waiting on hold for you (iOS 26); call recording with a transcript (iOS 18.1, October 2024); live translation in AirPods (September 2025) | 2024 to 2025 | **reported** (recall). I opened Apple's two press releases but my text search did not land on these passages. |
| Signed photographs. Google's Pixel 10 signs every photo from its camera on the device. Google checks signatures and its own watermark in Gemini, and from 19 May 2026 in Lens, AI Mode and Circle to Search, then Chrome. Google says the check had been used 50 million times in Gemini. | 2025 to May 2026 | **verified**, [9to5Google, 19 May 2026](https://9to5google.com/2026/05/19/google-is-adding-ai-detection-for-photos-videos-and-audio-to-search-and-chrome/) |
| The last 15 seconds of nearby speech as text (Apple Watch "Live Rewind") and a running summary of talk around you ("Siri Recap") | In test versions from autumn 2026. Left out of the public release on 14 December 2026. | **verified**, [MacRumors, 14 Dec 2026](https://www.macrumors.com/2026/12/14/apple-watch-siri-recap-delayed/), [Macworld test](https://macworld.com/article/3279031/no-and-5-other-apple-watch-live-rewind-testing-takeaways.html) |
| Medical records and wellness apps connected to a general assistant (ChatGPT Health) | 2026 | **verified**, [OpenAI](https://openai.com/index/introducing-chatgpt-health/). OpenAI says "over 230 million people globally ask health and wellness related questions on ChatGPT every week". |

### Prices

| Change | Date | Tag and source |
|---|---|---|
| Live speech models: Gemini 4 Live costs about $0.005 a minute to listen and $0.018 a minute to speak. Video in is about $0.002 a minute. OpenAI's GPT-Live-1.1 is $0.05 a minute. | As of 14 December 2026 | **verified** that a comparison page says so and cites the makers' price pages. I did not open the makers' pages. [Oflight](https://www.oflight.co.jp/en/columns/voice-ai-api-pricing-comparison-2026-12) |
| At these prices an app can listen for an hour for about 30 US cents and watch for an hour for about 12 cents. With Apple's free model for small developers, the cost of the model no longer stops a small maker. | | **inference** |

## Part 2. Cast wide: 74 dead or unused products and the change that might rescue each

Unless a line says otherwise, the product names, dates and fates in this table are **reported** (from my recall, not opened today). The verdicts in the last column are **inference**, except where Part 3 gives a verified check.

| # | Dead or unused product (dates) | The change that might rescue it | What I found |
|---|---|---|---|
| 1 | Greplin, later Cue (2011 to 2013, bought by Apple and closed) | EU data portability (2024) | Part 3.1. Fails. |
| 2 | Atlas Recall (2016 to about 2018) | same | Part 3.1. Fails. |
| 3 | Rewind for Mac (2022; shut two weeks after 5 Dec 2025 when Meta bought the maker; **verified**, [9to5Mac](https://9to5mac.com/2025/12/05/rewind-limitless-meta-acquisition/)) | same | Part 3.1. Fails. |
| 4 | ThinkUp (2009 to 2016), personal social media insights | same | Part 3.1. A tracker in any case. |
| 5 | Fakespot (2016 to 1 July 2025; **verified**) | Fake-review bans (2024, 2025); free models on the device | Part 3.2. Fails. |
| 6 | ReviewMeta (2016; not updated since April 2024, **verified** for the Firefox add-on) | same | Part 3.2. Fails. |
| 7 | Meebo (2005 to 2012) | DMA Article 7 (2025) | Part 3.8. Exists, tiny, needs both sides. |
| 8 | Trillian, Adium (2000s, faded) | same | same |
| 9 | Beeper Mini (December 2023, blocked by Apple within days) | same | same |
| 10 | Google Health (2008 to 2011; post dated 24 June 2011 **verified**, text not) | Records rules; assistants | Part 3.9. OpenAI ships it. |
| 11 | Microsoft HealthVault (2007 to 2019) | same | same |
| 12 | TrueMedia.org (2024 to January 2025), deepfake checker | Signed photographs, watermarks (2025, 2026) | Part 3.10. Google ships it. |
| 13 | Deepware scanner | same | same |
| 14 | Truepic's consumer camera app (2016, withdrawn) | Signed photographs on the phone | Part 3.3. Flood, unused. |
| 15 | Serelay (2017 to about 2022) | same | same |
| 16 | ProofMode (2017, still listed, 1 rating; **verified**) | same | same |
| 17 | Recalls Plus (2012, gone) | EU rule: sellers must notify buyers (Dec 2024) | Part 3.4. Exists with modest use; the rule makes the seller do it. |
| 18 | WeMakeItSafer (2009, gone), Whystle | same | same |
| 19 | Medcorder (2018; still listed, 999 ratings; **verified**) | Speech to text on the device | Part 3.6. Not dead. A new one has 1,618 ratings. |
| 20 | Abridge's consumer app (2018, dropped for the hospital market) | same | same |
| 21 | Heard (2013), keeps the last minutes of sound | Speech to text on the device | Part 3.7. Apple built it and held it back. Another hunter searched it. |
| 22 | Kapture wristband (2013 to about 2018) | same | same |
| 23 | Adblock Radio (2018, dormant), skipping ads in audio | Speech to text on the device, free | Part 3.5. Flood, and the established players ship it. |
| 24 | ReplayTV automatic commercial skip (2001; maker bankrupt 2003 after lawsuits) | same | same. This one died of lawsuits, not weak demand. |
| 25 | Dish AutoHop (2012; cut back after lawsuits) | same | same |
| 26 | Doppler Labs Here One (2017, company shut) | AirPods hearing features (2024) | Apple ships it (**verified** for the FDA step). |
| 27 | Nuheara, Bose Hearphones, Jacoti | same | Apple ships it. |
| 28 | Pilot translating earbuds (Waverly Labs, 2016) | Live translation on the device (2025) | Apple, Google and Samsung ship it. |
| 29 | LucyPhone (2010), FastCustomer (2011): wait on hold for me | Hold Assist (iOS 26), Google's Hold for Me | The phone makers ship it. |
| 30 | Facebook M (2015 to 2018), Magic, Operator, GoButler: a concierge by text | Agents that work inside apps (2025, 2026) | OpenAI, Google and others ship it. |
| 31 | Google Duplex on the web (2019 to 2022) | same | Google ships its successor. |
| 32 | FireChat (2014 to about 2020), messages with no network | Satellite messages (2024); Wi-Fi Aware opened on iPhone (2025) | Apple and the carriers ship satellite. Needs other people. |
| 33 | goTenna, Beartooth, Bullitt satellite phone (collapsed January 2024) | same | same |
| 34 | Bump (2009 to 2014) | AirDrop and Quick Share now work together (Nov 2025) | Google ships it. Needs two people. |
| 35 | Coin, Plastc (2013 to 2017), one card for all | Apple opened the payment chip (2024) | Hardware. Wallets ship it. |
| 36 | Groopic (2013), put the photographer in the group photo | Pixel "Add Me" (August 2024) | Google ships it. One small app, 0 ratings (**verified**, Part 3.11). |
| 37 | Camera51 (2014), tells you how to frame the shot | Pixel "Camera Coach" (2025) | Google ships it. |
| 38 | Lighthouse AI camera (2017 to 2018), Manything | Cheap vision models | Ring and Google ship described alerts. Hardware. |
| 39 | Google PowerMeter (2009 to 2011) | Smart meters; EU Data Act | Part 3.11. The suppliers' own apps have it. A tracker. |
| 40 | Microsoft Hohm (2009 to 2012) | same | same |
| 41 | Automatic (2013 to 2020), Dash, Zubie: your car's data | EU Data Act (Sep 2025) | Weak. A tracker. Not searched properly. |
| 42 | mySupermarket (2006 to 2020), Basket, Frugl, Prixing: compare the whole shop | Price transparency laws; scraping | Exists where the data is open (**reported**: Trolley in the UK, Pricez in Israel). |
| 43 | Shrinkflation checkers (none old enough to have died) | Cheap vision models | Part 3.11. Flood, zero ratings. |
| 44 | $heriff (2014, research tool), checks whether your price differs from other people's | New York's notice law; FTC study (2025) | Part 3.11. No apps at all. The need is not shown. |
| 45 | InvisibleHand (2009 to about 2019), PriceBlink | same | same |
| 46 | Decide.com (2011 to 2013, bought by eBay and shut) | Price history is public | Google shows price history. Keepa is alive and used. |
| 47 | Sickweather (2011 to about 2022), Google Flu Trends (2008 to 2015) | Public sewage data | Another hunter checked: on sale two years, 9 ratings. |
| 48 | Look After My Bills, Flipper, weflip: switch my supplier for me | Switching rules | The project dropped this family already. |
| 49 | BillShrink (2008 to 2013), Validas: am I on the right phone plan | US broadband labels (2024) | Same family. Dropped. |
| 50 | Paribus (2014 to about 2021), Earny: refunds from your inbox | Purchase data access | The project dropped this already. |
| 51 | Trim, Truebill, Hiatus: cancel for me | Cancel-button rules | The US rule was struck down. Rocket Money exists and is used. |
| 52 | Woebot (2017 to June 2025) | General assistants | Assistants do it when asked. |
| 53 | Yummly (2010 to 2024), Plant Jammer | General assistants | Assistants do it when asked. |
| 54 | Modsy (2015 to 2022), Decorist: redesign my room | Image models | Assistants do it when asked. |
| 55 | Fits.me, Metail: try clothes on | Image models | Google and the shops ship it. |
| 56 | Amazon Echo Look (2017 to 2020), outfit judge | Vision models | Assistants do it from a photo. |
| 57 | Circa (2012 to 2015), Artifact (2023 to 2024), Nuzzel (2012 to 2021) | Language models | Large companies ship summaries. Artifact died after the change. |
| 58 | Pocket (2007 to 8 July 2025; **verified**) | Natural voices to read aloud | Safari and Chrome read pages aloud. The need looks weak. |
| 59 | SoundGecko, Umano (2012 to 2015): articles read to you | same | Apple, Google and Microsoft ship it. |
| 60 | Mailbox (2013 to 2015), Inbox by Google (2014 to 2019), Astro | Models on the device | Apple Mail and Gmail ship sorting and summaries. |
| 61 | Everpix (2011 to 2013), Carousel, The Roll: sort my photos | Image understanding on the device (2026) | Apple and Google ship it. Clean-up apps exist and are used. |
| 62 | Photosynth (2008 to 2017), Seene, Fyuse, 123D Catch: walk into a photo | Spatial scenes (iOS 26) | Apple ships it. Scaniverse exists and is used. |
| 63 | Microsoft Songsmith (2009), Ditty (2015), Jukedeck | Music models (2023, 2024) | Suno exists and is widely used (**reported**). |
| 64 | Xtranormal (2006 to 2013), text to film | Video models (2025) | OpenAI and Google ship it. |
| 65 | Field Trip (2012 to 2019), Detour (2014 to 2018): tell me what I am passing | Live voice models; open place data | Google ships it. Another hunter logged small audio-guide apps. |
| 66 | Foursquare City Guide (shut December 2024), Google Trips (2016 to 2019) | same | Google Maps ships it. |
| 67 | Aisle411 (2008 to about 2020), Lowe's Tango (2016 to 2018): where is it in this shop | Vision models; indoor positioning in Android 17 | The big shops' own apps show the aisle. Android's interface needs equipment in the building (**verified**). |
| 68 | Motorola Webtop (2011), Ubuntu phone as PC (2013 to 2017), Continuum (2015 to 2017) | Android desktop mode (2025, 2026) | Google ships it. Needs a screen and keyboard. |
| 69 | Samsung Smart Scroll (2013, removed), Umoove: scroll with your eyes | Eye tracking in iOS 18 (2024) | Apple ships it as an accessibility setting. |
| 70 | Flutter (2012), ControlAir, Pixel 4 Motion Sense (2019 to 2020): wave at the screen | Hand tracking on the device | Exists and is used on Android (**reported**: Spatial Touch). |
| 71 | Blendle pay-per-article (2014 to 2023), Scroll (2020 to 2021), Post.news (2022 to May 2024) | Link-out payments allowed (2025); bypass sites shut | Needs every publisher. Post.news died after the change. |
| 72 | Setapp Mobile (2024 to February 2026), other iPhone app stores in the EU | DMA app store rules (March 2024) | The "different now" version died. |
| 73 | Paym (2014 to 2023), Pingit (2012 to 2021), Cringle: pay a person from your bank | EU instant payments rule (2025) | The banks ship it (Wero). Needs two people. |
| 74 | Mozilla Persona (2011 to 2016), Microsoft CardSpace (2007 to 2011): one identity for every site | EU identity wallets (Dec 2026) | The states ship it. 3 of 27 were ready in September 2026 (**verified**). |

Also thought of and set aside without a search because the project has already dropped or parked them (**reported**, from the project's notes): the coach that watches hands, the check before the pay button, the lit route home, feedback on how you come across, the blind taste test, lapsed friends, phone-only blood pressure.

## Part 3. The proper searches

### 3.1 "Find it again": one search across everything you have seen. FAILS the trap check.

**The idea.** You know you saw it: a video, a page, a place, a product. You do not know where. One box finds it across YouTube, search, browser, maps and shopping.

**Attempts.** Greplin, later Cue (2011 to 2013). Atlas Recall (2016 to about 2018). Rewind (2022 to December 2025). Dates for the first two are **reported**. Rewind's end is **verified**: "shutting down in two weeks, following Meta's acquisition of its parent company" ([9to5Mac, 5 Dec 2025](https://9to5mac.com/2025/12/05/rewind-limitless-meta-acquisition/)). Why they failed is **inference**: each had to hold a login to every service, or record the whole screen, and each was bought for its people before it found a wide public.

**What is different.** Since March 2024 the EU rule makes Google, TikTok, Meta and others hand over a person's history to an app the person chooses, continuously and free (**verified**, Part 1).

**The trap check, and what it found.**

- The door is narrow. The useful Google scopes are all "Restricted". The maker must pass a security assessment and repeat it yearly. It works only in the EU, Switzerland and the UK (**verified**).
- Almost nobody walked through. GitHub's search finds 12 repositories that mention "data portability api". The largest has 29 stars. One reads YouTube history, with 1 star (August 2026). Hacker News has 1 story on the subject, with 1 point (**verified**, GitHub and Hacker News search interfaces, 25 Dec 2026).
- One app does read YouTube history through a Google sign-in: [Parallax: YouTube Insights](https://apps.apple.com/us/app/id6762065627) (April 2026). **0 ratings** (**verified**).
- Browser history search with a model on the device is a flood with no use. Chrome Web Store user counts on 25 Dec 2026 (**verified**, each listing opened): [TraceMind](https://chromewebstore.google.com/detail/oefhbcaojanklcjjobagibnkadpnkkbl) 221. YouTube Watch History 96. YouTube Watch History Pro 67. History AI 34. Remember 21. History Content Search 7. Historease 6. MemexNG 5. Memory Vault 4. Histiq 4. BrowseBack 4.
- "Save it and find it later" apps on the App Store (**verified**): [MemRa](https://apps.apple.com/us/app/id6794320853) 0 ratings. [memry](https://apps.apple.com/us/app/id6761550397) 1. [Invenio](https://apps.apple.com/us/app/id6498974299) 4. Kleeps 0 (23 Dec 2026). Remivu 0. Muninn 0.
- App Store sweep in five countries (US, UK, Germany, France, Japan): 379 descriptions read by script, 20 keyword matches, none that imports a person's history from a platform (**verified**).
- Large companies ship the main part. Chrome has history search by description. Google's assistant draws on Search and YouTube history. Both are **reported**: I saw the support page title and news headlines in search results and did not open them.

**Verdict.** The "different now" version exists and is unused, and Google ships the main part inside its own products. Fails condition 4.

### 3.2 "Can I believe these reviews?" FAILS conditions 3, 4 and 6.

**Attempts.** Fakespot (2016 to 1 July 2025). Mozilla closed it and said: "While the idea resonated, it didn't fit a model we could sustain" (**verified**, [Mozilla blog, 22 May 2025](https://blog.mozilla.org/en/mozilla/building-whats-next/)). ReviewMeta (2016): its Firefox add-on was last updated on 25 April 2024 (**verified**, Firefox add-ons search interface).

**What is different.** Less than it looks. The US and UK bans (Part 1) let regulators fine sellers. They give an app no new signal and no new data (**inference**). The one real change is cost: a model that runs free on the user's device removes the server bill that Mozilla could not carry (**inference**).

**The trap check.**

- Chrome Web Store, 25 Dec 2026 (**verified**): [Null Fake](https://chromewebstore.google.com/detail/fgngdgdpfcfkddgipaafgpnadiikfkaa) about 1,000 users, 28 ratings. [Savinoo](https://chromewebstore.google.com/detail/anfjmjkjgoafbjbfodeidgfciadjdjnl) about 1,000 users, 30 ratings. Review Radar 145 users. Review Guardian 77. Vettr 8. BuyShield 3. FakeScan and ReviewGuard show no count.
- Firefox add-ons, 25 Dec 2026 (**verified**, Mozilla's search interface, average daily users): ReviewMeta.com Review Helper 6,506, not updated since April 2024. Review Radar 55. Amazon Review Checker 19. FakeFind 17. ReviewSleuth 8. SpendMita 4. Prime Reviews Pro 1.
- App Store (**verified**): SureVett 0 ratings (November 2026). Proofly 0 (August 2026). ClearCart 0 (March 2026).
- So eighteen months after Fakespot closed, an abandoned add-on from 2016 has more Firefox users than all the new ones together.
- A general assistant that can see the page will give an opinion on the reviews when asked (**inference**; not tested by me).

**Verdict.** No new ability, a flood of unused copies, and an assistant in the browser answers the question. Fails.

**What I could not settle.** How many people used Fakespot at the end. Whether the new tools are any good. The small counts may reflect poor tools and not weak demand.

### 3.3 The proof camera: a photo that proves when and where it was taken. FAILS the trap check.

**Attempts.** Truepic's consumer app, Serelay, ProofMode (**reported**).

**What is different.** Phones can now sign photos at capture (Part 1).

**The trap check** (**verified**, App Store sweep in five countries, 287 descriptions read by script, 32 matches). 26 of the 32 have 0 to 5 ratings. Two have more than 100, and the larger is Timestamp Camera (6,280 ratings), which stamps the date on the picture and signs nothing. Cameras that sign: VWFNDR+MBL 15 ratings. ProveIT Camera 2. Proofmode 1. 写丸君 0. TrustEye 0.

**Verdict.** The signing cameras exist and are unused. The old way, a visible date stamp, is good enough for people (**inference**).

### 3.4 Recall checker: is anything I own recalled? FAILS conditions 4 and 5.

**The trap check** (**verified**, App Store sweep, 218 descriptions, 53 matches). 40 have 0 to 5 ratings. Five have more than 100: Food Recalls & Alerts 3,538. PawCheck 514. SafeMom 165. Recall Alert & Safety News 149. USA Recalls 145.

**Verdict.** It exists with modest use. The EU rule makes the seller tell the buyer (**reported**). It only works if the app keeps a list of what you own, which the project rules out.

### 3.5 Skip the advertisements in podcasts. FAILS the trap check.

I tried this one because it is a case where the large platforms have a reason not to ship: they sell the advertising.

**Attempts.** For sound: Adblock Radio (2018, dormant; **reported**). For television: ReplayTV's automatic skip (2001) and Dish AutoHop (2012), both cut down by lawsuits from broadcasters (**reported**). These died of legal pressure, not of weak demand.

**What is different.** Advertisements are now inserted per listener, so shared time stamps do not work. Free speech-to-text on the phone lets the player find the advertisements in each download (**inference** from the app descriptions below).

**The trap check.**

- App Store sweep in five countries (**verified**; 427 descriptions read by script, 62 keyword matches). Players that find and skip advertisements, with rating counts: drea 53 (May 2026). Skipper 47 (January 2026). Herd 30 (March 2025). Adblock Podcast 15 (May 2024). Lou 11. opencast 9. PodSkip 8. PurerPodcasts 5. 1PodcastApp 3. Marble 2. TirPod 1. Shuttle 1. Clearcast 0. Plato 0 (2023).
- The established players have it. Podcast Addict added "Ad detection and skipping (Premium)" on 20 December 2026 (**verified**, [release notes](https://podcastaddict.com/changelog/2026_18)). Overcast has a paid "Smart Skip" button, and Spotify added a "skip ahead" button for paying users in August 2026 (**verified** that [Podnews, 17 Nov 2026](https://podnews.net/article/ad-skipping-to-kill-open-rss) says so).
- The trade press expects a fight: the Podnews editor will not name the automatic skippers and argues heavy use would end open podcast feeds (**verified**, same article).

**Verdict.** Fourteen small apps with at most 53 ratings, and the best-known players now sell it. Also not for the vast majority: podcast listeners are a large minority (**reported**).

### 3.6 Remember what the doctor said. FAILS: it exists and is used.

**The trap check** (**verified**, App Store sweep, 177 descriptions, 29 matches). Kin - Remember Doctor Visits: 1,618 ratings since 23 April 2026. Medcorder: 999 ratings, still listed. Ditto 22. Neatly 8. Doctor Notes 8.

**Verdict.** Not dead, and the new version found users in eight months. Good for the people who made Kin. Not a gap.

### 3.7 "What did they just say?" Already searched by another hunter. FAILS the trap check.

Another hunter's file (`the-projects-own-list.md`, section 3.3) covers this. I add three things.

- Apple's reason, as MacRumors gives it: "Apple says it is delaying the features to address customer feedback and add further refinements." At least one state attorney general is looking at consent and recording law (**verified**, [MacRumors, 14 Dec 2026](https://www.macrumors.com/2026/12/14/apple-watch-siri-recap-delayed/)).
- A tester found it "a handy backup for the parts you missed". Family talk came out "more mixed". A speaker 6 to 8 metres away was not picked up. The work is done on the paired iPhone (**verified**, [Macworld](https://macworld.com/article/3279031/no-and-5-other-apple-watch-live-rewind-testing-takeaways.html)).
- My App Store sweep (183 descriptions, five countries) found no phone app that does this under the wordings I tried (**verified**). The other hunter found one, Meeting Rewind, with 0 ratings.

**Verdict.** A large company built it, tested it in public and says it will bring it back. A small maker would meet the same consent law with less money.

### 3.8 One messenger for every network. FAILS conditions 4 and 5.

Balsio (formerly BirdyChat) connects to WhatsApp in Europe. It had a waiting list of over 50,000 before its May 2026 launch. Groups are limited to 20. Both sides must switch the link on (**verified**, [MacRumors, 4 Dec 2026](https://macrumors.com/2026/12/04/whatsapp-group-chats-balsio-europe)). It exists, it is tiny, and it is no use to one person alone.

### 3.9 All my health records in one place. FAILS the trap check.

OpenAI ships it: ChatGPT Health connects medical records and wellness apps (**verified**, [OpenAI](https://openai.com/index/introducing-chatgpt-health/)).

### 3.10 "Is this picture real?" FAILS the trap check.

Google ships it in Gemini, Search, Lens, Circle to Search and Chrome (**verified**, [9to5Google, 19 May 2026](https://9to5google.com/2026/05/19/google-is-adding-ai-detection-for-photos-videos-and-audio-to-search-and-chrome/)).

### 3.11 Four quick sweeps

All **verified** by App Store sweep in five countries on 25 Dec 2026.

- **Shrinkflation and unit price** (157 descriptions, 24 matches, 20 with 0 to 5 ratings). Shrunk: Shrinkflation Scanner 0 ratings (September 2026). UnitCart 0. UnitPriced 0. TallyScan 2. The two with over 100 ratings are price-history tools for single shops. Flood, unused.
- **Put the photographer into the group photo** (186 descriptions, 2 matches). Everyone In: Group Photo Fix, 0 ratings (20 November 2026). Google ships this on Pixel (**reported**).
- **Is my price different from other people's?** (43 descriptions, 0 matches). Nothing exists. But I have no evidence the need is wide. The best study I know of found personalised prices rare and the differences small (**reported**, recall of a 2018 European Commission study; not opened). I could not name two dead products with their makers' reasons. Fails conditions 1 and 2.
- **Home energy from the smart meter** (81 descriptions, 15 matches). The suppliers' own apps do it: ScottishPower 95,763 ratings, British Gas 17,186, MyUsage 14,129. An independent one, Octo Aid, has 2,015. Exists and used. A tracker.

## Limited searches I ran

- **Apple search interface** (itunes.apple.com), countries US, UK, Germany, France, Japan, with some runs in Korea and Australia. Terms in English, with German, French and Japanese terms for podcasts and some earlier sweeps. Sweeps: find-it-again and history search; fake review checkers; proof and signed-photo cameras; recall checkers; instant audio replay; doctor visit recorders; shrinkflation and unit price; group photo; personalised price; smart-meter energy; podcast ad skipping. Over 2,100 descriptions read by script in all. Rating counts are my proxy for use. A sweep reads at most 25 results per term per country, so it can miss apps.
- **Chrome Web Store**: 11 history-search listings and 8 review-checker listings opened one by one for user counts. I found them through web search, because the store has no search interface for scripts.
- **Firefox add-ons search interface**: "fake review", "review checker amazon", "history search AI", "youtube history search", "skip podcast ads", "content credentials". Only the review terms returned relevant add-ons.
- **GitHub search interface**: "data portability api" and YouTube-history terms.
- **Hacker News (Algolia)**: data portability, Fakespot.
- **Web search**: about 30 queries. One restricted to play.google.com for review checkers, which returned Chrome and Firefox listings and no Play listing. One restricted to producthunt.com for personal history search, which returned small "recall" tools and nothing that imports platform history.
- **Not searched directly**: Google Play (no interface for scripts; only the one site-restricted query), Google Patents, Product Hunt beyond one query. Languages other than English, German, French and Japanese.

## What I could not find or open

- Digitec's article "Opening up WhatsApp like this achieves nothing" refused automated reading.
- FourWeekMBA's page on live model prices showed only a browser check.
- Truestar's blog post on Fakespot's closure did not load.
- Google's developer page on location data did not parse. I used the Google Account Help page.
- Google's 2011 post on closing Google Health and PowerMeter: the title and date loaded, the text did not. So I have no maker's words for those two.
- The European Commission page on the product safety rule returned "page not found".
- The makers' own price pages for the live models. I relied on a comparison page.
- The articles on Chrome's history search and on Google's assistant reading Search and YouTube history. Seen as headlines only.
- Makers' own words on why Greplin, Atlas Recall, ReviewMeta, Truepic's app, Serelay, Heard and Kapture ended. Their dates and fates are from recall.
- Fakespot's user numbers at closure.
- I read no study in full for this file. No claim here rests on a study. Where I mention one it is marked reported.
