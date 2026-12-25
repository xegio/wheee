# Understanding a bill, form or official letter: is the need already met?

Stage 3 check, researched on 25 December 2026.

Evidence tags used throughout:
- **[verified]** I opened the source in this session and it states this.
- **[reported]** A secondary source I opened says so about someone else's data.
- **[inference]** My reasoning, or background knowledge I did not check.

A warning about sponsored surveys: Bitkom (the German digital industry association) and Taxfix (a tax-filing company) both gain from the result they report. I use their numbers but mark them.

## The need

People need to understand a bill, form or official letter: what it says, whether it is right, what must be done and by when. The need is sharpest for people who find official language, the reading level or the language itself hard, and it includes telling a real notice from a fake one.

The need has four parts, and I judged each one separately:
1. What does it say? (explain, simplify, translate)
2. What must I do, and by when?
3. Is it right? (is the amount, the decision or the demand correct)
4. Is it real? (genuine notice or scam)

## Search log (all on 2026-12-25)

**Tools.** WebSearch worked. WebFetch refused every call ("budget for this session is exhausted: 100 per hour, shared by every agent"), so every page was fetched with curl and read with python3 and bs4 or pdftotext. I also queried the Eurostat data API and the GitHub search API, and opened Google Play and App Store listing pages.

**Searches by problem.**
- who do people with low literacy ask for help reading official letters, "literacy mediator", unopened mail
- reddit "ChatGPT" explain letter from government, "IRS letter", immigrant parents
- survey patients using ChatGPT to understand or dispute medical bill 2026
- Citizens Advice research people using AI chatbots for advice, wrong advice
- low literacy adults generative AI chatbot voice interface study CHI 2026
- "paperwork" Medicaid Nebraska enrollees lose coverage 2026
- FTC 2025 government impersonation scams; people use AI chatbot to check if message is a scam

**Searches by solution (more than eight names).**
- Lees Simpel (two queries, Dutch)
- Amtsdeutsch / Behördenbrief KI app (German); Bitkom survey on AI and Behördenschreiben; Stiftung Warentest tests
- "app that explains official letters" (English), which surfaced BriefAI, ExplainThis AI, Explicame, xPlainly, DocCheck, Mailrecap, Totoy, Myndio, Bureaucracy Buddy, EinfachLesen, Denkzettel, zetteln
- Be My Eyes and Be My AI; Microsoft Seeing AI
- Jugalbandi, Bhashini; Haqdarshak, Common Service Centres
- Integreat, Ankommen, Bureaucrazy (migrant apps)
- DoNotPay; Remedy, Goodbill, Better, CoPatient (bill dispute)
- ChatGPT, Gemini, Meta AI user numbers; OpenAI "How people use ChatGPT"
- Pew and Eurostat figures on who uses generative AI, by age and schooling
- Apple Intelligence (iOS 26 and 27); Google Lens, Translate, Gemini Live; Gmail AI Inbox; Meta AI in WhatsApp India; Android scam detection; Ask Silver, Scamio
- CNNIC figures for China (Doubao, Yuanbao, WeChat)
- France Services; Citizens Advice; Informatiepunt Digitale Overheid

**Places.** Google Play (listings opened), Apple App Store (listings opened), GitHub (API), arXiv, Eurostat database, Pew, KFF, national audit and government sites. Reddit, Hacker News and Product Hunt were reached only through web search and gave no thread worth opening.

## What exists

