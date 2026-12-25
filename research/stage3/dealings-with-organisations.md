# Getting a problem with a company or office sorted out: is the need already met?

Stage 3 check. Research done on 25 December 2026. Every statement of evidence is tagged **verified** (I opened the source in this session and it says this), **reported** (a secondary source says so) or **inference** (my reasoning, or background knowledge I did not check).

## The need

People need to get a problem with a company or a public office put right without hours of chasing: to keep a record of every contact (who said what, when, reference numbers), to know what was promised and when to chase, to know whether the matter is really finished, and to have the history ready when it has to be escalated.

Evidence from earlier research that the need is widespread: 72% of UK consumers had at least one problem in a year (2024, about 295 million problems); 58% of insured US adults had an insurance problem in a year (2023); 5.8 million US credit-reporting complaints in 2025; 72% of calls to the UK tax office were avoidable repeat contact; worldwide 49% had a legal-type problem in two years.

What I can add to or correct in that evidence:

- **Add.** 77% of US customers reported a product or service problem in the past year, and 68% describe complaining as effortful, up from 65% in 2022 (2025 National Customer Rage Study, Customer Care Measurement & Consulting, published September 2025; earlier waves were run with Arizona State University). **verified.** The authors are a consulting firm, so treat with some care.
- **Add.** UK energy: 8.9 million consumers had 19 million customer-service problems in a year and wasted 13.9 million hours; 1.2 million were £166 million worse off because they gave up (Which?, September 2024). **verified.**
- **Add.** 49% of UK domestic energy complainants had to chase their supplier to find out what was happening, and only 25% were kept updated without asking (Ofgem / Quadrangle, 2018). **verified.** Old, but the only hard number on chasing that I found.
- **Add.** Australia: 55% had a telco problem in the past year, 46% of them did not complain, and only 10% took the complaint to the ombudsman (CHOICE reporting a TIO / CPRC study). **verified** as reported by CHOICE.
- **Correct.** The earlier note says "5.8 million US credit-reporting complaints in 2025, 88% after already trying the company". The CFPB annual report says credit or consumer reporting made up 88% *of all complaints received* (more than 5.8 million of 6,635,400). **verified.** I could not find the "88% had already tried the company" reading in the report; a footnote says only that consumers' and companies' accounts of prior attempts differ. Also, the CFPB itself says the surge is driven partly by credit-repair organisations, social-media "finfluencers" and AI tools acting as agents, and companies returned about 469,800 complaints for suspected fraud and 63,200 for an unauthorised third party. **verified.** So the CFPB count overstates demand from ordinary individuals.

## Search log (25 December 2026)

Tools: WebSearch (worked all session); WebFetch (allowance ran out after seven pages, shared across agents); then `curl` with python3 and bs4 for everything else. Sites that refused curl are listed under "What I could not check".

Searches by the problem:
- "app to keep track of customer service calls complaint log reference numbers who said what"
- reddit "how do you keep track" calls with insurance company / customer service log spreadsheet notebook
- "is there an app" track complaint or dispute with company calls promises follow up reference number (reddit, Ask HN)
- reddit keep a log of every call insurance company date time name reference number notebook / spreadsheet / notes app
- survey: percent of consumers who "keep a record" / "kept notes" of calls (Ofgem, Ofcom, Which?), and "did not keep" / "no record" variants
- National Customer Rage Survey 2025
- personal information management, households, paperwork, administrative burden (CHI, CSCW)

Searches by the solution (names tried for a possible product): complaint tracker, complaint diary, call log, call notes, call receipt, case file, dispute tracker, promise tracker, complaint letter generator, life admin tracker, personal CRM, AI call agent, AI that calls customer service, hold-for-me.

Named products and places checked: Resolver, Which? tools, Citizens Advice, DoNotPay, Pine AI, GetHuman, consumidor.gov.br, Reclame Aqui, 12315, Black Cat, National Consumer Helpline (India), CPGRAMS, EU ODR platform, CFPB portal, FixMyStreet, Service, Gripe, CaseHero, Casevox, Meta Muse, ChatGPT dots, Google Gemini calling, Apple call recording and Hold Assist, Gmail AI Inbox, Cube ACR, TapeACall, Productive.ai, Boomerang, Counterforce Health, Sheer Health.

Stores and code: Apple App Store pages (CaseHero, Casevox, Pine, TapeACall, Productive.ai); Google Play search "complaint tracker log calls company" and the Cube ACR page; GitHub repository search (five queries: complaint tracker consumer personal; customer service call log personal dispute; complaint letter generator consumer; life admin / personal paperwork tracker, which returned only unrelated results; fight health insurance appeal); Hacker News search (six queries on call logs, complaint trackers, AI calling customer service; the only relevant hit was a "Show HN: AI that calls businesses so you don't have to" from February 2026 with 2 points).

