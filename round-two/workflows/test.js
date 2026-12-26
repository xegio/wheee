export const meta = {
  name: 'test',
  description: 'Wave three of the exhaustive pass: fresh researchers try to prove that each lead already exists, read the studies behind it, and check ideas noted in passing',
  phases: [{ title: 'Test', detail: 'prove-it-exists tests by two routes, deeper reading of history and studies, quick checks', model: 'opus' }],
}

const PART = (typeof args !== 'undefined' && args && args.part) || 'all'

const HEAD = `You are one of about sixteen researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

THE PROJECT
A person asked for ideas for software that would be broadly useful: valuable to the vast majority of people, fully valuable to one person alone, and exciting. They want two groups of candidates, in these words:
- "NEVER DONE: you searched hard and found no product, past or present, that does it."
- "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." With who tried, when, what happened, why it failed, and what is different now. "If nothing is different, it does not make the list."
Their rule for testing: "search by the problem and by the solution, in several languages, including dead products, patents, research prototypes, open source, features inside big products, and apps from the last six months. Then have a fresh agent try to prove it exists."
An earlier round taught two things. About half of all "nobody does this" claims fell when a fresh researcher looked, usually to a tiny project under five months old on GitHub or in an app store. And in late 2026 the large assistants and the large apps already do a great deal when simply asked.
`

const PROVE = `
YOUR JOB: PROVE THAT IT EXISTS
You are the fresh researcher. You succeed by finding the thing, not by confirming the idea. Read nothing in round-two/research except your own notes file: the people who wrote the other notes believe in the idea, and you must not borrow their view.

THE IDEA
SLICE

WHERE YOU LOOK
ROUTE

HOW TO WORK
1. Search by the problem and by the solution. Count what you find: for every product, the number of ratings or installs in at least three countries' stores, the date of the first and the latest version, and whether it truly does the same thing or only something near.
2. Check the claimed change. Open the maker's own developer page or release note and say exactly what the new ability does and does not do. Memory is not reliable for anything after 2024.
3. Give one verdict:
   "many users": something with many users does the same job today. The idea is done and falls.
   "part only": something with many users does part of it, and you name exactly which part is missing.
   "few users": the same thing exists and almost nobody uses it. Then it is "tried but failed" at best, and the question becomes whether the need is real and what is different now.
   "died": it existed and is gone. Say who, when and why, with the source.
   "not found": you looked hard and found nothing. Say where you looked, in which languages, and how sure you are.
4. Say in one paragraph what the strongest honest form of the idea would be after what you found, or that there is none.
`

const DEEPEN = `
YOUR JOB: THE HISTORY AND THE EVIDENCE
SLICE

HOW TO WORK
1. You may read the earlier notes named above. Then go to primary sources: the makers' own announcements and farewell posts, press of the time, reviews by users, published figures.
2. Read in full every study the idea rests on, not the abstract: note who was studied and how many, what exactly was measured (an outcome in people's lives, or only a rating or a prediction), the size of the effect, and what the authors say it does not show. If you cannot get the full text, say so plainly and do not rely on it.
3. Answer: who tried, when, what happened, and exactly why each one ended. What shows that the need is real. What is different now, and whether that difference touches the cause of death. What the best argument against it is.
4. Give a verdict: "stands as tried but failed", "stands as never done", or "falls", with your confidence.
`

const QUICK = `
YOUR JOB: QUICK CHECKS OF IDEAS NOTED IN PASSING
Earlier researchers wrote down these ideas while reading lists of dead products, and did not search for them. Check each one. Spend at most twelve tool calls on each idea, then move to the next.

THE IDEAS
SLICE

HOW TO WORK
For each idea: search the Apple and Google stores, GitHub, the browser add-on stores and the web, in English and two other languages, and ask whether an assistant or the phone itself already does it when simply asked. Then give a verdict from this list: "many users", "part only", "few users", "died", "not found". For "not found" and "few users", add two sentences on who would want it and how you know, and the best argument against it. Be quick and honest: most will exist.
`

