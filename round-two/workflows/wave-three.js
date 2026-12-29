export const meta = {
  name: 'wave-three',
  description: 'Wave three of the exhaustive pass: 18 researchers start from wanting and from causes of failure that no longer hold; three judges rank what they bring; fresh researchers try to break the best ten; a panel ranks the survivors against the seven standing candidates',
  phases: [
    { title: 'Seek', detail: 'seven hunters by cause of failure, five readers of registers of wanting, six inventors inside daily habits', model: 'opus' },
    { title: 'Judge', detail: 'three judges read every idea and rank the best twelve', model: 'opus' },
    { title: 'Test', detail: 'a fresh researcher tries to break each of the best ten; a second one follows where the first fails to', model: 'opus' },
    { title: 'Panel', detail: 'three judges rank the tested ideas against the seven standing candidates', model: 'opus' },
    { title: 'Write up', detail: 'one writer drafts the outcome from the dossier and the judges\' answers, adding no facts', model: 'opus' },
  ],
}

const N_TEST = 10
const N_SECOND = 7

const PROJECT = `THE PROJECT
A person asked for ideas for software that would be broadly useful: valuable to the vast majority of people, fully valuable to one person alone (nobody else has to join), and exciting. Not another to-do list, planner, tracker or reminder unless it does something truly new. They want two groups of candidates, in these words:
- "NEVER DONE: you searched hard and found no product, past or present, that does it." With why nobody has done it: a missing idea, technology that was not ready, or a good reason not to.
- "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real." With who tried, when, what happened, why it failed, and what is different now. "If nothing is different, it does not make the list."
`

const HEAD = `You are one of about twenty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `
WHERE THE SEARCH STANDS
Two large waves are done. A census read 35,886 rows of registers of dead products. Then 39 inventors wrote down several hundred ideas and handed back 88, and fresh researchers tried to prove that the best of them exist. Seven candidates stand and none is strong: each scores 3 or 4 out of 10 on "people would use it", because nobody was found asking for it. Each list should hold five. They hold four and three:
- Never done: talk that melts into a murmur as you fall asleep to it; one spot on your own face followed through your old photos; a private sound when you walk into your own room; walking a route you know by heart, in your head, to fall asleep.
- Tried but failed: getting back the pictures other people took of you; a radio station of real voices cut for one listener; adverts on live radio that turn to rain.
Read round-two/research/judged-so-far.md first: one line for every idea already judged. Do not hand one of them back unchanged. A new fact that overturns a line is welcome.

WHAT THE EARLIER WAVES TAUGHT
- In late 2026 almost any "app that does X with a language model in a chat window" exists five to forty times with no users, and the large assistants do most things when simply asked. Ask of every idea: would a general assistant already do this when simply asked? If yes, drop it, unless the value lies in the moment, the place, the sensor or the material, which a chat window does not have.
- A hard search that finds nothing is weak evidence. About half of the ideas called new turned out to exist as a tiny app a few months old. Search the stores by what the thing does, in several wordings and languages, before you call anything new.
- An unused copy does not end an idea. It moves it to "tried but failed". There it passes only with the maker's own stated reason for the failure, or a well-sourced account of it, and with something that is truly different now and touches that reason. A guessed cause counts as not known.
- "It exists, with little use after years" is a sign that few people want it. A copy with many users ends the idea.
- The ideas that lasted attach to something people already do every day, give their benefit the same day, and need no record kept. The commonest weakness was "a delight for one evening": say why a person would come back in the second week.
- Wanting was the weak point of everything found so far. This wave starts from wanting, and from causes of failure that can be named.

THE BAR
- Any device that a large share of people already own counts: phone, computer, earphones, watch, television, car screen, home speaker, e-reader, games console. Glasses with a camera are not widely owned: an idea that needs them is welcome but must be marked glasses_only.
- A pleasure counts as much as a problem. Delight, play, beauty, wonder and meaning are welcome.
- One person alone must get the full value on the first day, with no record to keep up and nobody to persuade.
- For every idea say what shows that people want it: what they already do by hand, pay for, vote for, queue for, or keep doing though nobody makes them, with numbers. Say how a person would come across it and why they would open it a second time.
- Leave out ideas that only the maker of the phone, the television, the photo library or the music service could build, unless you show how an outside developer reaches what it needs.
`

const CAUSE = `
YOUR JOB: FIND WHAT DIED OF A CAUSE THAT NO LONGER HOLDS

THE CAUSE
@@SLICE@@

The earlier census went through registers of dead products row by row and kept what looked promising. Most of its finds then fell on one point: nobody could show why the thing failed, so nobody could say what is different now. You work the other way round. You start from the cause and find the products it killed.

HOW TO WORK
1. Establish the change first, as fact, from primary sources dated 2025 or 2026: the makers' developer pages and release notes, the text of a law and the dates from which it applies, measured figures. Memory is not reliable for anything after 2024. Write in your notes exactly what is now possible or allowed, for whom, in which countries and on which systems, and what is still not. If the change turns out smaller than the description above, say so and work with the truth.
2. Hunt for the dead. Find at least twenty consumer products, services, apps or gadgets, of any country and any year, that died, were withdrawn or have stalled with almost no users, where the maker or a well-sourced account says that this cause was the reason: shutdown notices, founders' post-mortems and interviews, press reports of the closure, archived pages of the product, rejections told by the developer. Search in English and at least two other languages. One line each in your notes: name, years, what it did, how much it was used, the stated cause in the source's own words with its address, and whether the change of 2025 or 2026 really removes that cause. Leave out games, dating, pure social networks and business software.
3. For the six best, test the need and the present. How many people used it or mourned it: numbers, petitions, people still asking for it, home-made substitutes? Did it give one person alone its full value? Has somebody rebuilt it since the change, and how much is that copy used (ratings in several countries, installs, stars, with the date)? Does a large product or an assistant now do it when simply asked?
4. Hand back at most four candidates, best first, each in its strongest honest form for 2026: you may narrow it, move it to another device, or keep only the part people loved. For each you must name who tried, when, what happened, why it failed in the source's words, and what is different now. A candidate may be "never done" if your hunt shows that a thing many dead products circled was never actually built. Fewer than four is fine, and none is an honest answer.
`

const WANT = `
YOUR JOB: START FROM WANTING THAT CAN BE COUNTED

THE REGISTER
@@SLICE@@

Everything found so far is new and unasked for. You start at the other end: from a place where wanting shows as numbers (installs, votes, downloads, sales) or as work that people do by hand.

HOW TO WORK
1. Read the register itself, not articles about it. Go down it in order of size and write one line per row in your notes, for at least eighty rows: what it is, the number that shows the wanting with its date, and the want behind it in plain words. Skip games, shopping coupons, blocking of adverts as such, password managers, developer tools and business software.
2. Sort the wants. Which come up again and again? Which are served only by a fragile makeshift, on one device, for the few people able to set it up? Which did the owner of a large product refuse for years although many asked?
3. Invent from the strongest wants: at least fifteen ideas, one line each in your notes. Each carries a proven want to where it is not served: another device, another medium (sound, print, the television, the car, the room), the phone where only computers have it, ordinary people where only tinkerers have it, or a form that needs no setting up. Use what became possible for outside developers in 2025 and 2026, and check each ability on the maker's own developer page before you rely on it.
`

const HABIT = `
YOUR JOB: INVENT INSIDE SOMETHING PEOPLE ALREADY DO EVERY DAY

THE HABIT
@@SLICE@@

The one idea that every judge ranked first so far changes nothing about what a person does: they fall asleep to a talk show as they always have, and the show behaves differently. Look for more of that kind: a change inside a habit, with no new habit to learn.

