export const meta = {
  name: 'round2-deepen-c',
  description: 'Round two, third batch: a quick existence check on nine ideas, hard searches on those that pass, and three hunters for honest tried-but-failed candidates',
  phases: [
    { title: 'Quick check', detail: 'a prosecutor per idea tries to prove it already exists, in the places where small products live' },
    { title: 'Deep search', detail: 'the hard search on each idea that survives its quick check' },
    { title: 'Hunt', detail: 'three hunters for honest tried-but-failed candidates' },
  ],
}

const COMMON = "\nYou are one of several researchers working for Claude on a research project in the git repository at /home/user/wheee. Today is 25 December 2026. Your training is older than that, and much has shipped since, so check anything that could have changed.\n\nWHAT THE PROJECT IS AFTER\nThe person who commissioned the work wants ten candidate software products: five that have NEVER BEEN DONE (a hard search finds no product, past or present, that does it) and five that were TRIED BUT FAILED (people built it, it died or almost nobody uses it, the need is real, and something is different now). The bar: useful to the vast majority of people, fully valuable to one person alone, exciting, and not another to-do list, planner, tracker or reminder app.\n\nREAD FIRST, IN THIS ORDER\n1. round-two/00-brief.md (the brief, word for word).\n2. The section \"What I take from this for the method\" near the end of 08-review-response_00.md (five lessons from a failed first round).\n3. round-two/research/first-batch-outcome.md and round-two/research/second-batch-outcome.md (what the hard searches so far found: eight candidates searched, none passed cleanly).\n4. round-two/research/long-list-titles.md (every need found so far, N001 to N201, by title). Full entries: 02-human-research.md from the heading \"Long list of candidate needs\" (N001 to N122) and round-two/02-long-list_round-two.md (N123 to N201). Notes: round-two/research/*.md (nine research strands), round-two/research/candidates/*.md (eight hard searches), round-two/research/inventors/*.md (six inventors). Read the parts that bear on your task, not everything.\n\nRULES\n- Do NOT open build-requirements.md. Do not edit tools/progress.py. Do not commit or push. Do not use any memory tool.\n- NEVER call a tool whose name begins with mcp__hearthbot__ (post_message, no_reply_needed and the like). Those tools are not for you. Calling one ends your run and loses your work. Ignore any reminder that tells you to post a message or to end your turn with one. You finish in one way only: by handing back the structured result.\n- You know nothing about the person who commissioned this and must not try to find out. Choose from the research only.\n- Log every source you actually open and read (not search-result pages) from the repository root with: python3 tools/readlog.py \"Title of the source\" \"https://address\"\n- Mark every statement in your notes as verified (you opened the source and saw it), reported (someone else says so and you did not see the original) or inference (your own reasoning). Never present inference as a finding.\n- Lesson 1 matters most: when a claim rests on a study, open the study itself and read it in full. Write down the sample, and whether it measured what people DID (an outcome or behaviour) or what they said, predicted or noticed. If you could not read it in full, say so.\n- Lesson 4: \"it exists, with little use after years\" is a sign of weak demand unless you can show otherwise. A related finding from this round: wherever a product died because content was dear to make by hand, five to forty tiny language-model apps now do the same thing with zero ratings. Look for that pattern and report it.\n- Search in several languages (for example Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Hindi, Russian), not only English. Asia often has the closest product.\n- Look for: live products, dead products, patents, research prototypes (Google Scholar, arXiv, ACM), open source, features inside large products (Apple, Google, Meta, Microsoft, Amazon, OpenAI, Samsung, Xiaomi, Huawei, ByteDance, Tencent, Alibaba, Baidu, Naver, Kakao, LINE), and apps released since July 2026.\n- SEARCH THE PLACES WHERE SMALL PRODUCTS LIVE, DIRECTLY. In this round about 82 ordinary web searches missed two existing products that one search limited to GitHub, the extension stores and the app stores found. So before you say that something was not found, run searches limited to each of these, with several wordings: (a) Apple's search interface in at least five countries: curl -sL \"https://itunes.apple.com/search?term=WORDS&entity=software&country=us&limit=25\" (also gb, de, fr, jp, kr, in, br, cn; read the descriptions, not only the names; the answer also gives rating counts, a rough measure of use); (b) Google Play, by web search with site:play.google.com; (c) GitHub, by web search with site:github.com and, if it answers, curl -sL \"https://api.github.com/search/repositories?q=WORDS\"; (d) the Chrome Web Store and Firefox add-ons, by web search with site:chromewebstore.google.com and site:addons.mozilla.org (listing pages show user counts); (e) Hacker News: curl -sL \"https://hn.algolia.com/api/v1/search?query=WORDS\"; (f) Product Hunt, by web search with site:producthunt.com; (g) Google Patents. List in your notes the limited searches you ran.\n- Practical: WebSearch works. WebFetch has a shared hourly allowance, so prefer curl -sL with python3 (bs4 is installed) for pages and pdftotext for PDFs. Reddit and Product Hunt pages often refuse; say so and move on. Open-access copies of papers: PubMed tools (find them with ToolSearch \"PubMed\"), arXiv, https://api.openalex.org/works/doi:THE_DOI (lists open copies). Never send personal details to any outside service. Keep your own scratch files in a folder of your own under the scratchpad, not in the repository.\n- Write your notes file early, after your first ten sources, and keep it up to date as you go, so that nothing is lost if you are stopped.\n- Write plain English in short sentences. No hype. Say what you could not find or open.\n\nWHAT ROUND TWO HAS LEARNED SO FAR (25 December 2026)\n- \"The phone watches and tells you\" is taken. Since 18 December 2026 ChatGPT (GPT-Live-1.2) watches live video or a shared phone screen and speaks first, for paying users. Doubao has done it free in China since 5 August 2026. Tiny apps (Pan AI, BuildMog, Ohmlet) do the propped-phone version and have 0 to 4 ratings.\n- \"From the receipts in your email\" is taken. Meta's Muse (more than 10 million users) and OpenAI's dots read a person's inbox unasked and act on it, for example to get a refund.\n- A lit walking route is shipped inside large map apps (Yandex, Amap, Citymapper, NAVITIME, KakaoMap); stand-alone apps died or stayed tiny.\n- Feedback on how you come across exists (Larkin and a dozen small apps) and is almost unused; Microsoft and Amazon withdrew theirs. Apple pulled Siri Recap and Live Rewind from public release on 14 December 2026.\n- Warnings before a button mostly do not change what people do (an EU trial with 7,430 people; 0 of 10 experiments with summary pages). What works is comparing with an independent fact, or an easy undo.\n- Wherever the idea is \"an app that does X with a language model\", between 5 and 40 tiny apps already exist with 0 to 5 ratings. That now holds for apps that measure with the phone's sensors too.\n- \"Can You Tell?\" (the phone runs an honest blind taste test on you) exists: an app guides one person through it (0 ratings), a turntable for one person sells for 80 dollars, and a machine was patented in March 2026.\n- \"You used to\" (what dropped out of your life, from your photographs): the half about friends exists (\"who fell off this year\" in a recap app; Facebook tried it in 2009 to complaints). The half about activities and places was not found as a product, but a kit for app makers has labelled photo-library activities \"lapsed\" since November 2026. The strongest objection: people already know what they stopped, and why.\n- \"Since when?\" (earlier accidental views of one spot in your own photographs) was not found anywhere, but a worrying spot is seldom visible in old photographs, so the first try usually fails.\n- A candidate can also fail on plain grounds: the free, old way is good enough (three cups and a pen), or the person already knows the answer.\n"

