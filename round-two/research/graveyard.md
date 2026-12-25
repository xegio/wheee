# Round two, strand: the graveyard (real needs, failed products)

Written on 25 December 2026 by one of the nine researchers. Every statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so and I did not see the original) or **inference** (my own reasoning).

## What this strand asked

Which products, features and prototypes met a real and widespread human need and then died or stayed tiny, and for which of them has the reason for failure gone away? Only things one person could use alone. No business tools and no niche hobbies.

## How I worked

I began with a list from memory of about 150 dead products, withdrawn features, failed crowdfunded devices and research prototypes, and sorted them by the reason they died. Before searching I read the notes the other strands had already written in this folder, so that I would not hand back the same things. Tone of voice (Amazon Halo), "who is this person", finding lost things, waiting on hold, calls made for you, bargaining, repair with something watching and the human assistants of 2015 (Facebook M, Fin) are in those notes already, so I did not repeat them. I then searched the web for each remaining cluster: the post-mortem in the founders' own words where one exists, the state of the field in December 2026, and evidence for how many people have the need.

Notes on each cluster follow in the order I worked on them.

## What I searched, and in which languages

All searches were in English. This strand is about named products, and nearly all the post-mortems are in English; I did not search other languages, and that is a gap (see the end). Searches, in order: the Plancast post-mortem; YPlan, Sosh, Schemer and Facebook Local; event apps of 2026; surveys on missing local events; Detour and Field Trip; AI audio tour guides of 2026; Google Clips, Narrative Clip, Looxcie and Kapture; Amazon Echo Look; Fakespot; Paribus and Earny; Circa and Artifact; P3P, Privacy Bird and AI readers of terms; the FDA's January 2026 guidance on wearables; Senosis Health and phone-only health screening; cuffless blood pressure from a phone; Instant Blood Pressure and the FTC; Google Now, Magic Cue and Daily Hub; Hilo and Aktiia; the Apple Watch hypertension study; Google Maps' lighting layer, SketchFactor and safe-route apps; Google Flu Trends, Sickweather and Kinsa; retroactive capture on glasses and the Looki camera; ResApp and Google's cough model; SketchFactor and the Microsoft "avoid ghetto" patent; fake reviews in 2026; the "biggest lie on the internet" study; class-action claim rates; EveryBlock and Patch; outfit-rating apps; the University of Washington ear-infection app.

I counted ratings in the Apple App Store through Apple's public lookup service, as a rough measure of use. A rating count is not a user count, but zero or one rating after several months means almost nobody uses the app.

## The main finding

**The usual reason a product in the graveyard died has gone away, and many people have noticed.** For almost every dead product whose cause of death was "it cost too much to make the content by hand" or "it needed every website to adopt a standard", there are now between five and twenty small apps that do the same thing with a language model, most of them released in 2026 and most with no ratings at all. I saw this for audio tour guides (ten apps, nine with zero or one rating), outfit raters (eight apps with zero to four ratings beside one real success), readers of terms and conditions (at least six browser add-ons) and fake-review checkers. So "the reason for failure has gone away" is not enough to make a candidate. (verified for the counts; the conclusion is my inference)

What separates the clusters I would still stand behind is that something other than cheap text generation is missing:

- a company large enough to do it held back on purpose (safe walking routes; blood pressure from the phone alone);
- it needs data or sensing that a small app cannot simply call (street lighting at night; a body signal; sewage data);
- or it needs to act on the person's behalf across many companies, which small apps start and then abandon (refunds owed).

## Clusters I would stand behind

### G-1. Walk somewhere after dark by the route a careful local would choose

**The need.** Map apps give the quickest way on foot. After dark most women, and many men, want the lit, overlooked, busy way, and in a place they do not know they cannot tell which that is.

