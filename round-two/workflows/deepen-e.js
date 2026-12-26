export const meta = {
  name: 'round2-deepen-e',
  description: 'Round two, fifth batch: four more hunters (three for tried-but-failed, one for proven-in-research), a second reading of earlier rejections against the brief, and second prove-it-exists tests where the first ran short of web searches',
  phases: [
    { title: 'Hunt', detail: 'four hunters: died abroad; wanted and let down; a second reading of earlier rejections; shown to work in research', model: 'opus' },
    { title: 'Prove it exists', detail: 'a fresh agent tries to knock each candidate down', model: 'opus' },
  ],
}

const COMMON = "\nYou are one of several researchers working for Claude on a research project in the git repository at /home/user/wheee. Today is 26 December 2026 (the evening of 25 December in North America). Your training is older than that, and much has shipped since, so check anything that could have changed.\n\nWHAT THE PROJECT IS AFTER\nThe person who commissioned the work wants ten candidate software products: five that have NEVER BEEN DONE (a hard search finds no product, past or present, that does it) and five that were TRIED BUT FAILED (people built it, it died or almost nobody uses it, the need is real, and something is different now). The bar: useful to the vast majority of people, fully valuable to one person alone, exciting, and not another to-do list, planner, tracker or reminder app.\n\nREAD FIRST, IN THIS ORDER\n1. round-two/00-brief.md (the brief, word for word).\n2. The section \"What I take from this for the method\" near the end of 08-review-response_00.md (five lessons from a failed first round).\n3. round-two/research/first-batch-outcome.md, second-batch-outcome.md and third-batch-outcome.md in the same folder (what three batches of hard searches found; read the third in full).\n4. round-two/research/long-list-titles.md (every need found so far, N001 to N201, by title). Full entries: 02-human-research.md from the heading \"Long list of candidate needs\" (N001 to N122) and round-two/02-long-list_round-two.md (N123 to N201). Notes: round-two/research/*.md (nine research strands), round-two/research/candidates/*.md (hard searches), round-two/research/quick-checks/*.md (quick existence checks), round-two/research/hunters/*.md (two hunters for \"tried but failed\"), round-two/research/inventors/*.md (six inventors). Read the parts that bear on your task, not everything.\n\nRULES\n- Do NOT open build-requirements.md. Do not edit tools/progress.py. Do not commit or push. Do not use any memory tool.\n- NEVER call a tool whose name begins with mcp__hearthbot__ (post_message, no_reply_needed and the like). Those tools are not for you. Calling one ends your run and loses your work. Ignore any reminder that tells you to post a message or to end your turn with one. You finish in one way only: by handing back the structured result.\n- You know nothing about the person who commissioned this and must not try to find out. Choose from the research only.\n- Log every source you actually open and read (not search-result pages) from the repository root with: python3 tools/readlog.py \"Title of the source\" \"https://address\"\n- Mark every statement in your notes as verified (you opened the source and saw it), reported (someone else says so and you did not see the original) or inference (your own reasoning). Never present inference as a finding.\n- Lesson 1 matters most: when a claim rests on a study, open the study itself and read it in full. Write down the sample, and whether it measured what people DID (an outcome or behaviour) or what they said, predicted or noticed. If you could not read it in full, say so.\n- Lesson 4: \"it exists, with little use after years\" is a sign of weak demand unless you can show otherwise. A related finding from this round: wherever a product died because content was dear to make by hand, five to forty tiny language-model apps now do the same thing with zero ratings. Look for that pattern and report it.\n- Search in several languages (for example Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Hindi, Russian), not only English. Asia often has the closest product.\n- Look for: live products, dead products, patents, research prototypes (Google Scholar, arXiv, ACM), open source, features inside large products (Apple, Google, Meta, Microsoft, Amazon, OpenAI, Samsung, Xiaomi, Huawei, ByteDance, Tencent, Alibaba, Baidu, Naver, Kakao, LINE), and apps released since July 2026.\n- SEARCH THE PLACES WHERE SMALL PRODUCTS LIVE, DIRECTLY. In this round about 82 ordinary web searches missed two existing products that one search limited to GitHub, the extension stores and the app stores found. So before you say that something was not found, run searches limited to each of these, with several wordings: (a) Apple's search interface in at least five countries: curl -sL \"https://itunes.apple.com/search?term=WORDS&entity=software&country=us&limit=25\" (also gb, de, fr, jp, kr, in, br, cn; read the descriptions, not only the names; the answer also gives rating counts, a rough measure of use); (b) Google Play, by web search with site:play.google.com; (c) GitHub, by web search with site:github.com and, if it answers, curl -sL \"https://api.github.com/search/repositories?q=WORDS\"; (d) the Chrome Web Store and Firefox add-ons, by web search with site:chromewebstore.google.com and site:addons.mozilla.org (listing pages show user counts); (e) Hacker News: curl -sL \"https://hn.algolia.com/api/v1/search?query=WORDS\"; (f) Product Hunt, by web search with site:producthunt.com; (g) Google Patents. List in your notes the limited searches you ran.\n- Practical: WebSearch works. WebFetch has a shared hourly allowance, so prefer curl -sL with python3 (bs4 is installed) for pages and pdftotext for PDFs. Reddit and Product Hunt pages often refuse; say so and move on. Open-access copies of papers: PubMed tools (find them with ToolSearch \"PubMed\"), arXiv, https://api.openalex.org/works/doi:THE_DOI (lists open copies). Never send personal details to any outside service. Keep your own scratch files in a folder of your own under the scratchpad, not in the repository.\n- Write your notes file early, after your first ten sources, and keep it up to date as you go, so that nothing is lost if you are stopped.\n- Write plain English in short sentences. No hype. Say what you could not find or open.\n\nWHAT ROUND TWO HAS LEARNED SO FAR (25 December 2026)\n- \"The phone watches and tells you\" is taken. Since 18 December 2026 ChatGPT (GPT-Live-1.2) watches live video or a shared phone screen and speaks first, for paying users. Doubao has done it free in China since 5 August 2026. Tiny apps (Pan AI, BuildMog, Ohmlet) do the propped-phone version and have 0 to 4 ratings.\n- \"From the receipts in your email\" is taken. Meta's Muse (more than 10 million users) and OpenAI's dots read a person's inbox unasked and act on it, for example to get a refund.\n- A lit walking route is shipped inside large map apps (Yandex, Amap, Citymapper, NAVITIME, KakaoMap); stand-alone apps died or stayed tiny.\n- Feedback on how you come across exists (Larkin and a dozen small apps) and is almost unused; Microsoft and Amazon withdrew theirs. Apple held Siri Recap and Live Rewind back from public release on 14 December 2026 and says they will come later (delayed, not dropped).\n- Warnings before a button mostly do not change what people do (an EU trial with 7,430 people; 0 of 10 experiments with summary pages). What works is comparing with an independent fact, or an easy undo.\n- Wherever the idea is \"an app that does X with a language model\", between 5 and 40 tiny apps already exist with 0 to 5 ratings. That now holds for apps that measure with the phone's sensors too.\n- \"Can You Tell?\" (the phone runs an honest blind taste test on you) exists: an app guides one person through it (0 ratings), a turntable for one person sells for 80 dollars, and a machine was patented in March 2026.\n- \"You used to\" (what dropped out of your life, from your photographs): the half about friends exists (\"who fell off this year\" in a recap app; Facebook tried it in 2009 to complaints). The half about activities and places was not found as a product, but a kit for app makers has labelled photo-library activities \"lapsed\" since November 2026. The strongest objection: people already know what they stopped, and why.\n- \"Since when?\" (earlier accidental views of one spot in your own photographs) was not found anywhere, but a worrying spot is seldom visible in old photographs, so the first try usually fails.\n- A candidate can also fail on plain grounds: the free, old way is good enough (three cups and a pen), or the person already knows the answer.\n- \"What Was That?\" (press a button after a bang, a siren or a helicopter and get the likeliest cause) exists in pieces that people use: Sirene and the P2000 pager apps in the Netherlands, Kaji Doko Sokuhou in Japan, Citizen in the United States.\n- \"Does this match what I already said?\" was not found in its exact form, but only narrowly: since 14 December 2026 Google's free Gemini agent nudges unasked when two of your own facts clash, after the booking and not on the page.\n- Two hunters went through 134 dead or unused products for the \"tried but failed\" group and handed back none under a strict test. Their pattern: when the change is an ability of the phone, the phone maker ships the obvious use itself; when it is a rule, the regulated company or the state provides the fix; when it is a lower price, 5 to 40 tiny apps appear within months and stay unused.\n- An agent that plans or thinks for a long time without writing anything loses everything if it is stopped. Start searching at once and keep your notes file current.\n\nWHAT THE FOURTH BATCH FOUND (26 December 2026). Do not hand any of these back.\n- \"Straight Answer\" (your phone tells you which of your own questions was not answered) exists: Contio (July 2026), Stand (Japan, November 2026), Cluinn, and Facilitator in Microsoft Teams.\n- \"You used to\" fell: KISEKI (open source, August 2026) and Magnets (China, December 2026) name the places and interests that dropped out of a person's life, from the photo library.\n- \"The television goes quiet by itself when the adverts start\": AdHush (Android, August 2026, 5 stars) and about 25 other 2026 projects do it, unused. The loved versions (ReplayTV, AutoHop, TiVo SkipMode) skipped adverts in recordings.\n- Four near misses were judged against the brief's own words and did not pass: a grade for fake reviews (nothing is different now, and Amazon's data is more closed), \"what did they just say?\" (Apple announced Live Rewind; people can ask again), \"is my price different?\" (the check rarely finds anything on open pages), and one enquiry for a lost thing (Gemini rings businesses free since November 2026; a rare need).\n- Standing, but only in narrow forms: \"Since when?\" (one feature of your face across your own old photographs), \"Did You Miss It?\" (a hidden test of your own notifications), \"What You Told Sam\" (your own past advice to a friend, from your real messages; diary versions exist and are unused), \"Nine Seconds of Dad\" (how much of a person's voice you hold), \"Walk me back\" (the detective's memory interview as a voice for ordinary people).\n- Also checked and rejected by the hunters: music that follows your steps, shoes or clothes that fit, one tap for privacy settings, walking towards a sound, a podcast that pauses at a hard junction, a fraud look-up of account numbers, restaurants ranked by where people go back, seconds left on the red light, the last train home, every dish ready at once, will it fit through the door, a pilot's briefing of what is different today, trained seeing by fast picture drills.\n- A pattern across four hunters (about 285 products): things that work in one place stayed there because the state supplies them, a giant holds the data, or the seller must agree. What travels is technique, not data.\n- WEB SEARCH IS RATIONED. All researchers in this run share about 1,000 web searches, and in the last run they ran out. Use at most 40 web searches yourself. Do everything else with direct searches by script (Apple's search interface, GitHub's API, Hacker News, OpenAlex, PubMed, arXiv's API, pages fetched with curl), and keep web searches for what only they can find.\n"

