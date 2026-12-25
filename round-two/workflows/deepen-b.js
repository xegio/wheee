export const meta = {
  name: 'round2-deepen-b',
  description: 'Round two, second batch: deep searches on three ideas that may never have been done, and three more inventors',
  phases: [
    { title: 'Deep search', detail: 'one searcher per candidate: does it exist, who tried, what is the evidence', model: 'opus' },
    { title: 'Invent', detail: 'three new lenses that look for things nobody has built', model: 'opus' },
  ],
}

const COMMON = `
You are one of several researchers working for Claude on a research project in the git repository at /home/user/wheee. Today is 25 December 2026. Your training is older than that, and much has shipped since, so check anything that could have changed.

WHAT THE PROJECT IS AFTER
The person who commissioned the work wants ten candidate software products: five that have NEVER BEEN DONE (a hard search finds no product, past or present, that does it) and five that were TRIED BUT FAILED (people built it, it died or almost nobody uses it, the need is real, and something is different now). The bar: useful to the vast majority of people, fully valuable to one person alone, exciting, and not another to-do list, planner, tracker or reminder app.

READ FIRST, IN THIS ORDER
1. round-two/00-brief.md (the brief, word for word).
2. The section "What I take from this for the method" near the end of 08-review-response_00.md (five lessons from a failed first round).
3. round-two/01-plan.md.
4. round-two/research/long-list-titles.md (every need found so far, N001 to N201, by title). Full entries: 02-human-research.md from the heading "Long list of candidate needs" (N001 to N122) and round-two/02-long-list_round-two.md (N123 to N201). The notes of the nine research strands are in round-two/research/*.md. Read the parts that bear on your task, not everything.

RULES
- Do NOT open build-requirements.md. Do not edit tools/progress.py. Do not commit or push. Do not use any memory tool.
- You know nothing about the person who commissioned this and must not try to find out. Choose from the research only.
- Log every source you actually open and read (not search-result pages) from the repository root with: python3 tools/readlog.py "Title of the source" "https://address"
- Mark every statement in your notes as verified (you opened the source and saw it), reported (someone else says so and you did not see the original) or inference (your own reasoning). Never present inference as a finding.
- Lesson 1 matters most: when a claim rests on a study, open the study itself and read it in full. Write down the sample, and whether it measured what people DID (an outcome or behaviour) or what they said, predicted or noticed. If you could not read it in full, say so.
- Lesson 4: "it exists, with little use after years" is a sign of weak demand unless you can show otherwise. A related finding from this round: wherever a product died because content was dear to make by hand, five to twenty tiny language-model apps now do the same thing with zero ratings. Look for that pattern and report it.
- Search in several languages (for example Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Hindi, Russian), not only English. Asia often has the closest product.
- Look for: live products (app stores, browser extension stores, Product Hunt), dead products, patents (Google Patents), research prototypes (Google Scholar, arXiv, ACM), open source (GitHub), features inside large products (Apple, Google, Meta, Microsoft, Amazon, Samsung, Xiaomi, Huawei, ByteDance, Tencent, Alibaba, Baidu, Naver, Kakao, LINE), and apps released since July 2026.
- A rough measure of use: Apple's public lookup gives rating counts, for example curl -sL "https://itunes.apple.com/search?term=WORDS&entity=software&country=us&limit=10" (try other country codes such as gb, de, jp, kr, in, br). Browser stores show user counts on the listing page.
- Practical: WebSearch works. WebFetch has a shared hourly allowance, so prefer curl -sL with python3 (bs4 is installed) for pages and pdftotext for PDFs. Reddit, Product Hunt and the GitHub API often refuse; say so and move on. Open-access copies of papers: PubMed tools (find them with ToolSearch "PubMed"), arXiv, https://api.openalex.org/works/doi:THE_DOI (lists open copies). Never send personal details to any outside service.
- Write plain English in short sentences. No hype. Say what you could not find or open.

WHAT ROUND TWO HAS LEARNED SO FAR (25 December 2026; details in round-two/research/candidates/*.md and round-two/research/inventors/*.md)
- "The phone watches and tells you" is taken. Since 18 December 2026 ChatGPT (GPT-Live-1.2) watches live video or a shared phone screen and speaks first, for paying users. Doubao has done it free in China since 5 August 2026. Tiny apps (Pan AI, BuildMog, Ohmlet) do the propped-phone version and have 0 to 4 ratings.
- "From the receipts in your email" is taken. Meta's Muse (more than 10 million users) and OpenAI's dots read a person's inbox unasked and act on it, for example to get a refund.
- A lit walking route is shipped inside large map apps (Yandex, Amap, Citymapper, NAVITIME, KakaoMap); stand-alone apps died or stayed tiny.
- Feedback on how you come across exists (Larkin and a dozen small apps) and is almost unused; Microsoft and Amazon withdrew theirs. Apple pulled Siri Recap and Live Rewind from public release on 14 December 2026.
- Warnings before a button mostly do not change what people do (an EU trial with 7,430 people; 0 of 10 experiments with summary pages). What works is comparing with an independent fact, or an easy undo.
- Wherever the idea is "an app that does X with a language model", between 5 and 40 tiny apps already exist with 0 to 5 ratings. That now holds for apps that measure with the phone's sensors too.
- The few ideas that survived a first look came from odd angles: an honest blind test that the phone runs on you, because it can keep a secret from you; finding earlier accidental views of one spot in your own photographs; telling you what quietly dropped out of your life; one button that says what that bang or helicopter was, from live public records.
`

