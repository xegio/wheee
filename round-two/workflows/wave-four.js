export const meta = {
  name: 'wave-four-seek',
  description: 'Wave four, first run: 35 researchers read records of things that were tried with real people and never offered to the public (research prototypes, trial findings, patents that never shipped); three judges rank what they bring back',
  phases: [
    { title: 'Seek', detail: '27 readers of registers of research prototypes, 5 readers of trial findings, 3 readers of patents that never shipped', model: 'opus' },
    { title: 'Judge', detail: 'three judges read every idea and rank the best twelve', model: 'opus' },
  ],
}

const N_TEST = 12

const PROJECT = `THE PROJECT
A person asked for ideas for software that would be broadly useful: valuable to the vast majority of people, fully valuable to one person alone (nobody else has to join), and exciting. Not another to-do list, planner, tracker or reminder unless it does something truly new. They want two groups of candidates, in these words:
- "NEVER DONE: you searched hard and found no product, past or present, that does it." With why nobody has done it: a missing idea, technology that was not ready, or a good reason not to.
- "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." With who tried, when, what happened, why it failed, and what is different now. "If nothing is different, it does not make the list."
`

const GROUPS = `HOW THE TWO GROUPS APPLY IN THIS WAVE (the project's own reading of the person's words)
- A thing that a research team or a student built and tried with people, and that never reached the public, is "tried but failed" and not "never done". It passes only if its makers themselves name what held it back, in the paper, in a later paper, a talk or an interview, and if that obstacle is gone today. "The project ended" alone is not a cause that anything today changes.
- An idea drawn from a trial finding, or a feature that was patented and never built, is "never done" if no product delivers it. The trial or the patent must be named.
- Whatever its origin, a product with many users that does the same job today ends the idea. A copy that almost nobody uses means that few people want it, unless its failure has a named cause that no longer holds.
`

const HEAD = `You are one of about thirty-five researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `
WHERE THE SEARCH STANDS
Three large waves are done. A census read 35,886 rows of registers of dead products. Inventors wrote down several hundred ideas, and fresh researchers tried to prove that the best of them exist. A third wave started from wanting that can be counted and from causes of failure that no longer hold. Four candidates stand and none is strong: each scores 3 or 4 out of 10 on "people would use it", because none has ever been tried on real people and nobody was found asking for it. Each list should hold five. They hold three and one:
- Never done: talk that melts into a murmur as you fall asleep to it; one spot on your own face followed through your old photos; a private sound when you walk into your own room.
- Tried but failed: getting back the pictures other people took of you.
This wave is a search of a different kind. It looks only where a record of real people already exists: things that were built and tried with people and never offered to the public, findings from trials, and features that makers patented and never shipped.
Read round-two/research/judged-so-far.md first: one line for every idea already judged. Do not hand one of them back unchanged. A new fact that overturns a line is welcome.

` + GROUPS + `
WHAT THE EARLIER WAVES TAUGHT
- In late 2026 almost any "app that does X with a language model in a chat window" exists five to forty times with no users, and the large assistants do most things when simply asked. Ask of every idea: would a general assistant already do this when simply asked? If yes, drop it, unless the value lies in the moment, the place, the sensor or the material, which a chat window does not have.
- A hard search that finds nothing is weak evidence. About half of the ideas called new turned out to exist as a tiny app a few months old, and two of the best ideas of the last wave fell at a second look: changing the key of any song to suit your voice (an app for disc jockeys with tens of thousands of ratings does it) and answering a podcast aloud as you listen (a university laboratory built it in 2003 and a company in 2011). Search the stores by what the thing does, in several wordings and languages, before you call anything new.
- "It exists, with little use after years" is a sign that few people want it. A copy with many users ends the idea.
- A single small study proves little. The first candidate of this project died because the study it rested on did not say what was claimed for it. Read in full whatever you lean on, and report what it does not show.
- The ideas that lasted attach to something people already do every day, give their benefit the same day, and need no record kept. The commonest weakness was "a delight for one evening": say why a person would come back in the second week.

THE BAR
- Any device that a large share of people already own counts: phone, computer, earphones, watch, television, car screen, home speaker, e-reader, games console. Glasses with a camera are not widely owned: an idea that needs them is welcome but must be marked glasses_only. A thing that needed hardware of its own when it was built counts only if a device people already own can do the same job today.
- A pleasure counts as much as a problem. Delight, play, beauty, wonder and meaning are welcome.
- One person alone must get the full value on the first day, with no record to keep up and nobody to persuade.
- A record of real use counts for more than anything a researcher believes. Twenty households that lived with a thing for two months and did not want to give it back are worth more than a clever idea that nobody tried. Say exactly what the record is: who, how many, where, how long, what was measured, what came out, and what it does not show.
- Leave out ideas that only the maker of the phone, the television, the photo library or the music service could build, unless you show how an outside developer reaches what it needs.
`

const PROVE = `Try to prove that each of your best four already exists: Apple's and Google's stores searched by what the thing does in several wordings, GitHub, the browser add-on stores, web searches in English and two other languages, and the question whether an assistant or a large product does it when simply asked. Be honest: most will exist. A copy with many users ends the idea. A tiny unused copy means that few people want it, unless you can name why it failed and what is different now.`

const PROTO = `
YOUR JOB: READ ONE REGISTER OF THINGS THAT WERE BUILT AND TRIED WITH PEOPLE AND NEVER OFFERED TO THE PUBLIC

