export const meta = {
  name: 'round2-deepen-a',
  description: 'Round two: deep searches on five candidates, and four inventors looking for things never done',
  phases: [
    { title: 'Deep search', detail: 'one searcher per candidate: does it exist, who tried, what is the evidence', model: 'opus' },
    { title: 'Invent', detail: 'four lenses that look for things nobody has built', model: 'opus' },
  ],
}

const COMMON = `
You are one of several researchers working for Claude on a research project in the git repository at /home/user/wheee. Today is 25 December 2026. Your training is older than that, and much has shipped since, so check anything that could have changed.

WHAT THE PROJECT IS AFTER
The person who commissioned the work wants ten candidate software products: five that have NEVER BEEN DONE (a hard search finds no product, past or present, that does it) and five that were TRIED BUT FAILED (people built it, it died or almost nobody uses it, the need is real, and something is different now). The bar: useful to the vast majority of people, fully valuable to one person alone, exciting, and not another to-do list, planner, tracker or reminder app.

READ FIRST, IN THIS ORDER
1. round-two/00-brief.md (the brief, word for word).
2. The section "What I take from this for the method" near the end of 08-review-response_00.md (five lessons from a failed first round).
3. round-two/01-plan.md.
4. round-two/research/long-list-titles.md (every need found so far, N001 to N201, by title). Full entries: 02-human-research.md from the heading "Long list of candidate needs" (N001 to N122) and round-two/02-long-list_round-two.md (N123 to N201). The notes of the nine research strands are in round-two/research/*.md. Read the parts that bear on your task, not everything.

RULES
- Do NOT open build-requirements.md. Do not edit tools/progress.py. Do not commit or push. Do not use any memory tool.
- You know nothing about the person who commissioned this and must not try to find out. Choose from the research only.
- Log every source you actually open and read (not search-result pages) from the repository root with: python3 tools/readlog.py "Title of the source" "https://address"
- Mark every statement in your notes as verified (you opened the source and saw it), reported (someone else says so and you did not see the original) or inference (your own reasoning). Never present inference as a finding.
- Lesson 1 matters most: when a claim rests on a study, open the study itself and read it in full. Write down the sample, and whether it measured what people DID (an outcome or behaviour) or what they said, predicted or noticed. If you could not read it in full, say so.
- Lesson 4: "it exists, with little use after years" is a sign of weak demand unless you can show otherwise. A related finding from this round: wherever a product died because content was dear to make by hand, five to twenty tiny language-model apps now do the same thing with zero ratings. Look for that pattern and report it.
- Search in several languages (for example Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Hindi, Russian), not only English. Asia often has the closest product.
- Look for: live products (app stores, browser extension stores, Product Hunt), dead products, patents (Google Patents), research prototypes (Google Scholar, arXiv, ACM), open source (GitHub), features inside large products (Apple, Google, Meta, Microsoft, Amazon, Samsung, Xiaomi, Huawei, ByteDance, Tencent, Alibaba, Baidu, Naver, Kakao, LINE), and apps released since July 2026.
- A rough measure of use: Apple's public lookup gives rating counts, for example curl -sL "https://itunes.apple.com/search?term=WORDS&entity=software&country=us&limit=10" (try other country codes such as gb, de, jp, kr, in, br). Browser stores show user counts on the listing page.
- Practical: WebSearch works. WebFetch has a shared hourly allowance, so prefer curl -sL with python3 (bs4 is installed) for pages and pdftotext for PDFs. Reddit, Product Hunt and the GitHub API often refuse; say so and move on. Open-access copies of papers: PubMed tools (find them with ToolSearch "PubMed"), arXiv, https://api.openalex.org/works/doi:THE_DOI (lists open copies). Never send personal details to any outside service.
- Write plain English in short sentences. No hype. Say what you could not find or open.
`

