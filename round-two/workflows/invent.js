export const meta = {
  name: 'invent',
  description: 'Wave two of the exhaustive pass: invention from single needs, from pleasures, from devices and new abilities, and second hearings for ideas that fell',
  phases: [{ title: 'Invent', detail: 'one seed per researcher: invent first, then try to prove the best ideas exist', model: 'opus' }],
}

const PART = (typeof args !== 'undefined' && args && args.part) || 'all'

const HEAD = `You are one of about forty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

THE PROJECT
A person asked for ideas for software that would be broadly useful: valuable to the vast majority of people, fully valuable to one person alone (nobody else has to join), and exciting. Not another to-do list, planner, tracker or reminder unless it does something truly new. They want two groups of candidates, in these words:
- "NEVER DONE: you searched hard and found no product, past or present, that does it." With why nobody has done it: a missing idea, technology that was not ready, or a good reason not to.
- "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." With who tried, when, what happened, why it failed, and what is different now. "If nothing is different, it does not make the list."

WHAT WENT WRONG BEFORE
An earlier search wrote up 63 ideas and kept two weak ones. An audit found why. Nearly all the ideas were phone apps that fix a problem. Nothing started from pleasure, play, curiosity, beauty or meaning. Nothing started from a watch, earphones, a television, a car or a home speaker. Ideas were tested hard for newness and hardly at all for wanting, so the ideas people would want most were dropped. And in late 2026 almost any "app that does X with a language model in a chat window" already exists five to forty times with no users, while the large assistants do most things when simply asked. The ideas that lasted longest came from odd angles: something a device can do because of where it is or what it senses, material people already hold by accident, a moment that a chat window cannot be in.
The ideas already searched and dropped are listed in Part 5 of round-two/03-candidates_round-two.md. Read that part first (search the file for "## Part 5"), so that you do not hand one of them back unchanged. Since then a census of 35,886 dead products and 28 tests have judged about 70 more ideas: read round-two/research/judged-so-far.md as well (one line each).

THE BAR
- Any device that a large share of people already own counts: phone, computer, earphones, watch, television, car screen, home speaker, e-reader, games console. Glasses with a camera are not widely owned: an idea that needs them is welcome but must be marked glasses_only.
- A pleasure counts as much as a problem. Delight, play, beauty, wonder and meaning are welcome.
- One person alone must get the full value on the first day, with no record to keep up and nobody to persuade. A thing that two people can share is fine if one person alone already gets full value.
- Wanting comes first. For every idea say what shows that people want it: what they already do by hand, pay for, queue for, or keep doing though nobody makes them. Say how a person would come across it and why they would open it a second time.
- Ask of every idea: would a general assistant already do this when simply asked? If yes, drop it, unless the value lies in the moment, the place, the sensor or the material, which a chat window does not have.
`

const NEED = `
YOUR SEED: NEEDS THAT NEVER GOT AN IDEA
SLICE
These needs are well evidenced, and the earlier search closed them without anyone inventing for them, usually with the words "it exists" or "it is crowded" and no search behind the claim. Their full entries, with evidence and sources, are in 02-human-research.md (N001 to N122) and round-two/02-long-list_round-two.md (N123 to N201): search those files for the number.

HOW TO WORK
1. Read the entries. Then spend a few searches on how people live with this today: what they do by hand, what they pay for, what they have given up on.
2. Invent before you look for products. Write at least twelve different forms of help for each need in your notes, one line each, and make them differ in kind: different devices, different moments, things that act unasked, things with no screen, things that use what the person already holds. Do not stop at the first good one.
`

const PLEASURE = `
YOUR SEED: A PART OF LIFE THAT PEOPLE ENJOY
SLICE
The earlier research studied what goes wrong in life and never what people enjoy. Of its 201 needs, none came from this part of life. Your seed fills that hole.

HOW TO WORK
1. First find out how people live with this, before thinking of any product. Use time-use and diary studies, surveys, hobby forums and first-hand accounts, in at least two languages. What do people do again tomorrow though nobody makes them? What did they love and stop, and why? What do they wish they could do and believe impossible? Write eight to twelve findings in your notes, each with its source.
2. Invent. At least fifteen ideas, one line each in your notes, and make them differ in kind: devices, moments, and forms such as an instrument, a game for one, a ritual, a glance, something that acts unasked. An idea may add a pleasure and need not fix anything.
`