THE REGISTER
@@SLICE@@

Researchers and students have built thousands of things for everyday life, put them into people's hands or homes, written down what happened, and moved on. Most never became products: the grant ended, the hardware had to be made by hand, the recognition was not good enough, the phone of the time could not do it. One earlier researcher of this project skimmed the six largest conferences by title, in order of citations, read about 1,400 titles and kept one idea. You go deeper: by signs of real use and not by fame, with abstracts read, and below the well-known papers. A good thing behind a dull title is what was missed.

HOW TO WORK
1. Get the register itself as a list, not articles about it. For published papers the fastest way is OpenAlex, a public index made for programs, which answers from this machine without a key. Find a venue's id with https://api.openalex.org/sources?search=NAME and then page through its papers year by year with https://api.openalex.org/works?filter=primary_location.source.id:ID,publication_year:YEAR&per-page=200&page=1&select=id,title,publication_year,cited_by_count,doi,open_access,abstract_inverted_index (page numbers work and the "cursor" method does not; the abstract comes as an index of words that a few lines of Python turn back into text; adding ,title_and_abstract.search:WORD to the filter searches inside titles and abstracts). Some proceedings are filed under a book series or another name, so check a year you know. Keep the downloaded lists in your scratch folder and read them there with small scripts of your own. For project archives, shows and theses, read the archive's own index pages. If the register cannot be listed, say so and work from the best index you can find.
2. Go through it and write one line in your notes for every row that passes this first sieve: a thing was built (software, a device, a service) for ordinary people in daily life, at home, on the way, with family, at leisure, at table, in bed, and people used it outside a laboratory session or at least tried it. One line each: year, name or title, what it did, who used it and for how long, the result in a few words. Aim for at least a hundred and fifty such rows, spread over all the years of the register, the early years as much as the recent ones. Words that mark real use: field study, field trial, deployment, in the wild, households, families, weeks, months, diary, lived with, probe. Say in your notes how many rows the register holds, how many you looked at, and how you sieved. Leave out: tools for work, for programmers and for researchers; things for one illness or one disability, unless most people would want them too; teaching in schools; studies of behaviour with nothing built; video games as such; and anything that needs other users to be there.
3. Mark twenty to thirty rows for a second look: people used it for weeks and went on using it; they asked to keep it; they said it changed an ordinary day; it gave a pleasure and not only a function; one person alone got the full value.
4. For the best six, read the paper or the project record in full, not the abstract. Open copies are usually at the authors' or the university's pages, on arXiv, or at the address that OpenAlex gives as open access, and a paper may be fetched as one file and read with pdftotext. Write down: who built it and where; who used it, how many people, where and for how long; what was measured and what came out, with numbers and with the users' own words; what the authors say it does not show; and what the authors themselves say held it back or would be needed to make it real. Then find out what happened afterwards: later papers by the same people, a spin-off, an app, a product by someone else.
5. Test the present. Does a product do this today, and how much is it used (ratings in several countries, installs, with the date)? Search the stores by what the thing does, in several wordings and in English and two other languages, and ask whether a large assistant or a large product does it when simply asked. Most will exist: say so honestly and drop them, unless the well-used product does only a part and you can name the part that is missing. For the ones that are left, say what is different now: what a phone, earphones, a watch, a television or a home speaker of 2026 can do, or what an outside developer is now allowed to do, checked on the maker's own developer page, that removes what held the thing back. Memory is not reliable for anything after 2024.
6. Hand back at most three candidates, best first, each in its strongest honest form for 2026: you may narrow it, move it to a device people already own, or keep only the part people loved. Fewer is fine, and none is an honest answer. Spend about half of your effort on steps 1 to 3 and half on steps 4 to 6.
`

const TRIAL = `
YOUR JOB: FIND WHAT TRIALS HAVE SHOWN TO MAKE AN ORDINARY DAY BETTER, THAT SOFTWARE COULD DELIVER AND NOBODY OFFERS

THE FIELD
@@SLICE@@

Psychologists, sleep researchers and others have tested thousands of small things on people under controlled conditions. Some findings held when others repeated them, and many did not. A product that delivers the working part of a finding that held, inside something people already do, would start with what every candidate of this project lacks: evidence from real people.