const DEEP = []

const STANDING = [
  {
    "key": "walk-me-back-2",
    "name": "Walk me back (the detective's memory interview, for everyday forgetting)",
    "group": "never done",
    "what": "You have half forgotten something from ordinary life: where you put the passport, what the doctor said, who that man was, what your father said that day. A voice that both speaks and listens leads you back into the moment by the method detectives use with witnesses (go back to the place, say everything, never guess, open questions only, built from what you just said), and more of it comes back. It is for any half-forgotten thing in everyday life, not for a crime, a complaint at work, tracing contacts or writing a memoir.",
    "found": "THIS IS THE SECOND FRESH CHECK. A hunter proposed it and a first fresh check has been made, but that check ran out of web searches after 11, all in English. It found that the method HAS reached ordinary people before: Spot (a chatbot for reporting incidents at work, since 2018, now also by voice line), iWitnessed (a free phone app for crimes and accidents, 2018, abandoned in 2020, 24 ratings), the paper Self-Administered Interview (2009), CogTracer (Covid contacts, 2020) and a web tool with spoken instructions (VMAT, 2023). For everyday forgetting it found only: 'What Was It Again?' (September 2026, fixed open questions, no voice, 0 ratings), MemoCue (a research model, July 2025), retrace-app on GitHub (November 2026, 0 stars, unread), RememberMe and Iloomi (life-story apps), and a hypnosis recording for lost objects. Its verdict: stands only in the narrow everyday form, 4 out of 10 that it is new. YOUR JOB is to go where both searches were thin, and nowhere else: (1) the store of custom versions of ChatGPT, and shared prompts and 'gems' for Gemini, under names like memory jogger, retrace my steps, find my lost item, cognitive interview; (2) what Apple, Google, Samsung, Microsoft, Meta, OpenAI, Amazon, ByteDance, Xiaomi and Huawei shipped or announced since July 2026 for recalling something forgotten or finding a lost thing by questions; (3) the open web and the app stores in Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Hindi and Russian, using everyday phrases ('help me remember', 'where did I put it', 'retrace my steps') and the forensic names (cognitive interview, self-administered interview, context reinstatement); (4) Google Play, Alexa skills, and the Chrome, Firefox and Edge add-on stores; (5) Reddit, X and Hacker News for people who already use a voice assistant this way, with what they report; (6) the claims of US 11,133,099, US 2021/0349686 and US 11,366,634 and anything they cite; (7) open retrace-app on GitHub by its raw files if the page refuses. Also answer two questions with evidence if you can find any: has anyone tested this method on lost objects or everyday forgetting, and what does a general voice assistant do today when a person says only 'I can't remember where I put my keys, help me remember'.",
    "notes": "round-two/research/hunters/one-place-only.md (the hunter) and round-two/research/prove/one-place-only-1.md (the first fresh check)"
  },
  {
    "key": "what-you-told-sam-2",
    "name": "What You Told Sam",
    "group": "never done",
    "what": "You are stuck on a trouble of your own. The app looks through the real messages you once sent to a real friend, finds a time when you helped that friend with the same kind of trouble, and shows you your own words, word for word, with the date and with what your friend wrote back later, so that you see how it turned out. It never writes new advice. It runs on the person's own device from one exported or shared chat.",
    "found": "THIS IS THE SECOND FRESH CHECK. A first hard search (87 sources, twelve languages) found nothing that does this, and a first fresh check agreed, but that check ran out of web searches after 17. It found that the experience already exists from a DIARY: Echo - Ask Your Past Self (China August 2026, US October 2026) and Offscript (September 2026) show your own old entries word for word when the same trouble returns, with 0 or 1 ratings; Dear Alex (open source, November 2026) and Take Your Own Advice (2022) hand back advice you typed to an invented friend; Relive (November 2026) shows real words from an imported chat but is not matched to a trouble; Pratibmb and Past Me let you talk to a machine copy of your past self; several open-source tools search your own chats by meaning (imessage-rag, yaad, whatsapp-rag). Its verdict: stands only in a narrow form (only the source of the words is new), 5 out of 10 that it is new. YOUR JOB is to go where both searches were thin, and nowhere else: (1) patents (Google Patents, Espacenet, WIPO Patentscope), reading the claims of anything close; (2) Google Play, by web search and by any direct route you can find; (3) the Chrome, Firefox and Edge add-on stores, including add-ons for WhatsApp Web, Telegram Web and Messenger; (4) the open web in German, French, Spanish, Portuguese, Hindi, Russian, Korean and Japanese; (5) Samsung, Microsoft, Amazon, Meta, ByteDance, Xiaomi, Huawei, Tencent (WeChat), Kakao, LINE and Naver since July 2026: any feature that brings back your own past words or advice from your chats; (6) X, Xiaohongshu, Reddit and Hacker News for people who already do this by hand with an exported chat and an assistant, and what they report; (7) hackathon sites (Devpost and the like) and the store of custom versions of ChatGPT. Also look for any study, of any size, that tests rereading advice a person really gave to someone else.",
    "notes": "round-two/research/candidates/what-you-told-sam.md (the first search) and round-two/research/prove/what-you-told-sam.md (the first fresh check)"
  }
]