const DEVICE = `
YOUR SEED: ONE DEVICE OR ABILITY
SLICE

HOW TO WORK
1. Establish the facts on the web first, from the makers' developer pages and release notes of 2025 and 2026: exactly what an ordinary developer's software can now do with this, on which systems, and how many people own it. Memory is not reliable for anything after 2024. Write the facts in your notes with their sources.
2. Invent from the ability, not from a problem. At least fifteen ideas, one line each in your notes: what could an ordinary person have, on an ordinary day, that was impossible or impractical before? Include pleasures: beauty, play, comfort, wonder, closeness.
`

const OPEN = `
YOUR SEED
SLICE
`

const PROVE = `3. Pick your best four ideas and try to prove that each already exists: the Apple and Google stores, GitHub, the browser add-on stores, web searches in English and two other languages, and the question whether an assistant does it when simply asked. Be honest: most will exist. A tiny unused copy does not end an idea. It moves it to "tried but failed", where it must show that the need is real and that something is different now. A copy with many users ends it.
4. Hand back at most three ideas, best first: the ones that survived your own search. Fewer is fine, and none is an honest answer. Put every idea you wrote down, with one line on why it was dropped, in your notes file.
`

const HEARING = `
YOUR JOB: A SECOND HEARING
SLICE
Each of these ideas was dropped, or left unchecked, in the earlier search. The audit judged that unsafe: the kill rested on a copy that was days or weeks old and almost unused, or that nobody had run, or on a rule the person's brief does not contain, or the idea was never checked at all. The earlier notes are under round-two/research/: search the folders candidates, prove, quick-checks, near-misses, hunters and inventors, and the batch outcome files, for the idea's name.

HOW TO WORK
1. Read the earlier notes on each idea. State exactly why it was dropped: which product or reason, how old, how much used. If it was never checked, say so.
2. Test the kill. Open the killer's page today. Where it is a public website, open it in the browser installed on this machine and try it with harmless made-up input, and say what happened. Never download or run anyone's code on this machine: for open code, read the source and its issue list instead. Where it is a phone app, read its listing, its reviews, its version history and its number of ratings in several countries. If the idea was never checked, try hard now to prove that it exists: stores, GitHub, add-on stores, web searches in English and two other languages, and whether an assistant does it when simply asked.
3. Judge each idea afresh, first as its fair defender and then as its prosecutor, on the brief's own words only. If a product does the same and almost nobody uses it, the idea is not dead: it moves to "tried but failed", and must then show that the need is real and that something is different now. If a product with many users does it, the idea falls. If nothing does it, it stands as "never done".
4. State each idea in its strongest honest form: you may narrow it, widen it, or move it to another device. Hand it back with your verdict, or say plainly that it falls and why.
`

const TAIL = `
For every idea write the best argument against it, and be hard on your own favourites.
Tag every factual claim in your notes: verified (you opened the source and it says so), reported (a secondary source says so), inference (your own reasoning).

HOUSE RULES
- Write exactly one new file and touch no other: your notes, round-two/research/invent/KEY.md. Start it by your fifteenth tool call and add to it as you go, so nothing is lost if you are stopped.
- Log every page you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most 25 for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open only the pages that decide something, and when it refuses, work from search results and note what you could not open. If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, and do not download any file larger than 100 MB.
- Stop and hand back after about sixty tool calls, with whatever you have.
`