const DEEP = [
  {
    key: 'can-you-tell',
    name: 'Can You Tell?',
    hypothesis: 'never done',
    what: 'You pour the dear one and the cheap one into identical cups, stand your phone on the table, shut your eyes and shuffle. The phone watches where each cup goes, tells you which to taste, and after a few rounds tells you whether you can really tell them apart, which you preferred, and what the difference costs you in a year.',
    known: 'Found by the inventor whose notes are in round-two/research/inventors/no-ai-needed.md (read them first). Needs N002, N020, N092. Already found: group tasting apps (Blind Pour, Wine Detective, Blind - The taste test app, BlindWine) with 0 to 66 ratings, none of which lets one person blind themselves; ABX: Blind Listening Test (the same idea for sound, 0 ratings); tritest (a web app for organisers of triangle tests); an active US patent US11226319B1 (2022) on assessing a person\'s ability to distinguish consumables; a field experiment in which a blind taste test changed real purchases and the effect faded within about two months; and a March 2026 test in which 16 vision-language models were near chance at following identical cups through a shuffle.',
    special: `
- Existence, in every language you can: apps, devices and kits that let ONE person run an honest blind comparison alone (taste, smell, sound, sight, touch). Look at coffee cupping and triangulation tools, home-brewing triangle-test tools, professional sensory software, audio ABX tools, wine and whisky apps, supermarket own-brand comparison apps, consumer bodies (Which?, Stiftung Warentest, Consumer Reports, 60 Millions de consommateurs), promotional "challenge" apps, smart cups and turntables, and the apps for self-experiments over days (StudyU, N1 and similar). Read the claims of US11226319B1 and say what they cover.
- The trick with the camera: can ordinary computer vision on a phone follow identical cups through a shuffle by hand, reliably? What do published results say (object tracking under occlusion, the shell game)? What honest methods need no camera (marks under the cups, a second shuffle), and does any app guide them? Is the camera needed at all, or is the missing thing only the idea and a good guide?
- Evidence. Read in full the field experiment on blind taste tests and store brands (Bronnenberg, Dube and Sanders, published in Marketing Science about 2020; also an NBER working paper): what was measured, how large the effect was, how long it lasted. Read Bronnenberg and others 2015 ("Do pharmacists buy Bayer?") and the wine study of Goldstein and others 2008. Find how often ordinary people pass a triangle test for common goods (cola, coffee, water, beer, wine, chocolate), the price gap between brands and store brands, and what a household could save in a year.
- Would people use it more than three times? What does the very large audience for blind taste test videos say, set against the near-zero use of the tasting apps?
- Beyond taste: which other honest self-tests could the same tool run the same day (sound quality, bottled against tap water, decaffeinated coffee, scent copies)? Which are already done?`,
  },
  {
    key: 'since-when',
    name: 'Since when?',
    hypothesis: 'never done',
    what: 'You point your phone at something (a mole, a crack in the wall, a stain on the ceiling, a dent in the car, a thinning patch of hair) and ask "since when?". It goes through the photographs already on your phone, finds earlier shots in which that same spot happens to be in view, and lays them out by date.',
    known: 'Found by the inventor whose notes are in round-two/research/inventors/the-last-six-months.md (read them first). Needs N069, N074, N075, N035, N004, N088. Already found: IBM patent US10755415 (granted 2020, listed as lapsed) on watching stored photographs for gradual health changes; the CRADLE White Eye Detector app (2014; 42 US ratings), which scans a library for one sign in children\'s eyes; Nitamono and Queryable (search of your own library by example photograph; whole pictures, not a spot); Ask Photos and Gemini (search by person, place, date and description); and that Google closed the Photos library to outside apps in March 2025.',
    special: `
- Existence: features in Google Photos and Ask Photos, Apple Photos (iOS 27), Samsung, Xiaomi, Huawei and Honor galleries, Chinese cloud albums, open-source photo servers (Immich, PhotoPrism, Ente), apps that search a library with a cropped region, hair-loss and skin apps that mine the existing camera roll (Miiskin, SkinVision and others), tools that build a time-lapse of a face or child from an existing library, and insurers' or car-rental tools that look for earlier damage in old pictures. Research: lifelog retrieval, instance search in personal photo collections, health signs found in old family photographs (read in full the CRADLE study, Munson and others 2019, and any study where patients' old photographs changed a diagnosis).
- Can it be built? Can an ordinary app read a whole library on iPhone and Android in December 2026, and work through 30,000 pictures on the device? How small a region can be matched? Most of all: how often does an ordinary library contain the spot at a usable size? Look for any data, and say how one would test it on ten real libraries.
- The need. How often do people ask "has this always been there?" Look at dermatology (how much weight doctors put on change, and whether patients can say), disputes over deposits and hire-car damage, hair loss, pets, children. Is this a need of the vast majority, or of a few people a few times?
- Harm and rules: a false "it was already there" about a mole. What do regulators in the US and EU say about apps that compare skin spots over time?
- If the general version is too weak, say which single use is strongest.`,
  },
  {
    key: 'you-used-to',
    name: 'You used to',
    hypothesis: 'never done',
    what: 'It reads the photo library already on your phone, on the phone itself, and tells you what quietly dropped out of your life: the thing you did every summer until 2021, the friend who was in forty photographs and then none, the place you kept going back to. It shows you the last picture and offers one step: go back, write to them, or let it go on purpose.',
    known: 'Found by the inventor whose notes are in round-two/research/inventors/the-second-person.md (read them first). Needs N094, N095, N096, N097, N101. Already found: Dazzle (Marissa Mayer\'s assistant that reads the whole camera roll and suggests outings and gifts; unveiled 29 September 2026); Google Photos Recap 2026; WrappedMe (0 ratings); Yicun Guangyin (China; first and last visit to places; 9 ratings); "last time I did it" apps that need typing; and the pattern that products which read a person\'s past report what happened, never what stopped.',
    special: `
- Existence: does anything VOLUNTEER an absence? Check Google Photos (Memories, Then and Now, Recap, Ask Photos), Apple Photos and Journal suggestions, Samsung, Meta (On This Day, Muse), Dazzle (what exactly does it do, and has it launched?), Timehop, Day One, Gyroscope, "wrapped for your life" apps, personal contact managers that say "you have not spoken to X" (Clay, Dex, Monaru, Garden), fitness and music apps that notice a lapse (Strava, Spotify), Chinese, Japanese and Korean photo apps, patents and research on detecting activities a person has stopped.
- Evidence: do people want to be told what they stopped, and do they act? Read in full: the research on regret of inaction (Gilovich and Medvec), on nostalgia and motivation (Sedikides, Wildschut, Abeyta), on reaching out to old friends (Aknin and Sandstrom 2024: was reaching out itself measured?), and studies of reminiscence features (for example Konrad, Isaacs and Whittaker on technology-mediated memory). For each, was an outcome measured or an attitude? Read also what went wrong when products showed painful memories (for example the 2014 "Year in Review" complaints).
- The keep-in-touch half looks like the personal contact managers, which have existed for years with little use. Is the half about activities and places new? Is it one candidate or two?
- Can it be built on the device? Reading the library, recognising activities, places and people across years without the cloud, on iPhone and Android; how long it takes; how wrong it would be (photographs show what was photographed, not what was done).
- Harm: the friend who died, the marriage that ended, the runner who fell ill. How should it behave, and how have others handled this?
- Is it a mirror people look into once, or something that lasts?`,
  },
]