### 1. General AI assistants with photo upload and voice (ChatGPT, Gemini, Claude, Copilot, Meta AI)
- **What it does for this need.** Take a photo of the letter, ask in your own words or by voice, get a plain explanation in your own language, including what to do and by when. This is the same thing the dedicated apps do: Lees Simpel is built on OpenAI's model [verified, Binnenlands Bestuur]. People already use them for exactly this: German survey respondents have "letters from authorities explained" by AI [verified, Bitkom]; UK users ask "Can you explain this in normal person language" about legal letters [verified, JUSTICE]; US patients upload billing records to Claude and ChatGPT to dispute bills, enough that the American Hospital Association alerted its members [verified, NYT via The Star].
- **Adoption, general.** ChatGPT was on the verge of 1 billion weekly users in July 2026, up from 900 million in February 2026 [reported, The Next Web citing The Information]. Gemini passed 1 billion monthly users in August 2026; 63% of its users talk to it by voice [verified, Google blog]. China had more than 700 million generative AI users in mid-2026, over half the population [reported, ECNS citing CNNIC]. In the EU, 47.9% of people aged 16 to 74 used a generative AI tool in the last three months in 2026, up from 32.7% in 2025 [verified, Eurostat isoc_ai_iaiu, updated 17 Dec 2026]. In the US, 49% of adults ever use AI chatbots and 24% use them daily (February 2026, n=5,119) [verified, Pew]. In the Netherlands, 65% of adults use generative AI [verified, University of Twente, Feb 2026].
- **Adoption for this job.** Germany: 11% of adults have used AI in dealings with authorities; of those users, 25% had letters explained, 9% used translation, 6% got help with forms; 27% more can imagine it; 58% have not and cannot imagine it (telephone survey, n=1,004, weeks 33 to 37 of 2026; the user subgroup is only 109 people) [verified, Bitkom, sponsored]. That puts "had an official letter explained by AI" at roughly 3% of German adults [inference from those two figures]. UK: 16% of people with a legal problem in the last two years used an AI chatbot for it (233 of 1,428) [verified, JUSTICE, Sept 2026]. US: 13% of all adults have uploaded personal medical information into an AI tool [verified, KFF, Feb to Mar 2026].
- **Where it falls short, part A: the people with the sharpest need use it least.** EU 2026, used generative AI in the last three months [all verified, Eurostat]:
  - high formal education 66.4%, medium 41.8%, low 32.0%
  - aged 25 to 64 with low education: 24.4% (13.3% in 2025)
  - aged 55 to 74: 23.5%; aged 55 to 74 with low education: 10.1% (4.5% in 2025)
  - aged 65 to 74: 14.9%; aged 75 to 89: 5.8%; aged 75 to 89 with low education: 2.0%
  - severely limited by disability: 28.2%; retired or outside the labour force: 20.7%
  - foreign-born 46.9%, native-born 48.0% (no migrant gap)

  US: 77% of adults 65 and over never use chatbots; among non-users, 83% say they are not interested, 79% cite privacy, 76% do not trust the accuracy, 55% do not know how; 67% say they are unlikely to start in the next 12 months [verified, Pew]. UK: chatbot users with legal problems were "more likely to be younger, male and employed", and the authors conclude AI is "not helping the most excluded or marginalised" [verified, JUSTICE]. Netherlands: older and lower-educated people use generative AI less and benefit less when they do [verified, Twente]. Schooling is my stand-in for literacy; I found no usage figure split by measured literacy [inference].
- **Where it falls short, part B: "is it right?" is unreliable.** The Open Data Institute ran more than 22,000 prompts about UK public services (health, tax, benefits): many correct answers, but wide variation, wrong answers on specialised questions, and models that "rarely admitted when they didn't know" [reported, Computer Weekly, Feb 2026]. Which? scored six assistants 55% to 71% on 40 consumer questions [verified, Which?, Nov 2025]. In the NYT case the hospital waived a $22,604 bill, yet a legal aid lawyer found Claude had misread the laws it cited [verified]. Explaining what a letter says leans on the text in front of the model; judging whether the letter is correct needs rules and account records the model does not have [inference].
- **Status.** Active, free tiers, growing fast. https://chatgpt.com , https://gemini.google.com

### 2. Camera, inbox and scam features inside large products
- **Google.** Lens passed 50 billion queries a month in 2026 and one in five Google queries worldwide were voice, image or document searches [verified, Google blog, Dec 2026]. One in five Gemini Live sessions use the live camera or screen sharing [verified]. Gmail's AI Inbox pulls suggested to-dos from email; the October 2026 rollout note says it is "currently only available to users in the US with EN-US as their language" [verified, Workspace Updates]. Android's scam defences act on more than 10 billion suspected malicious calls and messages a month [verified, Google blog, Feb 2026]; these cover calls and texts, not paper letters or email attachments [inference].
- **Apple.** Apple Intelligence in iOS 27 runs only on iPhone 15 Pro, iPhone 16 or later, in 16 languages, and the newest features are not available in China [verified, Apple Newsroom, Sept 2026]. The closest feature in that release is Accessibility Reader, which "now works on more complex source material and can provide on-demand summaries and translation" [verified]. The release names nothing for letters, bills or scam notices [verified for that page only], and I found no usage figures.
- **Meta.** WhatsApp has more than 500 million users in India; Meta launched its Muse agent there in December 2026, on iOS only at first [verified, TechCrunch]. I could not find usage data for Meta AI on document photos.
- **Falls short.** These are capabilities, not a service for this need. Nothing in them is aimed at a person who cannot read the letter, and none checks whether a letter is correct. Status: active.