HOW TO WORK
1. Size the habit and learn its grain before thinking of any product: time-use and diary studies, surveys, platform figures, forums and first-hand accounts, in at least two languages. How many people do it, how often, for how long, at what moments, with which device in the hand, the ear or the room? What do they do by hand inside it, again and again? What irritates them every time, and what do they love? What do they wish for and believe impossible? Ten to fourteen findings in your notes, each with its source, and a number where there is one.
2. Establish what an outside developer's software can actually touch inside this habit in late 2026, from the makers' developer pages and release notes of 2025 and 2026. Memory is not reliable for anything after 2024. Many good ideas die here, so find out early.
3. Invent: at least eighteen ideas, one line each in your notes, that differ in kind: something that changes what the person already watches, hears or reads; something that acts unasked at one fixed moment of the habit; something with no screen; a game for one; a use for what piles up as a by-product of the habit. An idea may add a pleasure and need not fix anything.
`

const PROVE = `4. Pick your best four ideas and try to prove that each already exists: Apple's and Google's stores searched by what the thing does in several wordings, GitHub, the browser add-on stores, web searches in English and two other languages, and the question whether an assistant or a large product does it when simply asked. Be honest: most will exist. A tiny unused copy does not end an idea, it moves it to "tried but failed", where it must show why the copy failed and what is different now. A copy with many users ends it.
5. Hand back at most three ideas, best first: the ones that survived your own search. Fewer is fine, and none is an honest answer. Put every idea you wrote down, with one line on why it was dropped, in your notes file.
`

const RULES = `
HOUSE RULES
- Write exactly one new file and touch no other: your notes, round-two/research/@@DIR@@/@@KEY@@.md. Start it by your twelfth tool call and add to it as you go, so nothing is lost if you are stopped.
- Log every page you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most @@SEARCHES@@ for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open at most twelve pages with it yourself, the ones that decide something, and when it refuses, work from search results and note what you could not open. Public interfaces that are made for programs (Apple's store search and lookup, GitHub's, Wikipedia's, the Hacker News search, the Wayback Machine's availability check) may be asked by a short script, a few requests at a time and never in bulk. If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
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
    device: { type: 'string', description: 'the main device it lives on' },
    glasses_only: { type: 'boolean' },
    what_it_is: { type: 'string', description: 'two sentences a friend would understand' },
    wanting: { type: 'string', description: 'who needs or wants it and the evidence, with numbers and dates: what people already do by hand, pay for, vote for or keep doing' },
    ordinary_day: { type: 'string', description: 'what a person would do with it on an ordinary day, how they would come across it, and why they would open it in the second week' },
    exists_or_tried: { type: 'string', description: 'what you found, how much it is used, and where you looked, in which languages' },
    tried_by: { type: 'string', description: 'for tried but failed: who tried, when, how much it was used and what happened' },
    stated_cause: { type: 'string', description: 'for tried but failed: why it failed, in the words of the maker or of a well-sourced account, with the address. Write "not known" if you only have a guess' },
    why_now_or_why_never: { type: 'string', description: 'never done: why nobody has done it and why it could work now. tried but failed: what is different now and how it touches the cause' },
    argument_against: { type: 'string' },
    score_new: { type: 'integer', description: '1 to 10: confidence that it is new, or for tried but failed, that something real is different now' },
    score_use: { type: 'integer', description: '1 to 10: confidence that people would use it' },
    score_build: { type: 'integer', description: '1 to 10: confidence that a small maker can build it' },
    sources: { type: 'array', items: { type: 'string' }, description: 'up to six addresses' },
  },
  required: ['name', 'group', 'device', 'what_it_is', 'wanting', 'exists_or_tried', 'why_now_or_why_never', 'argument_against', 'score_new', 'score_use', 'score_build'],
}

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    seed_findings: { type: 'string', description: 'four to six sentences: the facts you established about the change, the register or the habit, with the strongest numbers' },
    rows_or_ideas_written_down: { type: 'integer' },
    ideas: { type: 'array', items: IDEA, description: 'at most three (four for a hunt by cause), best first' },
    dropped: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, why: { type: 'string' } }, required: ['name', 'why'] }, description: 'up to ten of the better ideas or dead products you dropped, one line each' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'seed_findings', 'ideas'],
}

