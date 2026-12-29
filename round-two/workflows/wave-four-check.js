export const meta = {
  name: 'wave-four-check',
  description: 'Two fresh checkers read the updated report: one compares every new factual claim with the records of the fourth wave, the other reads it as the person would, against the brief',
  phases: [
    { title: 'Check', detail: 'a fact checker against the records, and a reader against the brief', model: 'opus' },
  ],
}

const RULES = `
RULES
- You do no research. Do not search the web and do not open web pages. Work only from files in the repository.
- Do not edit the report or any other file. The one file you may write is your own notes file, named below. Do not commit or push. Do not open build-requirements.md.
- NEVER call a tool whose name begins with mcp__hearthbot__.
- You know nothing about the person who commissioned this and must not try to find out.
- Do not name any AI model in your notes.
- The JSON files are large. Never print one whole. Pull out one field at a time with short python commands, and cut long strings to what you need.
- Stop after about seventy tool calls and hand back what you have.
`

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    checked: { type: 'string', description: 'what you checked, in three or four sentences, with counts' },
    problems: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          where: { type: 'string', description: 'the part of the report, for example "Part 10, table, row The alarm you beat"' },
          quote: { type: 'string', description: 'the exact words of the report' },
          kind: { type: 'string', enum: ['wrong', 'unsupported', 'misleading', 'inconsistent', 'personal', 'hard to read', 'missing'] },
          what: { type: 'string', description: 'what is wrong, and what the record says and where it says it' },
          fix: { type: 'string', description: 'the corrected wording you propose, short' },
          severity: { type: 'string', enum: ['must fix', 'should fix', 'small'] },
        },
        required: ['where', 'quote', 'kind', 'what', 'severity'],
      },
    },
    verdict: { type: 'string', description: 'one or two sentences: can the report go out as it is once the "must fix" items are corrected?' },
  },
  required: ['notes_file', 'checked', 'problems', 'verdict'],
}

const FACTS = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length. Your job is to compare one report with the records it was written from, and to be hard on it: assume that the writer made mistakes in copying numbers and names, and find them.

THE REPORT
round-two/03-candidates_round-two.md. It was updated today after a "fourth wave" of research. Check only the parts that are new:
1. the "One-page summary" at the top;
2. under "### 1. Talk that melts": point 5 ("Why it could work now") and the last sentence of point 7;
3. the note at the top of "### 3. The room that dings" that begins "After the fourth wave";
4. the paragraphs that begin "After the fourth wave" above the two rankings and at the top of Part 3;
5. in Part 6, the two bullets that begin "The fourth wave." and "What you said about the pick";
6. Part 10 in full, and above all its table of nineteen ideas, row by row, cell by cell.