const IDEAS = [
  {
    "key": "what-was-that",
    "name": "What Was That?",
    "deep": true,
    "what": "Something bangs, a helicopter circles, sirens pass or the lights blink, and you press one button. It tells you the likeliest cause and how sure it is, from live public records of aircraft, power cuts, earthquakes, lightning and fire calls.",
    "known": "From the inventor whose notes are in round-two/research/inventors/why-nobody-would.md (read the part on this idea first). Needs N003, N047, N076, N091. Already found: Citizen (United States; police and fire incidents; 531,923 US ratings), LAIT911, AirAssist Radar, AnomalyTracker, WhyChopper and copterbot (helicopter explainers). The inventor gave it odds of 5 in 10 of being new and named coverage outside a few American cities as the main doubt.",
    "special": "\n- Existence, country by country. United States: Citizen, PulsePoint, Ring Neighbors, Nextdoor, scanner apps (Broadcastify, Scanner Radio and its alerts when many people tune in), helicopter explainers, flight trackers with a \"what is overhead\" view, power-cut maps, earthquake apps (USGS \"Did You Feel It?\", MyShake), lightning maps, fireball and sonic-boom reports, Google's crisis cards, and what people do today (search X, local Facebook groups, Reddit). Elsewhere: Japan (Yahoo disaster alerts, the NERV app), Korea (the government safety app and emergency texts), Germany (NINA, Katwarn, police press feeds), France, the United Kingdom, India, China, Brazil and Mexico (gunfire maps such as Fogo Cruzado and Onde Tem Tiroteio), Israel and Ukraine (alert apps). EMSC's LastQuake detects earthquakes from the rush of people opening the app; read how it works. Is there one product anywhere that answers \"what was that?\" across kinds of cause?\n- Which records are truly public, live and lawful for an app to use, and how much of the world do they cover? Aircraft positions (OpenSky, ADS-B Exchange and their terms), fire and ambulance dispatch feeds (which cities publish them), police radio (the move to encryption), power cuts (are utility maps open?), earthquakes, lightning (the terms of Blitzortung and others), blasting, fireworks and roadworks permits, military flight notices. Say honestly how many people live where three or more of these exist.\n- How often do people have this question, and does an answer help? Look for counts: searches such as \"loud boom\" with a city name, posts on Nextdoor and Reddit, calls to emergency numbers that only ask what happened, the size of the LastQuake rush. Read in full any study of whether incident apps (Citizen, Nextdoor, Ring) raise or lower fear, and what was measured.\n- Accuracy and blame: a wrong calming answer after a real danger. What does Citizen's history show (its 2021 manhunt mistake, its paid protection plan)?\n- Would a general assistant with live search already do this when asked (for example one that reads X posts as they appear)? Say what is documented."
  },
  {
    "key": "does-this-match",
    "name": "Does this match what I already said?",
    "deep": true,
    "what": "Just before you pay, book or send, it compares the date, time, place, number of people, amount and address on the page with what you already told someone or typed earlier: a message, your calendar, your first search. It speaks only when two facts disagree, and shows both.",
    "known": "This is the narrow form left over from the hard search on \"a second pair of eyes before the button\" (round-two/research/candidates/eyes-before-the-button.md; read its last sections first). Needs N127, N023. That search found about forty add-ons that warn about shops' tricks (almost unused), checks of one's own slips in email and in bank payments (used: Monzo, M-Pesa name display), and strong evidence that warnings and summary pages at the button do not change behaviour (an EU trial with 7,430 people; 0 of 10 experiments). It did not find a product that compares a booking or shopping page with what the person said elsewhere. The searcher scored this form: new 6, would be used 4, can be built 6.",
    "special": "\n- Existence. Browsers and assistants that read the page and the person's own context: ChatGPT's browser and agent, Gemini in Chrome and on Android, Comet, Dia, Edge with Copilot, Opera, Siri and Apple Intelligence (on-screen awareness), Samsung, and Google's Magic Cue on Pixel phones (it volunteers facts from mail, calendar and messages in context: how close is it?). Booking and shopping sites' own checks (\"you already have a booking for these dates\", \"you bought this before\", address checks). Mail and calendar checks that compare what you wrote with a fact (the forgotten-attachment check; a weekday that does not match its date; clashes when accepting an invitation). Extensions and open source. Agents that book for you: do they check against what you said?\n- The need. How often do people book the wrong date, time, place or number of people, send to an old address, or pay the wrong amount? Find figures from airlines, railways, hotels, ticket sellers, parcel carriers and banks, and surveys. Read the research on slips at the last step (Reason; Norman; \"post-completion errors\") only as far as it gives numbers.\n- Does a mismatch notice change what people do, where a general warning does not? Read in full the evaluation of the United Kingdom's Confirmation of Payee (Payment Systems Regulator) and what was measured for M-Pesa's name display, and any study of the forgotten-attachment check.\n- Can it be built so that it is there at the moment? On a computer, a browser extension can read the page. On phones: Safari extensions on iPhone, no extensions in Chrome on Android, accessibility services and their store rules. Where would \"what I already said\" come from (messages, calendar, mail, earlier searches), what can an app really read on each system in December 2026, and can it stay on the device?\n- False alarms: how often would two facts disagree for a good reason? What is known about people ignoring alerts that are often wrong?"
  },
  {
    "key": "straight-answer",
    "name": "Straight Answer",
    "deep": true,
    "what": "Before a talk with a doctor, garage, landlord or bank, you say the two or three things you need to know. Your phone listens and quietly tells you which one they did not actually answer, while you can still ask again.",
    "known": "From the inventor whose notes are in round-two/research/inventors/why-nobody-would.md. Needs N074, N075, N034, N035, N032. Already found: Hedy (a live conversation coach with a patient mode; the inventor calls it \"one feature away\"), TalkPilot AI (3 ratings), ThreadClear, InTruth, Kin, US patent 11,322,139, and a 2024 proposal on LessWrong. Odds given by the inventor: 6 in 10.",
    "special": "\n- Existence. Live helpers during a conversation (Hedy, Cluely and its copies, TalkPilot, sales and interview coaches turned to ordinary people); recorders for patients (Abridge's first app for patients: when did it close and why? Medcorder, Aide, others); note-takers and pendants (Granola, Otter, Plaud, Bee, Limitless); call recording with summaries built into phones (Apple, Google Pixel Call Notes, Samsung); question lists for patients (the United States health agency AHRQ's Question Builder app, \"Ask Me 3\", \"Ask Share Know\"); products in other languages, above all Japan, Korea, China and Germany. Does any of them hold the person's questions and say, during the talk, which one went unanswered?\n- Would a general assistant in live voice mode do this if you told it your questions first and asked it to listen? Say what is documented about ChatGPT, Gemini Live and others listening to a conversation between two people in a room and staying silent until needed.\n- The need. Read in full the studies on patients' questions going unasked or unanswered and on doctors interrupting (for example Marvel 1999 and Singh Ospina 2019), on how much patients remember (Kessels 2003), and the reviews of question prompt lists (do they change what is asked and answered, and any outcome?). Look for evidence outside medicine (garages, landlords, banks, officials).\n- The law and manners of listening: recording and listening rules in the United States (states that need everyone's consent), Germany, France, Japan and India. Does listening on the device without keeping the sound change anything? How do people on the other side react to a phone on the table?\n- How well can a model judge, live, that a question was dodged and not answered? Look for published tests (evasive answers, question-answer relevance) and say how often it would be wrong."
  },
  {
    "key": "nine-seconds",
    "name": "Nine Seconds of Dad",
    "deep": true,
    "what": "You name the few people you would miss most, and the app goes through every photo and video on your phone and tells you what you do not have: 412 pictures of your father, nine seconds of his voice, no picture of the two of you since 2019. It plays you the nine seconds and names the one thing worth getting the next time you see him.",
    "known": "From the inventor whose notes are in round-two/research/inventors/what-you-already-hold.md. Needs N109, N106, N094, N096, N108. Already found: Google Photos Recap 2026, Koram, Sling Photos Reveal, Forevermore - Save Their Voice, Memory of Voice, Once Upon \"Mumifesto\", Photo Statistic. A sister idea from another inventor (round-two/research/inventors/the-last-six-months.md), \"Every time they spoke\": choose a person and hear every moment on your phone where their voice is heard, in order, also when they are behind the camera; nearest things MediaFind, KinVoice (June 2026) and sound search in iPhone Photos. Odds given: 7 in 10 for the first, 4 in 10 for the second.",
    "special": "\n- Existence. Anything that tells a person what they do NOT have of someone: counts per person in Google Photos, Apple Photos, Samsung and Chinese galleries; \"ask your photos\" assistants (can they answer \"how much video do I have of my father speaking?\"); photo statistics apps; apps for saving a relative's voice or stories (StoryWorth, Remento, HereAfter, Forevermore, Memory of Voice, KinVoice); grief and legacy products, including voice copies and \"bring them back\" services in China, Korea and Japan; open-source photo servers (Immich, PhotoPrism, Ente) and their plug-ins; research on finding a speaker across a personal video library.\n- The need. Find surveys on having no recording of a parent's voice, on the parent who takes the pictures being missing from them, and on regret after a death. Read in full at least one good study of whether recordings of the dead help or harm the bereaved (continuing bonds; voicemails kept after a death). Was an outcome measured?\n- Can it be built on the phone? Telling voices apart across thousands of clips on the device (time, battery, accuracy); grouping faces without the phone maker's own people albums, which outside apps cannot read; the closure of Google Photos to outside apps in 2025; how the person would name someone (two or three photos and one clip?).\n- Is it one strong moment or something that lasts? Does it slide into a reminder app? What happens for people who are bereaved or estranged already?\n- One candidate or two: the count of what is missing, and the playback of every moment a person's voice is heard. Which half is new, and which half would people use?"
  },
  {
    "key": "what-you-told-sam",
    "name": "What You Told Sam",
    "deep": true,
    "what": "You say what has gone wrong for you, and the app finds the time a friend was in the same trouble and shows you, word for word, what you wrote to them. No machine advice, only your own.",
    "known": "From the inventor whose notes are in round-two/research/inventors/what-you-already-hold.md. Needs N076, N094, N092, N095. Already found: Pratibmb, Chat Explorer, Message Diary - ReMind. A sister idea from the same inventor, \"It Was Fine\": when you are sure something will go badly, it finds the other times you wrote that you were sure, and what you wrote a week later (\"You have told Anna you had failed eleven times. Nine passes.\"); nearest things Aftersky, Unworried, Worry Watch, all of which need the worry typed in first. Odds given: 7 in 10 for each. The inventor found no study showing that rereading your own advice helps.",
    "special": "\n- Existence. Tools that search a person's own sent messages by meaning: chat-export analysers and \"wrapped\" tools, assistants with access to messages (Siri and Apple Intelligence, Gemini with Google Messages and WhatsApp, Meta AI inside WhatsApp, Copilot, Samsung), journals you can question (Day One, Rosebud, Mindsera, Reflection), whole-life recorders (Rewind, Limitless, Recall), open source on GitHub that reads the Messages database on a Mac or WhatsApp exports. Does any of them hand back the person's OWN past advice or their own past worries with how they ended, unasked or when asked in one step?\n- The evidence. Read in full: Grossmann and Kross 2014 on reasoning more wisely about other people's problems than one's own; Eskreis-Winkler, Fishbach and Duckworth on giving advice helping the giver (what outcome was measured?); any study of rereading one's own writing or advice. For \"It Was Fine\": LaFreniere and Newman 2020 on how many worries came true (the sample, and that a record was kept), and a good review of whether reassurance keeps anxiety going. Say plainly what was measured in each.\n- Can the messages be read at all? WhatsApp (export one chat at a time; any change under European data rules in 2026?), iMessage (only on a Mac), Android SMS, Telegram, mail. If the person must export first, does the idea still help on the same day?\n- How often would it find something? Many people comfort by voice or in a few words. Estimate from any data on message lengths, and say how one would test it on ten people.\n- One candidate or two (\"What You Told Sam\" and \"It Was Fine\"), and which is stronger. Is the worry form safe?"
  },
  {
    "key": "did-you-miss-it",
    "name": "Did You Miss It?",
    "deep": true,
    "what": "With your one-time consent, your phone quietly holds back some of today's notifications without saying which, and watches whether you go looking for them. At night it shows you: 'I held back 63 of 90. You went looking for 2. Shall the other 61 stay gone?'",
    "known": "From the inventor whose notes are in round-two/research/inventors/turn-the-tool-around.md. Needs N059, N101, N067, N091, N020. Already found: PrefMiner (University College London, research), NotiBrain, DoNotNotify, BuzzKill, Permly, Mutewise, NotiFilter, the Pixel notification organizer, US patent 10,832,160. The inventor says it can only be built on Android, that one randomised trial found switching notifications off did not change phone use, and gave odds of 6 in 10.",
    "special": "\n- Existence. Notification filters and batchers on Android and iPhone (BuzzKill, FilterBox, Daywise, Spren, DoNotNotify, NotiFilter), what the systems themselves now do (Android notification summaries, cooldown and organizer; Apple's priority notifications and summaries; Samsung, Xiaomi, Huawei), screen-time apps (One Sec, Opal, ScreenZen), research systems (PrefMiner, Attelia, others from Pielot, Mehrotra, Okoshi), and the patent. Does anything hold notifications back WITHOUT saying which, and then report whether you went looking?\n- The evidence, read in full: Fitz and others 2019 on batching notifications (what was measured, and what happened in the group with none); Pielot and Rello 2017 (a day without notifications); the randomised trial the inventor cites (find it and read it); studies of how well people predict which notifications they need. Does knowing change behaviour afterwards?\n- Can it be built? On Android: reading, cancelling and re-posting notifications, seeing whether the person opened the app, store rules for these permissions. On iPhone: is any part possible? What must never be held back (calls, codes, named people, alarms, safety alerts), and how to do that reliably.\n- Would people accept a phone that hides things without saying which? Look for evidence from batching and focus features, and for the fate of products that run experiments on their own user (the hard search on \"Can You Tell?\" found that in one open trial 48 of more than 5,000 downloads reached a result).\n- With Android only, is this still \"the vast majority of people\"? Give the share of phones by country."
  },
  {
    "key": "five-minutes-away",
    "name": "Five Minutes Away",
    "deep": false,
    "what": "When a friend writes 'five minutes away', the phone tells you what that has meant when she said it: usually 19. It learns this from old messages by pairing 'leaving now' with 'I'm here', and it does the same to you and to jobs you have done before.",
    "known": "From round-two/research/inventors/what-you-already-hold.md. Needs N111, N090, N093, N096. Already found: Don't be late! - Delay Tracker, WaitIO, Merotalk and IsTalk, Twist and SeeYoo, and live location sharing in WhatsApp, Apple and Google Maps. Odds given: 7 in 10.",
    "special": ""
  },
  {
    "key": "it-was-fine",
    "name": "It Was Fine",
    "deep": false,
    "what": "When you are sure something will go badly, the app finds the other times you wrote to friends that you were sure, and shows what you wrote a week later. 'You have told Anna you had failed eleven times. Nine passes.'",
    "known": "From round-two/research/inventors/what-you-already-hold.md. Needs N076, N067, N094. Already found: Aftersky, Unworried, Worry Watch (all need the worry typed in first). ChatGPT could do it for worries typed into ChatGPT. Odds given: 7 in 10. The inventor warns that it can do harm.",
    "special": ""
  },
  {
    "key": "you-keep-saying-that",
    "name": "You keep saying that",
    "deep": false,
    "what": "It reads only what you wrote, across all your chats and sent mail, on your own computer, and tells you what you keep saying to different people. 'You have mentioned the headaches to five people since May; each of them heard it once.'",
    "known": "From round-two/research/inventors/the-second-person.md. Needs N069, N074, N076, N094, N047. Already found: know-yourself (GitHub, 0 stars), ChatRecap AI, ChatScope, L-talk (Japan), Pratibmb. Odds given: 6 in 10.",
    "special": ""
  }
]