const JOBS = [
  { key: 'cause-crowd', kind: 'cause', slice: `"It needed other people to be there." Products that worked, that their users liked, and that starved because the value came from other people who never arrived in numbers: questions answered by strangers or by friends of friends, people nearby, listening together, swaps and loans between neighbours, crowds reporting what is happening here and now, reviews and tips that nobody wrote. The change to test: in 2026 the other side can sometimes be filled without a crowd, by a model that runs on the device, by public data, or by the person's own archive, so that one person alone gets the value on the first day. Be strict about the change. A chatbot standing in for a friend is crowded and is not meant. Look for cases where the crowd supplied information, effort or an audience, and not company.` },
  { key: 'cause-cost', kind: 'cause', slice: `"Every use cost the maker money." Services that people loved and that closed because each use needed paid human work, costly servers or a licence fee: human assistants reached by text message, people who transcribed, edited, curated, summarised, described pictures, checked facts, answered questions or put together a daily programme by hand; photo and video services that drowned in storage bills; things that paid a fee for every lookup. The change to test: a phone or laptop of 2026 runs speech recognition and language and vision models itself, at no cost per use, and holds a great deal of storage. Check on the makers' developer pages of 2025 and 2026 what these on-device models can really do, on which phones, and how many people own such a phone.` },
  { key: 'cause-platform', kind: 'cause', slice: `"The phone would not allow it." Apps that were rejected, removed, crippled or made pointless because iOS, Android, the browser or a large messaging service did not let an outside developer reach what the idea needed: other apps' sound, calls and their audio, messages, alarms that really ring, the lock screen and the home screen, being the default app for a job, the payment and identity chip, running in the background, other apps' screens, the keyboard. The change to test: what the system releases of 2025 and 2026 (iOS 26 and 27, Android 16 and 17) and the European Digital Markets Act opened to outside developers. Earlier researchers of this project already invented from the new abilities themselves. Your job is different: find the dead and crippled products that were waiting for them, each with the developer's own account of the refusal. Two facts from earlier notes, to be checked: a framework in iOS 27 lets an app receive and change the sound of other apps, and since iOS 26 outside apps can ring real alarms.` },
  { key: 'cause-hardware', kind: 'cause', slice: `"It needed a device nobody wanted to buy, charge or wear." Gadgets with an app, from 2008 to 2023, whose idea people liked and whose hardware killed them: the price, the battery, the comfort, the accuracy, one more thing to carry. The change to test: the same sensing now sits inside things people already own and wear for hours: earphones with motion and head-direction sensors, microphones, and in some models heart rate, temperature and sleep detection; watches; phones with depth cameras, precise ranging radios, barometers and satellite messaging; home routers and lamps that sense movement by radio. Check on the makers' developer pages what an outside developer can read from each in 2026. The earlier census already read the large crowdfunding lists and a list of dead gadgets row by row, so do not repeat that. Work from the cause: reviews and post-mortems that say "a great idea in the wrong hardware".` },
  { key: 'cause-rights', kind: 'cause', slice: `"The owner of the data, the content or the channel said no." Products that worked and were closed by a refusal: a platform cut off access to its data or its network, a rights owner sued or withdrew a licence, a bank, a carmaker, a device maker or a public body would not hand over what the customer was entitled to. The change to test, each part to be verified with its dates and countries: laws and openings of 2024 to 2026 that give a person a right to their own data or a way through. Among them the European Data Act (data from connected devices and cars), the Digital Markets Act (portability and interoperability, messaging included), rights of access to bank and health records in several countries, digital identity wallets, works that entered the public domain, and large public bodies that opened their data for reuse (weather models, transport, maps, courts, land). Find the products that died of a refusal, and ask of each whether the opening really reaches an ordinary person in 2026.` },
  { key: 'cause-early', kind: 'cause', slice: `"People were not ready." Products that their makers or the press of the time called too early: they asked people to do something that felt strange then and is ordinary now. The model case is the square code scanned with a phone camera: mocked and given up in Europe and America around 2013, used by everyone since 2020. Behaviours to test, each with survey figures from 2024 to 2026: wearing earphones for hours, also in company; talking aloud to a machine; sending voice messages; video calls with the family; paying a small sum each month for an app; paying by phone; letting the family see where you are; photographing everything; listening at double speed; being recorded and transcribed. Find products that died of asking for one of these too soon, and that nobody has tried again since it became normal.` },
  { key: 'cause-quality', kind: 'cause', slice: `"It did not work well enough." Products whose promise people loved and whose technology let them down in daily use, so that they tried it for a week and stopped: recognising speech in a noisy room, a hummed tune, handwriting, an object, a plant or a dish in a photo; translating talk as it happens; writing down the notes of music from a recording; finding the moment in a video; guessing what you want next; reading a receipt or a letter; answering a question from your own papers. The change to test: accuracy that crossed the line of usefulness between 2024 and 2026, shown by measured figures and not by announcements. Be warned by the earlier waves: where the line was crossed, dozens of new apps usually appeared within months, and a rebuilt thing that is again unused means weak demand. Look for the cases that were not rebuilt, or were rebuilt only inside costly or professional products, or in one language only.` },

  { key: 'want-extensions', kind: 'want', slice: `The most-installed browser add-ons and user scripts of today, as proof of what people want changed in the things they look at every day. Sources: the Chrome Web Store, Firefox add-ons (its public interface gives user counts and sorts by users), the add-ons of Edge and Safari, and Greasy Fork's lists of scripts by total installs. Each row with many users is a want that somebody served in a computer browser. Ask where the same want goes unserved: on the phone, where most people now do the same thing inside apps; on the television; in sound; in print; in messages. One earlier find of this project came exactly this way: an add-on that skips sponsor segments in videos has millions of users, and nothing did the same for live radio.` },
  { key: 'want-automations', kind: 'want', slice: `What people rig up for themselves. Sources: RoutineHub and other galleries of shortcuts for the iPhone (the most downloaded), the Shortcuts forum on Reddit (top posts of all time and of the past year), the most-used applets on IFTTT, Tasker's shared profiles and its forum, the most popular blueprints and add-ons of home automation (Home Assistant's community rankings), popular bookmarklets and AutoHotkey scripts. Each popular one is a product that nobody built properly: fragile, hard to set up, used only by people who tinker. Find the wants behind the biggest ones that are still served only this way.` },
  { key: 'want-by-hand', kind: 'want', slice: `What people do by hand, on paper or with a makeshift, every day. Three kinds of source. First, studies from human-computer interaction and design research of everyday makeshifts: messages sent to oneself, screenshots kept as memory, a photo of where the car is parked, several alarms in a row, notes on the hand, things left by the door, a paper calendar on the fridge. Second, best-selling printable sheets and digital templates on Etsy and similar markets, and best-selling paper logbooks with one fixed purpose on Amazon in several countries: the badges and ranks show the size of the want. Third, the yearly rankings of small convenience goods in Japan (便利グッズ ランキング, and the hit lists of the hundred-yen shops) and their like in Korea and Germany, each of which is a small annoyance that people pay to remove. For each strong row ask: can software on a device people already own now do this better than the paper or the gadget, and has nobody built that?` },
  { key: 'want-refused', kind: 'want', slice: `Requests that many people made of a large product and that its owner has not granted for years. Sources: the public idea boards and feedback forums of large consumer services where requests carry vote counts (Spotify's idea exchange with its "not right now" answers, and the feature-request sections in the communities of the large map, video, photo, messaging, podcast, e-reader, streaming-television, home-speaker and car-software products); the most-starred public issues in the trackers of large consumer software (browsers, media players, Android's public issue tracker); the yearly wish lists for phone systems on large forums; and one-star reviews of the forty most-used apps that say "I only wish it could". Write down the requests with the most votes that are still refused, each with its count and date. Then ask of each: could an outside developer grant it now, from outside, with what became possible in 2025 and 2026? An earlier researcher confirmed that since iOS 27 an app can receive and change the sound of any other app. Check what else is open: the share sheet, notifications on Android, add-ons in mobile browsers, the rights to export data under the Digital Markets Act.` },
  { key: 'want-languages', kind: 'want', slice: `Wishes in languages the earlier waves did not read. They read question sites in English, Japanese, Korean and Chinese. You read at least four of: Spanish, Portuguese, German, French, Italian, Russian, Turkish, Arabic, Hindi and Indonesian. Sources: the large question-and-answer and forum sites of each language (for example gutefrage.net, Forocoches and Menéame, Reddit's national forums such as r/de, r/france, r/brasil, r/india, r/indonesia and r/mexico, Pikabu and Habr, Ekşi Sözlük, Kaskus, the national editions of Quora), searched for the local forms of "is there an app that", "why is there no app for", "I wish my phone could" and "does anyone know a programme that". Here a row is one wish: count how often each recurs and whether the answers name a working product. Look hardest for wishes that come from how life is lived there and not in the English-speaking world: shared and second-hand phones, costly mobile data, family groups in messaging apps with hundreds of unread messages, voice messages as the main way of writing, cash, power cuts, crowded transport, several languages in one household.` },

  { key: 'habit-chats', kind: 'habit', slice: `Messaging: the thing nearly every phone owner does dozens of times a day. Private and group chats on WhatsApp, iMessage, LINE, WeChat, KakaoTalk, Telegram and Messenger: voice messages, family and class groups, forwarded pictures and greetings, photos received and never saved, links never opened, the pressure of "seen", messages written and not sent. Earlier work of this project used old chat archives. You look at the live daily habit. Step 2 matters most here: establish exactly what an outside developer can touch in 2026: the share sheet, exported chats, notifications on Android, keyboards, the opening of WhatsApp to other services in Europe under the Digital Markets Act, the new sound route on the iPhone for voice messages.` },
  { key: 'habit-scroll', kind: 'habit', slice: `The scroll: short videos and feeds (TikTok, Reels, Shorts, YouTube, the feeds of Instagram, Facebook and X), on which a large part of mankind spends one to two hours a day, and about which many say they would like to feel better. Look for changes inside the habit, and not for another blocker or timer, which exist by the hundred. What could change what the person hears or sees while scrolling, what remains afterwards, how a session ends, what becomes of the many videos saved and never watched again? Establish first what an outside developer can touch: the new sound route on the iPhone, add-ons in mobile browsers, accessibility services and notification access on Android, the screen-time interfaces, share sheets, exports of a person's own data.` },
  { key: 'habit-bed', kind: 'habit', slice: `Bed: the last hour awake and the first half hour of the day, which nearly everyone spends partly with a phone, a television or earphones. Two ideas from this ground already stand (talk that melts as you fall asleep, and walking a known route in your head), so leave falling asleep to speech alone. Look at the rest: deciding to stop and put the phone down, the light, the partner asleep beside you, waking in the night and looking at the clock, the alarm and the snooze button (in surveys more than half of adults use it), the first thing looked at in the morning, the dream that is gone five minutes after waking, getting out of bed in the dark and the cold. Establish what an outside developer can now do at these moments: real alarms from outside apps since iOS 26, sleep detection in earphones and watches, the lock screen and bedside display modes, home speakers and lamps.` },
  { key: 'habit-sport', kind: 'habit', slice: `Watching and following sport and other live events, alone in front of a screen: football above all, and cricket, basketball, motor racing, cycling, tennis, the Olympics, and also election nights, song contests and award shows. Billions do it every week. Look at the whole habit: waiting for the match, the commentary, the delay between radio and television that fans correct by hand, watching in a language you half understand, not knowing a rule, keeping away from the score until you can watch, the minutes when nothing happens, talking back to the screen, the hour after a defeat, following a team from abroad. The "second screen" companies of 2011 to 2016 (Zeebox, GetGlue, IntoNow, Viggle and others) died: find out why from their makers, and what is different now. Establish what an outside developer can touch: the sound of other apps on the iPhone, recognising what is on from its sound, public live data for sport and what it costs.` },
  { key: 'habit-kin', kind: 'habit', slice: `Family across distance and generations, as one person lives it day by day: grown children and their parents, grandparents and grandchildren, brothers and sisters in other towns and countries. The weekly call with nothing new in it; photos sent in bursts; the parent who repeats the same stories and the grown child who will one day wish they had them; "what did you do today?" answered with "nothing"; the things a family knows that are written nowhere: the recipe, the names on the backs of photographs, who is who at the wedding. The idea must give one person alone its full value, without the other side installing anything. Recorders of family stories and memoir services by subscription exist by the dozen: find out how much they are used, and look elsewhere.` },
  { key: 'habit-work', kind: 'habit', slice: `Paid work that is not done at a desk, which is the work of most of the world's employed people: in shops and kitchens, on wards, building sites and roads, in fields, workshops and classrooms. The earlier research hardly looked at it. Look at one worker's ordinary shift, with their own phone and their own earphones, and without the employer buying or allowing anything: the start of the shift, standing and lifting, customers, the boss's messages in a group chat, learning the job by watching, the break, the way home at odd hours, the payslip. Rotas, time sheets and trackers of tips exist in number and are not wanted here. What would a worker be glad to have on the first day?` },
]

