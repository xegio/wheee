# Stage 3 check: Finding the way through a life event met for the first time

Researched 2026-12-25. Evidence tags: **[verified]** = I opened the source in this session and it states this; **[reported]** = a secondary source or a search-result listing says so, not opened or not the primary; **[inference]** = my reasoning or unchecked background knowledge.

## The need

People need the whole route through a task they meet once or a handful of times in a life laid out for them: the steps, their order, the papers needed, how long each step takes and what happens if a step is missed. They also need to recognise that a procedure exists at all. Examples: a death in the family, a first benefit claim, a birth, a move, a separation, job loss, retirement, becoming a carer, a first tax return, a legal, debt or housing problem.

The need has two separable parts, and the evidence treats them very differently:

1. **Route knowledge on request** ("I know something has to be done, tell me the steps").
2. **Recognition** ("I do not know a procedure, a deadline or an entitlement exists, so I never ask").

A third thing often gets mixed in with these in the surveys, and it is a different need: the **burden of carrying the steps out** (phoning fifteen companies, sending death certificates). Much of the measured pain is of this third kind.

## Search log (all 2026-12-25)

Tools: WebSearch for discovery; WebFetch for the first six pages, then its shared hourly allowance ran out and every later page was fetched with curl and parsed with python3/bs4 (PDFs with pdftotext).

Searches by problem:
- bereavement admin 61% difficulty 680,000 UK
- reddit "parent died" overwhelmed "no idea what to do" paperwork checklist "wish someone had told me"
- "is there an app" / "is there a website" that tells you step by step what to do, bureaucracy, life events (HN, Reddit)
- "Ask HN" / "my dad died" "what do I need to do" checklist "nobody tells you"
- legal needs survey: did nothing / handled alone / family and friends
- unclaimed benefits, Missing Out 2025
- startup shut down post-mortem "life admin" / "life events" concierge / navigator

Searches by solution (names used: step-by-step guide, life-event service, proactive service, one-stop service, death notification service, benefits calculator / screener, estate-settlement concierge, bereavement app, moving app, divorce app, life-admin assistant, AI chatbot / AI agent, "one thing at one go" bundles):
- GOV.UK step by step usage; Tell Us Once take-up (three different queries)
- GOV.UK app, GOV.UK Chat, agentic AI pilot 2026
- service-public.fr "Comment faire si" fréquentation; France Services bilan
- LifeSG downloads; Estonia proactive life-event services audit; AuroraAI Finland ended
- Korea Safe Inheritance one-stop; Japan death/inheritance one-stop; China "高效办成一件事"; Alipay/WeChat 政务服务 一件事
- UMANG and Common Service Centres (India); myGov life events and NZ SmartStart
- USA.gov life events and federal "life experience" projects
- Citizens Advice traffic; Turn2us / entitledto / Policy in Practice; mRelief / Single Stop
- Settld closed; Life Ledger; Empathy funding; Farewill sold; Lantern / Cake / Atticus status; Updater; amicable / Hello Divorce / Wevorce
- accuracy of AI chatbots on consumer, legal, benefits and government questions (Which?, ODI, JUSTICE, arXiv)
- how people use ChatGPT (OpenAI/NBER); people using AI for legal advice or life admin (UK surveys)
- Google / Apple / Microsoft / Samsung features for life events, government paperwork, "life admin"
- GitHub open-source checklists and bureaucracy guides
- HCI research on life transitions, administrative burden, death admin

Places: government sites (UK, France, US, Singapore, Estonia, Japan, China via Xinhua, India via ANI), audit offices, charities, company sites, Apple App Store listings (rating counts), arXiv, NSF public-access repository, TechCrunch, The Register, Substack, Ask MetaFilter. Refused or unavailable: Medium (403), Product Hunt (403), Business Wire (403), Legal Services Board (403), parallelparliament.co.uk (403), Mumsnet (403), info.gouv.fr (403), vm.fi (403), Code for America (403), Eurofound (429), Publicis Sapient (redirected to home page), Sheffield University case study (404). Reddit pages were not opened.

## What exists

### A. Government step-by-step guides and life-event services

**A1. GOV.UK "step by step" guides (UK), e.g. "What to do when someone dies: step by step"**
- What it does for this need: lays out seven numbered steps in order (register the death; tell government via Tell Us Once; arrange the funeral; check bereavement benefits and your own tax/pension; value the estate; apply for probate; deal with the estate) with links to each task and to edge cases (coroner, death abroad, visa consequences). It also says in one line that banks, utilities, employers and private pensions must be told separately. [verified, gov.uk/when-someone-dies] The pattern has existed since 2017-18 and "for the first time" shows "now and next" and steps you might have missed. [verified, GDS blog 17 Oct 2018]
- Adoption: GOV.UK had 1 billion visits and 2.3 billion page views in 2025, counted only from users who accept analytics cookies; about two thirds arrive from search engines. [verified, Inside GOV.UK 28 Jan 2026] Page-level figures for the step-by-step guides: not found.
- Where it falls short: the overview page gives order and links but not how long each step takes or what happens if one is missed; those sit, where they exist, on sub-pages. [verified for the overview; inference for the sub-pages] It stops at the edge of government: private-sector steps are one sentence. It is pull-only: you must know to look. Despite the guide and Tell Us Once, 61% of bereaved adults in the UK Commission on Bereavement's 2022 consultation reported difficulty with at least one practical or administrative task. [verified, UKCB summary report] That figure covers doing the tasks as well as finding them, so it is weak evidence about route knowledge alone. [inference]
- Status: active. https://www.gov.uk/when-someone-dies

