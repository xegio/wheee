export const meta = {
  name: 'wave-five-seek',
  description: 'Wave five, first run: 40 researchers invent in places where no inventor of the project was sent (15 parts of life, 13 fields of new abilities of 2025 and 2026, 12 language areas), one auditor marks which gaps of the search are still open, and three judges rank what comes back',
  phases: [
    { title: 'Seek', detail: '15 inventors from parts of life, 13 readers of new abilities, 12 readers of language areas, and one auditor of the gaps', model: 'opus' },
    { title: 'Judge', detail: 'three judges read every idea and rank the best sixteen', model: 'opus' },
  ],
}

const N_TEST = 16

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

const HEAD = `You are one of about forty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `
WHERE THE SEARCH STANDS
Four large waves are done. A census read 35,886 rows of registers of dead products. Inventors wrote down several hundred ideas, and fresh researchers tried to prove that the best of them exist. A third wave started from wanting that can be counted and from causes of failure that no longer hold. A fourth read 6,042 rows of research prototypes, trial findings and patents. Four candidates stand and none is strong: each scores 3 or 4 out of 10 on "people would use it", because none has ever been tried on real people and nobody was found asking for it. Each list should hold five. They hold three and one:
- Never done: talk that melts into a murmur as you fall asleep to it; one spot on your own face followed through your old photos; your own untidy room shown live as a cleaning game that sounds a note each time you put one thing right.
- Tried but failed: getting back the pictures other people took of you.
All three "never done" candidates came from inventing. Reading lists of what exists produced one candidate in more than forty thousand rows. So this wave is invention again, in the places where no inventor of this project has yet been sent: parts of life that were skipped, the new abilities of the last two years read one by one, and language areas that were read only for hardship.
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

const LIFE = `
YOUR JOB: INVENT FROM ONE PART OF LIFE THAT NO INVENTOR OF THIS PROJECT HAS LOOKED AT

THE PART OF LIFE
@@SLICE@@

HOW TO WORK
1. Learn first how people really live this part of life, before you think of any product. This is a third of your effort. Read first-hand accounts: forum threads, diaries, letters to advice columns, interviews, memoir, and the figures of time-use surveys and of other large surveys, in English and in at least two other languages. Write in your notes at least thirty concrete moments, one line each: what the person does, at what time of day, with what in their hands or ears, what they wish for, what they put up with because they believe nothing can be done about it, and what they do again tomorrow though nobody makes them. Note what people already do by hand or with a home-made workaround, and how many do it.
2. Invent. This is another third. For the best ten moments write at least two different things a person could be given, one line each, so that your notes hold at least twenty ideas. Use everything the devices that people own can do in 2026, and check on the maker's own developer page anything you believe became possible after 2024, because memory is not reliable there. Prefer an idea whose value lies in a moment, a place, a sensor, or material the person already holds, over anything that could be a chat window. Do not write "an assistant that" or "a companion that". Odd is good.
3. Sieve hard. Drop what a general assistant does when simply asked. Drop what needs other people to join or a record to be kept. Drop lists, planners, trackers and reminders. Drop what only this part of life's own sufferers would want, unless most people share the wish. Keep what you would be surprised and glad to be given yourself.
4. ` + PROVE + `
5. Hand back at most three candidates, best first, each in its strongest honest form. Fewer is fine, and none is an honest answer.
`