const LENSES = [
  {
    key: 'what-you-already-hold',
    title: 'What you already hold',
    lens: 'People now carry, by accident, ten or fifteen years of photographs, videos, messages, mail, voice notes, screenshots, location history and purchases. Products use this material to show what happened. Look instead for questions nobody asks of it; for what is ABSENT from it; for slow change it reveals; and for help it could give at a moment of need although the person never kept a record on purpose. One idea to test among your own: rebuilding the list of what a household owned from its existing photographs, after a fire or theft or to check whether it is under-insured.',
  },
  {
    key: 'live-facts-no-page-holds',
    title: 'Live facts no page holds',
    lens: 'A chat assistant answers from pages, and minutes after something happens no page exists. But live public feeds and the phone\'s own sensors do exist: aircraft positions, lightning, earthquakes, power cuts, fire and ambulance calls, buses and trains, tides and river levels, air and pollen, the electricity grid, satellites, radio, roadworks and permits. Look for questions an ordinary person asks at the moment something happens around them, which joining such feeds could answer at once. Products that help with something happening right now are the ones that have users.',
  },
  {
    key: 'turn-the-tool-around',
    title: 'Turn the tool around',
    lens: 'Companies use tools on people: software that coaches the call-centre agent during your call, pricing engines, A/B tests, recommender systems, sales scripts, customer scoring, attention metrics, mystery shoppers, blind taste panels, loyalty data. Give the person the same tool to use for themselves, alone. Look also for things a person cannot do to themselves that a phone can, because the phone can keep a secret from them, randomise fairly, time them, or hold them to something; an honest blind test is the one example found so far.',
  },
]