const HUNTERS = [
  {
    "key": "famous-graves",
    "title": "Famous graves",
    "lens": "Start from consumer products that were well known, well funded or well loved, and that died or were withdrawn although people wanted what they did: closed because they did not earn enough, because a platform changed its rules, because the hardware cost too much, because the company was bought, or because they came years too early. Look across 2005 to 2026 and across countries (the United States, Europe, China, Japan, Korea, India). Sources: shutdown notices, founders' own accounts of why they failed, the lists people keep of products closed by Google, Microsoft, Amazon, Apple, Meta and Mozilla, failed crowdfunding projects, and \"whatever happened to\" articles."
  },
  {
    "key": "what-changed",
    "title": "What changed",
    "lens": "Start from the other end. List the specific things that became possible, allowed or cheap for an app on a phone or computer only since 2024: abilities built into phones (models that run on the device, live translation, call recording and transcripts, sensors in earbuds and watches, precise finding, satellite messages, signed photographs), new rules (the European Union's rules on interoperability and on access to your own data, bans on fake reviews, rules on cancelling subscriptions, open banking, digital identity wallets), newly public data, and the real prices of speech and vision models. Verify each with its date. Then, for each, ask which dead or unused product it would rescue, and check whether someone has already rescued it."
  },
  {
    "key": "the-projects-own-list",
    "title": "The project's own list",
    "lens": "Start from this project's own research. Go through the long list (N001 to N201), the nine strand notes, the eight candidate notes and the six inventors' notes, and collect every product they report as dead, withdrawn or \"tiny, almost no users\". Begin with the graveyard strand (round-two/research/graveyard.md). Needs worth a fresh look include: knowing whether the reviews in front of you can be believed (N196; Fakespot closed in July 2025 for lack of income, not for lack of users), picking up the thread of a group conversation (N164), having something watched or listened for while you do something else (N125), what illness is going around this week (N198), the story of the place you are standing in (N200), what is on near you tonight (N201), deciding what to watch tonight (N145). For each, verify with fresh searches what the notes say, then apply the six tests."
  }
]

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