**Who and how many.** (reported, from a University College London article that cites each survey; I did not open the surveys) Office for National Statistics, 2022: 82% of women and 42% of men in Great Britain feel unsafe walking alone in parks or open spaces after dark. National Travel Attitudes Study, wave 8: 63% of women and 34% of men avoid travelling alone in the dark. Plan International UK, 2024: nearly three quarters of girls and young women aged 14 to 21 sometimes take a longer way home to avoid danger. Round one's N003 already records that women in 22 countries are more likely than men to feel unsafe walking alone at night.

**Who tried, and what happened.**
- **Microsoft**, patent granted January 2012 for "pedestrian route production" that could steer walkers away from areas above a crime threshold. It was nicknamed the "avoid ghetto" app in the press and attacked as redlining. Never built. (reported: titles of NPR, ACLU and Next City pieces in search results; NPR refused my request)
- **SketchFactor**, August 2014. People marked places as "sketchy". (verified, Next City, 12 August 2014) "Even before SketchFactor was released last Friday, the outcry over the app's racist and classist tones was unmissable"; early entries were "thinly veiled, racialized complaints about the homeless, catcalling, gang signs and drug deals". (reported, from memory, not checked today) It was withdrawn within about a year.
- **Google Maps "Lighting" layer**, found in the code of a test version in December 2019: brightly lit streets were to be drawn in yellow, with India as the likely first country. (verified, LEDinside, 10 December 2019, reporting XDA Developers) I found no launch in seven years. The article itself names the obstacle: "How Google collect lighting data from streets all over the world and keep it up-to-date was also not revealed."
- **Citymapper** added a "main roads" walking option. (reported: Lonely Planet headline in search results, not opened)
- **WalkSafe+** (United Kingdom, 2022): 687 ratings in the British App Store. **Safest Way** (2025): 8 ratings; its makers say about 1,000 users, in beta, with London and Derry fully mapped. **Walkable: Safe Route Planner** (April 2026): 2 ratings. (verified, Apple lookup, 25 December 2026; UCL article for Safest Way)

**Why it failed.** Two reasons. The data was either other people's fear (SketchFactor) or crime counts (Microsoft), and both turn into a map of poor and minority neighbourhoods. And nobody had a measurement of what actually makes a street feel safe at night: light, open shops, other people, windows overlooking it.

**What changed.**
- (verified, UCL article, December 2025) Safest Way scores each street from street-light and CCTV locations, land use and street photographs, and uses a vision-language model (CLIP) to estimate how safe a street looks; in the team's 2025 study of 500 street photographs the model's ratings "correlated highly" with people's. Their own limit: "Our model is designed to support decision-making not guarantee safety."
- (verified, NightLight, CHI 2025, abstract and introduction read) University of Washington researchers showed that the light sensor already in every phone can map how bright each pavement is as people walk with the phone in hand, with no extra hardware. In a study with 13 people, a map with this lighting data changed the routes they chose. The paper says Google Maps and Apple Maps "do not incorporate nighttime lighting conditions, leaving pedestrians in the dark."
- (inference) So the missing data can now be measured from what a street looks like and how bright it is, not from who lives there. That removes the reason the 2012 and 2014 attempts were attacked, though not all of it: any score will still be accused of marking places down.

**What people do today.** Take the longer way they know, phone a friend while walking, share location, or do not go. (reported, same surveys)

**Same day, no record?** Yes. The person asks for a route.

**Best argument against.** The need is to *be* safe, and a route chosen for how it looks may not be safer; the makers say so themselves. A wrong "safe" label could send someone the wrong way. And Google has had the idea in its code since 2019 and not shipped it, which suggests a legal or reputational reason I could not see.

**Group guess: tried but failed.**

### G-2. Find out that your blood pressure is high from the phone you already own

This is new evidence on N069 (find a silent condition before it harms).

**Who and how many.** (round one) 600 million adults with high blood pressure do not know it. (verified, TechCrunch, 11 October 2024, quoting Aktiia) about 1.3 billion people have hypertension.