const DEEP = [
  {
    key: 'coach-that-speaks-first',
    name: 'The coach that speaks first',
    hypothesis: 'never done',
    what: 'You prop your phone where its camera can see your hands and tell it what you are making or fixing (a recipe, a manual, a how-to video). It follows along at your pace, answers when asked, and above all speaks up by itself the moment you are about to go wrong, before the thing is baked, glued or closed up.',
    known: 'Needs N124, N149, N150, N157 (and N082, N072 from round one). Notes: round-two/research/newly-possible.md (NP-2 and the table in Part 1), body-senses-making.md, hand-work.md. Already found: COACH (Toronto, 2008, handwashing for people with dementia); Vid2Coach (UT Austin, 2025, 8 blind participants); SousChef Live (a hackathon entry, March 2026); Gemini Live camera sharing (free since May 2025, answers only when asked); Gemini 4 Live "proactive video" (developer preview, 2 December 2026; Aira testing it); Meta Live AI on glasses (failed public demo, September 2025); Robam cooking glasses (China, 2026); iFixit FixBot (December 2025); small cooking apps (SaySo, StepChef, YellChef, CookFlow).',
    special: `
- The core question: has anyone, anywhere, shipped an assistant that watches a person's hands on an ordinary phone and SPEAKS FIRST when a step goes wrong? Check apps built on the Gemini 4 Live proactive preview since 2 December 2026; OpenAI, Apple, Meta, Amazon, Samsung, Xiaomi, ByteDance (Doubao), Alibaba (Quark), Baidu, Tencent, Rokid; recipe and kitchen companies (Thermomix, Samsung Food, Bosch, Miele, Robam, Fotile, Midea, Tovala, SideChef, Kitchen Stories, Cookpad, Kurashiru, DELISH KITCHEN, Xiachufang); repair and assembly (iFixit, BILT, IKEA); and the dead ones (June Oven, Hestan Cue, Drop, Pantelligent, SmartyPans, Innit, Cooksy and similar).
- Industry already checks steps by camera (for example PTC Vuforia Step Check, Retrocausal, Drishti, Invisible AI, LightGuide, Microsoft Dynamics 365 Guides). Say what exists there, and why it has not reached ordinary people.
- Research: find and read the closest prototypes and benchmarks (for example PrISM-Observer and the other PrISM papers from Carnegie Mellon, WTaG "Watch, Talk and Guide", HoloAssist, CaptainCook4D, Assembly101, VideoLLM-online, ProAssist, proactive streaming video models). What error rates and delays do they report? How often does the model interrupt wrongly or miss the mistake?
- Evidence that the remedy works: does being told at the moment of the error improve the RESULT, not only how people feel? Read in full the COACH efficacy study (Mihailidis and others, 2008), PrISM-Observer, Vid2Coach, and the strongest evidence from neighbouring fields (real-time feedback devices for chest compressions, inhaler technique, medication dosing). Note what was measured.
- Evidence of the need: how often do people fail when following a how-to (cooking, repairs, assembly, giving medicine, care tasks)? Read the sources behind "84.4% of parents made a dosing error" and "31% use an inhaler correctly", and find better ones for cooking, home repair and assembly. The Pew 2018 figure (87% of YouTube users) is about importance, not failure.
- Can it be built now as software? Which services accept live video and let the model decide when to speak (terms, price per minute, delay, limits of the Gemini 4 Live preview and any rival)? Could a web page do it? What about heat, battery and the propped-up phone? What happens with false alarms?`,
  },
  {
    key: 'eyes-before-the-button',
    name: 'A second pair of eyes before the button',
    hypothesis: 'never done (the half about tricks may be tried but failed)',
    what: 'A helper that lives in the browser, and where possible on the phone. At the moment you are about to press pay, book, send, sign up or submit, it checks what is about to happen against what you meant, and tells you in one line what is odd: the wrong date, a fee that appeared at the last step, a box ticked for you, a trial that renews at full price, the wrong recipient.',
    known: 'Needs N127, N199, N196 and round one N023. Notes: round-two/research/newly-possible.md (NP-5), graveyard.md (P3P, Terms of Service; Didn\'t Read, the AI readers of terms), stopped-noticing.md. Already found: Tessian (companies only); Don\'t Send; Gemini "Proactive Assistance" (seen in app code, April 2026); Gmail Mail Goggles (2008), undo send and the forgotten-attachment prompt; ToneCheck; UK banks\' Confirmation of Payee; Honey and Capital One Shopping (coupons at checkout); AgreeGuard, TermAlert, Terms Ninja, Fine Print; research on detecting dark patterns (Mathur 2019, UIGuard, AidUI, Dark Pita, the German Dapde project); India\'s government apps (Jagriti, Jago Grahak Jago); and that from 10 December 2026 Chrome can apply a saved instruction by itself when relevant.',
    special: `
- Answer two questions separately. (a) Catching the person's own slips (wrong date, amount, recipient, quantity, address, missing attachment) on any site. (b) Pointing out or defusing manipulative design in ordinary shops and sign-up pages (boxes ticked for you, fees added at the last step, fake countdowns and "only 2 left", shaming buttons, hidden renewal, hidden cancel). For each: does a product exist, who tried, when, how much use, what happened?
- Where to look: Chrome Web Store, Firefox and Edge add-ons (with user counts); galleries of Chrome saved instructions or "skills"; AI browsers (ChatGPT Atlas, Perplexity Comet, Dia, Opera Neon, Brave Leo, Edge Copilot Mode, Gemini in Chrome): does any check a purchase or booking WITHOUT being asked? Phone systems (iOS 27, Android 17, HarmonyOS, HyperOS, One UI). Payment apps and banks (Alipay, WeChat Pay, PayPay, UPI apps, PIX, M-Pesa, PayPal, Revolut; "verification of payee" in the EU). Messengers ("wrong chat" guards in KakaoTalk, LINE, WeChat, WhatsApp) and mail (Outlook, Gmail). Security suites (Norton Genie, Bitdefender Scamio, McAfee, Guardio): they cover scams, but do any cover honest shops' tricks or the person's own slips? Consumer bodies (Which?, UFC-Que Choisir, vzbv, Consumer Reports, Mozilla). Search in Japanese, Korean, Chinese, German and French for dark-pattern detectors and pre-ticked-box warnings.
- Evidence of the need: how often do slips and tricks cost people money? Find the best sources (EU Commission 2022 behavioural study; US FTC 2022 report and the 2024 international sweep; OECD 2022; UK CMA; Citizens Advice on subscription traps; payment regulators on misdirected payments; anything on wrong-date bookings and order mistakes). Company polls are weak; say which is which.
- Lesson 1 applied: read in full the experiments that measured behaviour (Luguri and Strahilevitz 2021; Mathur and others 2019; Blake and others 2021 on drip pricing), and above all every study that tested a COUNTERMEASURE (for example Schaefer and others, CHI 2024, "Fighting Malicious Designs"; Lu and others 2024 on Dark Pita; Bongard-Blanchy and others 2021). Did the countermeasure change what people did, or only what they noticed? Also read what is known about people ignoring warnings (browser security warnings research) and about helpers that interrupt (the Clippy problem).
- Can it be built now? What can an extension read on a checkout page (payment frames, bank confirmation pages)? State of in-browser models in December 2026 (Chrome built-in models, WebGPU). What can run on a phone (Safari extensions on iOS; Android accessibility rules in Google Play policy)? What stays out of reach (purchases inside apps)?
- If the whole thing exists, name the narrowest version that does not.`,
  },
  {
    key: 'night-route',
    name: 'The way home a careful local would choose',
    hypothesis: 'tried but failed',
    what: 'A walking route chosen for after dark: lit, overlooked, past open shops and other people, in place of the quickest way. Possibly with a voice that stays on the line until you are home.',
    known: 'Needs N193 (round-two/research/graveyard.md, cluster G-1), N133 (stopped-noticing.md), N169, and round one N003. Already found: a Microsoft patent (2012); SketchFactor (2014); a "Lighting" layer in Google Maps test code (2019); WalkSafe+ (687 UK ratings); Safest Way (a University College London team, 2025, about 1,000 users); Walkable (April 2026); bSafe (208 US ratings in fifteen years); Companion (2015 to 2016); Comforto, Safe-Talk, SafelyHome; a 2025 UCL study in which a vision-language model scored 500 street photographs; NightLight (CHI 2025: phone light sensors map street lighting).',
    special: `
- Complete the list of attempts worldwide and in other languages, with dates, use and what happened to each: for example Safetipin (India, since 2013), Seoul's safe-return-home service and app, Tokyo's Digi Police, WayGuard and Heimwegtelefon (Germany), Sitowie, Umay, The Sorority and App-Elles (France), Path Community, Strut Safe, Hollie Guard, Noonlight, Citizen, Apple Check In, Google's safety features, Kitestring, Circle of 6, Happy Maps (Quercia and others, 2014), Walkonomics, Kamino, Likeways, Go Jauntly, shade-routing apps, Citymapper's "main roads" option. Did any map company ship a lit or safer walking option in any country by December 2026?
- Why did they fail or stay small? Find post-mortems and studies. Weak demand (people use the map they have and telephone a friend), poor data, the redlining objection, or no reach? Apply lesson 4 honestly: many of these have existed for years.
- What is truly different now? Which data would a lit-and-overlooked route use, and how good is its coverage outside London: OpenStreetMap "lit" tags, Mapillary's detected street lights and benches, shop opening hours, city open data, the UCL method, NightLight? Check licence terms (street-level imagery from Google may not be mined; Mapillary is open).
- Evidence: surveys of fear measure attitudes. Is there evidence about behaviour (routes people actually take or avoid) and about whether light or busy streets reduce harm? Read in full the New York randomised street-lighting trial (Chalfin and others, 2022) and the best review. Is there any evidence that such an app changes anything?
- The voice on the line: is there evidence either way? Is it already covered by Apple Check In and similar?
- Say plainly whether this is one candidate or two, and which part is stronger.`,
  },
  {
    key: 'honest-mirror',
    name: 'The honest mirror',
    hypothesis: 'tried but failed',
    what: 'After an ordinary day of talking, your phone or watch tells you privately and specifically how you came across: how much of the talking you did, how often you cut in, when your voice turned sharp. Nothing leaves the device and other people\'s words are not kept.',
    known: 'Needs N131, N132 (round-two/research/stopped-noticing.md), N123 (newly-possible.md, NP-1), N152 (body-senses-making.md). Already found: Amazon Halo Tone (2020 to 31 July 2023); Poised; Yoodli; Nirva (raised $33 million, first shipments due end of 2026); Sarahah, tbh, Gas; "I\'m Not Yelling You\'re Yelling" (3 ratings); Apple Watch Series 12 Live Rewind and Siri Recap; Bee, Limitless, Omi, Plaud, Friend; on-device models that take audio (Gemma 4, April 2026).',
    special: `
- Complete the list of things that give a person feedback on their own conversational behaviour, in person or on calls, with dates, use and fate: pendants and pins and their "insight" features, speech coaches (Speeko, Orai, LikeSo, Ummo, Vocal Image), meeting coaches (Poised, Read, the coaches inside Zoom and Teams), call-centre tools (Cogito), research (sociometric badges, Meeting Mediator, Conversation Clock, CoCo, MeetingCoach), and products in Japanese, Korean and Chinese. Which are dead, and why (find post-mortems)?
- The pattern to test: has the "different now" version (on-device, words and turn-taking, not just pitch) already been shipped in 2026 and gone unused?
- Evidence that people want it and change because of it. Read in full: any study of Halo Tone; studies of meeting feedback (for example Samrose and others 2018 and 2021; Kim and others 2008); research on self-knowledge (Vazire 2010; Sun and Vazire 2019); the meta-analysis of feedback (Kluger and DeNisi 1996, in which about a third of feedback made performance worse); and studies of parents shouting. For each, what was measured?
- Law and decency: analysing speech near other people (United States two-party consent states, the EU, Germany, Japan). Does judging only the wearer's own voice on the device avoid the problem? How do Apple and Nirva handle it?
- Can it be built now on a phone or watch people already own? Background microphone limits on iOS and Android, battery, telling the wearer's voice from others.
- Say plainly what would be new compared with Halo Tone and Nirva, if anything.`,
  },
  {
    key: 'money-owed',
    name: 'The money you are owed, claimed for you',
    hypothesis: 'tried but failed',
    what: 'A helper that notices, from the receipts and tickets already in your email, when a company owes you money (a delayed flight or train, a price that dropped, a faulty item, a class settlement, an overcharge) and files the claim for you.',
    known: 'Needs N197 (round-two/research/graveyard.md), N134 and N147 (stopped-noticing.md and lost-time.md), and round one N035 and N025. Already found: Paribus (2014; bought by Capital One in 2016); Earny; ClaimIt (June 2026); Pine AI; DoNotPay (penalised by the US regulator); AirHelp; UK energy auto-switchers; payslip checkers with almost no ratings; a 2019 FTC study said to find about 9% of people claim from class settlements.',
    special: `
- Complete the list worldwide, with dates, use and fate: flight claims (AirHelp, Flightright, ClaimCompass, Skycop), rail (delay repay tools in the UK, Germany, Japan), complaint tools (Resolver in the UK), fee and bill negotiators (Cushion, Harvest, Trim, Billshark, Rocket Money, Service, Pine AI), class settlements (Settlemate and similar), unclaimed property and lost accounts (MissingMoney, Gretel), price-drop refunds (Paribus, Earny, Sift, Slice), and equivalents in Brazil, India, Germany, France, Japan, Korea and China. Note the warning from the UK's payment-protection-insurance claims industry.
- Why exactly did Paribus and Earny stop filing claims? Find evidence, not recollection: card companies dropping price protection, shops ending price adjustments, Google's 2018 to 2019 limits on reading Gmail and the cost of the required security assessment, the hand-built work per shop.
- What is different now, exactly? Agents that fill in forms (are they blocked by terms, captchas or the app makers, as the Doubao shutdown of 14 December 2026 suggests)? What does it cost a small maker to read a person's mail today? Are the rights themselves growing or shrinking (the US rule on automatic airline refunds, EU and UK passenger rights, rail schemes)? If refunds become automatic, the need goes away.
- How much money per person per year is realistically unclaimed, by country? Read in full the best sources (the FTC's 2019 class-action study; rail regulators' figures on who claims; passenger-rights surveys). Company figures are weak; say which is which.
- Lesson 5: the money arrives days later and the helper needs the whole inbox. Is there a same-day, low-trust form of this?
- Has the 2026 wave of calling and form-filling assistants already filled this, with or without users?`,
  },
]