const quickSummary = q => !q ? 'The quick check gave no result.' : `Verdict: ${q.verdict}. ${q.reason || ''} Near matches: ${(q.matches || []).map(m => `${m.name} (closeness ${m.closeness_1_to_10} of 10; ${m.what_it_does}; differs: ${m.how_it_differs}; use: ${m.use_evidence || 'not stated'}; ${m.url || 'no link'})`).join(' | ') || 'none'}. The sharpest form that nothing covers, in the checker's view: ${q.sharpest_uncovered_form || 'not stated'}.`

const quickPrompt = c => `${COMMON}
YOUR TASK: A QUICK, HARD ATTEMPT TO PROVE THAT ONE IDEA ALREADY EXISTS
Idea: ${c.name}
What it is: ${c.what}
Where it came from and what was already found: ${c.known}

You are the prosecutor. The inventor of this idea believes nobody has built it. Prove the inventor wrong if you can: find a product, a feature of a large product, a browser extension, an open-source project, a patent or a research prototype that does the same thing, or so nearly the same that an ordinary person would call it the same thing.

HOW
- Spend most of your effort on the limited searches listed in the rules (app stores in several countries, Google Play, GitHub, the extension stores, Hacker News, Product Hunt, patents), with several different wordings of both the problem and the solution, in at least four languages.
- Then check the large assistants and phone makers: has ChatGPT, Gemini, Siri, Meta AI, Alexa, Copilot, Doubao or a phone maker shipped or announced this since July 2026, as something it does when asked or without being asked?
- About 25 to 40 searches and page reads in all. Stop early if you find a clear match. You need not study the need or its evidence; another researcher does that if the idea survives you. You need not read all of the files listed under READ FIRST; the brief and the two outcome files are enough.
- For each near match, open its own page and read what it really does. Give its closeness from 1 to 10 (10 means the same thing), how it differs, and the evidence of use.

Write short notes to round-two/research/quick-checks/${c.key}.md (create the folder if it is missing): the limited searches you ran, what each found, and what you could not check. Then hand back the structured result.`