const ABILITY = `
YOUR JOB: READ WHAT BECAME POSSIBLE IN ONE FIELD IN THE LAST TWO YEARS, ROW BY ROW, AND INVENT FROM IT

THE FIELD
@@SLICE@@

The person asked for "things that only became possible in the last year or two". The strongest candidate of this project came through exactly such a door, a framework of 2026 that lets one app receive and change the sound of another, and only ten researchers have ever started from an ability. Your memory is not reliable for anything after 2024: work from the makers' own pages and from dated announcements.

HOW TO WORK
1. Get the register itself, not articles about it: the makers' release notes, their "what's new for developers" pages, lists of changed interfaces, session lists of the developer conferences, model cards and launch posts, for 2025 and 2026 and the last months of 2024. Go through them row by row. Write one line in your notes for every new ability that touches an ordinary person's day and that an outside developer can use: the date, its name, what it lets a program do that a program could not do before, on which devices, and under which permission or limit. Aim for at least sixty rows. Say in your notes how many rows the register holds, how many you looked at, and what you could not open. This is a third of your effort.
2. Invent. This is another third. For each of the twenty most promising rows write at least two things that a person could now be given and that were impossible or impractical before, one line each, so that your notes hold at least forty ideas. Think of ordinary life: at home, on the way, with family, at leisure, at table, in bed. Think of pleasures as much as problems, and of joining two abilities that nobody has joined. Do not write "an assistant that". Odd is good.
3. Sieve hard. Drop what a general assistant does when simply asked, what only the maker of the platform can build, what needs other people to join or a record to be kept, and lists, planners, trackers and reminders. For what is left, open the maker's developer page and quote the sentence that shows an outside developer may do it, with the limits it names.
4. ` + PROVE + ` An ability that is more than six months old has usually been used already: look for the small apps that use it.
5. Hand back at most three candidates, best first, each in its strongest honest form. Fewer is fine, and none is an honest answer.
`

const TONGUE = `
YOUR JOB: READ ONE LANGUAGE AREA FOR PASTIMES, HABITS, TRICKS AND WISHES THAT THE ENGLISH-SPEAKING WEB DOES NOT SHOW, AND INVENT FROM THEM

THE AREA
@@SLICE@@

Earlier researchers read these regions for hardship and for dead products. Nobody read them for what people enjoy, for daily habits and small rituals, for home-made tricks with a phone, for loved local products that have no counterpart elsewhere, or for wishes in people's own words.

HOW TO WORK
1. Work in the languages of the area: search in them and read in them, and give the original words beside your translation for anything you lean on. This is a third of your effort. Read four kinds of thing. (a) What people there do every day or every week that outsiders do not: pastimes, rituals, habits around radio, television, music, messages, tea or coffee, the market, the evening, the family, the holy day. (b) Local apps, mini-programs, bots, telephone services, radio and television formats and features of the local large apps that are loved there and have no counterpart elsewhere, with their figures of use. (c) Question sites, forums and comment sections where people ask "is there an app that", "I wish", "why can I not", in their own words. (d) Home-made uses of the phone: voice notes, status posts, missed calls as signals, forwarded pictures, shared accounts, and whatever else people there have made up. Write at least forty rows in your notes, one line each: place, language, what people do or wish, how common it is with a figure and a date where one exists, and the address.
2. Invent. This is another third. For the best ten rows write at least two things that would give most people anywhere the same pleasure or help, one line each, so that your notes hold at least twenty ideas. Be honest about the groups: a local product with many users at home and no counterpart elsewhere exists, so it is not "never done", but it may point to something that nobody does in that form, or to a thing that was tried elsewhere and failed for a cause you can name. Odd is good.
3. Sieve hard. Drop what a general assistant does when simply asked, what needs other people to join or a record to be kept, what only one country could want, and lists, planners, trackers and reminders.
4. ` + PROVE + ` Search in the languages of your area as well as in English.
5. Hand back at most three candidates, best first, each in its strongest honest form. Fewer is fine, and none is an honest answer.
`

