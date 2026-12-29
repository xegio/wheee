export const meta = {
  name: 'wave-67-check',
  description: 'Three fresh checkers read the updated report: two compare every new factual claim with the records of the fifth, sixth and seventh waves, the third reads it as the person would, against the brief',
  phases: [
    { title: 'Check', detail: 'two fact checkers against the records, and a reader against the brief', model: 'opus' },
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
- Stop after about eighty tool calls and hand back what you have.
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
          where: { type: 'string', description: 'the part of the report, for example "Part 11, table, row The lamplighter"' },
          quote: { type: 'string', description: 'the exact words of the report' },
          kind: { type: 'string', enum: ['wrong', 'unsupported', 'misleading', 'inconsistent', 'personal', 'pressing', 'hard to read', 'missing'] },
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

const RECORDS = `THE RECORDS
- round-two/research/wave5-results.json, wave6-results.json and wave7-results.json: the first run of each wave, under the key "result". Keys there: found (one entry per researcher: notes_file, rows_written_down, searches_used, seed_findings, could_not_open, ideas), ideas (id, researcher, name, group), judges (person, doubter, brief), ranked (ids, name, group, score, ranks, tested_as), picked (root, ids, name, group, score, ranks, tkey, text), untested, n_ideas. In wave five there is also "audit": the auditor's answer (counts, still_open, not_covered_by_any_wave, needs_a_person, summary). Ideas carry Y (wave five), V (wave six) and Z (wave seven).
- round-two/research/wave5-test-results.json: the tests and the panel of wave five, under "result": "tests" (per test key such as t07-y76: "first" and sometimes "second", each with verdict, nearest, missing_part, history, claimed_change, origin_check, studies, need_evidence, argument_against, where_looked and two confidence scores) and "panel" (person, doubter, brief: "verdicts" with id, group, passes, three scores and reason; never_done_ranking; tried_but_failed_ranking; how_many_pass; overall_pick; overall_why; test_that_would_change_my_mind; untested_worth_a_test). This is "the fifth panel".
- round-two/research/wave67-picks.json: the seventeen ideas handed to the last test run, under "picked" (root, ids, tkey, text, n_wave), and the ranked ideas that were not tested, under "untested".
- round-two/research/wave67-test-results.json: the same shape as the wave five test file, for the last run. Its panel is "the sixth panel". The test t01-y60 there is a copy of wave five's two tests, reused so that a second panel could judge that idea. One judge of that panel gave its verdict on the thermometer idea under the id Z16 and not Z13: Z13, Z15 and Z16 are one idea.
- round-two/research/wave5-tests/*.md and round-two/research/wave67-tests/*.md are the testers' own notes; round-two/research/wave5/, wave6/ and wave7/ the first researchers' notes. Use them where the JSON is too short.
- round-two/research/wave5-outcome.md and round-two/research/wave67-outcome.md are two writers' summaries of the tests and panels. They are not records: where they and the JSON differ, the JSON is right.
- round-two/workflows/wave-five.js, wave-six.js and wave-seven.js hold the instructions that the researchers were given (the list JOBS names each job), and round-two/workflows/wave-67-test.js those of the last test run.
- Counts about earlier work are not yours to check. Take as given from Parts 9 and 10 of the report: before the fifth wave, twelve judges in four panels had judged, and twelve let Talk that melts pass, twelve the pictures you are not in, eleven Since when? and nine The room that dings; the third wave handed back 28 ideas, of which fifteen were tested; the fourth handed back 49, of which nineteen were tested, and wrote down 6,042 rows; the first wave listed 35,886; the second and third waves together brought 116 ideas; before the fifth wave about 260 researchers and judges had worked, 109 of them as testers. Check only the arithmetic that adds the new waves to these.
- The usage figures cannot be checked from files. Skip them.
`

const FACTS_A = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length. Your job is to compare one report with the records it was written from, and to be hard on it: assume that the writer made mistakes in copying numbers, names and verdicts, and find them.

THE REPORT
round-two/03-candidates_round-two.md. It was updated today after a fifth, sixth and seventh wave of research. A second checker has the counts and the list of gaps. You check the ideas:
1. In Part 11, the table under "The other 30 ideas", row by row and cell by cell. It has three groups of rows: near misses for all three judges of their panel, near misses for one or two judges, and ideas that fell for all three.
2. In Part 11, the paragraph that begins "The one that came closest: the murmur of your own family".
3. In Part 1, the entry "Nearest to a fourth place, not counted: The family still up", all seven points.
4. Under "### 1. Talk that melts", the note that begins "Added on 27 December 2026: a second kind of sound".
5. In the one-page summary, the paragraph that begins "One idea came close" and the two paragraphs that begin "No fourth or fifth passes" and "No second passes".

` + RECORDS + `
WHAT TO CHECK
- For every row of the table: find the idea by its name in the picked lists (wave5-results.json for Y ideas, wave67-picks.json for the last run). Is the description true to the idea's own text? Is every fact under "What happened" in that idea's test record or in the panel's reasons, with the right numbers, names and dates? Is "Not found by two testers", "One test: part exists", "Tested twice", "Reached by three researchers" and the like right (compare with the verdicts of the first and second test and with the ids merged in the pick)? Is the row in the right group, by the three judges' "passes" for that idea in its own panel (fifth panel for the ideas tested in wave five, sixth for those of the last run)? Where a row gives the judges' votes ("Two judges: near miss. One: falls"), are they right? The table should cover thirty ideas: the 32 tested ideas less the family murmur under its two names (Y60 with Y70 and Y73, and Z10). One row joins two ideas (Y74 and V31). Say if an idea is missing or appears twice.
- For the family murmur (items 2 to 5): the four researchers and where each came from (the "origin" in the idea texts of Y60, Y70, Y73 and Z10); the verdicts of the three tests (t01-y60 first and second in wave5-test-results.json, t08-z10 in wave67-test-results.json); every figure (views, survey, ratings, numbers of searches and wordings, the two studies and what they show and do not show, the 2003 prototype); the votes of the two panels (three of six) and the judges' scores; "All six say that it may work best as a second kind of sound inside Talk that melts" (read the six reasons and the how_many_pass and overall_why fields); "one person was found who states the wish in a sentence".
- "nine ideas of the new waves that every judge of their panel calls a near miss" (never done) and "a whole route drawn as one small sketch" as the nearest "tried but failed" of the new waves: count from the two panels.
- The thermometer sentences in the summary and in the table: at least 38 million installs, an app of 2019 called Ondo with a wired headset, gone from the stores, its makers never say why it stopped and called it an experiment and a teaching aid, one laboratory and no repeat by others (round-two/research/wave67-tests/t02-z13.md and the idea text of Z13).

WHAT TO HAND BACK
Every statement that the records contradict ("wrong"), that you could not find in any record ("unsupported"), or that a careful reader would misunderstand ("misleading"). Quote the report's words exactly, say what the record says and where, and propose a short corrected wording. Do not report matters of style. If a statement is right, do not list it. Write down what you checked, row by row, in your notes file round-two/research/wave67-check/facts-ideas.md.
` + RULES

const FACTS_B = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length. Your job is to compare one report with the records it was written from, and to be hard on it: assume that the writer made mistakes in counting and copying, and find them.

THE FILES TO CHECK
round-two/03-candidates_round-two.md, updated today after a fifth, sixth and seventh wave of research, and a new section at the top of round-two/04-what-was-not-searched.md. Another checker has the table of ideas in Part 11 and everything about the family murmur. You check the counts and the rest:
1. The one-page summary: every number in it, except the two tables.
2. Part 11: "Why they were run", "What was done", the sentence "In all, 146 runs worked on the three waves", "What they found" (32 ideas, 44 tests, 41 of 148), "Why they fell: the same walls as before", "One thing that was new", "What the judges said about the four that stand", "What these waves did to the list of what was not searched", "What was not covered" and "Is the search finished?".
3. The note at the top of "### 3. The room that dings" that begins "After the seventh wave".
4. The paragraphs that begin "After the seventh wave" above the two rankings and at the top of Part 3.
5. In Part 4, the sentence about the 148 ideas and camera glasses. In Part 6, the bullet that begins "The fifth, sixth and seventh waves."
6. In round-two/04-what-was-not-searched.md, the whole section "Where this list stands on 27 December 2026, after seven waves".

` + RECORDS + `
WHAT TO CHECK
- Wave five: 40 researchers as fifteen parts of life, thirteen fields of new abilities and twelve language areas, with the lists as the report names them (JOBS in round-two/workflows/wave-five.js); 2,106 written down (add up rows_written_down); 78 ideas; sixteen ideas tested, eight of them twice.
- The auditor: 26, 20, 6 and 4; ten kinds of search; 21 researchers asked for (add up the "researchers" fields) against 13 given (count the jobs of waves six and seven that answer the ten kinds).
- Wave six: 22 researchers as ten, two, four, three, one and two; the ten kinds of material; eight moments by six feelings and 480 cells; twelve near misses defended; 29 ideas given a short test; 43 ideas (JOBS in round-two/workflows/wave-six.js and the results).
- Wave seven: 22 researchers as the report lists them; 3,920 rows; 27 ideas.
- The last test run: thirteen ideas of waves six and seven and three of wave five; four tested twice; a sixth panel that judged one idea a second time.
- 146 runs as 84 researchers, one auditor, 44 testers, fifteen judges and two writers. 32 ideas in 44 tests, standing for 41 of the 148 handed back. 148 = 78 + 43 + 27.
- "For about two thirds of the 32": count yourself from the test records which ideas fell to an existing thing, an older form, a patent or a large part inside something with many users, and name them. "About ten of the 32 were offered as tried but failed". "Six of the 32 were found by nobody": name them from the verdicts.
- The two new panels on the four standing candidates (ids S1 Talk that melts, S2 Since when?, S3 The room that dings, S5 Get back the pictures you are not in): each judge's "passes"; the totals eighteen, eighteen, seventeen and thirteen; "All eighteen judges of six panels put it first" and "All six judges of the two new panels chose Talk that melts" (overall_pick); "all six named the listening test" (test_that_would_change_my_mind); "All six judges of the fifth and sixth panels put the three in that order" (never_done_ranking); the family murmur placed "between second and fourth"; "first for all six judges" in the second group.
- The note on The room that dings: 282,333 videos, 936 cleaning films, 1.5 against 3.2 (round-two/research/wave7/video-shown-not-written.md); "One judge of each of the last three panels calls it a near miss" for the fifth and sixth panels.
- "Seventeen ideas were ranked by their first judges and not tested": count every ranked entry of waves five, six and seven that has no test in either test file, and name them. The four that the sixth panel says deserve a test, and by how many judges each (untested_worth_a_test). "Ninety more".
- The summary's "225 more ideas and tested the 66 best", "about 13,000", "313 new ideas", "About 400", "153".
- No idea of the three waves needs camera glasses (glasses_only in the ideas; needs_glasses in the panels).
- Part 6: is it true that every researcher of waves five, six and seven was told what the four standing candidates are (read the constants PROJECT, GROUPS and HEAD in the three workflow scripts), and that every instruction says "You know nothing about the person"?
- The section in 04-what-was-not-searched.md: every number; for each of the six gaps and the ten kinds of search, whether the named researchers of waves six and seven did what is said, with the figures given (seed_findings and could_not_open of the jobs needs-vanished, join-pairs, join-widen, defend-*, shelf-a, shelf-b, shelf-c, life-desk-work, life-private-questions in wave six, and search-demand, video-shown-not-written, helplines-desks, advice-columns, grants-*, complaint-registers, aids-for-everyone, store-snapshots-*, made-for-one, camera-effects, own-words, craft-of-attention, before-screens, toys-not-games, crowdfunding-missed in wave seven); the 29 and "the other 76 or so"; the seventeen untested ideas by name; the eleven things only a person can do (audit.needs_a_person).

WHAT TO HAND BACK
Every statement that the records contradict ("wrong"), that you could not find in any record ("unsupported"), or that a careful reader would misunderstand ("misleading"). Quote the words exactly, say what the record says and where, and propose a short corrected wording. Do not report matters of style. If a statement is right, do not list it. Write down what you checked in your notes file round-two/research/wave67-check/facts-counts.md.
` + RULES

const READER = `You are a careful reader who checks a report before it goes to the person who asked for it. The repository is the current directory, /home/user/wheee. Start at once. You are not checking facts against sources: two other checkers do that. You read the report as its reader will, and you hold it against what the reader asked for.

WHAT THE PERSON ASKED FOR, IN THEIR WORDS
"Bring me ten candidates: Five NEVER DONE: you searched hard and found no product, past or present, that does it. Five TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real."
"Aim for five in each group and do your best. Do not pad. If you cannot find five that honestly pass, give me fewer and say so."
"Choose from the research, not from anything you know about me. Do not use my saved memory, past chats or other projects. In the report, say whether you could see any of that, and whether any candidate resembles something in it."
"THE REPORT: Save it as round-two/03-candidates_round-two.md. Put a one-page summary of all ten at the top, in plain language. Then for each one: 1. What it is, in two sentences a friend would understand 2. Who needs it, and the evidence 3. What a person would actually do with it on an ordinary day 4. What exists or was tried, and where you looked 5. Why it could work now 6. The best argument against it 7. Your confidence, from 1 to 10, that it is new, that people would use it, and that it can be built. Rank each group of five, and tell me which one you would pick overall and why."
Later the person added: camera glasses are not broadly useful, so no idea that needs them counts towards the five in a group, but such ideas are still ranked and shown.
On the evening of 26 December the writer told the person that the search was finished and asked them to choose. The person wanted the search to go on (this sentence was shortened after the run). The writer then ran three more waves. The person must not be pressed to choose again.

THE REPORT
round-two/03-candidates_round-two.md. Read it once from top to bottom. It has layers, and says so: text written in the morning of 26 December, notes added that afternoon ("After the third wave") and evening ("After the fourth wave", Part 10), and today's layer of 27 December ("After the seventh wave", the one-page summary, a note under Talk that melts, a note under The room that dings, the entry "Nearest to a fourth place, not counted: The family still up", Part 11, the closing section "Where this leaves you"). Older layers are marked as older. Today it counts three "never done" and one "tried but failed". Read also the new section at the top of round-two/04-what-was-not-searched.md, "Where this list stands on 27 December 2026, after seven waves".

WHAT TO CHECK
1. The one-page summary. Count its words. Is it about one page? Is it plain language that a clever person without technical knowledge would follow at first reading? Does it name every candidate that counts, the ranking of each group and the pick? Quote every term or sentence that such a reader would stumble over.
2. Pressing. Quote every sentence in today's layer, and in the new section of the other file, that pushes the person towards choosing now, that suggests the search is finished or not worth continuing in a way that goes beyond reporting what came back, or that makes more searching sound like a mistake. The writer may report results and say what is still unsearched. The writer may not steer. Say also whether the report makes clear what could still be searched if the person wants that.
3. Consistency. Take every number that appears more than once in today's layer (panels, judges, how many times each candidate passed, counts of ideas, tests, researchers and runs, the votes on the family murmur) and compare. Compare today's layer with the older layers only where a reader could not tell which statement is the current one. Give both quotes.
4. The new entry "Nearest to a fourth place, not counted: The family still up": are all seven points there, and does it say plainly why it does not count? Is it clear everywhere that it is not a fourth candidate?
5. The person's privacy. The repository is public. Quote every sentence, in the whole report and in the new section of the other file, that tells a stranger something personal about the person who asked for the report: their job or field, their health, family or friends, what they watch or listen to, which devices, apps or services they use, where they live, or what they said in private. Part 6 is meant to say what the writer could see about the person in general terms only: say for each sentence of its new bullet whether it stays general. Say whether the sentences in Part 11 under "Why they were run" give away anything private.
6. Reading. In today's layer only: sentences that are hard to read, jargon, an abbreviation that is not explained, dashes used as punctuation, arrows, fragments, and any sentence longer than about forty words.
7. Judgment sold as finding. In today's layer: any statement that reads like an established fact and is really the writer's judgment, and is not marked as one.
8. Does the report start no work that the person has not asked for (no design, no plan for building)?

WHAT TO HAND BACK
A list of problems, each with the exact quote, what is wrong and a short proposed wording. Use the kinds: "inconsistent", "missing" (something the person asked for is not there), "personal", "pressing", "hard to read", "misleading". Do not list what is fine. Write what you checked in your notes file round-two/research/wave67-check/reader.md.
` + RULES

phase('Check')
const out = await parallel([
  () => agent(FACTS_A, { label: 'check facts ideas', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
  () => agent(FACTS_B, { label: 'check facts counts', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
  () => agent(READER, { label: 'check reader', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
])
return { facts_ideas: out[0], facts_counts: out[1], reader: out[2] }

// Note added on 29 December 2026: after the run, a few words of the instructions that pictured the reader were reworded as a standard of plain writing. See Part 6 of round-two/03-candidates_round-two.md.