const LENSES = [
  {
    key: 'the-second-person',
    title: 'The second person',
    lens: 'Think of everything a person at your side does for you without being asked: a spouse, a colleague at the next desk, a grandmother, a secretary, a butler, a chaperone, a sports coach, an advocate, a go-between, a scribe, a proofreader, a night watchman, a friend who reads the frightening letter first. People who live or work alone go without. Which of these acts can software now do, on a device people already own, and has nobody done?',
  },
  {
    key: 'why-nobody-would',
    title: 'Why nobody would',
    lens: 'Start from the reasons a useful thing stays unbuilt: it earns no money; it works against the company best placed to build it; it carries liability or embarrassment that a large company avoids; it serves people that markets ignore (the old, people who read with difficulty, people on cheap phones); it needs things from several walled gardens at once; or nobody has framed the need that way. For each reason, look for the needs it has kept unmet, and for the form of help a small independent maker could give.',
  },
  {
    key: 'the-last-six-months',
    title: 'The last six months',
    lens: 'Start from abilities that reached developers or ordinary devices since about June 2026. Part 1 of round-two/research/newly-possible.md has a table; verify and extend it by searching (models on the device that hear and see, assistants that speak first, live video understanding, browser instructions that run by themselves, agents that phone or act on a screen, real-time voice in 70 or more languages, new sensors and system features in iOS 27 and Android 17). For each ability ask: what could an ordinary person now have, on a phone or computer they already own, that no product gives them? The window may be only months before a large company fills it, so say how long you think each window is.',
  },
  {
    key: 'no-ai-needed',
    title: 'No AI needed',
    lens: 'Look for needs that could have been met years ago with plain software, a phone\'s ordinary sensors (microphone, camera, light sensor, barometer, motion, Bluetooth, NFC), a clever interaction, or data that is openly available, and were not. Also look at delight and play, not only problems: things that would make an ordinary day better for almost anyone. A language model may be a part, but the idea must not be "ask a chatbot".',
  },
]

