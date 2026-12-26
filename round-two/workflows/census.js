export const meta = {
  name: 'census',
  description: 'Wave one of the exhaustive pass: registers of dead products and of wishes, each read row by row by one researcher',
  phases: [{ title: 'Census', detail: 'one register per researcher, triaged row by row, best rows dug into', model: 'opus' }],
}

const PART = (typeof args !== 'undefined' && args && args.part) || 'all'

const HEAD = `You are one of about thirty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

THE PROJECT
A person asked for ideas for software that would be broadly useful: valuable to the vast majority of people, fully valuable to one person alone (no friends, community or marketplace has to join), and exciting. Not another to-do list, planner, tracker or reminder. The person wants two groups of candidates, in these words:
- "NEVER DONE: you searched hard and found no product, past or present, that does it."
- "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." And: "For each TRIED BUT FAILED candidate, name who tried, when, what happened and why it failed, with evidence. Then say what is different now. If nothing is different, it does not make the list."
An earlier search found almost nothing. An audit showed why: it judged about 340 dead products that researchers happened to remember, opened no register of dead products, no crowdfunding page, no old catalogue and almost no place where people say what they wish for. Your job repairs that. You take ONE register and go through it row by row.

YOUR REGISTER
`

const DEAD = `

HOW TO WORK
1. Get the register as data, as completely as you can: a list page, a category, a dataset, or a public interface that answers queries. If the first source refuses, use the others named above, then search for a mirror or a copy. Never hammer a site that refuses and never try to get round a block: write it under could_not_open and move on.
2. Triage every row from what the register itself says, with no search per row. Write one line per row in your ledger file: name | years | what it did, in about eight words | code. Codes:
   B = for businesses, developers or one trade, not ordinary people
   P = worthless unless other people join (network, marketplace, community)
   L = lives on: something with many users does the same job today
   A = a general assistant or the phone itself now does it when simply asked
   U = unwanted: little use even while it lived
   T = another list, planner, tracker or reminder
   N = narrow: only a small group ever needs it
   G = a game, a catalogue of media, or pure content with nothing to revive
   K = KEEP: ordinary people used it or loved it, one person alone got the value, the need is common, and it died for a reason other than people not wanting it
   Write K? when unsure and look closer later. If the register has thousands of rows, triage at least the 400 with the most users, ratings, backers or press, and say how you chose them.
3. Take your eight or so best K rows and dig. For each: who made it and when. How many people used it and what they said, with numbers, reviews, and what people wrote when it closed. Exactly why it died, in the maker's own words where you can find them. What does the same job today and how much that is used: look in the Apple and Google stores, GitHub and the browser add-on stores, and ask whether an assistant does it when simply asked. And WHAT IS DIFFERENT NOW: the specific change since its death that removes the specific cause of death. Kinds of change: speech, language and vision models that run on the phone at no cost per use and keep the data private. Work once done by paid people that a model now does. New abilities of phones, watches and earphones in the 2025 and 2026 systems. Sensors nearly everyone now carries. New rules that open data. A platform's death that orphaned its users. A cost that fell a hundredfold. Check any claim about a new ability on the web, because memory is not reliable for anything after 2024.
4. Hand back at most four candidates, best first. Fewer is fine, and none is an honest answer.

HOW TO JUDGE
- A living copy with FEW users does not disqualify a candidate: "almost nobody uses it" is this group's own definition, and it belongs in the story. But then show the need is real in another way (the dead product's own use, surveys, what people do by hand), because a thing that exists and is ignored for years usually means people do not want it.
- A living copy with MANY users does disqualify: then it is done, not failed. The exception is when the living thing does only part, and the lost part is what people loved.
- "Nothing is different now" disqualifies. So does a difference that does not touch the cause of death.
- Prefer benefit on the same day, with no record to keep up and nobody else to persuade.
- A product that died with its platform, its owner or its funding while people still used it is the best kind of find.
- If a row makes you think of something that nobody ever built, note it in one line under never_done_leads (at most three).
`

