# Round two strand: people who work with their hands or on their feet

Written by a research agent (Claude), 2026-12-25. Every statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so and I did not open the original) or **inference** (my own reasoning).

This file is written as the work goes. The needs are at the end.

## What I read first

- `round-two/01-plan.md` (the bar and the five lessons of round one).
- The long list of 122 needs in `02-human-research.md`. The rows closest to this strand are N011 (get through the working day unharmed), N016 (pass work on and receive instructions without details being lost), N066 and N112 (keep or refresh a skill), N082 (learn a hands-on task), N115 (notice which part of a routine matters), N117 and N122 (knowledge held in one head). I do not hand these back unless I found something new.

## Search log

All searching was done on 25 December 2026 with the web search tool. Pages were read with curl and a small Python script, and with the page-fetch tool when a site refused curl. Search results came back as titles and links only, so nothing in this file rests on a search snippet: a claim is marked verified only when I opened the page.

Languages: English for most searches; Japanese (技能伝承, 熱中症 アプリ), German (Handwerk Umfrage), Spanish (albañiles, oficio) and Hindi (किसान कीटनाशक लेबल). The Japanese searches gave the best non-English material (a large national survey on passing on skills, and the heat-wearable market). The German search gave one survey. The Spanish and Hindi searches gave nothing I could use.

What I searched for, in the order I did it:

1. Rework and miscommunication on building sites; tradespeople's own use of AI assistants in 2026.
2. How skills are passed on: tacit knowledge, apprentices, informal apprenticeship in West Africa, Japanese 技能伝承.
3. What new workers do not see: hazard recognition studies; injury risk in the first month.
4. Farmers and pesticide labels; apps that work out a dose.
5. The dead and the small: augmented-reality glasses for field workers (Daqri, Google Glass Enterprise), Partpic and Amazon Part Finder, Jornaler@, market-price services for farmers (Reuters Market Light, Esoko), third-party apps for gig drivers.
6. Heat: the ILO figures, the OSHA-NIOSH app, wearables, the Japanese market, ClimApp, and whether a worker's own feeling is a good guide.
7. Sound diagnosis of engines; apps that check work or spot hazards from a photo; apps that identify a screw or fitting.
8. Language on site; delivery drivers and the last hundred feet; truck drivers and loneliness.
9. Care work, cleaning chemicals, time lost on site.

## What I found, by theme

### 1. The "guidance gap": getting an answer at the moment one is stuck

