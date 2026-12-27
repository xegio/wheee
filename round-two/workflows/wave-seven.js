export const meta = {
  name: 'wave-seven-seek',
  description: 'Wave seven, first run: 22 researchers each read one source that no researcher of the project has opened (contest archives, grants, helplines and advice columns, video, camera effects, low-star reviews, search suggestions, old app-store snapshots, home-made software, people\'s own words, crafts of attention, pleasures before screens, software toys, aids, complaints, missed crowdfunding sites); three judges rank what comes back',
  phases: [
    { title: 'Seek', detail: '22 readers, one source each', model: 'opus' },
    { title: 'Judge', detail: 'three judges read every idea and rank the best twelve', model: 'opus' },
  ],
}

const N_TEST = 12

const PROJECT = `THE PROJECT
A person asked for ideas for software that would be broadly useful: valuable to the vast majority of people, fully valuable to one person alone (nobody else has to join), and exciting. Not another to-do list, planner, tracker or reminder unless it does something truly new. They want two groups of candidates, in these words:
- "NEVER DONE: you searched hard and found no product, past or present, that does it." With why nobody has done it: a missing idea, technology that was not ready, or a good reason not to.
- "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." With who tried, when, what happened, why it failed, and what is different now. "If nothing is different, it does not make the list."
`

const GROUPS = `HOW THE TWO GROUPS APPLY (the project's own reading of the person's words)
- "Never done" means that no product, past or present, does it. If you find a product that does it, the idea is not "never done", however small that product is.
- A copy that died, or that almost nobody uses, moves the idea to "tried but failed". It passes there only if you can name who tried, when, what happened and why it failed, with evidence, and what is different now that touches the reason for the failure. A copy with little use and no named cause of failure means that few people want it.
- A product with many users that does the same job today ends the idea.
`

const HEAD = `You are one of about twenty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `
WHERE THE SEARCH STANDS
Five large waves are done. A census read 35,886 rows of registers of dead products. Inventors wrote down several hundred ideas, and fresh researchers tried to prove that the best of them exist. A third wave started from wanting that can be counted and from causes of failure that no longer hold. A fourth read 6,042 rows of research prototypes, trial findings and patents. Four candidates stand and none is strong: each scores 3 or 4 out of 10 on "people would use it", because none has ever been tried on real people and nobody was found asking for it. Each list should hold five. They hold three and one:
- Never done: talk that melts into a murmur as you fall asleep to it; one spot on your own face followed through your old photos; your own untidy room shown live as a cleaning game that sounds a note each time you put one thing right.
- Tried but failed: getting back the pictures other people took of you.
A fifth wave sent forty inventors into parts of life, new abilities and language areas that had been skipped; its ideas are being tested now. All three "never done" candidates came from inventing, and reading lists of what exists produced one candidate in more than forty thousand rows. But the lists that were read were lists of products and of research. This wave reads sources of other kinds that no researcher of this project has opened: records of what people ask for, complain about or make for themselves, and records of things that were made to please people and that the earlier waves never looked at.
Read round-two/research/judged-so-far.md first: one line for every idea already judged. Do not hand one of them back unchanged. A new fact that overturns a line is welcome.

` + GROUPS + `
WHAT THE EARLIER WAVES TAUGHT
- In late 2026 almost any "app that does X with a language model in a chat window" exists five to forty times with no users, and the large assistants do most things when simply asked. Ask of every idea: would a general assistant already do this when simply asked? If yes, drop it, unless the value lies in the moment, the place, the sensor or the material, which a chat window does not have.
- A hard search that finds nothing is weak evidence. About half of the ideas called new turned out to exist as a tiny app a few months old, and two of the best ideas of an earlier wave fell at a second look: changing the key of any song to suit your voice (an app for disc jockeys with tens of thousands of ratings does it) and answering a podcast aloud as you listen (a university laboratory built it in 2003 and a company in 2011). Search the stores by what the thing does, in several wordings and languages, before you call anything new.
- "It exists, with little use after years" is a sign that few people want it. A copy with many users ends the idea.
- A single small study proves little. The first candidate of this project died because the study it rested on did not say what was claimed for it. Read in full whatever you lean on, and report what it does not show.
- The ideas that lasted attach to something people already do every day, give their benefit the same day, and need no record kept. The commonest weakness was "a delight for one evening": say why a person would come back in the second week.
- The ideas that lasted were also odd: a thing a phone can do because of material people hold by accident, a thing that is absent, a familiar thing changed at one moment of the day. None of them is "an assistant for" anything.

