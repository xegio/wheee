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
- Web searches are rationed: at most 40 for you, unless your job above sets a lower number. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open only the pages that decide something, and when it refuses, work from search results and note what you could not open. If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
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

const RESCUE = `Closing-day rescue. It learns from your own mail which online services hold things of yours (photos, posts, notes, playlists, saved games). It notices when one of them announces that it will close, or warns that it will delete your account for being idle. It tells you in one line what is at stake and by when, and it gets your things out in time: it presses the service's own export button where there is one, and saves page by page where there is none. What two earlier researchers found: public lists of closing services exist (Shutdown Watch, Archive Team's Deathwatch), inbox scanners that list your accounts exist (Mine, sold to McAfee; Paperweight), and exporters exist, but they found nothing that joins a person's own accounts to closing notices and gets the things out. They did not test whether a large assistant does it when asked.`
const PAGE = `Your own page. Two forms of one idea. First form: a few dozen fixed, numbered pages about your own life and town, each exactly one screen and always in the same place (the news in eight lines, the weather in your street, your train, your team). You press three digits, read for five seconds and leave: no scrolling, links, adverts, notifications or account. Second form: you say what you want to see each morning (your bus stop, the school lunch menu, the pool's hours, two blogs, one club's result) and it builds one page from those sites, even ones that offer no feed, and refreshes it when you open it. Claimed history: teletext (Ceefax 1974 to 2012; Teletext Ltd closed in 2009 with 11 to 12 million viewers a week) died of the cost of staff and of the end of analogue television; Netvibes (2005 to June 2025), iGoogle (to 2013) and My Yahoo died because a personal page earns no advertising money. Claimed change: a language model can now cut any site or feed down to eight true lines for one reader, on the device and at almost no cost, so the page needs no staff, no server and no company.`
const OWNED = `Everything you own, read from the photos you already have. The phone goes through the photos you have already taken at home and shows a list of the things in the background, each with its picture, the first and last date it was seen and a rough price. You never walk round the house recording things; you only correct what it got wrong. Claimed history: home inventory programs (Delicious Library, Home Inventory, about a dozen photo-recognition apps of 2025 and 2026) all ask the owner to record things on purpose, and few people keep that up. Claimed change: since 2026 an app can hand pictures to a model on the phone itself at no cost, so the recording step can be skipped.`
const OLDMAIL = `The photographs in your own old mail. You connect your old e-mail accounts once, and a program on your own device goes through twenty years of messages and picks out the real photographs. It leaves out the ones you already have, shows the rest by person and year, and puts the ones you choose into your photo library. Claimed history: Xoopit (bought by Yahoo in 2009 and switched off) and Lost Photos (2012) did it crudely and brought logos and adverts along. Claimed change: a model on the device can now tell a real photograph from a logo, and tell whether you already have it, without the mailbox leaving the device.`
const HOME = `A lived-in home while you are out. You put an old phone or tablet on a shelf and press "I am going out". Until you return, the home sounds and looks lived in: two people talking, a pan, a television, a dog that reacts to steps on the porch, lamps that follow. Nothing repeats, and it stops when you come back. Claimed history: three skills for smart speakers from 2017 and 2018 (Guard Dog, Burglar Deterrent, and Away Mode by Hippo Insurance) faded because the speaker announced itself and the recordings repeated; a Swiss box called Kevin (2018) is alive but small. Claimed change: fresh speech and sound can now be made on an old phone itself, offline and free.`
const MOSQUITO = `Find the mosquito. A mosquito hums at your ear, you put the light on, and it is gone. You sweep the phone slowly over the walls and ceiling, or stand it on a shelf, and it circles the insect so that you can swat it. Claimed history: tone apps that claim to repel mosquitoes do nothing; Bzigo Iris, a shelf device costing about 300 dollars, points a laser at the insect once it lands; five small iPhone camera apps have almost no ratings. Claimed change: a 48-megapixel phone camera puts a 5 mm insect on about 10 pixels at 3 metres, and a model on the phone can now look for it.`
const PERKS = `You already have it. At the moment you are about to pay for something (travel insurance, a phone warranty, a streaming plan, roadside cover, airport lounge entry), it tells you that you already have it through a card, a job, a phone plan, a membership or an insurance you hold, and how to use it. Claimed history: Larky (2013) had funding and turned to selling to banks; Kudos covers payment cards only (about 10,000 US ratings); employer-benefit add-ons are small. Claimed change: software that can read a person's own mail and documents can now build the list of what they hold without any partner company.`
const HOLES = `The photo library that shows its own holes. It looks through your photo library and tells you what is missing: the months and years with no pictures, the people who vanish for years, the people who are never in the picture because they held the camera. For each hole it says where those pictures probably are (a relative who appears on either side of the gap, an old phone, an old account) and drafts the message asking for them. Claimed: photo apps show what you have and never what you lack; one hobby add-on for a self-hosted photo server lists gaps in time.`