const IN_HAND = `
ALREADY IN HAND OR ALREADY KILLED (do not hand these back; you may improve one only if you have a clearly better form):
- Searched in depth and dropped or weakened: a coach that watches your hands and speaks first; a check at the moment of pressing pay, book or send (only one narrow form is left: comparing the final page with what the person already said in a message, calendar or first search); a lit walking route and a voice on the way home; an honest mirror for how you came across; money you are owed, claimed from your email.
- Being searched now: "Can You Tell?" (the phone runs an honest blind taste test on you); "Since when?" (earlier accidental views of one spot in your own photographs); "You used to" (what quietly dropped out of your life, from your photographs).
- Held for a later search: "What Was That?" (one button after a bang, sirens or a helicopter: the likeliest cause from live public records); "Straight Answer" (you say your questions before a talk with a doctor or garage, and the phone tells you which one was dodged); "You keep saying that" (what you keep telling different people, from your own sent messages); "Every time they spoke" (every moment in your videos where one person's voice is heard); a one-line catch-up on a group conversation for someone who lost the thread; whether reviews can be believed (after Fakespot closed).
- Considered by the first four inventors and killed, mostly because tiny apps exist with no users or a general assistant does it when asked: find the beep or the rattle; tap the gas bottle; reading-glasses strength; a packet that shrank; you already own one; photograph the spot on your back; a once-over before you leave; how long this queue will take; what was that noise at three in the morning; am I normal; is this price only for me; what a listing leaves out; the one thing worth asking for at a desk; whether the neighbours can hear; sweeping the phone over the floor for a dropped thing; a mosquito spotter; silent dictation by lip-reading; whisper into a call; every kind word anyone wrote to you; a lost childhood home rebuilt from old photographs; control-F for shelves and papers; tell me when they call my number; a housemate's voice at the door; a colleague who says there is a quicker way; did I lock the door; the other player for a board game; you are not yourself lately; the passenger for a tired drive; a sitter for one bad night; the phone as the helper across the room; only what is new to you in an article; your own photographs of this spot when you come back to it; music that ends as you arrive; a nap that counts from when you fall asleep; what will pass my window; the back of your own head; any song moved into your range; where the air you breathe has been; when to turn back on a walk; when my tea is drinkable; music in tune with the hum of the fridge; a phone that knows your reading glasses are off; hiding brand and price until you have chosen.
- These exist and are used: life-story interviewers, phone-call makers, bargaining agents, name and face recall, live captions and translation, incident alerts in US cities (Citizen), flight and earthquake trackers.`

const deepPrompt = c => `${COMMON}
YOUR TASK: THE DEEP SEARCH ON ONE CANDIDATE
Candidate: ${c.name}
What it is: ${c.what}
Working guess about its group: ${c.hypothesis}. Your job is to test that guess, not to defend it. If the product exists, say so plainly; that is a useful result.
What the project already knows: ${c.known}

DO ALL OF THIS
1. Search hard for anything that already does this, by the problem and by the solution, in several languages, in every kind of place listed in the rules. For each thing you find, record its name, maker, dates, exactly what it does and how it differs from the candidate, evidence of use, its state today and a link.
2. Give a verdict: never done; done only in research or demos; tried and failed; exists with little use; exists and is used; or being shipped by a large company now. Say how sure you are and where you looked.
3. If nobody has done it, say why: a missing idea, technology that was not ready (name what and when it became ready), or a good reason not to. If people tried, say who, when, what happened and why it failed, with evidence, and then exactly what is different now. If nothing is different, say so.
4. Gather the evidence of the need and the evidence that this kind of help works, reading the key studies in full.
5. Describe what a person would actually do with it on an ordinary day.
6. Say how it could be built now as software for devices people already own, and what stands in the way.
7. Write the best argument against it. Do not soften it.
8. Questions particular to this candidate:${c.special}

Be thorough: this is the hard search the brief asks for. Expect to make 80 to 150 searches and page reads.

Write your notes as you go to round-two/research/candidates/${c.key}.md (create the folder if it is missing): a dated heading, what you searched and in which languages, every finding with its tag and link, the studies you read in full with what they measured, and what you could not find or open. Then hand back the structured result. Give scores from 1 to 10 honestly; a 9 or 10 needs strong grounds.`