THE BAR
- Any device that a large share of people already own counts: phone, computer, earphones, watch, television, car screen, home speaker, e-reader, games console. Glasses with a camera are not widely owned: an idea that needs them is welcome but must be marked glasses_only.
- The vast majority of people must be able to want it. An idea for one trade, one illness or one country does not pass, unless most people share the same wish in a weaker form.
- A pleasure counts as much as a problem. Delight, play, beauty, wonder and meaning are welcome. It should be exciting.
- One person alone must get the full value on the first day, with no record to keep up and nobody to persuade.
- Not another to-do list, planner, tracker or reminder, unless it does something truly new.
- Wanting must be shown and not just believed: what people already do by hand, pay for, queue for, vote for, or do again tomorrow though nobody makes them. Say exactly what the evidence is, with numbers and dates, and what it does not show.
- Leave out ideas that only the maker of the phone, the television, the photo library or the music service could build, unless you show how an outside developer reaches what it needs.
`

const PROVE = `Try to prove that each of your best four already exists: Apple's and Google's stores searched by what the thing does in several wordings, GitHub, the browser add-on stores, web searches in English and two other languages, and the question whether an assistant or a large product does it when simply asked. Be honest: most will exist. A copy with many users ends the idea. A tiny unused copy means that few people want it, unless you can name why it failed and what is different now.`

const REGISTER = `
YOUR JOB: READ ONE SOURCE THAT NO RESEARCHER OF THIS PROJECT HAS OPENED, ROW BY ROW, AND BRING BACK WHAT IT HOLDS

THE SOURCE
@@SLICE@@