### 3. Lees Simpel (Netherlands)
- **What it does.** Photograph a letter, get a short summary in simple Dutch: who it is from, what matters, what to do. Free, no account, run by a non-profit foundation, built on OpenAI; born at an Amsterdam hackathon in February 2023, public launch July 2023 [verified, Binnenlands Bestuur; MAX Vandaag; Odido].
- **Adoption.** Google Play: 100K+ downloads, 4.4 stars from 152 reviews, updated 23 April 2026 [verified]. App Store (NL): 4.6 from 35 ratings [verified]. The Netherlands has about 2.5 million low-literate adults [reported, Odido and SIDN fonds pages]. So downloads equal a few percent of the target group at most, and not all downloaders are in it [inference].
- **Falls short.** Summaries can leave out something important, as its backers say themselves [verified, Odido]. It does not judge whether the letter is right or real. A user had to ask for upload of digital letters [verified, Play review, Sept 2024]; the foundation got a 2024 grant to handle digital mail [verified, SIDN fonds].
- **Status.** Active. https://leessimpel.nl

### 4. zetteln (Germany)
- **What it does.** Explains official post in 23 languages and lets people ask an adviser for help; sold to municipalities and advice organisations, described as "a shared tool, not a replacement for counselling" [verified, zetteln presentation 2026].
- **Adoption.** Six pilots with social advice services since mid-2026; from December 2026 free for residents of shared accommodation ("GUs") in Berlin-Neukölln and in the social advice offices of Hamburg-Wandsbek [verified]. No user numbers given.
- **Falls short.** Pilot scale. Status: active, early. https://www.zetteln.app

### 5. The long tail of "explain my letter" apps
- **Adoption.** xPlainly (German letters in your language): 50+ downloads. DocCheck: 5+. Mailrecap: 10+. All three updated in 2026 [verified, Google Play]. BriefAI: 1 rating on the US App Store [verified]. Totoy (Vienna) raised 500,000 euros in October 2024 and by then was pitching its document AI to authorities and companies [verified, Trending Topics]; its App Store listing returned 404 today and it did not appear in a Play search [verified that the pages failed; that the consumer app was withdrawn is inference]. Explicame's App Store listing also returned 404.
- **Falls short.** Almost no one uses them. They are thin layers over the same models as the free assistants, and the people who most need them do not search app stores [inference].
- **Status.** Many launched in 2025 and 2026; adoption near zero.

### 6. Be My Eyes and Be My AI
- **What it does.** Blind and low-vision people get a description of what the camera sees, from a volunteer or from AI, including reading post [inference for post; the service itself verified].
- **Adoption.** More than 1 million blind or low-vision users and 10 million volunteers, March 2026 [verified, Be My Eyes].
- **Falls short.** Serves sight loss, not reading level or language. Microsoft Seeing AI: not checked. Status: active. https://www.bemyeyes.com

### 7. India: Jugalbandi, Haqdarshak
- **Jugalbandi** answers spoken or typed questions about government schemes in local languages on WhatsApp [verified, Microsoft, May 2023]. It informs about schemes; it does not explain a person's own letter. The original repository is now named "schemes_chatbot_deprecated" (44 stars, last push June 2023); Jugalbandi-Manager has 42 stars and its last push was April 2025 [verified, GitHub API]. No user numbers found.
- **Haqdarshak** is mostly people: 36,000 women agents who help families find and apply for schemes, 7.6 million families reached, with an AI layer on top [reported, NITI Frontier Tech Hub; self-submitted and not endorsed by NITI].
- **Falls short.** Different job (finding and applying for benefits). Status: Haqdarshak active; Jugalbandi low activity.

### 8. Integreat (Germany, migrants)
- Multilingual local information in more than 140 cities and districts, over 5 million page views a year [verified, Integreat]. General guidance only; it does not read a person's letter. Status: active. https://integreat-app.de