const MISSING = `Who is missing from your photos. It looks through your photo library and tells you about people, not dates: who was always behind the camera and so is in almost none of the pictures (often you), who vanishes for years, which gatherings have everyone but one person. For each it says who probably holds the missing pictures (the people who were there) and drafts the message asking for them, then files what comes back in the right place. What an earlier researcher found: tools that show empty months or years exist (one is called The Memory Palace, another is an add-on for a self-hosted photo server); photo apps can share albums and ask friends for photos; nothing found tells you who is missing or whom to ask. A 2026 survey by a company that sells photo products says that 51% of mothers usually take the family photos and that 15% feel they are in enough of them.`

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
  { key: 'rescue-prove-assistants', part: 'c', kind: 'prove', slice: RESCUE, route: `The large assistants and the security suites. First, whether an assistant that is connected to a person's mail and can use a browser (from OpenAI, Google, Anthropic, Microsoft, Perplexity, Apple or Samsung) already does this, by itself or as a standing task when simply asked: read their own help pages, release notes and published examples of scheduled or standing tasks, and reports by users. Then what these shipped in 2025 and 2026: McAfee Online Account Cleanup, Norton, Bitdefender Digital Identity Protection, Avast, Aura, Google's and Apple's own account tools, password managers (1Password, Dashlane, Bitwarden, Proton Pass), mail services (Gmail, Outlook, Proton, Fastmail) and data-removal services (Incogni, DeleteMe, Optery).` },
  { key: 'rescue-prove-small', part: 'c', kind: 'prove', slice: RESCUE, route: SMALL + ` Look hard at tools that save a site before it dies (Archive Team's tools, ArchiveBox, gallery-dl and the like) and at whether any of them watches a person's own accounts; at browser add-ons that warn about closing services; at research prototypes on "digital service closure", "digital legacy" and "personal data rescue"; and at Japan, Korea and China, where large services close often.` },
  { key: 'map-prove-2', part: 'c', kind: 'prove', slice: MAP + `\nWhat an earlier researcher found: about eight small apps put your dot on a photographed map, and every one whose method is described needs the user to line the picture up by hand. Three were not checked and may line it up by themselves: Maply PRO (a paid automatic tool), mapsnap, and Navigate Any Map.`, route: `Settle whether lining up with no taps exists today anywhere. Check those three first. Then Avenza Maps, OruxMaps, Gaia, AllTrails, Komoot, Google Maps and Lens, Apple Maps and Visual Look Up, the large assistants (photograph a map board and ask "where am I on this?"), apps of zoos, theme parks, ski areas, campuses and hospitals, and research on automatic georeferencing of photographed maps. Also look for evidence of how often people stand before a map board that their phone's own map does not match or cover, because the idea is worth little where phone maps already do the job.` },
  { key: 'page-prove', part: 'c', kind: 'prove', slice: PAGE, route: BIG + ' ' + SMALL + ` Look hard at what already gives a person a daily page made for them: the daily briefings of the large assistants, Google's Create My Widget, phone widgets and bedside or stand-by screens, smart displays and television ambient screens, start pages (start.me, Glance, Homepage and others), teletext apps in the Netherlands, Germany, the Nordic countries and Britain, feed readers with summaries, and tools that watch pages for changes or build a page from sites with no feed.` },
  { key: 'owned-oldmail-prove', part: 'd', kind: 'prove', slice: OWNED + `\n\nA SECOND IDEA, judged separately:\n` + OLDMAIL, route: BIG + ' ' + SMALL + ` For the first idea look hard at Google Photos, Apple Photos, Amazon Photos and the large assistants (can a person already ask their photo library "what do I own?" or "where is my red chair?"), at insurers' apps, and at inventory apps released in the last six months. For the second look hard at Gmail, Google Photos, Outlook, Yahoo Mail, Apple Mail and tools that pull attachments out of mail.` },
  { key: 'home-mosquito-prove', part: 'd', kind: 'prove', slice: HOME + `\n\nA SECOND IDEA, judged separately:\n` + MOSQUITO, route: BIG + ' ' + SMALL + ` For the first idea look hard at Alexa Guard and what replaced it, presence features of Google Home, Apple Home, Ring and Philips Hue, and at the evidence on whether signs of occupation deter burglars at all (read any study in full). For the second, look hard for any demonstration, paper or product showing that a phone camera or microphone can find a resting or flying mosquito in a room at 2 to 3 metres, for how the Bzigo device does it and how well by independent reviews, and at the reviews of phone apps that claim it.` },
  { key: 'perks-holes-prove', part: 'd', kind: 'prove', slice: PERKS + `\n\nA SECOND IDEA, judged separately:\n` + HOLES, route: BIG + ' ' + SMALL + ` For the first idea look hard at card and bank apps, comparison sites, shopping features of browsers and large assistants (Microsoft Edge, Google, PayPal Honey, Klarna, Capital One Shopping), and perk trackers of 2025 and 2026. For the second look hard at Google Photos, Apple Photos, Amazon Photos, family-history products (Ancestry, MyHeritage, FamilySearch) and apps for gathering photos from relatives.` },
  { key: 'quick-people', part: 'c', kind: 'quick', slice: `1. A once-a-day letter carrying only the real life news of people you know (moves, births, deaths, new jobs, illness), gathered from every network you use, and nothing else.
2. Something that answers every unwanted letter, text and call with the legal opt-out by itself, checks that the sender obeyed, and keeps the proof if not.
3. Your good haircut kept: a scan of your head made the day after a cut you liked, turned into measurements and pictures that any barber can work from.
4. A note said once at the fuse box, boiler or router that comes back when anyone in the home points a phone at that same thing.
5. Two of your own devices, one on each side of a door or wall, that tell you how much of what you say can be understood on the other side.
6. Drive a simulated version of the train or bus you are sitting in, and be scored against the real driver by the phone's motion sensor.` },
  { key: 'quick-screens', part: 'd', kind: 'quick', slice: `1. A companion for any film or series on your own television, whatever the service: it follows the sound to the exact minute and answers "who is he again?" or "what did I miss?" without spoiling what comes later.
2. An audiobook or podcast player that shows what was happening around you at each minute (phone unlocked, someone spoke, you climbed stairs, you fell asleep), so that you can tap the last moment you remember.
3. A story for grown-ups that follows the walk you take every day and never repeats, so that the same streets carry the plot on.
4. A comment section that shows only the comments that add something not already said in the article or by another comment.
5. An arrow on the phone's own screen that points at the next thing to press, in any app, when you say what you want to do.
6. Point the phone at any cooking programme for a few seconds and get the dish as a written recipe fitted to what is in your kitchen.` },
  { key: 'missing-prove-big', part: 'e', kind: 'prove', slice: MISSING, route: BIG + ` Look hard at Google Photos (asking the library questions, partner sharing, asking friends for photos, face groups), Apple Photos (shared library, people albums, memories), Amazon Photos, Samsung Gallery, the large assistants when connected to a photo library, and makers of photo books.` },
  { key: 'missing-prove-small', part: 'e', kind: 'prove', slice: MISSING, route: SMALL + ` Look hard at family-history products, apps that collect guests' pictures at weddings and other events, shared-album apps, self-hosted photo servers (Immich, PhotoPrism and others) and their add-ons, and research on who is missing from family photographs.` },
  { key: 'radio-wanting', part: 'e', kind: 'deepen', slice: RADIO + `\nEarlier notes: round-two/research/test/radio-deepen.md, radio-prove-big.md and radio-prove-small.md. They establish that it exists several times with few users, and that the large versions had real use and were closed by their owners.\nYOUR QUESTION IS WANTING ONLY: do ordinary people want speech that plays by itself, chosen for them, in real voices? Find and read: how many people listen to speech radio today, in several countries, and why they say they do; what people say they dislike about choosing podcasts; how much listening to podcasts now happens through short clips in video feeds, and whether people who watch clips go on to listen; anything published on how long users of NPR One, Swell, 60dB, Google's news update and Spotify's Daily Drive kept using them, and why each was closed; and what users write in reviews of today's small versions. Say plainly whether the evidence shows that people would use it, and which people.` },
  { key: 'rescue-need', part: 'f', kind: 'deepen', slice: RESCUE + `\nEarlier notes: round-two/research/test/things-deepen.md, things-prove.md, rescue-prove-small.md and rescue-prove-assistants.md. They establish that no product joins the parts, and that large assistants can do some of the watching when asked.\nYOUR QUESTION IS NEED ONLY: how often does an ordinary person lose things, or come close, because an online service closed, purged old content or deleted an idle account? Find and read: counts of closings and purges by year and how many accounts each held (for example GeoCities, the music lost by MySpace, Google+, Yahoo Groups, Flickr's cut to 1,000 photos, Photobucket, Vine, Cyworld, TV Time, and Google's deletion of accounts idle for two years); how many accounts a person has and how many they have forgotten; surveys of people who lost content this way and what they did; where a service has published it, how many of its users took the export before the end; and what people say afterwards. Say plainly how many people a year this touches, how sure that is, and whether a watcher would have saved them.` },
  { key: 'missing-history', part: 'f', kind: 'deepen', slice: MISSING + `\nEarlier notes: round-two/research/test/missing-prove-big.md, missing-prove-small.md and perks-holes-prove.md. They establish that counting who appears is common, that one small new app claims to show who is missing, and that swapping pictures with the people in them was tried by Facebook Moments (2015 to 2019) and by small apps since.\nYOUR QUESTIONS: exactly why Facebook Moments and its successors were little used (read what users, the press and the makers wrote, including how people were pushed to install it); what a person does today to get pictures of themselves from other people, and how often that works; every survey on the parent or other person who is never in the pictures (read the CEWE and Shutterfly surveys in full if they can be had, and any independent one); and whether a message that asks one named person for pictures from one named day, with nothing to install, has been tried by anyone. Say what is different now, and whether that difference touches the cause of failure.` },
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