const NEARMISS = []

const HUNTERS = [
  {
    "key": "died-abroad",
    "title": "Died outside the English-speaking world",
    "lens": "Start from consumer software and services that died, were withdrawn or stayed tiny in Japan, Korea, China, Taiwan, India, Indonesia, Brazil, Mexico, Germany, France, Italy, Spain, Russia, Turkey, Poland and the Nordic countries, and find them through sources in those languages. Useful wordings and places: lists and news of closed services (in Japanese 'sabisu shuryo', in Korean 'seobiseu jongnyo', in Chinese 'tingzhi yunying' and 'xiaxian', in German 'eingestellt', in French 'fermeture du service', in Portuguese 'encerrado', each in its own script), founders' farewell posts, 'whatever happened to' articles, local technology press (for example ITmedia, Gigazine, 36Kr, Huxiu, Platum, t3n, Frandroid, Tecnoblog, YourStory), and old national app-store charts. Prefer things that had many users or strong affection when they stopped, and that stopped for a reason other than lack of demand: the maker was bought, costs were too high, a platform or a rule cut it off, or the maker changed direction. The earlier hunters worked mostly from English sources, so this ground is fresh. For each, find what people there use now, and how much.",
    "extra": ""
  },
  {
    "key": "wanted-and-let-down",
    "title": "Wanted by many, and let down",
    "lens": "Start from evidence that many ordinary people wanted a thing, and then find out why they did not get it. (a) Crowdfunded software, or products led by software, with many backers that were delivered badly, late or never (Kickstarter, Indiegogo, Makuake, Campfire, Wadiz, Modian), where a phone people already own could now do the job with no new hardware. (b) Features that a large product removed although its users protested: petitions, long complaint threads, 'bring back' campaigns, and outside revivals that the platform then blocked, in maps, mail, photos, music, messaging, phones, televisions, cars and games. (c) Waiting lists and widely shared demos that never became a product. (d) Highly voted 'I wish there were an app that' threads (Reddit, Hacker News, Zhihu, Yahoo Chiebukuro, Naver Knowledge iN) where commenters name the apps that tried and say why they gave up. The number of backers, signatures or votes is your evidence of the need, so always give it. For each, find what people use now, and how much.",
    "extra": ""
  },
  {
    "key": "proven-in-research",
    "title": "Shown to work in research, never offered to ordinary people",
    "lens": "Start from procedures and prototypes that were tested on people and measurably helped (what people did, or how they performed, not what they said), and that no ordinary person can get today. Sources: human-computer interaction venues (CHI, UIST, UbiComp and IMWUT, CSCW, MobileHCI), psychology and behavioural science with a concrete procedure (memory, perception, learning, attention, sleep, decisions, resisting persuasion, calming down), ergonomics, and the training methods of professions (aviation, medicine, the military, sport, music, interpreting, police work, negotiation). Good signs: a meta-analysis or several replications; a version that people followed alone and that worked as well as the expert-led one; the only public version was tied to one purpose, one country or one institution. One example was already found by this route, so do not hand it back: the cognitive interview (the detective's memory interview). Look for others of that kind: procedures that a phone with speech, a camera and a language model could now lead one person through alone, for a need that most people have. Test hard whether a general assistant already does it when simply asked, and whether small unused apps already do it. Use OpenAlex, PubMed and arXiv by script for the studies.",
    "extra": "\nFOR THIS WAY IN THE CANDIDATES ARE OF A SECOND KIND: \"never done for ordinary people\". If a procedure was shown to work in studies, or is in daily use in one profession, and nobody has ever offered it to ordinary people, it may belong in the project's \"never done\" group. Then tests 1, 3 and 4 change. Test 1: show that it works, with the studies: the sample, and whether they measured what people did or what they said. Open the main study and read it in full. Test 3: say why it never reached ordinary people (it needed a trained person, special equipment, an institution, or nobody thought of it) and whether that reason still holds. Test 4: you are the first searcher, so run the limited searches yourself, in at least five countries, before you hand it back, and report anything close. Mark each candidate with its group. A spin-off product that was offered to the public and died makes it \"tried but failed\" instead.\n"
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

const HUNT_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    sources_read: { type: 'integer' },
    considered_count: { type: 'integer' },
    candidates: { type: 'array', items: { type: 'object', properties: {
      name: { type: 'string' },
      group: { type: 'string', enum: ['tried but failed', 'never done for ordinary people'] },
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


const deepPrompt = c => `${COMMON}
YOUR TASK: THE DEEP SEARCH ON ONE CANDIDATE
Candidate: ${c.name}
What it is: ${c.what}
Working guess about its group: never done. Your job is to test that guess, not to defend it. If the product exists, say so plainly; that is a useful result.
What the project already knows: ${c.known}
${c.quick}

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

const NEVER_TEXT = `You are the prosecutor. The first researcher looked hard and says nobody has built this. The brief says: "Then have a fresh agent try to prove it exists. If it finds one, move the candidate to the other group or drop it." You are that fresh agent. Prove the first researcher wrong if you can: find a product, a feature inside a large product, a browser extension, an open-source project, a patent or a research prototype that does the same thing, or so nearly the same that an ordinary person would call it the same thing.`

const FAILED_TEXT = `The first researcher says: people built this, it died or almost nobody uses it, the need is real, and something is different now. The brief says: "name who tried, when, what happened and why it failed, with evidence. Then say what is different now. If nothing is different, it does not make the list." Check each claim against sources you open yourself: (a) each attempt: did it exist, when, what happened, and why did it stop, in the makers' own words where they exist; (b) the need: re-open the main evidence; (c) what is different now: is it true, is it dated, and does it really remove the reason for the earlier failure; (d) search hard for a product that already uses what is different now, and report how much it is used; (e) whether a large company ships it or has announced it.`

const checkPrompt = t => `${COMMON}
YOUR TASK: A FRESH PAIR OF EYES TRIES TO KNOCK ONE CANDIDATE DOWN
Candidate: ${t.name}
Group claimed: ${t.group}
What it is: ${t.what}
What the first researcher concluded: ${t.found}
The first researcher's notes: ${t.notes}

${t.group === 'never done' ? NEVER_TEXT : FAILED_TEXT}

HOW
1. Read the first researcher's notes file first, mainly to see WHERE they looked and which wordings they used, so that you look elsewhere and word things differently. Do not take their conclusion on trust.
2. Write down in your notes ten different ways that an ordinary person, a developer, a researcher and a patent lawyer would each name this thing, in at least six languages (include Chinese, Japanese and Korean).
3. Run the limited searches listed in the rules with those wordings. App stores: at least eight countries, by script, reading descriptions and rating counts. Also Google Play, GitHub (repositories, and the text of their descriptions), the Chrome Web Store, Firefox and Edge add-ons, Hacker News, Product Hunt, Reddit and X by web search, patents (Google Patents, Espacenet or WIPO Patentscope: read the claims of anything close) and papers (Google Scholar, arXiv, ACM, IEEE).
4. Go where the first search was thin. If it was thin on China, Japan, Korea or India, search app names and descriptions in those languages (for China also WeChat mini-programs, Xiaohongshu and the Huawei and Xiaomi stores, by web search).
5. Check the large assistants and phone makers for the last six months, including test versions and announcements: Apple, Google, Samsung, Microsoft, Meta, OpenAI, Amazon, ByteDance, Xiaomi, Huawei. Also look for the thing hidden as a setting or a small feature inside a large app that has another purpose.
6. Re-open the two or three sources that the candidate's case rests on most (they are in the notes). For each, say what the notes claim and what the source says. If it is a study, say what it measured: what people did, or what they said or predicted.
7. For every near match, open its own page. Say exactly what it does, give its closeness from 1 to 10 (10 means the same thing), how it differs, and the evidence of use.
About 60 to 90 searches and page reads. Stop early only if you find the same thing in use.

Write your notes as you go to round-two/research/prove/${t.key}.md (create the folder if it is missing): the wordings, the limited searches you ran and what each found, every near match with its link, the sources you re-opened, and what you could not check. Then hand back the structured result. Give your verdict plainly. "Stands" needs you to have looked hard and found nothing that is the same.`

const judgePrompt = n => `${COMMON}
YOUR TASK: JUDGE ONE NEAR MISS FOR THE "TRIED BUT FAILED" GROUP, AGAINST THE BRIEF'S OWN WORDS
Two hunters went through 134 dead or unused products and handed back no candidate. They used a strict test of the project's own making (the "trap check": if the version that is "different now" already exists, the candidate fails). The brief itself says: "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." And: "For each TRIED BUT FAILED candidate, name who tried, when, what happened and why it failed, with evidence. Then say what is different now. If nothing is different, it does not make the list." The bar also applies: useful to the vast majority of people, fully valuable to one person alone, exciting, and not another to-do list, planner, tracker or reminder app.

The near miss: ${n.name}
What it is: ${n.what}
What the hunters found (read these parts of their notes first): ${n.pointers}

ESTABLISH, WITH EVIDENCE YOU OPEN YOURSELF
1. Who tried: every attempt you can find, in any country, with its maker, dates, what it did, how much it was used, what happened, and why it failed or stopped. The makers' own words are best. Do not rely on the hunters' memory: several of their dates are marked "reported".
2. Is the need real and wide? Bring figures, and read at least one study in full (say what it measured: what people did, or what they said). If the need is narrow or comes rarely, say so.
3. What is different now, exactly: a named ability, rule, price, source of data or change in the world, with its date. Does it remove the reason the earlier attempts failed?
4. The versions on sale today that already use what is different: list each with its date, what it does and its use (ratings, installs, users). Then the key question. If they are little used, is that because people do not want this, or because of something a new product could do differently? Look for evidence that separates the two: how many people used the dead original at its peak, what users said when it closed, what reviews of the new ones complain about, whether the new ones can be found at all, whether they do the job well. Say plainly if you cannot tell.
5. Does a large company ship it, or has one announced it? If it is delayed, or limited to some devices or countries, say exactly where things stand today and what is left for anyone else.
6. Would a general assistant (ChatGPT, Gemini, Siri and the like) do it when simply asked? Find documentation or reports.
7. What would a person do with it on an ordinary day? How could it be built now for devices people already own, and what stands in the way, including law and store rules?
8. The best argument against it, not softened.
9. Your verdict under the brief's own words: passes; passes only in a narrower form (state the form); or does not pass (state which sentence of the brief it fails). Then your confidence from 1 to 10 that the need is real, that something is different, that people would use it, and that it can be built.
10. Questions particular to this near miss:${n.special}

About 70 to 110 searches and page reads. Use the limited searches in the rules for step 4.

Write your notes as you go to round-two/research/near-misses/${n.key}.md (create the folder if it is missing). Then hand back the structured result.`

const huntPrompt = h => `${COMMON}
YOUR TASK: FIND CANDIDATES FROM ONE WAY IN
The project is short of candidates, above all for the "tried but failed" group, where nothing has passed yet. Four earlier hunters went through about 285 dead or unused products. Read their short answers and their lists of rejected products first (the four files in round-two/research/hunters/: the-projects-own-list.md, what-changed.md, loved-and-killed.md and one-place-only.md), and do not spend time on anything they already checked.

Your way in: ${h.title}. ${h.lens}

START AT ONCE. Do not plan at length before your first search: your first tool call should come within a minute. By your fifteenth tool call your notes file must exist and hold your wide list. Update it at least every ten tool calls. If you are stopped, only the notes file survives.

WHAT QUALIFIES
For the "tried but failed" group the brief says: "people built it, and it died or almost nobody uses it, but the need is real", and "name who tried, when, what happened and why it failed, with evidence. Then say what is different now. If nothing is different, it does not make the list."
1. People built it: named attempts with dates, two or more if you can. It died, was withdrawn, or almost nobody uses it. Say what happened and WHY, with evidence. The makers' own words are best.
2. The need is real and wide: the vast majority of people have it. Bring figures. If the product had many users when it stopped, that is the best evidence of all: give the number.
3. Something specific is different now: a named ability, device feature, rule, price, source of data or change in the world, with its date, and it must remove the reason the earlier attempts failed. "Language models make it cheaper to build" alone is not enough.
4. The trap check. Search hard, with the limited searches in the rules, for products that already use what is different now. If such a product is on sale and well used, the need is met: drop the candidate. If a large company ships it or has announced it, drop it. If such products are on sale and little used, the candidate can pass only if you can say, with evidence, what they lack or get wrong that a new one would not; say plainly that this is its main weakness.
5. It is fully useful to one person alone, helps the same day without the person first keeping a record, is software for devices people already own, is exciting, and is not a to-do list, planner, tracker or reminder app.
6. A general assistant (ChatGPT, Gemini, Siri and the like) does not already do it when simply asked.
${h.extra}
HOW TO WORK
- Cast wide first: at least thirty products or practices that fit your way in, one line each, in your notes. Then choose the best six and search each properly. Most will fail; record why in a line.
- Do not hand back what the project has already searched and dropped (see the three outcome files).
- For each candidate you hand back: what a person would do with it on an ordinary day, how it could be built, and the best argument against it, not softened.
- About 80 to 120 searches and page reads.

Write your notes as you go to round-two/research/hunters/${h.key}.md (create the folder if it is missing). Then hand back the structured result, best candidates first, each marked with its group. Hand back at most two, best first. If none honestly passes, hand back none and say so: that is an acceptable answer.`

const MATCH = { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, kind: { type: 'string', description: 'product, dead product, feature of a large product, browser extension, open source, research prototype, patent or announced only' }, dates: { type: 'string' }, what_it_does: { type: 'string' }, closeness_1_to_10: { type: 'integer' }, how_it_differs: { type: 'string' }, use_evidence: { type: 'string' }, url: { type: 'string' }, tag: { type: 'string' } }, required: ['name', 'what_it_does', 'closeness_1_to_10', 'how_it_differs'] }

const CHECK_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    group_claimed: { type: 'string' },
    verdict: { type: 'string', enum: ['stands', 'stands only in a narrower form', 'falls: the same thing exists and is used', 'falls: the same thing exists with little use', 'falls: a large company ships or has announced it', 'falls: the facts do not hold', 'falls: nothing is different now'] },
    reason: { type: 'string' },
    narrower_form: { type: 'string' },
    matches: { type: 'array', items: MATCH },
    facts_checked: { type: 'array', items: { type: 'object', properties: { claim: { type: 'string' }, what_i_found: { type: 'string' }, holds: { type: 'string', enum: ['yes', 'partly', 'no', 'could not check'] }, url: { type: 'string' } }, required: ['claim', 'what_i_found', 'holds'] } },
    key_sources_reopened: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, what_the_notes_claim: { type: 'string' }, what_it_says: { type: 'string' }, measured_what_people_did_or_what_they_said: { type: 'string' }, read_in_full: { type: 'boolean' }, url: { type: 'string' } }, required: ['title', 'what_the_notes_claim', 'what_it_says'] } },
    wordings_used: { type: 'array', items: { type: 'string' } },
    limited_searches_run: { type: 'array', items: { type: 'string' } },
    languages: { type: 'array', items: { type: 'string' } },
    where_the_first_search_was_thin: { type: 'string' },
    assistants_checked: { type: 'string' },
    confidence_it_is_new_1_to_10: { type: 'integer' },
    could_not_check: { type: 'array', items: { type: 'string' } },
    sources_read: { type: 'integer' },
  },
  required: ['notes_file', 'verdict', 'reason', 'matches', 'facts_checked', 'limited_searches_run', 'assistants_checked'],
}