const deepPrompt = (c, q) => `${COMMON}
YOUR TASK: THE DEEP SEARCH ON ONE CANDIDATE
Candidate: ${c.name}
What it is: ${c.what}
Working guess about its group: never done. Your job is to test that guess, not to defend it. If the product exists, say so plainly; that is a useful result.
What the project already knows: ${c.known}
What a quick existence check found just before you (its notes are in round-two/research/quick-checks/${c.key}.md): ${quickSummary(q)}
Do not repeat the quick check's searches. Go wider and deeper, and judge the sharpest uncovered form as well as the idea as first described.

DO ALL OF THIS
1. Search hard for anything that already does this, by the problem and by the solution, in several languages, in every kind of place listed in the rules. For each thing you find, record its name, maker, dates, exactly what it does and how it differs from the candidate, evidence of use, its state today and a link.
2. Give a verdict: never done; done only in research or demos; tried and failed; exists with little use; exists and is used; or being shipped by a large company now. Say how sure you are and where you looked.
3. If nobody has done it, say why: a missing idea, technology that was not ready (name what and when it became ready), or a good reason not to. If people tried, say who, when, what happened and why it failed, with evidence, and then exactly what is different now. If nothing is different, say so.
4. Gather the evidence of the need and the evidence that this kind of help works, reading the key studies in full.
5. Describe what a person would actually do with it on an ordinary day.
6. Say how it could be built now as software for devices people already own, and what stands in the way.
7. Write the best argument against it. Do not soften it. Ask in particular: does the person already know the answer, is the free old way good enough, and would a general assistant do it when simply asked?
8. Questions particular to this candidate:${c.special}

Be thorough: this is the hard search the brief asks for. Expect to make 70 to 120 searches and page reads.

Write your notes as you go to round-two/research/candidates/${c.key}.md (create the folder if it is missing): a dated heading, what you searched and in which languages, the limited searches you ran, every finding with its tag and link, the studies you read in full with what they measured, and what you could not find or open. Then hand back the structured result. Give scores from 1 to 10 honestly; a 9 or 10 needs strong grounds.`