const RULES = `
HOUSE RULES
- In the repository write exactly one new file and touch no other: your notes, round-two/research/@@DIR@@/@@KEY@@.md. Start it by your twelfth tool call and add to it as you go, so nothing is lost if you are stopped. Lists, papers and anything else you download go in your scratchpad directory (the one your environment names), in a subfolder wave5-@@KEY@@, and never in the repository. If you have no scratchpad directory, use /tmp/wave5-@@KEY@@.
- Log every page and paper you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most @@SEARCHES@@ for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open at most twelve pages with it yourself, the ones that decide something, and when it refuses, work from search results and note what you could not open.
- Public interfaces that are made for programs cost no web searches and may be asked by a short script of your own: OpenAlex, Crossref, arXiv, Europe PMC, Apple's store search and lookup, GitHub's, Wikipedia's, the Hacker News search, the Wayback Machine's availability check. Ask one request at a time with a second between requests, and no more than about two hundred requests to any one of them in all. DBLP and Semantic Scholar refuse requests from this machine: do not try them. A paper, thesis or report that is openly available may be fetched as one file and read as text (pdftotext is installed).
- If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
- Stop and hand back after about seventy tool calls, with whatever you have.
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
    origin: { type: 'string', description: 'where the idea comes from: the moment of life with the accounts you read, the new ability with its maker\'s page and date, or the local practice or product with place, language and address' },
    record_of_use: { type: 'string', description: 'the evidence of real people: what people already do by hand or with a workaround, how many and how often, in their own words where you have them, any study or counted use of a near thing, and what this evidence does not show. Write "none found" if there is none' },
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
    seed_findings: { type: 'string', description: 'four to six sentences: what you read, how many rows or moments you wrote down, how many ideas you wrote before sieving, and the strongest things you found' },
    rows_written_down: { type: 'integer' },
    ideas: { type: 'array', items: IDEA, description: 'at most three, best first' },
    dropped: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, why: { type: 'string' } }, required: ['name', 'why'] }, description: 'up to ten of the better rows or ideas you dropped, one line each' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'seed_findings', 'ideas'],
}


const JOBS = [
  { key: 'life-heartbreak', kind: 'life', slice: `The end of a love that was not a marriage, and the first months afterwards: the nights, the messages written and not sent, the songs and places that hurt, the things kept and the things thrown away, the first good day. Also love that was never returned. Most people go through this several times in a life. Stay away from anything that follows, watches or contacts another person, and from chat companions and "no contact" counters, which exist.` },
  { key: 'life-sky-weather', kind: 'life', slice: `Being outdoors with no purpose: the sky, the weather, the light, the seasons, birds, trees and water on the routes people walk every day, and the view from their own window. What people notice, what they miss, and what they would love to be told or shown at the moment it happens. Naming a bird or a plant with the camera exists with many users: start from the walk and the window, not from identification.` },
  { key: 'life-faith-practice', kind: 'life', slice: `Private daily practice: prayer, meditation, reading a holy book, lighting a candle, saying grace, visiting a grave, fasting, and the quiet minute that people with no religion keep for themselves. Look at several religions and at people with none. What a person does alone each day or week, what makes it hard to keep up, what makes it feel alive or dead. Prayer times, holy texts, guided meditations and streak counters exist with enormous use: leave them out. Treat every faith with respect.` },
  { key: 'life-waiting', kind: 'life', slice: `Empty minutes: the queue, the waiting room, the bus stop, the lift, the kettle, the advert break, the red light, the charging phone. What people do with them now, which is mostly scrolling, what they say they wish they had done instead, and what a pleasure of thirty seconds to five minutes could be that leaves a person better off than scrolling does. Boredom itself, and what it was good for before the phone.` },
  { key: 'life-first-years-alone', kind: 'life', slice: `Leaving the parents' home and the first years alone, roughly from 18 to 29: the first week, the first month, the first illness alone, the first bills, cooking for one, the silence in the evening, and all the things nobody had told them. What young adults ask each other, in several countries, and what they would be ashamed to ask anyone.` },
  { key: 'life-later-years', kind: 'life', slice: `The good years after work, roughly from 65 to 79, for people in fair health with time on their hands: what they want more of, what they have stopped doing and miss, what they do every day by choice, what they are proud of knowing, and what they would like to leave behind. Not illness, not care, not falls and not memory training: those exist as products. Read what older people write themselves, not what is written about them.` },
  { key: 'life-animals', kind: 'life', slice: `Living with a dog, a cat or another animal: what owners wonder about the animal all day, what the two do together, what the owner fears, the hours when the animal is alone, and what is remembered when it is gone. Half of all households in many countries have one. Trackers, cameras that throw treats, veterinary chat and training courses exist: leave them out.` },
  { key: 'life-journeys', kind: 'life', slice: `Holidays and journeys: the looking forward, the way there, being there, and what is left a month and ten years later. What people do on the second day, what they regret afterwards, what they wish they had kept, and what they bring home that is not a photograph. Planners, itineraries, translation, maps and photo books exist with enormous use: leave them out.` },
  { key: 'life-grief-years-on', kind: 'life', slice: `Loss, years afterwards: the birthdays and death days of the dead, voices and handwriting that were kept, things in drawers, a telephone number never deleted, the loss of friends and animals as well as of husbands, wives and parents. What people do alone on those days and what they wish they could do. Stay away from anything that imitates the voice or the talk of a dead person: it exists, it is disputed, and it is not wanted here.` },
  { key: 'life-garden', kind: 'life', slice: `Gardens, balconies, allotments and house plants: what people watch change, what they cannot tell, the pleasure of tending, the rhythm of the year, the pride and the failures. Naming plants, watering reminders and diagnosing a sick leaf from a photograph exist with many users: leave them out.` },
  { key: 'life-body-changes', kind: 'life', slice: `The body changing through life in ways that are not illness: growing in the teens, pregnancy and the first weeks with a baby, the changes of the middle years in women and in men, the first reading glasses, the first grey hair. What people ask each other and do not ask a doctor, what they wish they had been shown beforehand, and what they would like to remember of it. No diagnosis and no treatment.` },
  { key: 'life-other-senses', kind: 'life', slice: `People who sense or think differently, taken as experts and not as patients: blind people, deaf and hard-of-hearing people, autistic people, people with attention difficulties, people with dyslexia. The tricks they have worked out for sound, words, faces, time, crowds and attention, described in their own forums and their own writing. Which of these tricks would most other people gladly use too if somebody built them for everyone? Captions are the famous case: made for deaf viewers, now used by most young viewers.` },
  { key: 'life-turning-points', kind: 'life', slice: `Common turning points that are not disasters: moving house, a new job, a wedding, a child starting school, a child leaving home, retiring, a round birthday, the last day in a place. The first week and the first month in people's own accounts. What one person does alone in those weeks, what they wish somebody or something had done, and what they would give a great deal to have kept.` },
  { key: 'life-learning', kind: 'life', slice: `Adults learning something for its own sake: a language, an instrument, drawing, chess, dancing, a craft, the names of the stars. Why most stop in the third week, what those who go on do differently, the pleasure of the tenth hour and of the hundredth, and what a person who gave up twenty years ago still carries. Courses, flashcards, tutors that talk and streak counters exist with enormous use: leave them out.` },
  { key: 'life-inner-life', kind: 'life', slice: `What goes on inside a head through an ordinary day: daydreams, the song that will not leave, talking to oneself, memories that arrive by themselves, the picture of a place one has never seen, the thing on the tip of the tongue, thoughts in the shower that are gone by breakfast. What do people wish they could keep, replay, show to somebody, or simply have more of? Journals, mood trackers, dream diaries and chat companions exist: leave them out.` },

  { key: 'able-apple-sound-camera', kind: 'ability', slice: `Apple's platforms in 2025 and 2026 (iOS 26 and iOS 27 with their siblings on the iPad, the Mac, the watch and the television box): sound, music, speech, video and the camera. Everything new for developers in recording, routing and changing sound, in the media device extension of 2026, in spatial sound, voice isolation, speech recognition and speech synthesis on the device, music recognition, camera controls, video formats, live photos, depth and spatial photos. One candidate, talk that melts into a murmur as you fall asleep, already came through the sound route of 2026: do not hand it back, and find what else that door and its neighbours open.` },
  { key: 'able-apple-system', kind: 'ability', slice: `Apple's platforms in 2025 and 2026, everything except sound and camera: the language and vision models that the system now offers to apps on the device, what assistants can ask apps to do and what apps can ask of the assistant, live activities, widgets, the lock screen, the always-on bedside mode, controls, alarms and timers that apps may now set, focus modes and screen-time interfaces, tags and nearby interaction, new health and movement sensors, the car screen, the home and its devices, and the openings that exist only in the European Union: other browser engines, other app stores, default apps, watches and earphones of other makers, and continuous export of a person's data.` },
  { key: 'able-android', kind: 'ability', slice: `Android 16 and Android 17 and Google's services for them in 2025 and 2026, with what Samsung, Xiaomi and other makers add: the models that the system offers to apps on the device, sound shared to many earphones at once, changes to notifications and the lock screen, live updates, the shared health store, exact distance between devices, windows on a big screen, messages by satellite, the rules for capturing the screen and its sound, routing of sound per app, cars with Android built in, watches, and televisions. Android lets an outside developer do many things that Apple refuses: look hardest there.` },
  { key: 'able-ears-wrist', kind: 'ability', slice: `Earphones and watches in 2025 and 2026. What earphones of Apple, Google, Samsung, Sony, Bose and the cheap makers can now sense and do: head movement, heart rate, temperature, hearing tests and hearing-aid modes, raising one voice in a noisy room, live translation, nods and shakes of the head as answers, knowing that the wearer fell asleep. What watches and cheap bands hand to developers: heart rhythm, skin temperature, sleep stages, finger gestures, exact position, patterns of taps on the wrist. For each, quote from the maker's developer page whether an outside developer can really reach it.` },
  { key: 'able-living-room', kind: 'ability', slice: `The living room and the home in 2025 and 2026: televisions and the boxes plugged into them, home speakers and hubs with the new talking assistants, the common standard for home devices as it now stands (which sensors, lamps, plugs and appliances a program can read and steer), the maps that robot vacuum cleaners draw, doorbell and indoor cameras that describe what they see, electricity meters that report by the minute, routers that sense presence and movement from radio waves, and the companion interfaces of games consoles. What can an outside developer now do in the room where most people spend their evenings?` },
  { key: 'able-speech-sound-models', kind: 'ability', slice: `Models for speech and sound in 2025 and 2026: speech-to-speech models that answer in real time, copying a voice from a few seconds of sound, telling who speaks when and pulling one voice out of a room, translation that keeps the speaker's own voice, control of feeling and melody in synthetic speech, recognition on the device in a hundred languages, recognition of everyday sounds, making sound from a description, and models that edit sound by removing, replacing or restyling one element. Open models that run on a phone or a laptop count most. What can a program now do with the sound in and around a person's day that it could not do in 2024?` },
  { key: 'able-music-models', kind: 'ability', slice: `Models and tools for music in 2025 and 2026: music generated in real time that can be steered while it plays, splitting any recording into its voices and instruments on the device, writing down the notes and chords of any recording, changing one singing voice into another, accompaniment that follows a player, moving the sound of one instrument onto another, and the agreements between record companies and model makers that decide what an outside developer may do. For people who cannot play as much as for people who can. Already fallen: changing the key of any song, a listening guide for any song, and answering a podcast aloud.` },
  { key: 'able-picture-models', kind: 'ability', slice: `Pictures, video and three dimensions in 2025 and 2026: turning one flat photograph or an old video into a scene with depth that can be looked around in, making and editing video from photographs, cutting out and following any object in real time on a phone, changing the light in a picture, restoring old photographs and film, reading handwriting and documents, answering questions about a picture on the device, and scanning a room with an ordinary camera. What can a program now do with the pictures people already hold or with the camera they already carry? Standing already: one spot on your own face followed through old photos, and the pictures other people took of you. Already fallen: old home videos joined into a place to look around in.` },
  { key: 'able-programs-that-act', kind: 'ability', slice: `Programs that act by themselves. 2025 and 2026 brought assistants that work a browser or a phone's apps unaided, make telephone calls and wait on hold, fill in forms, watch a page for a change and run for hours unattended, together with common ways for programs to reach one another's data and tools. The large assistants do the obvious errands. Look for what this makes possible that is not an errand: something that happens for a person at a moment, in a place, over months, or with material the person holds, and that no chat window offers. Say for each idea why a large assistant will not simply do it when asked.` },
  { key: 'able-web-page', kind: 'ability', slice: `The web browser as a place to build in 2025 and 2026: what a plain web page may now do in Chrome, Safari and Firefox with nothing installed. Models built into the browser for writing, summarising, translating and detecting language, running other models on the device's own graphics chip, working on video and sound frame by frame, reading and writing files and folders, talking to devices over USB, Bluetooth, near-field tags and MIDI, a small window that stays on top of everything, capturing a screen or a tab with its sound, speech in and out, and web apps that install to the home screen. A web page needs no store's permission: look for good things that the stores refuse or slow down.` },
  { key: 'able-own-data', kind: 'ability', slice: `Material about themselves that people gained the right to pull out between 2024 and 2026: data from connected devices and cars under the European Data Act, continuous export by interface from the largest platforms under the Digital Markets Act, bank and payment data, patients' access to their own health records in Europe and the United States, electricity and heating meters, telephone operators, loyalty cards, and the tools that researchers built so that people can donate such data. Which stores of a person's own life can an outside program now read continuously that it could not read in 2023, and what delight or use lies in each? Already fallen: bringing home everything you left online, and anything that only lists subscriptions or spending.` },
  { key: 'able-models-on-device', kind: 'ability', slice: `Language models and models that see and hear, running on the device people already own, in 2025 and 2026: what a phone, a laptop or a browser can now run in private and for nothing, how fast, and in which languages. What does that change? Things that were too private to send to a server, such as a whole history of messages, every photograph, a microphone left on all day, or the screen itself. Things that must work with no connection. Things that must cost their maker nothing per use, so that they can be free for ever. Name the model, its size, the device it was measured on and the address for each claim.` },
  { key: 'able-place-and-nearness', kind: 'ability', slice: `Place, nearness and maps in 2025 and 2026: exact distance and direction between phones and to tags, exact distance over ordinary Bluetooth, position indoors, position and messages by satellite where there is no coverage, open map data that became good (shared base maps, street pictures under open licences, city models in three dimensions, live public-transport feeds in more countries, height and shade), and what a phone now knows about how its owner moves, such as gait, stairs and steadiness. Already fallen: a constant sense of north, a photograph of the map on a sign that shows your dot, and a walk that tells you when to turn back.` },

  { key: 'tongue-arabic', kind: 'tongue', slice: `Arabic: Egypt, Saudi Arabia and the Gulf, the Levant and Iraq, Morocco, Algeria and Tunisia.` },
  { key: 'tongue-persian-turkish', kind: 'tongue', slice: `Persian (Iran, and Dari in Afghanistan) and Turkish (Turkey, and Azerbaijani).` },
  { key: 'tongue-hindi-urdu', kind: 'tongue', slice: `Hindi and Urdu: northern India and Pakistan, with Punjabi where you can read it.` },
  { key: 'tongue-bengali-tamil', kind: 'tongue', slice: `Bengali (Bangladesh and West Bengal), Tamil and Telugu (southern India and Sri Lanka).` },
  { key: 'tongue-indonesian-malay', kind: 'tongue', slice: `Indonesian and Malay: Indonesia and Malaysia.` },
  { key: 'tongue-vietnamese-thai-filipino', kind: 'tongue', slice: `Vietnamese, Thai and Filipino: Vietnam, Thailand and the Philippines.` },
  { key: 'tongue-portuguese', kind: 'tongue', slice: `Portuguese: Brazil above all, and also Portugal, Angola and Mozambique.` },
  { key: 'tongue-spanish', kind: 'tongue', slice: `Spanish: Mexico, Colombia, Argentina, Peru, Chile and Spain.` },
  { key: 'tongue-russian-ukrainian-polish', kind: 'tongue', slice: `Russian, Ukrainian and Polish, and Kazakhstan as far as you can read it.` },
  { key: 'tongue-german-dutch-nordic', kind: 'tongue', slice: `German, Dutch, Swedish, Danish, Norwegian and Finnish: the German-speaking countries, the Netherlands, Flanders and the Nordic countries.` },
  { key: 'tongue-french-italian', kind: 'tongue', slice: `French (France, Belgium, Switzerland, Quebec, and West and Central Africa) and Italian.` },
  { key: 'tongue-african', kind: 'tongue', slice: `Swahili (Kenya and Tanzania), Hausa and Yoruba (Nigeria), Amharic (Ethiopia), Zulu and Xhosa (South Africa), together with English, French and Pidgin as people there really use them.` },
]