const IDEA = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    group: { type: 'string', enum: ['never done', 'tried but failed', 'falls'] },
    device: { type: 'string', description: 'the main device it lives on' },
    glasses_only: { type: 'boolean' },
    what_it_is: { type: 'string', description: 'two sentences a friend would understand' },
    wanting: { type: 'string', description: 'who needs or wants it and the evidence, with numbers: what people already do by hand, pay for or keep doing' },
    ordinary_day: { type: 'string', description: 'what a person would do with it on an ordinary day, how they would come across it, and why they would open it a second time' },
    exists_or_tried: { type: 'string', description: 'what you found, how much it is used, and where you looked, in which languages. For a hearing: the old kill and what your test of it showed' },
    why_now_or_why_never: { type: 'string', description: 'never done: why nobody has done it and why it could work now. tried but failed: why it failed and what is different now' },
    argument_against: { type: 'string' },
    score_new: { type: 'integer', description: '1 to 10: confidence that it is new, or for tried but failed, that something real is different now' },
    score_use: { type: 'integer', description: '1 to 10: confidence that people would use it' },
    score_build: { type: 'integer', description: '1 to 10: confidence that it can be built' },
    sources: { type: 'array', items: { type: 'string' }, description: 'up to six addresses' },
  },
  required: ['name', 'group', 'device', 'what_it_is', 'wanting', 'exists_or_tried', 'why_now_or_why_never', 'argument_against', 'score_new', 'score_use', 'score_build'],
}

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    seed_findings: { type: 'string', description: 'three to five sentences: what you learned about how people live with this, or the facts about the device, or the state of the old kills' },
    ideas_written_down: { type: 'integer' },
    ideas: { type: 'array', items: IDEA, description: 'at most three (for a hearing: one per idea heard), best first' },
    dropped: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, why: { type: 'string' } }, required: ['name', 'why'] }, description: 'up to ten of the better ideas you dropped, one line each' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'seed_findings', 'ideas'],
}