What changed in 2025 and 2026 (searched specifically): EU ODR platform closed (July 2025); Pine AI Series A (December 2025); Gmail AI Inbox (January 2026, Workspace October 2026); Meta Muse (September 2026) and its calling feature (November 2026); ChatGPT dots (September 2026, Plus in December 2026, calling test December 2026); Gemini "Call for Me" (September 2026); iOS 26 Hold Assist and iOS 27 call recording availability.

## What exists

### A. Complaint platforms run for the public: one written record, a deadline, a status

**1. consumidor.gov.br (Brazil, government service).**
- What it does for this need: the consumer files once; the company answers on the platform; the whole exchange is kept; the consumer says whether it was solved. **inference** on the last step from the "índice de solução"; the rest **verified**.
- Adoption: 2,328,863 complaints finalised in 2025; 8.6 million registered users; almost 2,000 participating companies; 81.43% average solution rate; average response time 6 days (Boletim Consumidor.gov.br 2025, Ministry of Justice). **verified.**
- Falls short: only participating companies; only what passes through the platform (earlier calls and chats are not captured); not for public offices. **inference** from the design described.
- Status: active. https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/boletins-1/boletim-consumidor-gov-br-2025-vfinal.pdf

**2. Reclame Aqui (Brazil, private, free to consumers).**
- What it does: public complaint with the company's reply and the consumer's rating in one thread.
- Adoption: on average 46,000 complaints a day, more than 28 million registered consumers, 750,000 registered companies (Meio & Mensagem, 27 November 2025, quoting the company). **verified** as the company's figures.
- Falls short: a public pressure channel, not a private log of calls and promises; nothing for public offices. **inference.**
- Status: active, 25 years old, expanding abroad. https://www.meioemensagem.com.br/marketing/aos-25-anos-reclame-aqui-quer-ampliar-atuacao-internacional

**3. 12315 platform (China, government service).**
- Adoption: in 2025, 43.866 million complaints, reports and enquiries through the platform and phone; 20.366 million were complaints, up 9.3%; 4.35 billion yuan recovered (Xinhua, 15 March 2026, quoting the market regulator). **verified.**
- Falls short: same limits as above; I did not open the platform itself or its WeChat and Alipay mini-programs. **inference.**
- Status: active. https://www.news.cn/20260315/55f0448763754580ae4e27712349d921/c.html

**4. Black Cat complaints, 黑猫投诉 (China, Sina).**
- What it does: submit a complaint, the firm replies, "track the handling progress" (site description). **verified.**
- Adoption: 39,880,405 cumulative valid complaints and 13,506 in the last 24 hours, read from the home page on 25 December 2026. **verified.**
- Status: active. https://tousu.sina.com.cn/