HOW TO WORK
1. List the findings of your field: at least forty, one line each in your notes. The finding in plain words; the best trial or pooled analysis with its year, the number of people and the size of the effect; and how well it has held: repeated by others, tested in a large trial registered in advance, pooled in an analysis that corrects for unpublished failures, or failed when repeated. Use review articles and pooled analyses to find them, then go to the trials. Europe PMC and OpenAlex are public indexes made for programs and cost no web searches, and if your tools include a PubMed search you may use it.
2. Keep only findings that held when repeated, that concern healthy ordinary people and not patients, whose working part software on a device people already own could deliver to one person alone, and whose benefit comes the same day or the same week. Be strict.
3. For the best eight, read the main trials in full, not the abstracts: who was studied and how many, what exactly was done to them, what was measured, the size of the effect and how long it lasted, what the authors say it does not show, and every failed repetition you can find. Then search whether a product delivers that working part today and how much it is used. Many will: apps for well-being and sleep exist by the thousand. Look for the finding that no product delivers in the form that was tested, or that products bury under a diary, a streak or a course.
4. Invent from what is left: at least twelve ideas, one line each in your notes. Each delivers one tested working part inside something people already do, with nothing to keep up: no diary, no course, no streak, no score.
5. ` + PROVE + `
6. Hand back at most three ideas, best first: the ones that survived your own search. For each, name the trials it rests on and say plainly what they do not show. Fewer is fine, and none is an honest answer. Put every finding and every idea you wrote down, with one line on why it was dropped, in your notes file.
`

const PATENT = `
YOUR JOB: READ WHAT THE MAKERS OF EVERYDAY DEVICES PATENTED AND NEVER SHIPPED

THE REGISTER
@@SLICE@@

Large makers patent far more features than they ship. Their engineers thought the feature worth a patent, the company never built it, and in some cases an outside developer could build it today on devices people already own. Patents filed before about 2006 have run out, and many applications were abandoned.

HOW TO WORK
1. Read the register and write one line per row in your notes, for at least a hundred and twenty rows spread over the years: year, maker, number, and what the feature would do for a person. Sources: the public archives and news sites that follow these makers' patents, read year by year (name them in your notes), and the patent pages themselves at patents.google.com or Espacenet. Leave out: chips, radios, batteries and manufacturing; advertising and ways of keeping people inside a shop; and anything that watches the user in a way they would dislike.
2. Sort them. Which never shipped, in that maker's products or anyone else's? Which could an outside developer build in late 2026 on devices people already own? Check on the makers' developer pages what is open: memory is not reliable for anything after 2024. Which would give one person a pleasure or a help on an ordinary day?
3. For the best twelve, open the patent itself and read the description and the first claim. Note its status today as the patent page gives it: in force and until when, run out, or abandoned. A patent in force that a small maker would infringe is a good reason not to build: say so. Then check hard that the feature never shipped, and look for signs that people want it: the reaction when the patent was reported, what people already do by hand, add-ons, wishes in forums, with numbers. A patent by itself is no evidence that anybody wants the thing.
4. ` + PROVE + `
5. Hand back at most three ideas, best first: the ones that survived your own search. Fewer is fine, and none is an honest answer. Put every row you marked, with one line on why it was dropped, in your notes file.
`

const RULES = `
HOUSE RULES
- In the repository write exactly one new file and touch no other: your notes, round-two/research/@@DIR@@/@@KEY@@.md. Start it by your twelfth tool call and add to it as you go, so nothing is lost if you are stopped. Lists, papers and anything else you download go in your scratchpad directory (the one your environment names), in a subfolder wave4-@@KEY@@, and never in the repository. If you have no scratchpad directory, use /tmp/wave4-@@KEY@@.
- Log every page and paper you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most @@SEARCHES@@ for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open at most twelve pages with it yourself, the ones that decide something, and when it refuses, work from search results and note what you could not open.
- Public interfaces that are made for programs cost no web searches and may be asked by a short script of your own: OpenAlex, Crossref, arXiv, Europe PMC, Apple's store search and lookup, GitHub's, Wikipedia's, the Hacker News search, the Wayback Machine's availability check. Ask one request at a time with a second between requests, and no more than about two hundred requests to any one of them in all. DBLP and Semantic Scholar refuse requests from this machine: do not try them. A paper, thesis or report that is openly available may be fetched as one file and read as text (pdftotext is installed).
- If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
- Stop and hand back after about ninety tool calls, with whatever you have.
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
    origin: { type: 'string', description: 'where it comes from: the paper, project, trial or patent, with its makers, their institution, the year and the address' },
    record_of_use: { type: 'string', description: 'the record of real people: who used it or was tested, how many, where and for how long, what was measured, what came out with numbers and with their own words, and what the authors say it does not show. For a patent write "none: a patent"' },
    read_in_full: { type: 'boolean', description: 'true only if you read the full text of the paper, thesis, report or patent, and not just the abstract' },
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
    seed_findings: { type: 'string', description: 'four to six sentences: what the register or the field holds, how many rows you looked at and how you sieved them, and the strongest things you found' },
    rows_written_down: { type: 'integer' },
    ideas: { type: 'array', items: IDEA, description: 'at most three, best first' },
    dropped: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, why: { type: 'string' } }, required: ['name', 'why'] }, description: 'up to ten of the better rows or ideas you dropped, one line each' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'seed_findings', 'ideas'],
}

