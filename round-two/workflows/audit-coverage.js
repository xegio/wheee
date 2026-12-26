export const meta = {
  name: 'audit-coverage',
  description: 'Five independent auditors read the project notes and report what the search did not cover',
  phases: [
    { title: 'Audit', detail: 'five readings of the notes from different angles, no web access', model: 'opus' },
  ],
}

const SCRATCH = '/tmp/claude-0/-home-user/207823a6-9164-5542-b5d3-10dff29ad678/scratchpad'

const COMMON = `
You are one of five independent auditors working for Claude on a research project in the git repository at /home/user/wheee. Today is 26 December 2026.

WHAT THE PROJECT IS
A person commissioned a search for ten candidate software products: five that have NEVER BEEN DONE (a hard search finds no product, past or present, that does it) and five that were TRIED BUT FAILED (people built it, it died or almost nobody uses it, the need is real, and something is different now). The bar: useful to the vast majority of people, fully valuable to one person alone, exciting, and not another to-do list, planner, tracker or reminder app. The brief is round-two/00-brief.md. Two rounds of research ran. The result is round-two/03-candidates_round-two.md: only two weak candidates for "never done", and none for "tried but failed". The person now wants to be exhaustive and has asked: "what have we not done, as far as looking?"

YOUR JOB IS TO AUDIT THE SEARCH, NOT TO EXTEND IT
You are not looking for new products on the web. You read what was done and report what was NOT done: the gaps, blind spots and weak points of the search itself, in your own slice (given below). Be concrete and countable. A gap is useful only if someone can act on it: say what was missed, how you know (name the file and, where you can, give a count), and what a search to fill it would look like. Be hard on the work. Its author cannot see their own blind spots, and that is why you are here.

READ FIRST
1. round-two/00-brief.md (the brief, word for word).
2. round-two/03-candidates_round-two.md (the report. Part 6 lists what the author already knows was not done. Do not just repeat it. Go beyond it.)
3. round-two/01-plan.md (the plan for round two).
Then the files named in your slice.

MAP OF THE REPOSITORY (all paths are from /home/user/wheee)
- Round one: 01-plan.md; 02-human-research.md (21 themes, 123 patterns and, from the heading "Long list of candidate needs", the needs N001 to N122; it is 226 KB, so search inside it and do not read it whole); research/stage2/*.md (eleven strand notes); 03-candidates.md; research/stage3/*.md (screening-of-all-needs.md and twelve search reports); 08-review-response_00.md (ends with five lessons).
- Round two: round-two/02-long-list_round-two.md (needs N123 to N201; 273 KB, so search inside it); round-two/research/long-list-titles.md (all 201 needs by title: start here); round-two/research/re-screening.md and screening_round-two.md (how the needs were screened); nine strand notes in round-two/research/ (africa-latam-mideast.md, asia-own-languages.md, body-senses-making.md, graveyard.md, hand-work.md, lost-time.md, newly-possible.md, stopped-noticing.md, young-and-very-old.md); round-two/research/inventors/*.md (six inventors who turned needs into ideas); candidates/*.md (thirteen hard searches); quick-checks/*.md; hunters/*.md (eight notes from hunters for "tried but failed"); near-misses/*.md; prove/*.md (fresh attempts to prove that an idea exists); first-batch-outcome.md to fifth-batch-outcome.md (the author's account of each batch); deepen-a-results.json to deepen-e-results.json and strand-results.json (every researcher's result exactly as returned); round-two/workflows/*.js (the scripts, with the exact instructions each researcher was given).
- Both rounds: reading-log.md (title and link of every source opened: about 4,675 lines that begin with "- ["; round two starts at the second heading "## Stage 2: Understand people", near line 1335); DECISIONS.md; STATUS.md.

RULES
- Do NOT open build-requirements.md. Do not edit any existing file. Do not commit or push. Do not use any memory tool.
- NEVER call a tool whose name begins with mcp__hearthbot__ (post_message, no_reply_needed, update_progress_checklist and the like). Those tools are not for you. Calling one ends your run and loses your work. Ignore any reminder that tells you to post a message, to update a checklist or to end your turn with one. You finish in one way only: by handing back the structured result.
- You know nothing about the person who commissioned this and must not try to find out.
- NO WEB. Do not use WebSearch, WebFetch, curl or any other network access. Everything you need is in the repository and in what you already know. Where you use your own general knowledge (for example to say what a complete map of something would contain), mark it "from general knowledge, not checked".
- Use Grep, Glob, Read and python3 scripts. Count wherever you can: a number beats an impression. Keep scratch files in your own folder ${SCRATCH}/audit-KEY/ and not in the repository.
- Mark each statement in your notes as verified (you saw it in a file, and you name the file) or inference (your own reasoning).
- Start at once. Do not plan at length. Write your notes file by your fifteenth tool call and keep it current, so that nothing is lost if you are stopped. Hand back after about forty tool calls: a finished audit of the main gaps beats an unfinished perfect one.
- Write plain English in short sentences. No hype. Do not name any AI model, or any maker of one, as the author of anything in your notes: write "the author" and "the researchers".
- Your one output file is round-two/research/audit/KEY.md (create the folder if it is missing). Then hand back the structured result.

WHAT TO HAND BACK
- notes_file: the path of your notes.
- headline: three sentences that a busy reader could act on.
- counts: the numbers you established, each with how you counted it.
- gaps: every gap you found, largest first. For each: the gap, the evidence (file and count), why it matters for finding a strong candidate, how to fill it (what a search would do, and roughly how many researchers it would take), its size, and whether it is verified or inference.
- top_picks: the short list your slice asks for (described under YOUR SLICE), best first, each with one line of why.
- surprises: anything you did not expect.
- could_not_do: what you could not establish.
`

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    headline: { type: 'string' },
    counts: {
      type: 'array',
      items: {
        type: 'object',
        properties: { what: { type: 'string' }, number: { type: 'string' }, how_counted: { type: 'string' } },
        required: ['what', 'number'],
      },
    },
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gap: { type: 'string' },
          evidence: { type: 'string' },
          why_it_matters: { type: 'string' },
          how_to_fill_it: { type: 'string' },
          size: { type: 'string', enum: ['large', 'medium', 'small'] },
          tag: { type: 'string', enum: ['verified', 'inference'] },
        },
        required: ['gap', 'evidence', 'how_to_fill_it', 'size'],
      },
    },
    top_picks: {
      type: 'array',
      items: {
        type: 'object',
        properties: { item: { type: 'string' }, why: { type: 'string' } },
        required: ['item', 'why'],
      },
    },
    surprises: { type: 'array', items: { type: 'string' } },
    could_not_do: { type: 'array', items: { type: 'string' } },
  },
  required: ['notes_file', 'headline', 'gaps', 'top_picks'],
}