HOW TO WORK
1. Get the source itself as a list, not articles about it: the dataset, the archive's own index pages, the catalogue, or its search interface. Public interfaces made for programs cost no web searches. Test early whether it opens from this machine. If it refuses, do not get round the block: note it, work from the best open copy, index or list compiled by others that you can find, and say so plainly. Keep downloaded lists in your scratch folder and read them there with small scripts of your own.
2. Go through it and write one line in your notes for every row that passes this sieve: it shows something that many ordinary people want, do, ask for, complain about, enjoyed or made for themselves in daily life, and that software on a device most people own could give to one person alone. One line each: the date, what it is, the sign of wanting with its number (votes, uses, copies, complaints, questions, backers, installs, years in print), and the address. Aim for at least a hundred and twenty rows, spread over the whole source and not only its famous end. Say in your notes how many rows the source holds, how many you looked at, and how you sieved. Leave out tools for work, for programmers and for researchers, things for one illness, anything that needs other users to be there, and lists, planners, trackers and reminders. This is about half of your effort.
3. Mark twenty to thirty rows for a second look. Good signs: the same wish from many people over years with nothing given; a thing people make by hand again and again; a loved thing that died with its medium, its platform or its maker and not from lack of love; something small and odd that delighted very many people.
4. For the best eight, find out what exists today: search the stores by what the thing does, in several wordings and in English and two other languages, and ask whether a large assistant or a large product does it when simply asked. For a thing that died, find who made it, when, how far it got, and why it stopped, in the maker's own words or in a well-sourced account. Most will exist or will have died for good reason: say so honestly and drop them.
5. From what is left, shape at most three candidates in their strongest honest form for 2026: the thing itself brought back because what killed it is gone, or a new thing that answers the wish. ` + PROVE + `
6. Hand back at most three candidates, best first. Fewer is fine, and none is an honest answer.
`

const RULES = `
HOUSE RULES
- In the repository write exactly one new file and touch no other: your notes, round-two/research/@@DIR@@/@@KEY@@.md. Start it by your twelfth tool call and add to it as you go, so nothing is lost if you are stopped. Lists, papers and anything else you download go in your scratchpad directory (the one your environment names), in a subfolder wave7-@@KEY@@, and never in the repository. If you have no scratchpad directory, use /tmp/wave7-@@KEY@@.
- Log every page and paper you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most @@SEARCHES@@ for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open at most twelve pages with it yourself, the ones that decide something, and when it refuses, work from search results and note what you could not open.
- Public interfaces that are made for programs cost no web searches and may be asked by a short script of your own: OpenAlex, Crossref, arXiv, Europe PMC, Apple's store search and lookup, GitHub's, Wikipedia's, the Hacker News search, the Wayback Machine's availability check. Ask one request at a time with a second between requests, and no more than about two hundred requests to any one of them in all. DBLP and Semantic Scholar refuse requests from this machine: do not try them. A paper, thesis or report that is openly available may be fetched as one file and read as text (pdftotext is installed).
- If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
- Stop and hand back after about eighty tool calls, with whatever you have.
`

const TAIL = `
For every idea write the best argument against it, and be hard on your own favourites.
Tag every factual claim in your notes: verified (you opened the source and it says so), reported (a secondary source says so), inference (your own reasoning).
` + RULES

const IDEA = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    group: { type: 'string', enum: ['never done', 'tried but failed'] },
    device: { type: 'string', description: 'the main device it would live on today' },
    glasses_only: { type: 'boolean' },
    what_it_is: { type: 'string', description: 'two sentences a friend would understand' },
    origin: { type: 'string', description: 'where the idea comes from: the source and the rows in it, the moment of life with the accounts you read, the new ability with its maker\'s page and date, or the earlier ideas of this project that it joins, with their ids' },
    record_of_use: { type: 'string', description: 'the evidence of real people: what people already do by hand or with a workaround, counts of votes, uses, copies, complaints, questions, backers or installs with their dates, people\'s own words where you have them, and what this evidence does not show. Write "none found" if there is none' },
    read_in_full: { type: 'boolean', description: 'true only if you read in full the main source you lean on, and not just a summary or a search result' },
    wanting: { type: 'string', description: 'who needs or wants it today and the evidence, with numbers and dates: what people already do by hand, pay for, vote for or keep doing' },
    ordinary_day: { type: 'string', description: 'what a person would do with it on an ordinary day, how they would come across it, and why they would open it in the second week' },
    exists_or_tried: { type: 'string', description: 'what exists today, how much it is used, and where you looked, in which languages' },
    tried_by: { type: 'string', description: 'for tried but failed: who built it, when, how far it got and what happened afterwards (later papers, a spin-off, an app, nothing)' },
    stated_cause: { type: 'string', description: 'for tried but failed: what held it back or why it went no further, in the makers\' own words or in a well-sourced account, with the address. Write "not known" if you only have a guess' },
    why_now_or_why_never: { type: 'string', description: 'never done: why nobody has done it and why it could work now. tried but failed: what is different now and how it touches what held the thing back' },
    argument_against: { type: 'string' },
    score_new: { type: 'integer', description: '1 to 10: confidence that it is new, or for tried but failed, that something real is different now' },
    score_use: { type: 'integer', description: '1 to 10: confidence that people would use it' },
    score_build: { type: 'integer', description: '1 to 10: confidence that a small maker can build it' },
    sources: { type: 'array', items: { type: 'string' }, description: 'up to six addresses' },
  },
  required: ['name', 'group', 'device', 'what_it_is', 'origin', 'record_of_use', 'wanting', 'exists_or_tried', 'why_now_or_why_never', 'argument_against', 'score_new', 'score_use', 'score_build'],
}

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    seed_findings: { type: 'string', description: 'four to six sentences: what you read, how many rows the source holds and how many you looked at, how many rows or ideas you wrote down, what refused you, and the strongest things you found' },
    rows_written_down: { type: 'integer' },
    ideas: { type: 'array', items: IDEA, description: 'at most three, best first' },
    dropped: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, why: { type: 'string' } }, required: ['name', 'why'] }, description: 'up to ten of the better rows or ideas you dropped, one line each' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'seed_findings', 'ideas'],
}


const JOBS = [
  { key: 'contests-devpost-early', kind: 'register', slice: `Devpost, the largest archive of projects from weekend programming contests, for the years up to 2020. Its software gallery can be listed and searched page by page, sorted by popularity or filtered to winners. Hundreds of thousands of projects were built in a weekend, shown to a jury and then abandoned. Look for projects for ordinary life that won or were much liked and never became products. A prize shows what impressed a jury, which is weak evidence of wanting. The same idea built again and again by different teams over the years is stronger evidence: count the repeats.` },
  { key: 'contests-devpost-late', kind: 'register', slice: `Devpost and the other large archives of weekend programming contests for 2021 to 2026, including the contests run by the makers of language models, phones, watches and home speakers, where the entries are small apps built in days. Look for projects for ordinary life that won or were much liked and never became products, and count how often different teams built the same idea. A prize shows what impressed a jury, which is weak evidence of wanting: check each good find against the stores of today.` },
  { key: 'contests-elsewhere', kind: 'register', slice: `Contests outside the largest archive and outside English: Japan's state programme for young inventors of software and its student contests, the university and company contests of Korea, China and Taiwan, India's national student hackathon, Junction in Finland, the long-running student cups of the large software makers, the yearly student challenge of the largest phone maker, and the space agency's app challenge as far as it touches daily life. Read the winners' lists year by year in the original languages.` },
  { key: 'grants-america', kind: 'register', slice: `Public grants in the United States for consumer software and everyday technology that never became products people use: the database of small-business innovation awards (searchable, with an abstract for each award, the phase it reached and the firm), the national science foundation's award search, and the health institutes' small-business awards for apps for ordinary life, such as sleep, memory, mood, hearing, parenting and ageing well. Each abstract says what was to be built. A first phase with no second phase is a thing that was tried and stopped: find out why.` },
  { key: 'grants-europe-asia', kind: 'register', slice: `Public grants outside the United States for consumer software and everyday technology: the European Union's open database of funded projects with their summaries and results, Britain's gateway to publicly funded research and its innovation agency, Germany's fund for open-source prototypes for the public (each project has a description and a repository), Japan's database of research grants, and national innovation agencies wherever you can list them. Look for things built for ordinary people that worked in a pilot and stopped when the money ended.` },
  { key: 'helplines-desks', kind: 'register', slice: `What people ask a person and not a search engine: the published statistics and yearly reports of advice services and helplines (citizens' advice bureaux, the three-digit information and city-service lines of North America, consumer centres in Germany and Japan), the enquiry desks of libraries and their "ask a librarian" archives, and the telephone information services of the past, such as the speaking clock, directory enquiries and the dial-a-something lines, with what people rang them for and how often.` },
  { key: 'advice-columns', kind: 'register', slice: `Letters to advice columns over decades and in several languages: the long-running English ones, the life-advice columns of Japanese newspapers, and those of Germany, France, Spain, Brazil, Korea and India. Thousands of letters about ordinary troubles that are not illnesses. Collections of such letters have been published for research: look for those first, and count what recurs. What do people ask again and again that one person alone could be given, and what do the answers always advise that hardly anybody manages to do?` },
  { key: 'video-shown-not-written', kind: 'register', slice: `What people show and do not write: the titles, the comments and, where they can be reached, the transcripts of popular videos of the kinds "how I manage", "things I wish I had known", "a trick for", "a day in my life", "clean with me", "study with me", "get ready with me", "restock", "sleep with me" and "walk with me", in English and at least three other languages. Video sites often refuse programs: use search results, the sites' public interfaces where they exist and lists compiled by others, and never get round a refusal. A format that millions watch every day for company or for calm is the sign of a wish. Already judged here: a room that turns tidying into a game, and talk that melts as you fall asleep.` },
  { key: 'camera-effects', kind: 'register', slice: `Catalogues of camera effects and filters: the lenses, effects and filters of the large camera and short-video apps of America and China over the years, with their counts of use where these are shown, from the makers' own galleries, yearly trend reports, creators' forums and lists of the most used effects of each year. These are small programs for one person that were used for pleasure in enormous numbers and were mostly gone after a season. Which pleasures did they give that could be a lasting thing outside those apps, and which loved effects died when a platform removed them?` },
  { key: 'low-stars-pictures-sound', kind: 'register', slice: `One-star and two-star reviews, and requests that are years old, for the most used apps for photos, the camera, music, podcasts, radio, audiobooks and video in Apple's and Google's stores, in several countries and languages. Apple's public feeds of reviews answer programs. Not bugs, not prices and not advertising: what do people ask for again and again that the maker never gives, and what did an update take away that people still mourn years later?` },
  { key: 'low-stars-everyday', kind: 'register', slice: `One-star and two-star reviews, and requests that are years old, for the most used apps for maps and transport, weather, clocks and alarms, keyboards, messages, notes, reading, television remotes, home devices, health and sleep in Apple's and Google's stores, in several countries and languages. Apple's public feeds of reviews answer programs. Not bugs, not prices and not advertising: what do people ask for again and again that the maker never gives, and what did an update take away that people still mourn years later?` },
  { key: 'search-demand', kind: 'register', slice: `What people type into search boxes: the suggestions that complete an opening such as "is there an app that", "app to", "how do I stop my phone", "can my phone tell me", "why can't I" or "how to remember", and the related questions that search engines list, in English and at least four other languages, on general search engines and in the stores' own search (the suggestion interface of Apple's store answers programs). Collect several hundred. Mark the questions that have no good product behind them, and check each of those in the stores.` },
  { key: 'store-snapshots-google', kind: 'register', slice: `Google's store as it used to be: public datasets that listed its apps with their install counts in single past years. Several were published for research and teaching between 2017 and 2021, on dataset sites and in public code repositories. Test first which of them open from this machine without signing in. Keep the apps with at least 100,000 installs or 1,000 ratings that are gone from the store today or have had no update for four years, drop games, shops, social networks and the apps of brands, and read the rest by eye. This is the only register that counts use for small apps. It seldom says why an app died: for your best finds, look for the maker's own account.` },
  { key: 'store-snapshots-apple', kind: 'register', slice: `Apple's store as it used to be: public datasets of the store from single past years (sets of several thousand and of more than a million apps were published for research and teaching between 2017 and 2021), compared with Apple's lookup interface of today, which answers programs: an app whose number no longer answers is gone. Keep the apps with many ratings that are gone or have had no update for four years, drop games, shops, social networks and the apps of brands, and read the rest by eye. Also the well-loved apps that died in 2017, when the system stopped running older software: lists of them exist. For your best finds, look for the maker's own account of why it ended.` },
  { key: 'made-for-one', kind: 'register', slice: `Software that people made for themselves or for one relative in 2025 and 2026, now that an assistant can build a small app from a description: the public galleries of the app-building services, sorted by how often a creation was copied or opened; posts of the kind "I made this for my father" or "I built an app for my wife" on the Hacker News (its search interface answers programs), on blogs and on makers' forums; and the showcases of the assistants' own makers. This is wanting shown by the act of making, with no jury and no wish to sell. What do people build for one person that no product gives?` },
  { key: 'own-words', kind: 'register', slice: `Large open collections of people's own words about moments of their days: the titles of a million public playlists published for research, a hundred thousand answers to "what made you happy in the last day" published for research, banks of dream reports, open collections of regrets, wishes and thanks, and any open time diaries with free text. Find which of them open from this machine. Count by script what recurs, then read. A playlist title names a moment and what the person wanted from it, such as songs for the drive home after a bad shift. Which moments recur by the thousand that nothing is made for?` },
  { key: 'craft-of-attention', kind: 'register', slice: `The craft of people who shape attention and feeling for a living, and works made for one listener or one viewer: the handbooks and interviews of film and radio editors, sound designers, magicians, storytellers, stage hypnotists, tour guides and the presenters of night-time radio, and the archives of radio art, sound walks, theatre for a single spectator and audio guides. The leading candidate of this project is a trick of this kind, an editor's blurring of speech. Write down at least sixty tricks, each in one line with its source. Which of them could a device now perform live, for one person, on material of that person's own?` },
  { key: 'before-screens', kind: 'register', slice: `Pleasures from before screens, about 1850 to 1980: parlour games, almanacs and household books, commonplace books and autograph albums, music boxes and player pianos, the stereoscope and the slide evening, early entertainments by radio and by telephone (concerts and news sent down the telephone line, request programmes, dial-a-joke and dial-a-prayer lines), novelties from mail-order catalogues, and museum collections of such things. Whole populations tested them, and many died with their medium and not from lack of love. Which of them has no heir today?` },
  { key: 'toys-not-games', kind: 'register', slice: `Software toys: things on a screen that are played with and cannot be won. The shelves marked toy, calm or "not a game" in the large shops for independent games, the desktop pets and screen savers of the 1990s, the "software toys" of that decade, small web toys and generative pictures that people passed round, the archives of Flash, and wallpaper programs with millions of users. Also this project's own census, which threw out 6,297 rows as game, catalogue or pure content, often by keyword: its ledgers are in round-two/research/census/ and you may read those rows again for toys. Which toys were loved, which died with their platform, and which pleasure has no heir on the phone, the watch or the television?` },
  { key: 'aids-for-everyone', kind: 'register', slice: `Catalogues of aids for daily living and the craft of occupational therapists: the national databases of assistive products in Europe and the archived American one, the directory of apps kept by blind users of phones, the lists of societies for people with poor hearing or sight, and what occupational therapists teach people to do at home. Captions and audiobooks were made for a few and are now used by most people. Which other aids and tricks have no version for everyone?` },
  { key: 'complaint-registers', kind: 'register', slice: `Registers of complaints: public databases of consumer complaints with the complainants' own words, the yearly reports of national consumer centres in Japan, Germany, Britain and France, the ombudsmen for telephones, post and transport, and the surveys of everyday annoyances that are published each year. Failures that repeat every year and that nobody fixes. Leave out what only a law or the company itself can fix. Keep what a person's own device could prevent, soften or turn round, and leave out anything that is only a reminder or a tracker.` },
  { key: 'crowdfunding-missed', kind: 'register', slice: `Crowdfunding that the earlier census of this project did not reach: the largest Japanese site after early 2021, the Korean, Taiwanese and Chinese sites, including the crowdfunding shelves of the large Chinese shops, and the second-largest American site before March 2019. Things that many people paid for in advance: software, and gadgets whose job a phone, earphones, a watch or a television could do today. Read in the original languages, and give the number of backers and the outcome for each row.` },
]