const JOBS = [
  { key: 'chi-2000-2010', kind: 'proto', slice: `The yearly proceedings of CHI (the ACM Conference on Human Factors in Computing Systems), full papers and notes, 2000 to 2010. These are the years of the first camera phones, of digital photo frames, of displays in the home that showed where the family was, and of "technology probes" put into families' houses. The phone of the time could do little, and many things were built from special hardware. Look hardest at those that a phone, earphones or a home speaker of 2026 could do with no special hardware at all.` },
  { key: 'chi-2011-2016', kind: 'proto', slice: `The yearly proceedings of CHI (the ACM Conference on Human Factors in Computing Systems), full papers and notes, 2011 to 2016. The years of the first smartphones in research: apps handed to twenty or two hundred people for some weeks, lock screens and notifications as places to put something, and the first studies run in the app stores themselves with thousands of users. Many of these apps were taken down when the study ended. Check that for each of the best.` },
  { key: 'chi-2017-2021', kind: 'proto', slice: `The yearly proceedings of CHI (the ACM Conference on Human Factors in Computing Systems), full papers, 2017 to 2021. Voice assistants and home speakers, earphones as computers, watches, the first recognition that ran on the device itself, and the studies of 2020 and 2021, when people were shut in and their homes were the only place left to study.` },
  { key: 'chi-2022-2026', kind: 'proto', slice: `The yearly proceedings of CHI (the ACM Conference on Human Factors in Computing Systems), full papers, 2022 to 2026. The years of language models. Be careful here: a prototype of 2023 that puts a language model in a chat window has usually become forty apps since. Look for the ones whose value lies in a moment, a place, a sensor or the person's own material, and for field studies of several weeks. Check each of the best against the stores with special care, because the makers of these often released them.` },
  { key: 'chi-side-rooms', kind: 'proto', slice: `The side rooms of CHI, 2000 to 2026: its extended abstracts. Late-breaking work, the demonstrations (called Interactivity), alt.chi, the student design competition and the student research competition. Thousands of short papers about things that were built, shown to visitors or tried by a handful of people, and never followed up. The record here is thinner than in full papers: a demonstration tried by conference visitors is weak evidence, and a week in ten homes is better. Use these rows to find things, and then look for a longer study of the same thing by the same people.` },
  { key: 'ubicomp', kind: 'proto', slice: `UbiComp, the conference on ubiquitous computing, 2001 to 2016; its sister conference Pervasive, 2002 to 2012; the journal that replaced both in 2017, the Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (known as IMWUT); and the symposium on wearable computers (ISWC). This field put sensors into homes, pockets and clothes long before phones and watches had them. A great many of its prototypes needed hardware that the researchers built by hand and that now sits inside phones, watches and earphones. That is the first thing to look for.` },
  { key: 'uist-iui', kind: 'proto', slice: `Two conferences about what software could do if it were cleverer. UIST (User Interface Software and Technology), 2000 to 2026: new techniques, most of them tested only in a short laboratory session, which is weak evidence, so look for the few that people used for days, and for techniques that failed only because recognition was not good enough then. IUI (Intelligent User Interfaces), 2000 to 2026: assistants, recommenders and agents built with the weak machine intelligence of their day, many of them tried with people. Their makers often wrote exactly what did not work well enough. Be warned: where recognition crossed the line of usefulness, dozens of apps usually followed within months.` },
  { key: 'cscw', kind: 'proto', slice: `CSCW (Computer-Supported Cooperative Work and Social Computing), 2000 to 2026, with GROUP and ECSCW. Most of this register is about workplaces and online communities, which are not wanted here. Read it for its other half: families, couples, households, neighbours, grandparents and grandchildren, the dead and the bereaved. The bar is hard here: one person alone must get the full value, without the other side installing anything. Keep the things that one person used by themselves, or that worked with what the others already do anyway.` },
  { key: 'on-the-move', kind: 'proto', slice: `On the move. MobileHCI, the conference on people and mobile devices, 1998 to 2026; the conference on Mobile and Ubiquitous Multimedia (MUM); the journal Personal and Ubiquitous Computing, 1997 to 2026; and AutomotiveUI, the conference on what people do in cars, 2009 to 2026. Walking, waiting, riding, driving, being a passenger, finding the way, being abroad. Early mobile research was held back by phones with no sensors, slow networks and small screens, and car research by the lack of any screen in the car that an outsider could reach. Both have changed.` },
  { key: 'design-research', kind: 'proto', slice: `Design research. DIS (Designing Interactive Systems), 2000 to 2026, and NordiCHI, 2002 to 2026. This is where designers publish things that people lived with: research through design, slow technology, objects for the home, things for remembering, mourning, waiting, celebrating and doing nothing. The studies are small, often five to twenty households, but long, and the papers quote what people said. Pleasure and meaning count here as much as use.` },
  { key: 'things-to-touch', kind: 'proto', slice: `Things you can touch. TEI (Tangible, Embedded and Embodied Interaction), 2007 to 2026, and Creativity and Cognition, 1999 to 2026. Objects, furniture, clothes, jewellery, toys and instruments with a computer inside, built one at a time by hand. Almost none became a product, because each needed hardware of its own. Ask of every row that people loved: could a thing people already own do the same job today? A phone that knows precisely where it is in a room, earphones that know which way the head turns, a watch that taps the wrist, a home speaker, a television.` },
  { key: 'accessibility', kind: 'proto', slice: `ASSETS, the conference on computers and accessibility, 2000 to 2026, with its journal TACCESS. Things built for people who are blind, deaf or old, or who have trouble moving, reading or remembering, and tried with them. Captions, audiobooks and voice control began this way and are now used by everyone. Look for the next of that kind: something tried with a small group that most people would want too, in a noisy room, with their hands full, in the dark, when tired, or in a language they half know. Leave out what helps with one condition only.` },
  { key: 'sound-and-music', kind: 'proto', slice: `Sound and music. ISMIR (the society for music information retrieval), 2000 to 2026; NIME (New Interfaces for Musical Expression), 2001 to 2026; ICAD (the conference on auditory display), 1992 to 2026; and Audio Mostly, 2006 to 2026. Leave out instruments for performers and tools for studios. Look for what was built for ordinary listeners and tried with them: new ways of listening to music, radio and talk, of finding music and finding it again, of singing and playing without skill, of hearing information as sound, of sound at home, on the way and in bed. Most of the ideas that stand in this project are about sound, so this register matters: read it with care and check judged-so-far.md often.` },
  { key: 'play', kind: 'proto', slice: `Play. CHI PLAY, 2014 to 2026; ACE (Advances in Computer Entertainment), 2004 to 2018; Fun and Games, 2006 to 2012; the Foundations of Digital Games conference; IDC (Interaction Design and Children), only where the thing would please an adult too; and the research on pervasive games, which were played in streets and homes with phones (the European project IPerG, 2004 to 2008, and its like). Leave out video games as such. Look for play that was woven into an ordinary day and tried with people: a game for one on the way to work, play with the things in a room, with the weather, with one's own photos, steps or voice. One person alone must be able to play.` },
  { key: 'television', kind: 'proto', slice: `Television and video at home. EuroITV, 2003 to 2013, TVX, 2014 to 2019, and IMX (Interactive Media Experiences), 2020 to 2026, with the demonstrations and the "brave new ideas" of ACM Multimedia. Twenty years of prototypes for the screen in the living room, tried with viewers: programmes that adapt to the viewer, second screens, watching apart and together, television for the ears, finding the moment, channels made for one person. The companies that sold the "second screen" died between 2011 and 2016. Since then the television has become a computer that an outside developer can reach, and the phone can hear what is on.` },
  { key: 'japan-papers', kind: 'proto', slice: `Japan's own research on everyday interaction, in Japanese. WISS (the Workshop on Interactive Systems and Software, yearly since 1993, with its papers open at wiss.org); the Interaction symposium of the Information Processing Society of Japan (インタラクション, yearly since 1997, with hundreds of demonstrations a year); Entertainment Computing (エンタテインメントコンピューティング); and the Human Interface Society (ヒューマンインタフェース学会). Japanese laboratories have a tradition of small, playful inventions for daily life, for the kitchen, the bath, the train, the meal and the television, that are shown once and never leave the country. Read in Japanese and search in Japanese.` },
  { key: 'japan-makers', kind: 'proto', slice: `Japan's registers of things built by young makers with public money or for a prize, in Japanese. The MITOU programme of the Information-technology Promotion Agency (未踏事業, since 2000, with a public list of every funded project and its final report); MITOU Junior; the programme 異能vation of the communications ministry; the hardware contest GUGEN; the Mashup Awards; the yearly open houses of NTT's and NHK's laboratories; and the entertainment division of the Japan Media Arts Festival. Each project was built, shown and judged, and most stopped there. Read in Japanese and search in Japanese.` },
  { key: 'korea', kind: 'proto', slice: `Korea, in Korean. The yearly conference of the HCI Society of Korea (한국HCI학회 학술대회, since 1991) and its journal; the Korean Society of Design Science (한국디자인학회); the open thesis archives of KAIST, whose industrial design department has built things and tried them in homes for twenty years, of Seoul National University and of UNIST; and Samsung's in-house venture programme C-Lab, whose projects have been shown in public since 2016 and of which many were dropped. The abstracts in the paid libraries (DBpia, RISS) are usually free to read. Read in Korean and search in Korean.` },
  { key: 'china', kind: 'proto', slice: `China, in Chinese. Chinese CHI (the international symposium of Chinese CHI, since 2013); the national conference on human-computer interaction (全国人机交互学术会议); the laboratories of Tsinghua University, Zhejiang University and the Chinese Academy of Sciences that build prototypes for daily life; Microsoft Research Asia; and the large student contests in which thousands of teams build and show working things every year (挑战杯, 中国大学生计算机设计大赛, 中国国际大学生创新大赛). Daily life there has its own shapes, and so do its inventions. Read in Chinese and search in Chinese. If the paid library CNKI refuses you, use the abstracts that are free and say what you could not read.` },
  { key: 'medialab-early', kind: 'proto', slice: `The MIT Media Lab from its founding in 1985 to 2010: its groups' project pages, many of which survive only in the Wayback Machine, and its master's and doctoral theses, which are open at dspace.mit.edu and describe each thing and its trial at length. Groups to read whole: Speech Interface and Speech + Mobility, Software Agents, Ambient Intelligence, Tangible Media, Context-Aware Computing, Sociable Media, Affective Computing, Responsive Environments, Interactive Cinema, Hyperinstruments. An idea of this project fell last wave to a thesis from here, a way of talking back to recorded radio, built in 2003. Hundreds of such things were built, tried with a few dozen people and shelved because the hardware and the recognition of the time were not good enough.` },
  { key: 'medialab-late', kind: 'proto', slice: `The MIT Media Lab from 2011 to 2026: the project archive at media.mit.edu, with several thousand project pages, and the theses at dspace.mit.edu. Groups to read whole: Fluid Interfaces, Tangible Media, Affective Computing, Responsive Environments, Living Mobile, Personal Robots, Opera of the Future, Playful Systems, Social Machines, Object-Based Media, Signal Kinetics, and the work on dreams and sleep. Many of these projects needed glasses, headbands or hardware built by hand. Mark those that only work with camera glasses, and look hardest at those that earphones, a watch or a phone can now do.` },
  { key: 'labs-america', kind: 'proto', slice: `The research laboratories of American companies, where things for daily life were built, tried inside the company or with a few hundred people, and never shipped. Microsoft Research in Redmond, and its group in Cambridge in England that studied homes and families and built things for the kitchen wall and the hallway; Xerox PARC, where "calm technology" was named; Interval Research, 1992 to 2000; FX Palo Alto Laboratory, 1995 to 2020; Intel's research laboratories in Seattle and Berkeley, 2001 to 2011; Yahoo Research; HP Labs; IBM's Almaden laboratory; Disney Research, since 2008; Google's Creative Lab and its public "Experiments". Read their project lists and their papers. Products that were launched and then closed are not wanted: the earlier census read those.` },
  { key: 'labs-world', kind: 'proto', slice: `The research laboratories of companies in Asia and Europe. Sony Computer Science Laboratories in Tokyo, Kyoto and Paris, since 1988; NTT's communication science laboratories; the research of Samsung and LG; Philips Research and its HomeLab in Eindhoven, 2002 to 2010, where people lived for days in a house full of sensors, and the "design probes" of Philips Design; Nokia Research Center, until 2014; Deutsche Telekom's laboratories in Berlin; Orange's laboratories; Telefónica's research in Barcelona; the Fraunhofer institutes. Read their project lists, the programmes of their open days, and their papers. Products that were launched and then closed are not wanted: the earlier census read those.` },
  { key: 'media-pilots', kind: 'proto', slice: `Pilots that broadcasters, newspapers and museums ran with their real audience and then dropped. BBC Research and Development, its project archive since about 2005, and BBC Taster, 2015 to about 2022, where the public tried and rated more than two hundred pilots and the BBC published what it learned; the technical laboratory of NHK and its yearly open house; the research of the German, Finnish, Norwegian and Dutch public broadcasters; the laboratories of newspapers (the New York Times R&D Lab, 2006 to 2016, and the Guardian's Mobile Innovation Lab, 2015 to 2018, which wrote up each experiment with its numbers); the experiments of public radio in America; and the digital experiments of large museums. Check these dates and names, which come from memory. The record of real use is the best of this whole wave here: thousands of ordinary people, with ratings.` },
  { key: 'everyday-studios', kind: 'proto', slice: `University studios that build things for everyday life, put them into homes for months and write down what happened. The Interaction Research Studio at Goldsmiths in London (the Drift Table, the Prayer Companion, the Photostroller and many more, since about 2000); the Equator project in Britain, 2000 to 2007; the Mobile Life Centre in Stockholm, 2007 to 2017; the Interactive Institute in Sweden, since 1998; the European "Disappearing Computer" projects, 2001 to 2004; the Everyday Design Studio at Simon Fraser University (Photobox, Olly, the slow games); the Aware Home at Georgia Tech, since 1998; Open Lab at Newcastle; the Mixed Reality Laboratory at Nottingham; and the industrial design departments of Eindhoven and Delft, whose master's theses are open and each include a trial with users. Check these names and dates, which come from memory. Read each studio's own list of projects, and then the papers.` },
  { key: 'design-schools', kind: 'proto', slice: `The degree shows and thesis archives of schools of interaction design, where every year hundreds of students each build one working thing for daily life and show it to visitors. The Interactive Telecommunications Program of New York University, with its winter and spring shows and its thesis archive, many thousands of projects since about 2003; Design Interactions and Design Products at the Royal College of Art in London; the Copenhagen Institute of Interaction Design, since 2008; the Interaction Design Institute Ivrea, 2001 to 2005; Umeå Institute of Design; ECAL in Lausanne; Design Academy Eindhoven; Parsons and the School of Visual Arts in New York; Keio's school of media design and IAMAS in Japan. The record of use is thin here: a show, or a week with a few friends. Use this register for the idea, and count as evidence only what was actually tried.` },
  { key: 'showcases', kind: 'proto', slice: `Juried showcases where working prototypes were tried by thousands of visitors. SIGGRAPH Emerging Technologies, 2000 to 2026, and the same at SIGGRAPH Asia; Laval Virtual in France; the interactive prizes of Ars Electronica in Linz; the International collegiate Virtual Reality Contest in Japan (IVRC, since 1993); the Interaction Awards of the Interaction Design Association, 2012 to 2026; the interaction, speculative and student prizes of the Core77 Design Awards; the James Dyson Award; and the concept prizes of Red Dot and iF where the thing is software or could be. Leave out what needs a headset or a room full of equipment. Look for things that used one of the senses in a way nobody had thought of, and that a phone, earphones or a television could now do at home.` },

  { key: 'trial-mood', kind: 'trial', slice: `Mood, pleasure and meaning in an ordinary day. What has been tested on healthy adults and has held: savouring, looking forward, nostalgia and looking back at ordinary moments, awe, time in nature and its substitutes, music, kindness, novelty and variety, the feeling that time is plentiful, how an experience ends and how it is remembered afterwards. And what has not held: recent reviews found that few of the most recommended ways to be happier rest on trials registered in advance, so sort hard. Start from the large recent reviews and the large repeat studies.` },
  { key: 'trial-memory', kind: 'trial', slice: `Remembering and learning without study. What has been tested and has held about how ordinary people keep what they live through, read, hear and see: being asked instead of reading again, spacing, saying aloud, drawing, sleep after learning, being reminded at the right moment, looking again at pictures of one's own day (studies with cameras worn round the neck), what taking a photo does to the memory of the thing photographed, how fast a day, a book or a holiday is forgotten and what slows that. Flash-card apps exist by the hundred and are not wanted. Look for a tested working part that could act inside what a person already does: reading, listening, watching, travelling, taking pictures.` },
  { key: 'trial-closeness', kind: 'trial', slice: `Closeness between people, from one person's side. What has been tested and has held about feeling close: that people underestimate how glad others are to hear from them, to be thanked, to be praised and to be asked a deeper question; that a voice brings people closer than text does; that answering good news with interest matters more than comfort after bad news; sets of questions that make strangers feel close. Sort what held when repeated from what did not. The idea must give one person the full value without the other side installing anything, and it must not write the person's messages for them, which assistants already do and which people dislike receiving.` },
  { key: 'trial-sleep', kind: 'trial', slice: `Sleep, waking and the body's daily rhythm, in healthy people. What has been tested and has held: light in the morning and in the evening, the parts of the standard treatment for sleeplessness that work by themselves, warmth before bed, writing tomorrow's list before bed, music and sound at bedtime, sounds timed to deep sleep, rocking, slow breathing, how one is woken and what makes the first half hour better or worse, the snooze button, naps and their length, a slow steady beat that is felt or heard, the hours of meals. Sleep apps and trackers exist by the thousand, and falling asleep to speech that melts into a murmur and to a walk taken in the head are already judged in this project, so leave those two alone. Look for a tested working part that no product delivers in the form that was tested.` },
  { key: 'trial-senses', kind: 'trial', slice: `The senses, and what can be done to them through a phone, earphones or a screen. Effects of perception that were tested and repeated, that give pleasure or help, and that have never left the laboratory. Examples to check, which come from memory: spoken words that turn into song when repeated; one's own voice played back slightly changed, which was reported to shift the speaker's mood; sound that changes how food tastes or how a thing feels in the hand; sounds and rhythms that change how fast time seems to pass, how far one walks or how hard an effort feels; one's own footsteps made to sound lighter; sound that seems to come from a place in the room; colour, light and movement at the edge of sight. For each effect: how large it is, how often it has been repeated, whether it works on most people outside a laboratory, and whether any product uses it.` },

  { key: 'patents-apple', kind: 'patent', slice: `Apple. Its patent applications and grants from about 2000 to 2026 for features of the phone, the earphones, the watch, the television box, the home speaker and the car screen that never shipped. Several public sites have followed Apple's patents week by week for twenty years: read their archives year by year. Most of what Apple patents only Apple can build. Keep what an outside developer could build in late 2026 with what Apple has since opened, checked on Apple's developer pages, or what could be built on another maker's devices.` },
  { key: 'patents-platforms', kind: 'patent', slice: `Google, Microsoft, Amazon, Meta, Samsung, Spotify, Netflix and Snap. Their patent applications and grants from about 2000 to 2026 for features for ordinary users of phones, home speakers, televisions, earphones and music and video services that never shipped. News sites report the odd ones as they appear: search year by year, and use the patent pages themselves. Leave out what works against the user: advertising, tracking, reading feelings in order to sell things. Keep what a person would be glad to have and what an outside developer could build in late 2026.` },
  { key: 'patents-makers', kind: 'patent', slice: `Sony, Nintendo, Philips, Disney, Bose, Sonos, Panasonic, Sharp, Casio and the large carmakers. Their patent applications and grants from about 1995 to 2026 for features of consoles, televisions, music players, cameras, toys, earphones, home appliances and cars that never shipped. The games press reports Sony's and Nintendo's patents as they appear, and Japanese makers file many small, human ideas that nobody outside Japan reads: search in Japanese too (特許, 公開特許公報, with the maker's name). Patents filed before about 2006 have run out, so a thing patented then, never built, and possible today on a phone is free for anyone to build.` },
]