const inventPrompt = l => `${COMMON}
YOUR TASK: INVENT, THEN TRY TO KILL YOUR OWN IDEAS
The nine research strands found that almost everything has been tried, exists, or is being shipped by a large company. The "never done" group is nearly empty. You are one of three inventors in a second round, each with a different lens. Four inventors went before you, looking for product ideas that could honestly be called NEVER DONE.

Your lens: ${l.title}. ${l.lens}
${IN_HAND}

AN IDEA QUALIFIES ONLY IF
1. It answers a need that the vast majority of people have. Cite the need numbers from the long list, or bring your own evidence.
2. It is fully useful to one person alone (no network of other users needed).
3. It helps the same day, without the person keeping a record first.
4. It is software that could be built now for phones or computers people already own. No new hardware and no deals with companies.
5. A general assistant (Gemini, ChatGPT, Siri, Claude and the like) does not already do it when simply asked. Say exactly what such an assistant cannot do here.
6. It is exciting, and it is not a to-do list, planner, tracker or reminder app.

HOW TO WORK
- Think widely first, then choose. Write every idea you considered into your notes, with one line on why you dropped it.
- For each idea you keep (aim for four to six), try to prove it already exists: at least eight searches, by the problem and by the solution, at least two of them not in English, plus an app store, a browser extension store, GitHub, Google Patents and Google Scholar or arXiv. Report honestly what you found. Most ideas will die here; that is expected.
- An idea that turns out to exist with little use may be handed back as "tried but failed" if you can say who tried, what happened and what is different now.
- Spend your effort on thinking and on killing ideas. About 60 to 90 searches and page reads in total is right.

Write your notes as you go to round-two/research/inventors/${l.key}.md (create the folder if it is missing). Then hand back the structured result, with your best ideas first.`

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

const INVENT_SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    sources_read: { type: 'integer' },
    ideas: { type: 'array', items: { type: 'object', properties: {
      name: { type: 'string' },
      two_sentences: { type: 'string' },
      need_numbers: { type: 'array', items: { type: 'string' } },
      who_needs_it: { type: 'string' },
      evidence: { type: 'array', items: EVID },
      ordinary_day: { type: 'string' },
      why_never_done: { type: 'string' },
      what_a_general_assistant_cannot_do: { type: 'string' },
      searches_done: { type: 'array', items: { type: 'string' } },
      closest_found: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, what: { type: 'string' }, use: { type: 'string' }, url: { type: 'string' } }, required: ['name', 'what'] } },
      group_guess: { type: 'string', enum: ['never done', 'tried but failed', 'exists', 'unsure'] },
      who_tried_and_what_is_different_now: { type: 'string' },
      odds_it_is_new_1_to_10: { type: 'integer' },
      how_it_could_be_built: { type: 'string' },
      best_argument_against: { type: 'string' },
    }, required: ['name', 'two_sentences', 'who_needs_it', 'ordinary_day', 'what_a_general_assistant_cannot_do', 'closest_found', 'group_guess', 'odds_it_is_new_1_to_10', 'best_argument_against'] } },
    killed: { type: 'array', items: { type: 'object', properties: { idea: { type: 'string' }, killer: { type: 'string' } }, required: ['idea', 'killer'] } },
    summary: { type: 'string' },
  },
  required: ['notes_file', 'ideas', 'killed', 'summary'],
}

const jobs = [
  ...DEEP.map(c => () => agent(deepPrompt(c), { label: 'deep ' + c.key, phase: 'Deep search', schema: DEEP_SCHEMA, model: 'opus', effort: 'xhigh' })
    .then(r => ({ kind: 'deep', key: c.key, name: c.name, result: r }))),
  ...LENSES.map(l => () => agent(inventPrompt(l), { label: 'invent ' + l.key, phase: 'Invent', schema: INVENT_SCHEMA, model: 'opus', effort: 'high' })
    .then(r => ({ kind: 'invent', key: l.key, name: l.title, result: r }))),
]
const out = await parallel(jobs)
return out.filter(Boolean)