const JUDGE_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    name: { type: 'string' },
    group_it_belongs_in: { type: 'string', enum: ['tried but failed', 'never done', 'neither'] },
    two_sentences: { type: 'string', description: 'What it is, in two sentences a friend would understand' },
    who_needs_it: { type: 'string' },
    need_evidence: { type: 'array', items: EVID },
    studies_read_in_full: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, sample: { type: 'string' }, what_it_measured: { type: 'string' }, finding: { type: 'string' }, url: { type: 'string' } }, required: ['title', 'what_it_measured', 'finding'] } },
    attempts: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, country: { type: 'string' }, dates: { type: 'string' }, what_it_did: { type: 'string' }, use_at_its_peak: { type: 'string' }, what_happened: { type: 'string' }, why_it_failed: { type: 'string' }, makers_own_words: { type: 'string' }, url: { type: 'string' }, tag: { type: 'string' } }, required: ['name', 'dates', 'what_happened', 'why_it_failed'] } },
    why_it_failed_overall: { type: 'string' },
    what_is_different_now: { type: 'string' },
    different_now_evidence: { type: 'array', items: EVID },
    versions_on_sale_now: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, since: { type: 'string' }, what_it_does: { type: 'string' }, use_evidence: { type: 'string' }, url: { type: 'string' }, tag: { type: 'string' } }, required: ['name', 'what_it_does', 'use_evidence'] } },
    why_the_new_versions_are_little_used: { type: 'string' },
    large_company_status: { type: 'string' },
    general_assistant: { type: 'string' },
    ordinary_day: { type: 'string' },
    how_it_could_be_built: { type: 'string' },
    blockers: { type: 'array', items: { type: 'string' } },
    best_argument_against: { type: 'string' },
    verdict_under_the_brief: { type: 'string', enum: ['passes', 'passes only in a narrower form', 'does not pass'] },
    narrower_form: { type: 'string' },
    verdict_reason: { type: 'string' },
    confidence_need_is_real_1_to_10: { type: 'integer' },
    confidence_something_is_different_1_to_10: { type: 'integer' },
    confidence_people_would_use_1_to_10: { type: 'integer' },
    confidence_can_be_built_1_to_10: { type: 'integer' },
    languages_searched: { type: 'array', items: { type: 'string' } },
    could_not_find_or_open: { type: 'array', items: { type: 'string' } },
    sources_read: { type: 'integer' },
  },
  required: ['notes_file', 'name', 'group_it_belongs_in', 'two_sentences', 'who_needs_it', 'need_evidence', 'attempts', 'why_it_failed_overall', 'what_is_different_now', 'versions_on_sale_now', 'why_the_new_versions_are_little_used', 'large_company_status', 'general_assistant', 'ordinary_day', 'best_argument_against', 'verdict_under_the_brief', 'verdict_reason', 'confidence_need_is_real_1_to_10', 'confidence_something_is_different_1_to_10', 'confidence_people_would_use_1_to_10', 'confidence_can_be_built_1_to_10'],
}

