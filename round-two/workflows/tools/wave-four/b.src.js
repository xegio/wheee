export const meta = {
  name: 'wave-four-test',
  description: 'Wave four, second run: fresh researchers try to break the ideas that the first judges ranked, a second researcher follows where the first fails to, a panel of three ranks the survivors against the four standing candidates, and a writer drafts the outcome',
  phases: [
    { title: 'Test', detail: 'a fresh researcher tries to break each ranked idea and checks its origin at the source; a second one follows where the first fails to', model: 'opus' },
    { title: 'Panel', detail: 'three judges rank the tested ideas against the four standing candidates', model: 'opus' },
    { title: 'Write up', detail: 'one writer drafts the outcome from the dossier and the judges\' answers, adding no facts', model: 'opus' },
  ],
}

/*DATA*/
const picked = DATA.picked
// A second test goes to survivors among the first N_SECOND picks.
const N_SECOND = DATA.n_second || 12
// DATA.done holds tests that an earlier, shorter run already made, by test key. DATA.first_only stops after the first tests.
const DONE = DATA.done || {}
const FIRST_ONLY = !!DATA.first_only

//@@SLICE 16-20@@

//@@INCLUDE groups@@

//@@INCLUDE rules@@

//@@SLICE 173-180@@

//@@SLICE 219-228@@

//@@SLICE 230-230@@

//@@SLICE 279-286@@

// ---------------------------------------------------------------- Test
//@@SLICE 365-369@@

const ORIGIN = `
WHERE THE IDEAS OF THIS WAVE COME FROM, AND WHAT THAT ADDS TO YOUR JOB
The ideas of this wave come from records of real people: a thing that a research team or a student built and tried with people and never offered to the public, a finding from trials, or a feature that a maker patented and never shipped. So besides the search for a product that exists, check the origin at its source. Open the paper, the thesis, the trial or the patent itself and read it in full, not the abstract. Say whether it shows what the idea's researcher claims: who used the thing or was tested, how many people, where and for how long, what was measured, what came out, and what the authors say it does not show. Look for what came after: later papers by the same makers, a spin-off, an app, a failed repetition of the trial, a product by someone else. For a patent, give its status today: in force and until when, run out, or abandoned.

` + GROUPS

//@@SLICE 371-395@@

//@@SLICE 397-413@@

//@@SLICE 415-417@@

//@@SLICE 419-441@@

const ideaText = g => g.text
//@@SLICE 445-462@@

phase('Test')
log(picked.length + ' ideas to test')
const tests = await parallel(picked.map((g, i) => async () => {
  const qs = g.questions.length ? g.questions.map(q => '- ' + q).join('\n') : '- Does it already exist, and would people want it?'
  const had = DONE[g.tkey] || {}
  const first = had.first || await safe(fill(THEAD + ORIGIN + T1 + TTAIL, { IDEA: ideaText(g), QUESTIONS: qs, DIR: 'wave4-tests', KEY: g.tkey, SEARCHES: '25' }),
    { label: 'test ' + g.tkey, phase: 'Test', schema: TSCHEMA, effort: 'high', model: 'opus' })
  if (FIRST_ONLY) return { first, second: had.second || null }
  let second = had.second || null
  if (!second && first && i < N_SECOND && SURVIVES.indexOf(first.verdict) >= 0 && (first.confidence_people_would_use || 0) >= 3) {
    second = await safe(fill(THEAD + ORIGIN + T2 + TTAIL, { IDEA: ideaText(g), FIRST: firstText(first), DIR: 'wave4-tests', KEY: g.tkey + '-second', SEARCHES: '20' }),
      { label: 'test ' + g.tkey + '-second', phase: 'Test', schema: TSCHEMA, effort: 'high', model: 'opus' })
  }
  return { first, second }
}))
const testOut = {}
picked.forEach((g, i) => { testOut[g.tkey] = tests[i] })
if (FIRST_ONLY) return { tests: testOut, note: 'first tests only' }

// ---------------------------------------------------------------- Panel
//@@STANDING@@

const pdossier = 'PART ONE: THE FOUR CANDIDATES THAT STAND FROM EARLIER WORK\nEach was tested by two to four fresh researchers who tried to prove that it exists, and was judged by three earlier panels of three judges. Of those nine judges, nine let S1 pass, nine S5, eight S2 and seven S3. The numbers S4, S6 and S7 are missing because those candidates were dropped after the third wave. None of the four has been tried on real people. One risk was found for S1 after the text below was written: a researcher read the phone maker\'s rules for the sound route that S1 would use on an iPhone, and they say that the "sole purpose" of an app using it must be to deliver that connection. Apps that change sound on that route are in the store today, so some are allowed, and how strictly the rule is applied is not known. The text is taken from the report, shortened.\n\n' + STANDING
  + '\n\nPART TWO: THE BEST IDEAS OF THE NEW WAVE, EACH WITH EVERY TEST MADE OF IT\n\n'
  + picked.map((g, i) => ideaText(g) + '\nThe three first judges ranked it: ' + (g.ranks.length ? g.ranks.join(', ') : 'unranked') + ' (of ' + DATA.n_ideas + ' ideas).\n'
      + rec('First test', tests[i] && tests[i].first) + (tests[i] && tests[i].second ? '\n' + rec('Second test', tests[i].second) : '')).join('\n\n')
  + '\n\nPART THREE: NEW IDEAS THAT THE FIRST JUDGES RANKED AND THAT WERE NOT TESTED\nNo fresh researcher has looked at these, so none of them can pass today. They are listed so that you can say which deserve a test.\n'
  + (DATA.untested.map(g => '- ' + g.root + ' ' + g.name + ' (' + g.group + (g.glasses >= 2 ? ', needs camera glasses' : '') + (g.platform >= 2 ? ', only the platform owner could build it' : '') + '): ' + g.what).join('\n') || '- none')