const KIND = { cause: CAUSE, want: WANT + PROVE, habit: HABIT + PROVE }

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
  safe(fill(HEAD + KIND[j.kind] + TAIL, { SLICE: j.slice, DIR: 'wave3', KEY: j.key, SEARCHES: '28' }),
    { label: 'seek ' + j.key, phase: 'Seek', schema: SCHEMA, effort: 'high', model: 'opus' })))
const foundOut = {}
JOBS.forEach((j, i) => { foundOut[j.key] = found[i] })

const all = []
JOBS.forEach((j, i) => {
  const r = found[i]
  if (!r || !Array.isArray(r.ideas)) return
  r.ideas.slice(0, j.kind === 'cause' ? 4 : 3).forEach(x => { if (x && x.name) all.push({ id: 'W' + (all.length + 1), key: j.key, idea: x }) })
})
log(all.length + ' ideas handed back by ' + found.filter(Boolean).length + ' of ' + JOBS.length + ' researchers')

const entry = (e, full) => {
  const x = e.idea
  const n = full ? 1 : 0.75
  return '### ' + e.id + '. ' + clip(x.name, 120)
    + '\nResearcher: ' + e.key + '. Group claimed: ' + x.group + '. Device: ' + clip(x.device, 80) + '. Needs camera glasses: ' + (x.glasses_only ? 'yes' : 'no') + '. Researcher\'s scores: new or different ' + x.score_new + ', people would use ' + x.score_use + ', can be built ' + x.score_build + '.'
    + '\n- What it is: ' + clip(x.what_it_is, 500)
    + '\n- Who wants it, and the evidence: ' + clip(x.wanting, 1000 * n)
    + (x.ordinary_day ? '\n- An ordinary day: ' + clip(x.ordinary_day, 560 * n) : '')
    + '\n- What exists or was tried, and where the researcher looked: ' + clip(x.exists_or_tried, 1000 * n)
    + (x.tried_by ? '\n- Who tried, when, what happened: ' + clip(x.tried_by, 640 * n) : '')
    + (x.stated_cause ? '\n- Stated cause of the failure: ' + clip(x.stated_cause, 560 * n) : '')
    + '\n- Why now, or why never: ' + clip(x.why_now_or_why_never, 760 * n)
    + '\n- Best argument against: ' + clip(x.argument_against, 560 * n)
    + (full && Array.isArray(x.sources) && x.sources.length ? '\n- Sources named by the researcher: ' + clip(x.sources.slice(0, 6).join(' ; '), 700) : '')
}

if (!all.length) return { found: foundOut, ideas: [], note: 'no ideas were handed back' }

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

const SEVEN = `Seven candidates already stand from earlier work. Their scores, out of 10, for "new, or something truly different now", "people would use it" and "a small maker can build it":
- Never done: talk that melts into a murmur as you fall asleep to it (7, 4, 7); one spot on your own face followed through your old photos (5, 3, 5); a private sound when you walk into your own room (6, 3, 5); walking a route you know by heart, in your head, to fall asleep (7, 3, 7).
- Tried but failed: getting back the pictures other people took of you (6, 4, 6); a radio station of real voices cut for one listener (4, 4, 5); adverts on live radio that turn to rain (5, 4, 4).`

const JHEAD = `You are one of three independent judges for a small research project. ` + ALONE + `

` + QUOTES + `
WHAT YOU JUDGE
New ideas from eighteen researchers, listed below with the ids W1, W2 and so on. Each has only its own researcher's search behind it. In earlier rounds about half of such "nobody does this" claims fell when a fresh researcher looked, usually to a small app a few months old, to a feature of a large product, or to a large assistant that does it when simply asked. "Tried but failed" claims fell when nobody could show, from the maker's own words or a well-sourced account, why the thing failed, or when nothing was different now.
` + SEVEN + `
A new idea is worth a test only if it could honestly stand beside these or above them. The ten that the three judges rank highest will each be handed to a fresh researcher who tries to break it.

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
      ids: { type: 'array', items: { type: 'string' }, description: 'the ids this verdict covers, such as "W7"; more than one only for the same idea found twice' },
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
const jdossier = all.map(e => entry(e, false)).join('\n\n')
log('judges read ' + all.length + ' ideas, ' + jdossier.length + ' characters')
const judges = await parallel(LENSES.map(l => () =>
  safe(fill(JHEAD, { LENS: l[1], DOSSIER: jdossier }), { label: 'judge ' + l[0], phase: 'Judge', schema: JSCHEMA, effort: 'high', model: 'opus' })))
const judgeOut = {}
LENSES.forEach((l, i) => { judgeOut[l[0]] = judges[i] })

// ---------------------------------------------------------------- choose what to test
const byId = {}
all.forEach(e => { byId[e.id] = e })
const norm = x => { const m = String(x == null ? '' : x).toUpperCase().match(/W\d+/); return m && byId[m[0]] ? m[0] : null }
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

// ---------------------------------------------------------------- Test
if (!picked.length) return { found: foundOut, ideas: all.map(e => ({ id: e.id, researcher: e.key, name: e.idea.name, group: e.idea.group })), judges: judgeOut, ranked: [], note: 'the judges ranked nothing, so nothing was tested' }
const THEAD = `You are one of about ten researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `Their rule for testing: "search by the problem and by the solution, in several languages, including dead products, patents, research prototypes, open source, features inside big products, and apps from the last six months. Then have a fresh agent try to prove it exists." And: "Read in full any study a candidate rests on."
Earlier rounds taught two things. About half of all "nobody does this" claims fell when a fresh researcher looked, usually to a tiny project under five months old on GitHub or in an app store. And in late 2026 the large assistants and the large apps already do a great deal when simply asked.
`

const T1 = `
YOUR JOB: TRY TO BREAK THIS IDEA
You are the fresh researcher. You succeed by finding the thing, or the flaw, and not by confirming the idea. Read nothing in round-two/research except your own notes file: the people who wrote the other notes believe in the idea, and you must not borrow their view.

THE IDEA, AS ITS RESEARCHER DESCRIBED IT
@@IDEA@@

WHAT THE JUDGES WANT ANSWERED
@@QUESTIONS@@

HOW TO WORK
1. Try to prove that it exists. Search by the problem and by the solution, in English and at least two other languages: Apple's and Google's stores by what the thing does in several wordings, apps of the last six months, GitHub and other open code, the browser add-on stores, dead products, patents, research prototypes, features inside large products, and whether a large assistant does it when simply asked. Count what you find: for every product the number of ratings or installs in at least three countries, the dates of its first and latest version, and whether it truly does the same thing or only something near.
2. Check at its source every fact the idea leans on. For a new ability: the maker's own developer page or release note, and exactly what it does and does not allow. For a law: its text and the date from which it applies. Memory is not reliable for anything after 2024.
3. If the idea is offered as "tried but failed", check the story at its sources: who tried, when, how much it was used, what happened, and why it ended, in the maker's own words or in a well-sourced account. A guessed cause counts as not known. Then ask whether what is different now touches that cause, whether somebody has already tried again since the change, and how much that copy is used.
4. Test the wanting. What shows that people want this: what they do by hand, pay for, vote for or ask for, with numbers and dates? If the idea rests on a study, read the study in full and not the abstract: who was studied and how many, what exactly was measured, the size of the effect, and what the authors say it does not show. If you cannot get the full text, say so plainly and do not rely on it.
5. Give one verdict:
   "many users": something with many users does the same job today. The idea is done and falls.
   "part only": something with many users does part of it, and you name exactly which part is missing.
   "few users": the same thing exists and almost nobody uses it. Then it is "tried but failed" at best.
   "died": it existed and is gone. Say who, when and why, with the source.
   "not found": you looked hard and found nothing. Say where you looked, in which languages, and how sure you are.
   "stands as tried but failed": the failure is documented with its cause, the need is real, and something is different now that touches the cause.
   "falls": the story or the change does not hold, or the need is thin.
6. Say in one paragraph what the strongest honest form of the idea would be after what you found, or that there is none. List the leads you saw and could not open, so that a second researcher can open them.
`