**Who tried, and what happened.**
- **Instant Blood Pressure** (Aura Labs, 2014 to 2015): a paid iPhone app that claimed to read blood pressure from a finger on the camera. The Federal Trade Commission settled charges over its accuracy claims in December 2016. (reported: FTC press-release title and trade-press titles in search results; the FTC page would not open)
- **Senosis Health** (University of Washington spin-out; phone-only tests for lung function, jaundice and anaemia): bought by Google in August 2017. (reported: headlines only) I found none of its tests released to the public under those names.
- **Aktiia (now Hilo)**: (verified, TechCrunch, 11 October 2024) received a European CE mark in October 2024 for an app that reads blood pressure from a fingertip on the phone camera in 90 seconds, with no cuff and no calibration; "likely to come to market in 2025". (verified, HLTH, 23 July 2026) What Hilo launched in the United States in July 2026 is a wristband plus app plus a cuff, "currently marketed as a wellness product". (inference) The phone-only version has not reached people two years after its approval; I could not find out why.
- **Apple Watch Hypertension Notifications**, cleared in the United States in September 2025. I read Apple's validation paper in full. What it measured: 2,229 adults without a hypertension diagnosis wore a watch for at least 12 hours a day and took cuff readings twice a day at home for 30 days; 1,863 had enough data. The watch does not measure blood pressure. It looks at the optical pulse signal over 30 days and either sends one notification or does not. Against the 30-day cuff average, it notified 41.2% of the people who had hypertension (53.7% of those at the more severe stage 2) and stayed silent for 92.3% of those who did not (95.3% of those with normal pressure). Sensitivity was lower in people under 60. (verified)
- (verified, University of Utah Health, 9 February 2026, on a paper in JAMA that I did not open) For adults under 30 an alert raises the chance of really having hypertension from 14% to 47%; no alert lowers it only to 10%. For those 60 and over, an alert raises it from 45% to 81%, and no alert lowers it only to 34%. About 59% of people with undiagnosed hypertension would get no alert.

**Why it failed before.** The physics: a camera on a finger does not see pressure. And the regulator treated any blood-pressure number as a medical device.

**What changed.**
- A large company showed that a passive optical signal over weeks can flag about four in ten undiagnosed cases with few false alarms, and got it cleared (September 2025). (verified)
- (verified, Covington, 8 January 2026; IEEE Spectrum, 12 February 2026) On 6 January 2026 the FDA reversed its mid-2025 position and said non-invasive products that estimate blood pressure "for wellness uses can qualify as general wellness products". The gate stays shut for anything that screens, diagnoses, alerts or names a disease, and for values that "mimic those used clinically" without validation.
- (inference) The help exists for people who own a recent Apple Watch. The 600 million unaware adults are mostly in low- and middle-income countries and own a phone, not a watch. Nothing reaches them yet.

**Same day, no record?** No record, but not the same day: the watch method needs 30 days. A fingertip reading would be the same day, and that is the version that has not arrived.

**Best argument against.** Missing six in ten cases gives false comfort (the Utah analysis says this). A phone-only reading may never be accurate enough; Instant Blood Pressure is the warning. A cuff costs little and a pharmacy check is free in many countries, so the true gap may be going to get checked, not the instrument.

**Group guess: tried but failed.** Exists on one watch; not on a phone.

### G-3. At two in the morning, tell whether a child's earache needs a doctor

**Who and how many.** (verified, University of Washington news release, 15 May 2019) "Ear infections are the most common reason that parents bring their children to a pediatrician, according to the National Institutes of Health." Most people become parents, so most meet this.

**Who tried.** (verified, same release; the paper in Science Translational Medicine I did not open) University of Washington researchers built a phone app that plays soft chirps into the ear through a funnel folded from paper and listens to the echo. It detected fluid behind the eardrum "with a probability of detection of 85%", "on par with current methods used by specialists". "It does not require any additional hardware other than a piece of paper." A parent could use it to "decide whether or not they need to take their child to the doctor." The same laboratory's related phone tests were bought by Google with Senosis in 2017.

