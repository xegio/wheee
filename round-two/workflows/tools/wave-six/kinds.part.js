const LIFE = `
YOUR JOB: INVENT FROM ONE PART OF LIFE THAT NO INVENTOR OF THIS PROJECT HAS LOOKED AT

THE PART OF LIFE
@@SLICE@@

HOW TO WORK
1. Learn first how people really live this part of life, before you think of any product. This is a third of your effort. Read first-hand accounts: forum threads, diaries, letters to advice columns, interviews, memoir, and the figures of time-use surveys and of other large surveys, in English and in at least two other languages. Write in your notes at least thirty concrete moments, one line each: what the person does, at what time of day, with what in their hands or ears, what they wish for, what they put up with because they believe nothing can be done about it, and what they do again tomorrow though nobody makes them. Note what people already do by hand or with a home-made workaround, and how many do it.
2. Invent. This is another third. For the best ten moments write at least two different things a person could be given, one line each, so that your notes hold at least twenty ideas. Use everything the devices that people own can do in 2026, and check on the maker's own developer page anything you believe became possible after 2024, because memory is not reliable there. Prefer an idea whose value lies in a moment, a place, a sensor, or material the person already holds, over anything that could be a chat window. Do not write "an assistant that" or "a companion that". Odd is good.
3. Sieve hard. Drop what a general assistant does when simply asked. Drop what needs other people to join or a record to be kept. Drop lists, planners, trackers and reminders. Drop what only this part of life's own sufferers would want, unless most people share the wish. Keep what you would be surprised and glad to be given yourself.
4. ` + PROVE + `
5. Hand back at most three candidates, best first, each in its strongest honest form. Fewer is fine, and none is an honest answer.
`

const CROSS = `
YOUR JOB: CROSS ONE KIND OF MATERIAL WITH EVERY MOMENT OF THE DAY AND EVERY KIND OF FEELING, AND WRITE AN IDEA IN EVERY CELL

THE MATERIAL
@@SLICE@@

Earlier inventors wrote down what came to mind. You work the other way round, so that nothing is missed because nobody happened to think of it.

THE GRID
Eight moments: waking and getting up; getting ready and leaving; on the way; at work or at a desk; at table and in the kitchen; the evening at home; going to bed and the night; the empty minute anywhere.
Six feelings: play and laughter; beauty; wonder and curiosity; closeness to other people; calm and comfort; pride, meaning and memory.
That makes 48 cells.

HOW TO WORK
1. Write first, in about ten lines of your notes, what this material really is in 2026: what an ordinary person holds of it without having done anything for it, on which devices, how an outside developer may read it, and what people already do with it. Check on the maker's own developer page anything you believe changed after 2024, because memory is not reliable there. Use few searches for this.
2. Fill the grid. For every one of the 48 cells write one idea in one line of your notes, under the cell's moment and feeling: what the person is given at that moment, out of this material, for that feeling. You may add a second material, and any ability of the devices that people own. A cell may stay empty only with a reason. Do not write "an assistant that" or "a companion that", and no list, planner, tracker or reminder. Odd is good, and a pleasure counts as much as a problem. This is half of your effort.
3. Sieve hard. Mark the eight cells whose idea you would be surprised and glad to be given yourself and that most people could want. Drop what a general assistant does when simply asked, what needs other people to join or a record to be kept, and what only the maker of the platform can build.
4. ` + PROVE + `
5. Hand back at most three candidates, best first, each in its strongest honest form. Fewer is fine, and none is an honest answer. Say in your findings how many cells you filled.
`

const JOIN = `
YOUR JOB: WORK ON THE IDEAS THAT ARE ALREADY ON FILE

YOUR WAY OF WORKING ON THEM
@@SLICE@@

The project holds more than three hundred ideas. Nearly all were judged alone, and most were dropped for one weakness. Nobody has tried to put two of them together, or to make a narrow one wide. The files: round-two/research/judged-so-far.md has one line for every judged idea with the reason it fell. round-two/research/invent-ideas.md has the 88 ideas of wave two in full. The ideas of waves three, four and five are in full in round-two/research/wave3-results.json, wave4-results.json and wave5-results.json, under "found", then the researcher's key, then "ideas": read them with a short script. round-two/research/census-candidates.md has the leads from the census of dead products. The outcome files wave3-outcome.md, wave4-outcome.md and wave5-outcome.md say what the judges made of the tested ones.

HOW TO WORK
1. Read them all, without the web. Write in your notes a table of at least eighty ideas: the id, the name, the one thing in it that people would love, and the one reason it fell.
2. Work on them in the way named above, and write at least twenty-five results in your notes, one line each, with the ids they come from. A result must be one thing that a friend would understand in two sentences, not a bundle of features. Do not write "an assistant that". This is half of your effort.
3. Sieve hard. Drop what a general assistant does when simply asked, what needs other people to join or a record to be kept, and what only the maker of the platform can build. Check that the weakness which killed each parent is really gone in the child, and say why.
4. ` + PROVE + `
5. Hand back at most three candidates, best first, each in its strongest honest form, naming the ideas it comes from. Fewer is fine, and none is an honest answer.
`