const KIND = { register: REGISTER }

const fill = (s, map) => Object.keys(map).reduce((t, k) => t.split('@@' + k + '@@').join(map[k]), s)
const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('lost ' + opts.label + ': ' + (e && e.message)); return null }
}
const clip = (x, n) => {
  const s = String(x == null ? '' : (typeof x === 'string' ? x : JSON.stringify(x))).split(/\s+/).join(' ').trim()
  return s.length > n ? s.slice(0, n) + '…' : s
}


// ---------------------------------------------------------------- Seek
phase('Seek')
log(JOBS.length + ' researchers')
const found = await parallel(JOBS.map(j => () =>
  safe(fill(HEAD + KIND[j.kind] + TAIL, { SLICE: j.slice, DIR: 'wave7', KEY: j.key, SEARCHES: '30' }),
    { label: 'seek ' + j.key, phase: 'Seek', schema: SCHEMA, effort: 'high', model: 'opus' })))
const foundOut = {}
JOBS.forEach((j, i) => { foundOut[j.key] = found[i] })

const all = []
JOBS.forEach((j, i) => {
  const r = found[i]
  if (!r || !Array.isArray(r.ideas)) return
  r.ideas.slice(0, 3).forEach(x => { if (x && x.name) all.push({ id: 'Z' + (all.length + 1), key: j.key, idea: x }) })
})
log(all.length + ' ideas handed back by ' + found.filter(Boolean).length + ' of ' + JOBS.length + ' researchers')