**What happened.** The university's page is now marked "archived and is not updated". I found no app for parents in the stores and no news of approval. (I could not confirm the fate of the spin-out; this is the weakest part of this entry.)

**Why unmet, and what changed.** (inference) It is a diagnosis aid for children, so it needs medical-device clearance, and a university team does not have the money for that. The January 2026 guidance does not open this door, because it excludes screening. What has changed is smaller: phone makers now get such features cleared (hearing test, sleep apnoea, hypertension), and Google publishes a general model of health sounds (reported: Google blog titles on its cough model and tuberculosis screening in India; not opened).

**Best argument against.** Many ear infections clear up alone and guidelines often advise waiting, so the test changes less than it seems. A missed case in a small child is a serious error. The reason for failure has mostly not gone away.

**Group guess: tried but failed** (a research prototype that did not ship).

### G-4. Know whether the reviews in front of you can be believed, at the moment of buying

**Who and how many.** (verified, Digital Commerce 360, 8 April 2026, reporting two surveys I did not open) Omnisend with Cint, January 2026, over 1,000 US consumers: 84% say they trust online product reviews, and 33% trust them more than two years ago. Capital One research, March 2026: 82% of consumers met fake reviews at least once in the past year; about 30% of online reviews are "fake or ungenuine"; fake reviews are growing 12.1% faster than reviews overall. So nearly every online shopper relies on something a third of which may be false.