const TAIL = `
Tag every factual claim in your notes: verified (you opened the source and it says so), reported (a secondary source says so), inference (your own reasoning).

HOUSE RULES
- Write exactly one new file and touch no other: your notes, round-two/research/test/KEY.md. Start it by your twelfth tool call and add to it as you go, so nothing is lost if you are stopped.
- Log every page you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most 40 for you, unless your job above sets a lower number. Opening pages whose addresses you already have is not rationed. If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
- Stop and hand back after about seventy tool calls, with whatever you have.
`

const VERDICT = {
  type: 'object',
  properties: {
    idea: { type: 'string' },
    verdict: { type: 'string', enum: ['many users', 'part only', 'few users', 'died', 'not found', 'stands as tried but failed', 'stands as never done', 'falls'] },
    nearest: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, does: { type: 'string' }, use: { type: 'string', description: 'ratings, installs or users, with country and date' }, address: { type: 'string' } }, required: ['name', 'does', 'use'] }, description: 'the nearest things found, at most six, closest first' },
    missing_part: { type: 'string', description: 'for "part only": exactly what the well-used thing does not do' },
    claimed_change: { type: 'string', description: 'what the new ability really does and does not do, from the maker\'s own page' },
    need_evidence: { type: 'string' },
    history: { type: 'string', description: 'who tried, when, what happened, why it ended' },
    studies: { type: 'array', items: { type: 'object', properties: { citation: { type: 'string' }, read_in_full: { type: 'boolean' }, who_and_how_many: { type: 'string' }, measured: { type: 'string' }, result: { type: 'string' }, limits: { type: 'string' } }, required: ['citation', 'read_in_full', 'result'] } },
    strongest_form: { type: 'string' },
    argument_against: { type: 'string' },
    confidence_new_or_different: { type: 'integer', description: '1 to 10' },
    confidence_people_would_use: { type: 'integer', description: '1 to 10' },
    where_looked: { type: 'string', description: 'stores, countries, languages, kinds of source' },
  },
  required: ['idea', 'verdict', 'nearest', 'strongest_form', 'argument_against', 'where_looked'],
}

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    verdicts: { type: 'array', items: VERDICT, description: 'one per idea you were given' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'verdicts'],
}

const JUDGE = `
YOUR JOB: JUDGE 34 CANDIDATES
Thirty-two researchers read registers of dead products and of wishes, 35,886 rows in all, and handed back 34 possible candidates. They are in round-two/research/census-candidates.md, in the researchers' own words and with the researchers' own scores. Read that file whole, in pieces if you must. Read nothing else in round-two/research: other people's opinions are there and you must form your own.

YOUR LENS
SLICE

HOW TO WORK
1. Merge candidates that are the same idea found twice, and say so.
2. Judge each idea against the words of the person who asked, and nothing stricter or looser: valuable to the vast majority of people; fully valuable to one person alone; exciting; "Leave out another to-do list, planner, tracker or reminder app unless it does something truly new." For "tried but failed": the need is real, people built it and it died or almost nobody uses it, and something is different now. A living copy with few users does not disqualify an idea. A living thing with many users that does the same job does. Mark any idea that needs camera glasses, because few people own them.
3. Give each idea a verdict: "strong", "possible" or "falls", with one or two sentences that name the deciding fact.
4. Rank your best eight. For each, give the one question whose answer would decide it.
5. You need no web research. You may make at most five searches, only to settle a fact that decides a verdict.
`

const JSCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    verdicts: { type: 'array', items: { type: 'object', properties: { numbers: { type: 'array', items: { type: 'integer' }, description: 'the candidate numbers in the file that this verdict covers' }, name: { type: 'string' }, verdict: { type: 'string', enum: ['strong', 'possible', 'falls'] }, reason: { type: 'string' }, needs_glasses: { type: 'boolean' } }, required: ['numbers', 'name', 'verdict', 'reason'] } },
    ranking: { type: 'array', items: { type: 'object', properties: { rank: { type: 'integer' }, name: { type: 'string' }, why: { type: 'string' }, deciding_question: { type: 'string' } }, required: ['rank', 'name', 'why', 'deciding_question'] } },
    overall: { type: 'string', description: 'three or four sentences on the set as a whole' },
  },
  required: ['notes_file', 'verdicts', 'ranking', 'overall'],
}

const BIG = `The large products and their features. The Apple and Google app stores in at least six countries (United States, United Kingdom, Germany, Japan, Korea, Brazil), and what Apple, Google, Microsoft, Amazon, Samsung, Spotify, Meta and the large assistants have shipped or announced in 2025 and 2026, from their own release notes and help pages.`
const SMALL = `The small and the far. GitHub and other open-source hosts, the browser add-on stores, Product Hunt and Hacker News launches of the last twelve months, patents and research prototypes, and products in Chinese, Japanese, Korean, German and Spanish, searched in those languages.`

const RADIO = `A radio station of real voices, made for one listener. You press play and it talks: the news, the best few minutes of a long interview, a piece on something you care about, one after another, cut from real podcasts and broadcasts in the voices of the people who made them, not read by a machine voice. You choose nothing, you skip what bores you and it learns, and it can fit the length of your trip. Claimed history: Swell (2013 to 2014), 60dB (2016 to 2017), Scout FM, Spotify's Daily Drive, Google's news update and the BBC's Radio Explorer all tried and ended. Claimed change: since 2025 a phone can turn long recordings into text and cut them by itself, with no server and no staff.`
const SLEEP = `What you studied today, played back softly in deep sleep. In the evening you spend ten minutes on a few things you want to keep: foreign words, the names of people you met today, lines of a speech. At night the phone and watch wait for deep sleep, play quiet cues for some of them, stop if you stir, and in the morning test what stuck. Claimed history: sleep-learning records of the 1950s were debunked, and a few apps of 2026 have no users. Claimed change: laboratory studies since 2009 of "targeted memory reactivation", summed up in a 2020 meta-analysis of 91 experiments (g = 0.29), and ordinary watches that can now tell deep sleep at home.`
const GUIDE = `The listening guide for any song. You play any recording you like and the phone tells you what to notice at the moment it happens, one short line at a time: the drums drop out here, this chorus has moved up a key, that is the bass carrying the tune. Claimed history: the music guides on disc of the 1990s (Voyager, Microsoft's Multimedia Beethoven) sold about half a million copies and ended with the disc. Claimed change: a "Music Understanding" framework in Apple's 2026 systems that returns, on the device, a recording's sections, phrases, key changes, beats and which instruments play when.`
const THINGS = `Your things on other people's computers. Two forms. First: you name the services you have used, and it fetches every photo, post, message and note you left there and lays them out by date on your own device. Second: it knows from your mail which services hold things of yours, notices when one announces that it will close or will delete idle accounts, and gets your things out in time. Claimed history: Cubbying in Korea and several Chinese tools died; exports exist one company at a time. Claimed change: new laws that make companies hand data over (Korea from February 2027, European rules), and software that can use a website as its owner does.`
const NORTH = `A constant sense of north, or of home. A quiet sound in your earphones that always comes from the north (or from the direction of home), or a small tap on your wrist each time you turn to face it. After some weeks wearers are said to simply know which way they face. Claimed history: the North Paw anklet and the feelSpace belt worked in studies and stayed tiny. Claimed change: many people already wear a watch and earphones, so nothing new has to be worn.`
const WHAT = `What just did that? Your computer makes a sound, flashes a window or throws you out of what you were typing. You press one key and it tells you in one sentence which program did it, and offers to stop it. A second form for the home: a listener that names which appliance or alarm just beeped. Claimed: nothing does this on a computer for ordinary people, although the question has been asked for twenty years.`
const MAP = `Photograph the map on the sign. At a zoo, park, campus or trailhead you take one picture of the map board or leaflet. The phone reads the names on it, lines the picture up with the real world by itself, and shows your own dot moving on that very picture. Claimed history: about nine attempts since 2009 needed the user to line the picture up by hand, and the best reached 100,000 downloads in fifteen years. Claimed change: reading the names and matching them to open map data can now be done by the phone.`