**A2. Tell Us Once (UK, DWP)**
- What it does: one report of a death reaches up to 30 government services (HMRC, DVLA, Passport Office, councils, some public pensions); the registrar gives the reference number when the death is registered, so the bereaved are told about it at the moment of the event rather than having to find it. [verified, DWP Digital blog 17 July 2020]
- Adoption: 100% population coverage of England, Wales and Scotland since March 2020 (397 councils, voluntary); over 80% of users online by mid-2020; the one-millionth user was expected in 2014; 98% rated it good in a 2013 survey. [verified, DWP Digital blog 2020 and GOV.UK press release 30 May 2014] Current share of deaths using it: not found (see "could not check").
- Where it falls short: government bodies only. The private-sector equivalent, the Death Notification Service (Equiniti, 2018), has 43 member firms, only 12 of 34 UK current-account providers, none of the brands of the five largest home and car insurers, and only a third of people who settled an estate in the previous two years used it (Which? survey of 807 members, April 2025); executors contact 6.4 organisations on average. [verified, Which? 15 July 2025] It notifies; it does not lay out the remaining route (probate, benefits, deadlines).
- Status: active. https://www.gov.uk/after-a-death/organisations-you-need-to-contact-and-tell-us-once

**A3. GOV.UK app and GOV.UK Chat (UK, new in 2025-2026)**
- What it does: the app (public beta July 2025) personalises GOV.UK; GOV.UK Chat (soft launch 26 March 2026, official launch 14 May 2026) answers plain-language questions from official guidance only. GDS says it has proved "particularly helpful for people navigating common but complex life moments" (new parent, first home, retirement) and that users valued "a clear starting point without feeling overwhelmed" and "step-by-step lists". [verified, GDS blog 14 May 2026; Inside GOV.UK 16 March 2026]
- Adoption: 316,000 app downloads by end of December 2025; "over 600,000" by 1 July 2026 (minister's figure). Chat: more than 7,800 people and 15,000 questions in the weeks after soft launch; pilots had 10,000 users and 26,000 questions. [verified, Inside GOV.UK 28 Jan 2026; GDS blog 1 July 2026 and 14 May 2026] App Store (GB) listing showed 99 ratings averaging 2.7 when fetched today. [verified]
- Where it falls short: small against a UK adult population of some 55 million [inference]; accuracy 90% and answer rate 88% for in-scope questions by GDS's own measure, so roughly one answer in ten is not fully accurate; "it does not attempt to provide advice"; cannot see the user's own records; covers government guidance only; still pull-only. [verified, same GDS posts]
- Status: active and growing. https://gds.blog.gov.uk/2026/05/14/gov-uk-chat-launches/

**A4. UK plan for AI agents for "life admin" and life milestones**
- What it is: a 16 August 2025 announcement that government would work with AI labs on agents that could, for example when moving home, update a driving licence address, register with a GP and the electoral roll; "could be rolled out across the country from late 2027", starting with employment and skills. [verified, GOV.UK press release] GDS repeated in July 2026 that it is "exploring how agentic AI could deliver even greater benefits". [verified]
- Status: announced and being prototyped, not in public use as far as I found. It matters because it is aimed at exactly this need.

**A5. service-public.fr "Comment faire si…" life-event guides (France), e.g. "Un proche est décédé"**
- What it does: the closest thing I found to the full need for one event. The page (verified 1 October 2026 by the publisher) asks optional questions about your situation and that of the deceased, then gives a personalised "démarche par étapes", and says it tells you "qui peut les faire et dans quels délais" (who can do each step and within what time limits). Logged-in users can ask to be emailed when the page changes. [verified, service-public.gouv.fr F16507]
- Adoption: 675 million visits in 2024 across Service-Public.fr and its two sister sites; about 24 million accounts since 2016; 79.5% satisfied; about 20 life-event guides, 3,000 fact sheets, 140 simulators. [verified, Service-Public.fr in figures, 26 May 2025] The French Senate repeats the 675 million figure and says the site nonetheless "souffre paradoxalement d'un déficit de notoriété" and is "mal identifié par le public", while fraudulent paid intermediaries proliferate. [verified, Sénat rapport r24-895]
- Where it falls short: about 20 events only; public-sector steps mainly; pull-only; reading-heavy (the death page runs to roughly 237,000 characters with all branches expanded). [verified for length; inference that this is a barrier]
- Status: active. https://www.service-public.gouv.fr/particuliers/vosdroits/F16507

**A6. USA.gov "Life events" (US)**
- What it does: six life-event hubs (financial hardship, having a child, transition to adulthood, approaching retirement, disaster recovery, death of a loved one). [verified, usa.gov/life-events]
- Adoption: not found.
- Where it falls short: federal level only in a country where most of these procedures are state or county matters [inference]; the page carries a banner that "Starting December 29, 2026, phone and chat support will no longer be available". [verified] The life-experience projects began under a 2021 executive order (nine projects launched March 2023) [reported, archived White House fact sheet in search results, not opened]; their present status was not checked.
- Status: active, human support being withdrawn. https://www.usa.gov/life-events

**A7. LifeSG (Singapore)**
- What it does: one app for 100+ government services with guides "for every milestone", eligibility checkers, birth registration with Baby Bonus application, and "My Legacy" end-of-life planning. [verified, GovTech page updated 26 Sep 2025]
- Adoption: "over 1.5 million users" [verified, same page]; App Store (SG) 3.6k ratings, 4.3 average. [verified]
- Where it falls short: one small, highly digitised city-state with a single national login; not evidence that the model travels. [inference]
- Status: active. https://www.tech.gov.sg/products-and-services/for-citizens/digital-services/lifesg/

**A8. Estonia's proactive life-event services**
- What it is: the flagship of "the state comes to you".
- Where it falls short: the National Audit Office of Estonia found on 19 September 2024 that although the goal was set in 2017 and more than 11 million euros had been spent, "no operational, user-friendly and proactive digital event services have yet been created"; seven were due by 2020, but only *information* services for five life events existed (marriage, birth, loss of a loved one, military service, settling in Estonia). Causes named: under-estimated complexity of multi-agency cooperation and unresolved legal questions about consent and data use. [verified, riigikontroll.ee]
- Status: active but far behind its promise. https://www.riigikontroll.ee/en/news/digital-event-services-have-so-far-failed-reach-promised-level

**A9. Safe Inheritance One-Stop Service (South Korea)**
- What it does: one application (community centre or Government24) to find a deceased person's financial accounts, taxes, pensions and, since 30 December 2024, funeral-plan memberships. [verified, Asia Business Daily 29 Dec 2024]
- Adoption: about 1.5 million users from June 2015 to the end of 2023. [verified, same article; the "end of 2023" reading of "until last year" is mine] Against roughly 300,000 or more deaths a year this is plausibly around half of deaths. [inference]
- Where it falls short: one event, discovery of assets rather than the whole route.
- Status: active and expanding.

**A10. Japan: death and inheritance procedures**
- The Digital Agency itself writes that the procedures "differ depending on the deceased or the bereaved family" and take place in many offices, so "it is difficult to comprehensively grasp the required procedures"; its programme is still at the stage of identifying issues and considering system design (page updated 19 Aug 2025; 1.57 million deaths in 2023). [verified, digital.go.jp] An official admission that the need is open there.

**A11. China: "高效办成一件事" (handle one matter efficiently) bundles**
- What it does: bundles the offices involved in one life or business event into one form and one submission (newborn registration, school entry, business start-up and others).
- Adoption: 21 priority bundles from 2024 "basically implemented", 12 more under way, more than 100 million cases handled cumulatively by mid-July 2025. [verified, Xinhua 17 July 2025] Delivery through Alipay and WeChat mini-programs: not verified.
- Where it falls short for this need: it removes steps rather than explaining them, which is arguably better; coverage is a fixed list. I could not assess quality independently.

**A12. India: UMANG app and Common Service Centres**
- UMANG: 116.6 million registered users, 7.98 billion transactions in three years, about 2,575 services as of 31 July 2026; more than 400,000 Common Service Centres active at village-council level. [verified, ANI via Asianet Newsable 12 Aug 2026] UMANG is a service catalogue, not a route through a life event [inference]; the centres are the human-assisted route (see "without software").

**A13. Australia myGov life events, New Zealand SmartStart**: named in the brief; not verified in this session (the one survey source I found redirected away).

### B. Charities and benefit calculators

**B1. Citizens Advice (England and Wales)**: 2.4 million people helped one to one and 20 million website visits (31 million page views) in 2025-26. [verified, Citizens Advice impact page] Does the core job for benefits, debt, housing, employment and consumer problems, free. Falls short on reach relative to need and on proactivity. Status: active.

**B2. Benefits calculators (Turn2us, entitledto, Policy in Practice; Single Stop and mRelief in the US)**
- Turn2us: 2.25 million calculations completed in 2025-26, more than half showing a possible uplift, £10.83 billion identified; it also launched "Universal Credit step by step" and a chatbot. [verified, Turn2us annual impact 2025-26]
- Single Stop (US): 71.6K individuals served and $924.9M benefits unlocked as displayed on its impact page (period not stated). [verified]
- Where they fall short: Policy in Practice estimates £24.1 billion of income-related benefits and social tariffs unclaimed in Great Britain in 2025/26 by more than 7 million households, and names awareness first among the causes: "Many people simply don't know they're eligible", especially after a change of circumstances. [verified, Missing Out 2025] A calculator only helps the person who suspects there is something to calculate. Even the simple, non-means-tested Bereavement Support Payment was missed by about one in six eligible people (about 6,900 in 2018, DWP estimate), and full payment requires claiming within three months. [verified, Which? 10 Dec 2022]
- entitledto and mRelief: not verified in this session.

### C. Commercial life-event services

**C1. Empathy (US, now Canada and UK)**: app plus human "care managers" for the logistics after a death, later estate planning, leave and caregiving. Total funding $162M, revenue "doubled" in 2025, launched in Canada and the UK in 2025. Sold through life insurers, employers and banks, which is how it reaches "tens of millions of individuals who can now access this care". [verified, Empathy 2025 recap; company's own claims] $72M Series C in May 2025. [reported, search listings of Business Wire/Fortune; Business Wire refused the fetch] Falls short: reachable only if your insurer, employer or bank bought it; number of families who actually used it not found. Status: active, growing.

**C2. Settld (UK)**: one-form death notification to companies; founded 2020. Acquired 6 June 2024 by The Estate Registry, a product of Phillips & Cohen Associates (a deceased-account collections business); staff transferred. [verified, Credit Connect] No longer an independent consumer service. Reason for sale not stated. [verified absence]

**C3. Life Ledger (UK)**: free consumer death-notification platform; "over 650 companies" notified as of Feb 2021. [verified, TechRound interview 10 Feb 2021] 2026 status and usage: not verified.

**C4. Farewill (UK)**: online wills, probate, cremation. Raised about $39M; sold to funeral group Dignity on 17 October 2024 in an all-share deal valuing it at £12.9M, "a fire sale by just about any estimation"; FY2023 EBITDA loss £4.2M. [verified, TechCrunch]

**C5. Lantern (US)**: "step-by-step guidance for individuals and families on navigating life before and after a death", founded 2018; acquired by employer-benefit care concierge Wellthy and then decommissioned on a 1 September (the notice gives no year). [verified, Wellthy blog and "Retiring Lantern" notice] The closest consumer product to this need for one event, and it is gone as a consumer product.

**C6. Hello Divorce (US)**: guided online divorce with state-specific forms; "20,000+ families helped through divorce since 2018", all 50 states. [verified, company's own page] Small against several hundred thousand US divorces a year. [inference] amicable (UK), Wevorce, It's Over Easy: not verified.

**C7. Updater (US)**: moving checklist and utility set-up, distributed through landlords and movers; restructured with staff cuts on 16 August 2022. [verified, Updater's own post] Present scale not checked.

**C8. All About Berlin (Germany)**: one person's free site guiding immigrants through German bureaucracy, with a plain-language residence-registration form filler. The author writes that "a single person can run a website that serves hundreds of thousands of visitors per month" for about 10 euros of hosting, and that official sources contradict each other ("I write to all 12 districts, get 6 responses, 3 of which contradict each other"). [verified, author's project page] Shows the need can be met well for one city and one audience by one maintainer; it does not scale by itself to other places. [inference]

**C9. Checklists from banks, insurers, charities and media** (AARP, MoneySavingExpert, MoneyHelper, Marie Curie, Age UK, Aviva, Barclays, Capital One, Fidelity, Experian and many councils' PDFs) appear on the first pages of every search for "what to do when someone dies". [reported, search listings; not opened] Free and abundant; generic and not personalised.

### D. General AI assistants and AI search (the largest change of 2025-2026)

**D1. ChatGPT**
- What it does: produces a personalised checklist for any life event on request. OpenAI even publishes a task page, "Create a checklist for what to do after a death", offering to prioritise immediate needs, prepare a contact list, organise estate paperwork and "tailor my checklist"; its own FAQ tells users to "check the relevant official guidance" for local reporting rules. [verified, chatgpt.com task page]
- Adoption: 700 million weekly users (OpenAI, September 2025); about 10% of the world's adults by July 2025; "Practical Guidance", "Seeking Information" and "Writing" make up nearly 80% of conversations; about 70% of use is non-work. [verified, OpenAI post and NBER w34255 abstract] In a UK survey of 3,287 people, 16.3% of those with a legal dispute in the last two years (233 of 1,428) had used an AI chatbot for it; 26% of 18-24s against 10% of 55-64s; only 6% relied on AI alone; chatbot users drew on 3.7 sources against 1.9. [verified, JUSTICE 1 Sep 2026] 51% of UK adults use AI to search the web and 17% rely on it for financial advice. [verified, Which? 18 Nov 2025] Ofcom: 54% of UK adults use AI tools, up from 31% a year before, and 75% of online adults read AI search summaries at least sometimes. [reported, quoted in GDS blog 14 May 2026]
- Where it falls short: accuracy on local rules. Which? put 40 consumer questions to six tools and scored ChatGPT 64%, Copilot 68%, Gemini 69%, Gemini AI Overviews 70%, Perplexity 71%, Meta AI 55%; ChatGPT and Copilot did not notice a wrong ISA allowance, Copilot said flight cancellations always bring a full refund, and two tools surfaced paid tax-refund firms beside the free government route. [verified, Which? 18 Nov 2025] The Open Data Institute tested 11 models on 22,066 questions built from GOV.UK and found them "generally accurate" but with "extremely high variance and a 'long tail'" of significantly wrong answers, almost never refusing, and less accurate when told to be concise; one model put a Scottish claimant onto a grant not available in Scotland. [verified, ODI 5 Feb 2026; The Register 19 Feb 2026] Note that the ODI set included small open models and models that were already not the newest; I found no independent test dated later than February 2026. Use is skewed to the young, male and employed; JUSTICE warns that "the digital gap reshapes and deepens the justice gap". [verified] And it answers only what is asked: it does nothing for the person who does not know there is a question.
- Status: active, free tier, growing fast.

**D2. Google Gemini and AI Overviews**: Google said in September 2026 that among people using Gemini for civic tasks about 40% ask about forms and fees, more than 16% about finding the right office and more than 15% about navigating programmes such as disability or Social Security. [reported, Technobezz 10 Sep 2026, opened; Google's own post not opened] Same accuracy caveats as D1 (Gemini 69%, AI Overviews 70% in the Which? test).

**D3. Apple, Microsoft, Samsung device features**: one targeted search each way found general assistants and form-filling help inside Microsoft business products but no consumer feature built around life events or procedures. [reported, search listings only] Absence not proven.

### E. Community question-and-answer

Ask MetaFilter, Mumsnet, MoneySavingExpert forum, Reddit advice forums. One thread I could open shows both the need and the workaround: a Californian whose father was in hospice asked what to do about the estate and wrote "I really wish there was a class you could take on the logistics of a loved one dying. But at least there's AskMe"; 12 answers, 24 favourites. [verified, Ask MetaFilter 17 Aug 2022] Free, personal, uneven in accuracy, and depends on knowing where to ask. [inference]

## What people do without software

- **Ask family and friends, or no one.** World Justice Project, 101 countries, 100,000+ respondents: 49% had a legal problem in two years; 29% sought any advice and those who did "preferred to turn to family members or friends"; only 29% understood their problem to be legal in nature; 17% had given up. [verified, WJP Global Insights 2019] England and Wales, 2023, 10,323 interviews: 50% of adults had a legal problem in 18 months; 86% tried to resolve it; reading the published infographic, 44% relied on self-obtained help (internet, leaflets, friends and family), 32% got professional help, 24% did not try to get help, and 9% obtained formal legal help. [verified, MoJ Legal Problem and Resolution Survey 2023 infographic; the layout of the extracted text is jumbled, so treat the last four figures with care]
- **Be told by the official you already have to see.** UK registrars hand over the Tell Us Once reference at death registration. [verified] Funeral directors, hospital bereavement offices, notaries and solicitors play the same part. [inference] This is the most effective recognition mechanism I found, because it is attached to the event and not to a search.
- **Walk-in human navigators.** Citizens Advice (2.4 million one-to-one clients a year) [verified]; India's 400,000+ Common Service Centres [verified]; France Services counters [not verified, site refused]; paid agents and fixers [inference].
- **Paper**: leaflets from councils, hospices and banks, a folder, a handwritten list. [reported/inference]
- How good is it? Free and trusted, but its quality depends on who you know. Even professionals are fallible: in a randomised experiment, Los Angeles nonprofit caseworkers answered hard food-benefit eligibility questions with 49% accuracy unaided. [verified, arXiv 2603.11213 abstract] UK Commission on Bereavement respondents said support from friends and family was something many "could not have coped without", but also often "lacking or problematic". [verified]

## Abandoned attempts and why they died

- **AuroraAI (Finland)**: national programme to match people to services around life events with AI. Network "ready for use at the end of 2022"; in October 2023 it was announced that it "will no longer be maintained and will be taken offline at the end of the year". Researchers who advised it say what the network was and should do "never attained any form of closure". [verified, FCAI blog 11 Dec 2023] A Finnish headline in the search results reads "11 million euros to the winds". [reported, not opened]
- **Estonia's proactive event services**: not dead but seven years late; killed in practice by inter-agency coordination and data-consent law, not by technology. [verified, National Audit Office]
- **Lantern**: absorbed into an employer benefit and switched off for consumers. [verified]
- **Settld**: sold after four years to a collections-industry estate-notification firm. [verified]
- **Farewill**: sold for about a third of the capital raised, still loss-making. [verified]
- **Athena / Dara (Australia, life-admin concierge)**: founder's post-mortem is titled around "'I NEED that' doesn't = I am going to pay for it"; prospects reacted with emotional "I NEED THIS" but would not convert at about $300 a week. [verified, Substack 2 Dec 2024] Adjacent (household admin, not life-event routes).
- **LifeFolder** and "How my death startup died in ten not-so-easy steps": two further founder post-mortems exist on Medium. [reported, titles only; Medium refused the fetch]
- **Pattern** [inference from the verified cases]: a consumer meets each event once, so there is no repeat use, no habit and no obvious moment to discover or pay for a product; free government pages and now free AI take the simple cases; the survivors sell through an institution that already touches the event (insurer, employer, bank, funeral firm, landlord, registrar).

## Signs of demand

- 61% of bereaved UK adults had difficulty with at least one practical or administrative task (UKCB 2022); Marie Curie's 2024 estimate from an Opinium poll of 2,000 bereaved people is about 680,000 people a year, with about 100,000 a year not having closed all accounts after 12 months. [verified] Note that Marie Curie's own demand was addressed to banks, telecoms and energy firms (fix processes, train staff), which is about carrying out the steps more than about finding them. [verified]
- £24.1 billion unclaimed by 7 million+ households in Great Britain, with awareness named first. [verified]
- Only 29% of people with a justiciable problem recognised it as legal (WJP). [verified]
- People already bring these questions to AI in large numbers: one in six UK adults with a legal problem; the JUSTICE transcripts include "I don't know to be honest I just feel a little lost and powerless" and "Can you talk me through what happens in court I'm scared about the process". [verified]
- GDS found the same in its own research: people valued "getting a clear starting point without feeling overwhelmed". [verified]
- A CHI paper on end-of-life planning takes a participant's words as its title: "I Am So Overwhelmed I Don't Know Where to Begin!" [verified, Doyle and Brubaker]. The HCI literature on death that I could open concentrates on digital legacy and data, not on the administrative route. [verified for two papers; inference for the field]
- The Japanese government states that it is "difficult to comprehensively grasp the required procedures" after a death. [verified]
- Governments keep funding this (UK agentic pilots, Estonia, Finland, China's bundles, Singapore), which is demand seen from the supply side. [inference]

## The strongest case that the need is already met

For anyone who knows that something must be done and has a phone, the route is one search or one question away, free. In the UK the official step-by-step guide lays out the order of the death procedure and Tell Us Once is handed to you by the registrar; in France the official page personalises the steps and gives who and by when; these sites receive a billion and 675 million visits a year. For every event the official sites do not cover, a general AI assistant will produce a tailored, ordered checklist in seconds, and this is no longer a niche habit: about half of UK adults use AI search, one in six people with a legal problem have used a chatbot for it, and "practical guidance" is among the top uses of a product with 700 million weekly users. Official AI grounded in government text is now live in the UK and reports 90% accuracy. Consumer startups aimed squarely at this need have been tried repeatedly and were absorbed or closed, which is what one would expect if free tools already did the job. Much of the remaining measured pain (the 61%) is about dealing with companies, which better instructions would not cure.

## The strongest case that it is not

The recognition half of the need is untouched by everything above, because every widely used tool waits to be asked. Seven million British households leave £24 billion unclaimed, chiefly from not knowing; one in six people miss a non-means-tested bereavement payment that has a three-month deadline; fewer than a third of people with a legal problem see it as one. The proactive services that would fix this have mostly failed to arrive: Estonia spent 11 million euros and seven years without one operational proactive event service; Finland switched its programme off. On the route-knowledge half, the official guides cover a few dozen events, stop where government stops, and rarely state durations or the consequence of a missed step in one place; the AI assistants that cover everything else scored 55-71% in an independent consumer test, show a long tail of serious errors on exactly these questions, seldom decline to answer, and are used least by older and digitally excluded people who meet these events most. The official grounded chatbot has been used by thousands, not millions, and will not advise or see your records. Difficulty remains at 61% among the bereaved in a country with the best-regarded guide in the world.

## Verdict

**Partly met by widely used tools.**

- Route knowledge on request: largely met for the common events in digitally mature countries (official step-by-step guides with very high traffic) and increasingly met everywhere else by general AI assistants that a meaningful share of people with these problems already use. The open remainder there is reliability on local rules, deadlines and consequences, and reach to people who do not use these tools.
- Recognition that a procedure or entitlement exists: not met by software. The only mechanism I found that works at scale is an official or institution telling you at the event (the registrar and Tell Us Once; Korea's one-stop at the community centre; China's bundles).
- The ground is moving quickly: GOV.UK Chat launched in May 2026 and agentic government pilots are aimed at late 2027; assistant accuracy has been improving. A new build would be racing free incumbents with far greater distribution, and the consumer startups that tried were absorbed or closed.

What a new attempt would have to do differently: start from the event rather than from a search (be triggered where the event is first recorded or by an institution that already touches it), and give a route whose every step, deadline and consequence is tied to a citable official local source, including the private-sector steps the government pages leave out. A better checklist generator on its own would duplicate what exists.

## What I could not check

- The current share of UK deaths for which Tell Us Once is used (three searches; the parliamentary-answer mirror refused the fetch).
- Page-level traffic for GOV.UK step-by-step guides or the French "Comment faire si" guides.
- Life Ledger's status and usage in 2026; Cake, Atticus, amicable, Wevorce, It's Over Easy, entitledto, mRelief.
- Australia's myGov life events and New Zealand's SmartStart (the one survey source redirected away); France Services counter volumes (site refused).
- Alipay / WeChat delivery of China's bundles; independent quality evidence for them.
- Whether Apple, Microsoft or Samsung have a consumer life-event feature: one search pass found none; not proof of absence.
- Google's own post on Gemini civic use (read through a secondary write-up).
- Google Play download and rating counts; GitHub stars for open-source checklists (search surfaced the All About Berlin organisation and several lists; not opened).
- Reddit threads (not opened); Mumsnet, Medium and Product Hunt refused; so the two death-startup post-mortems and the AfterEase launch are known by title only.
- The Legal Services Board research on consumers using AI (refused).
- Eurofound's non-take-up figure from the brief (rate-limited; seen only as a search listing).
- Any independent accuracy test of the assistants dated after February 2026, so their accuracy "as of late 2026" on local rules is not established either way.
- Whether the 61% bereavement difficulty figure is mostly about not knowing the route or about carrying it out; the summary report does not break it down that way.
- Whether the Citizens Advice figure of 20 million visits is a fall from earlier years.

## Sources (opened in this session)

1. Marie Curie press release, "Marie Curie launches new campaign to make sadmin simple", 26 July 2024. https://www.mariecurie.org.uk/media/press-releases/marie-curie-launches-new-campaign-to-make-sadmin-simple/382205
2. UK Commission on Bereavement, "Bereavement is everyone's business", summary report, 2022. https://www.mariecurie.org.uk/document/bereavement-is-everyones-business-full-report-summary
3. Citizens Advice, "All our impact" (2025-26). https://www.citizensadvice.org.uk/about-us/information/all-our-impact
4. Which?, "Why aren't more firms signed up to the Death Notification Service?", 15 July 2025. https://www.which.co.uk/news/article/why-arent-more-firms-signed-up-to-the-death-notification-service-aSWrE0A48Ekf
5. GOV.UK press release, "Tell Us Once bereavement support expanded and red tape cut", 30 May 2014. https://www.gov.uk/government/news/tell-us-once-bereavement-support-expanded-and-red-tape-cut
6. DWP Digital blog, "100% coverage, an increase in online users and award nominations for Tell Us Once", 17 July 2020. https://dwpdigital.blog.gov.uk/2020/07/17/100-coverage-an-increase-in-online-users-and-award-nominations-for-tell-us-once/
7. GOV.UK, "What to do when someone dies: step by step". https://www.gov.uk/when-someone-dies
8. GDS blog, "Building a better GOV.UK, step by step", 17 Oct 2018. https://gds.blog.gov.uk/2018/10/17/building-a-better-gov-uk-step-by-step/
9. Inside GOV.UK, "How people used GOV.UK in 2025", 28 Jan 2026. https://insidegovuk.blog.gov.uk/2026/01/28/how-people-used-gov-uk-in-2025/
10. Inside GOV.UK, "5 things we learned testing GOV.UK Chat", 16 March 2026. https://insidegovuk.blog.gov.uk/2026/03/16/5-things-we-learned-testing-gov-uk-chat-an-ai-assistant-for-government/
11. GDS blog, "Answers in seconds, 24/7: GOV.UK Chat launches in the GOV.UK app", 14 May 2026. https://gds.blog.gov.uk/2026/05/14/gov-uk-chat-launches/
12. GDS blog, "GOV.UK app: One year of easier, faster services in your pocket", 1 July 2026. https://gds.blog.gov.uk/2026/07/01/gov-uk-app-one-year-of-easier-faster-services-in-your-pocket/
13. GOV.UK press release, "AI helpers could coach people into careers and help them move home", 16 Aug 2025. https://www.gov.uk/government/news/ai-helpers-could-coach-people-into-careers-and-help-them-move-home
14. GOV.UK press release, "Millions to get faster, easier access to government support with new AI tool", 14 May 2026. https://www.gov.uk/government/news/millions-to-get-faster-easier-access-to-government-support-with-new-ai-tool
15. App Store (GB), GOV.UK app listing. https://apps.apple.com/gb/app/gov-uk/id6572293285
16. Service-Public.fr in figures, 26 May 2025. https://www.service-public.gouv.fr/P10011?lang=en
17. Service-Public.fr, "Un proche est décédé", verified 1 Oct 2026. https://www.service-public.gouv.fr/particuliers/vosdroits/F16507
18. Sénat, rapport r24-895, section on service-public.fr. https://www.senat.fr/rap/r24-895/r24-8952.html
19. USAGov, "Life events". https://www.usa.gov/life-events
20. GovTech Singapore, LifeSG, updated 26 Sep 2025. https://www.tech.gov.sg/products-and-services/for-citizens/digital-services/lifesg/
21. App Store (SG), LifeSG listing. https://apps.apple.com/sg/app/lifesg/id1383218758
22. National Audit Office of Estonia, "Digital event services have so far failed to reach promised level", 19 Sep 2024. https://www.riigikontroll.ee/en/news/digital-event-services-have-so-far-failed-reach-promised-level
23. FCAI, "What we learned from AuroraAI", 11 Dec 2023. https://fcai.fi/eab-blog/2023/12/11/what-we-learned-from-auroraai-the-pitfalls-of-doing-ethics-around-unsettled-technologies
24. Asia Business Daily, expansion of the Safe Inheritance One-Stop Service, 29 Dec 2024. https://view.asiae.co.kr/en/article/2024122912511336287
25. Digital Agency (Japan), "Online digitalisation for Death and Inheritance Procedures", updated 19 Aug 2025. https://www.digital.go.jp/en/policies/inheritance_onestop_service
26. Xinhua, "高效办成一件事，改革成效怎么样？", 17 July 2025. https://www.news.cn/politics/20250717/7900d156382e4f67a15d7f0b692d21c7/c.html
27. ANI via Asianet Newsable, "UMANG platform registers 11.66 crore users, 798 crore transactions", 12 Aug 2026. https://newsable.asianetnews.com/business/umang-platform-registers-11-66-crore-users-798-crore-transactions-articleshow-edlwgbu
28. Policy in Practice, "Missing Out 2025". https://policyinpractice.co.uk/publication/missing-out-2025/
29. Turn2us, annual impact 2025-2026, "High-quality information and support". https://www.turn2us.org.uk/about-us/about-turn2us/annual-reports/annual-impact-2025-2026/information
30. Single Stop, "Impact". https://www.singlestop.org/impact
31. Which?, "Britain's forgotten benefit: thousands missing out on bereavement support payment", 10 Dec 2022. https://www.which.co.uk/news/article/britains-forgotten-bereavement-benefit-atF695W7eftu
32. World Justice Project, "Global Insights on Access to Justice 2019". https://worldjusticeproject.org/our-work/research-and-data/global-insights-access-justice-2019
33. Ministry of Justice, Legal Problem and Resolution Survey 2023 infographic. https://assets.publishing.service.gov.uk/media/6762e1054e2d5e9c0bde9b05/legal-problem-resolution-survey-2023-infographic.pdf
34. JUSTICE, "One in six people with a legal problem turning to AI for advice", 1 Sep 2026. https://justice.org.uk/news/one-in-six-people-with-a-legal-problem-turning-to-ai-for-advice---new-research
35. JUSTICE, "What AI Chatbots Can Teach Us About Unmet Legal Needs" (report page). https://justice.org.uk/reports/what-ai-chatbots-can-teach-us-about-unmet-legal-needs
36. Which? press release, "ChatGPT and Gemini among AI tools giving risky consumer advice", 18 Nov 2025. https://www.which.co.uk/policy-and-insight/article/chatgpt-and-gemini-among-ai-tools-giving-risky-consumer-advice-which-finds-aBnBP0l2CE0T
37. Open Data Institute, "New research questions the trustworthiness of AI chatbots for government information", 5 Feb 2026. https://theodi.org/news-and-events/news/new-research-questions-the-trustworthiness-of-ai-chatbots-for-government-information/
38. The Register, "AI chatbots waffle on GOV.UK queries, then get facts wrong when told to zip it", 19 Feb 2026. https://www.theregister.com/2026/02/19/chatbots_too_chatty_government/
39. arXiv 2603.11213, "LLMs in social services: How does chatbot accuracy affect human accuracy?" (abstract), 11 March 2026. https://arxiv.org/abs/2603.11213
40. OpenAI, "How people are using ChatGPT", Sept 2025. https://openai.com/index/how-people-are-using-chatgpt/
41. NBER Working Paper 34255, "How People Use ChatGPT" (abstract). https://www.nber.org/papers/w34255
42. ChatGPT task page, "Create a checklist for what to do after a death". https://chatgpt.com/ask/work-productivity/create-a-checklist-for-what-to-do-after-a-death/115400608646/
43. Technobezz, "Google Touts Gemini as Guide Through Government Paperwork", 10 Sep 2026. https://www.technobezz.com/news/google-gemini-government-paperwork-guide
44. Empathy, "Growing With Purpose: How Empathy Expanded Care in 2025". https://www.empathy.com/blog/2025-recap
45. Credit Connect, "Phillips & Cohen Associates makes Settld acquisition", 6 June 2024. https://www.credit-connect.co.uk/news/phillips-cohen-associates-makes-settld-acquisition/
46. TechRound, interview with the founder of Life Ledger, 10 Feb 2021. https://techround.co.uk/interviews/interview-with-tremayne-carew-pole-founder-at-life-ledger-a-first-of-its-kind-bereavement-tech-start-up/
47. TechCrunch, "UK digital 'end-of-life' services startup Farewill acquired for $16.8M", 17 Oct 2024. https://techcrunch.com/2024/10/17/uk-digital-end-of-life-services-startup-farewill-acquired-for-16-8m/
48. Wellthy, "Wellthy acquires innovative end-of-life platform Lantern". https://wellthy.com/blog/wellthy-acquires-innovative-end-of-life-platform-lantern
49. Wellthy, "Retiring Lantern". https://wellthy.com/lantern
50. Hello Divorce, "About". https://hellodivorce.com/about-hello-divorce
51. Updater, "Changes to Updater's team", 16 Aug 2022. https://updater.com/updater-life/changes-to-team-2022
52. Nicolas Bouliane, "All About Berlin" project page. https://nicolasbouliane.com/projects/all-about-berlin
53. Annie Phelan, "Post mortem of a failed life admin business", 2 Dec 2024. https://aphelan.substack.com/p/post-morterm-of-a-failed-life-admin
54. Ask MetaFilter, "Advice on financial affairs related to a parent's death", 17 Aug 2022. https://ask.metafilter.com/366052/Advice-on-financial-affairs-related-to-a-parents-death
55. Doyle and Brubaker, "Digital Legacy: A Systematic Literature Review". https://par.nsf.gov/servlets/purl/10528675
56. Doyle and Brubaker, "'I Am So Overwhelmed I Don't Know Where to Begin!' Towards Developing Relationship-Based and Values-Based End-of-Life Data Planning Approaches". https://par.nsf.gov/servlets/purl/10528214

Seen only as search listings (not opened, treat as reported): Eurofound "Access to social benefits: reducing non-take-up" (2015); Business Wire / Fortune on Empathy's $72M Series C (29 May 2025); archived White House fact sheet on nine life-experience projects (3 March 2023); Legal Services Board news on AI and legal services; Medium post-mortems "A fond farewell from LifeFolder" and "How my death startup died in ten not so easy steps"; Product Hunt "AfterEase"; Publicis Sapient "Government life event services succeeds but still under-utilised"; Finnish article "11 miljoonaa euroa taivaan tuuliin" on AuroraAI; AARP, MoneySavingExpert, MoneyHelper, Aviva, Capital One, Fidelity checklists.