const WISH = `

HOW TO WORK
1. Get the register as data, as completely as you can: listings sorted by votes or views, a public interface that answers queries, a dataset. If the first source refuses, use the others named above, then search for a mirror or a copy. Never hammer a site that refuses and never try to get round a block: write it under could_not_open and move on.
2. Triage every row from what the register itself says. Write one line per row in your ledger file: the wish or the thing, in about ten words | how many people (votes, views, citations) | code. Codes:
   B = for businesses, developers or one trade, not ordinary people
   P = worthless unless other people join
   L = a product with many users already does it
   A = a general assistant or the phone itself now does it when simply asked
   U = one voice only, no sign that others want it
   T = another list, planner, tracker or reminder
   N = narrow: only a small group ever needs it
   G = a game, a catalogue of media, or pure content
   K = KEEP: many ordinary people want it, one person alone would get the value, and you cannot name a well-used product that does it
   Triage at least 300 rows, the most voted, viewed or cited first, and say how you chose them.
3. Take your eight or so best K rows and dig. For each: the evidence that people want it, in their words, with numbers. What exists or was tried: search the Apple and Google stores, GitHub, the browser add-on stores, patents and research, in at least three languages, and ask whether an assistant does it when simply asked. If something exists or existed, who made it, when, how much it is or was used, and why it failed. If nothing exists, why not: a missing idea, technology that was not ready, or a good reason not to. And why it could work now: check any claim about a new ability on the web, because memory is not reliable for anything after 2024.
4. Hand back at most four candidates, best first, each marked "never done" or "tried but failed". Fewer is fine, and none is an honest answer.

HOW TO JUDGE
- Never done means you looked hard and found nothing, past or present. A tiny unused project that does the same thing moves the candidate to "tried but failed", where it must also pass "what is different now".
- A living product with MANY users that does it disqualifies the candidate, unless it does only part and the missing part is what people ask for.
- In late 2026 almost any "app that does X with a language model" already exists several times over with no users. Be suspicious of those, and prefer wishes that need something a chat window cannot give: a sensor, a moment, a place, the person's own old material, another app's sound or screen, a device other than the phone.
- Prefer benefit on the same day, with no record to keep up and nobody else to persuade.
`

const TAIL = `
For every candidate write the best argument against it, and be hard on your own favourites.
Tag every factual claim in your notes: verified (you opened the source and it says so), reported (a secondary source says so), inference (your own reasoning).

HOUSE RULES
- Write exactly two new files and touch no other: your ledger, round-two/research/census/KEY-ledger.md, and your notes, round-two/research/census/KEY.md (what you got and from where, how you chose rows, the candidates in full with sources, near misses, what you could not open). Start both by your fifteenth tool call and add to them as you go, so nothing is lost if you are stopped.
- Log every page you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most 35 for you. Opening pages whose addresses you already have is not rationed. Search in the register's own language where it has one.
- Stop and hand back after about seventy tool calls, with whatever you have. Report your counts honestly, including rows you did not reach.
`