const DEFEND = `
YOUR JOB: DEFEND THREE IDEAS THAT CAME CLOSE

THE IDEAS
@@SLICE@@

Each of these ideas was tested by a fresh researcher, and judges called it a near miss and named what was missing. Nobody has since gone back to look for the missing fact, or for a form of the idea that escapes the objection. You are its defender, and an honest one: a defence is a new fact or a changed form, and never an argument alone.

HOW TO WORK
1. Read each idea in full, every test made of it and every judge's verdict of it, in the files named above. Write down in your notes exactly what each tester found and what each judge said was missing.
2. For each idea, go and look for the missing fact. Is the product that was said to exist really the same thing, and how much is it used? Is there evidence of wanting that the testers did not find: people doing it by hand, paying for a clumsy version, asking for it in their own words, in any language? For a thing that died, is there an account of why, in the maker's words? Spend your searches here.
3. For each idea, try up to three changed forms that escape the objection without becoming a different idea: another moment of the day, another device, a narrower promise, another source of material.
4. For each form you would put forward: ` + PROVE + `
5. Hand back each idea that you can now honestly put forward, in its strongest form, with what is new since its test marked as new: at most three in all. If the objection holds, say so in your notes and hand back nothing for that idea. None is an honest answer.
`

const SHELF = `
YOUR JOB: GIVE A SHORT TEST TO IDEAS THAT WERE HANDED BACK AND NEVER TESTED

In waves two to four the researchers handed back 165 ideas. Three judges read a short text of each, about sixty were tested by a second researcher, and the rest were set aside. They were set aside by three readings of a short text and not by a fact. About thirty of them had been given 5 or 6 out of 10 for "people would use it" by their own inventor. Expect about half to exist already.

@@SLICE@@

HOW TO WORK
1. Give each idea of your part a short search, with at most six tool calls for one idea: the stores searched by what the thing does in two or three wordings, the code-hosting site, the web in English and one other language, and the question whether a large assistant or a large product does it when simply asked. Write one line for each in your notes: the idea, the nearest thing found with its figures of use and the date, and your verdict (exists with many users, exists with few users, died, part only, or not found).
2. Take the three or four that came through best and look harder: more wordings, more languages, the maker's developer page for anything the idea needs from the platform, and the evidence that people want it.
3. Hand back at most three candidates, best first, each in its strongest honest form, keeping its old id in the name. Fewer is fine, and none is an honest answer.
`

const NEEDS = `
YOUR JOB: SCREEN AGAIN THE NEEDS THAT VANISHED WITHOUT A SECOND LOOK

@@SLICE@@

HOW TO WORK
1. Find the needs. The audit notes in round-two/research/audit/needs.md and round-two/research/wave5/gaps-after-four-waves.md say which ones they are. The needs themselves, with their evidence, are in the long lists: 02-human-research.md in the root of the repository for N001 to N122, and round-two/02-long-list_round-two.md for N123 to N201. The screenings are round-two/research/re-screening.md and round-two/research/screening_round-two.md.
2. Go through them row by row, without the web. For each need write one line in your notes: the need, the reason it was dropped, whether that reason holds today, and one thing that one person alone could be given for it. Invent first and search second. A need that calls for carers, money or a law may still have one small part that a device could give.
3. For the needs that were closed because "something exists" or "the subject is crowded": take the fifteen where that claim looks weakest and test it with one or two searches each. Name the part that the existing products leave undone.
4. Sieve hard, as the bar says. ` + PROVE + `
5. Hand back at most three candidates, best first, each in its strongest honest form, naming the need it answers. Fewer is fine, and none is an honest answer.
`