const KIND = { proto: PROTO, trial: TRIAL, patent: PATENT }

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
  safe(fill(HEAD + KIND[j.kind] + TAIL, { SLICE: j.slice, DIR: 'wave4', KEY: j.key, SEARCHES: '26' }),
    { label: 'seek ' + j.key, phase: 'Seek', schema: SCHEMA, effort: 'high', model: 'opus' })))
const foundOut = {}
JOBS.forEach((j, i) => { foundOut[j.key] = found[i] })

const all = []
JOBS.forEach((j, i) => {
  const r = found[i]
  if (!r || !Array.isArray(r.ideas)) return
  r.ideas.slice(0, 3).forEach(x => { if (x && x.name) all.push({ id: 'X' + (all.length + 1), key: j.key, idea: x }) })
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
- Never done: talk that melts into a murmur as you fall asleep to it (7, 4, 7); one spot on your own face followed through your old photos (5, 3, 5); a private sound when you walk into your own room (6, 3, 5).
- Tried but failed: getting back the pictures other people took of you (6, 4, 6).
None of the four has ever been tried on real people.`

const JHEAD = `You are one of three independent judges for a small research project. ` + ALONE + `

` + QUOTES + `
WHAT YOU JUDGE
New ideas from about thirty-five researchers, listed below with the ids X1, X2 and so on. This wave searched only where a record of real people already exists: things that research teams and students built and tried with people and never offered to the public, findings from trials, and features that makers patented and never shipped. Each idea has only its own researcher's search behind it. In earlier rounds about half of such "nobody does this" claims fell when a fresh researcher looked, usually to a small app a few months old, to a feature of a large product, or to a large assistant that does it when simply asked.

` + GROUPS + `
` + FOUR + `
A new idea is worth a test only if it could honestly stand beside these or above them. The twelve that the three judges rank highest will each be handed to a fresh researcher who tries to break it.

HOW TO WEIGH THE RECORD OF REAL PEOPLE
It is what the earlier candidates lack, so weigh it above anything a researcher merely believes, and weigh it for exactly what it is. Households that lived with a thing for weeks, went on using it and did not want to give it back count for much. A laboratory session of twenty minutes, visitors at a show, students paid to take part, a first week of novelty, or a study that the researcher did not read in full count for little. A trial finding counts only if it held when others repeated it. A patent is no evidence of wanting at all.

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
      ids: { type: 'array', items: { type: 'string' }, description: 'the ids this verdict covers, such as "X7"; more than one only for the same idea found twice' },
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
const norm = x => { const m = String(x == null ? '' : x).toUpperCase().match(/X\d+/); return m && byId[m[0]] ? m[0] : null }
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
    if (!ids.length || i >= 12) return
    const g = grp(ids[0])
    if (seen[g.root]) return
    seen[g.root] = true
    g.score += 12 - i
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