const IN_HAND = `
ALREADY IN HAND (do not hand these back; you may improve one only if you have a clearly better form):
- A coach that watches your hands through the phone camera during cooking, repairs or care tasks and speaks first when you go wrong.
- A second pair of eyes at the moment of pressing pay, book, send or sign up (your own slips, and the shop's tricks).
- A walking route for after dark, and a voice on the line on the way home.
- An honest mirror: private feedback on how you came across in a day of talking.
- Money you are owed, claimed for you from the receipts in your email.
- A one-line catch-up on a group conversation for someone who lost the thread (N164).
- Where did I put it, and being told you are leaving something behind (N140, N141): these need camera glasses.
- Seeing a generated video of yourself doing a skill correctly (N151).
- Having a hard thing said for you to someone in your own life (N174).
- Whether reviews can be believed (after Fakespot closed in 2025); readers of terms and conditions; audio guides to places; what illness is going around.
- A recorder that explains what the doctor said.
- "The opener": something that reads a dreaded letter, email or message first and tells you calmly how bad it is and the one next step (N040).
- "Reviews for life choices": how a big choice turned out for people who made it.
- Life-story interviewers, phone-call makers, bargaining agents, name and face recall, live captions and translation: all exist.`

const deepPrompt = c => `${COMMON}
YOUR TASK: THE DEEP SEARCH ON ONE CANDIDATE
Candidate: ${c.name}
What it is: ${c.what}
Working guess about its group: ${c.hypothesis}. Your job is to test that guess, not to defend it. If the product exists, say so plainly; that is a useful result.
What the project already knows: ${c.known}

DO ALL OF THIS
1. Search hard for anything that already does this, by the problem and by the solution, in several languages, in every kind of place listed in the rules. For each thing you find, record its name, maker, dates, exactly what it does and how it differs from the candidate, evidence of use, its state today and a link.
2. Give a verdict: never done; done only in research or demos; tried and failed; exists with little use; exists and is used; or being shipped by a large company now. Say how sure you are and where you looked.
3. If nobody has done it, say why: a missing idea, technology that was not ready (name what and when it became ready), or a good reason not to. If people tried, say who, when, what happened and why it failed, with evidence, and then exactly what is different now. If nothing is different, say so.
4. Gather the evidence of the need and the evidence that this kind of help works, reading the key studies in full.
5. Describe what a person would actually do with it on an ordinary day.
6. Say how it could be built now as software for devices people already own, and what stands in the way.
7. Write the best argument against it. Do not soften it.
8. Questions particular to this candidate:${c.special}

Be thorough: this is the hard search the brief asks for. Expect to make 80 to 150 searches and page reads.

Write your notes as you go to round-two/research/candidates/${c.key}.md (create the folder if it is missing): a dated heading, what you searched and in which languages, every finding with its tag and link, the studies you read in full with what they measured, and what you could not find or open. Then hand back the structured result. Give scores from 1 to 10 honestly; a 9 or 10 needs strong grounds.`