**5. National Consumer Helpline and CPGRAMS (India, government services).**
- Adoption: the helpline received over 14.26 lakh (1.426 million) grievances up to October 2025 and resolved over 13.1 lakh; 17 languages; WhatsApp complaints rose to 30% of the total (Free Press Journal, quoting the government's answer to Parliament). **verified** as reported there. CPGRAMS, for complaints about public offices: more than 20 lakh grievances by November 2025, average disposal time for central ministries 15 days (The Policy Edge summary of the annual report). **reported.**
- Falls short: a helpline docket, not a personal record across channels. **inference.**
- Status: active. https://www.freepressjournal.in/tech/nch-website-receives-over-142-lakh-grievances-disposes-of-more-than-13-lakh-in-2025-govt

**6. Resolver (UK, private, free).** The closest widely used thing to the whole need in an English-speaking country.
- What it does: "We create a personal case file for your issue... You can add evidence, reply to a communication, track your progress or even download everything"; tells you when you can escalate and passes the case to ombudsmen and regulators; its own tip is to "record all information you send or receive in your Resolver case file, including details of who you spoke to and when". **verified.**
- Adoption: the home page claims over 5 million registered users, 8 million cases and 9,500 responding companies. **verified** as the company's claim (stored copy of the page, date unknown). Against about 295 million UK problems a year this is well under 1% of problems. **inference.**
- Falls short: "We don't act on your behalf"; "we can't chase them up for you"; no phone support; email only, so phone calls enter the file only if the user types them in; some companies say they do not recognise the Resolver address. **verified.** The home page now also lists "referrals to independent claims and legal providers" and the site carries advertising. **verified.**
- Status: active (blog posts dated 3 December 2025 and 8 July 2026). https://www.resolver.co.uk/about

**7. CFPB complaint portal (US, government service).**
- What it does: forwards the complaint to the company and tracks the reply; "Most companies respond within 15 days". **verified.**
- Adoption: 6,635,400 complaints in 2025 (3,187,900 in 2024; 1,657,600 in 2023); 90% sent to more than 4,000 companies. **verified.**
- Falls short: financial products only; 88% of the volume is credit reporting; a large part is driven by credit-repair firms and automated tools; in 2026 the Bureau is narrowing the process ("focusing resources on complaints that warrant a substantive response"). **verified.**
- Status: active, being tightened. https://files.consumerfinance.gov/f/documents/cfpb_2025-cr-annual-report_2026-03.pdf

**8. FixMyStreet (UK, independent site for reporting to local councils; run by the charity mySociety, which is background knowledge, so inference).**
- What it does: sends a street problem to the right council, keeps a public record and updates. **verified.**
- Adoption: 18,291 reports in the past week, 49,355 fixed in the past month, 16,967,485 updates on reports (home page, 25 December 2026). **verified.**
- Falls short: street problems only.
- Status: active. https://www.fixmystreet.com/

### B. AI agents that do the chasing for you (the big change of 2026)

**9. Meta Muse (personal AI agent, launched 8 September 2026).**
- What it does: "keeps working after people close the app, and comes back when something changes or when it needs approval"; can read and send email with permission, open a browser, fill forms, "negotiate on their behalf", "lowering a bill"; shows "a complete audit trail of everything it has done and plans to do"; works in the Muse app or in WhatsApp (Meta newsroom). **verified.** Phone calls to US businesses for paying subscribers since 12 November 2026 ("insurance? cable? DMV?"); plans are $20 and $100 a month (Tom's Guide, 13 November 2026). **verified.**
- A first-person account (CX Network, 26 November 2026): after two calls and several emails of her own had failed, the writer handed the problem to Muse, which "picked up the trail from my emails", "replayed the service history to each new agent, submitted additional documentation", made some mistakes, and had not resolved the issue by the end of the day: "she'd made about as much progress as I would have... I knew Luna could just pick up the thread again tomorrow." **verified** as that writer's account.
- Adoption: more than 35 million downloads worldwide and about 6.9 million daily users in early December 2026, in more than 30 countries, with 64% of downloads from paid advertising and growth slowing (Sensor Tower estimates reported by iThinkDiff, 11 December 2026). **reported.** US seven-day retention 41% (Citi, reported by Crypto Briefing). **reported.** It was the most downloaded app on the US App Store for 32 consecutive days (CX Network) and still second among free apps in mid-November (Tom's Guide). **reported.** What share of this use is chasing organisations is unknown.
- Falls short: three months old; calling is paid and US businesses only; some early calls were placed by human contractors (404 Media, reported by Digital Trends, 23 September 2026) **reported**; in a 32-call test Muse dialled on 8 of 13 requests and gave 4 answers that could be verified (Tony Reviews Things, 16 December 2026; the test was sponsored by a rival, JooVoice, and the sample is small) **verified** as that source's result; it does not hear the calls the person makes themselves. **inference.**
- Status: active, heavily promoted. https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/

**10. ChatGPT dots (OpenAI, launched 29 September 2026).**
- What it does: "always-on agents" with their own cloud computer that "can work towards your goals 24/7"; connect to Gmail and thousands of other apps; an activity view of ongoing tasks; OpenAI's own example is a dot that checks a store's price-match policy and "with your approval, ask[s] the store to refund the difference" (OpenAI; TechCrunch, 2 December 2026). **verified.** Outbound phone calls are in test with a small group (9 December 2026) and dots got their own email addresses on 8 December (Digital Trends; AI Weekly). **reported.**
- Adoption: on ChatGPT Plus, Pro and Business plans worldwide since December 2026; ChatGPT has 1.2 billion weekly users and more than 100 million paying subscribers (TechCrunch quoting OpenAI). **reported.** Use of dots for disputes: not found.
- Falls short: paid plans only; weeks old on Plus; no general phone calling yet.
- Status: active. https://openai.com/index/introducing-dots/

**11. Google Gemini calling ("Call for Me", Gemini tasks, Hold for Me).**
- What it does: Gemini phones a business for information or bookings and leaves "a summary of the outcome and a transcript of the call in your chat history" (Gemini help page). **verified.** "Call for Me" on Pixel 11 with a paid Gemini plan, US, beta: navigates menus, waits on hold, can share approved personal details (TechCrunch, 24 September 2026). **verified.**
- Falls short: only Google-verified US businesses; users must be in the US, Australia, Canada or New Zealand; "cannot make calls that relay sensitive personal information" or complete financial transactions, which rules out most account disputes (help page). **verified.** In the 32-call test above, Gemini dialled on 1 of 11 requests. **verified** as that source's result.
- Adoption: not found.
- Status: active, experimental. https://support.google.com/gemini/answer/18961634?hl=en

**12. Pine AI (startup, founded mid-2024).**
- What it does: calls, emails, negotiates bills, cancels subscriptions, files disputes and "follows up persistently" (App Store listing). **verified.**
- Adoption: 148 ratings, 4.4 stars on the US App Store (25 December 2026). **verified.** Raised $25 million; paid plans from $30 a month; the company claims 270 minutes and about $400 saved per user (SiliconANGLE, 6 May 2026). **verified** as company claims.
- Falls short: little adoption; price; Pine's own blog says "some customer service reps recognize AI voices and refuse to engage", naming US telecom providers (26 May 2026). **verified.**
- Status: active. https://apps.apple.com/us/app/pine-ai-your-ai-call-agent/id6746403769

**13. GetHuman (free, ad-supported).**
- What it does: contact details, plus a free phone that "can navigate phone menus, wait on hold, or talk to an agent for you", reschedules calls, and gives "a summary of your customer service phone call". **verified.**
- Adoption: not found (the App Store page refused). Falls short: no case record across contacts. **inference.**
- Status: active. https://gethuman.com/

**14. DoNotPay (subscription).**
- What it does: "100+ AI-powered tools" for cancelling subscriptions, tickets, letters; a dashboard of letters sent. **verified.**
- Adoption: the site shows a user counter I could not read. The US Federal Trade Commission ordered it in 2025 to stop unsupported "robot lawyer" claims. **inference** (background knowledge; the FTC page I tried returned "not found").
- Falls short: a toolbox of one-off actions, not a record of an ongoing matter. **inference.**
- Status: active. https://donotpay.com/

**15. Health-insurance appeal tools (US): Counterforce Health (non-profit, free), Sheer Health (app).**
- What they do: draft an appeal from the denial letter and the policy; Sheer connects the insurance account and explains bills (Stateline, 20 November 2025). **verified.**
- Adoption: not found. Context: fewer than 1% of health coverage denials are appealed (KFF, reported by Stateline). **reported.**
- Falls short: one sector, one step (the appeal letter).
- Status: active. https://stateline.org/2025/11/20/patients-deploy-bots-to-battle-health-insurers-that-deny-care/

### C. Pieces inside large products

**16. iPhone call recording, transcripts, summaries and Hold Assist (Apple).**
- What it does: "iPhone automatically saves call recordings to a Call Recordings folder in the Notes app", with a transcript in some regions and an Apple Intelligence summary; both parties hear a notice. **verified.** Hold Assist waits on hold and alerts you when a person answers (MacRumors guide to iOS 26). **verified.**
- Falls short: "Call recording isn't currently available in... the European Union" and 18 other countries (Apple Support, iOS 27 page). **verified.** It has to be switched on during each call; nothing links recordings into a case, extracts promises or sets a chase date. **inference.**
- Adoption: built into every recent iPhone outside those regions; share of people who use it for this: not found.
- Status: active. https://support.apple.com/en-al/guide/iphone/iph57c6590e9/ios

**17. Gmail (Google): AI Inbox, AI Overviews, nudges.**
- What it does: AI Inbox "Suggested to-dos: automatically extracts action items, deliverables, and deadlines embedded within email conversations" and "Topics to catch up on" (Workspace Updates, 15 October 2026). **verified.** Thread summaries are free for everyone; asking questions of the inbox needs a paid plan; Gmail has 3 billion users (Google blog post "Gmail is entering the Gemini era"). **verified.** Press coverage dates that post to January 2026. **reported.**
- Falls short: Workspace AI Inbox is US and English only for now; it covers email only; it surfaces to-dos, it does not hold a dispute open until the person confirms it is finished. **verified** for the first point, **inference** for the rest.
- Status: active, rolling out. https://workspaceupdates.googleblog.com/2026/10/gmails-ai-inbox-is-rolling-out-to-paid-Workspace-users.html

**18. Call recorder apps.** Cube ACR: 50 million+ downloads and 922,000 reviews on Google Play; TapeACall: about 38,600 ratings on the US App Store. **verified.** They give a raw recording, not a record of the matter. **inference.**

**19. To-do apps, follow-up tools, personal CRMs.** A Remember The Milk user described in 2009 keeping a task per dispute with a timestamped note per call and a due date for the next chase; it "helped me get compensated" (forum post). **verified.** This works but is a hand-made method. Boomerang and similar tools remind you about unanswered email. **inference** (page opened, no adoption figure found). Personal CRM apps are built for people, not organisations. **inference**, not checked.

### D. Dedicated "case diary" apps for individuals

**20. CaseHero (Resolvr Solutions LLC, iPhone, free).** The only product found that is built for exactly this need.
- What it does: "keeps every call, chat, bill, and document with a company in one thread"; "Call Receipt: a copy of the call, a full transcript, and a plain summary of what was promised and by when"; promise tracking ("Made, dated, kept"); follow-up reminders; family profiles; checks a medical bill against the insurer's statement. **verified.**
- Adoption: 14 ratings on the US App Store (stored copy dated 26 November 2026). **verified.**
- Falls short: almost no users; iPhone only (**verified**); aimed at the US, judging by its state-by-state recording-law pages and medical-bill checks (**inference**); calls must be placed through the app (**verified**).
- Status: active (version 1.71 in October 2026). https://case-hero.com/

**21. Casevox (TGAZ Investments, iPhone, free).** Logs harassment by debt collectors, stores voicemails and evidence, produces a complaint report. 1 rating. **verified.** Active; first version July 2025. https://apps.apple.com/us/app/casevox/id6746082505

**22. Everything else in the stores.** Google Play search for "complaint tracker log calls company" returned sales call trackers for CRM systems, immigration case trackers and call-log backup tools; no consumer complaint diary with visible adoption. **verified.** GitHub: no project above a handful of stars for complaint tracking, call logs of disputes or complaint letters (the few hits had 0 stars). **verified.** Hacker News: no notable thread or launch on the subject. **verified.**

### E. Advice and templates

**23. Which? (UK).** Free tools page lists "tools for dealing with scams and disputes". **verified.** Its complaint letter templates appeared in search results but I did not open them. **reported.** Usage numbers not found. A template produces one letter; it does not follow the matter. **inference.**

**24. The standing advice.** AARP: "Document, document, document. Keep a record of all interactions... the date, time, person spoken to and promises made". **verified.** Resolver: "Keep a written record". **verified.** Consumerist recommended a spreadsheet with company, date, time, rep's name and points discussed in 2006. **verified.** Patient charities publish printable insurance call logs (Leukemia & Lymphoma Society, Arthritis Foundation). **reported** (seen in search results, not opened).

## What people do without software

- A notebook or printed call log, a spreadsheet, notes in a to-do or notes app, an email folder, a relative who "deals with these things", or nothing. **inference** on the mix; I found no survey that counts how many people keep such a log.
- How good it is: for the organised minority it works well; the Remember The Milk and Consumerist examples both ended with money back. **verified** as anecdotes.
- Why it usually fails: the log has to start before the person knows the matter will become a dispute. Resolver, July 2026: "many people only start collecting evidence once they realise the company is not going to fix the issue quickly, but by then, important details are often already lost. Screenshots disappear, chat histories vanish... names of staff are forgotten". **verified.** Ipsos MORI interviews for the UK Communications Consumer Panel (2013): one person asked for dates and times "had not kept a record of such details... and did not feel capable of gathering this information"; "without this evidence about the case, some thought formal escalation could not be pursued". **verified.** Qualitative and old, but it describes the mechanism directly.
- A slow fallback in the UK and EU: ask the company for its own notes with a subject access request (Resolver publishes a template; one month to answer). **verified.**
- Many simply stop: 53% had abandoned a customer-service call in the previous 12 months (Which?, January 2020). **verified.**
- Verdict on the workaround: cheap, but not good enough for most people, because it depends on a habit that almost nobody has at the moment it is needed.

## Abandoned attempts and why they died

- **Gripe** (US, Khosla-backed): let customers complain loudly on social media to force a settlement. "Unsurprisingly it didn't work and Gripe closed... brand owners instinctively hate the social media blackmail" and it was hard to scale (TechCrunch, 2015). **verified.**
- **Service** (US, 2015 to March 2020, $3.1 million seed led by Founders Fund): human "problem solvers" contacted the company for you. It later narrowed to automatic travel compensation, taking 30% of what it recovered, and shut down in March 2020; the founder "scrambled for cash in [the] last few weeks of runway", and the interviewer's lesson was that paying revenue came too late (TechCrunch 2015; The Founder newsletter, May 2020). **verified.** The collapse of travel in March 2020 as the trigger is my **inference**.
- **EU Online Dispute Resolution platform** (2016 to 20 July 2025): closed for low use. "Only an average of 200 cases per year were forwarded to an ADR body, which is just 2% of complaints submitted" (Kluwer Mediation Blog, May 2025). **verified.** Traders were not obliged to answer. **inference.**
- **DoNotPay** is not dead but was sanctioned for overclaiming. **inference** (see above).
- The pattern: a middleman who has no leverage over the company, and who is paid by neither side, does not last. The survivors are either public bodies with authority (Brazil, China, India, CFPB), sold to the companies as software (Reclame Aqui, Resolver), or take a cut in a field with fixed compensation. **inference.**

## Signs of demand

- The first advertised use of the calling feature in the fastest-growing consumer app of 2026 is "insurance? cable? DMV?" (Meta's announcement, quoted by Tom's Guide). **verified.**
- Complaint volumes keep rising where a channel exists: 12315 complaints up 9.3% to 20.4 million; CFPB complaints roughly doubling each year. **verified.**
- 68% of US complainants call complaining effortful (2025). **verified.** 49% of UK energy complainants had to chase (2018). **verified.**
- People give up at a cost: £166 million in energy alone (Which?, 2024). **verified.**
- Investors paid for it: $25 million for Pine AI. **verified** for the amount (SiliconANGLE); the December 2025 date of the round comes from search-result headlines only, so **reported**.
- Do-it-yourself methods have circulated for twenty years (Consumerist 2006, Remember The Milk 2009) without becoming a product people use. **verified** for the examples, **inference** for the conclusion.
- Against: the one app built precisely for the record-keeping job has 14 ratings; no store search, GitHub search or Hacker News search turned up people asking for one in numbers. **verified.** I could not read Reddit, where such requests would most likely be.

## The strongest case that the need is already met

1. Where a public complaint channel exists it is used at huge scale and does the middle of the job: one written record, a deadline, a status, a closing answer, a file ready for the regulator. Brazil (2.3 million government-platform complaints plus about 46,000 a day on Reclame Aqui), China (20.4 million), India (1.4 million in ten months), the US for finance (6.6 million), the UK through Resolver (8 million cases to date).
2. In the last four months of 2026 the chasing itself became something a free or $20-a-month general assistant will do. Muse reads the inbox, replays the history to each new agent, keeps going overnight, and keeps an audit trail; ChatGPT dots and Gemini are following. A person who delegates the whole matter no longer needs to track it, and these products have tens of millions of users and the largest marketing budgets in the industry behind them.
3. The raw record is now captured by default tools: call recording with transcript and summary into Notes on iPhones, call recorders with 50 million+ downloads on Android, searchable email with AI summaries for 3 billion Gmail users.
4. A purpose-built product exists (CaseHero) and nobody uses it, which may mean people do not want a separate tool for this.

## The strongest case that it is not

1. No widely used thing holds the whole matter across channels. Complaint platforms see only what is filed with them, usually after direct contact has already failed, and mostly not public offices. Resolver, the best of them, says plainly that it does not act for you or chase, and has no phone channel.
2. Most contact is still by phone and chat, and that is where the record is lost. Apple's call recording is off by default, must be started on every call and is unavailable in the EU; nothing turns a recording into "promised by the 14th, chase on the 15th".
3. The agents are three months old and unreliable. In the only independent-style test found, four AI callers produced 13 verifiable answers from 50 requests; some companies hang up on AI callers; Gemini may not relay the personal details that an account dispute needs; phone calling is US-only and paid. The one detailed first-person account ended the day with the problem unresolved.
4. Adoption of anything for this particular job is unproven. Muse's 7 million daily users are a small share of the hundreds of millions with a problem each year, and nobody has published how many use it this way.
5. Without software, the method is known and almost never followed at the moment it matters, and the lack of a record is a documented reason people do not escalate.
6. Public offices are barely covered outside India's CPGRAMS and the UK's FixMyStreet.

## Verdict

**Partly met by widely used tools.**

The middle of the job (a single written complaint with a deadline, a status and a file for escalation) is met at scale in Brazil, China and India, for finance in the US, and for email complaints in the UK. The chasing is beginning to be met by general AI agents that arrived in late 2026 and already have tens of millions of users. What is still open is narrow: a record that starts by itself and covers phone, chat and counter contacts, kept per matter with dated promises, a chase date and a clear "finished or not", for public offices as well as companies. That gap is real today, but it is closing quickly from the agents' side, and the one product aimed squarely at it has almost no users. A build aimed here would be betting against Meta, OpenAI and Google reaching the same point within a year.

What a new attempt would have to do differently: start the record without the person deciding to, capture the contacts that never reach an inbox or a complaint portal (their own calls, chats and visits, including public offices and countries where phone-side recording is restricted), and turn them into dated promises with a chase date and a finished check. It would also need a reason to exist beside free general agents that already read the inbox and do the chasing.

## What I could not check

- Trustpilot pages for Resolver and Pine AI (refused, HTTP 403), so I have no independent view of how well Resolver works for users now.
- Reddit (returned a blocking page) and Product Hunt (refused). Threads asking "is there an app for this" would most likely be there. Medium (the GetHuman co-founder's essay), Axios, MacObserver, Mastercard's chargeback page and elliott.org also refused.
- Any survey counting how many people keep a log of their contacts. None found in two searches.
- How much of Muse, dots and Gemini use is chasing organisations, and their success rates beyond one sponsored 32-call test and one first-person account.
- The assistants "Instinct" and "Fo", named by TechCrunch as popular rivals to Muse and dots; JooVoice and Grok Bot beyond the one test.
- Samsung call features, Pixel Call Notes (the help address I tried was not found), Microsoft Outlook and Copilot, the WeChat and Alipay complaint mini-programs, China's 12345 government hotline.
- The US Better Business Bureau, UK ombudsman portal volumes, bank-app chargeback volumes, and the tax and benefits offices' own progress trackers. Chargebacks in particular are a widely used way to settle card purchases that I did not measure.
- Citizens Advice's own wording on keeping a record (the page I tried was not found); usage numbers for the Which? letter tools.
- The FTC's order against DoNotPay (address not found); DoNotPay's user numbers.
- AirHelp, FairShake, PissedConsumer, FollowUpThen, personal CRM apps: not opened for lack of time.
- The earlier-evidence figure "88% after already trying the company" (see the correction at the top).
- Several pages came from the fetch tool's stored copies: the Resolver home page and the Consumerist article with no retrieval date, CaseHero's App Store page dated 26 November 2026, Casevox's dated 6 October 2026.
- Nothing in these notes comes from the project's memory. I read only the memory index, which holds a note for the main session about usage limits and the reading log; it did not bear on this step.

## Sources

Opened in this session (all logged with the reading-log command):

1. CaseHero, App Store. https://apps.apple.com/us/app/casehero/id6757936177
2. CaseHero website. https://case-hero.com/
3. Casevox, App Store. https://apps.apple.com/us/app/casevox/id6746082505
4. Resolver home page. https://www.resolver.co.uk/
5. About Resolver. https://www.resolver.co.uk/about
6. Resolver, How to complain about a company. https://www.resolver.co.uk/how-to-complain-about-a-company
7. Resolver 2025: The year in complaints (3 December 2025). https://news.resolver.co.uk/?p=8545
8. Resolver, How to complain more effectively, according to millions of cases (8 July 2026). https://news.resolver.co.uk/?p=9324
9. SiliconANGLE on Pine AI (6 May 2026). https://siliconangle.com/2026/05/06/pine-ai-aims-consumer-ai-agent-complex-customer-service-interactions/
10. Pine AI, App Store. https://apps.apple.com/us/app/pine-ai-your-ai-call-agent/id6746403769
11. Pine AI blog, When companies refuse to talk to your AI (26 May 2026). https://www.19pine.ai/blog/companies-refuse-talk-ai-negotiate-bills-in-person-script
12. Boletim Consumidor.gov.br 2025. https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/boletins-1/boletim-consumidor-gov-br-2025-vfinal.pdf
13. Meio & Mensagem on Reclame Aqui (27 November 2025). https://www.meioemensagem.com.br/marketing/aos-25-anos-reclame-aqui-quer-ampliar-atuacao-internacional
14. Xinhua on 12315 figures for 2025 (15 March 2026). https://www.news.cn/20260315/55f0448763754580ae4e27712349d921/c.html
15. Black Cat complaints home page. https://tousu.sina.com.cn/
16. Free Press Journal on the National Consumer Helpline. https://www.freepressjournal.in/tech/nch-website-receives-over-142-lakh-grievances-disposes-of-more-than-13-lakh-in-2025-govt
17. The Policy Edge, CPGRAMS annual report 2025. https://www.policyedge.in/p/cpgrams-annual-report-2025-advancing
18. Kluwer Mediation Blog on the EU ODR platform's closure (19 May 2025). https://legalblogs.wolterskluwer.com/mediation-blog/end-of-an-era-from-clicks-to-complaints-what-the-eu-odr-platforms-closure-means-for-businesses-and-consumers/
19. CFPB, 2025 Consumer Response Annual Report (PDF, March 2026). https://files.consumerfinance.gov/f/documents/cfpb_2025-cr-annual-report_2026-03.pdf
20. CFPB, annual report landing page. https://www.consumerfinance.gov/data-research/research-reports/2025-consumer-response-annual-report/
21. CFPB, Submit a complaint. https://www.consumerfinance.gov/complaint/
22. CFPB, Correcting flaws in the consumer complaint system. https://www.consumerfinance.gov/about-us/newsroom/the-cfpb-is-correcting-flaws-to-restore-integrity-and-utility-to-the-consumer-complaint-system/
23. ABA Banking Journal on CFPB complaints (2 April 2026). https://bankingjournal.aba.com/2026/04/cfpb-received-6-6m-consumer-complaints-in-2025/
24. FixMyStreet. https://www.fixmystreet.com/
25. Meta, Introducing Muse (8 September 2026). https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
26. Tom's Guide on Muse phone calls (13 November 2026). https://www.tomsguide.com/ai/metas-muse-can-now-handle-your-phone-call-chores-for-you-heres-how-it-works
27. Digital Trends on human callers behind Muse (23 September 2026). https://www.digitaltrends.com/computing/metas-muse-says-its-ai-but-a-human-might-be-making-your-call/
28. iThinkDiff on Muse downloads (11 December 2026). https://www.ithinkdiff.com/meta-muse-downloads-35-million-growth-slows/
29. Crypto Briefing on Citi's Muse retention figures (13 December 2026). https://cryptobriefing.com/citi-meta-muse-ai-app-retention/
30. CX Network, Consumer AI agents make customer service doom loops costly (26 November 2026). https://www.cxnetwork.com/cx-service-support/articles/personal-ai-agents-customer-service-doom-loops
31. Tony Reviews Things, I tested 4 AI phone agents on 32 calls (16 December 2026). https://www.tonyreviewsthings.com/ai-phone-agents-joovoice-muse-grok-gemini/
32. OpenAI, Introducing dots. https://openai.com/index/introducing-dots/
33. TechCrunch, OpenAI rolls out Dots agent to ChatGPT Plus (2 December 2026). https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/
34. Digital Trends on dots phone calls (10 December 2026). https://digitaltrends.com/computing/chatgpt-dots-could-soon-make-the-phone-calls-you-keep-putting-off
35. AI Weekly on dots phone calls. https://aiweekly.co/alerts/openai-tests-chatgpts-dots-agent-making-outbound-phone-calls
36. Drag blog, OpenAI dots and email. https://www.dragapp.com/blog/openai-dots/
37. TechCrunch, Google tests letting Gemini call businesses for you (24 September 2026). https://techcrunch.com/2026/09/24/google-tests-letting-gemini-make-phone-calls-initially-for-us-pixel-owners/
38. Google, Ask Gemini to make phone calls to businesses. https://support.google.com/gemini/answer/18961634?hl=en
39. Business Insider via AOL, Customers are turning the tables on call centers (17 November 2025). https://www.aol.com/articles/scammed-internet-provider-try-lower-091101204.html
40. GetHuman. https://gethuman.com/
41. DoNotPay. https://donotpay.com/
42. Stateline, AI vs. AI (20 November 2025). https://stateline.org/2025/11/20/patients-deploy-bots-to-battle-health-insurers-that-deny-care/
43. Apple Support, Record and transcribe a call on iPhone. https://support.apple.com/en-al/guide/iphone/iph57c6590e9/ios
44. MacRumors, iOS 26 Phone app guide. https://www.macrumors.com/guide/ios-26-phone-app/
45. Google Workspace Updates, Gmail's AI Inbox (15 October 2026). https://workspaceupdates.googleblog.com/2026/10/gmails-ai-inbox-is-rolling-out-to-paid-Workspace-users.html
46. Google, Gmail is entering the Gemini era. https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/
47. Cube ACR, Google Play. https://play.google.com/store/apps/details?id=com.catalinagroup.callrecorder&hl=en_US
48. TapeACall, App Store. https://apps.apple.com/app/tapeacall-lite-call-recorder/id573751328
49. Productive.ai, App Store. https://apps.apple.com/us/app/id1318383826
50. Google Play search results. https://play.google.com/store/search?q=complaint%20tracker%20log%20calls%20company&c=apps&hl=en_US
51. Remember The Milk forum, Keeping tabs on shoddy customer services (2009). https://www.rememberthemilk.com/forums/tips/9024/
52. Consumerist, Use Excel to ensnare your customer service reps (2006). https://consumerist.com/2006/02/15/shophacks-use-excel-to-ensnare-your-customer-service-reps-in-their-own-nefarious-web/
53. AARP, How to complain when you get bad service. https://www.aarp.org/money/personal-finance/how-to-complain-like-a-pro/
54. Gadget Review, The bot is not the boss (2 November 2026). https://www.gadgetreview.com/the-bot-is-not-the-boss-how-to-actually-escalate-a-customer-service-dispute
55. Which?, Free Which? tools (28 May 2026). https://www.which.co.uk/consumer-rights/consumer-tools
56. Which?, Consumer harm from poor customer service (26 September 2024). https://www.which.co.uk/policy-and-insight/article/consumer-harm-from-poor-customer-service-aaMEH3k2OWM8
57. Which?, One in two of us abandon customer service calls (23 January 2020). https://www.which.co.uk/news/article/customer-service-calls-complaints-awr8K8q9c4pp
58. Ofgem / Quadrangle, Customer satisfaction with energy supplier complaints handling 2018. https://www.ofgem.gov.uk/sites/default/files/docs/2018/09/quadrangle_ofgemchs2018_researchreport.pdf
59. Ipsos MORI for the Communications Consumer Panel, Going round in circles? (2013). https://www.communicationsconsumerpanel.org.uk/downloads/going-round-in-circles-ipsos-mori-annex.pdf
60. CHOICE, Telco customers aren't happy, but rarely complain. https://choice.com.au/electronics-and-technology/phones/mobile-phones/articles/barriers-to-access-telco-support
61. Customer Care Measurement & Consulting, 2025 National Customer Rage Study. https://customercaremc.com/?p=8328
62. ASU News on the 2020 rage study. https://news.asu.edu/node/86115
63. TechCrunch, Service raises $3.1M (13 October 2015). https://techcrunch.com/2015/10/13/customer-service-startup-service-raises-3-1m-led-by-founders-fund
64. The Founder newsletter on Service's shutdown (5 May 2020). https://thefounder.substack.com/p/ep-003-changing-customer-service

Search tools queried, not counted as sources: Hacker News search (hn.algolia.com) and GitHub repository search (api.github.com).