const T2 = `
YOUR JOB: THE SECOND TEST
A first fresh researcher tried to break this idea and did not. One search that finds nothing is weak evidence: in earlier rounds a second researcher still found the thing in about one case in three. You are the second. You succeed by finding the thing, or the flaw. Read nothing in round-two/research except your own notes file.

THE IDEA, AS ITS RESEARCHER DESCRIBED IT
@@IDEA@@

WHAT THE FIRST TEST FOUND
It is given so that you do not repeat the search. Do not borrow its view.
@@FIRST@@

HOW TO WORK
1. Open first what the first researcher could not open or saw by title only, as listed above.
2. Search where the first researcher did not: Google Play itself, the stores and forums of China, Japan and Korea, small and new apps whose first version is under six months old, open code, patents, research papers and prototypes. Search in the words an ordinary person would use for the thing, in at least four languages.
3. Go deeper into the evidence. Read in full every study the idea rests on, not the abstract: who was studied and how many, what exactly was measured, the size of the effect, what the authors say it does not show. For a "tried but failed" idea, find the maker's own account of the end if the first researcher did not, and test whether the change really touches the cause. For a "never done" idea, say why nobody has done it: a missing idea, technology that was not ready, or a good reason not to.
4. Give your own verdict from this list, with your confidence: "many users", "part only", "few users", "died", "not found", "stands as never done", "stands as tried but failed", "falls". Then say in one paragraph what the strongest honest form of the idea would be, or that there is none.
`

const TTAIL = `
Tag every factual claim in your notes: verified (you opened the source and it says so), reported (a secondary source says so), inference (your own reasoning).
` + RULES

const TSCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    idea: { type: 'string' },
    verdict: { type: 'string', enum: ['many users', 'part only', 'few users', 'died', 'not found', 'stands as tried but failed', 'stands as never done', 'falls'] },
    nearest: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, does: { type: 'string' }, use: { type: 'string', description: 'ratings, installs or users, with country and date' }, address: { type: 'string' } }, required: ['name', 'does', 'use'] }, description: 'the nearest things found, at most six, closest first' },
    missing_part: { type: 'string', description: 'for "part only": exactly what the well-used thing does not do' },
    claimed_change: { type: 'string', description: 'what the new ability or law really does and does not do, from its own source' },
    need_evidence: { type: 'string', description: 'what shows that people want it, with numbers and dates' },
    history: { type: 'string', description: 'who tried, when, what happened, and why it ended, with whose words' },
    studies: { type: 'array', items: { type: 'object', properties: { citation: { type: 'string' }, read_in_full: { type: 'boolean' }, who_and_how_many: { type: 'string' }, measured: { type: 'string' }, result: { type: 'string' }, limits: { type: 'string' } }, required: ['citation', 'read_in_full', 'result'] } },
    strongest_form: { type: 'string' },
    argument_against: { type: 'string' },
    confidence_new_or_different: { type: 'integer', description: '1 to 10' },
    confidence_people_would_use: { type: 'integer', description: '1 to 10' },
    where_looked: { type: 'string' },
    leads_not_opened: { type: 'array', items: { type: 'string' }, description: 'things seen by name or title and not opened' },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'idea', 'verdict', 'nearest', 'need_evidence', 'strongest_form', 'argument_against', 'confidence_new_or_different', 'confidence_people_would_use', 'where_looked'],
}

const ideaText = g => g.ids.map(id => entry(byId[id], true)).join('\n\n')
  + '\n\nThe judges would place it in the group: ' + g.group + '.'
const rec = (title, v) => {
  if (!v) return '- ' + title + ': the researcher returned nothing.'
  const near = (v.nearest || []).map(x => (x && x.name) ? x.name + ' (' + clip(x.does, 110) + '; ' + clip(x.use, 90) + ')' : clip(x, 120)).join('; ')
  const studies = (v.studies || []).map(s => clip(s.citation, 120) + ' [read in full: ' + (s.read_in_full ? 'yes' : 'no') + '] ' + clip(s.result, 280) + ' Limits: ' + clip(s.limits, 170)).join(' | ')
  return '- ' + title + ': verdict "' + v.verdict + '"; new or different ' + v.confidence_new_or_different + ', people would use ' + v.confidence_people_would_use + '.'
    + '\n  Nearest: ' + clip(near, 900)
    + (v.missing_part ? '\n  Missing part: ' + clip(v.missing_part, 420) : '')
    + (v.claimed_change ? '\n  The claimed change: ' + clip(v.claimed_change, 560) : '')
    + '\n  Need: ' + clip(v.need_evidence, 760)
    + (v.history ? '\n  History: ' + clip(v.history, 700) : '')
    + (studies ? '\n  Studies: ' + clip(studies, 1400) : '')
    + '\n  Strongest honest form: ' + clip(v.strongest_form, 520)
    + '\n  Argument against: ' + clip(v.argument_against, 560)
    + '\n  Where the researcher looked: ' + clip(v.where_looked, 420)
}
const firstText = v => rec('First test', v)
  + '\n  Leads seen and not opened: ' + clip((v.leads_not_opened || []).concat(v.could_not_open || []).join(' ; ') || 'none listed', 900)
const SURVIVES = ['not found', 'stands as never done', 'stands as tried but failed', 'died', 'few users']

phase('Test')
const tests = await parallel(picked.map((g, i) => async () => {
  const qs = g.questions.length ? g.questions.map(q => '- ' + q).join('\n') : '- Does it already exist, and would people want it?'
  const first = await safe(fill(THEAD + T1 + TTAIL, { IDEA: ideaText(g), QUESTIONS: qs, DIR: 'wave3-tests', KEY: g.tkey, SEARCHES: '25' }),
    { label: 'test ' + g.tkey, phase: 'Test', schema: TSCHEMA, effort: 'high', model: 'opus' })
  let second = null
  if (first && i < N_SECOND && SURVIVES.indexOf(first.verdict) >= 0 && (first.confidence_people_would_use || 0) >= 3) {
    second = await safe(fill(THEAD + T2 + TTAIL, { IDEA: ideaText(g), FIRST: firstText(first), DIR: 'wave3-tests', KEY: g.tkey + '-second', SEARCHES: '20' }),
      { label: 'test ' + g.tkey + '-second', phase: 'Test', schema: TSCHEMA, effort: 'high', model: 'opus' })
  }
  return { first, second }
}))
const testOut = {}
picked.forEach((g, i) => { testOut[g.tkey] = tests[i] })