const huntPrompt = h => `${COMMON}
YOUR TASK: FIND HONEST "TRIED BUT FAILED" CANDIDATES
So far the project has NO candidate for the "tried but failed" group that passes. Everything searched either ships from a large company now, or the version that is "different now" is already on sale and almost nobody uses it. You are one of three hunters, each with a different way in.

Your way in: ${h.title}. ${h.lens}

A CANDIDATE QUALIFIES ONLY IF ALL OF THIS HOLDS
1. People built it: at least two named attempts, with dates. It died, was withdrawn, or almost nobody uses it. Say what happened and WHY it failed, with evidence. The makers' own words are best (shutdown notices, founders' accounts, interviews), then press reports, then your own inference, marked as such.
2. The need is real and wide: the vast majority of people have it. Bring evidence (a study read in full, or solid figures). A product that died because nobody wanted it does not qualify.
3. Something specific is different now, since about 2024: a named ability, device feature, rule, price or source of data, with its date. "Language models make it cheaper to build" is NOT enough on its own; this round found that such revivals already exist as five to forty tiny apps with no users.
4. The trap check. Search hard, with the limited searches in the rules, for the "different now" version. If it is already on sale and unused, or a large company is shipping it, the candidate fails; say so and move on.
5. It is fully useful to one person alone, helps the same day without the person first keeping a record, is software for devices people already own, is exciting, and is not a to-do list, planner, tracker or reminder app.
6. A general assistant (ChatGPT, Gemini, Siri and the like) does not already do it when simply asked.

HOW TO WORK
- Cast wide first: list at least twenty dead or unused products that fit your way in, one line each, in your notes. Then choose the best five or six and search each properly. Most will fail the trap check; that is expected and worth recording.
- Do not hand back what the project has already searched and dropped (see the two outcome files): a coach that watches your hands, a check before the pay button, a lit route home, feedback on how you come across, refunds claimed from your email, a blind taste test for one person, lapsed friends.
- For each candidate you hand back, describe what a person would do with it on an ordinary day, and write the best argument against it without softening it.
- About 80 to 120 searches and page reads.

Write your notes as you go to round-two/research/hunters/${h.key}.md (create the folder if it is missing). Then hand back the structured result, best candidates first. If fewer than three honestly pass, hand back fewer and say so.`

