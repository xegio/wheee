# Stage 3 check: Keeping track of the recurring obligations of adult life

Date of research: 25 December 2026. One session, about 65 sources opened.

Evidence tags used below: **verified** = I opened the page in this session and it states this; **reported** = I only have it second-hand (a search-result title, or a claim relayed by a page I could not trace to its origin); **inference** = my reasoning or unchecked background knowledge.

Method note: the WebFetch tool's shared allowance ran out after six calls. Every later page was fetched with curl and read with python/bs4, often through keyword extraction, so for long pages I saw the matching passages and not always the whole page. No fact in these notes comes from stored memory (I read one memory note, about the reading-log convention, and followed it).

## The need

People need to keep track of the scattered, recurring obligations that institutions place on them (passport, driving licence, visa; vehicle test, tax and insurance; other insurance; tax returns; benefit and health-coverage re-certification; check-ups, screenings and vaccinations; warranties; self-renewing subscriptions and contracts; school and childcare dates), and to be warned in good time, with what will be needed, before a small lapse becomes a penalty or a lost entitlement.

The job has two halves, and the evidence is different for each:

1. **The warning**: "this is due on date X" reaching the person in time.
2. **The register**: one place that knows all of a household's obligations across institutions, fills itself, looks years ahead, and says what will be needed.

## Search log (25 December 2026)

Web searches (problem side):
- reddit "how do you keep track of" renewals passport license registration insurance expiration dates
- Hacker News "Ask HN" how do you keep track of life admin renewals documents deadlines
- reddit "life admin" app "stopped using" OR "too much effort" OR "manual entry" renewals reminders calendar is enough
- drivers forgot MOT expired survey million 2026 Direct Line OR RAC OR AA
- HMRC self assessment reminders sent ... "forgot" reasons missed deadline 2026
- DVLA sends reminder before photocard driving licence expires D798 how many expired licences 2026
- survey how people keep track of appointments paper calendar vs phone calendar percent YouGov OR Pew
- CHI study household paperwork "personal information management" bills documents reminders families "life admin" research
- Medicaid ex parte renewal rate 2026 share of renewals automatic KFF procedural disenrollment

Web searches (solution side, eleven different names for a possible product):
- "life admin" app reminders renewals passport MOT insurance all in one place
- document expiry reminder app passport licence Google Play downloads
- Trustworthy family operating system users funding 2026
- Rocket Money number of users 2026 subscription tracking members
- github self-hosted warranty tracker OR "document expiry" OR "subscription tracker" Warracker Wallos Homebox stars
- 1Password Watchtower expiring items passport driver license credit card expiry notification
- Realworld "automate adulthood" app funding users raised
- Lloyds "Manage Your Car" app feature MOT insurance reminders
- Propel app Medicaid SNAP renewal recertification reminders users million 2026
- Manilla OR FileThis OR Doxo household bills documents reminders app shut down why post-mortem
- Yohana family concierge shut down why Panasonic
- Ohai.ai OR "Milo" family AI assistant shut down OR pivot OR users 2026
- Poke AI assistant Interaction Company users 2026 email reminders iMessage
- "Instinct" OR "Muse" AI personal assistant 2026 launch email calendar proactive reminders

Web searches (features inside large products, and government services):
- Gmail AI Inbox Gemini surfaces bills due deadlines renewals to-dos 2026 rollout
- Gemini app proactive "daily brief" OR "personal intelligence" Gmail deadlines bills reminders free users 2026
- Apple Intelligence Reminders suggested reminders from Mail bills renewals iOS 26 iOS 27 Wallet document expiry
- ChatGPT Pulse tasks Gmail calendar connector proactive reminders bills renewals 2026 (and a second query on free/Plus availability)
- Samsung "Now Brief" OR Microsoft Copilot consumer Outlook proactive reminders bills renewals deadlines email 2026 (and a second Samsung query)
- GOV.UK MOT reminder service number of subscribers reminders sent
- DVLA "Driver and vehicles account" reminders email text vehicle tax driving licence renewal number of accounts
- Service NSW app digital renewal reminders notifications registration licence number of users
- passport expiry reminder government service ... HM Passport Office OR "State Department" OR "Australian Passport Office" 2026
- NHS App users 2026 million screening invitations vaccination reminders sent through app
- DigiLocker registered users 2026 crore documents issued expiry reminder
- 交管12123 注册用户 亿 驾驶证 期满换证 提醒 2026
- 支付宝 OR 微信 证件到期提醒 驾驶证 年检 提醒 功能 卡包 用户
- DMCC Act subscription contracts regime reminder notices before renewal commencement date

Other places:
- Google Play store pages for 14 apps (download bands and review counts read from the page).
- Apple App Store pages for 10 apps (rating counts read from the page; five pages came back empty).
- Hacker News search (Algolia) for "life admin" and "life admin renewals reminders".
- GitHub API (refused in this session), Reddit search (blocked), iTunes lookup service (returned nothing).

## What exists

### A. Reminders sent by the institution that owns the obligation