THE RECORDS
- round-two/research/wave4-results.json: the first run. Keys: found (one entry per researcher: notes_file, rows_written_down, searches_used, seed_findings, ideas), ideas (id, researcher, name, group), judges (person, doubter, brief), ranked, picked, untested, n_ideas.
- round-two/research/wave4-results-all-ranked.json: the same, with all nineteen ranked ideas under "picked". Each pick has "tkey" (the name of its test, for example t14-x26), "ids" (the idea ids merged as one idea) and "text" (the idea as its researcher wrote it, with its origin and its record of real people).
- round-two/research/wave4-test-results.json: keys "tests" (per tkey: "first" and sometimes "second", each with verdict, nearest, missing_part, history, claimed_change, origin_check, studies, need_evidence, argument_against and two confidence scores) and "panel" (person, doubter, brief: "verdicts" with id, group, passes, three scores and reason; never_done_ranking; tried_but_failed_ranking; how_many_pass; overall_pick; overall_why; test_that_would_change_my_mind).
- round-two/research/wave4-tests/*.md are the testers' own notes, and round-two/research/wave4/*.md the first researchers' notes. Use them where the JSON is too short.
- round-two/research/wave4-outcome.md is a writer's summary of the tests and the panel.
- round-two/workflows/wave-four.js holds the instructions that the 35 researchers were given. The list JOBS names each register and says what it covers. round-two/workflows/invent.js holds the instructions of the second wave: look at the jobs with the keys dev-app-sound and dev-creative for the bullet in Part 6.
- For the counts about earlier panels (before this wave nine judges had judged: nine let Talk that melts pass, nine the pictures, eight Since when?, seven The room that dings) the source is Part 9 of the same report. Take those as given and check only the arithmetic with the new panel.
- The usage figures in the paragraph "What it cost" cannot be checked from files. Skip them. For the claim in point 5 about Android's developer page, say only whether reading-log.md lists that page.

WHAT TO CHECK
- Every row of the table in Part 10. For each: is the description what the idea is; is "who tried it with people" right in the name, the place, the year, the number of people and the length of time; is every fact under "why it fell" in the test record, with the right numbers and dates; where a row says "All three judges call it a near miss", "One judge calls it a near miss" or "Tested twice", is that so.
- The counts: 35 researchers as 27, 5 and 3; 6,042 written down (add up rows_written_down); 49 ideas; two of the three patent readers handing back none, and the reasons given for each; nineteen ranked; 21 tests; 63 researchers and judges in all.
- "About two thirds of the nineteen exist in some form": count them yourself from the test records and say which you counted.
- "For hardly any of the nineteen did the makers say why the work ended. The clearest case is the museum's text message service": is there any other idea among the nineteen whose makers stated plainly why it ended?
- "The longest records are two to eight weeks with six to twenty people, often paid, and one designer's own household."
- The panel's verdicts on the four standing candidates (S1 Talk that melts, S2 Since when?, S3 The room that dings, S5 Get back the pictures you are not in), the totals of twelve, eleven and nine, "All twelve judges of four panels put it first" as far as the new panel goes, the scores quoted for the new panel, and the listening test as the three judges describe it.
- The three walls and the paragraph on what a record of real people was worth: is each example true to the records.
- The bullet in Part 6 about the second wave's instructions: does it describe the jobs in workflows/invent.js correctly (this clause was reworded after the run, because the repository is public); does the sleep-trial job in wave-four.js contain the quoted phrase and tell its researcher to leave the melting idea alone.

WHAT TO HAND BACK
Every statement that the records contradict ("wrong"), that you could not find in any record ("unsupported"), or that a careful reader would misunderstand ("misleading"). Quote the report's words exactly, say what the record says and where, and propose a short corrected wording. Do not report matters of style. If a statement is right, do not list it. Write down what you checked, row by row, in your notes file round-two/research/wave4-check/facts.md.
` + RULES

const READER = `You are a careful reader who checks a report before it goes to the person who asked for it. The repository is the current directory, /home/user/wheee. Start at once. You are not checking facts against sources: another checker does that. You read the report as its reader will, and you hold it against what the reader asked for.

WHAT THE PERSON ASKED FOR, IN THEIR WORDS
"Bring me ten candidates: Five NEVER DONE: you searched hard and found no product, past or present, that does it. Five TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real."
"Aim for five in each group and do your best. Do not pad. If you cannot find five that honestly pass, give me fewer and say so."
"Choose from the research, not from anything you know about me. Do not use my saved memory, past chats or other projects. In the report, say whether you could see any of that, and whether any candidate resembles something in it."
"THE REPORT: Save it as round-two/03-candidates_round-two.md. Put a one-page summary of all ten at the top, in plain language. Then for each one: 1. What it is, in two sentences a friend would understand 2. Who needs it, and the evidence 3. What a person would actually do with it on an ordinary day 4. What exists or was tried, and where you looked 5. Why it could work now 6. The best argument against it 7. Your confidence, from 1 to 10, that it is new, that people would use it, and that it can be built. Rank each group of five, and tell me which one you would pick overall and why."
Later the person added: camera glasses are not broadly useful, so no idea that needs them counts towards the five in a group, but such ideas are still ranked and shown.

THE REPORT
round-two/03-candidates_round-two.md. Read it once from top to bottom. It has layers, and says so: text written in the morning of 26 December, notes added in the afternoon ("After the third wave"), and notes added in the evening ("After the fourth wave", the one-page summary, Part 10). Older layers speak of four and three candidates and are marked as older. Today it counts three "never done" and one "tried but failed".

WHAT TO CHECK
1. The one-page summary. Count its words. Is it about one page (up to roughly 900 words)? Is it plain language that a clever person without technical knowledge would follow at first reading? Does it name every candidate that counts, the ranking of each group and the pick? Quote every term or sentence that such a reader would stumble over.
2. Consistency. Take every number that appears more than once (panels, judges, how many times each candidate passed, counts of ideas, tests, researchers, the scores of the four candidates, the order of the rankings, the size and length of the listening test) and compare. Report a contradiction only where a reader could not tell which statement is the current one. Give both quotes.
3. The seven points. For each of the four candidates that count (Talk that melts, Since when?, The room that dings, Get back the pictures you are not in), are all seven points there? For "tried but failed": does it name who tried, when, what happened and why it failed, and what is different now? For "never done": does it say where the search looked, how sure the writer is, and why nobody has done it?
4. The person's privacy. The repository is public. Quote every sentence that tells a stranger something personal about the person who asked for the report: their job or field, their health, family or friends, what they watch or listen to, which devices, apps or services they use, where they live, or what they said in private. Part 6 is meant to say what the writer could see about the person in general terms only: say for each sentence there whether it stays general or gives something away, alone or together with the rest of the report.
5. Reading. In the new parts only (the one-page summary, point 5 of Talk that melts, Part 6's last two bullets, Part 10): sentences that are hard to read, jargon, an abbreviation that is not explained, dashes used as punctuation, arrows, fragments, and any sentence longer than about forty words.
6. Judgment sold as finding. In the same new parts: any statement that reads like an established fact and is really the writer's judgment, and is not marked as one.
7. Does the report end with a clear statement that the choice is now the person's, without starting any work that the person has not asked for (no design, no plan for building)?

WHAT TO HAND BACK
A list of problems, each with the exact quote, what is wrong and a short proposed wording. Use the kinds: "inconsistent", "missing" (something the person asked for is not there), "personal", "hard to read", "misleading". Do not list what is fine. Write what you checked in your notes file round-two/research/wave4-check/reader.md.
` + RULES

phase('Check')
const out = await parallel([
  () => agent(FACTS, { label: 'check facts', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
  () => agent(READER, { label: 'check reader', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
])
return { facts: out[0], reader: out[1] }

// Note added on 29 December 2026: after the run, a few words of the instructions that pictured the reader were reworded as a standard of plain writing. See Part 6 of round-two/03-candidates_round-two.md.
