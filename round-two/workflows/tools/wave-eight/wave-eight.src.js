export const meta = {
  name: 'wave-eight',
  description: 'Wave eight, one lean round: five researchers look for the four standing candidates in places never searched, a fresh researcher tries to break each of the seventeen ranked ideas that were never tested, a second one follows where the first fails to, a panel of three judges everything, and a writer drafts the outcome',
  phases: [
    { title: 'Places', detail: 'five researchers look for the standing candidates in the store of Google, the Android stores of China, and the patent records of Japan and Korea', model: 'opus' },
    { title: 'Test', detail: 'a fresh researcher tries to break each of the seventeen untested ideas; a second one follows where the first fails to', model: 'opus' },
    { title: 'Panel', detail: 'three judges rank the tested ideas against the four standing candidates', model: 'opus' },
    { title: 'Write up', detail: 'one writer drafts the outcome from the dossier and the answers of the judges, adding no facts', model: 'opus' },
  ],
}

/*DATA*/
const picked = DATA.picked
const places = DATA.places
// At most this many second tests, to keep the round inside its budget. If more ideas survive their first test, the best go first and the rest are named.
const MAX_SECOND = DATA.max_second || 8

//@@PROJECT@@

//@@GROUPS@@

const RULES = `
HOUSE RULES
- In the repository write exactly one new file and touch no other: your notes, round-two/research/@@DIR@@/@@KEY@@.md. Start it by your @@START@@ tool call and add to it as you go, so nothing is lost if you are stopped. Lists, papers and anything else you download go in your scratchpad directory (the one your environment names), in a subfolder wave8-@@KEY@@, and never in the repository. If you have no scratchpad directory, use /tmp/wave8-@@KEY@@.
- Log every page and paper you read, when you read it: python3 tools/readlog.py "Title of the page" "https://address"
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your files, and do not name any AI model in them. Call yourself "the researcher".
- Web searches are rationed: at most @@SEARCHES@@ for you. The tool that opens web pages is shared by all researchers and allows about 100 pages an hour in all: open at most @@PAGES@@ pages with it yourself, the ones that decide something, and when it refuses, work from search results and note what you could not open.
- Public interfaces that are made for programs cost no web searches and may be asked by a short script of your own: OpenAlex, Crossref, arXiv, Europe PMC, Apple's store search and lookup, GitHub's, Wikipedia's, the Hacker News search, the Wayback Machine's availability check. Ask one request at a time with a second between requests, and no more than about two hundred requests to any one of them in all. DBLP and Semantic Scholar refuse requests from this machine: do not try them. A paper, thesis or report that is openly available may be fetched as one file and read as text (pdftotext is installed).
- If a site refuses, do not hammer it and do not try to get round the block: note it and move on. Do not disguise your requests as a browser, do not sign in anywhere, do not download or run anyone's code, and do not download any file larger than 100 MB.
- Stop and hand back after about @@CALLS@@ tool calls, with whatever you have.
`

//@@HELPERS@@

//@@QUOTES@@

//@@ALONE@@

//@@LENSES@@

// ---------------------------------------------------------------- Places
const AHEAD = `You are one of about twenty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `Their rule for testing: "search by the problem and by the solution, in several languages, including dead products, patents, research prototypes, open source, features inside big products, and apps from the last six months. Then have a fresh agent try to prove it exists."
Earlier rounds taught two things. About half of all "nobody does this" claims fell when a fresh researcher looked, usually to a small product that the first search had missed. And a search that could not really be made is not a search that found nothing.

YOUR JOB: LOOK FOR THE CANDIDATES BELOW IN ONE PLACE THAT NOBODY HAS SEARCHED
The project holds four candidates that have stood through seven waves of search, numbered S1, S2, S3 and S5. Each was searched for by two to four researchers in app stores, open code, patents and papers, mostly in English and a few other languages. One place was never searched for the candidates below: @@PLACE@@. You are the fresh researcher for that place. You succeed by finding the thing there, and not by confirming that it is absent. Read nothing in round-two/research except your own notes file.

THE CANDIDATES YOU LOOK FOR, AS THE REPORT OF THE PROJECT DESCRIBES THEM
Each entry also says what earlier researchers already found, so that you do not hand it back as new.

@@CANDS@@