const JOBS = [
  // second hearings and leftovers
  { key: 'hear-unchecked', part: 'hear', kind: 'hearing', slice: `Two ideas that were invented, rated "never done" by their inventors (7 and 6 out of 10), and never checked because their checks were stopped to save usage. "Five Minutes Away": when a friend writes "five minutes away", the phone tells you what that has meant when she said it, learned from old messages; also consider its wider form, how long this really took you last time, learned from your own old messages and photos. "You keep saying that": it reads only what you wrote, across your chats and sent mail, and tells you what you keep telling different people. Their descriptions are in round-two/research/first-batch-outcome.md and second-batch-outcome.md.` },
  { key: 'hear-adverts-eye', part: 'hear', kind: 'hearing', slice: `Two ideas. "The television, or any app's sound, goes quiet for adverts": the kill was a sideloaded project not shown to work end to end, while neighbours such as Mutify have over a million installs. "An evening's eye, for any subject": learn to tell things apart from fast real pictures, as pilots do; the killers cover birds and living things only, and eBird's quiz (40,000 people, 17.9 million answers) shows people do this for pleasure.` },
  { key: 'hear-dad-usedto', part: 'hear', kind: 'hearing', slice: `Two ideas. "Nine Seconds of Dad": finding the few seconds of a dead parent's voice that lie by accident in your old videos and voice messages; the killer needs hand-picked files and its web service was down on two tries. "You used to", for activities and places only: what quietly dropped out of your life, read from your own photo library; it had the best use and build scores of any idea not found shipped, and its main killer is a tiny recap app.` },
  { key: 'hear-music-noise', part: 'hear', kind: 'hearing', slice: `Two ideas. "Walk towards your own music": your own music seems to come from the direction you should walk; Microsoft Soundscape (2018 to January 2023) and Bose AR (2018 to 2020) died, an iOS 27 framework for changing other apps' sound arrived in September 2026, and an app called Ord 2.0 of November 2026 does it with almost no users. Judge it as "tried but failed". And "What Was That?": one question for any trigger (a noise, a light, a smell, a symbol), with ranked causes; its hard search was stopped unfinished.` },
  { key: 'hear-where-loud', part: 'hear', kind: 'hearing', slice: `Two ideas. "Told where a thing is without having said" (needs N140 and N141 in round-two/02-long-list_round-two.md): the screening called N140 "honestly never done" and dropped both because they seemed to need glasses, a rule the brief does not contain; ask what a phone, a watch, earphones or a home camera people already own could do. And "The honest mirror cut to one fact": how loud you were against your own usual level; the named killer sends sound to a server and must be started by hand.` },
  { key: 'live-facts', part: 'hear', kind: 'open', slice: `Live facts that no page holds. This lens was given to an earlier inventor who stopped without a result. Start from facts that are true only here and now and that no web page states: what this siren, queue, closed road, smell, crowd, light in the sky or announcement is; whether the thing in front of you is open, safe, late or normal for this place and hour. Public live data exists in pieces (transport feeds, emergency dispatch feeds, aircraft and ship positions, air and water sensors, radio traffic, council notices). The earlier research found that "right now" products are the ones people use.

HOW TO WORK
1. Spend your first searches on which live public feeds exist in several countries and what the moments are when people ask "what is that?" or "is this normal?".
2. Invent at least fifteen ideas, one line each in your notes, that join live facts to the place and the moment.
` },
  { key: 'from-success', part: 'hear', kind: 'open', slice: `Start from proven wanting. The earlier search never began from success. List about fifty consumer apps, add-ons or small tools made by one person or a tiny team that won real use in 2024 to 2026: paid utilities high in store charts, makers who published their figures, launches that lasted, small tools that spread by word of mouth, in several countries and languages. Leave out chat windows on a language model.

HOW TO WORK
1. Build the list of fifty in your notes: name, maker, what it does in eight words, the proof of use. Then write beside each what want its success proves.
2. Invent from the wants, not from the products. At least fifteen ideas, one line each in your notes, for wants that sit beside a proven one and that nobody serves.
` },
  { key: 'glasses', part: 'hear', kind: 'device', slice: `Glasses with a camera, microphones, speakers and in some models a small display (Meta Ray-Ban and Ray-Ban Display, and their rivals of 2025 and 2026). Find out what outside developers can do on them today. Every idea from you is marked glasses_only: the person wants to hear these ideas, judged by the same standard, though they do not count as broadly useful yet. Say for each whether a weaker form would work on earphones or a phone.` },

  // single needs, in pairs
  { key: 'need-arguments', part: 'needs', kind: 'need', slice: `N099, getting through tensions and arguments (half of daily stressors in US diaries; dropped because "an assistant can help when asked", which was never tested). N174, having a hard thing said for you (16.6% of Japanese job-changers paid an agency to resign for them; never searched).` },
  { key: 'need-food-housework', part: 'needs', kind: 'need', slice: `N043, using food before it spoils (79 kg wasted per person a year; dropped as crowded, though the round-one sweep itself found the undone part: knowing what is in the house without keeping a list). N041, housework in less of the day (16.4 billion hours a day across 64 countries; order and method were never considered).` },
  { key: 'need-choices', part: 'needs', kind: 'need', slice: `N094, acting on the big choices in time (regret of not acting is found in every culture studied; an idea called "Reviews for life choices" was fenced off and never searched). N092, choosing among complex options (touches most people, but the average effect of decision aids in studies is zero; promised a search and got none).` },
  { key: 'need-starting', part: 'needs', kind: 'need', slice: `N086, starting what you are putting off (about half of intentions are not acted on; dropped as crowded, though the sweep says the tools help people stay on a task and not start one). N040, opening the dreaded letter or message (an idea called "The opener" was fenced off and never searched).` },
  { key: 'need-words-retelling', part: 'needs', kind: 'need', slice: `N089 with N143, finding the missing word (it happens about once a week to nearly everyone; the reason for dropping it holds for people's names and not for words). N144, not telling the whole story again to each new person at a company or a clinic (dropped because call recording is restricted; the researcher wrote "I did not search this one hard").` },
  { key: 'need-child-skill', part: 'needs', kind: 'need', slice: `N053, an honest picture of a child's schooling (9 in 10 US parents think the child is at grade level and fewer than half are; "depends on the school" was the reason for dropping it). N151, seeing yourself do it right (learning a movement from a picture of yourself; mixed evidence, never searched).` },
  { key: 'need-contact', part: 'needs', kind: 'need', slice: `N097, getting back in touch after drifting (47% of US adults lost touch with friends in a year; dropped as crowded with reminder tools, which is not the same thing). N095, a way back into contact after withdrawing (24% feel very or fairly lonely across 142 countries; the first step back is one person's act). Reminders and trackers are out: invent something else.` },
  { key: 'need-night-tired', part: 'needs', kind: 'need', slice: `N076, worry that follows you into the night (39% worried a lot the day before, across 144 countries; called "heavily served" with no search on the need itself). N067, knowing why you are tired (28% not rested, across 144 countries; trackers answer "how much", nobody searched the "why").` },
  { key: 'need-body-senses', part: 'needs', kind: 'need', slice: `N077, ordinary pain and bodily troubles (24.3% of US adults; never reopened although the camera argument was made). N078, seeing and hearing well enough (826 million people lack reading glasses; one idea was sketched and had no hard search).` },
  { key: 'need-fake-news', part: 'needs', kind: 'need', slice: `N023, telling genuine from fake (reported losses rose about 25% in a year; it was folded into a different idea and never searched alone). N091, news without being worn down (40% sometimes or often avoid the news; called crowded with no search).` },
  { key: 'need-freetime-leaving', part: 'needs', kind: 'need', slice: `N101, coming away from free time feeling better ("needs time" answered only half of it: feeling better needs no more time). N045, leaving the house with the unusual things you need today (the second-largest group of memory lapses, 12%; dropped as a reminder, so it must work without a list).` },
  { key: 'need-money-owed', part: 'needs', kind: 'need', slice: `N177, getting back money that a friend owes you (75% of 1,376 Korean office workers; "a request button exists" was the reason for dropping it, but the entry says the trouble is that asking is the hard part). One need only: go deeper, and look at how other cultures and other centuries solved the asking.` },
  { key: 'need-inside-outside', part: 'needs', kind: 'need', slice: `N178, finding the way inside a large building (51.4% of 615 people got lost in one station; "needs equipment in the building" is contradicted by newer phone abilities). N169, a seat and a toilet on the way (one in five in the UK are said to go out less for want of them; it was merged into another idea whose search never mentioned it).` },

  // pleasures
  { key: 'joy-music', part: 'joy', kind: 'pleasure', slice: `Music: listening, singing and playing. What people do with music all day, why most adults stop singing and playing, what listeners would do with their own years of listening history. Also the sound of a place as something to keep or return to.` },
  { key: 'joy-wonder', part: 'joy', kind: 'pleasure', slice: `Wonder and curiosity, and the outdoors: the questions people have in a day and let go, what makes an ordinary street, sky, plant or object suddenly interesting, what people notice and miss on the routes they walk every day, weather and the night sky.` },
  { key: 'joy-watching-reading', part: 'joy', kind: 'pleasure', slice: `Watching and reading for pleasure: television, film and video (what happens during and after watching: following, talking back, being moved, remembering, watching alone), and books (why adults who loved reading stop, and what readers do in margins, memory and mood). Include the e-reader as a device.` },
  { key: 'joy-play', part: 'joy', kind: 'pleasure', slice: `Play for adults alone, and idle minutes: which play adults keep up alone for years (puzzles, patience, collecting, tinkering), which play they lost and miss, and what people do in minutes of waiting and wish they had done. Include the games console and controller as devices for adults who do not play video games. Not another puzzle game: look for a new kind of play.` },
  { key: 'joy-making', part: 'joy', kind: 'pleasure', slice: `Making things, hobbies, the garden and house plants: what people make, where they stall, what they do with finished work, what the first hour of a new hobby feels like (83% of US adults in one survey do a hobby or craft), what people see change in a garden and cannot tell.` },
  { key: 'joy-laughter-food', part: 'joy', kind: 'pleasure', slice: `Joy and laughter, and eating as a pleasure: what made people glad or laugh yesterday and what came just before it (diary studies), and taste, craving, eating alone, and childhood food that people cannot find again. Not recipes or meal planning.` },
  { key: 'joy-looks-beauty', part: 'joy', kind: 'pleasure', slice: `Looks and beauty: the ten minutes at the wardrobe and the mirror each day, the pleasure as well as the worry, and beauty at home: how people make a room or a moment beautiful, daydreams and pictures in the mind. Include the television when nobody is watching it, and the lock screen, as surfaces.` },
  { key: 'joy-love-ritual', part: 'joy', kind: 'pleasure', slice: `Love and ritual: what one person goes through alone before, during and years into love, and in the first month after a break-up; and private daily practice across several religions and among people with none: prayer, endings, first days, anniversaries, the last ten minutes awake. Full value to one person alone is the rule, so no matching or messaging service.` },

  // devices and abilities
  { key: 'dev-app-sound', part: 'devices', kind: 'device', slice: `Changing the sound of any other app. The earlier notes say an iOS 27 framework of September 2026 lets an app receive and alter the sound of other apps, and that this "reopens a whole class of ideas". Establish exactly what it is and what Android, macOS and Windows allow. Then: what could be done to the sound of music, calls, video, podcasts and games for beauty, comfort, play or understanding? Separating instruments and voices in real time is part of this.` },
  { key: 'dev-earphones', part: 'devices', kind: 'device', slice: `Earphones as a device in their own right: worn for hours by a large share of people, with microphones, motion and head-direction sensors, in some models heart rate and hearing features, sound that can be placed in space, and the ability to let the world through or shut it out. Ideas that act unasked, with no screen. Not navigation for walking, which was already searched.` },
  { key: 'dev-watch', part: 'devices', kind: 'device', slice: `The watch: touch on the wrist as a private signal, always on the body, sensors for movement, pulse, temperature and sound. Ideas for skill, rhythm, play, closeness and wonder, and for using a health sensor for something other than health (pulse or breath steering sound, light or a game). Not fitness or health tracking.` },
  { key: 'dev-tv-speaker', part: 'devices', kind: 'device', slice: `The television and the home speaker: the largest screen in most homes, mostly idle, and a voice in the room at fixed moments of the day. What apps on today's television systems and speakers may do. Ideas for when nobody is watching, for evenings, for rituals, for one person at home. Silencing adverts was already searched.` },
  { key: 'dev-car', part: 'devices', kind: 'device', slice: `The car: many hours with hands and eyes taken and the voice free. What CarPlay, Android Auto and built-in car systems allow outside developers in 2026. Ideas for play, understanding and wonder on the road, for the driver alone. The two earlier car ideas were both about safety.` },
  { key: 'dev-glance', part: 'devices', kind: 'device', slice: `Surfaces seen a hundred times a day with nothing to open: widgets, the lock screen, the wallpaper, always-on displays, live activities, the watch face, and the keyboard used in every message. What each system allows in 2026. Ideas for beauty, meaning, play and understanding. Not weather, calendar or to-do widgets.` },
  { key: 'dev-sensors', part: 'devices', kind: 'device', slice: `The plain sensors of a phone, one by one: barometer, compass and magnetometer, light sensor, accelerometer and gyroscope, microphone as a meter, depth and room scanning, exact distance and direction to another device, and touching a tag. At least five ideas for each sensor in your notes, towards wonder, play, memory and ordinary objects that start something.` },
  { key: 'dev-creative', part: 'devices', kind: 'device', slice: `Models that make music, pictures, voice and video in real time on a phone or computer, turn a flat photo into a scene with depth, or translate speech as it is spoken. Ideas where the person plays and the model is the instrument: music for people who cannot play, live translation for pleasure (foreign radio, songs, jokes, old letters), a remembered place rebuilt. Not a generator with a text box.` },
  { key: 'dev-archives', part: 'devices', kind: 'device', slice: `Personal archives that the earlier search never used: the places a person has been (location timelines), years of listening, viewing, reading and search history (which European rules now let people export continuously), old files on the computer (essays, drafts, recordings, sometimes thirty years of them), and pairs of archives joined (photos with music, places with messages). Ideas for memory, identity, meaning and self-understanding that need no record to be kept from today.` },
  { key: 'dev-new-abilities', part: 'devices', kind: 'device', slice: `Everything that became possible for outside developers in 2025 and 2026. Read the release notes and developer announcements of iOS 26 and 27, Android 16 and 17, watchOS, tvOS, Wear OS, CarPlay, the browsers (models and graphics that run in the page), Windows and macOS. Make a table of new abilities in your notes. For each, ask what an ordinary person could now have that was impossible two years ago. The earlier review of new abilities was narrow and found only help with tasks and mistakes.` },
]

const KIND = { need: NEED, pleasure: PLEASURE, device: DEVICE, open: OPEN }

const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('lost ' + opts.label + ': ' + (e && e.message)); return null }
}

phase('Invent')
const jobs = JOBS.filter(j => PART === 'all' || j.part === PART)
log('part ' + PART + ': ' + jobs.length + ' seeds')
const results = await parallel(jobs.map(j => () => {
  const body = j.kind === 'hearing' ? HEARING.split('SLICE').join(j.slice) : KIND[j.kind].split('SLICE').join(j.slice) + PROVE
  return safe((HEAD + body + TAIL).split('KEY').join(j.key),
    { label: 'invent ' + j.key, phase: 'Invent', schema: SCHEMA, effort: 'high', model: 'opus' })
}))
const out = {}
jobs.forEach((j, i) => { out[j.key] = results[i] })
return out