const entry = (e, n) => {
  const x = e.idea
  return '### ' + e.id + '. ' + clip(x.name, 120)
    + '\nResearcher: ' + e.key + '. Group claimed: ' + x.group + '. Device: ' + clip(x.device, 80) + '. Needs camera glasses: ' + (x.glasses_only ? 'yes' : 'no') + '. Researcher\'s scores: new or different ' + x.score_new + ', people would use ' + x.score_use + ', can be built ' + x.score_build + '.'
    + '\n- What it is: ' + clip(x.what_it_is, 500)
    + '\n- Where it comes from: ' + clip(x.origin, 320)
    + '\n- The record of real people: ' + clip(x.record_of_use, Math.round(1100 * n)) + ' Read in full by the researcher: ' + (x.read_in_full ? 'yes' : 'no') + '.'
    + '\n- Who wants it today, and the evidence: ' + clip(x.wanting, Math.round(900 * n))
    + (x.ordinary_day ? '\n- An ordinary day: ' + clip(x.ordinary_day, Math.round(520 * n)) : '')
    + '\n- What exists today, and where the researcher looked: ' + clip(x.exists_or_tried, Math.round(900 * n))
    + (x.tried_by ? '\n- Who built it, when, and what happened afterwards: ' + clip(x.tried_by, Math.round(600 * n)) : '')
    + (x.stated_cause ? '\n- What held it back, and in whose words: ' + clip(x.stated_cause, Math.round(560 * n)) : '')
    + '\n- Why now, or why never: ' + clip(x.why_now_or_why_never, Math.round(760 * n))
    + '\n- Best argument against: ' + clip(x.argument_against, Math.round(560 * n))
    + (n >= 1 && Array.isArray(x.sources) && x.sources.length ? '\n- Sources named by the researcher: ' + clip(x.sources.slice(0, 6).join(' ; '), 700) : '')
}