const CAND = {
  type: 'object',
  properties: {
    group: { type: 'string', enum: ['tried but failed', 'never done'] },
    name: { type: 'string' },
    what_it_is: { type: 'string', description: 'two sentences a friend would understand' },
    need_evidence: { type: 'string', description: 'who needs it and the evidence, with numbers; how much the dead product was used or how many asked' },
    history: { type: 'string', description: 'who tried, when, what happened, why it failed, with evidence. Or: nothing found, and where you looked' },
    exists_today: { type: 'string', description: 'what does the same job today and how much it is used' },
    different_now: { type: 'string', description: 'the specific change that removes the cause of death, or why nobody has done it and why it could work now' },
    ordinary_day: { type: 'string', description: 'what a person would do with it on an ordinary day' },
    argument_against: { type: 'string' },
    score_need_is_real: { type: 'integer', description: '1 to 10' },
    score_new_or_different_now: { type: 'integer', description: '1 to 10' },
    score_people_would_use: { type: 'integer', description: '1 to 10' },
    score_can_be_built: { type: 'integer', description: '1 to 10' },
    sources: { type: 'array', items: { type: 'string' }, description: 'up to six addresses that carry the story' },
  },
  required: ['group', 'name', 'what_it_is', 'need_evidence', 'history', 'exists_today', 'different_now', 'argument_against', 'score_people_would_use'],
}

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    ledger_file: { type: 'string' },
    register_obtained: { type: 'string', description: 'what you actually got, from where, and how complete it is' },
    rows_triaged: { type: 'integer' },
    rows_kept: { type: 'integer' },
    code_counts: { type: 'string', description: 'for example: B 120, P 40, L 60, A 12, U 30, T 9, N 14, G 20, K 11' },
    candidates: { type: 'array', items: CAND, description: 'at most four, best first; empty if none passes' },
    near_misses: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, why_close: { type: 'string' }, why_not: { type: 'string' } }, required: ['name', 'why_not'] }, description: 'at most eight' },
    never_done_leads: { type: 'array', items: { type: 'string' }, description: 'at most three one-line ideas that nobody seems to have built' },
    could_not_open: { type: 'array', items: { type: 'string' }, description: 'each site or dataset that refused, and what happened' },
    languages_used: { type: 'string' },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'ledger_file', 'register_obtained', 'rows_triaged', 'candidates'],
}