const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('agent failed: ' + opts.label + ': ' + ((e && e.message) || e)); return null }
}
const run = (prompt, label, phase, schema) => safe(prompt, { label, phase, schema, effort: 'xhigh', model: 'opus' })

const deepSummary = d => `Verdict: ${d.verdict}. ${d.verdict_reason || ''} Closest things found: ${(d.closest_things || []).slice(0, 10).map(x => `${x.name} (${x.dates || 'no date'}; ${x.what_it_does || ''}; differs: ${x.how_it_differs || ''}; use: ${x.use_evidence || 'not stated'})`).join(' | ') || 'none'}. Why nobody has done it, or why it failed, in their words: ${d.why_not_done_or_why_failed || 'not stated'} What is different now, in their words: ${d.what_is_different_now || 'not stated'} Where they looked: ${(d.where_looked || []).join('; ')}. Scores they gave, out of 10: new ${d.confidence_new_1_to_10}, people would use it ${d.confidence_people_would_use_1_to_10}, can be built ${d.confidence_can_be_built_1_to_10}.`

const huntSummary = c => `Who needs it: ${c.who_needs_it || ''} Attempts: ${(c.attempts || []).map(a => `${a.name} (${a.dates}): ${a.what_happened}; why it failed: ${a.why_it_failed}`).join(' | ') || 'none named'}. Why it failed overall: ${c.why_it_failed_overall || ''} What is different now: ${c.what_is_different_now || ''} Trap check: ${c.trap_check || ''} (${c.different_now_version_already_exists || 'not stated'}). Best argument against, in the hunter's words: ${c.best_argument_against || ''}`