### 9. Human advice services
- **Citizens Advice (England and Wales).** 2.4 million people helped one to one in 2025-26, 20 million website visits, people arriving with an average of 6 linked problems, 88% would recommend [verified].
- **France Services.** More than 2,840 walk-in points, nearly all within 30 minutes of users; satisfaction above 90%; 82% of requests settled on the spot; about 350 million euros a year; only 6% of users are under 26 [verified, Cour des comptes summary, Sept 2024].
- **Netherlands.** 861 Informatiepunten Digitale Overheid, mostly in libraries (Q2 2026) [verified, VNG].
- **Falls short.** Capacity, travel and opening hours. UK advisers report being handed growing piles of AI-written documents [reported, JUSTICE]. Status: active, publicly funded.

### 10. Bill and dispute services
- **DoNotPay.** The FTC's final order of 11 February 2025 made it stop claiming to be a "robot lawyer" and pay $193,000; it had never tested its output against human lawyers [reported, Slashdot summary of the FTC order]. Current status not checked.
- **Remedy** (see abandoned attempts).

## What people do without software

- **Ask someone.** In a German survey of over 2,000 people, 47% said they always need another person's help with official letters, only one in five understand a letter at first reading, and 25% had already lost money because of official language [verified, Taxfix with Qualtrics and Wortliga, 2024, sponsored]. The German LEO 2018 study counts 6.2 million adults with low literacy (12.1% of German-speaking adults aged 18 to 64) [verified] and refers to tasks being delegated to more literate people, "particularly within family relationships" [verified only as a fragment of the passage]. Children of immigrants have long translated for their parents [verified, NBC News, 2024].
- **Go to an advice desk.** See entry 9. Quality is high where it exists.
- **Leave it.** "Some do not even open the envelope" [reported, Odido blog].
- **How good is the workaround?** Good when a capable, trusted helper is at hand; it costs privacy and independence, and it fails people who hide the difficulty or have no one. Harm is still measurable: in Nebraska's 2026 Medicaid work-rule rollout, 92% of people who lost cover lost it over procedure or paperwork, not because they failed the rule [verified, KFF Health News, Nov 2026].

## Abandoned attempts and why they died

- **Remedy** (US, argued medical bills for people). Raised nearly $2 million, closed in August 2017 after about two years. The founder wrote that "obstacles in the healthcare system ... prevented us from building a viable business" and that providers do not respect people's right to their own information [reported, ClearHealthCosts quoting the founder's post; the post itself was blocked].
- **Totoy consumer app** (Austria). Moved toward selling to authorities and companies after its 2024 funding; store listing now missing [verified for the funding and pitch; the withdrawal is inference].
- **Jugalbandi schemes chatbot** (India). Repository renamed "deprecated", no commits since June 2023 [verified]. Reason not stated.
- **Bureaucrazy** (Germany, 2016, built by Syrian refugees). Wide press in 2016; I found no trace of a launch or later activity [inference from absence].
- **DoNotPay's legal claims.** Curbed by the regulator for promising accuracy it had not tested [reported].
- **Pattern** [inference]. Free general assistants do the same explaining; the need is occasional, so nobody keeps the app; the people with the sharpest need do not find or pay for apps; anything beyond explaining (disputing, checking) needs records or liability that a small company cannot get. The two efforts with any traction, Lees Simpel and zetteln, are distributed and paid for by institutions.

## Signs of demand

- Only 4% of Germans find official language understandable; 75% feel overwhelmed by it [verified, Taxfix, sponsored].
- 11% of German adults already use AI in dealings with authorities and 27% more can imagine it [verified, Bitkom, sponsored].
- One in six UK people with a legal problem turned to a chatbot; only 6% relied on it alone [verified, JUSTICE].
- Patients use chatbots against medical bills often enough for the hospital association to warn its members [verified, NYT].
- 13% of US adults have uploaded personal medical information to an AI tool despite 77% being worried about privacy [verified, KFF].
- Lees Simpel, a non-profit app in one small country, reached 100K+ Android downloads [verified].
- Municipalities are paying for zetteln from December 2026 [verified].
- Citizens Advice still sees 2.4 million people a year in person or by phone [verified].
- Americans reported losing $3.5 billion to imposter scams in 2025, over 1 million reports, government imposters up 40% [reported, Bitdefender citing FTC data].
- More than a dozen letter-explainer apps turned up in a single app-store search, most of them new in 2025 or 2026 [search results; five listings opened]: makers believe in the demand even though users have not come.

## The strongest case that the need is already met

