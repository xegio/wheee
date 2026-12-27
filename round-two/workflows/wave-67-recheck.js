export const meta = {
  name: 'wave-67-recheck',
  description: 'One fresh checker reads the corrections that were made after the check of 27 December: is each remark answered, is every new statement in the records, and did the corrections bring in anything new that is wrong, personal or pressing',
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
    verdict: { type: 'string', description: 'one or two sentences' },
  },
  required: ['notes_file', 'checked', 'remarks_not_answered', 'new_problems', 'verdict'],
}

const PROMPT = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length.

WHAT HAPPENED
A report (round-two/03-candidates_round-two.md) and a list (round-two/04-what-was-not-searched.md) were updated this morning. Three checkers read the update and made 66 remarks. Their answer is in round-two/research/wave67-check-results.json, under the keys facts_ideas, facts_counts and reader. Each has "problems" with where, quote, kind, what, fix and severity. A few remarks of the reader that quoted wording about the person who asked for the report are shortened there. The writer then corrected both files. The corrections are not yet committed.

YOUR JOB
See the corrections with: git diff 3eba1c4 -- round-two/03-candidates_round-two.md round-two/04-what-was-not-searched.md
The script that made them is round-two/workflows/tools/wave-67/corrections.py, if you want the old and new wording side by side.
1. Go through every remark of severity "must fix" or "should fix" of the three checkers. Is it answered in the corrected text? Is the answer true to the records? Remarks of severity "small" need a look only where the diff touches them. The writer chose not to follow two remarks of the reader, and says so under "Where the notes are": one about clock times in the notes, one about a sentence under "Since when?". Do not report those two.
2. Read every added line of the diff (lines that begin with +). For every statement of fact in them that is new, find it in the records. Be hard on numbers, names, dates and on who said what.
3. Look for anything the corrections brought in that is wrong, that contradicts another place in the same file, that tells a stranger something personal about the person who asked for the report (the repository is public), or that pushes the person towards choosing or towards stopping the search. The person had said that they prefer an exhaustive search and must not be pressed to choose.
4. Check the arithmetic of the corrected text: 32 tested ideas of which the family murmur is two, "the other 30" in 29 rows, twelve offered as "tried but failed" (count the rows of the table in Part 11 that say so, and count by the "group" of each tested idea in the records), 25 of 32, six found by nobody, 28 and "about 77" of 105, "more than 200" (ninety, about 77, and 51), 13 researchers for ten kinds of search and four more, 22 researchers in each of the sixth and seventh waves as the corrected lists divide them, and the "Passed" column of the two tables in the one-page summary (18, 17, 13 and 18).

THE RECORDS
- round-two/research/wave5-results.json, wave6-results.json and wave7-results.json: the first run of each wave, under "result". Keys: found (a dictionary by job name: notes_file, rows_written_down, seed_findings, could_not_open, ideas), ideas (id, researcher, name, group), ranked, picked (root, ids, name, group, tkey, text), untested. In wave five also "audit" (counts, still_open, not_covered_by_any_wave, needs_a_person, summary).
- round-two/research/wave5-test-results.json and round-two/research/wave67-test-results.json, under "result": "tests" by test key (first and sometimes second: verdict, nearest, missing_part, history, claimed_change, origin_check, studies, need_evidence, argument_against) and "panel" (person, doubter, brief: verdicts with id, group, passes and reason; never_done_ranking; tried_but_failed_ranking; overall_pick; untested_worth_a_test). The first is "the fifth panel", the second "the sixth panel".
- round-two/research/wave67-picks.json: the ideas handed to the last test run.
- round-two/research/wave5-tests/, wave67-tests/, wave5/, wave6/ and wave7/: the notes. round-two/research/judged-so-far.md lists every idea with one line.
- round-two/research/wave67-check/: the three checkers' own notes.
- Counts about work before the fifth wave are not yours to check.

RULES
- You do no research. Do not search the web and do not open web pages. Work only from files in the repository.
- Do not edit any file except your own notes file, round-two/research/wave67-check/after-corrections.md. Do not commit or push. Do not open build-requirements.md.
- NEVER call a tool whose name begins with mcp__hearthbot__.
- You know nothing about the person who commissioned this and must not try to find out.
- Do not name any AI model in your notes. Do not quote in your notes or in your answer any sentence about the person's own life or words; describe it in general terms.
- The JSON files are large. Never print one whole. Pull out one field at a time with short python commands.
- Stop after about seventy tool calls and hand back what you have.

WHAT TO HAND BACK
The remarks that are not answered, and the new problems, each with the exact words of the corrected text, what the record says and where, and a short proposed wording. Do not report matters of style, and do not list what is right. Write what you checked in your notes file.
`

phase('Recheck')
const out = await agent(PROMPT, { label: 'recheck corrections', phase: 'Recheck', schema: SCHEMA, effort: 'high', model: 'opus' })
return { recheck: out }