if (!all.length) return { found: foundOut, ideas: [], picked: [], untested: [], n_ideas: 0, note: 'no ideas were handed back' }

// ---------------------------------------------------------------- Judge
const QUOTES = `WHAT THE PERSON ASKED FOR, IN THEIR WORDS
"Dig much deeper, and this time aim for something that has never been done. Bring me ten candidates:
- Five NEVER DONE: you searched hard and found no product, past or present, that does it.
- Five TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real."
"Broadly useful still applies: the vast majority of people, and fully valuable to one person alone. It should also be exciting. Leave out another to-do list, planner, tracker or reminder app unless it does something truly new."
"'Never done' means you looked hard and found nothing. Say where you looked and how sure you are. Also say why nobody has done it: a missing idea, technology that was not ready, or a good reason not to."
"For each TRIED BUT FAILED candidate, name who tried, when, what happened and why it failed, with evidence. Then say what is different now. If nothing is different, it does not make the list."
"Aim for five in each group and do your best. Do not pad. If you cannot find five that honestly pass, give me fewer and say so."
Later the person added that camera glasses are not broadly useful, because few people own them: an idea that needs them is judged and ranked like any other, but the five in each group must all work without glasses.
`

const ALONE = `You work alone, from the text below, and you need no tools at all: do not search the web, do not read or write any file, and NEVER call a tool whose name begins with mcp__hearthbot__. You know nothing about the person who commissioned this and must not try to find out. Do not name any AI model in your answer.`

const FOUR = `Four candidates already stand from earlier work. Their scores, out of 10, for "new, or something truly different now", "people would use it" and "a small maker can build it":
- Never done: talk that melts into a murmur as you fall asleep to it (7, 4, 7); one spot on your own face followed through your old photos (5, 3, 5); your own untidy room shown live as a cleaning game that sounds a note each time you put one thing right (6, 3, 5).
- Tried but failed: getting back the pictures other people took of you (6, 4, 6).
None of the four has ever been tried on real people.`

const JHEAD = `You are one of three independent judges for a small research project. ` + ALONE + `

` + QUOTES + `
WHAT YOU JUDGE
New ideas from about twenty researchers, listed below with the ids Z1, Z2 and so on. This wave read sources that no researcher of the project had opened: archives of weekend programming contests, public grants, what people ask helplines and advice columns, videos, catalogues of camera effects, low-star reviews, search suggestions, old snapshots of the app stores, software that people made for themselves, collections of people's own words, the crafts of people who shape attention, pleasures from before screens, software toys, aids for daily living, complaint registers and crowdfunding sites that had been missed. Each idea has only its own researcher's search behind it. In earlier rounds about half of such "nobody does this" claims fell when a fresh researcher looked, usually to a small app a few months old, to a feature of a large product, or to a large assistant that does it when simply asked.

` + GROUPS + `
` + FOUR + `
A new idea is worth a test only if it could honestly stand beside these or above them. The twelve that the three judges rank highest will each be handed to a fresh researcher who tries to break it.

HOW TO WEIGH WANTING
It is what the earlier candidates lack, so weigh shown wanting above anything a researcher merely believes, and weigh it for exactly what it is. People who already do the thing by hand, pay for a clumsy version of it, make it for themselves, or do it again every day though nobody makes them count for much. A survey answer, a forum thread with a few voices, a prize from a jury, or a researcher's own sense that people would love it count for little. A new ability is no evidence of wanting at all.

YOUR LENS
@@LENS@@

HOW TO ANSWER
1. Merge ideas that are the same idea found by two researchers, and say so.
2. Give every idea a verdict, "strong", "possible" or "falls", with one or two sentences that name the deciding fact. Use the researchers' scores as one person's guess and not as evidence.
3. Mark each idea that needs camera glasses, and each idea that only the maker of the phone, the television, the photo library or the music service could build.
4. Rank your best twelve, best first. Leave out any idea you judged "falls", even if that leaves fewer than twelve. For each, give the group it belongs to, why it is there, and the one question whose answer would decide it, put so that a researcher can go and answer it.
5. Say in four or five sentences what you make of the whole set.

THE IDEAS
@@DOSSIER@@
`