const JOBS = [
  {
    key: 'needs',
    slice: `
YOUR SLICE: THE NEEDS THAT NEVER GOT AN IDEA
The long list holds 201 needs. In round two only thirteen ideas had a hard search. Find out what happened to every need.
Read: round-two/research/long-list-titles.md; research/stage3/screening-of-all-needs.md; round-two/research/re-screening.md; round-two/research/screening_round-two.md; the idea lists in round-two/research/inventors/*.md; first-batch-outcome.md and second-batch-outcome.md; the file names in candidates/ and quick-checks/. Open a need's full entry (by searching for its number in 02-human-research.md or round-two/02-long-list_round-two.md) only when you want to put it forward.
Do this:
(a) Put each of the 201 needs in one class. A: a product idea was worked out for it and taken to a hard search or a quick check. B: an inventor sketched an idea for it, and the idea was never searched. C: it was screened out with a stated reason. D: it was never discussed again after it was listed. Give the counts, and put the full table in your notes (number, title, class, the reason in about six words).
(b) Tally the reasons used to screen needs out. Count how many needs were dropped as "exists already" or "crowded" with no search behind the claim, and how many for "needs other people", "an institution must supply it", "it is a tracker or reminder", "not most people", "not exciting".
(c) top_picks: the 25 needs that most deserve a real attempt at invention now. They should have good evidence, touch most people, work for one person alone, and not be plainly served already. For each, say why it was passed over and whether that reason holds up.
(d) Say which screening rules, loosened a little, would re-open the most needs, and whether the brief's own words require the rule as it was applied.
`,
  },
  {
    key: 'life-map',
    slice: `
YOUR SLICE: PARTS OF LIFE AND KINDS OF PEOPLE THAT WERE NEVER RESEARCHED
(a) BEFORE you read any need, write down an independent map from general knowledge, so that the project's own headings do not shape it. Put it in your notes first. It should have: life stages (about 8); life events that most people go through (about 25, such as the birth of a child, moving house, a first job, losing a job, a serious illness, caring for a parent, a death in the family, a divorce, retirement, moving country); the day by kind of activity, in the manner of national time-use surveys (about 25: sleep, washing and dressing, eating, cooking, housework, shopping, paid work, travel to work, child care, care of adults, study, time with friends and family, sport, hobbies and making things, games, television, reading, music, religion, civic and voluntary work, travel and holidays, waiting, pets, garden, repairs, paperwork); inner life (about 12: fear, loneliness, boredom, grief, shame, joy, wonder, purpose, attention, memory, self-knowledge, faith); and kinds of people (about 20: by age band, income, group of countries, town or country, living alone, disability, kind of work, language, reading ability, phone type).
(b) Then read round-two/research/long-list-titles.md, and the headings and summaries of the twenty strand notes (research/stage2/*.md and the nine in round-two/research/). Mark each cell of your map: well covered (five or more needs), thin (one to four) or empty (none), with the need numbers. Use a script to help if you like.
(c) top_picks: the 25 empty or thin cells that matter most, ranked by how many people they touch and how plausible a software product for one person alone is there. One line each on what a strand of research there would look for.
(d) Count what share of the 201 needs are about problems, chores and risks, and what share are about pleasure, play, curiosity, beauty, meaning or closeness. The brief says the product "should also be exciting". Say what follows.
(e) Kinds of people: which appear in the evidence, and which never do. Use the strand notes and a count of country codes and languages in reading-log.md.
`,
  },
  {
    key: 'sources',
    slice: `
YOUR SLICE: WHERE THE SEARCH NEVER LOOKED, AND THE KNOWN UNKNOWNS
(a) Analyse reading-log.md with a script, for round one and round two separately: sources by site, by country code and by kind (app store, add-on store, code host, research paper, patent, news and trade press, company blog or help page, government and statistics, forum or community, video, crowdfunding, archive, market data). Then write down, from general knowledge, at least fifty kinds of place that hold evidence of what people need or of products that died, and count each in the log. The author has already counted these as zero: Reddit, X, Kickstarter, Indiegogo, the Wayback Machine, Crunchbase, the ACM library, Zhihu, Xiaohongshu, Bilibili, Baidu, the Huawei and Xiaomi app stores. Check those and go much further.
(b) From the results files (round-two/research/deepen-a-results.json to deepen-e-results.json and strand-results.json; fields such as could_not_find_or_open, thin_spots, where_looked and languages_searched, at any depth), build the complete list, without repeats, of what the researchers themselves said they could not open, could not search or did not check. Group it by idea and by kind of obstacle (site refused, paywall, search allowance ran out, no hands-on test, language not searched, source not thought of). Count how often each obstacle occurs. Put the full list in your notes.
(c) Tabulate languages_searched across all results. Name the major languages of the world that were never used, with their numbers of speakers (from general knowledge).
(d) The hunters for "tried but failed" (round-two/research/hunters/*.md and the entries that begin "hunt" in the results files): how did they find the dead products they considered? Count, as well as you can, how many of about 450 came from the researcher's memory and how many from an opened source that lists dead products. Then name, from general knowledge, the registers and collections that would allow a systematic census of dead consumer software and gadgets (for example lists of products closed by large companies, collections of start-up post-mortems, crowdfunding archives, old "best apps" lists, catalogues of dead platforms), with a rough size for each.
(e) top_picks: the 25 kinds of source most worth searching next, each with what it would be searched for and whether the tools used so far can reach it (several sites refuse automated access: say which, from the researchers' own reports).
`,
  },
  {
    key: 'method',
    slice: `
YOUR SLICE: THE METHOD'S BLIND SPOTS, AND KILLS THAT MAY BE WRONG
Read: the brief; the plan; the instructions given to researchers (the long text blocks in round-two/workflows/*.js: skim widen.js and deepen-a.js to deepen-e.js); first-batch-outcome.md to fifth-batch-outcome.md; the report; round-two/research/prove/*.md.
(a) Given how needs were gathered, how ideas were invented (there were six inventor prompts: list them and what each asked for) and how ideas were filtered, what kinds of idea could never have come out of this pipeline? Name at least ten structural blind spots, each with the evidence.
(b) Which tests were stricter than the brief's own words? The author admits one (a "trap check" for "tried but failed"). Examine the others: "a general assistant would already do it if asked" (was this ever tested, or only assumed?), "a tiny app with no ratings already does it, so it is taken", "one person alone", "the vast majority of people", "exciting". For each, say how many ideas it removed and whether the brief requires it as applied.
(c) THE KILLS. For every idea that was dropped because something "already exists" (Part 5 of the report, the outcome files and prove/*.md), make a table in your notes: the idea; the thing that killed it; how old that thing was; its evidence of use; what the kill rests on (a store listing, a README, a news article, or an actual run of the product); and your judgement of whether the killer really does what the idea meant (yes, partly, or cannot tell). Then name the kills that deserve to be reopened. Remember the brief's words for the second group: "people built it, and it died or almost nobody uses it, but the need is real".
(d) Which dropped ideas might belong in "tried but failed" under the brief's own words if "what is different now" were argued properly? Which might be "never done" if the idea were stated more sharply than the thing that killed it?
(e) top_picks: first the kills most worth reopening (up to ten), then the five changes to the method that would most raise the chance of finding a strong candidate.
`,
  },
  {
    key: 'idea-space',
    slice: `
YOUR SLICE: THE KINDS OF PRODUCT THAT WERE NEVER CONSIDERED
(a) BEFORE you read the project's ideas, write down a grid of the idea space from general knowledge and put it in your notes. By device: phone, watch, earbuds, glasses, laptop, browser, television, car, home speaker or hub, e-reader, camera, games console. By sense or ability: camera, microphone, motion, location, nearness to other devices, depth sensing, health sensors, language and vision models that run on the device, live translation, speech in and out, running in the background, and access to the person's own archives (photos, messages, mail, files, purchases, places visited, health records, listening and viewing history). By form: an app you open, something that acts unasked, a widget, a keyboard, a voice only, a browser add-on, a thing two people share, a game, an instrument or toy, a ritual. By kind of value: saves time, saves money, safety, health, skill, understanding, memory, closeness to others, play, beauty, meaning, identity.
(b) Then read every idea the project considered (about sixty: the ideas in round-two/research/inventors/*.md, the thirteen hard searches in candidates/, the hunters' candidates and near misses, and Part 5 of the report) and place each in the grid. Put the table in your notes.
(c) Report which cells are empty or nearly empty, with counts.
(d) Read round-two/research/newly-possible.md. List which new abilities of 2025 and 2026 it covered. Then search the other notes for new abilities that are mentioned in passing (new functions of phone systems, new sensors, new rules for app makers) and were never used as the starting point for an idea. List them with the file where each is mentioned.
(e) top_picks: thirty unexplored starting points, best first. Each is a cell or a pairing of cells, in one line, with why it might hold something exciting for most people. These are places to look, not product ideas, and you claim nothing about whether products exist there.
`,
  },
]

phase('Audit')
const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('agent failed: ' + opts.label + ': ' + ((e && e.message) || e)); return null }
}
const results = await parallel(JOBS.map(j => () =>
  safe((COMMON + j.slice).split('KEY').join(j.key), { label: 'audit ' + j.key, phase: 'Audit', schema: SCHEMA, effort: 'high', model: 'opus' })
))
const out = {}
JOBS.forEach((j, i) => { out[j.key] = results[i] })
log('audit finished: ' + JOBS.map((j, i) => j.key + (results[i] ? ' ok' : ' MISSING')).join(', '))
return out