const QUICK_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    verdict: { type: 'string', enum: ['the same thing exists', 'close things exist but none is the same', 'nothing close found'] },
    reason: { type: 'string' },
    matches: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, kind: { type: 'string', description: 'product, dead product, feature of a large product, browser extension, open source, research prototype, patent or announced only' }, dates: { type: 'string' }, what_it_does: { type: 'string' }, closeness_1_to_10: { type: 'integer' }, how_it_differs: { type: 'string' }, use_evidence: { type: 'string' }, url: { type: 'string' }, tag: { type: 'string' } }, required: ['name', 'what_it_does', 'closeness_1_to_10', 'how_it_differs'] } },
    assistants_checked: { type: 'string', description: 'What the large assistants and phone makers do here, and how you know' },
    limited_searches_run: { type: 'array', items: { type: 'string' } },
    languages: { type: 'array', items: { type: 'string' } },
    could_not_check: { type: 'array', items: { type: 'string' } },
    sharpest_uncovered_form: { type: 'string' },
    worth_a_hard_search: { type: 'boolean' },
    sources_read: { type: 'integer' },
  },
  required: ['notes_file', 'verdict', 'reason', 'matches', 'assistants_checked', 'limited_searches_run', 'sharpest_uncovered_form', 'worth_a_hard_search'],
}