// ---------------------------------------------------------------- Panel
const STANDING = "### S1. Talk that melts\nGroup: never done.\n- What it is: You put on the show you always fall asleep to. After a while the same people go on talking in the same voices, but their words slowly come apart until there is nothing left to follow, and one press brings the words back from where they began to go.\n- Who needs it, and the evidence: People who fall asleep to talk. - The habit is large. Half of 2,005 American adults said they watch television when they cannot fall asleep (American Academy of Sleep Medicine survey, March 2023; read by the researcher). In Belgium 31% of 844 adults use television as a sleep aid, and in Hungary 52% of 455 watch it when they have trouble falling asleep (both from abstracts). One uneventful sleep podcast, Nothing Much Happens, has about 200 million downloads (reported). - The best study of the habit is a Swedish survey of 1,136 adults who already listen to audiobooks at bedtime (according to PubMed, Berglund and others 2026, [DOI](https://doi.org/10.2196/95064); read in full by the researcher and by me). 53% listen every night. 89% say it helps them fall asleep, 83% find it harder to fall asleep without, and 70% usually replay the same book. **Its limit, in the authors' own words: these figures come from a self-selected sample and are not figures for the public.** People were recruited mainly through a Facebook group for audiobook lovers and through book media, and 90% were women. -…\n- What exists or was tried, and where the researchers looked: Four researchers in turn tried to prove that it exists. None found it. - *The nearest things.* - Earphones that replace the talk with noise once you sleep: Kokoon (2021, 142 ratings in the United States) and Ozlo Sleepbuds (2024, 3,091). They need their own earphones, and the voices go. - Since iOS 26, AirPods can pause playback when you fall asleep. A pause, not a change of sound. - Small sleep players that fade the volume or lay rain over a podcast: Sleepcast! (5 US ratings), Mixle (2), Podream (0, October 2026, evens the loudness of voices), Lull Player (9.99 dollars), Fade Sleep Timer on Android (100+ installs). - Muffling, as if from the next room: a Chrome add-on called Next Room and an open-source one called sleepytube (21 November 2026, one star). The settings are fixed and the words stay words. - Ready-made meaningless talk: a podcast called Bore Me To Sleep: Unintelligible Lecture (86 episodes), Sleepy Time Mumbles (65), an app called Nonsense Podcast (November 2026). The maker's programme, not yours. - Older: Babble (2005), an office device that made babble from a person's own voice for privacy (reported), and an IBM patent that pauses or rewinds by sleep state. - *What is missing everywhere:* taking your own programme, keeping the same voices, dissolving the words by…\n- Why nobody has done it. A missing idea, by my judgment and the researchers'. Nothing in it needed new technology: muffled speech was made with ordinary tools in 2012. Makers of sleep products chose silence, noise or a fade. There may also be a good reason not to, which nobody has tested: half-understood speech may make a listener strain to follow.\n- Why it could work now: Two things changed in 2026, and neither is the heart of it. Since iOS 27 an iPhone app can be chosen as the place where another app's sound goes, and can change that sound on the way. Five sound-effect apps in the American store already work like this (6 to 39 ratings each; verified by the researcher from the store). So \"in the app you already use\" is possible in practice. Apple wrote that route for makers of speakers and could refuse this use. Without it the idea lives inside its own player, which covers open podcast feeds and your own files but not television, YouTube or books locked to one shop. And speech tools on the phone can now find where words and syllables begin, which should let…\n- The best argument against it: Nobody asked for it. Nearly half of bedtime listeners use the story to hold worry away, and when the words go the worry has room again. A volume fade is free and everywhere. The melt may keep people awake, and the best part happens when the listener is already asleep. Every small sleep player found has a handful of ratings, so the question you asked about \"Since when?\" applies here too: who goes looking for it? It would have to spread by a thirty-second clip that people play to each other.\n- Confidence: New 7. People would use it 4. Can be built 7. The three final judges gave 7 for new, 4 to 5 for use and 6 to 7 for build.\n\n### S2. Since when?\nGroup: never done.\n- What it is: You notice something on your face, such as a mark by the ear or an eyelid that sits lower, and ask your phone \"since when?\". It shows that one spot across your own old photos, with dates, each marked \"there\", \"in view but not there\" or \"cannot tell\".\n- Who needs it, and the evidence: Anyone who is asked \"how long has it been like that?\" and cannot say. In one study, parents' ordinary photos dated the start of a child's cataract in 9 of 11 children (Sawhney and others 2009, [DOI](https://doi.org/10.1016/j.jaapos.2009.08.007); read in full by me). In one published case, eight profile pictures showed that a woman's drooping eyelid was new, which pointed her doctors to a torn artery (Mittal and others 2012, [DOI](https://doi.org/10.1136/bcr-2012-006426); read in full by me). The need is real and rare: a few times in a life.\n- What exists or was tried, and where the researchers looked: Two researchers and 149 sources: stores in 11 countries, patents, research and the large photo services. Apple's Photos can show your face cut out of every picture, by date. Small apps make a film of one face. Two lapsed IBM patents describe cropping to a feature in date order. Not found: one feature that you point at, shown alone and dated, with an honest \"cannot tell\". **Why nobody did it:** mostly a good reason. Outside the face a mark is too small in ordinary photos, so anyone who tried it on a mole found nothing.\n- Why it could work now: A phone can index a whole library and line faces up, and people now hold many years of pictures of their own face.\n- The best argument against it: It is needed rarely and will often answer \"I cannot tell\". Apple and Google hold the library and could add it as one more question. You told me after the first report that you see it as a feature for a large photo service more than as an app. I think that is right, and the judges, who did not know your view, ranked it second all the same.\n- Confidence: New 5. Use 3. Build 5, for the face only. The final judges gave 6, 4 and 5.\n\n### S3. The room that dings\nGroup: never done.\n- What it is: You prop your phone on a shelf facing the messy room and press start. Each time you put one thing away, that spot on the screen flashes clean with a small note and the count climbs, and at the end you get the whole hour as a ten-second film.\n- Who needs it, and the evidence: Everyone tidies, and the mess returns daily. The evidence that people want this is thin. - Tidying is one of the better-liked chores: 40% of Britons like it and about a quarter dislike it, and 47% of 2,230 Americans like or love it (YouGov, October 2025; verified by the researcher). The chores people hate are bathrooms, dusting and ironing, which a camera on a shelf sees badly. - People do buy cleaning as play and as company: PowerWash Simulator has 21,558 US ratings on the iPhone, chore planners have 11,000 to 24,000 each, and one writer who filmed a time-lapse of cleaning her bedroom wrote that \"the real power came from the process of recording\". - Studies, read in full by the researcher (not by me), are about other tasks and are mixed. A picture that turns clean as children brush their teeth did no better than ordinary teaching (42 children). A brushing game doubled brushing time for two weeks and left no gain a year later (34 children, no comparison group). Older people held out longer when their movement made the music (249 against 183 seconds, 16 people, one session). No study…\n- What exists or was tried, and where the researchers looked: Three researchers. None found the whole thing. - *Nearest:* a laboratory prototype at Tokyo Metropolitan University (February 2024) that marked where three toys belonged and played a note when each was put away, tested once on 11 adults, with no follow-up found. A toy box that plays a film (Ochanomizu University, 2020). A Panasonic patent on praise for tidying toys, with no product. A 2016 app that compares the live view with a photo of the tidy room (2 ratings in Japan after ten years). Photo-and-tidy apps (the largest has 737 US ratings). Vacuuming games for headsets and a Dyson vacuum that shows where you have been. - *Where the researchers looked, in their own words:* - *First researcher:* 32 web searches in English, Japanese, Korean, Chinese and Spanish, plus one mixed German and English. Apple's catalogue looked up by number in the US, UK, Germany and Japan, and searched in the US, UK, Japan, Korea, Brazil, Spain and China, with about half refused. GitHub by name and description, 14 searches in five languages. Devpost, Product Hunt, Meta Quest and Vision Pro apps, US patents, Japanese student papers, a university licence offer, and Google and Apple developer pages. Sureness that nothing with real use exists: 9 of 10. That no tiny recent project exists: 6 to 7 of 10,…\n- Why nobody has done it. The technology was not ready, and partly still is not. Phones have been able to cut out the main objects of a picture since 2023, and Apple's developer pages of 2026 describe getting the outline of any object from one tap, computed on the phone (verified by the researcher; that it needs the 2026 system is inference). A phone still does not know what \"out of place\" means, so the person must mark things first.\n- Why it could work now: The outline-from-a-tap ability, and fixed-camera methods that tell that a thing has gone even when the light changes (shown on 19 surveillance clips, one bag at a time).\n- The best argument against it: \"Changed\" is not \"put right\": moving a pile to the bed would score. The person blocks the camera, so the note comes late. One false note spoils the pleasure. Marking twenty things adds work before starting, and starting is the hard part. A free time-lapse and some music already give much of the feeling.\n- Confidence: New 6. Use 3. Build 5. The final judges gave 6 to 7, 3 to 4, and 4 to 5.\n\n### S4. The walk you know by heart\nGroup: never done.\n- What it is: In bed, a slow quiet voice walks you along a real route you know by heart, such as the way to your first school, one corner at a time. The gaps between its words grow until it stops.\n- Who needs it, and the evidence: People who lie awake. The evidence is for the technique, and partly against the product. - 14.5% of American adults had trouble falling asleep on most days in 2020 (national health survey; verified by the researcher). That is one in seven, not the vast majority. - Picturing a familiar walk is well-known sleep advice, in print since at least 2019 and given by the sleep scientist Matthew Walker in 2022. One video of a \"house tour\" for sleep has about 1.9 million views. In the one trial behind it, 41 people with insomnia who were told to picture an engaging scene fell asleep sooner than those told nothing (Harvey and Payne 2002; the paper is closed, so the researcher read the abstract and a later review, and neither of us relies on more than that). - **The nearest evidence goes against a voice.** In a four-week trial of 495 poor sleepers, bedtime stories told by a voice did no better for falling asleep than an unrelated feature of the same app (Vazzaz and others 2026; main parts read by the researcher). In a laboratory, a slow recorded voice with long breaks did not speed sleep and…\n- What exists or was tried, and where the researchers looked: Four researchers. None found it. - *Nearest:* the walk done unaided. Walk Me To Sleep (one US rating after nine months). ImagineSleep, which plays your own prompts with set gaps. mySleepButton (215 US ratings), which reads random words. Made-to-order sleep stories (0 to 17 US ratings each). The large sleep apps, with 27,000 to 106,000 ratings, offer stories and invented places. PodWalk narrates real routes for daytime walking tours. The large assistants can talk with the screen locked, but their help pages describe no long unprompted speech with growing silences, and a writer who tried one at bedtime in 2025 said it \"often stopped too soon\". - *Where the researchers looked, in their own words:* - *First researcher (large products):* 34 web searches in English, German, Spanish, Portuguese, Japanese, Korean and Chinese, covering apps, voice skills, assistants, patents, forums and press. Apple's store by search in the US, UK and Germany (Japan, Korea and Brazil searches mostly refused) and by id lookup for ratings in the US, UK, Germany, Japan, Korea and Brazil, plus China for one app. GitHub repository search with five phrases, nothing relevant. Google and OpenAI pages opened; Amazon, Samsung, Spotify, Calm and Alexa skills seen only in search results; no specific check of…\n- Why nobody has done it. A missing idea, and probably also a good reason: the technique is complete without a product.\n- Why it could work now: A free open map gave spoken-ready street names for whole routes in seven cities on five continents, with 0 to 8% of the way unnamed (tested by the researcher), though not in rural places. It gives today's names and the shortest way, not the way a child took thirty years ago, so the person must correct it once.\n- The best argument against it: The walk seems to work because you do the picturing yourself, and the two studies above suggest that a voice may add nothing or get in the way. A voice can overtake you or take a turn you never took. After a few nights the route is learnt and the app is not needed. Its own evidence researcher concluded that it falls. Two of the three final judges pass it with a serious reservation, and so do I, in last place.\n- Confidence: New 7. Use 3. Build 7.\n\n### S5. Get back the pictures you are not in\nGroup: tried but failed.\n- What it is: The person who takes the family's pictures is hardly in any of them. It reads your photo library once, finds the gatherings where you were surely there, and writes one ordinary message to each of two or three people who were with you, asking for their pictures from that day.\n- Who needs it, and the evidence: In a survey of 1,001 American parents, 73% of mothers and 67% of fathers said they are usually behind the camera, and only 15% of mothers and 23% of fathers feel they are in enough photos (Shutterfly, April 2026). Of more than 500 British mothers, 58% are rarely or never pictured in their baby's first year and 66% are sad about it (CEWE, March 2026). Both companies sell photo products, and the researchers could not see their methods. No survey asks whether other people hold pictures of you that you have never seen.\n- What exists or was tried, and where the researchers looked: - **Facebook Moments, June 2015 to 25 February 2019.** It matched faces and swapped pictures between friends, and its launch post described this exact problem. It reached first place in the American store in 2016 after Facebook told people that their synced photos would be deleted unless they moved to it. Facebook's stated reason for closing it: \"people weren't using it\". - **PicSee, October 2025 to July 2026.** The reported reasons: one user got nothing alone, whole groups of friends had to join, and it \"couldn't crack the distribution\". - Earlier small ones (MeFinder and PicShareParty in 2014, and three apps now gone from the stores): how they ended was not established. - *Alive and doing part of it:* one small app tells you \"You're in 0 photos this month\". Phones have suggested sharing back fresh events since 2018. - *Where the researchers looked:* three researchers; their records are in `research/tests-outcome.md`.\n- Why it could work now: The other person installs nothing: it is one ordinary message. And the newest phones notice when a message asks for a photo and offer the right pictures by themselves (iOS 27 Messages on recent iPhones, and Google's Pixel; reported from guides and from Google's own blog, not tested by us). Both earlier products died because other people had to join, so the difference touches the cause.\n- The best argument against it: The two things that decide it are unmeasured: whether the pictures exist on other people's phones, and whether people will press send. In the nearest study about a third of people sent a message to an old friend, and a ready-made draft did not raise that. The surveys suggest that many of the pictures were never taken. It is mostly a one-time job, and anyone can type the message today.\n- Confidence: Something is truly different 6. Use 4. Build 6.\n\n### S6. A radio station of real voices, made for one listener\nGroup: tried but failed.\n- What it is: You press play and it talks: the news, the best few minutes of a long interview, a piece on something you care about, cut from real podcasts and broadcasts in the voices of the people who made them. You choose nothing and it learns from what you skip.\n- Who needs it, and the evidence: People who want speech without choosing. NPR One's users listened for nearly 2.5 hours a week, and more than twice the usual share were still there after 30 days. About 30 posts mourn Spotify's Daily Drive as a one-press habit for the drive to work. Against: 88% of podcast listeners give at least half their time to one favourite show (1,205 people, September 2026), and those who want speech without choosing already have the radio.\n- What exists or was tried, and where the researchers looked: Nine attempts: Swell (2013 to 2014, bought by Apple), BBC Radio Explorer (2014 to 2016), NPR One (2014 to 2023, its stream lives on inside NPR's app), 60dB (2016 to 2017, \"not big enough to impact anyone's bottom line\", team went to Google), Scout FM (2018 to 2020, bought by Apple), Google's Your News Update (2019 to 2021), Podz (2021, bought by Spotify), Spotify's Daily Drive (2019 to March 2026) and Audioburst. The large ones had real use and were ended by their owners, mostly without a stated reason. Small copies of 2026 have 0 to 84 US ratings. The records are in `research/tests-outcome.md`.\n- Why it could work now: A phone can write out a recording and find where the subject changes (one maker's claim, April 2026, not tried by us), so no server, staff or buyer is needed, and an owner cannot end it.\n- The best argument against it: The small apps of 2026 already use that change and are ignored, so it may not touch the real cause. Listeners follow a person, and this hands them strangers in mid-sentence. One researcher's verdict was \"not for everyone: a better talk station for the drive\". The strictest judge calls it a near miss.\n- Confidence: Something is truly different 4. Use 4. Build 5.\n\n### S7. The adverts turn to rain (live radio on the iPhone)\nGroup: tried but failed.\n- What it is: You listen to live radio in the app you already use. When the adverts start they fade to rain, and the show comes back when they end.\n- Who needs it, and the evidence: People who hear adverts on the radio. A clumsy Android advert silencer has over 100,000 installs and another about 1.1 million. A leading podcast player began selling advert skipping in December 2026. Nobody was found asking for rain in place of adverts.\n- What exists or was tried, and where the researchers looked: - **Adblock Radio, France, 2015 to 2019.** Its own player skipped adverts on 79 stations in 13 countries. It closed, and its maker wrote why: it fell into a \"Bermuda triangle\" between what listeners were willing to pay for, what he was able to build, and what media companies' lawyers would allow (verified by the researcher on the maker's page). - **faidr, United States, 2021 to now.** Alive, with 752 US ratings after five years. Its owner reported no revenue in the first nine months of 2022 and of 2023, lost 8.7 million dollars in 2024 and made the paid features free in August 2025 (verified from its reports). Why so few came is not known. - **Kalistom, 2026,** an unpublished Android project, mutes adverts in any app with about 23 seconds of programme wrongly muted per hour, by its maker's own test. - *Where the researchers looked, in their own words:* - *First researcher:* 31 web searches in English, German, Japanese, Chinese, Korean and Spanish. Apple's public store records for the US, UK, Germany, Japan, Korea and Brazil. Apple's developer documentation, GitHub, Google Play and patent titles through search. About half of the App Store word searches gave no answer, including the only Portuguese one, so the store check is weak. Confidence that no finished iPhone version exists:…\n- Why it could work now: Since iOS 27 an app can sit behind any player and receive its sound, so the maker need not fetch a station's stream, keep a player or run servers. That removes part of two of the three causes Adblock Radio's maker named. It does nothing for the third, what listeners will pay.\n- The best argument against it: Telling adverts from programme on an unknown station is unproven. Apple could refuse this use of the route. It needs a recent iPhone, live radio with adverts and a choice made by hand, which is far from the vast majority. faidr does the same job free for American stations and few came. The two researchers disagreed on it, and a third settled it in this narrow form only.\n- Confidence: Something is truly different 5. Use 4. Build 4."

