export const meta = {
  name: 'wave-eight-recheck',
  description: 'One fresh checker reads the corrections made after the check of 29 December: is each remark answered, is every new statement in the records, and did the corrections bring in anything that is wrong, personal or pressing',
  phases: [
    { title: 'Recheck', detail: 'one checker reads the corrections against the remarks and the records', model: 'opus' },
  ],
}

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    checked: { type: 'string', description: 'what you checked, in three or four sentences, with counts' },
    remarks_not_answered: {
      type: 'array',
      description: 'remarks of severity "must fix" or "should fix" that the corrected text does not answer, or answers wrongly',
      items: {
        type: 'object',
        properties: {
          remark: { type: 'string', description: 'which checker and which remark, in a few words' },
          what: { type: 'string', description: 'what is still wrong, with the exact words of the corrected text' },
          fix: { type: 'string' },
        },
        required: ['remark', 'what'],
      },
    },
    new_problems: {
      type: 'array',
      description: 'problems that the corrections themselves brought in',
      items: {
        type: 'object',
        properties: {
          where: { type: 'string' },
          quote: { type: 'string', description: 'the exact words of the corrected text' },
          kind: { type: 'string', enum: ['wrong', 'unsupported', 'misleading', 'inconsistent', 'personal', 'pressing', 'hard to read'] },
          what: { type: 'string', description: 'what is wrong, and what the record says and where' },
          fix: { type: 'string' },
          severity: { type: 'string', enum: ['must fix', 'should fix', 'small'] },
        },
        required: ['where', 'quote', 'kind', 'what', 'severity'],
      },
    },
    confirmed: {
      type: 'array',
      description: 'the new statements of fact listed under job 2 that you looked up and found right, one short line each with the figure you found',
      items: { type: 'string' },
    },
    verdict: { type: 'string', description: 'one or two sentences' },
  },
  required: ['notes_file', 'checked', 'remarks_not_answered', 'new_problems', 'confirmed', 'verdict'],
}

const PROMPT = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length.

WHAT HAPPENED
A report (round-two/03-candidates_round-two.md), a list of what was not searched (round-two/04-what-was-not-searched.md) and a list of judged ideas (round-two/research/judged-so-far.md) were updated on 29 December 2026, after one more round of search called the eighth wave. Three checkers read the update and made 62 remarks. Their answer is in round-two/research/wave8-check-results.json, under "result", with the keys facts_places, facts_ideas and reader. Each has "problems" with where, quote, kind, what, fix and severity. The writer then corrected the three files and pushed them. Nobody has yet read the corrections. That is your job.

YOUR JOB
See the corrections with:
  git diff e323d76 d344e64 -- round-two/03-candidates_round-two.md round-two/04-what-was-not-searched.md round-two/research/judged-so-far.md STATUS.md
The script that made them is round-two/workflows/tools/wave-eight/corrections.py. It holds the old and the new wording side by side.

1. Go through every remark of severity "must fix" or "should fix" of the three checkers. Is it answered in the corrected text? Is the answer true to the records? Remarks of severity "small" need a look only where the diff touches them. The writer followed one remark of the reader only in part, the one about the length of the one-page summary, and says so under "Where the notes are". Do not report that one.

2. Read every added line of the diff (lines that begin with +). For every statement of fact in them that is new, find it in the records. Be hard on numbers, names, dates and on who said or was given what. These new statements came from the writer's own counting and nobody has checked them, so look each one up and list it under "confirmed" or under "new_problems":
   a. In Part 6, the bullet that begins "A correction, found by a checker on 29 December", with its three sub-points. It says that the text on the candidate "Since when?" which was pasted into the judges' papers held a sentence giving the view of the person who asked for the report, and that this text went to the eighteen judges of the six panels from the third wave to the eighth, to the writer of each outcome, and in the eighth wave to three of the five researchers of the places and to the three extra judges of Last orders, and not to the judges before the third wave. Check this in the scripts: find which of round-two/workflows/*.js hold that sentence (it stands in a constant named STANDING and begins "You told me after the first report"), and to which runs each script hands that constant. Then check the counts in the sub-point "What it may have done" against the panels' own records: how many of those eighteen judges name, in their reason for "Since when?", the point that it is a feature for a large photo service or for the holders of the photo library, how many do so in nearly the same words as the sentence, what reason the one judge gave who did not let the idea pass, what one judge of the first panel wrote before the sentence was in any papers, and how many of the eighteen let the idea pass with a reservation.
   b. In Part 12, the paragraph that begins "A fault in my instructions, wider than I first wrote", with its three points: how many second testers searched the search page of Google's store and with how many wordings, what the first tester and the second tester of Last orders did, what the researcher in Google's store did, what was sent to Google's patent search and by whom, and since which wave the instructions for second tests say "Google Play itself".
   c. The one-page summary at the top of the report: every number, every "all" and every "only", and whether it agrees with Parts 1, 2, 3 and 12.
   d. The paragraph under "Where the notes are" that begins "The check of the update of 29 December": is each thing it says was corrected really corrected, and does it describe the checkers' remarks truthfully?
   e. The notes of 29 December under the four candidates in Parts 1 and 2, the changed cells of the two tables in Part 12, the new rows in the list of what was not searched, and in the list of judged ideas the six additions that begin "The second test's nearest".
   f. The new bullet in STATUS.md that begins "Latest (03:58 MST on 29 December".