const HUNT_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    sources_read: { type: 'integer' },
    considered_count: { type: 'integer' },
    candidates: { type: 'array', items: { type: 'object', properties: {
      name: { type: 'string' },
      two_sentences: { type: 'string' },
      need_numbers: { type: 'array', items: { type: 'string' } },
      who_needs_it: { type: 'string' },
      need_evidence: { type: 'array', items: EVID },
      attempts: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, dates: { type: 'string' }, what_it_did: { type: 'string' }, what_happened: { type: 'string' }, why_it_failed: { type: 'string' }, evidence_of_use: { type: 'string' }, source: { type: 'string' }, url: { type: 'string' }, tag: { type: 'string' } }, required: ['name', 'dates', 'what_happened', 'why_it_failed'] } },
      why_it_failed_overall: { type: 'string' },
      what_is_different_now: { type: 'string' },
      different_now_evidence: { type: 'array', items: EVID },
      trap_check: { type: 'string', description: 'What a hard search for the different-now version found: names, dates and use, and whether a large company ships it' },
      different_now_version_already_exists: { type: 'string', enum: ['no', 'yes, unused', 'yes, and used', 'a large company ships it', 'unsure'] },
      what_a_general_assistant_cannot_do: { type: 'string' },
      ordinary_day: { type: 'string' },
      how_it_could_be_built: { type: 'string' },
      best_argument_against: { type: 'string' },
      confidence_need_is_real_1_to_10: { type: 'integer' },
      confidence_something_is_different_1_to_10: { type: 'integer' },
      confidence_people_would_use_1_to_10: { type: 'integer' },
      confidence_can_be_built_1_to_10: { type: 'integer' },
    }, required: ['name', 'two_sentences', 'who_needs_it', 'need_evidence', 'attempts', 'why_it_failed_overall', 'what_is_different_now', 'trap_check', 'different_now_version_already_exists', 'ordinary_day', 'best_argument_against', 'confidence_need_is_real_1_to_10', 'confidence_something_is_different_1_to_10', 'confidence_people_would_use_1_to_10', 'confidence_can_be_built_1_to_10'] } },
    rejected: { type: 'array', items: { type: 'object', properties: { product_or_need: { type: 'string' }, why_rejected: { type: 'string' } }, required: ['product_or_need', 'why_rejected'] } },
    summary: { type: 'string' },
  },
  required: ['notes_file', 'candidates', 'rejected', 'summary'],
}

const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('agent failed: ' + opts.label + ': ' + ((e && e.message) || e)); return null }
}

const ideaJob = c => async () => {
  const q = await safe(quickPrompt(c), { label: 'quick ' + c.key, phase: 'Quick check', schema: QUICK_SCHEMA, effort: 'high' })
  const same = !!q && q.verdict === 'the same thing exists'
  if (same || !c.deep) return { kind: 'idea', key: c.key, name: c.name, quick: q, deep: null, deep_run: false }
  const d = await safe(deepPrompt(c, q), { label: 'deep ' + c.key, phase: 'Deep search', schema: DEEP_SCHEMA, effort: 'xhigh' })
  return { kind: 'idea', key: c.key, name: c.name, quick: q, deep: d, deep_run: true }
}

const huntJob = h => async () => {
  const r = await safe(huntPrompt(h), { label: 'hunt ' + h.key, phase: 'Hunt', schema: HUNT_SCHEMA, effort: 'xhigh' })
  return { kind: 'hunt', key: h.key, name: h.title, result: r }
}

const first = IDEAS.filter(c => c.deep)
const later = IDEAS.filter(c => !c.deep)
const out = await parallel([...first.map(ideaJob), ...HUNTERS.map(huntJob), ...later.map(ideaJob)])
return out.filter(Boolean)