**A1. GOV.UK MOT reminder service (DVSA, UK). Government service, active.**
- Does: free text or email prompt one month before a vehicle's annual test is due. **verified** (DVSA bulletin, 31 Oct 2023).
- Adoption: 5 million sign-ups by 31 Oct 2023 (**verified**, same bulletin). At 4 million sign-ups DVSA said this was "over 10% of the vehicles that need an MOT" (**verified**, DVSA blog, 21 Oct 2022). So about one vehicle in eight in late 2023 (**inference**: 5 million against at most 40 million).
- Falls short: opt-in, one obligation only, one sign-up per vehicle. Lapses stay high: 16% of Kwik Fit's online MOT bookings in July to December 2025 were made after the MOT had expired and 22% of tests took place after the due date (**verified**, Kwik Fit company data); in a OnePoll survey of 2,000 UK drivers for Confused.com (10 to 14 Oct 2025) 20% said they had missed an MOT, and 46% of those said they forgot the date (**verified**, company-commissioned survey). Users also complained that it was hard to see or change what they had signed up for (**verified**, DVSA blog 2022).
- https://www.gov.uk/mot-reminder

**A2. DVLA Driver and vehicles account and paper reminders (UK). Government service, active.**
- Does: shows driver and vehicle details in one place, vehicle tax reminders by text or email in place of the default paper reminder, online photocard renewal. **verified** (DVLA blog 6 Sep 2024; GOV.UK news 9 Apr 2024).
- Adoption: more than 890,000 accounts by 9 Apr 2024; more than 2 million by 6 Sep 2024 (**verified**). Against roughly 40 million-plus licence holders this is a small share (**inference**, denominator not checked).
- Falls short: covers DVLA matters only. More than 900,000 expired photocard licences were reported in Oct 2022 (**reported**, ITV headline in search results; page timed out).
- https://www.gov.uk/driver-vehicles-account

**A3. HMRC Self Assessment communications (UK). Government service, active.**
- Does: a "comprehensive Self Assessment communications programme" in three phases plus paid advertising from late December to the end of January. **verified** (HMRC campaign tracking survey 2025 to 2026).
- Adoption/effect: after the 2025-26 campaign 72% of surveyed filers typed the correct deadline; 35% recalled email reminders; sample 513 before and 535 after (**verified**). 11.48 million filed by 31 January 2026 out of "more than 12 million" expected (**verified**, HMRC press release 3 Feb 2026). That implies at least about half a million late filers (**inference**); the project's earlier "about 1 million" figure is not in the page I opened.
- Falls short: everyone in the system is reminded, and hundreds of thousands still file late. This is the clearest sign that for tax returns the binding problem is doing the task, not knowing the date (**inference** from the two verified facts).
- https://www.gov.uk/government/publications/self-assessment-campaign-tracking-2025-to-2026

**A4. Service NSW digital registration reminders (Australia). Government service, active.**
- Does: email, account inbox and app notifications six weeks before, two weeks before and one day after registration expiry; from May 2026 an extra SMS the day after expiry. People who do not opt in still get a paper reminder about six weeks before. **verified** (NSW ministerial release, 12 May 2026).
- Adoption: "almost one million people" on digital reminders; sign-up messages going to "up to 4.5 million people" (**verified**).
- Falls short: "more than 50,000 motorists were fined for driving unregistered and uninsured" last year; the minister says "many vehicle registrations are not renewed on time because paperwork is misplaced or simply forgotten" (**verified**).
- https://www.nsw.gov.au/ministerial-releases/rego-reminder-texts-to-help-prevent-accidental-fines

**A5. Singapore ICA notices through Singpass. Government service, active.**
- Does: a hardcopy letter nine months before passport expiry; since 1 Sep 2020 push notifications in the Singpass app or by SMS for identity card and passport matters. **verified** (ICA page, last updated 18 Oct 2026).
- Adoption: not found (applies by default to residents with Singpass accounts, per the page).
- Falls short: identity documents only. No evidence of failure found.
- https://www.ica.gov.sg/

**A6. US State Department passport renewal emails. Government service, active as of Dec 2023.**
- Does: email to holders whose passport expires within 12 months; launched November 2023; only if an email address was on the original application. **verified** that Thrifty Traveler reports this with a spokesperson's confirmation (19 Dec 2023); the State Department's own page refused my request (HTTP 403), so the underlying fact is **reported**.
- Adoption: not found.
- Falls short: depends on a 10-year-old email address still working (**inference**).

**A7. NHS App messages (England). Government service, active.**
- Does: appointment reminders, screening invitations and test results by push notification. **verified** (GOV.UK press release, 7 June 2025).
- Adoption: "almost 20 million are opted in to receive healthcare messages via the NHS App"; 270 million messages expected in the year (**verified**).
- Falls short: "around 30% of people missed a screening appointment" in 2023 to 2024 (**verified**, same release). Health only.

**A8. Automatic renewal by the institution (US Medicaid "ex parte" renewals). Government practice, active.**
- Does: the state renews coverage from data it already holds, with no form from the person. Among people who kept coverage, the share renewed this way rose from 51% to 70% between month 1 and month 12 of the unwinding. **verified** (KFF).
- Falls short: procedural disenrollments were still 66% to 74% of all disenrollments (**verified**, KFF). The obligation disappears only for those the data can confirm.
- https://www.kff.org/medicaid/how-did-medicaid-renewal-outcomes-change-during-the-unwinding/