THE PLACE, AND HOW TO SEARCH IT
@@HOW@@

WHAT TO WRITE DOWN
For everything you find that does the same job as a candidate, or a near one: its name in its own script and in English, its maker, its address, what it does in one sentence, exactly which part is the same as the candidate and which part is missing, how much it is used with the date on which you read that, and the dates of its first and latest version if the page gives them.
Then give one verdict for each candidate, for this place only:
   "same thing, many users": something here does the same job and is much used. The candidate is done.
   "same thing, few users or dead": the same thing is here, and almost nobody uses it or it is gone. Then the candidate is "tried but failed" at best. Say who made it, when, and what is known of why it did not spread.
   "near thing only": the nearest things here do something near, and you name exactly what is missing.
   "nothing found": you searched this place properly and found nothing that does the job.
   "could not search": the place refused or could not be read, so that nothing can be said about it. Say what you tried.
Be exact about how well you could search: which sites opened and which refused, and how many wordings you tried in which languages. Give "nothing found" only for a place that you could really search. Share your ration fairly between your candidates.
`

const ASCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    place: { type: 'string' },
    how_well_searched: { type: 'string', description: 'which sites opened and which refused, and how many wordings you tried in which languages' },
    candidates: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string', description: 'S1, S2, S3 or S5' },
      verdict: { type: 'string', enum: ['same thing, many users', 'same thing, few users or dead', 'near thing only', 'nothing found', 'could not search'] },
      found: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, maker: { type: 'string' }, address: { type: 'string' }, does: { type: 'string' }, same_or_near: { type: 'string', description: 'which part is the same as the candidate and which part is missing' }, use: { type: 'string', description: 'installs, ratings or downloads, with the date read' }, dates: { type: 'string' } }, required: ['name', 'does', 'same_or_near'] }, description: 'the nearest things found in this place, at most six, closest first' },
      wordings_tried: { type: 'array', items: { type: 'string' } },
      confidence: { type: 'integer', description: '1 to 10 that this place holds nothing that does the same job' },
      note: { type: 'string' } },
      required: ['id', 'verdict', 'found', 'confidence'] } },
    could_not_open: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
  },
  required: ['notes_file', 'place', 'how_well_searched', 'candidates'],
}

// ---------------------------------------------------------------- Test
const THEAD = `You are one of about twenty researchers working in parallel for a small research project. Its repository is the current directory, /home/user/wheee. Start work at once and do not plan at length.