const KIND = { life: LIFE, ability: ABILITY, tongue: TONGUE }

const AUDIT = `You are an auditor for a small research project. Its repository is the current directory, /home/user/wheee. You need no web access and must not search the web. Start work at once.

` + PROJECT + `
HOUSE RULES
- In the repository write exactly one new file and touch no other: round-two/research/wave5/gaps-after-four-waves.md. Start it by your fifteenth tool call and add to it as you go. Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your file, and do not name any AI model in it. Call yourself "the auditor".
- Stop and hand back after about seventy tool calls, with whatever you have.

YOUR JOB: SAY WHAT THE SEARCH HAS STILL NOT COVERED
On 25 December an audit listed 56 gaps in this project's search. They are in round-two/04-what-was-not-searched.md: the table "Every gap the readers found", and under "What the readers would search first" five lists (25 sources, 25 needs, 25 parts of life, 30 combinations, and 14 points on ideas to reopen and on method). Since then four waves ran. Their instructions are the scripts round-two/workflows/census.js (wave one), invent.js (wave two), wave-three.js and wave-four.js: each holds a list of jobs with a key and a text. Their notes are in round-two/research/census/, invent/, wave3/ and wave4/, and the outcomes in round-two/research/wave-one-outcome.md, tests-outcome.md, tests2-outcome.md, finalists-outcome.md, wave3-outcome.md, wave4-outcome.md and judged-so-far.md. The report is round-two/03-candidates_round-two.md.

A fifth wave is running now. Its jobs:
@@JOBLIST@@

Two more waves are planned. Wave six crosses materials, abilities, moments of the day and feelings on purpose, so that every pairing gets an idea, and joins and widens the ideas already on file, with a defender for each near miss. Wave seven reads sources that were never opened: archives of projects from weekend programming contests, public grant databases, helplines, library enquiry desks and advice columns, the titles, comments and transcripts of videos, one-star and two-star reviews of popular apps, and what people type into search boxes.

1. For each of the 56 gaps in the table write one line in your file: filled, filled in part, open, or needs a person, then by which researcher (script and key), and for "in part" what is left. Judge from the instructions and the notes and not from a key's name alone: open the notes of a researcher where the name does not settle it.
2. For each row of the five lists write one line: done, in part, or not done, with the researcher that did it. Count wave five's jobs above as done, and say separately what waves six and seven as described would cover.
3. Then give your own view. Name up to ten kinds of search that could still turn up a candidate, that no wave has run, and that waves five to seven as described will not cover. For each: what to read or do, why it could find what the others missed, and how many researchers it needs. Be concrete and be honest: if you think little is left, say so.
4. List the gaps that only a person can close: installing and running apps on a phone, asking assistants that need signing in, and showing ideas to real people.
`

const ASCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    counts: { type: 'object', properties: { filled: { type: 'integer' }, in_part: { type: 'integer' }, open: { type: 'integer' }, needs_a_person: { type: 'integer' } }, required: ['filled', 'in_part', 'open', 'needs_a_person'] },
    still_open: { type: 'array', items: { type: 'object', properties: { gap: { type: 'string' }, what_is_left: { type: 'string' }, covered_by_wave: { type: 'string', description: 'five, six, seven or none' } }, required: ['gap', 'what_is_left', 'covered_by_wave'] } },
    not_covered_by_any_wave: { type: 'array', items: { type: 'object', properties: { what: { type: 'string' }, why: { type: 'string' }, researchers: { type: 'integer' } }, required: ['what', 'why'] }, description: 'at most ten, most promising first' },
    needs_a_person: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string', description: 'five or six sentences' },
  },
  required: ['notes_file', 'counts', 'still_open', 'not_covered_by_any_wave', 'summary'],
}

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
log(JOBS.length + ' researchers and one auditor')
const JOBLIST = JOBS.map(j => '- ' + j.key + ': ' + clip(j.slice, 230)).join('\n')
const both = await parallel([() => safe(fill(AUDIT, { JOBLIST }), { label: 'audit gaps', phase: 'Seek', schema: ASCHEMA, effort: 'high', model: 'opus' })]
  .concat(JOBS.map(j => () =>
    safe(fill(HEAD + KIND[j.kind] + TAIL, { SLICE: j.slice, DIR: 'wave5', KEY: j.key, SEARCHES: '24' }),
      { label: 'seek ' + j.key, phase: 'Seek', schema: SCHEMA, effort: 'high', model: 'opus' }))))