const JOBS = [
  { key: 'radio-prove-big', part: 'a', kind: 'prove', slice: RADIO, route: BIG + ` Look hard at Spotify (Daily Drive today, prompted playlists for podcasts, the DJ), YouTube and YouTube Music, Apple Podcasts, Amazon, the NPR and BBC apps, and at podcast clips in short-video feeds.` },
  { key: 'radio-prove-small', part: 'a', kind: 'prove', slice: RADIO, route: SMALL + ` Look hard at Chinese, Japanese and Korean audio apps (Ximalaya, Dedao, Voicy, radiko and the like) and at small podcast apps that cut episodes into pieces.` },
  { key: 'radio-deepen', part: 'a', kind: 'deepen', slice: RADIO + `\nEarlier notes: round-two/research/census/yc-acquired.md, apple-amazon.md, postmortems.md and wiki-late.md. Also answer: how many people used each attempt and what they said when it closed; what the makers and buyers said about why; whether a program may lawfully and by the publishers' terms play chosen minutes of other people's podcast files; and what listeners do today for hands-busy listening.` },
  { key: 'sleep-prove', part: 'a', kind: 'prove', slice: SLEEP, route: BIG + ' ' + SMALL + ` Look hard at sleep headbands and their apps (Dreem, Philips, Muse, Elemind and newer ones), at sleep features of watches and rings, at language-learning apps, and at the patent record.` },
  { key: 'sleep-deepen', part: 'a', kind: 'deepen', slice: SLEEP + `\nEarlier notes: round-two/research/census/visions.md. The studies to read in full: the 2020 meta-analysis (Hu, Cheng, Chiu and Paller), every trial done at home and not in a laboratory (among them Göldi and Rasch 2019, Whitmore and others 2022 on names and faces, and the 61-person smartwatch trial named in the earlier notes), anything from 2024 to 2026, and anything on harm from badly timed cues. Say plainly whether there is evidence that it works at home with ordinary devices.` },
  { key: 'guide-prove', part: 'a', kind: 'prove', slice: GUIDE, route: BIG + ' ' + SMALL + ` Look hard at Apple Music and Apple Music Classical, Spotify, YouTube Music, Shazam, Genius, and at chord, stem and practice apps for musicians. Confirm from Apple's own developer pages whether the claimed framework exists and what it returns.` },
  { key: 'guide-deepen', part: 'a', kind: 'deepen', slice: GUIDE + `\nEarlier notes: round-two/research/census/microsoft.md and discs-consoles.md. The question that decides this idea is wanting: find every piece of evidence for and against the claim that ordinary listeners want music explained while it plays (sales of the old guides, audiences for video and podcast explainers of songs, use and removal of lyric-annotation features, studies of whether notes raise or lower enjoyment). Read those studies in full.` },
  { key: 'things-prove', part: 'b', kind: 'prove', slice: THINGS, route: BIG + ' ' + SMALL + ` Look hard at tools that find from your inbox which companies hold your data, at account-closing and data-request services, at archive and timeline tools, at the data-transfer programmes of the large companies, and at anything that watches for closing notices.` },
  { key: 'things-deepen', part: 'b', kind: 'deepen', slice: THINGS + `\nEarlier notes: round-two/research/census/korea.md, china.md, japan.md and wiki-late.md. Also answer: how often services that hold people's things close or delete idle accounts, with counts by year from the census ledgers and from published lists; what people lost and said; what the new laws really require and from when; and whether software acting as the user may sign in and fetch, by law and by the services' terms.` },
  { key: 'north-prove', part: 'b', kind: 'prove', slice: NORTH, route: BIG + ' ' + SMALL + ` Also read in full the studies of the feelSpace belt and of any single-point or audio compass, and say whether a tap on one wrist or a sound in the ears has ever been shown to give the sense that the belt gave.` },
  { key: 'what-map-prove', part: 'b', kind: 'prove', slice: WHAT + `\n\nA SECOND IDEA, judged separately:\n` + MAP, route: BIG + ' ' + SMALL + ` For the first idea look hard at Windows, macOS and Linux utilities and at phone makers' own tools. For the second look hard at map apps for hikers and at research prototypes.` },
  { key: 'quick-senses', part: 'b', kind: 'quick', slice: `1. Earphones that, when you take them off or switch to hearing the world, tell you in one line what you missed: "two announcements, the doorbell, someone said your name twice".
2. When you look away from a film or fall asleep, it goes back by itself to the last scene you really saw.
3. Point the phone at any silent screen with captions, in any country, and hear the captions spoken in your own language.
4. Keep one secret everywhere at once: until you have watched the match or the episode, every notification, widget and page on the phone hides the result, judged by meaning.
5. Undo for the whole phone: take back the last tap in any app after a slip of the thumb.` },
  { key: 'quick-archives', part: 'b', kind: 'quick', slice: `1. Search inside the paper books you own: one photograph of the shelf, then ask a question and get the book and the page.
2. The photo library that shows its own holes: which months and which people are missing, and where those pictures probably are.
3. Old home videos of one room joined into a place you can look around in on an ordinary screen.
4. A child's own drawings cut out by the phone and made into puppets that the child moves and voices in one take, with nothing leaving the phone.
5. Tell me how two recordings of the same song differ, moment by moment.` },
  { key: 'quick-moments', part: 'b', kind: 'quick', slice: `1. A walk with no planned route that speaks only at the moment you must turn back to be home on time.
2. A two-minute sound recording in a hotel room or a flat for rent that says what the noise is and what it is likely to be at three in the morning.
3. At the moment you are about to pay for something, it tells you that you already have it through a card, a job, a phone plan or an insurance you hold.
4. A telephone number of your own that any borrowed phone can ring and that does what your phone would: read your boarding time, block your cards, ring your sister.
5. Type a talk you dread having and see it acted twice: as you mean it, and as the other person may hear it.
6. A size reader on the shopper's side: photograph a garment that fits you, and any shop's size chart is read against it.` },
  { key: 'judge-user', part: 'a', kind: 'judge', slice: `The ordinary person. Picture people of every age and trade in several countries, most of whom never read about technology. For each idea ask: would most of them want this, would they come across it without being told, and would they still use it after a month?` },
  { key: 'judge-historian', part: 'b', kind: 'judge', slice: `The historian of failed products. For each idea ask: exactly why did the earlier attempts end, and does what is said to be different now remove that cause, or does it only make the same thing cheaper to build?` },
]

const KIND = { prove: PROVE, deepen: DEEPEN, quick: QUICK, judge: JUDGE }

const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('lost ' + opts.label + ': ' + (e && e.message)); return null }
}

phase('Test')
const jobs = JOBS.filter(j => PART === 'all' || j.part === PART)
log('part ' + PART + ': ' + jobs.length + ' tests')
const results = await parallel(jobs.map(j => () => {
  const body = KIND[j.kind].split('SLICE').join(j.slice).split('ROUTE').join(j.route || '')
  return safe((HEAD + body + TAIL).split('KEY').join(j.key),
    { label: 'test ' + j.key, phase: 'Test', schema: j.kind === 'judge' ? JSCHEMA : SCHEMA, effort: 'high', model: 'opus' })
}))
const out = {}
jobs.forEach((j, i) => { out[j.key] = results[i] })
return out