` + PROJECT + `Their rule for testing: "search by the problem and by the solution, in several languages, including dead products, patents, research prototypes, open source, features inside big products, and apps from the last six months. Then have a fresh agent try to prove it exists." And: "Read in full any study a candidate rests on."
Earlier rounds taught two things. About half of all "nobody does this" claims fell when a fresh researcher looked, usually to a tiny project under five months old on GitHub or in an app store. And in late 2026 the large assistants and the large apps already do a great deal when simply asked.
`

//@@ORIGIN@@

//@@T1@@

const SHORT = `THIS IS A SHORT FIRST CHECK. Your ration of searches, pages and tool calls is about half the usual one (see the house rules). Spend it where the idea is most likely to break: first the app stores and the web, in plain words, for a product that does the same job; then the large assistants and the large apps; then one check, at its source, of the fact the idea leans on most. Do not try to cover every place in the list below. If you find the thing, stop searching and write it up. If you do not, say in "where_looked" exactly what you covered and what you left out, because a second researcher with a full ration follows you.
`
const TQ = T1.split('HOW TO WORK\n').join('HOW TO WORK\n' + SHORT)

//@@T2@@

//@@TTAIL@@

//@@TSCHEMA@@

//@@REC@@

const qs = g => g.questions.length ? g.questions.map(q => '- ' + q).join('\n') : '- Does it already exist, and would people want it?'
const RATION = { full: { SEARCHES: '25', PAGES: 'twelve', CALLS: 'ninety', START: 'twelfth' }, short: { SEARCHES: '12', PAGES: 'eight', CALLS: 'forty-five', START: 'eighth' },
  second: { SEARCHES: '20', PAGES: 'twelve', CALLS: 'ninety', START: 'twelfth' }, place: { SEARCHES: '30', PAGES: 'twenty-four', CALLS: 'ninety', START: 'twelfth' } }
const withRation = (map, r) => Object.assign({}, map, RATION[r])

//@@STANDING@@
const SPARTS = STANDING.split(/\n+(?=### S\d\. )/)
const sOf = id => {
  const p = SPARTS.filter(x => x.indexOf('### ' + id + '. ') === 0)
  if (p.length !== 1) throw new Error('no standing text for ' + id)
  return p[0].trim()
}

phase('Places')
log(places.length + ' places and ' + picked.length + ' ideas (' + picked.filter(g => g.full).length + ' with a full first test)')
const stageOne = await parallel(
  places.map(pl => () => safe(fill(AHEAD + TTAIL, withRation({ PLACE: pl.place, CANDS: pl.cands.map(sOf).join('\n\n'), HOW: pl.how, DIR: 'wave8-places', KEY: pl.key }, 'place')),
    { label: 'place ' + pl.key, phase: 'Places', schema: ASCHEMA, effort: 'high', model: 'opus' }))
  .concat(picked.map(g => () => safe(fill(THEAD + ORIGIN + (g.full ? T1 : TQ) + TTAIL, withRation({ IDEA: ideaText(g), QUESTIONS: qs(g), DIR: 'wave8-tests', KEY: g.tkey }, g.full ? 'full' : 'short')),
    { label: 'test ' + g.tkey, phase: 'Test', schema: TSCHEMA, effort: g.full ? 'high' : 'medium', model: 'opus' }))))
const placeRes = stageOne.slice(0, places.length)
const firsts = stageOne.slice(places.length)

phase('Test')
const survives = i => firsts[i] && SURVIVES.indexOf(firsts[i].verdict) >= 0 && (firsts[i].confidence_people_would_use || 0) >= 3
const order = picked.map((g, i) => i).filter(survives).sort((a, b) =>
  ((picked[b].full ? 1 : 0) - (picked[a].full ? 1 : 0))
  || ((firsts[b].confidence_people_would_use || 0) - (firsts[a].confidence_people_would_use || 0))
  || ((picked[b].score || 0) - (picked[a].score || 0)))
const chosen = order.slice(0, MAX_SECOND)
const dropped = order.slice(MAX_SECOND)
log('first tests: ' + picked.map((g, i) => g.root + ' ' + (firsts[i] ? firsts[i].verdict : 'lost')).join('; '))
log('second tests for ' + (chosen.map(i => picked[i].root).join(', ') || 'none') + (dropped.length ? '; survived and NOT given a second test, for budget: ' + dropped.map(i => picked[i].root).join(', ') : ''))
const secondArr = await parallel(chosen.map(i => () => safe(fill(THEAD + ORIGIN + T2 + TTAIL, withRation({ IDEA: ideaText(picked[i]), FIRST: firstText(firsts[i]), DIR: 'wave8-tests', KEY: picked[i].tkey + '-second' }, 'second')),
  { label: 'test ' + picked[i].tkey + '-second', phase: 'Test', schema: TSCHEMA, effort: 'high', model: 'opus' })))
const seconds = {}
chosen.forEach((i, k) => { seconds[i] = secondArr[k] })
const testOut = {}
picked.forEach((g, i) => { testOut[g.tkey] = { first: firsts[i], first_ration: g.full ? 'full' : 'short', second: seconds[i] || null, second_withheld_for_budget: dropped.indexOf(i) >= 0 } })
const placeOut = {}
places.forEach((pl, i) => { placeOut[pl.key] = placeRes[i] })

// ---------------------------------------------------------------- Panel
const placeRec = (pl, v) => {
  const head = '- The place: ' + pl.place + ' (searched for ' + pl.cands.join(', ') + ').'
  if (!v) return head + ' The researcher returned nothing, so nothing is known about this place.'
  return head + '\n  How well it could be searched: ' + clip(v.how_well_searched, 700)
    + (v.candidates || []).map(c => '\n  ' + c.id + ': verdict "' + c.verdict + '"; confidence ' + c.confidence + ' of 10 that this place holds nothing that does the same job.'
      + ((c.found || []).length ? ' Nearest found: ' + clip(c.found.map(x => x.name + ' (' + clip(x.does, 140) + '; same or near: ' + clip(x.same_or_near, 200) + '; use: ' + clip(x.use || 'not stated', 100) + ')').join('; '), 1300) : ' Nearest found: nothing near.')
      + (c.note ? ' Note: ' + clip(c.note, 400) : '')).join('')
    + ((v.could_not_open || []).length ? '\n  Could not open: ' + clip(v.could_not_open.join(' ; '), 400) : '')
}

const pdossier = 'PART ONE: THE FOUR CANDIDATES THAT STAND FROM EARLIER WORK\nEach was tested by two to four fresh researchers who tried to prove that it exists, and was judged by six earlier panels of three judges. Of those eighteen judges, eighteen let S1 pass, eighteen S5, seventeen S2 and thirteen S3. The numbers S4, S6 and S7 are missing because those candidates were dropped after the third wave. None of the four has been tried on real people. Two things were found after the text below was written. For S1, a researcher read the rules of the phone maker for the sound route that S1 would use on an iPhone, and they say that the "sole purpose" of an app using it must be to deliver that connection. Apps that change sound on that route are in the store today, so some are allowed, and how strictly the rule is applied is not known. For S3, a researcher drew a sample of 46.2 million short videos from an open list that others had compiled, of which 282,333 had 300,000 views or more. Among these, the 936 cleaning films had a middle value of 1.5 saves per 1,000 views, against 3.2 for all 282,333. The project reads this as a sign that such films are watched in passing and seldom kept, which would make watching people clean weak evidence of wanting to clean; a save is a rough sign. The text is taken from the report, shortened.\n\n' + STANDING
  + '\n\nWHAT FIVE RESEARCHERS FOUND IN PLACES THAT HAD NEVER BEEN SEARCHED FOR THESE CANDIDATES\nNo earlier researcher had searched the store of Google directly for S3 and S5, any Android store of mainland China for any of the four, or the patent records of Japan and Korea in their own languages. In this wave five fresh researchers did, and each was told to try to find the thing. Their answers:\n'
  + places.map((pl, i) => placeRec(pl, placeRes[i])).join('\n')
  + '\n\nPART TWO: THE SEVENTEEN IDEAS OF THE THREE NEWEST WAVES THAT THEIR FIRST JUDGES RANKED AND THAT NO RESEARCHER HAD TESTED, EACH WITH EVERY TEST MADE OF IT IN THIS WAVE\nThe letter of an id tells where the idea comes from. V: wave six, in which researchers worked only on what the project already holds (crossing one kind of material with a moment of the day and a feeling, joining and widening earlier ideas, defending earlier near misses in a changed form, testing ideas that had been set aside). Z: wave seven, in which each researcher read one source that nobody in the project had opened. Y: wave five, invention from parts of life, new abilities and local habits. All seventeen were ranked by the first judges of their wave below the ideas that were tested before. Five of them (' + picked.filter(g => g.full).map(g => g.root).join(', ') + ') were named by judges of earlier panels as deserving a test, and their first test here had the full ration of searches. The first test of the other twelve was a short one with about half the ration. Wherever the first researcher failed to break an idea and gave it at least 3 of 10 for "people would use it", a second researcher with a full ration followed'
  + (dropped.length ? ', except for ' + dropped.map(i => picked[i].root).join(', ') + ', which survived the first test and had no second test because the budget for second tests was spent' : '') + '.\n\n'
  + picked.map((g, i) => ideaText(g) + '\nThe three first judges ranked it: ' + (g.ranks.length ? g.ranks.join(', ') : 'unranked') + ' (of the ' + g.n_wave + ' ideas of its own wave).' + (g.note ? ' ' + g.note : '') + '\n'
      + rec('First test (' + (g.full ? 'full ration' : 'short ration') + ')', firsts[i]) + (seconds[i] ? '\n' + rec('Second test', seconds[i]) : '')).join('\n\n')
log('panel dossier: ' + pdossier.length + ' characters')

//@@PHEAD@@

//@@PSCHEMA@@

phase('Panel')
const panel = await parallel(LENSES.map(l => () =>
  safe(fill(PHEAD, { LENS: l[2], DOSSIER: pdossier }), { label: 'panel ' + l[0], phase: 'Panel', schema: PSCHEMA, effort: 'high', model: 'opus' })))
const panelOut = {}
LENSES.forEach((l, i) => { panelOut[l[0]] = panel[i] })

// ---------------------------------------------------------------- Write up
const WHEAD = `You are the writer for a small research project. Its repository is the current directory, /home/user/wheee. You do no research: do not search the web. You write one file from the dossier and the answers of the three judges below, and you add no fact that is not in them. NEVER call a tool whose name begins with mcp__hearthbot__. You know nothing about the person who commissioned this and must not try to find out. Do not name any AI model in the file.