- **Verified.** A survey of 1,000 skilled-trade workers in the US, UK, Germany and France, run for a vendor (Bourne AI) between 28 May and 14 June 2026, was reported by two trade magazines. 49% said jobs in their field come back for a callback or rework at least sometimes. The most common way to get unstuck is to ask a colleague or supervisor (60.5%). 51% said a lookup takes 16 minutes or more, a quarter said 30 minutes or more. 28% go ahead on their best guess when no quick answer is to be had. 33% already use ChatGPT, Gemini or Claude on the job on their own initiative (42% in building services). 47% said a new hire takes seven months or more to become fully productive. Asked which device they would use, 71% chose the phone in their pocket and smart glasses came last. Workers ranked "reducing mistakes and callbacks" as the first thing they would want AI to do, ahead of code lookups, documentation and training new hires. [PM Magazine, 28 June 2026](https://www.pmmag.com/articles/107553-new-survey-reveals-the-job-tradespeople-most-want-ai-to-solve-in-the-field); [Repairer Driven News, 14 July 2026](https://www.repairerdrivennews.com/2026/07/14/survey-49-of-trade-workers-say-mistakes-caught-by-ai/). I did not see the full report or the questionnaire. The company sells an AI job-guide, so the questions may lean its way.
- **Verified.** In Germany only 4% of craft firms used AI in 2025, in a representative Bitkom survey of 504 firms. [Bitkom, 28 August 2025](https://www.bitkom.org/Presse/Presseinformation/Handwerk-Azubis-Betriebe-Digitalisierung).
- **Verified.** ServiceTitan surveyed 1,017 trades contractors with Thrive Analytics for a 2026 report. The numbers are behind a form, so I have only the design. [ServiceTitan](https://www.servicetitan.com/guides/the-update-2026-state-of-ai-in-the-trades).
- **Inference.** Answering a question a worker types or speaks is now done by the general assistants, and a third of trade workers already use them. What they do not do is notice the mistake the worker did not know to ask about.

### 2. Passing on what cannot be put into words

- **Verified.** The Japan Institute for Labour Policy and Training surveyed manufacturing firms with 30 or more staff between 25 November and 22 December 2025 (20,000 firms sampled, 4,342 valid replies, 21.7% response). Asked what needs to be passed on (several answers allowed): the skill to work accurately and finely 66.3%; the ability to cope when trouble or something unexpected happens 65.2%; the ability to adapt methods 59.7%; **the knack (カン・コツ) of adjusting the work to the situation 52.6%**; the ability to prevent accidents 42.1%; **the ability to put the skill into words and tell it to someone 33.4%**. The most common measure by far is to keep older workers on through re-employment (54.8%); 31.2% try to make skills visible in text, manuals or digital form. [JILPT 調査シリーズ No.271, published 25 November 2026](https://www.jil.go.jp/institute/research/2026/271.html). I read the summary page with its first two tables, not the full report.
- **Verified.** MONOist, reporting on the 2026 manufacturing white paper and the same survey, says only 21.7% of firms use digital technology for passing on skills, and that among firms with 300 or more staff 65.6% of those name AI. Its headline is that two in three firms struggle with passing on skills. [MONOist, 3 July 2026](https://monoist.itmedia.co.jp/mn/articles/2607/03/news055_3.html).
- **Verified.** Ethnographers from IDS watching a car workshop in Soubré, Côte d'Ivoire, describe mechanics diagnosing by sight, hearing, smell and feel, and a routine in which the boss takes one or two apprentices on the test drive after each repair so that they learn what "nothing unusual" sounds and feels like. They call it embodied knowledge and say it is one reason informal apprenticeships are long. [IDS blog](https://www.ids.ac.uk/opinions/long-term-informal-learning-in-workshops-exploitation-or-necessity/).
- **Verified.** Phone apps that listen to an engine exist and are tiny: "EngineEar: Car Health App" shows 100+ downloads on Google Play (updated 24 December 2026) and "AI Car Engine Sound Analyzer" shows 10K+. [Google Play 1](https://play.google.com/store/apps/details?id=app.engineear&hl=en), [Google Play 2](https://play.google.com/store/apps/details?id=com.engineear.ai&hl=en). **Reported** (search-result titles only, the pages refused me): Skoda released a "Sound Analyser" app in 2020 for its dealer technicians, not for owners.

### 3. What the new worker does not see

- **Verified.** 287 workers from 57 US construction workplaces were shown 16 photographs of real sites in which a panel of 17 safety professionals had found 120 hazards. On average the workers recognised about 47% of hazards in the four categories they were best at (gravity 60%, electrical 44%, temperature 43%, motion 43%) and under 10% of chemical and radiation hazards. The study measured recognition from photographs, not on a live site. [Uddin, Albert and others, IJERPH 2020, full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7663096).
- **Verified.** Ontario compensation records for 1999 to 2008 show workers in their first month in a job with over three times the risk of a lost-time injury of workers with more than a year in the job; the risk is highest for new workers over 45. "The key risk factor is newness, not youth." [Institute for Work & Health](https://iwh.on.ca/node/274). I read the institute's summary, not the journal paper.
- **Verified.** Products that find hazards in a phone photo now exist, sold to employers. CompScience, a business insurer, launched "Safe Work Plan" in April 2026: the worker photographs the worksite, adds a short description, and gets hazards and safeguards in seconds. [ISHN, 27 April 2026](https://www.ishn.com/articles/115289-compscience-launches-ai-powered-job-safety-platform-for-frontline-workers). HSI describes the same function inside its safety software. [HSI](https://hsi.com/blog/ai-image-hazard-recognition-ehs). An independent free app, "Construction Safety Analysis", has no ratings on the App Store. [App Store](https://apps.apple.com/app/id6759195163). "Hazard Snap", despite its name, only photographs and reports hazards a person has already seen. [App Store](https://apps.apple.com/in/app/hazard-snap/id6755616917).
- **Verified (abstract only).** A November 2026 paper finds that vision-language models give frequent false struck-by warnings because they react to an excavator and a worker being in the same picture, not to where they are. [arXiv 2611.04112](https://arxiv.org/abs/2611.04112).

### 4. Heat

- **Verified.** The ILO estimates that more than 2.4 billion of the world's 3.4 billion workers are exposed to excessive heat at some point in their work (2020 figures), that 22.87 million occupational injuries and 18,970 deaths a year are attributable to it, and that 26.2 million people live with chronic kidney disease linked to workplace heat stress. Nine in ten exposures happen outside heatwaves. [ILO, April 2024](https://www.ilo.org/resource/news/climate-change-creates-cocktail-serious-health-hazards-70-cent-worlds); [ILO, July 2024](https://www.ilo.org/resource/news/more-workers-ever-are-losing-fight-against-heat-stress).
- **Verified (university news page, not the paper).** A UCL study of food delivery riders in Nanjing during three midday heatwaves found "persistent moderate-to-severe heat stress" while many riders said they felt comfortable, and concluded that "subjective self assessment alone may be insufficient". The page does not give the number of riders. [UCL, October 2026](https://www.ucl.ac.uk/bartlett/news/2026/oct/delivery-riders-may-face-hidden-heat-risks-during-heatwaves-new-study-finds).
- **Verified.** The US government's OSHA-NIOSH Heat Safety Tool shows the heat index for the phone's location and a risk level. NIOSH's page says it "is not receiving updates at this time", that the heat index assumes shade (full sun can add up to 15°F) and that it takes no account of how hard the person is working. The iPhone version has 316 ratings averaging 2.6 out of 5. [NIOSH](https://www.cdc.gov/niosh/heat-stress/communication-resources/app.html); [App Store](https://apps.apple.com/us/app/osha-niosh-heat-safety-tool/id1239425102).
- **Verified.** ClimApp, built by European universities (Lund, DTU, TNO and others), combined the forecast with the user's activity, clothing, body and acclimatisation to give a personal heat or cold warning, free, in 10 languages. [IJERPH 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8583482). I could not find how many people used it or whether it is still maintained.
- **Verified.** In Japan the market is wristbands, not software: a November 2026 round-up lists "Canaria Plus" (Biodata Bank) and "hamon band S" for building sites and factories. [Smartwatch Life](https://www.smartwatchlife.jp/56737/). **Reported** (search-result title only): Japan made workplace heat measures compulsory from June 2025.
- **Reported** (titles only): Kenzen and others sell sweat and heart-rate patches to employers; press coverage in 2024 was about privacy.
- **Inference.** Nothing I found gives a single worker, on an ordinary phone and without a wearable, a warning tuned to the work they are doing. The heat index alone ignores the two things that matter most to a labourer: sun and effort.

### 5. Mixing and dosing

- **Verified.** The ILO counts over 870 million agricultural workers likely to be exposed to pesticides and more than 300,000 deaths a year attributed to pesticide poisoning. [ILO, April 2024](https://www.ilo.org/resource/news/climate-change-creates-cocktail-serious-health-hazards-70-cent-worlds).
- **Verified.** Among 210 small-scale vegetable farmers around Lake Ziway, Ethiopia, nearly 69% did not read or follow the directions on the label and 95% did not know the toxicity colour codes. This is what farmers said in interviews, with field observation alongside. [Journal of Health and Pollution 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8276729).
- **Verified (abstract and methods).** Among 125 farmers in Chitwan, Nepal, literate farmers were about 3.6 times as likely to read the label (adjusted odds ratio 3.56). [2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5154692).
- **Verified.** In a May 2020 US survey for the CDC, 39% of respondents had done something unsafe with household cleaners to prevent infection (bleach on food, cleaner on skin, inhaling or swallowing it). This was at the height of the pandemic and measures intent to disinfect, so it overstates ordinary times. [MMWR, via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7315790).
- **Verified.** A Grand Challenges grant (28 July 2023) funded a team at City University of Hong Kong's Shenzhen institute to build a speech app for low-literacy farmers: speak a question, photograph the label or scan the barcode, hear how to use it. [Grand Challenges](https://gcgh.grandchallenges.org/grant/ai-small-scale-farmers-speech-dialog-application-pesticide-safe-use). I could not find the result.
- **Reported** (I could not open the page): CABI's "Crop Sprayer" app calculates sprayer calibration. A "Pesticide Mix Calculator" appears on the App Store (title seen in search only).

### 6. Company in long hours alone

- **Verified.** CalMatters reported in August 2026 on truck drivers who spend their driving hours on the phone. One Fresno driver is on conference calls with friends at least eight hours a day, six days a week, and calls it "a call of empathy" that also keeps him awake. Another spends 27 hours a week on the phone with his wife and brothers. Some employers forbid it and enforce the ban with in-cab cameras. [CalMatters, 6 August 2026](https://calmatters.org/health/mental-health/2026/08/trucker-mental-health-long-phone-calls/).
- **Inference.** The need is real and people meet it themselves when they have someone to call and are allowed to. General voice assistants can now hold a long conversation. I count this as probably served.

### 7. Knowing the price before saying yes

- **Verified.** A randomised evaluation of Reuters Market Light, an SMS service that sent Indian farmers prices, weather and crop advice for about US$1.50 a month, "showed no effect of the intervention on prices, crop losses, or cultivation practices". It had about 25,000 subscribers at the time. [J-PAL summary of Fafchamps and Minten](https://www.povertyactionlab.org/evaluation/improving-price-negotiations-and-profits-through-sms-based-agricultural-information).
- **Verified.** Esoko, the best-known African market-price service (Ghana, from 2007), lost money on prices and stopped selling them as a stand-alone service at the end of 2016; collecting prices with people in markets cost too much. [ICTworks, January 2018, quoting Esoko's then chief executive](https://ictworks.org/esoko-agricultural-market-prices-failures).
- **Verified.** For ride-hail and delivery drivers, third-party apps (Mystro, Maxymo, GigU) read each offer and accept or reject it by the driver's rules, for $5 to $19 a month. In July 2025 Uber and Lyft began warning drivers that using them could end their accounts. Uber sued GigU in Brazil and lost. [The Hustle, 28 July 2025](https://thehustle.co/news/the-third-party-apps-uber-and-lyft-are-trying-to-kill).
- **Inference.** This is new information about N008 (get a fair price for what they sell). The price services failed for two different reasons: a price sent by message did not change what farmers were paid, and gathering prices by hand cost more than farmers would pay. The driver apps work and are being shut out by the platforms.

### 8. Glasses and the "expert beside you"

- **Verified.** Daqri, which made augmented-reality headsets for industry and had raised about $275 million, closed in September 2019. [TechCrunch](https://techcrunch.com/2019/09/12/another-high-flying-heavily-funded-ar-headset-startup-is-shutting-down). Google stopped selling Glass Enterprise Edition on 15 March 2023 and ended support on 15 September 2023. [The Register](https://www.theregister.com/2023/03/16/google_enterprise_glass_discontinued/).
- **Verified.** A January 2025 review of the "Live AI" mode on Meta's Ray-Ban glasses found that it often states the obvious. [Digital Watch](https://dig.watch/?p=202774).
- **Verified (abstracts only).** Research on an assistant that watches first-person video and catches a mistake in a procedure is active and unsolved: a 2025 survey names error detection as one of three core tasks, and a September 2026 paper says the usual test protocol is so weak that "a fixed-time rule that never looks at the video" competes with the methods. [arXiv 2511.13261](https://arxiv.org/abs/2511.13261); [arXiv 2609.20638](https://arxiv.org/abs/2609.20638).
- **Verified.** "CodeBuddy: Field Compliance AI", which lets a tradesperson show it the work and ask about the code hands-free, has 10+ downloads on Google Play. [Google Play](https://play.google.com/store/apps/details?id=com.codebuddy.app&hl=en). InspectMind (Y Combinator) checks drawings, not finished work. [YC](https://www.ycombinator.com/launches/OtS-inspectmind-ai-the-ai-checker-agent-for-construction).
- **Reported** (titles only; the pages refused me): Viture and Nvidia announced "Helix" safety glasses in June 2026 that give workers real-time guidance and warnings, for enterprises.

### 9. Other things I looked at and set down briefly

- **Time on the tools.** The Construction Industry Institute's activity analysis found that preparation and time on task "rarely exceeds 50%" of a craft worker's day. [ENR, 2011](https://www.enr.com/articles/2865-don-8217-t-blame-the-workers). The rest is waiting, walking, looking for things and getting instructions. One person's software cannot fix most of that.
- **Language on site.** A pilot survey of 12 UK construction managers reported non-English-speaking operatives at 34% of the workforce on average. [RICS](https://ww3.rics.org/uk/en/journals/built-environment-journal/site-safety-risks-language-gap.html). Construction Dive describes Spanish speakers sitting through training they did not understand. [Construction Dive](https://www.constructiondive.com/news/spanish-language-safety-construction-communication/758886/). Products exist: Need2Say (7 ratings on the App Store, sold to employers), Benetics, Boostlingo, and the translation built into phones and earbuds.
- **Farm advice by voice.** Chat and voice advisers for small farmers are running at scale (a paper on the AIEP initiative in Kenya and Bihar reports an 800-farmer study with a net promoter score near 60; a search-result title says Digital Green's assistant passed one million users). [arXiv 2601.11537](https://arxiv.org/html/2601.11537v1). I treat this as served.
- **The last hundred feet.** Delivery drivers lose minutes at each large building finding the unit. Beans.ai maps apartment complexes and sells to carriers. [FreightWaves](https://www.freightwaves.com/?p=474313); [The Rideshare Guy](https://therideshareguy.com/beans-app-review/). Served, and one driver alone cannot make the map.
- **Naming an unknown part.** Partpic (2013, bought by Amazon in 2016) became Amazon's Part Finder in 2018. [Failory](https://www.failory.com/amazon/partpic); [TechCrunch](https://techcrunch.com/2018/07/19/amazons-new-ar-part-finder-helps-you-shop-for-those-odd-nuts-and-bolts). I could not establish whether Part Finder still exists. A search in December 2026 shows a dozen new small apps that identify screws and threads from a photo. Probably served now; I leave it out.
- **Proof of hours.** Jornaler@ (New York day-labour centres with Cornell, launched 21 November 2016) let day labourers log hours and report bad employers. [Cornell](https://news.cornell.edu/node/286833). The US Department of Labor has a timesheet app. I found no usage figures. Both are records the worker must keep, so they fail the round-one lesson; I leave this out.
- **Lifting and posture.** The Cochrane page on handling advice would not open for me. I leave this out.

## The needs I would stand behind

Numbering is mine (H1 to H7). None of these is in the list of 122, though H1 and H2 sit inside N011 and N016, H5 touches N117, and H7 is new information about N008.

### H1. Be told about the danger you did not know to look for

A person new to a job, a site or a task does not see about half of what could hurt them, and nobody is standing next to them.

- **Who and how many.** Every worker in a first month, and anyone doing an unfamiliar manual task at home. Round one counted about 395 million work injuries a year (N011). New workers carry three times the lost-time injury risk (verified, IWH). US construction workers recognised about 47% of hazards in their best categories and under 10% of chemical ones (verified, Uddin and others).
- **What people do today.** Induction talks, toolbox talks, and learning from a near miss.
- **What exists.** Employer-bought photo tools from 2026 (CompScience Safe Work Plan; HSI). A free independent app with no ratings. Camera systems on fixed CCTV for large firms.
- **Why unmet.** The tools are sold to safety departments, not to the worker, and they wait for a photo. The models give false alarms (verified, arXiv 2611.04112). A worker who does not know there is a hazard does not know to take the photo.
- **What changed.** Vision-language models that read a scene from one phone photo, since 2024 to 2025.
- **Best argument against.** It exists already in weak form and the general assistants can do it if asked. A tool that cries wolf will be ignored within a week.
- **My guess:** probably exists (new, tiny, employer-sold).

### H2. Have experienced eyes on the work before it is covered up

People who work with their hands want to know that a piece of work is right before the wall is closed, the engine is reassembled or the customer has gone, and the experienced person who would glance at it and say "not like that" is not there.

- **Who and how many.** Tradespeople, mechanics, assemblers, cooks, and anyone doing a repair at home. In the Bourne survey 49% said work comes back at least sometimes, and catching mistakes was the first thing workers wanted from AI (verified as reported by two magazines; vendor survey).
- **What people do today.** Ask a colleague (60.5%), send a photo to a friend in the trade, or go ahead on a best guess (28%).
- **Who tried.** Remote-expert glasses: Daqri (closed 2019), Google Glass Enterprise (ended 2023). They put a distant human in the worker's view and needed an employer to buy headsets. In 2026: CodeBuddy (10+ downloads); Viture Helix glasses for enterprises (reported).
- **Why unmet.** The old products needed a human expert on the other end and costly headsets. The new ones answer when asked. Catching a mistake unasked is still a research problem (verified, abstracts).
- **What changed.** A phone can now look at finished work and talk about it; glasses with cameras cost a few hundred dollars; a third of trade workers already ask a general assistant.
- **Best argument against.** A general assistant with a camera already does the asked-for half. The unasked half may not be reliable enough for wiring or gas, where a wrong "looks fine" is worse than silence.
- **My guess:** tried but failed.

### H3. Know when the heat has gone too far, because your own feeling does not tell you

- **Who and how many.** More than 2.4 billion workers (verified, ILO), and anyone gardening, playing sport or walking in a hot spell.
- **What people do today.** Go by feel, by thirst, by what the foreman allows.
- **Who tried.** OSHA-NIOSH Heat Safety Tool (316 ratings, 2.6 stars, no longer updated; heat index only). ClimApp (research app, personal model, 10 languages; uptake unknown). Employer wearables (Kenzen and others; Canaria and hamon in Japan).
- **Why unmet.** The public apps know the weather and nothing about the person. The devices that know the person are bought by employers. Feeling is a poor guide (verified at news-page level, UCL Nanjing).
- **What changed.** Hotter summers and new rules (Japan 2025, reported). Phones and cheap watches carry motion and heart-rate sensors, and forecasts are hourly and local.
- **Best argument against.** The worker usually cannot stop when told to: pay by the piece and the foreman decide. A warning without the power to act on it may only add worry. And a phone alone cannot measure core temperature.
- **My guess:** tried but failed.

### H4. Get the mix and the dose right from the container in your hand, without reading the label or doing the sum

- **Who and how many.** Over 870 million farm workers exposed to pesticides (verified, ILO); cleaners and domestic workers; anyone diluting bleach, weedkiller or medicine for an animal.
- **What people do today.** Ask the shopkeeper, copy the neighbour, measure by bottle cap. 69% of the Ethiopian farmers did not read or follow the label (verified).
- **Who tried.** The 2023 Grand Challenges speech-app grant (result not found). CABI Crop Sprayer (reported). Calculator apps that need the numbers typed in.
- **Why unmet.** The calculators assume the user can read the label and knows their tank size and field area. Labels are often not in the farmer's language.
- **What changed.** A phone can now read a crumpled label in any script, and speak the answer in a local language.
- **Best argument against.** A general assistant can already read a label aloud. A wrong dose spoken with confidence could do harm, and the farmer's real constraint may be the dealer's advice and the price, not the arithmetic.
- **My guess:** unknown.

### H5. Learn the knack that the old hand cannot put into words

People learning a craft need to know what "right" looks, sounds and feels like, and the person who knows cannot explain it. The learner needs something to check their own eye and ear against.

- **Who and how many.** Every apprentice and new hire in a manual trade, and every amateur. In Japan 52.6% of manufacturers name the knack as what must be passed on and 33.4% name the ability to put a skill into words (verified, JILPT). Informal apprenticeship is the main training route in much of West Africa (verified, IDS).
- **What people do today.** Stand beside the master for years. Watch videos, which cannot look back at the learner's work. Firms keep the old workers on (54.8% in Japan).
- **Who tried.** Engine-sound apps (100+ and 10K+ downloads); Skoda's dealer-only Sound Analyser (reported). Firms' video manuals (only 21.7% of Japanese manufacturers use any digital tool for this).
- **Why unmet.** The knowledge is in the senses. Until recently software could neither hear nor see well enough, and the master's standard was never recorded.
- **What changed.** Models that take sound and video. New information for N117 too: the survey says the bottleneck is the veteran's ability to verbalise, and a system that watches and asks could do the verbalising.
- **Best argument against.** Much of the knack is touch and force, which a phone cannot sense. For sound and sight the tiny download counts suggest either weak demand or poor accuracy.
- **My guess:** unknown.

### H6. Have a voice for company through long hours of solitary or monotonous work

- **Who and how many.** Long-distance drivers, night guards, cleaners, pickers, machine minders. Round one found 48% of EU workers do monotonous work (N013).
- **What people do today.** Hours-long phone calls with family and friends (verified, CalMatters), radio, podcasts.
- **What exists.** The phone call; voice modes in general assistants.
- **Why not fully met.** Some employers ban calls. Family is asleep on the night shift.
- **Best argument against.** People already meet it with other people, which is better. This is the crowded field of AI companions.
- **My guess:** probably exists.

### H7. Know today's fair price before you sell or say yes (new information about N008)

- **Who and how many.** Small farmers, market sellers, day labourers, gig drivers. Round one counted nearly 300 million workers under US$3 a day.
- **Who tried.** Reuters Market Light (no effect on prices in a randomised trial). Esoko (stopped selling prices in 2016). Mystro, Maxymo, GigU (work, and are being blocked by Uber and Lyft since July 2025).
- **Why it failed.** A price by text did not change the farmer's bargaining position. Collecting prices by hand cost too much. For drivers, the platform owns the screen.
- **What changed.** Voice advisers reach a million farmers; prices can be gathered from the users themselves.
- **Best argument against.** The trial says information was not the binding constraint: the farmer still had one buyer and no transport.
- **My guess:** tried but failed.

## What I could not find or open

- Reddit and most forum threads: the search tool returned almost no forum pages, and the one forum link I tried (iboats) was dead. This strand therefore has surveys and studies but little unprompted worker voice. That is a real gap.
- The full Bourne AI report and its questionnaire; the full ServiceTitan report (behind a form).
- The full JILPT report beyond the summary page.
- The UCL rider paper itself (the news page gives no sample size).
- NIOSH and GAO documents on wearables (refused); the Cochrane page on handling advice (refused); pages on the Skoda app and on Viture Helix (refused); the Springer paper on pesticide advice (refused); the CABI Crop Sprayer page (refused).
- Usage figures for the OSHA-NIOSH app beyond its rating count, for ClimApp, Jornaler@ and the Labor Department's timesheet app.
- Whether Amazon's Part Finder still exists.
- Anything solid on kitchens, shops and markets, cleaning or paid care work beyond what is above. I ran one search on home care aides and read nothing from it. These sectors are under-researched here.
- Drowsy driving on a phone: I ran one search and read nothing.