const JOBS = [
  // part a: the large companies, the general registers, start-ups, prizes, crowdfunding, old phones
  { key: 'google', part: 'a', mode: 'dead', slice: `Everything Google closed. Sources: the "Killed by Google" list (its data file is in the GitHub project codyogden/killedbygoogle), Wikipedia's list of Google products that were discontinued, the Google Labs experiments of 2002 to 2011, and the Area 120 projects. About 300 rows or more: give every one a code.` },
  { key: 'microsoft', part: 'a', mode: 'dead', slice: `Everything Microsoft closed. Sources: the "Killed by Microsoft" list, Wikipedia's lists of Microsoft software and of discontinued Microsoft products, the MSN and Windows Live services, Microsoft Garage projects, the Microsoft Home line, and features removed from Windows and Office.` },
  { key: 'apple-amazon', part: 'a', mode: 'dead', slice: `Everything Apple and Amazon closed. Apple: discontinued applications, services and features of iOS, macOS and iCloud (Wikipedia lists, "features removed" articles). Amazon: discontinued devices, apps and services, and Alexa features that were withdrawn (Halo, Echo Look, Spark, Dash and the rest; there are "Amazon graveyard" lists).` },
  { key: 'meta-yahoo-others', part: 'a', mode: 'dead', slice: `What the other large consumer companies closed. Meta and Facebook (discontinued apps and features, the Creative Labs and NPE apps), Yahoo (Wikipedia's list of Yahoo-owned sites and services, the closed ones), AOL, Twitter and X, Snap, Dropbox, Mozilla, Samsung, Sony, Nokia, Adobe and Evernote side products.` },
  { key: 'wiki-early', part: 'a', mode: 'dead', slice: `Wikipedia and Wikidata as a register of websites, apps and consumer software that closed between 1995 and 2012. Sources: the categories "Internet properties disestablished in" each year, "Defunct websites", "Discontinued software", "Defunct social networking services" and their neighbours, and the Wikidata query service for software, websites and mobile apps that carry an end date. Triage by year.` },
  { key: 'wiki-late', part: 'a', mode: 'dead', slice: `Wikipedia and Wikidata as a register of websites, apps and consumer software that closed between 2013 and 2026. Sources: the categories "Internet properties disestablished in" each year, "Discontinued software", "Defunct mobile apps" and their neighbours, and the Wikidata query service for software, websites and mobile apps that carry an end date. Triage by year.` },
  { key: 'postmortems', part: 'a', mode: 'dead', slice: `Collections of start-up post-mortems, consumer products only. Sources: Failory's cemetery and interviews, the CB Insights collection of failure post-mortems, copies of autopsy.io, Loot Drop, lists called "startup graveyard", and makers' own farewell essays. The cause of death is stated here, which is what the earlier search lacked.` },
  { key: 'yc-acquired', part: 'a', mode: 'dead', slice: `Two registers. First, the Y Combinator company directory filtered to inactive consumer companies. Second, products that were shut down after being bought: Wikipedia's lists of acquisitions by Google, Apple, Meta, Twitter, Dropbox, Microsoft, Amazon and Yahoo, and the archive called "Our Incredible Journey". Products bought for their people and closed while users still wanted them are the target.` },
  { key: 'product-hunt', part: 'a', mode: 'dead', slice: `Product Hunt's most-upvoted consumer launches from 2014 to 2022 that are now dead. Sources: its yearly and monthly leaderboards, the Golden Kitty award lists, Hunted.space, and its public developer interface. Check for each well-voted consumer launch whether it still lives.` },
  { key: 'best-apps-early', part: 'a', mode: 'dead', slice: `Praised apps and sites of 2007 to 2014 that no longer exist. Sources: Apple's yearly "App Store Rewind" and "Best of" lists, Google Play's "best of" lists, TIME's yearly 50 best websites and best apps, the Webby and Crunchies winners, and yearly lists by Macworld, PC Magazine and Lifehacker. For each winner: alive or dead?` },
  { key: 'best-apps-late', part: 'a', mode: 'dead', slice: `Praised apps of 2015 to 2022 that no longer exist. Sources: Apple's yearly "Best of" and App Store Awards, the Apple Design Awards, Google Play's "Best of" and Google Play Awards, TIME's and Fast Company's yearly lists, the Webby winners. For each winner: alive or dead?` },
  { key: 'kickstarter', part: 'a', mode: 'dead', slice: `Kickstarter and Indiegogo: the most-backed projects of 2010 to 2023 in apps, software and web, and gadgets whose value was their software, that died or never shipped. Sources: public datasets of all projects (the Web Robots monthly collections, copies on Kaggle and GitHub), Kicktraq, the sites' own "most funded" pages, and lists of famous failures. Many backers show real wanting.` },
  { key: 'asia-crowdfunding', part: 'a', mode: 'dead', slice: `Crowdfunding in East Asia, in the languages: Makuake, Campfire, Readyfor and Greenfunding in Japan, Wadiz and Tumblbug in Korea, Zeczec and FlyingV in Taiwan, Modian and the JD and Taobao crowdfunding pages in China. The most-backed software, apps and software-led gadgets, and what became of them. Ideas unknown in the West are the target.` },
  { key: 'old-phones-1', part: 'a', mode: 'dead', slice: `Software for Palm OS, Pocket PC and Windows Mobile, Symbian, BlackBerry and Java phones, 1997 to 2010. Sources: award lists (Handango Champion awards, Palm Powered awards, Nokia and Symbian awards, BlackBerry App World top lists), best-seller lists of PalmGear and Handango, "essential apps" articles of the time, and surviving archives. Ideas that never crossed to today's phones are the target.` },
  { key: 'old-phones-2', part: 'a', mode: 'dead', slice: `Software of platforms that died after 2010: Windows Phone, webOS, Pebble (the Rebble archive of its store), Google Glass (Glassware), Firefox OS, Tizen, BlackBerry 10, MeeGo, and early Android Wear and Apple Watch apps that are gone. First-party apps, award winners and top lists.` },
  { key: 'pre-smartphone', part: 'a', mode: 'dead', slice: `Services from before smartphones. Japan's i-mode and EZweb, Minitel, teletext and Prestel or BTX, premium phone lines and dial-a-services, text and voice answer services (ChaCha, AQA 63336, KGB, GOOG-411, Jott, Tellme, Text 82ASK), WAP portals, pagers, and text-message services in Africa and India (Mxit, 2go, SMS GupShup). What did millions use that has no heir?` },
  // part b: browsers and desktops, gadgets, discs and consoles, bots, regions, wishes, prototypes, visions
  { key: 'browser-desktop', part: 'b', mode: 'dead', slice: `Old browser add-ons and desktop gadgets. Sources: the archive of legacy Firefox add-ons (about 19,000, searchable as "Classic Add-ons Archive"), lists of popular Chrome extensions and Chrome Apps that were removed, Opera widgets, the gadgets of Google Desktop, Windows Vista, Yahoo (Konfabulator) and the Mac Dashboard, and shareware classics among the editors' picks of Tucows, Download.com and ZDNet, 1996 to 2008.` },
  { key: 'gadgets', part: 'b', mode: 'dead', slice: `Dead gadgets whose value was their software. Chumby, Nabaztag and Karotz, Little Printer, Ambient Orb and Umbrella, Jibo, Kuri, Anki Cozmo and Vector, Narrative Clip, Zeo, Jawbone UP, Basis, Lytro, Google Glass, Amazon Halo and Echo Look, Sony Rolly, Livescribe, Humane AI Pin, Rabbit R1, and the yearly "failed gadgets" lists. Ask which of them a phone, watch or earphones that people already own could now do in software alone.` },
  { key: 'discs-consoles', part: 'b', mode: 'dead', slice: `Home software that was never an app. The CD-ROM era (Microsoft Home titles, Broderbund, Voyager, The Learning Company, reference and "lifestyle" titles), and software that was not a game on consoles and handhelds: Nintendo DS and Wii lifestyle and training titles, DSiWare and WiiWare, Kinect apps, PlayStation Home. Things ordinary people used at home that have no heir. Best-seller lists give the wanting.` },
  { key: 'bots-skills', part: 'b', mode: 'dead', slice: `Catalogues that died or withered with their platform: Alexa skills (by number of reviews), Google Assistant Actions (shut in 2023), Facebook Messenger bots of 2016 to 2018, Facebook canvas apps of 2007 to 2012, iGoogle gadgets, MySpace and Orkut apps, small services inside Kik, Telegram, LINE and WeChat, Cortana skills and Bixby capsules. Things people really used there that exist nowhere now.` },
  { key: 'japan', part: 'b', mode: 'dead', slice: `Japan, in Japanese. Services and apps that ended (サービス終了): Yahoo! Japan, LINE, NAVER Japan, mixi, DeNA, GREE, Docomo (i-concier, しゃべってコンシェル and others), au, SoftBank, Recruit, Rakuten, Sony, Nintendo, and the yearly "サービス終了 まとめ" lists of 2010 to 2026. Also Good Design Award apps that are gone.` },
  { key: 'korea', part: 'b', mode: 'dead', slice: `Korea, in Korean. Services and apps that ended (서비스 종료): Naver, Kakao, Daum, SK (Cyworld, NateOn), KT, Samsung's apps, and start-ups; yearly lists of closed services, 2010 to 2026.` },
  { key: 'china', part: 'b', mode: 'dead', slice: `China, in Chinese. Products that stopped (停止运营, 下线, 关停): Tencent, Baidu, Alibaba, NetEase, ByteDance, Xiaomi, Sohu, Sina, Renren, Fetion, Kaixin001; the yearly lists of closed products; and the dead-company database of IT桔子 (死亡公司), consumer products only.` },
  { key: 'india-sea', part: 'b', mode: 'dead', slice: `India and South-East Asia, in English and where you can in Hindi, Indonesian, Vietnamese, Thai and Tagalog. Consumer apps and services that closed (Hike, Koo, the India-only apps of Google and others, side apps of Flipkart, Paytm, Jio, Grab, Gojek, Zalo), and local lists of dead start-ups (Inc42, YourStory, Tech in Asia, DailySocial). Also telecom services people paid for that ended.` },
  { key: 'europe', part: 'b', mode: 'dead', slice: `Europe, in German, French, Spanish, Italian, Dutch, Polish, the Nordic languages and Russian. Consumer services and apps that closed (StudiVZ, Wer-kennt-wen, Skyrock, Tuenti, Hyves, Nasza Klasa, closures at Yandex and Mail.ru, and many smaller), discontinued apps of public broadcasters, post offices, railways and telecoms, national app prizes whose winners are gone, and local dead-start-up lists (Gründerszene, Maddyness and the like).` },
  { key: 'latam-mea', part: 'b', mode: 'dead', slice: `Latin America, the Middle East, Turkey and Africa, in Spanish, Portuguese, Arabic, Turkish, Persian and Hebrew. Consumer apps and services that closed (Orkut's Brazilian years, Fotolog, Taringa, Maktoob, Mxit, 2go and many smaller), local start-up post-mortems (Disrupt Africa, WeeTracker, Wamda, Contxto and the like), and telecom services people paid for that ended.` },
  { key: 'wishes-stackexchange', part: 'b', mode: 'wish', slice: `Questions that ask for software and never got a working answer. Sources: Stack Exchange's "Software Recommendations" site, then Super User, Ask Different and Android Enthusiasts, through the public Stack Exchange interface (api.stackexchange.com) or the public data dump. Sort by votes and views; keep questions from ordinary people with no accepted answer, or whose answers say "this does not exist".` },
  { key: 'wishes-reddit-hn', part: 'b', mode: 'wish', slice: `Threads where people say what they wish existed or what they miss. Hacker News through its public search interface (hn.algolia.com/api): "Ask HN" threads such as "what app do you wish existed", "what product do you miss", "what did a company kill that you still miss". Reddit threads of the same kinds (AskReddit, apps, androidapps, SomebodyMakeThis, AppIdeas, Lightbulb), through whichever of these answers: Reddit's own pages, public archives, search engines, or articles that quote the threads. Each highly voted comment is a row.` },
  { key: 'wishes-jp-kr', part: 'b', mode: 'wish', slice: `Japanese and Korean question sites, in the languages. Yahoo!知恵袋 and 教えて!goo ("こんなアプリありませんか", "アプリを探しています", "こういうサービスはありますか"), Naver 지식iN ("이런 어플 있나요", "이런 앱 없나요"), and app-request boards. Wishes that come up again and again with the answer "there is none".` },
  { key: 'wishes-zh', part: 'b', mode: 'wish', slice: `Chinese-language sites, in Chinese. Zhihu, V2EX, Douban groups, Xiaohongshu, Bilibili and Tieba: "有没有这样的app", "求一个app", "希望有一个软件", and the threads about apps people miss ("那些年我们怀念的app"). Wishes that come up again and again with the answer "there is none".` },
  { key: 'prototypes', part: 'b', mode: 'wish', slice: `Research prototypes that worked and never became products. Award-winning and most-cited systems papers of 2000 to 2022 at CHI, UIST, UbiComp or IMWUT, DIS and MobileHCI that were built for an ordinary person's daily life and tested with real people. Sources: OpenAlex, Semantic Scholar and DBLP through their public interfaces, best-paper lists, arXiv. Each paper is a row; the count of citations stands in for votes. Find out what became of each one you keep.` },
  { key: 'visions', part: 'b', mode: 'wish', slice: `Things imagined and never built. Concept videos (Apple's Knowledge Navigator of 1987, Sun's Starfire of 1994, AT&T's "You Will" of 1993, Microsoft's Productivity Future Vision series, Nokia Morph and others), devices and software in well-known science fiction (Technovelgy's timeline of inventions is a register), the best-rated ideas on Halfbakery, and "inventions wanted" and prize lists. Each imagined thing for one ordinary person's day is a row. Which still do not exist, although they could now?` },
]

const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('lost ' + opts.label + ': ' + (e && e.message)); return null }
}

phase('Census')
const jobs = JOBS.filter(j => PART === 'all' || j.part === PART)
log('part ' + PART + ': ' + jobs.length + ' registers')
const results = await parallel(jobs.map(j => () =>
  safe((HEAD + j.slice + (j.mode === 'wish' ? WISH : DEAD) + TAIL).split('KEY').join(j.key),
    { label: 'census ' + j.key, phase: 'Census', schema: SCHEMA, effort: 'high', model: 'opus' })))
const out = {}
jobs.forEach((j, i) => { out[j.key] = results[i] })
return out