log('panel dossier: ' + pdossier.length + ' characters')

const PHEAD = `You are one of three independent judges for a small research project. ` + ALONE + `

` + QUOTES + `
WHAT THE RESEARCH HAS TAUGHT SO FAR
About half of all "nobody does this" claims fell when a fresh researcher looked. An idea that exists in small apps with almost no users is not "never done": it belongs with "tried but failed" at best, and passes there only if the dossier shows who tried, what happened and why it failed, and what is different now. A cause of failure that is only guessed counts as not known. The commonest weakness of the ideas is that they delight for one evening and are not opened again.

` + GROUPS + `
HOW TO WEIGH THE RECORD OF REAL PEOPLE
None of the four standing candidates has been tried on real people: every "people would use it" about them is a judgment. Some new ideas of this wave carry a record of real people, from a study, a trial or a pilot. Weigh it for exactly what it is. Households that lived with a thing for weeks, went on using it and did not want to give it back count for much. A laboratory session of twenty minutes, visitors at a show, students paid to take part, a first week of novelty, or a study that no researcher read in full count for little. A trial finding counts only if it held when others repeated it. A record of people using a research prototype years ago is evidence about that prototype in those hands, and not yet about a product today.

HOW YOU JUDGE
@@LENS@@

THE DOSSIER
All scores in it run from 1 to 10. Judge the four standing candidates and the new ideas by one standard. A new idea has had one or two tests where a standing candidate has had two to four: weigh that.

@@DOSSIER@@

HOW TO ANSWER
1. Judge every idea in parts one and two: S1, S2, S3, S5 and each new idea. For each give the group it belongs to now ("never done", "tried but failed" or "neither"); whether by the person's words it "passes", "passes with a reservation", is a "near miss" or "falls"; three scores from 1 to 10 (that it is new, or for "tried but failed" that something is truly different now; that people would use it; that a small maker can build it); whether it needs camera glasses; and one or two sentences that name the deciding fact.
2. Rank each group, best first, standing and new ideas together: every idea that passes or passes with a reservation, and after them the near misses.
3. Say how many honestly pass in each group. Do not pad.
4. Name the one idea you would pick overall and why, and the one test that would change your mind.
5. Name at most three ideas of part three that most deserve a test, or none.
`

//@@SLICE 512-531@@

//@@SLICE 533-537@@

// ---------------------------------------------------------------- Write up
const WHEAD = `You are the writer for a small research project. Its repository is the current directory, /home/user/wheee. You do no research: do not search the web. You write one file from the dossier and the three judges' answers below, and you add no fact that is not in them. NEVER call a tool whose name begins with mcp__hearthbot__. You know nothing about the person who commissioned this and must not try to find out. Do not name any AI model in the file.

` + QUOTES + `
WHAT TO WRITE
One new file, round-two/research/wave4-outcome.md, and touch no other file. Do not open build-requirements.md. Do not commit or push. The reader is the person quoted above. Write so that a clever reader without technical knowledge follows at first reading. Write plain English in full sentences. No dashes used as punctuation, no arrows, no jargon, headings in sentence case. Say "the researcher" and "the judges". Begin, under the title, with one paragraph that says in plain words what this wave looked at and what it found.
1. A table of every tested new idea: its id, name, group, where it comes from in a few words, the verdict of each test, and each of the three judges' verdict and three scores.
2. For each new idea that at least two of the three judges let pass ("passes" or "passes with a reservation"), a full entry with these seven points, in this order and with these names: 1. What it is, in two sentences a friend would understand. 2. Who needs it, and the evidence. 3. What a person would actually do with it on an ordinary day. 4. What exists or was tried, and where the researchers looked. 5. Why it could work now. 6. The best argument against it. 7. Confidence from 1 to 10 that it is new (or, for tried but failed, that something is truly different now), that people would use it, and that it can be built, giving the judges' range. Under point 2 give the record of real people exactly as the dossier has it: who, how many, where, for how long, what was measured, what came out, what it does not show, and whether a researcher read the study in full. For a "tried but failed" idea point 4 must name who tried, when, what happened and what held it back, in whose words. For a "never done" idea add why nobody has done it. Mark every factual claim as read by a researcher at its source, reported second-hand, or a judgment, as the dossier marks it. Where the dossier does not say, write that it is not known.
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
  { label: 'write outcome', phase: 'Write up', schema: { type: 'object', properties: { file: { type: 'string' }, new_ideas_that_pass: { type: 'array', items: { type: 'string' } }, summary: { type: 'string', description: 'five sentences' } }, required: ['file', 'new_ideas_that_pass', 'summary'] }, effort: 'high', model: 'opus' })

return {
  draft,
  tests: testOut,
  panel: panelOut,
}

// Note added on 29 December 2026: after the run, one sentence of the writer's instructions that described the reader was reworded as a standard of plain writing. See Part 6 of round-two/03-candidates_round-two.md.