const pdossier = 'PART ONE: THE SEVEN CANDIDATES THAT STAND FROM EARLIER WORK\nEach was tested by two to four fresh researchers who tried to prove that it exists, and was judged by an earlier panel. The text is taken from the report, shortened.\n\n' + STANDING
  + '\n\nPART TWO: THE BEST IDEAS OF THE NEW WAVE, EACH WITH EVERY TEST MADE OF IT\n\n'
  + picked.map((g, i) => ideaText(g) + '\nThe three first judges ranked it: ' + (g.ranks.length ? g.ranks.join(', ') : 'unranked') + ' (of about ' + all.length + ' ideas).\n'
      + rec('First test', tests[i] && tests[i].first) + (tests[i] && tests[i].second ? '\n' + rec('Second test', tests[i].second) : '')).join('\n\n')
  + '\n\nPART THREE: NEW IDEAS THAT THE FIRST JUDGES RANKED AND THAT WERE NOT TESTED\nNo fresh researcher has looked at these, so none of them can pass today. They are listed so that you can say which deserve a test.\n'
  + (ranked.filter(g => picked.indexOf(g) < 0).map(g => '- ' + g.root + ' ' + g.name + ' (' + g.group + (g.glasses >= 2 ? ', needs camera glasses' : '') + (g.platform >= 2 ? ', only the platform owner could build it' : '') + '): ' + clip(byId[g.root].idea.what_it_is, 260)).join('\n') || '- none')