const JSCHEMA = {
  type: 'object',
  properties: {
    verdicts: { type: 'array', items: { type: 'object', properties: {
      ids: { type: 'array', items: { type: 'string' }, description: 'the ids this verdict covers, such as "Z7"; more than one only for the same idea found twice' },
      name: { type: 'string' },
      verdict: { type: 'string', enum: ['strong', 'possible', 'falls'] },
      reason: { type: 'string' },
      needs_glasses: { type: 'boolean' },
      only_platform_owner_can_build: { type: 'boolean' },
    }, required: ['ids', 'name', 'verdict', 'reason'] } },
    ranking: { type: 'array', items: { type: 'object', properties: {
      rank: { type: 'integer' }, ids: { type: 'array', items: { type: 'string' } }, name: { type: 'string' },
      group: { type: 'string', enum: ['never done', 'tried but failed'] },
      why: { type: 'string' }, deciding_question: { type: 'string' },
    }, required: ['rank', 'ids', 'name', 'group', 'why', 'deciding_question'] }, description: 'at most twelve, best first' },
    overall: { type: 'string' },
  },
  required: ['verdicts', 'ranking', 'overall'],
}

const LENSES = [
  ['person', `The ordinary person. Picture people of every age and trade in several countries, most of whom never read about technology. Of each idea ask: would most of them want this, would they come across it without being told, would they tell a friend, and would they still use it after a month? An idea that delights once and is then forgotten is worth less than one that comes back by itself.`,
    'As the ordinary person. Judge as someone with no interest in technology would. Would I notice this, try it, and still be using it in a month? Say which ideas are a delight for one evening and which would become part of a day.'],
  ['doubter', `The doubter. You have watched "nobody does this" turn out false again and again. Of each idea ask: does this already exist under another name, would a large assistant do it today when simply asked, will the owner of the phone, the photo library or the music service add it in one release, can anyone but that owner build it at all, and for "tried but failed", is the cause of the failure really shown and really gone? Prefer ideas whose value lies in a moment, a place, a sensor or a store of material that a chat window does not have.`,
    'As the doubter. Assume every idea is weaker than its researchers say. Look for the reason it fails: it exists already, it is one feature away from a large product, the need is thin, the technique will not work, or nobody would go looking for it. Pass only what survives that.'],
  ['brief', `The reader of the request. Take the person's words quoted above one at a time and apply them as written, nothing stricter and nothing looser: the vast majority of people; fully valuable to one person alone; exciting; not another list, planner, tracker or reminder; and for "tried but failed", a real need, a real failure with who, when and why, and something different now that touches the reason for the failure.`,
    "By the letter of the request. Hold each idea to the person's own words, neither stricter nor looser. Check for each one that the dossier really shows what the words demand: for never done, a hard search that found nothing and a reason why nobody did it; for tried but failed, who, when, what happened, why, and what is different now."],
]

phase('Judge')
let jdossier = all.map(e => entry(e, 0.7)).join('\n\n')
if (jdossier.length > 330000) jdossier = all.map(e => entry(e, 0.5)).join('\n\n')
if (jdossier.length > 330000) jdossier = all.map(e => entry(e, 0.35)).join('\n\n')
log('judges read ' + all.length + ' ideas, ' + jdossier.length + ' characters')
const judges = await parallel(LENSES.map(l => () =>
  safe(fill(JHEAD, { LENS: l[1], DOSSIER: jdossier }), { label: 'judge ' + l[0], phase: 'Judge', schema: JSCHEMA, effort: 'high', model: 'opus' })))
const judgeOut = {}
LENSES.forEach((l, i) => { judgeOut[l[0]] = judges[i] })