**A9. China: Jiaoguan 12123 app. Government service, active.**
- Does: driving licence renewal fully online in many cities, from 90 days before expiry. **verified** (Tencent News article, 2 July 2026). Nationally 116 million replacement-licence and similar transactions were done online in 2025; 559 million drivers (**verified**, gov.cn, Jan 2026).
- Reminder function and user numbers: **not checked**. I believe it sends expiry notices, but I did not open a source for that (**inference**).

**A10. DigiLocker (India). Government service, active.**
- Does: government-issued documents in a digital wallet. 72.43 crore (724 million) registered users (**verified**, IANS via Free Press Journal, 12 Aug 2026).
- Falls short for this need: it is a document store; I found no evidence of expiry reminders (**not checked** beyond one search).

**A11. Rules that force sellers to remind (UK DMCC Act subscription regime). Regulation, not yet in force.**
- Will require reminders before free trials and 12-month-plus contracts renew, and a 14-day renewal cooling-off period. Start now expected spring 2027 after repeated delay. **verified** (Lewis Silkin note, 2 Apr 2026).

### B. General tools already in people's pockets

**B1. Phone calendar and reminder apps (Google Calendar and Tasks, Apple Calendar and Reminders, Outlook and Microsoft To Do).**
- Does: a repeating event with advance alerts. This is the standard answer whenever someone asks: on Ask MetaFilter (Dec 2022) the top answers were Google Calendar with recurring events and layered notifications, then Todoist, OmniFocus, Trello; a Tildes thread names Outlook calendar, Microsoft To Do and iOS Reminders; a Hacker News thread (Dec 2026) names Apple Notes plus Reminders, Obsidian, Trello. **verified** (three threads).
- Adoption: in ECAL's survey of 1,000 Australians aged 18 to 64, 46.7% relied most on a mobile calendar and 23.3% on a desktop calendar (70% digital), 28.3% on paper (**verified**, but a calendar-marketing company's own survey, about 2018). How many people actually enter multi-year renewals: **not found**.
- Falls short: the person must already know the obligation exists and type it in; nothing says what will be needed; the Ask MetaFilter asker says the phone calendar "can't give me a bird's eye view of tasks that might be, say, 1-3 years away" (**verified**).