log('panel dossier: ' + pdossier.length + ' characters')

const PHEAD = `You are one of three independent judges for a small research project. ` + ALONE + `

` + QUOTES + `
WHAT THE RESEARCH HAS TAUGHT SO FAR
About half of all "nobody does this" claims fell when a fresh researcher looked. An idea that exists in small apps with almost no users is not "never done": it belongs with "tried but failed" at best, and passes there only if the dossier shows who tried, what happened and why it failed, and what is different now. A cause of failure that is only guessed counts as not known. The commonest weakness of the ideas is that they delight for one evening and are not opened again. Nothing in the dossier has been tried on real people: every "people would use it" is a judgment.

HOW YOU JUDGE
@@LENS@@

THE DOSSIER
All scores in it run from 1 to 10. Judge the seven standing candidates and the new ideas by one standard. A new idea has had one or two tests where a standing candidate has had two to four: weigh that.

@@DOSSIER@@

HOW TO ANSWER
1. Judge every idea in parts one and two: S1 to S7 and each new idea. For each give the group it belongs to now ("never done", "tried but failed" or "neither"); whether by the person's words it "passes", "passes with a reservation", is a "near miss" or "falls"; three scores from 1 to 10 (that it is new, or for "tried but failed" that something is truly different now; that people would use it; that a small maker can build it); whether it needs camera glasses; and one or two sentences that name the deciding fact.
2. Rank each group, best first, standing and new ideas together: every idea that passes or passes with a reservation, and after them the near misses.
3. Say how many honestly pass in each group. Do not pad.
4. Name the one idea you would pick overall and why, and the one test that would change your mind.
5. Name at most three ideas of part three that most deserve a test, or none.
`

const PSCHEMA = {
  type: 'object',
  properties: {
    verdicts: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string', description: 'for example S3 or W17' }, name: { type: 'string' },
      group: { type: 'string', enum: ['never done', 'tried but failed', 'neither'] },
      passes: { type: 'string', enum: ['passes', 'passes with a reservation', 'near miss', 'falls'] },
      score_new_or_different: { type: 'integer' }, score_people_would_use: { type: 'integer' }, score_can_be_built: { type: 'integer' },
      needs_glasses: { type: 'boolean' }, reason: { type: 'string' } },
      required: ['id', 'name', 'group', 'passes', 'score_new_or_different', 'score_people_would_use', 'score_can_be_built', 'reason'] } },
    never_done_ranking: { type: 'array', items: { type: 'string' }, description: 'ids, best first: those that pass, then the near misses' },
    tried_but_failed_ranking: { type: 'array', items: { type: 'string' }, description: 'ids, best first: those that pass, then the near misses' },
    how_many_pass: { type: 'string' },
    overall_pick: { type: 'string' },
    overall_why: { type: 'string' },
    test_that_would_change_my_mind: { type: 'string' },
    untested_worth_a_test: { type: 'array', items: { type: 'string' }, description: 'at most three ids from part three, with a few words each' },
  },
  required: ['verdicts', 'never_done_ranking', 'tried_but_failed_ranking', 'how_many_pass', 'overall_pick', 'overall_why'],
}

phase('Panel')
const panel = await parallel(LENSES.map(l => () =>
  safe(fill(PHEAD, { LENS: l[2], DOSSIER: pdossier }), { label: 'panel ' + l[0], phase: 'Panel', schema: PSCHEMA, effort: 'high', model: 'opus' })))
const panelOut = {}
LENSES.forEach((l, i) => { panelOut[l[0]] = panel[i] })

// ---------------------------------------------------------------- Write up
const WHEAD = `You are the writer for a small research project. Its repository is the current directory, /home/user/wheee. You do no research: do not search the web. You write one file from the dossier and the three judges' answers below, and you add no fact that is not in them. NEVER call a tool whose name begins with mcp__hearthbot__. You know nothing about the person who commissioned this and must not try to find out. Do not name any AI model in the file.

` + QUOTES + `
WHAT TO WRITE
One new file, round-two/research/wave3-outcome-draft.md, and touch no other file. Do not open build-requirements.md. Do not commit or push. The reader is the person quoted above. Write so that a clever reader without technical knowledge follows at first reading. Write plain English in full sentences. No dashes used as punctuation, no arrows, no jargon, headings in sentence case. Say "the researcher" and "the judges".
1. A table of every tested new idea: its id, name, group, the verdict of each test, and each of the three judges' verdict and three scores.
2. For each new idea that at least two of the three judges let pass ("passes" or "passes with a reservation"), a full entry with these seven points, in this order and with these names: 1. What it is, in two sentences a friend would understand. 2. Who needs it, and the evidence. 3. What a person would actually do with it on an ordinary day. 4. What exists or was tried, and where the researchers looked. 5. Why it could work now. 6. The best argument against it. 7. Confidence from 1 to 10 that it is new (or, for tried but failed, that something is truly different now), that people would use it, and that it can be built, giving the judges' range. For a "tried but failed" idea point 4 must name who tried, when, what happened and why it failed, in whose words. For a "never done" idea add why nobody has done it. Mark every factual claim as read by a researcher at its source, reported second-hand, or a judgment, as the dossier marks it. Where the dossier does not say, write that it is not known.
3. The ranking of each group, standing candidates and new ideas together, as each judge gave it, and where they disagree.
4. What fell, one line each with the deciding fact.
5. The ideas of part three that the judges say deserve a test.
6. Up to five checks that a person could make themselves in ten minutes each, for the ideas that pass.
If no new idea passes, say so plainly at the top and write only points 1, 3, 4 and 5.

THE THREE JUDGES' ANSWERS
@@PANEL@@

THE DOSSIER THE JUDGES READ
@@DOSSIER@@
`
phase('Write up')
const draft = await safe(fill(WHEAD, { PANEL: LENSES.map((l, i) => 'JUDGE "' + l[0] + '":\n' + clip(JSON.stringify(panel[i]), 16000)).join('\n\n'), DOSSIER: pdossier }),
  { label: 'write outcome-draft', phase: 'Write up', schema: { type: 'object', properties: { file: { type: 'string' }, new_ideas_that_pass: { type: 'array', items: { type: 'string' } }, summary: { type: 'string', description: 'five sentences' } }, required: ['file', 'new_ideas_that_pass', 'summary'] }, effort: 'high', model: 'opus' })

return {
  draft,
  found: foundOut,
  ideas: all.map(e => ({ id: e.id, researcher: e.key, name: e.idea.name, group: e.idea.group })),
  judges: judgeOut,
  ranked: ranked.map(g => ({ ids: g.ids, name: g.name, group: g.group, score: g.score, ranks: g.ranks, falls: g.falls, glasses: g.glasses, platform: g.platform, tested_as: g.tkey || null })),
  tests: testOut,
  panel: panelOut,
}

// Note added on 29 December 2026: after the run, one sentence of the writer's instructions that described the reader was reworded as a standard of plain writing. See Part 6 of round-two/03-candidates_round-two.md.