const deepJob = c => async () => {
  const d = await run(deepPrompt(c), 'deep ' + c.key, 'Hard search', DEEP_SCHEMA)
  let check = null
  if (d && /never done|research or demos|tried and failed/.test(d.verdict || '')) {
    const group = /tried and failed/.test(d.verdict) ? 'tried but failed' : 'never done'
    const what = c.what + (d.sharper_version ? " The sharpest form, in the first researcher's words: " + d.sharper_version : '')
    check = await run(checkPrompt({ key: c.key, name: c.name, group, what, found: deepSummary(d), notes: 'round-two/research/candidates/' + c.key + '.md' }), 'prove ' + c.key, 'Prove it exists', CHECK_SCHEMA)
  }
  return { kind: 'deep', key: c.key, name: c.name, deep: d, check }
}

const standingJob = t => async () => {
  const check = await run(checkPrompt(t), 'prove ' + t.key, 'Prove it exists', CHECK_SCHEMA)
  return { kind: 'standing', key: t.key, name: t.name, check }
}

const judgeJob = n => async () => {
  const judge = await run(judgePrompt(n), 'judge ' + n.key, 'Near misses', JUDGE_SCHEMA)
  return { kind: 'near miss', key: n.key, name: n.name, judge }
}

const huntJob = h => async () => {
  const r = await run(h.prompt || huntPrompt(h), 'hunt ' + h.key, 'Hunt', HUNT_SCHEMA)
  const cands = ((r && r.candidates) || []).slice(0, 1)
  if (r && (r.candidates || []).length > 1) log('hunt ' + h.key + ': ' + r.candidates.length + ' candidates handed back; only the first gets a fresh check in this run')
  const checks = await parallel(cands.map((cand, i) => () => run(checkPrompt({ key: h.key + '-' + (i + 1), name: cand.name, group: /never done/.test(cand.group || '') ? 'never done' : 'tried but failed', what: cand.two_sentences, found: huntSummary(cand), notes: 'round-two/research/hunters/' + h.key + '.md' }), 'check ' + h.key + ' ' + (i + 1), 'Prove it exists', CHECK_SCHEMA)))
  return { kind: 'hunt', key: h.key, name: h.title, result: r, checks }
}