**Who tried, and what happened.** **Fakespot** (2016): graded the reviews on a product page. (verified, Michael Tsai's blog, 2 July 2025, quoting a longer history) It raised $7 million; Mozilla bought it in 2023 and built it into Firefox as "Review Checker"; it closed on 1 July 2025 because "Mozilla couldn't find a sustainable business model for Fakespot despite its popularity". A study using it found about 43% of best-selling Amazon products had unreliable reviews. Readers' comments on the closure: "Super disappointing. I was excited about this feature in Firefox and I used it a lot." Successors (FakeFind, ReviewShield, Null Fake and others) are small; I could not read their user counts.

**Why it failed.** Money, not demand: nobody pays for it, and the shops that could pay are the ones being checked.

**What changed.** (inference) The cost of analysing a page of reviews has fallen a long way since 2023. But the other side changed too. (verified, a reader's comment on the same blog) "now AI can just be tasked with writing the reviews in a variety of styles, and also tasked with reviewing the fakes." Fakespot's method looked for unnatural wording, and that signal is going.

**Same day, no record?** Yes.

**Best argument against.** It may now be impossible to do honestly: a checker that cannot tell a machine-written fake from a real review sells false confidence. And 84% say they trust reviews, so most people do not feel the need. Shopping assistants inside the big chat products now summarise reviews, though with a conflict of interest when the shop runs the assistant.

**Group guess: tried but failed.**

### G-5. Get back money you are owed without having to file the claim

**The need.** Shops and airlines refund a price drop, a delay or a fault only if asked, through a different form for each company. Most people never ask. This sits beside the need the "stopped noticing" strand found (have bills and payslips checked for mistakes), and is not the same: here the money is owed under the company's own published policy.

**Who and how many.** (reported: title of a 2019 Top Class Actions article on an FTC study, "FTC study finds settlement claims rate 9%"; neither the article nor the FTC report would open) Fewer than one in ten people entitled to money from a class-action settlement claim it. I found no figure for price-drop refunds.

**Who tried, and what happened.**
- **Paribus** (2014): connect your email, and it finds receipts and claims the refund when a price drops. (verified, Wikipedia) Bought by Capital One in October 2016 and folded into its shopping tools.
- **Earny** (about 2015; raised $9 million in 2017 by the TechCrunch headline): the same idea.
- (verified as the account of an interested party: ClaimIt's blog, 2026) "the automated-claim-filing capability quietly receded"; the pattern was to "launch with a strong demo, get traction, run into the long tail of retailer-specific integration work, and either pivot away from the hardest half or quietly stop fulfilling the promise." "There are no clean APIs. The work scales linearly with the number of retailers." Before language models "the only way to handle this was to maintain hand-coded integrations per retailer."
- **ClaimIt** (launched 1 June 2026): "the AI agent that watches every purchase and files price-protection claims for you", across 26 companies. Its site is hosted on a free developer address, which suggests it is very small. (verified for what it says about itself)

**Why it failed.** Each company's claim process is different and changes, and each needed hand-built code and staff. Shops also withdrew price-match policies (reported, from memory, not checked today).

**What changed.** An agent that can read a form and fill it in makes the per-company cost small. The 2026 assistants that phone and message companies for a person (see the other strands' notes) could do this, but I found none that watches purchases without being asked.

**Same day, no record?** No record: it reads the receipts already in the person's email. Money arrives days later.

**Best argument against.** The amounts per person may be small. Companies can end the policies, block agents, or make claims harder, as they did before. It needs access to all of a person's email, which many will refuse.

**Group guess: tried but failed.**

### G-6. Know what illness is going around where you live this week

**The need.** Decide today whether a child's fever is probably the bug that is going round, whether to visit a frail relative, whether to keep a child home.

**Who tried, and what happened.**
- **Google Flu Trends** (2008 to August 2015) estimated flu from searches in 29 countries. (verified, Wikipedia) It missed the 2009 pandemic and from 2011 to 2013 "consistently overestimated" flu, at one point predicting twice the doctor visits recorded; a 2022 study found it did worse than simply assuming this week equals last week.
- **Sickweather** (about 2012 to 2022) read social-media posts to map illness and worked with the Weather Channel. (verified, Technical.ly, 16 December 2022) It filed for bankruptcy with debts of $438,482 after raising about $2 million; revenue in 2021 was $173,250.
- **Kinsa HealthWeather** drew a map from readings of its connected thermometers. A forum thread asks whether it is defunct; the page would not load for me. (not confirmed)
- Today: **bub – Health Risks Forecast** (December 2024), 12 ratings; **InfectRisk** (March 2026), 0 ratings. (verified, Apple lookup) Public dashboards from the US disease agency and from WastewaterSCAN exist; a 2026 write-up of the field calls them "government-standard UI, no narrative, hard to interpret for consumers" (verified that the page says this; it is one person's idea note, not a study).

**Why it failed.** The signal was what people typed or posted, which follows news and fear more than illness.

**What changed.** Sewage testing for flu, RSV, COVID and other infections has been routine since 2020 to 2022 and measures the illness itself with no input from anyone. (reported: US disease agency dashboard titles) Forecasting improved: (verified, Google blog, 30 September 2026) a Google model was the best of 39 in the US agency's 2025-26 flu forecasting challenge.

**Same day, no record?** Yes.

**Best argument against.** I found no measure of how many people want this; it may be parents and the anxious only. The best data is American, depends on government funding, and covers a sewage catchment, not a school. Two tiny apps with almost no ratings is itself a sign of weak demand, though both are young.

**Group guess: tried but failed.**

### G-7. Know what you are agreeing to before you click "I agree"

**Who and how many.** Everyone online. (verified through PCWorld's report of the study, 13 July 2016; I did not open the paper) Obar and Oeldorf-Hirsch gave 543 US undergraduates a sign-up page for an invented social network whose terms required handing over a first-born child. 74% skipped the privacy policy; those who opened it spent 73 seconds on a 30-minute text; the terms got 51 seconds against 16 minutes; and those who reached the clause signed anyway. That measures students on a site they were told their university backed, which is a limit.

**Who tried, and what happened.**
- **P3P** (World Wide Web Consortium standard, 2002): sites would publish their privacy practices in a form a browser could read and warn about. (verified, Wikipedia) "There have been very few implementations"; only Internet Explorer supported it; declared obsolete in 2018; the head of a privacy-seal company said it failed "due to the difficulty and lack of value". **Privacy Bird**, an add-on that read P3P, went with it (reported, from memory).
- **Terms of Service; Didn't Read** (2012): volunteers grade the terms of well-known services. Still running, small (reported, from memory, not checked today).
- 2025 to 2026: AgreeGuard, TermAlert, Terms Ninja, Fine Print, Consentify, Policy Guard and others read the terms with a language model. (verified that they are listed; I could not read their user counts)

**Why it failed.** P3P needed every site to describe itself honestly in a new format. Volunteers cannot keep up with millions of sites.

**What changed.** A language model reads the ordinary text, so no site has to cooperate. (reported, from the "newly possible" strand's notes) From 10 December 2026 Chrome can apply a saved instruction automatically when relevant, so a browser could do this without being asked.

**Same day, no record?** Yes.

**Best argument against.** The experiment shows people sign even when they have read the clause, because there is no alternative to the service. Knowing does not give a choice. This is the strongest reason to doubt the need. It is strongest where there is a real choice and real money: a tenancy, a loan, an insurance policy, a subscription that renews.

**Group guess: tried but failed.** Many tiny attempts now; nothing built in that I could confirm.

### G-8. Be told the story of the place you are standing in

**Who tried, and what happened.**
- **Field Trip** (Niantic, inside Google, September 2012): ran in the background and showed a card when the person came near something interesting. (verified, Wikipedia; Engadget, 13 July 2019) Last updated 2015; shut down in 2019 so the company could "prioritize" augmented-reality games.
- **Detour** (Andrew Mason, 2014 to 2018): professionally made audio walks that followed the walker's position. (verified, TechCrunch, 24 April 2018) Paid for by the founder; about 120 tours; "never able to gain a sizable following"; ranked in the 400s to 700s among travel apps; sold to Bose, which was building audio glasses, and closed on 31 May 2018. Bose ended that programme too (reported, from memory).
- 2024 to 2026: Storia Tours, AIGuide Tours, MyGuide, Guidude, Wexplo, Narrando, Guide Wizard, Herodot AI, Waytale, Guidel and more generate the narration. Of ten I looked up, eight had no ratings, one had 1 and one had 9. (verified, Apple lookup, 25 December 2026)

**Why it failed.** Each Detour tour was a small radio documentary, so there were 120 of them for the whole world. Field Trip was dropped for a more profitable product.

**What changed.** Narration for any spot can be generated for nothing. Earbuds and camera glasses are common.

**Best argument against.** The need is occasional: mostly on holiday. Ten new apps with no users in a year says the cost of content was not the only obstacle. Generated history can be wrong, and nobody on the spot can check it. The assistants on phones and glasses already answer "what is that building?" when asked.

**Group guess: tried but failed.** I include it because the two original products were loved by those who used them, but I rank it below the others.

### G-9. Find out what is on near you tonight that you would enjoy

**Who tried, and what happened.**
- **Plancast** (2009 to 2012). (verified, founder's post-mortem, TechCrunch, 22 January 2012, read in full) "People also don't proactively seek out events to attend as you might suppose." People with little free time "view them as mentally taxing impositions on a limited resource". "Most people resist making advanced commitments." People outside big cities found "little for them to enjoy". Plancast depended on friends sharing plans, so much of this is about sharing, but these passages are about demand.
- **YPlan** (2012 to 2016): raised about £31 million, sold to Time Out for £1.6 million in shares after a £6.2 million yearly loss. (verified, TechCrunch, 21 October 2016)
- **Facebook Events / Facebook Local** (2016 to 2021): closed. (verified, IBTimes UK)
- **Google Schemer, Sosh, Upcoming**: closed (reported, from memory, not checked today).

**What changed, and the state now.**
- (verified, Fever newsroom, 13 August 2026) The events seller Fever is connected to Google's Gemini in the United States: "Find me something fun to do in Sydney tonight".
- (verified, IBTimes UK, December 2026) Meta has listed a separate app, **IRL**, "Things to do, in real life", with a planned date of 27 April 2027, taking listings from Instagram and Facebook.
- (inference) The long tail of events lives on posters, venue pages and social posts. A model can now read those. The company that holds most of those posts is about to do it.

**Best argument against.** Plancast's founder said plainly that most people do not look. And Meta is five months from launch.

**Group guess: probably exists** (or will by spring 2027).

## Clusters I looked at and do not hand back

- **An outfit judged before leaving the house.** Amazon's Echo Look (2017 to July 2020, $200) compared two outfits and gave percentages; (verified, TechCrunch, 29 May 2020) it "never caught fire" and Amazon called it a way "to train Alexa to become a style assistant". Now met: **Alta Daily** (March 2025) has 24,333 ratings in the US App Store, beside eight outfit raters with zero to four. (verified) Probably exists.
- **A camera that catches the moment so you need not hold it.** Google Clips (2017 to October 2019, $249): (verified, TechCrunch, 17 October 2019) an estimated 15,000 installs of its app; "a product neither reviewers, consumers nor Google itself figured out". Being tried again: the Looki L1 ($199, 2026) records "snippets of daily life" and makes daily recaps; (verified, TechNode, 23 November 2026) reviewers felt "awkward in public" and found recaps inconsistent. Hardware, and little evidence of need.
- **A digest of what is happening on your street.** EveryBlock (2008 to 2013; relaunched 2014; closed 2018) gathered permits, crime reports and local news by block; (verified, TechCrunch, 7 February 2013) NBC closed it because it "was struggling with the business model". Now met in the United States: (verified, Columbia Journalism Review) Patch's machine-written newsletters run in 14,000 communities with nearly a million subscribers. Probably exists.
- **An assistant that offers what you need before you ask.** Google Now (2012, left to wither from 2016). Now a contest among the largest companies: (verified, Android Authority, 13 November 2026) Google's Magic Cue on the Pixel 10 is to be retired by December 2027 in favour of "Proactive Assistance" on the Pixel 11; both have "had complaints about not living up to expectations". Exists, not yet good.
- **News that can be finished, and that says only what is new since you last looked.** Circa (2012 to June 2015): (verified, Nieman Lab, 24 June 2015) a "modest" audience and no investor; a critic wrote that its chopped-up stories were "bland and sapped of personality". Artifact (2023 to 2024) closed too. This is N091. I did not survey the 2026 news apps, so I make no claim.
- **Speed-reading one word at a time (Spritz, 2014), baby-cry translators, pocket food scanners (SCiO, TellSpec), brain-training games.** In each the reason for failure was that the science did not hold, and I know of nothing that has changed. (from memory; not checked today)
- **Things that needed other people to join** (who is free now, people nearby, borrowing from neighbours): left out because one person alone gets nothing.

## What I could not find or open

- NPR, the FTC's own pages, Top Class Actions, Fast Company, Springer, MobiHealthNews, Wareable, eMarketer and Android Headlines refused automated reading. Where a fact rests on one of them I have marked it "reported" from the search-result title.
- I could not read user counts in the Chrome Web Store, so for the readers of terms and the fake-review checkers I know only that they exist.
- I could not confirm what became of the University of Washington ear-infection app or of the Senosis tests inside Google, or whether Kinsa's illness map still runs.
- I did not open the original papers behind the "biggest lie on the internet" experiment, the JAMA analysis of the watch feature, or the ear-infection study. I read Apple's validation paper and the NightLight paper's abstract and introduction.
- I did not check whether Google Maps or Apple Maps added a lit-streets option in any country in 2026 beyond finding no report of one.
- All searching was in English. Dead products in China, Japan, Korea and India are missing from this strand.
- Several histories above are marked "from memory": SketchFactor's closing date, Bose ending its audio-glasses programme, Terms of Service; Didn't Read, Privacy Bird, Schemer, Sosh, Upcoming, and shops withdrawing price-match policies. They should be checked before anything rests on them.