3. Look for anything the corrections left behind or brought in that contradicts another place in the same file. Search the whole report for places that still say what the corrections withdrew: "three and one", "on the line", "told nothing about you" or "told anything about you" without a dated correction beside it, "searched directly", and a count of judges or of passes that no longer fits. Look also at the closing section "Where this leaves you", at Part 3 and at the two rankings.

4. The repository is public. Look in the added lines for anything that tells a stranger something about the life, work, habits or circumstances of the person who asked for the report, or that hints that such detail exists beyond the words "the detail is in the thread". What the person asked for in the brief and what the person said about a candidate may be in the report. Look also for anything that pushes the person towards choosing a candidate or towards stopping the search. The person prefers an exhaustive search and must not be pressed to choose.

5. Nine stored instruction files were changed in the same push: see git diff e323d76 d344e64 --stat -- round-two/workflows/. The report says that one sentence which described the reader was reworded in them, with a note in each file. Check that nothing else in those files changed, that each has the note, and that no file under round-two/ still holds the old sentence. Check that round-two/research/wave8-check-results.json holds 62 remarks and marks the two places where one remark was shortened.

THE RECORDS
- round-two/research/wave8-results.json: the main round of the eighth wave, under the key "result". Keys there:
  - "places": one entry for each of the five researchers who looked for the four standing candidates in new places (keys google-play, china-s1-s2, china-s3-s5, japan-patents, korea-patents). Each has notes_file, place, how_well_searched, could_not_open, searches_used and "candidates": a list with id, verdict, confidence, wordings_tried, note and "found" (name, maker, address, does, same_or_near, use, dates).
  - "tests": one entry for each of the seventeen tested ideas (keys v8, v29, z9, v2, y69, z21, z23, z19, z18, z25, z27, z14, v13, v37, v23, v33, y24). Each has "first", "first_ration" (full or short), "second" (or nothing) and second_withheld_for_budget. A test has verdict, nearest, missing_part, history, claimed_change, need_evidence, origin_check, studies, strongest_form, argument_against, where_looked, could_not_open, leads_not_opened and two confidence scores.
  - "panel": the three judges (person, doubter, brief). Each has "verdicts" (id, name, group, passes, three scores, needs_glasses, reason), never_done_ranking, tried_but_failed_ranking, how_many_pass, overall_pick, overall_why, test_that_would_change_my_mind and standing_after_new_searches.
- round-two/research/wave8-y24-results.json: the follow-up of the same night, under "result": "second" is the full second test of Y24 Last orders, and "panel" holds one verdict on Y24 from each of three fresh judges.
- round-two/research/wave8-places/*.md and round-two/research/wave8-tests/*.md are the researchers' own notes. Use them where the JSON is too short.
- The seven panels that judged the four standing candidates, each with three judges whose "verdicts" hold id, name, passes and reason. The first panel: round-two/research/finalists-results.json, under "results", keys "panel doubter", "panel brief" and "panel person" (there "Since when?" has the id A1). The second and third: round-two/research/wave3-results.json and wave3-confirm-results.json, key "panel" at the top. The fourth: wave4-test-results.json, key "panel" at the top. The fifth and sixth: wave5-test-results.json and wave67-test-results.json, under "result", key "panel". The seventh: wave8-results.json. In the second to seventh "Since when?" has the id S2.
- round-two/workflows/*.js hold the instructions that researchers, testers, judges and writers were given. The first panel's script is test-finalists.js. The state before the corrections is commit e323d76 (git show e323d76:PATH).
- The ids of the four standing candidates: S1 Talk that melts, S2 Since when?, S3 The room that dings, S5 Get back the pictures you are not in.
- Counts about work before the eighth wave are not yours to check, apart from what job 2a names. Take as given: before the eighth wave, eighteen judges in six panels had judged; Talk that melts and the pictures you are not in had passed eighteen times, Since when? seventeen and The room that dings thirteen; all eighteen had put Talk that melts first.
- The usage figures and clock times cannot be checked from files. Skip them.

RULES
- You do no research. Do not search the web and do not open web pages. Work only from files in the repository.
- Do not edit any file except your own notes file, round-two/research/wave8-check/after-corrections.md. Do not commit or push. Do not open build-requirements.md.
- NEVER call a tool whose name begins with mcp__hearthbot__.
- You know nothing about the person who commissioned this and must not try to find out.
- Do not name any AI model in your notes. Do not quote in your notes or in your answer any sentence about the person's own life, and do not quote the old sentence that described the reader. Describe such things in general terms. The person's view of the candidate "Since when?" stands in the public report and may be named.
- The JSON files are large. Never print one whole. Pull out one field at a time with short python commands.
- Stop after about ninety tool calls and hand back what you have.

WHAT TO HAND BACK
The remarks that are not answered, and the new problems, each with the exact words of the corrected text, what the record says and where, and a short proposed wording. Under "confirmed", the statements of job 2 that you looked up and found right, each with the figure you found. Do not report matters of style. Write what you checked in your notes file.
`

phase('Recheck')
const out = await agent(PROMPT, { label: 'recheck corrections', phase: 'Recheck', schema: SCHEMA, effort: 'high', model: 'opus' })
return { recheck: out }