const RESCREEN = { key: 'second-reading', title: 'A second reading of earlier rejections', prompt: COMMON + "\nYOUR TASK: READ FOUR HUNTERS' REJECTIONS AGAIN, AGAINST THE BRIEF'S OWN WORDS\nFour hunters went through about 285 dead or unused products for the \"tried but failed\" group. They handed back one candidate, and it fell. They worked under a six-point test that was stricter than the brief. The four near misses they named were judged again against the brief's own words and did not pass (round-two/research/near-misses/*.md). Nobody has yet gone back over the rest of what they rejected. That is your job.\n\nThe brief's own words for this group: \"TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real.\" \"For each TRIED BUT FAILED candidate, name who tried, when, what happened and why it failed, with evidence. Then say what is different now. If nothing is different, it does not make the list.\" And for all candidates: \"Broadly useful still applies: the vast majority of people, and fully valuable to one person alone. It should also be exciting. Leave out another to-do list, planner, tracker or reminder app unless it does something truly new.\" \"Do not pad.\"\n\nNote what the brief does NOT say. It does not say that a candidate fails because small unused copies already exist: \"almost nobody uses it\" is part of the definition of the group. It does not say that the need must arise every day. Lesson 4 still applies: little use after YEARS is a sign of weak demand unless shown otherwise, while a copy that is a few months old and unknown is weak evidence either way. A candidate does fail if a large company ships it or the replacement is well used (then the need is met), if nothing is different now, if the thing that is different does not remove the reason for the failure, or if a general assistant already does it when simply asked.\n\nSTART AT ONCE. By your fifteenth tool call your notes file must exist. Update it at least every ten tool calls. If you are stopped, only the notes file survives.\n\nHOW\n1. Read in full: round-two/research/hunters/the-projects-own-list.md, what-changed.md, loved-and-killed.md and one-place-only.md; the parts about \"tried but failed\" in the three outcome files; and the four files in round-two/research/near-misses/. Also skim round-two/research/candidates/ and round-two/research/quick-checks/ for ideas that were dropped as \"exists with little use\": by its history each of those may belong in this group.\n2. In your notes, list every rejected product or idea in one line: what it was, why it was rejected, and whether that reason is one the brief itself gives (mark B) or one that only the stricter test gave (mark S).\n3. Take the items marked S, and any marked B where you doubt the facts. Rank them by how well they meet the brief's words. Take the best eight.\n4. For each of the eight, check the facts its case rests on with your own searches, about ten each: the attempts and why they ended (the makers' own words are best), the evidence of the need, what is different now and whether it removes the cause of the failure, whether a large company ships it, and how much the newest versions are used and how old they are.\n5. Hand back at most two candidates that you would defend to a sceptic, best first, with everything the result form asks, each marked \"tried but failed\". State the weakest point of each plainly. If none passes, hand back none: that is an acceptable answer and a useful one. Under \"rejected\", give the other items you looked at closely, each with the sentence of the brief that it fails.\nAbout 70 to 100 searches and page reads.\n\nWrite your notes as you go to round-two/research/hunters/second-reading.md. Then hand back the structured result." }
const out = await parallel([...HUNTERS.map(huntJob), huntJob(RESCREEN), ...STANDING.map(standingJob)])
return out.filter(Boolean)