const inventPrompt = l => `${COMMON}
YOUR TASK: INVENT, THEN TRY TO KILL YOUR OWN IDEAS
The nine research strands found that almost everything has been tried, exists, or is being shipped by a large company. The "never done" group is nearly empty. You are one of four inventors, each with a different lens, looking for product ideas that could honestly be called NEVER DONE.

Your lens: ${l.title}. ${l.lens}
${IN_HAND}

AN IDEA QUALIFIES ONLY IF
1. It answers a need that the vast majority of people have. Cite the need numbers from the long list, or bring your own evidence.
2. It is fully useful to one person alone (no network of other users needed).
3. It helps the same day, without the person keeping a record first.
4. It is software that could be built now for phones or computers people already own. No new hardware and no deals with companies.
5. A general assistant (Gemini, ChatGPT, Siri, Claude and the like) does not already do it when simply asked. Say exactly what such an assistant cannot do here.
6. It is exciting, and it is not a to-do list, planner, tracker or reminder app.

HOW TO WORK
- Think widely first, then choose. Write every idea you considered into your notes, with one line on why you dropped it.
- For each idea you keep (aim for four to six), try to prove it already exists: at least eight searches, by the problem and by the solution, at least two of them not in English, plus an app store, a browser extension store, GitHub, Google Patents and Google Scholar or arXiv. Report honestly what you found. Most ideas will die here; that is expected.
- An idea that turns out to exist with little use may be handed back as "tried but failed" if you can say who tried, what happened and what is different now.
- Spend your effort on thinking and on killing ideas. About 60 to 90 searches and page reads in total is right.

Write your notes as you go to round-two/research/inventors/${l.key}.md (create the folder if it is missing). Then hand back the structured result, with your best ideas first.`