A free assistant on almost any smartphone now reads a photographed letter and explains it aloud in the user's language, with the deadline and the next step. About a billion people use ChatGPT every week and another billion use Gemini every month. Half of EU residents and half of US adults use these tools, and use rose 15 points in the EU in one year. Foreign-born residents use them as much as natives, so the language barrier, the largest single cause of the need among migrants, is largely handled. Use among low-educated adults aged 25 to 64 nearly doubled in a year (13.3% to 24.4%). 63% of Gemini users now talk to it, which removes typing and much of the reading. The dedicated apps have failed precisely because the general tools already do the job. Where someone cannot use the tool, a relative now can, in seconds. On this view the rest is a matter of time.

## The strongest case that it is not

The need is defined as sharpest for people with low literacy, and they are the ones not using the tools: 10% of low-educated Europeans aged 55 to 74, 2% of those aged 75 to 89, 23% of Americans over 65. Two thirds of US non-users say they will not start, mostly from lack of interest and distrust. Even among everyone, only about 3% of German adults have had an official letter explained by AI. Researchers who looked at real users found the tools reach the young, male and employed and "not the most excluded". Two of the four parts of the need are weak: "is it right?" fails in independent tests, with confident wrong answers on benefits and tax, and "is it real?" has protection for calls and texts but nothing I could find for a paper letter or a PDF. The harm has not gone away: 92% of Nebraska's 2026 Medicaid losses were paperwork. Human advice desks are still heavily used: 2.4 million people a year at Citizens Advice alone.

## Verdict

**Partly met by widely used tools.**

- Parts 1 and 2 (what it says, what to do and by when) are met for people who already use an AI assistant. That is about half of adults in rich countries and rising fast, and it includes migrants.
- They are not met for the group the need is defined around. Among older and low-educated adults, 76% to 98% did not use any generative AI tool in the last three months, and most non-users say they do not intend to.
- Parts 3 and 4 (is it right, is it real) are not reliably met for anyone.
- Dedicated products exist and have little adoption; the best one reached 100K+ downloads against 2.5 million low-literate adults.