const audit = both[0] || null
const found = both.slice(1)
const foundOut = {}
JOBS.forEach((j, i) => { foundOut[j.key] = found[i] })

const all = []
JOBS.forEach((j, i) => {
  const r = found[i]
  if (!r || !Array.isArray(r.ideas)) return
  r.ideas.slice(0, 3).forEach(x => { if (x && x.name) all.push({ id: 'Y' + (all.length + 1), key: j.key, idea: x }) })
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

if (!all.length) return { audit, found: foundOut, ideas: [], picked: [], untested: [], n_ideas: 0, note: 'no ideas were handed back' }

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
New ideas from about forty researchers, listed below with the ids Y1, Y2 and so on. This wave was invention in places where no inventor of the project had been sent: fifteen parts of life, thirteen fields of new abilities of 2025 and 2026 read row by row, and twelve language areas read for pastimes, habits and wishes. Each idea has only its own researcher's search behind it. In earlier rounds about half of such "nobody does this" claims fell when a fresh researcher looked, usually to a small app a few months old, to a feature of a large product, or to a large assistant that does it when simply asked.

` + GROUPS + `
` + FOUR + `
A new idea is worth a test only if it could honestly stand beside these or above them. The sixteen that the three judges rank highest will each be handed to a fresh researcher who tries to break it.

HOW TO WEIGH WANTING
It is what the earlier candidates lack, so weigh shown wanting above anything a researcher merely believes, and weigh it for exactly what it is. People who already do the thing by hand, pay for a clumsy version of it, or do it again every day though nobody makes them count for much. A survey answer, a forum thread with a few voices, or a researcher's own sense that people would love it count for little. A new ability is no evidence of wanting at all, and neither is the fact that something is loved in one country.

YOUR LENS
@@LENS@@

HOW TO ANSWER
1. Merge ideas that are the same idea found by two researchers, and say so.
2. Give every idea a verdict, "strong", "possible" or "falls", with one or two sentences that name the deciding fact. Use the researchers' scores as one person's guess and not as evidence.
3. Mark each idea that needs camera glasses, and each idea that only the maker of the phone, the television, the photo library or the music service could build.
4. Rank your best sixteen, best first. Leave out any idea you judged "falls", even if that leaves fewer than sixteen. For each, give the group it belongs to, why it is there, and the one question whose answer would decide it, put so that a researcher can go and answer it.
5. Say in four or five sentences what you make of the whole set.

THE IDEAS
@@DOSSIER@@
`

const JSCHEMA = {
  type: 'object',
  properties: {
    verdicts: { type: 'array', items: { type: 'object', properties: {
      ids: { type: 'array', items: { type: 'string' }, description: 'the ids this verdict covers, such as "Y7"; more than one only for the same idea found twice' },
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
    }, required: ['rank', 'ids', 'name', 'group', 'why', 'deciding_question'] }, description: 'at most sixteen, best first' },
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
const norm = x => { const m = String(x == null ? '' : x).toUpperCase().match(/Y\d+/); return m && byId[m[0]] ? m[0] : null }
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
  audit,
  found: foundOut,
  ideas: all.map(e => ({ id: e.id, researcher: e.key, name: e.idea.name, group: e.idea.group })),
  judges: judgeOut,
  ranked: ranked.map(g => ({ ids: g.ids, name: g.name, group: g.group, score: g.score, ranks: g.ranks, falls: g.falls, glasses: g.glasses, platform: g.platform, tested_as: g.tkey || null })),
  picked: picked.map(g => ({ root: g.root, ids: g.ids, name: g.name, group: g.group, score: g.score, ranks: g.ranks, questions: g.questions, tkey: g.tkey,
    text: g.ids.map(id => entry(byId[id], 1)).join('\n\n') + '\n\nThe judges would place it in the group: ' + g.group + '.' })),
  untested: ranked.filter(g => picked.indexOf(g) < 0).map(g => ({ root: g.root, name: g.name, group: g.group, glasses: g.glasses, platform: g.platform, what: clip(byId[g.root].idea.what_it_is, 260) })),
  n_ideas: all.length,
}