const EVID = { type: 'object', properties: { claim: { type: 'string' }, tag: { type: 'string', enum: ['verified', 'reported', 'inference'] }, source: { type: 'string' }, url: { type: 'string' }, read_in_full: { type: 'boolean' }, measured: { type: 'string', description: 'outcome or behaviour; prediction, attitude or self-report; or other' }, note: { type: 'string' } }, required: ['claim', 'tag'] }

const DEEP_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    sources_read: { type: 'integer' },
    languages_searched: { type: 'array', items: { type: 'string' } },
    verdict: { type: 'string', enum: ['never done', 'done only in research or demos', 'tried and failed', 'exists with little use', 'exists and is used', 'being shipped by a large company now'] },
    verdict_reason: { type: 'string' },
    where_looked: { type: 'array', items: { type: 'string' } },
    closest_things: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, kind: { type: 'string', description: 'product, dead product, feature of a large product, research prototype, patent, open source or announced only' }, dates: { type: 'string' }, what_it_does: { type: 'string' }, how_it_differs: { type: 'string' }, use_evidence: { type: 'string' }, status: { type: 'string' }, url: { type: 'string' }, tag: { type: 'string' } }, required: ['name', 'what_it_does', 'how_it_differs'] } },
    why_not_done_or_why_failed: { type: 'string' },
    what_is_different_now: { type: 'string' },
    need_evidence: { type: 'array', items: EVID },
    remedy_evidence: { type: 'array', items: EVID },
    ordinary_day: { type: 'string' },
    how_it_could_be_built: { type: 'string' },
    blockers: { type: 'array', items: { type: 'string' } },
    best_argument_against: { type: 'string' },
    sharper_version: { type: 'string', description: 'If the candidate as described exists, the narrowest version that does not; otherwise how to sharpen it; or none' },
    one_candidate_or_two: { type: 'string' },
    confidence_new_1_to_10: { type: 'integer' },
    confidence_people_would_use_1_to_10: { type: 'integer' },
    confidence_can_be_built_1_to_10: { type: 'integer' },
    could_not_find_or_open: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string' },
  },
  required: ['notes_file', 'verdict', 'verdict_reason', 'closest_things', 'why_not_done_or_why_failed', 'what_is_different_now', 'need_evidence', 'best_argument_against', 'confidence_new_1_to_10', 'confidence_people_would_use_1_to_10', 'confidence_can_be_built_1_to_10', 'summary'],
}