**What a new attempt would have to do differently.** Reach people who will never open a chatbot, through a channel or a person they already trust (a phone call, WhatsApp voice, an advice desk, or the sender's own letter), and check the letter against the sender's real rules and records, including whether it is genuine, instead of rephrasing it. Another photo-to-summary app would repeat the long tail above.

## What I could not check

- WebFetch was unavailable (shared budget exhausted); all pages were read through curl, so pages that need JavaScript came back thin. The Eurostat news page and leessimpel.nl gave no body text.
- Blocked: info.gouv.fr (403), medium.com (403, the Remedy founder's post), axios.com (403, OpenAI's figures on health-insurance questions), ftc.gov press pages (404 on this route; FTC figures are therefore "reported").
- App Store listings for Totoy and Explicame returned 404; I cannot tell removal from a regional restriction.
- Stiftung Warentest's July 2026 test of chatbots as scam detectors is behind a paywall; I read only the teaser.
- No usage data split by measured literacy; schooling and age are stand-ins.
- No independent test of how accurately assistants explain real official letters. ODI and Which? tested question answering, which is the harder "is it right?" part.
- Pew's breakdown by schooling was not on the pages I opened.
- Not checked: Microsoft Seeing AI and Copilot Vision, Samsung, Google Translate numbers, in-app assistants in WeChat and Alipay, Bhashini, the Ankommen app, GOV.UK's assistant, US helpers (211, VITA, navigators, hospital financial counsellors), public letter writers, countries in Africa and Latin America.
- Reddit, Hacker News and Product Hunt threads were not opened; search gave nothing usable.
- France Services' yearly number of requests; current status of DoNotPay; what became of Bureaucrazy.
- Seen only as search-result headlines and not used as evidence: Uswitch "five million Brits harmed by wrong AI advice" (Aug 2026), Berlin's AI software for simpler official language (2026), Pew on chatbots for health (Aug 2026).
- Plain-language programmes on the sender's side (US Plain Writing Act, Dutch Direct Duidelijk, German Leichte Sprache) were not researched. The only evidence here is indirect: the 2024 Taxfix figures suggest official letters remain hard to read.

**Process notes.**
- Nothing in this report comes from the project memory; memory only confirmed the reading-log rule.
- The session scratchpad is shared between agents: my first helper script in `scripts/` there was overwritten by another agent mid-run, so I moved to a private subfolder. Other agents may hit the same collision.

## Sources

Opened and read on 2026-12-25 (53):

1. Pew, Americans and AI 2026: https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026/
2. Pew, appendix tables: https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-appendix-detailed-chart-and-tables/
3. Pew, Why don't people use chatbots?: https://www.pewresearch.org/internet/2026/06/17/why-dont-people-use-chatbots/
4. Pew, How opinions and use of AI differ by age: https://www.pewresearch.org/internet/2026/06/17/how-opinions-and-use-of-ai-differ-by-age/
5. Eurostat dataset isoc_ai_iaiu (updated 17 Dec 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/isoc_ai_iaiu?format=JSON&lang=EN&geo=EU27_2020
6. arXiv 2610.36181, education gap in generative AI use: https://arxiv.org/abs/2610.36181
7. Bitkom, KI-Hilfe bei Amtsdeutsch und Behördenschreiben (4 Nov 2026): https://www.bitkom.org/Presse/Presseinformation/KI-Hilfe-Amtsdeutsch-und-Behoerdenschreiben
8. JUSTICE, One in six people with a legal problem turning to AI (1 Sep 2026): https://justice.org.uk/news/one-in-six-people-with-a-legal-problem-turning-to-ai-for-advice---new-research
9. KFF, Use of AI for health information and advice (2026): https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/
10. NYT via The Star, Patients are using chatbots to fight medical bills (9 Apr 2026): https://www.thestar.com.my/tech/tech-news/2026/04/09/patients-are-using-chatbots-to-fight-medical-bills-with-mixed-results
11. University of Twente, Generatieve AI raakt ingeburgerd (5 Feb 2026): https://www.utwente.nl/over-ons/nieuws-events-ceremonies/nieuws/2026/2/788384/generatieve-ai-raakt-ingeburgerd-maar-vergroot-risico-op-digitale-ongelijkheid
12. Computer Weekly on the Open Data Institute study (12 Feb 2026): https://www.computerweekly.com/news/366638829/Large-language-models-provide-unreliable-answers-about-public-services-Open-Data-Institute-finds
13. Which?, AI tools giving risky consumer advice (18 Nov 2025): https://www.which.co.uk/policy-and-insight/article/chatgpt-and-gemini-among-ai-tools-giving-risky-consumer-advice-which-finds-aBnBP0l2CE0T
14. The Next Web, ChatGPT 1 billion weekly users (29 Jul 2026): https://thenextweb.com/news/chatgpt-1-billion-weekly-active-users-openai-target
15. OpenAI, How people are using ChatGPT (Sept 2025): https://openai.com/index/how-people-are-using-chatgpt/
16. Google, Gemini app hits 1 billion monthly users (11 Aug 2026): https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/
17. Google, How search habits changed in 2026 (9 Dec 2026): https://blog.google/products-and-platforms/products/search/how-people-searched-in-new-ways-in-2026/
18. Google Workspace Updates, Gmail AI Inbox (15 Oct 2026): https://workspaceupdates.googleblog.com/2026/10/gmails-ai-inbox-is-rolling-out-to-paid-Workspace-users.html
19. Google, Android scam protection (25 Feb 2026): https://blog.google/security/staying-one-step-ahead-strengthening-androids-lead-in-scam-protection/
20. Apple Newsroom, next generation of Apple Intelligence (Sept 2026): https://www.apple.com/ie/newsroom/2026/09/next-generation-of-apple-intelligence-available-today/
21. TechCrunch, Meta brings Muse to India (15 Dec 2026): https://techcrunch.com/2026/12/15/meta-brings-muse-to-india-after-forcing-instinct-off-whatsapp/
22. ECNS, China's generative AI users surpass 700 million (29 Sep 2026): https://www.ecns.cn/cns-wire/2026-09-29/detail-ihfkteqw7936690.shtml
23. Binnenlands Bestuur, App vat moeilijke brieven samen (12 Jul 2023): https://www.binnenlandsbestuur.nl/digitaal/lees-simpel-app-beschikbaar-voor-alle-smartphonegebruikers
24. MAX Vandaag on Lees Simpel (17 Jul 2023): https://www.maxvandaag.nl/?p=135101
25. Odido blog on Lees Simpel (10 Jun 2024): https://www.odido.nl/business-blog/technologie/lees-simpel-app
26. SIDN fonds, Lees Simpel project: https://www.sidnfonds.nl/project-lees-simpel-app-english
27. Lees Simpel on Google Play: https://play.google.com/store/apps/details?id=nl.leessimpel.app&hl=en&gl=NL
28. Lees Simpel on the App Store (NL): https://apps.apple.com/nl/app/leessimpel/id6447079305
29. xPlainly on Google Play: https://play.google.com/store/apps/details?id=app.xplainly&hl=en&gl=US
30. DocCheck on Google Play: https://play.google.com/store/apps/details?id=com.app.doccheck&hl=en&gl=US
31. Mailrecap on Google Play: https://play.google.com/store/apps/details?id=com.mailrecap&hl=en&gl=US
32. BriefAI on the App Store: https://apps.apple.com/us/app/-/id6757674090
33. zetteln presentation 2026 (Bertelsmann Stiftung forum): https://www.bertelsmann-stiftung.de/fileadmin/files/Projekte/Zusammen_in_Vielfalt/Online_Forum_Teilhabe_Arbeit/Praesentation_zetteln_2026.pdf
34. Trending Topics, Totoy raises 500,000 euros (2 Oct 2024): https://www.trendingtopics.eu/totoy-wiener-startup-holt-sich-500-000-euro-fuer-dokumenten-ki
35. Taxfix, Behördensprache study (2024): https://taxfix.de/pm-behoerdensprache/
36. LEO 2018, Living with Low Literacy: https://leo.blogs.uni-hamburg.de/wp-content/uploads/2019/07/LEO_2018_Living_with_Low_Literacy.pdf
37. NBC News, ChatGPT and immigrant kids translating (24 Aug 2024): https://www.nbcnews.com/news/amp/rcna167618
38. Citizens Advice, All our impact 2025-26: https://www.citizensadvice.org.uk/about-us/information/all-our-impact
39. Cour des comptes, France Services summary (Sept 2024): https://www.ccomptes.fr/sites/default/files/2024-08/20240904-synthese-Programme-France-Services.pdf
40. VNG, Informatiepunten Digitale Overheid: https://vng.nl/projecten/informatiepunten-digitale-overheid-idos
41. Be My Eyes, 1 million users (12 Mar 2026): https://www.bemyeyes.com/news/be-my-eyes-reaches-1-million-blind-and-low-vision-users-and-10-million-volunteers/
42. Integreat, impact: https://integreat-app.de/en/impact/
43. Microsoft, Jugalbandi feature (23 May 2023): https://news.microsoft.com/source/asia/features/with-help-from-next-generation-ai-indian-villagers-gain-easier-access-to-government-services/
44. IRCAI radar, Jugalbandi Manager: https://radar.ircai.org/en/tools/jugalbandi-manager/
45. GitHub search, jugalbandi repositories: https://api.github.com/search/repositories?q=jugalbandi&sort=stars&per_page=3
46. NITI Frontier Tech Hub, Haqdarshak (updated 24 Mar 2026): https://frontiertech.niti.gov.in/story/a-revolution-for-indias-welfare-how-ai-is-helping-families-access-public-schemes/
47. KFF Health News, paperwork and Medicaid in Nebraska (Nov 2026): https://kffhealthnews.org/health-care-costs/medicaid-work-requirements-new-rules-coverage-dropped-nebraska-rollout/
48. Bitdefender on FTC imposter scam data (17 Jun 2026): https://www.bitdefender.com/en-us/blog/hotforsecurity/americans-lost-3-5-billion-imposter-scams-ftc
49. ClearHealthCosts, Remedy folds (8 Aug 2017): https://clearhealthcosts.com/blog/2017/08/remedy-argued-peoples-bills-folds/
50. Slashdot summary of the FTC order on DoNotPay (11 Feb 2025): https://tech.slashdot.org/story/25/02/11/1932223/
51. Stiftung Warentest, chatbots and phishing (9 Jul 2026, teaser only): https://www.test.de/Kuenstliche-Intelligenz-Koennen-Chatbots-Phishing-und-Fake-Shops-erkennen-6320830-0/
52. arXiv 2603.11303, voice chatbot for older adults: https://arxiv.org/abs/2603.11303
53. arXiv 2603.25800, HeyFriend Helper (read, not relevant to this need): https://arxiv.org/abs/2603.25800