` + QUOTES + `
WHAT TO WRITE
One new file, round-two/research/wave8-outcome.md, and touch no other file. Do not open build-requirements.md. Do not commit or push. The reader is the person quoted above. Write so that a clever reader without technical knowledge follows at first reading. Write plain English in full sentences. No dashes used as punctuation, no arrows, no jargon, headings in sentence case. Say "the researcher" and "the judges". Begin, under the title, with one paragraph that says in plain words what this wave looked at and what was found. What the wave looked at: it was one small round, kept small on purpose. Five researchers looked for the four standing candidates in places that no earlier researcher had searched: the store of Google directly, the Android stores of mainland China, and the patent records of Japan and Korea in their own languages. Seventeen ideas of waves five, six and seven, which the first judges of those waves had ranked and which no researcher had tested, each had a first test. Five of them had the full ration of searches because judges of earlier panels had named them as deserving a test, and twelve had a short test with about half the ration. A second researcher followed wherever the first failed to break an idea. Three judges then read everything.
1. What the searches in the new places found, as a table: the place, each candidate searched for there, the verdict of the researcher, the nearest thing found with how much it is used, and how well the place could really be searched. Under the table, say in plain sentences for each of S1, S2, S3 and S5 what this adds, and what each of the three judges says it changes. Where a place could not really be searched, say that nothing is known about it.
2. A table of every tested new idea: its id, name, group, where it comes from in a few words, whether its first test was full or short, the verdict of each test, and the verdict and three scores of each of the three judges.
3. For each new idea that at least two of the three judges let pass ("passes" or "passes with a reservation"), a full entry with these seven points, in this order and with these names: 1. What it is, in two sentences a friend would understand. 2. Who needs it, and the evidence. 3. What a person would actually do with it on an ordinary day. 4. What exists or was tried, and where the researchers looked. 5. Why it could work now. 6. The best argument against it. 7. Confidence from 1 to 10 that it is new (or, for tried but failed, that something is truly different now), that people would use it, and that it can be built, giving the range of the judges. For a "tried but failed" idea point 4 must name who tried, when, what happened and what held it back, in whose words. For a "never done" idea add why nobody has done it. Mark every factual claim as read by a researcher at its source, reported second-hand, or a judgment, as the dossier marks it. Where the dossier does not say, write that it is not known.
4. The ranking of each group, standing candidates and new ideas together, as each judge gave it, and where they disagree.
5. What fell, one line each with the deciding fact.
6. What this wave did not cover: say plainly which first tests were short, which ideas survived a first test and had no second one, and which places could not be opened.
If no new idea passes, say so plainly at the top and leave out point 3.

THE ANSWERS OF THE THREE JUDGES
@@PANEL@@

THE DOSSIER THE JUDGES READ
@@DOSSIER@@
`
phase('Write up')
const draft = await safe(fill(WHEAD, { PANEL: LENSES.map((l, i) => 'JUDGE "' + l[0] + '":\n' + clip(JSON.stringify(panel[i]), 16000)).join('\n\n'), DOSSIER: pdossier }),
  { label: 'write outcome', phase: 'Write up', schema: { type: 'object', properties: { file: { type: 'string' }, new_ideas_that_pass: { type: 'array', items: { type: 'string' } }, summary: { type: 'string', description: 'five sentences' } }, required: ['file', 'new_ideas_that_pass', 'summary'] }, effort: 'high', model: 'opus' })

return {
  draft,
  places: placeOut,
  tests: testOut,
  second_tests: { given: chosen.map(i => picked[i].root), survived_and_not_given_for_budget: dropped.map(i => picked[i].root) },
  panel: panelOut,
}

// Note added on 29 December 2026: after the run, one sentence of the writer's instructions that described the reader was reworded as a standard of plain writing. See Part 6 of round-two/03-candidates_round-two.md.