// ---------------------------------------------------------------- choose what to test
const byId = {}
all.forEach(e => { byId[e.id] = e })
const norm = x => { const m = String(x == null ? '' : x).toUpperCase().match(/Z\d+/); return m && byId[m[0]] ? m[0] : null }
const parent = {}
all.forEach(e => { parent[e.id] = e.id })
const find = x => { while (parent[x] !== x) x = parent[x]; return x }
const idNum = x => Number(x.slice(1))
const union = (a, b) => { const ra = find(a), rb = find(b); if (ra === rb) return; if (idNum(ra) < idNum(rb)) parent[rb] = ra; else parent[ra] = rb }
const live = judges.filter(Boolean)
live.forEach(j => (j.ranking || []).forEach(r => {
  const ids = (r.ids || []).map(norm).filter(Boolean)
  ids.slice(1).forEach(x => union(ids[0], x))
}))
const G = {}
const grp = id => { const r = find(id); if (!G[r]) G[r] = { root: r, ids: [], score: 0, ranks: [], groups: [], questions: [], falls: 0, glasses: 0, platform: 0 }; return G[r] }
all.forEach(e => { grp(e.id).ids.push(e.id) })
live.forEach((j, n) => {
  const seen = {}
  const rk = (j.ranking || []).slice().sort((a, b) => (a.rank || 99) - (b.rank || 99))
  rk.forEach((r, i) => {
    const ids = (r.ids || []).map(norm).filter(Boolean)
    if (!ids.length || i >= N_TEST) return
    const g = grp(ids[0])
    if (seen[g.root]) return
    seen[g.root] = true
    g.score += N_TEST - i
    g.ranks.push(i + 1)
    if (r.group) g.groups.push(r.group)
    if (r.deciding_question) g.questions.push(clip(r.deciding_question, 420))
  })
  const flag = {}
  ;(j.verdicts || []).forEach(v => (v.ids || []).map(norm).filter(Boolean).forEach(id => {
    const g = grp(id)
    const f = flag[g.root] = flag[g.root] || {}
    if (v.verdict === 'falls') f.falls = true
    if (v.needs_glasses) f.glasses = true
    if (v.only_platform_owner_can_build) f.platform = true
  }))
  Object.keys(flag).forEach(r => { if (flag[r].falls) G[r].falls++; if (flag[r].glasses) G[r].glasses++; if (flag[r].platform) G[r].platform++ })
})
let cands = Object.keys(G).map(r => G[r])
cands.forEach(g => {
  const t = g.groups.filter(x => x === 'tried but failed').length
  g.group = g.groups.length ? (t * 2 > g.groups.length ? 'tried but failed' : (t * 2 === g.groups.length ? byId[g.root].idea.group : 'never done')) : byId[g.root].idea.group
  g.name = clip(byId[g.root].idea.name, 90)
})
if (!live.length) {
  log('no judge answered: ranking by the researchers\' own scores')
  cands.forEach(g => { const x = byId[g.root].idea; g.score = (x.score_new || 0) + 2 * (x.score_use || 0) })
}
const cmp = (a, b) => b.score - a.score || idNum(a.root) - idNum(b.root)
cands.sort(cmp)
const ranked = cands.filter(g => g.score > 0)
const barred = ranked.filter(g => g.glasses >= 2 || g.platform >= 2)
barred.forEach(g => log('ranked but not tested (camera glasses, or only the platform owner can build it): ' + g.root + ' ' + g.name))
const eligible = ranked.filter(g => !(g.glasses >= 2 || g.platform >= 2))
const picked = []
const add = g => { if (g && picked.indexOf(g) < 0 && picked.length < N_TEST) picked.push(g) }
eligible.filter(g => g.group === 'tried but failed').slice(0, 4).forEach(add)
eligible.filter(g => g.group === 'never done').slice(0, 4).forEach(add)
eligible.forEach(add)
picked.sort(cmp)
picked.forEach((g, i) => { g.tkey = 't' + (i + 1 < 10 ? '0' : '') + (i + 1) + '-' + g.root.toLowerCase() })
eligible.filter(g => picked.indexOf(g) < 0).forEach(g => log('ranked but not tested (below the best ' + N_TEST + '): ' + g.root + ' ' + g.name + ', score ' + g.score))
log('to be tested: ' + picked.map(g => g.root + ' ' + g.name + ' [' + g.group + ', ' + g.score + ']').join(' | '))

return {
  found: foundOut,
  ideas: all.map(e => ({ id: e.id, researcher: e.key, name: e.idea.name, group: e.idea.group })),
  judges: judgeOut,
  ranked: ranked.map(g => ({ ids: g.ids, name: g.name, group: g.group, score: g.score, ranks: g.ranks, falls: g.falls, glasses: g.glasses, platform: g.platform, tested_as: g.tkey || null })),
  picked: picked.map(g => ({ root: g.root, ids: g.ids, name: g.name, group: g.group, score: g.score, ranks: g.ranks, questions: g.questions, tkey: g.tkey,
    text: g.ids.map(id => entry(byId[id], 1)).join('\n\n') + '\n\nThe judges would place it in the group: ' + g.group + '.' })),
  untested: ranked.filter(g => picked.indexOf(g) < 0).map(g => ({ root: g.root, name: g.name, group: g.group, glasses: g.glasses, platform: g.platform, what: clip(byId[g.root].idea.what_it_is, 260) })),
  n_ideas: all.length,
}