**B2. Google: Gmail AI Inbox and Gemini Daily Brief. Features of a larger product, active, new in 2026.**
- Does: AI Inbox "lets high-stakes items - like a bill due tomorrow or a dentist reminder - rise to the top" and extracts "action items, deliverables, and deadlines" from email. Announced 8 Jan 2026 for trusted testers; expanded on 15 Oct 2026 to paid Workspace plans, US and US English only. **verified** (Google blog; Workspace Updates). Gemini Daily Brief, introduced May 2026, builds a morning list from Gmail, Calendar and past chats with a "Top of mind" section for "tasks with upcoming deadlines"; free for US personal accounts since early September 2026 if Personal Intelligence, Memory and the Workspace link are switched on; "US-only. English-only. 18+." **verified** (9to5Google 8 Sep 2026; Google's product page).
- Adoption: Gmail has 3 billion users (**verified**, Google's claim, Jan 2026). Number of people using AI Inbox or Daily Brief: **not found**.
- Falls short: sees only what arrives in Gmail and Calendar, so nothing for paper letters or for obligations nobody writes to you about; a daily horizon, with no evidence of a standing register of dates years ahead or of what will be needed (**inference** from the feature descriptions); opt-in; one country and one language.

**B3. Apple: Reminders, and Apple Intelligence in iOS 26 and iOS 27. Features of a larger product, active.**
- Does: iOS 26 can suggest reminders from text the user shares to Reminders ("key action items from emails"); the user must select the text and share it, on iPhone 15 Pro or later. **verified** (Apple Support). iOS 27 (Sept 2026) adds Siri with "personal context understanding" across Messages, Mail, Calendar, Notes and Reminders, natural-language creation of reminders and events, and Mail "Suggestions"; English first, 10 languages by December 2026. **verified** (9to5Mac 8 Dec 2026 and 29 Sep 2026; TechCrunch 14 Nov 2026).
- Falls short: nothing I opened describes Apple proactively tracking renewals or document expiry; the verified features act when asked (**inference** on the absence). Not available in mainland China (**verified**, Apple Support).

**B4. Samsung Now Brief bill reminders. Feature of a larger product, active (One UI 9, Aug 2026).**
- Does: bill payment reminders in the daily brief, linked to Samsung Wallet, designed for users in India. **verified** (SammyFans, 17 Aug 2026; SamMobile refused my request). A broader "daily briefing" is rumoured for One UI 9.5 (**reported**, search-result titles).

**B5. ChatGPT Pulse (OpenAI). Feature of a larger product.**
- Does: overnight personalised briefs, can use connected email and calendar. Launched 25 Sep 2025 for the $200-a-month Pro plan only, with a stated aim to reach all users. **verified** (TechCrunch). Status and availability in late 2026: **not checked** (OpenAI's help page returned 404 to curl).

**B6. Meta Muse. Product of a large company, active, launched 8 Sep 2026.**
- Does: a personal agent in its own app and in WhatsApp that "helps people stay on top of things", remembers details, acts unprompted, can connect to email, fill in forms. US first (iOS, Android, web, WhatsApp), "free for most of what people need"; later Singapore. **verified** (Meta newsroom; TechRepublic).
- Adoption: **not found**. No evidence either way that it keeps a register of renewals.

**B7. Poke (The Interaction Company). Startup product, acquired.**
- Does: an assistant reached by iMessage, SMS, Telegram or WhatsApp; "managing emails, reminders, and to-dos were among Poke's most common use cases". "Hundreds of thousands" of users, more than 100 million messages in three months; "expensive to run, making it difficult to turn a profit"; bought by Cognition in July 2026 in a deal valuing it in the "low nine figures". **verified** (TechCrunch, 24 July 2026).

### C. Dedicated commercial products

**C1. Trustworthy, "The Family Operating System". App and service, active.**
- Does: a household vault with AI answers and "Intelligent Reminders".
- Cost: Free plan has no Intelligent Reminders; Silver $10, Gold $20, Platinum $40 per month, paid annually. **verified** (pricing page).
- Adoption: "10K+" downloads and 26 reviews on Google Play (**verified**, Dec 2026). Raised $19.7 million in total by April 2022 (**verified**, company blog). User numbers: **not found**; iOS rating count could not be read.
- Falls short: the reminder function costs at least $120 a year, and adoption on Android, the only store where I could read a number, is tiny.
- https://www.trustworthy.com/pricing

**C2. Quicken LifeHub. Product of an established company, active.**
- Does: guided vault with smart folders, phone capture of IDs, and "renewal and date awareness". $1.99 a month introductory ($3.99 list), billed annually, as of April 2026. **verified** from Quicken's own blog (vendor content, so treat the framing with care).
- Adoption: **not found**.
- The same Quicken post names AnnualVault, RemindMe, Warranty Keeper, Everplans and FamilyWall as neighbours (**reported**; I did not open them, apart from RemindMe below).

**C3. Rocket Money (subscriptions and bills, US). App, active.**
- Adoption: "10M+" downloads and 144K reviews on Google Play; 419K ratings (4.5) on the US App Store (**verified**, Dec 2026). 1 million premium members in Sept 2021 (**verified**, company blog).
- Falls short for this need: covers recurring charges visible in a linked bank account. Not licences, tests, filings, re-certifications or health.

**C4. Cozi Family Organizer. App, active.**
- Adoption: "5M+" downloads and 123K reviews on Google Play; 406K ratings (4.8) on the US App Store (**verified**).
- Falls short: a shared family calendar with manual entry; same limits as B1 (**inference**).

**C5. 1Password expiry alerts. Feature of a larger product, active.**
- Does: since early 2025 an expiry date can be set on any item, with a chosen lead time, and alerts appear in Watchtower; the announcement uses the expired-passport-at-the-airport example. **verified** (1Password blog). "1M+" downloads on Google Play (**verified**).
- Falls short: manual entry; alerts live inside a password manager most people do not have (**inference**).

**C6. Car-admin reminders from companies that want the booking (UK): Lloyds "Manage Your Car", the Confused.com app, Kwik Fit's free MOT reminder.**
- Does: Lloyds added a feature to its banking app that "brings together reminders for MOTs, servicing and insurance". **verified** (Car Dealer Magazine, 18 June 2026; Lloyds' own release returned an error page). Confused.com offers MOT, tax and insurance reminders in its app, and Kwik Fit advertises a free MOT reminder service (**verified** on their pages).
- Demand evidence from the same Lloyds-commissioned survey: 21% of drivers have forgotten a car admin date; 42% find car admin difficult (59% of those aged 25 to 34); 11% of those who missed something paid more as a result (**verified** as reported by Car Dealer Magazine; sample size and dates not given).
- Adoption of the features: **not found**.

**C7. Propel (US benefits). App, active.**
- Does: benefits balance app that ran in-app Medicaid renewal nudges during the unwinding. "Over 5 million households nationwide use the Propel app each month" (**verified**, company post, 11 Sep 2023).
- Falls short: benefits only.

**C8. The long tail of single-purpose "document expiry reminder" apps. Apps, mostly new, active.**
- Google Play download bands (**verified**, Dec 2026): Expiro "1+" (updated 13 Dec 2026); DocStow "10+"; ALTime Docs "10+"; NCHRG: Your Life, One Place "10+"; Keepdate "100+"; Proof Pocket "1K+"; DocuMe "1K+". None shows a rating.
- US App Store rating counts (**verified**): RemindMe - Document Expiration 4 ratings; RenewalKit 1; ExpiNotif 1; Renewal Vault none.
- Search results show many more launched in 2026 (ExpiryGuard, Toki, Docs Alert, Expirify, Renewal Keeper, DatesTracker) (**reported**, titles only).
- Falls short: all rely on manual entry or a photo of the document; none has found users.

**C9. Named but not verified: Realworld ("Automate Adulthood"), GetReminded (Australia), Lifemin, LifeTidy, Caura (UK car admin).** Realworld raised $3.4 million in 2021 and $3.2 million in 2022 and relaunched in January 2025 as an "all-in-one life management platform" (**reported**, search-result titles; the press release refused my request). Store pages for these returned empty.

**C10. Open source: Warracker (warranties), Wallos (subscriptions), Homebox, paperless-ngx.** Exist (**reported**, search results). Star counts and activity: **not checked** (GitHub API refused). They need a home server, so they are out of reach for ordinary people (**inference**).

## What people do without software

- **Wait for the letter.** The default in every system I checked is that the institution writes to you: NSW posts a paper reminder six weeks before registration expiry unless you opt for digital; Singapore posts a letter nine months before passport expiry; DVLA posts vehicle tax reminders unless you switch to text or email (**verified** for all three). This is the most common "system", and it costs nothing.
- **Let it renew by itself.** Insurance auto-renewal, direct debits, and automatic (ex parte) benefit renewals remove the tracking job altogether; 70% of successful Medicaid renewals were automatic by the end of the unwinding (**verified**, KFF). Share of insurance and tax on automatic payment: **not checked**.
- **Paper diary, wall calendar, memory, a spouse.** 28.3% of Australians surveyed relied most on a paper diary or planner, and the "other" answers included "brain", "wife", "head" and "memory" (**verified**, ECAL company survey, about 2018). YouGov (June 2024) headlines that more than two in five Britons mix physical and digital tools for notes, to-do lists and calendars (**verified** headline; I could not read the chart's figures).
- **Email and scraps.** A study of 30 people's home records found "frequent use of e-mail to manage records and the use of micro-notes and reminders" (**verified**, Information Research 27(2), mostly Australian participants).
- **How good is it?** Good enough for most people most of the time: more than nine in ten Self Assessment filers met the January 2026 deadline (**inference** from 11.48 million of 12 million-plus) and 80% of UK drivers surveyed did not report ever missing an MOT (**inference** from the 20% who did, OnePoll for Confused.com). It fails a steady minority: one MOT booking in six is late, and the paper route is the weak one for benefits, where most disenrollments are procedural (**verified**, Kwik Fit; KFF).

## Abandoned attempts and why they died

- **Manilla** (Hearst-backed, 2011 to 1 July 2014): one place for bills, statements and reminders. Closed because it "was unable to achieve the scale necessary to make the economics of the business viable". **verified** (TechCrunch, 9 May 2014).
- **Milo** (family assistant, about 2020 to 12 Jan 2026): the founder, after six years: "we're still too early. Too early to build the kind of AI that reliably, delightfully, powerfully lightens the load without adding it back somewhere else", and a screen showing everything "only mattered if you also solved for whose labour got all that info on there in the first place"; she also says the category needs new pricing models. **verified** (founder's post).
- **Ollie** (family assistant reading email and calendar; raised $5.5 million in 2023 and $2 million in 2025; closed 6 Nov 2026): "We got close, but ultimately couldn't keep up ... With Muse, Instinct, and others entering the space, it became harder to stand out, grow, and raise the capital we needed". **verified** (TechCrunch, 30 Oct 2026).
- **Yohana** (Panasonic, human-plus-app household concierge by subscription, launched in the US in 2021, closed 30 Jan 2026): Panasonic cited a "comprehensive assessment of the business environment". **verified** (Channelnews).
- **Poke**: not dead, but sold in July 2026 because it was "expensive to run, making it difficult to turn a profit" despite hundreds of thousands of users. **verified** (TechCrunch).
- **FileThis**: shutting down (**reported**, forum thread title only; reason not checked).
- Pattern (**inference**): three causes repeat. The product is only as good as what the household types into it; households will not pay enough to cover the cost; and since 2026 the owners of the inbox and the phone do the automatic part for free.

## Signs of demand

- Lapse counts stay large even with reminders in place: 16% of Kwik Fit online MOT bookings after expiry (Jul to Dec 2025); 20% of UK drivers have missed an MOT and 46% of those forgot the date; 21% have forgotten a car admin date (Lloyds); more than 50,000 NSW fines for unregistered driving in a year; at least half a million late UK tax returns in January 2026. (**verified** except the last, which is **inference** from verified totals. Three of these are company surveys or company data.)
- People take official reminders when offered at the right moment: 5 million MOT reminder sign-ups, almost 1 million NSW digital reminder users, almost 20 million NHS App message opt-ins (**verified**).
- The largest companies are building for it: Google (AI Inbox, Daily Brief), Apple (Siri personal context), Samsung (Now Brief bill reminders), Meta (Muse), OpenAI (Pulse), Lloyds (Manage Your Car), Quicken (LifeHub) (**verified** for each product's existence).
- Developers keep building single-purpose expiry reminders: eleven live store listings checked, most updated during 2026 (**verified**), and at least six more seen in search results (**reported**).
- People ask: Ask MetaFilter "System to manage recurring deadlines?" (Dec 2022), a MacPowerUsers thread "Keeping track of passport expiration dates" (title only), Hacker News Dec 2026 thread mentioning "upcoming deadlines" (**verified** for two).
- Counter-signal: pull for dedicated products is weak. Hacker News stories about "life admin" tools sit at 1 to 3 points; "Show HN: Pebbles, recurring maintenance reminders to stop paying the forgot tax" (31 Dec 2025) got 1 point and no comments (**verified**, HN search). Store numbers in C8 say the same.
- Research: a CSCW 2020 study (Microsoft Research, interviews with ten families) found that families "struggle to organize, store, retrieve, and share information", with "significant socioemotional costs" and "numerous challenges and unmet needs" (**verified**, abstract). Small sample, and it predates the 2026 assistants.

## The strongest case that the need is already met

1. Nearly every obligation on the list already arrives with a warning from the institution itself, free and by default, and increasingly by text, email or app: vehicle test, vehicle tax, registration, tax returns, passports (Singapore, US), health appointments and screenings.
2. Where institutions have gone further, the obligation vanishes: automatic benefit renewals, auto-renewing insurance, direct debits.
3. For anything left over, the calendar on every phone does the job with a repeating event and an early alert, and that is what people who ask are told to use.
4. In 2026 the inbox owners began surfacing deadlines without any setup and without charge (Gemini Daily Brief free in the US from September 2026 on a product with 3 billion users; Meta Muse free in the US), which is the one thing the calendar could not do.
5. Dedicated trackers have been on offer since 2011 and people do not take them up: 1 to 10,000 installs, single-digit ratings. If the patchwork were failing badly, one of them would have broken out.
6. Most people comply: more than nine in ten tax filers on time, and four in five drivers report never having missed an MOT. And where everyone is reminded and people still lapse (tax returns), a better tracker would not have helped.

## The strongest case that it is not

1. The lapses are real, large and costly, and a big share are plain forgetting: one MOT booking in six after expiry; 46% of those who missed an MOT "forgot the date"; NSW's minister says renewals are missed because "paperwork is misplaced or simply forgotten".
2. The official digital reminders reach a minority: MOT reminders cover about one vehicle in eight; NSW digital reminders have almost 1 million users while up to 4.5 million more are still being asked to sign up; the DVLA account had 2 million people in September 2024. Each needs its own sign-up, and none knows about the others.
3. Nothing in wide use is a register. No widely used tool holds all of a household's obligations in one view, looks years ahead, fills itself, or says what will be needed. The calendar needs the person to know and type; the asker on MetaFilter says it fails for items one to three years out.
4. The 2026 assistants are narrow: US and English only, opt-in, limited to what is in email and calendar, built around "today". Paper post, documents in a drawer, and obligations nobody emails about (warranties, free trials until the UK rules start in 2027, passports in countries that send no reminder) are outside their view. Their real use is unknown.
5. The products that do attempt the register are paid ($120 a year and up for Trustworthy's reminders) or depend on manual entry, and the venture-backed assistants aimed at families closed in 2026.
6. The people hurt most (benefit re-certification) are served worst by paper notices: two thirds or more of Medicaid disenrollments were procedural.

## Verdict

**Partly met by widely used tools.**

The warning half is done for most people, most of the time, by things that are free and nearly universal: the institution's own reminder, automatic renewal, and the phone calendar; from 2026, in the US, free inbox assistants add automatic surfacing of deadlines found in email. The register half (one self-filling, long-range view across institutions, with what will be needed) exists only in dedicated products with negligible adoption. Lapse rates of roughly one in twenty to one in five persist, depending on the obligation, but a large part of them happen in spite of a reminder, so they are not evidence that tracking is the missing piece.

This is not a clean gap. The remaining gap is narrow, it is the part that fifteen years of products have failed to get households to adopt or pay for, and Google, Apple, Samsung and Meta are moving into it with free features.

What a new attempt would have to do differently: fill itself with no typing from the sources the inbox assistants cannot see (paper post, government and insurer records, documents whose dates lie years ahead), carry each item through to done and not only announce it, and cost close to nothing; anything that asks the household to enter its own dates repeats the pattern in C8.

## What I could not check

- Reddit (search blocked), Mumsnet (403), MacPowerUsers thread bodies (scripted page): the complaint and workaround evidence rests on Ask MetaFilter, Tildes and Hacker News.
- App Store rating counts for Trustworthy, Realworld, GetReminded, Lifemin, LifeTidy (pages returned empty; lookup service returned nothing).
- GitHub stars and last commits for Warracker, Wallos, Homebox, paperless-ngx (API refused in this session).
- Direct Line's April 2026 release "7 Million Drivers Fail to Renew Their MOT on Time" (address now redirects to Aviva's home page).
- Lloyds' own press release for "Manage Your Car" (error page); survey sample and dates unknown.
- Axios, 20 Sep 2026, "The era of the personal agent has finally arrived" (403); what the product called Instinct does.
- ChatGPT Pulse and Tasks as they stand in late 2026 (help page 404); only the September 2025 launch state is verified.
- Microsoft (Outlook, To Do, Copilot), WeChat and Alipay: not examined beyond one search each. The reminder function and user count of Jiaoguan 12123, and any expiry reminder in DigiLocker, are unverified.
- The US State Department's own page on renewal reminders (403).
- Whether HM Passport Office sends renewal reminders (not established either way).
- Actual use, as opposed to availability, of Gmail AI Inbox, Gemini Daily Brief, Apple Intelligence reminders and Meta Muse; and their accuracy on deadlines.
- Any controlled evidence that people who get reminders lapse less often.
- The share of people who put multi-year renewals into a calendar; a recent, independent survey of paper versus digital planning (the ECAL figures are a vendor's, from about 2018; the YouGov chart's numbers did not load).
- The project's earlier figures (about 1 million late Self Assessment filers; 926,000 expired licences) were not re-verified here; the HMRC page I opened gives only the on-time count.

## Sources

Opened in this session (all logged with tools/readlog.py):

Government and official
- DVSA bulletin, "5 million sign ups to the MOT reminder service", 31 Oct 2023: https://content.govdelivery.com/accounts/UKDVSA/bulletins/3789a84
- DVSA Matters of Testing, "How we improved the MOT reminders service", 21 Oct 2022: https://mattersoftesting.blog.gov.uk/how-we-improved-the-mot-reminders-service-using-feedback-from-motorists
- DVLA digital blog, "2 million users and counting", 6 Sep 2024: https://dvladigital.blog.gov.uk/2024/09/06/2-million-users-and-counting-dvlas-driver-and-vehicles-account-is-growing
- GOV.UK, "DVLA adds 2 more services to its Driver and vehicles account service", 9 Apr 2024: https://www.gov.uk/government/news/dvla-adds-2-more-services-to-its-driver-and-vehicles-account-service
- HMRC, Self Assessment campaign tracking survey 2025 to 2026: https://www.gov.uk/government/publications/self-assessment-campaign-tracking-2025-to-2026/self-assessment-campaign-tracking-survey-2025-to-2026
- HMRC, "11.48 million beat the Self Assessment deadline", 3 Feb 2026: https://www.gov.uk/government/news/1148-million-beat-the-self-assessment-deadline
- GOV.UK, "Patients to receive reminders and test results via the NHS App", 7 June 2025: https://www.gov.uk/government/news/patients-to-receive-reminders-and-test-results-via-the-nhs-app
- NSW Government, "Rego reminder texts to help prevent accidental fines", 12 May 2026: https://www.nsw.gov.au/ministerial-releases/rego-reminder-texts-to-help-prevent-accidental-fines
- ICA Singapore, digital push notifications on identity card and passport matters: https://www.ica.gov.sg/about-ica/news-and-publications/media-room/singapore-residents-to-receive-digital-push-notifications-on-identity-card-and-passport-related-matters
- gov.cn, 2025 vehicle and driver statistics, Jan 2026: https://www.gov.cn/lianbo/202601/content_7056115.htm
- KFF, "How Did Medicaid Renewal Outcomes Change During the Unwinding?": https://www.kff.org/medicaid/how-did-medicaid-renewal-outcomes-change-during-the-unwinding/

Large-product features
- Google, "Gmail is entering the Gemini era", 8 Jan 2026: https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/
- Google Workspace Updates, "Gmail's AI Inbox is rolling out to paid Workspace users", 15 Oct 2026: https://workspaceupdates.googleblog.com/2026/10/gmails-ai-inbox-is-rolling-out-to-paid-Workspace-users.html
- 9to5Google, "Gemini app makes Daily Brief free in the US", 8 Sep 2026: https://9to5google.com/2026/09/08/gemini-daily-brief-free/
- Google, Gemini Daily Brief page: https://gemini.google/overview/daily-brief/?hl=en
- Apple Support, suggested reminders in iOS 26: https://support.apple.com/en-gb/124025
- 9to5Mac, "Apple Intelligence has 20+ brand new features in iOS 27", 8 Dec 2026: https://9to5mac.com/2026/12/08/apple-intelligence-has-20-brand-new-features-in-ios-27-heres-the-full-list
- 9to5Mac, "Reminders just got more powerful, here's what's new in iOS 27", 29 Sep 2026: https://9to5mac.com/2026/09/29/heres-everything-new-for-reminders-in-ios-27/
- SammyFans, Now Brief bill reminders in One UI 9, 17 Aug 2026: https://www.sammyfans.com/2026/08/17/galaxy-s26-gets-now-brief-bill-reminders-from-official-one-ui-9-update/
- TechCrunch, "OpenAI launches ChatGPT Pulse", 25 Sep 2025: https://techcrunch.com/2025/09/25/openai-launches-chatgpt-pulse-to-proactively-write-you-morning-briefs
- Meta, "Introducing Muse", 8 Sep 2026: https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
- TechRepublic, Meta Muse US launch: https://www.techrepublic.com/article/news-meta-muse-ai-agent-us-launch/
- 1Password, "Set expiry dates, find items nearby, and get autosave prompts" (Q1 2025): https://1password.com/blog/1password-q1-2025-usability-updates

Products, store pages and company data
- Trustworthy pricing: https://www.trustworthy.com/pricing
- Trustworthy Series A post, 7 Apr 2022: https://trustworthy.com/blog/trustworthy-secures-usd15m-series-a-led-by-valor-siren-ventures
- Quicken, "Top Apps and Tools for Household Document and Renewal Reminders 2026" (vendor content): https://www.quicken.com/blog/top-apps-and-tools-for-household-document-and-renewal-reminders-2026/
- Rocket Money, "1 Million Premium Members", 16 Sep 2021: https://www.rocketmoney.com/blog/1-million-premium-users
- Propel, "Driving Medicaid renewals via mobile app", 11 Sep 2023: https://www.propel.app/insights/driving-medicaid-renewals-via-mobile-app/
- Kwik Fit, "1 in 6 drivers book MOT after expiry": https://www.kwik-fit.com/blog/one-in-six-drivers-book-mot-after-expiry-date-kwik-fit-reveals
- Confused.com, "Overdue MOTs in the UK": https://www.confused.com/compare-car-insurance/guides/missed-mot-report
- Car Dealer Magazine, Lloyds car admin survey, 18 June 2026: https://cardealermagazine.co.uk/one-in-five-drivers-miss-mot-tax-or-insurance-deadlines-new-study-finds/324920
- Google Play: com.expiro.app, com.docstow.app, app.keepdate, com.handlah, com.proofpocket, com.getdocume, com.altime.docs, com.truebill, com.trustworthy.app, com.cozi.androidfree, com.onepassword.android (https://play.google.com/store/apps/details?id=...)
- App Store: Rocket Money id1130616675, Cozi id407108860, RemindMe id6478255369, Renewal Vault id6760004989, RenewalKit id6758590671, ExpiNotif id6450213138 (https://apps.apple.com/us/app/id...)

Closures and acquisitions
- TechCrunch, "Manilla ... is shutting down on July 1", 9 May 2014: https://techcrunch.com/2014/05/09/manilla-shuts-down/
- Avni Patel Thompson, "hello/goodbye" (Milo), 12 Jan 2026: https://joinmilo.substack.com/p/hellogoodbye
- TechCrunch, "Ollie, a privacy-focused AI assistant, is shutting down", 30 Oct 2026: https://techcrunch.com/2026/10/30/ollie-a-privacy-focused-ai-assistant-is-shutting-down/
- Channelnews, Panasonic closes Yohana: https://www.channelnews.com.au/panasonics-ai-ambitions-stumble-as-consumer-apps-hit-delays-and-closures
- TechCrunch, "Why Cognition bought Poke", 24 July 2026: https://techcrunch.com/2026/07/24/why-cognition-bought-poke-ai-personality-is-becoming-a-competitive-advantage/
- TechCrunch, "The AI graveyard", 14 Nov 2026: https://techcrunch.com/2026/11/14/the-ai-graveyard-a-running-list-of-projects-and-startups-that-didnt-make-it/

Research, surveys, forums, other
- Sannon et al., "Am I doing this all wrong? Challenges and Opportunities in Family Information Management", CSCW 2020: https://www.microsoft.com/en-us/research/?p=696943
- "Understanding the management of personal records at home: a virtual guided tour", Information Research 27(2): https://informationr.net/ir/27-2/paper926.html
- ECAL, "70% of adults rely on digital calendar" (vendor survey): https://ecal.com/70-percent-of-adults-rely-on-digital-calendar
- YouGov chart, June 2024: https://datawrapper.dwcdn.net/4q530/2
- Ask MetaFilter, "System to manage recurring deadlines?", 28 Dec 2022: https://ask.metafilter.com/369390/System-to-manage-recurring-deadlines
- Tildes, "How do you keep your life organized?": https://tildes.net/~life/1bft/how_do_you_keep_your_life_organized
- Hacker News, "Ask HN: How do you organise your knowledge?", Dec 2026: https://news.ycombinator.com/item?id=50831517
- Thrifty Traveler, passport renewal email reminders, 19 Dec 2023: https://thriftytraveler.com/news/passport-renewal-email-reminders/
- Lewis Silkin, "Subscriptions regime delayed again... to spring 2027", 2 Apr 2026: https://www.lewissilkin.com/en/insights/2026/04/02/consumer-law-update-subscriptions-regime-delayed-again-to-spring-2027-102mops
- Tencent News, Jiaoguan 12123 online licence renewal, 2 July 2026: https://news.qq.com/rain/a/20260702A06LRM00
- Free Press Journal (IANS), DigiLocker 72.43 crore users, 12 Aug 2026: https://www.freepressjournal.in/business/digilocker-crosses-7243-crore-users-umang-records-1166-crore-registrations-govt-informs-rajya-sabha

Refused or failed (not counted as read): directlinegroup.co.uk (redirect), travel.state.gov (403), mumsnet.com (403), axios.com (403), sammobile.com (403), businesswire.com (403), help.openai.com (404), lloydsbankinggroup.com (error page), itv.com (timeout), uk.news.yahoo.com (404), talk.macpowerusers.com (no text), reddit.com (blocked), api.github.com (refused), five apps.apple.com pages (empty).
