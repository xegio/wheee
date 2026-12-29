export const meta = {
  name: 'wave-eight-check',
  description: 'Three fresh checkers read the report as updated after the eighth wave: two compare every new factual claim with the records of that wave, the third reads it as the person would, against the brief',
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
          where: { type: 'string', description: 'the part of the report, for example "Part 12, table of places, row Patent records of Japan, Since when?"' },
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
- round-two/research/wave8-results.json: the main round, under the key "result". Keys there:
  - "places": one entry for each of the five researchers who looked for the four standing candidates in new places (keys google-play, china-s1-s2, china-s3-s5, japan-patents, korea-patents). Each has notes_file, place, how_well_searched, could_not_open, searches_used and "candidates": a list with id, verdict, confidence, wordings_tried, note and "found" (name, maker, address, does, same_or_near, use, dates).
  - "tests": one entry for each of the seventeen tested ideas (keys v8, v29, z9, v2, y69, z21, z23, z19, z18, z25, z27, z14, v13, v37, v23, v33, y24). Each has "first", "first_ration" (full or short), "second" (or nothing) and second_withheld_for_budget. A test has verdict, nearest (name, address, does, use), missing_part, history, claimed_change, need_evidence, origin_check, studies, strongest_form, argument_against, where_looked, could_not_open, leads_not_opened and two confidence scores.
  - "second_tests": which ideas had a second test in the main round, and which survived and had none.
  - "panel": the three judges (person, doubter, brief). Each has "verdicts" (id, name, group, passes, score_new_or_different, score_people_would_use, score_can_be_built, needs_glasses, reason), never_done_ranking, tried_but_failed_ranking, how_many_pass, overall_pick, overall_why, test_that_would_change_my_mind and standing_after_new_searches.
- round-two/research/wave8-y24-results.json: the follow-up of the same night, under "result": "second" is the full second test of Y24 Last orders, and "panel" holds one verdict on Y24 from each of three judges of the same three kinds, with a field beside_the_standing_candidates.
- round-two/research/wave8-picks.json: "picked" holds the seventeen ideas as they were given out (root, ids, name, group, text, full, tkey, note), and "places" the five jobs.
- round-two/research/wave8-places/*.md and round-two/research/wave8-tests/*.md are the researchers' own notes. Use them where the JSON is too short.
- round-two/research/wave8-outcome.md is a writer's summary of the main round, written before the follow-up. It is not a record: where it and the JSON differ, the JSON is right.
- round-two/workflows/wave-eight.js and round-two/workflows/wave-eight-y24.js hold the instructions that the researchers, testers, judges and writer were given.
- The ids of the four standing candidates: S1 Talk that melts, S2 Since when?, S3 The room that dings, S5 Get back the pictures you are not in.
- Counts about earlier work are not yours to check. Take as given from Part 11 of the report: before the eighth wave, eighteen judges in six panels had judged; Talk that melts and the pictures you are not in had passed eighteen times, Since when? seventeen and The room that dings thirteen; all eighteen judges had put Talk that melts first; seven waves had listed 35,886 dead products and wishes, written down about 13,000 notes and brought 313 new ideas; of the 225 ideas brought after the four candidates were found, 66 had been tested and none passed; about 400 researchers and judges had worked, 153 of them as testers; the third to the seventh wave had each brought no new idea that passes. Check only the arithmetic that adds the eighth wave to these.
- The usage figures cannot be checked from files. Skip them.
`

const FACTS_A = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length. Your job is to compare one report with the records it was written from, and to be hard on it: assume that the writer made mistakes in copying numbers, names, dates and verdicts, and find them.

THE FILES TO CHECK
round-two/03-candidates_round-two.md, updated today (29 December 2026) after an eighth wave of research, and a new section at the top of round-two/04-what-was-not-searched.md. Another checker has the seventeen tested ideas, the judges and the counts. You check everything about the searches in new places:
1. In Part 12 of the report, the table under "What the searches in the new places found", cell by cell, and the four bullets "In short" that follow it.
2. The four notes that begin "**After the eighth wave (29 December)": under "### 1. Talk that melts", at the end of "### 2. Since when?", at the top of "### 3. The room that dings", and at the end of "### 1. Get back the pictures you are not in" in Part 2. Also the sentence in italics added to point 7 of The room that dings.
3. In Part 12, under "What was not covered": the bullets on Chinese stores, on Japanese and Korean patents with the table of unread patents, on Apple's store and on old store pages.
4. In Part 12, the paragraph "A fault in my instructions".
5. In Part 7, the two new items numbered 8 and 9.
6. In the one-page summary: the paragraph "Why the third is on the line", and the bullets "The new places" and the one that begins with "Use" (the Chinese videos).
7. In round-two/04-what-was-not-searched.md, the whole new section "Where this list stands on 29 December 2026, after eight waves".

` + RECORDS + `
WHAT TO CHECK
- Every cell of the table of places: the verdict and the number after it (the researcher's confidence), the nearest thing and whether it is described truly (compare with "does" and "same_or_near"), every count of installs, downloads, ratings and plays, every date, and "how well the place could be searched" (numbers of wordings and languages, which stores worked, what could not be opened). Compare with "places" in wave8-results.json and with the notes in round-two/research/wave8-places/.
- The four notes: every figure, name and date in them. What they say the judges said: compare with each judge's "passes" and "reason" for S1, S2, S3 and S5 and with standing_after_new_searches. "Fourteen of twenty-one judges": thirteen of eighteen before, plus this panel. The study of 582 people: what the researcher read and did not read. The Yamaha patent: its year and its purpose. How many unread patents each note names, against the table in Part 12.
- The table of unread patents in Part 12 and the same table in the other file: every patent number, against the notes japan-patents.md and korea-patents.md (the lists of titles that look near and were not opened) and the "note" fields. Say if a number is wrong, missing or listed for the wrong candidate.
- "A fault in my instructions": do the instructions in round-two/workflows/wave-eight.js name the search page of Google's store and Google's search for patents? What do the two researchers say they did (how_well_searched, could_not_open, their notes)? Is "Nobody disguised a request or signed in anywhere" supported by what the researchers wrote, or is it more than the records show?
- The new section of the other file: every number and every statement about what was closed, what is still open and why each store could not be searched.

WHAT TO HAND BACK
Every statement that the records contradict ("wrong"), that you could not find in any record ("unsupported"), or that a careful reader would misunderstand ("misleading"). Quote the words exactly, say what the record says and where, and propose a short corrected wording. Do not report matters of style. If a statement is right, do not list it. Write down what you checked, row by row, in your notes file round-two/research/wave8-check/facts-places.md.
` + RULES

const FACTS_B = `You are a fact checker for a small research project. Its repository is the current directory, /home/user/wheee. Start at once and do not plan at length. Your job is to compare one report with the records it was written from, and to be hard on it: assume that the writer made mistakes in counting and copying, and find them.

THE FILES TO CHECK
round-two/03-candidates_round-two.md, updated today (29 December 2026) after an eighth wave of research, and a new section at the end of round-two/research/judged-so-far.md. Another checker has the searches in new places (the table of places, the notes under the four candidates, the unread patents). You check the seventeen tested ideas, the judges and the counts:
1. In Part 12 of the report: "Why it was run, and why it was small", "What was done" and the sentence "In all, 34 runs worked on the main round".
2. In Part 12: the table under "What the tests of the 17 ideas found", row by row and cell by cell, and the sentence before it.
3. In Part 12: "Why they fell: the same walls as before", "The five near misses", "What the judges said about the four that stand" with its table of scores, and "Where the judges disagree".
4. In Part 12, under "What was not covered": the bullets "Short tests", "See the Air had no second test" and "What she is about to sing had one test". Then "What this wave did to the list of what was not searched", "Is the search finished?" and "The whole search in numbers".
5. The one-page summary: the first paragraph, the "Passed" column of both tables, the paragraph "No fourth passes", and the sentence "Since the four were found, six waves have brought no new idea that passes".
6. The three paragraphs that begin "**After the eighth wave**" above the two rankings (Parts 1 and 2) and at the top of Part 3.
7. In Part 4, the sentence about the 17 ideas and camera glasses. In Part 6, the bullet "The eighth wave."
8. In round-two/research/judged-so-far.md, the section "Ideas tested in the eighth wave (29 December 2026)": the verdicts of the tests and of the judges on each line.

` + RECORDS + `
WHAT TO CHECK
- "What was done": five researchers and which candidates each place was searched for ("places" in wave8-picks.json and in the results); seventeen first tests, five with the full ration and twelve short, and why those five ("note" in the picks); ten ideas survived their first test, eight had a second test in the main round, Last orders in the follow-up and See the Air none (second_tests, second_withheld_for_budget); 34 runs as five, 25, three and one; four runs in the follow-up.
- The table of 17: is each description true to the idea's own text in the picks? Is every fact under "What the tests found" in that idea's test record, with the right numbers, names and dates? Are "Short test", "Tested twice", "A short test and a full second test", "Tested once, with the full ration" right? Is "Offered as tried but failed" on exactly the ideas whose "group" in the picks says so, and are there six? Are the three judges' verdicts right for every row?
- "By the last test of each idea, four of the 17 already exist with hardly any users, for four more a product already does part of the job, five fall because the claim made for them does not hold, and four were not found as products": count from the verdicts, taking the second test where there is one, and for Y24 the follow-up.
- The dates of the three young copies, and whether each is what the report says it is.
- The five near misses: every fact, and for Last orders everything, against both tests of Y24 and the three verdicts of the follow-up: the prototypes of 2007, 2013 and 2018, the view counts and who counted them, the two people of 2007, "about four times in five", and "all three put it below the four candidates, just behind The room that dings".
- The judges on the four standing candidates: each judge's "passes" and three scores in the table (the report calls the judges first, second and third in the order person, doubter, brief); the totals twenty-one, twenty-one, twenty and fourteen; all three chose Talk that melts; the listening trial as each judge describes it (twenty to thirty people, about half).
- "Where the judges disagree" and the paragraph above the first ranking: each judge's never_done_ranking in the main round; which judge put Last orders above The room that dings; what the three judges of the follow-up say in beside_the_standing_candidates.
- The summary: "21 of 21", "20 of 21", "14 of 21", "21 of 21"; "twelve fall and five came close"; "Two researchers did not find it"; "three of its six judges" is earlier work and not yours.
- The arithmetic: 66 + 17 = 83 ideas tested of the 225; 153 testers before, plus the five researchers of the places, the 25 testers of the main round and the one of the follow-up, makes 184; "about 440" as about 400 plus 34 plus four plus today's checkers; "six waves have brought no new idea that passes" as the third to the eighth.
- Camera glasses: needs_glasses for the seventeen ideas in the three verdict lists.
- Part 6: read the instructions in the two workflow scripts. Is it true that every prompt says that the researcher knows nothing about the person? That parts of the person's brief are quoted? That the rule on camera glasses is given? That the writer was told that the round had been kept small on purpose? That the five researchers of the places and the judges were given the four standing candidates and each tester only the idea to be tested? Is anything else in the instructions about the person?
- The section in judged-so-far.md: for each of the seventeen lines, the verdicts of the tests, the length of the first test and the three judges' verdicts.

WHAT TO HAND BACK
Every statement that the records contradict ("wrong"), that you could not find in any record ("unsupported"), or that a careful reader would misunderstand ("misleading"). Quote the words exactly, say what the record says and where, and propose a short corrected wording. Do not report matters of style. If a statement is right, do not list it. Write down what you checked in your notes file round-two/research/wave8-check/facts-ideas.md.
` + RULES

const READER = `You are a careful reader who checks a report before it goes to the person who asked for it. The repository is the current directory, /home/user/wheee. Start at once. You are not checking facts against sources: two other checkers do that. You read the report as its reader will, and you hold it against what the reader asked for.

WHAT THE PERSON ASKED FOR, IN THEIR WORDS
"Bring me ten candidates: Five NEVER DONE: you searched hard and found no product, past or present, that does it. Five TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real."
"Aim for five in each group and do your best. Do not pad. If you cannot find five that honestly pass, give me fewer and say so."
"Choose from the research, not from anything you know about me. Do not use my saved memory, past chats or other projects. In the report, say whether you could see any of that, and whether any candidate resembles something in it."
"THE REPORT: Save it as round-two/03-candidates_round-two.md. Put a one-page summary of all ten at the top, in plain language. Then for each one: 1. What it is, in two sentences a friend would understand 2. Who needs it, and the evidence 3. What a person would actually do with it on an ordinary day 4. What exists or was tried, and where you looked 5. Why it could work now 6. The best argument against it 7. Your confidence, from 1 to 10, that it is new, that people would use it, and that it can be built. Rank each group of five, and tell me which one you would pick overall and why."
Later the person added: camera glasses are not broadly useful, so no idea that needs them counts towards the five in a group, but such ideas are still ranked and shown.
Earlier the writer once told the person that the search was finished and asked them to choose, and the person wanted the search to go on. The person must not be pressed to choose. For the eighth wave the person agreed to one more round of search and asked that it be kept small.

THE REPORT
round-two/03-candidates_round-two.md. Read it once from top to bottom. It has layers, and says so: text written on 26 December, notes added that day ("After the third wave", "After the fourth wave", Part 10), a layer of 27 December ("After the seventh wave", Part 11), and today's layer of 29 December: the one-page summary, a note "After the eighth wave (29 December)" under each of the four candidates, a paragraph "After the eighth wave" above each ranking and at the top of Part 3, additions to Parts 4, 6 and 7, a pointer in Part 11, Part 12, the closing section "Where this leaves you", and the first paragraph under "Where the notes are". Older layers are marked as older. Read also the new section at the top of round-two/04-what-was-not-searched.md, "Where this list stands on 29 December 2026, after eight waves".

WHAT TO CHECK
1. The one-page summary. Count its words, without the two tables. Is it about one page? Is it plain language that a clever person without technical knowledge would follow at first reading? Does it name every candidate that counts, the ranking of each group and the pick? Quote every term or sentence that such a reader would stumble over.
2. The count. The report says "three and one, and the third of the three is now on the line". The writer's rule is to count an idea if most of the judges of all panels let it pass, and by that rule The room that dings still counts with fourteen of twenty-one. But two of the three judges of the newest panel, the only one that knew the newest findings, call it a near miss. Is the way the report presents this honest and clear to the reader, or does it make the result look better or worse than it is? Would a reader know what the honest count is? Say what you would change, if anything.
3. Pressing. Quote every sentence in today's layer, and in the new section of the other file, that pushes the person towards choosing now, that suggests the search is finished or not worth continuing in a way that goes beyond reporting what came back, or that makes more searching sound like a mistake. The writer may report results and say what is still unsearched. The writer may not steer. Say also whether the report makes clear what could still be searched if the person wants that.
4. Consistency. Take every number that appears more than once in today's layer (panels, judges, how many times each candidate passed, counts of ideas, tests, researchers and runs, wordings, installs) and compare. Compare today's layer with the older layers only where a reader could not tell which statement is the current one. Give both quotes.
5. The person's privacy. The repository is public. Quote every sentence in today's layer, and in the new section of the other file, that tells a stranger something personal about the person who asked for the report: their job or field, their health, family or friends, what they watch or listen to, which devices, apps or services they use, where they live, or what they said in private. Part 6 is meant to say what the writer could see about the person in general terms only: say for each sentence of its new bullet whether it stays general. Say whether "Why it was run, and why it was small" in Part 12 gives away anything private.
6. Reading. In today's layer only: sentences that are hard to read, jargon, an abbreviation that is not explained, dashes used as punctuation, arrows, fragments, and any sentence longer than about forty words. Are the two large tables of Part 12 readable, and is anything in them unexplained?
7. Judgment sold as finding. In today's layer: any statement that reads like an established fact and is really the writer's judgment, and is not marked as one.
8. Does today's layer say plainly what the wave did not cover and what went wrong in it? Does the report start no work that the person has not asked for (no design, no plan for building)?

WHAT TO HAND BACK
A list of problems, each with the exact quote, what is wrong and a short proposed wording. Use the kinds: "inconsistent", "missing" (something the person asked for is not there), "personal", "pressing", "hard to read", "misleading". Do not list what is fine. Write what you checked in your notes file round-two/research/wave8-check/reader.md.
` + RULES

phase('Check')
const out = await parallel([
  () => agent(FACTS_A, { label: 'check facts places', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
  () => agent(FACTS_B, { label: 'check facts ideas', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
  () => agent(READER, { label: 'check reader', phase: 'Check', schema: SCHEMA, effort: 'high', model: 'opus' }),
])
return { facts_places: out[0], facts_ideas: out[1], reader: out[2] }

// Note added on 29 December 2026: after the run, a few words of the instructions that pictured the reader were reworded as a standard of plain writing. See Part 6 of round-two/03-candidates_round-two.md.