const INVENT_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    sources_read: { type: 'integer' },
    ideas: { type: 'array', items: { type: 'object', properties: {
      name: { type: 'string' },
      two_sentences: { type: 'string' },
      need_numbers: { type: 'array', items: { type: 'string' } },
      who_needs_it: { type: 'string' },
      evidence: { type: 'array', items: EVID },
      ordinary_day: { type: 'string' },
      why_never_done: { type: 'string' },
      what_a_general_assistant_cannot_do: { type: 'string' },
      searches_done: { type: 'array', items: { type: 'string' } },
      closest_found: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, what: { type: 'string' }, use: { type: 'string' }, url: { type: 'string' } }, required: ['name', 'what'] } },
      group_guess: { type: 'string', enum: ['never done', 'tried but failed', 'exists', 'unsure'] },
      who_tried_and_what_is_different_now: { type: 'string' },
      odds_it_is_new_1_to_10: { type: 'integer' },
      how_it_could_be_built: { type: 'string' },
      best_argument_against: { type: 'string' },
    }, required: ['name', 'two_sentences', 'who_needs_it', 'ordinary_day', 'what_a_general_assistant_cannot_do', 'closest_found', 'group_guess', 'odds_it_is_new_1_to_10', 'best_argument_against'] } },
    killed: { type: 'array', items: { type: 'object', properties: { idea: { type: 'string' }, killer: { type: 'string' } }, required: ['idea', 'killer'] } },
    summary: { type: 'string' },
  },
  required: ['notes_file', 'ideas', 'killed', 'summary'],
}

const jobs = [
  ...DEEP.map(c => () => agent(deepPrompt(c), { label: 'deep ' + c.key, phase: 'Deep search', schema: DEEP_SCHEMA, model: 'opus', effort: 'xhigh' })
    .then(r => ({ kind: 'deep', key: c.key, name: c.name, result: r }))),
  ...LENSES.map(l => () => agent(inventPrompt(l), { label: 'invent ' + l.key, phase: 'Invent', schema: INVENT_SCHEMA, model: 'opus', effort: 'high' })
    .then(r => ({ kind: 'invent', key: l.key, name: l.title, result: r }))),
]
const out = await parallel(jobs)
return out.filter(Boolean)
