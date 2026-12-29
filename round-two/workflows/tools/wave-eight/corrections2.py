#!/usr/bin/env python3
"""Second corrections of 29 December 2026, after a fourth checker had read the first ones.

Run once from the repository root, after corrections.py:
    python3 round-two/workflows/tools/wave-eight/corrections2.py

It changes the report and the list of what was not searched. Every piece of old text must be found
exactly once. Nothing is written unless all of them are found.
The fourth checker's remarks are in round-two/research/wave8-recheck-results.json.
"""
import sys

REPORT = 'round-two/03-candidates_round-two.md'
GAPS = 'round-two/04-what-was-not-searched.md'

text = {p: open(p, encoding='utf-8').read() for p in (REPORT, GAPS)}
problems = []


def rep(path, old, new):
    n = text[path].count(old)
    if n != 1:
        problems.append('%s: found %d times, wanted once: %s' % (path, n, old[:90]))
        return
    text[path] = text[path].replace(old, new)


def after(path, anchor, addition):
    rep(path, anchor, anchor + addition)


# --- the head and the one-page summary -------------------------------------------------------

rep(REPORT, "Corrected the same day, after three fresh checkers had read it.**",
    "Corrected the same day, after three fresh checkers had read it, and once more after a fourth had read the corrections.**")

rep(REPORT, "- **Two faults of mine,** found by a checker. Every panel after the first had your opinion of Since when? in its papers, though this report said that no judge knew it (Part 6). And my instructions sent researchers to search pages that two sites close to automatic readers (Part 12).",
    "- **Two faults of mine.** Every panel after the first had your opinion of Since when? in its papers, though this report said that no judge knew it (Part 6). And researchers have used search pages that two sites close to automatic readers, in part because my instructions asked for it (Part 12). Checkers found the first, and showed that the second was older and wider than I had written.")

# --- Part 6 ----------------------------------------------------------------------------------

rep(REPORT, "The one judge of all twenty-one who did not let the idea pass gave it as the reason.",
    "The one judge of all twenty-one who did not let the idea pass gave it as one of three reasons, beside the rare need and the frequent \"cannot tell\".")
rep(REPORT, "wrote that a large photo library could add it. But I cannot call the later judges' reservation independent of your view,",
    "wrote that a large photo library could add it. Beside your view the papers also held my own words that I think it is right, which may have added weight to it. So I cannot call the later judges' reservation independent of your view,")
rep(REPORT, "  - **A second thing.** The writers of the outcomes since the third wave were given a few words of mine that describe their reader. They concern only how plainly to write, and they were my assumption. I should have worded them as a standard of writing and not as a description of you. The words are in the thread and not here. In the stored instructions they are now reworded, with a note in each file.",
    "  - **A second thing.** The writers of the outcomes since the third wave were given a few words of mine that describe their reader. The checkers who read the report as you would were given the same picture, worded as a standard for plain language. The words concern only how plainly to write, and they were my assumption. I should not have described you at all. The words are in the thread and not here. In the stored instructions of the writers and of those checkers they are now reworded, with a note in each file.")
rep(REPORT, "  - **What stays true.** No researcher, tester, judge or writer was told who you are, and none was given anything from your memory, your chats or your other projects. In any later round the papers will leave out both your view and those words.",
    "  - **What stays true.** No researcher, tester, judge or writer was told who you are, and none was given anything from your saved memory, your past chats or your other projects. What they were given from this thread is named in this part: your view of \"Since when?\", your rule on camera glasses, your wish for a small round, and one phrase about a steady beat. In any later round the papers will leave out your view and any description of the reader.")

# --- Parts 9 and 10: the same dated correction as in Part 11 -----------------------------------

after(REPORT, "which makes 51. None was told anything about you.",
      " *(Corrected on 29 December: the six judges of its two panels and its two writers read your view of \"Since when?\". See Part 6.)*")
after(REPORT, "which makes 63. None was told anything about you.",
      " *(Corrected on 29 December: the three judges of its panel and its writer read your view of \"Since when?\". See Part 6.)*")

# --- Part 12: the fault is older than the third wave -------------------------------------------

rep(REPORT, "**A fault in my instructions, wider than I first wrote.** Two sites publish rules that ask automatic readers to stay off their search pages: Google's store for Android apps and Google's search for patents. Single app pages and single patent pages are open. I had never checked. The instructions for second tests have said \"Search where the first researcher did not: Google Play itself\" since the third wave. In this wave I also gave",
    "**A fault in my instructions, older and wider than I first wrote.** Two sites publish rules that ask automatic readers to stay off their search pages: Google's store for Android apps and Google's search for patents. Single app pages and single patent pages are open. I had never checked. Researchers have used the store's own search since the first day of round two. The first instructions asked for a web search limited to the store. They also passed on earlier researchers' remarks that the store was a gap, and some researchers then went to the store's own search page, four of them with scripts of 36 to 96 queries. From the second tests before the first panel on, my instructions asked for it themselves: \"Google Play searched directly\", and from the third wave on \"Google Play itself\". A rough search of the records for such wording finds more than twenty runs before the eighth wave whose own account says that they searched the store in this way. I have not read each of them, and the true number may be higher. In this wave I also gave")
rep(REPORT, "The instructions forbade disguised requests and signing in, and no record mentions either. Testers of the third to the seventh wave were given the same words about Google's store and may have done the same. I have not counted them. Later rounds",
    "The instructions forbade disguised requests and signing in, and no record of this wave mentions either. Later rounds")
rep(REPORT, "Little is lost by it: in this wave the web searches limited to the store found the nearest small apps, which the store's own search had missed.",
    "How much is lost by it I cannot say. In this wave the web searches limited to the store found the nearest small apps, which the store's own search had missed.")

# --- where the notes are -----------------------------------------------------------------------

rep(REPORT, "None says that a verdict, a score, a vote, a total, a patent number or a count is wrong.",
    "None says that a judge's verdict, a score, a vote, a total or a patent number is wrong. Three counts in my own sentences were wrong and are corrected: \"most\" of the 17, the number of people who tried the prototype of 2007, and the number of rows taken from the list of open things.")
rep(REPORT, "- **The fault with search pages was wider than I had written.** It goes back to the third wave, and in this wave five second testers and both testers of Last orders searched Google's store directly as well. Part 12 now gives the whole account.",
    "- **The fault with search pages was wider than I had written.** In this wave five second testers and both testers of Last orders searched Google's store directly as well. Part 12 now gives the account.")
rep(REPORT, " No fresh checker has read these corrections. A fourth check would have taken the round past the share of the week that I had named to you, so I compared each correction with the records myself. Take that as weaker than a fresh reading.", "")

RECHECK = '''A fourth checker then read my corrections against the remarks and the records. I had stopped before that check, because the round had reached the share of the week that I had named to you, and you allowed it the same morning. It looked up 34 statements that I had counted myself, among them every count in the correction in Part 6 and in the account of the search pages in Part 12, and found them right. It found one remark answered only in part and ten new problems. All of these are corrected:

- Parts 9 and 10 still said that nobody in the third and fourth waves had been told anything about you. Both now carry the dated correction.
- The fault with the search pages is older than the third wave. Researchers have used the store's own search since the first day of round two. Part 12 and the list of what was not searched now say so.
- My sentence that no remark called a count wrong was itself wrong. Three counts in my own sentences had been wrong.
- The judge who did not let "Since when?" pass gave three reasons, and your view was one of them and not the only one. The judges' papers also held my own agreement with your view. Part 6 now says both.
- Part 6 said that nobody was given anything from your chats. It now names what was given from this thread.
- The instructions of the checkers who read the report as you would held the same picture of the reader as the writers' did. They are reworded as well.
- Smaller things: who found which of the two faults, the words "little is lost" about leaving the store's own search alone, a line of the decisions file that was cut off in the middle of a word, and usage figures in today's entries of the status file, which do not belong in a public file. Older entries of that file still hold such figures.

No further checker has read these last corrections. I compared each of them with the records myself.

The fourth checker's remarks are in `research/wave8-recheck-results.json` and its notes in `research/wave8-check/after-corrections.md`. Its instructions are in `workflows/wave-eight-recheck.js`, and these last corrections were written in by `workflows/tools/wave-eight/corrections2.py`.

'''
rep(REPORT, "Fifth, sixth and seventh waves: `research/wave5-outcome.md` and `research/wave67-outcome.md`",
    RECHECK + "Fifth, sixth and seventh waves: `research/wave5-outcome.md` and `research/wave67-outcome.md`")

after(REPORT, "Two of them concern what my papers for the judges and my instructions held, and Parts 6 and 12 now say so.",
      " A fourth checker then read the corrections, and what it found is corrected too.")

# --- the list of what was not searched ---------------------------------------------------------

rep(GAPS, "I had not checked any of this. The instructions for second tests have said \"Google Play itself\" since the third wave, and the instructions of this wave named both search pages and the Korean office's search.",
    "I had not checked any of this. Researchers have used the store's own search since the first day of round two, at first without being told to. My instructions asked for it from the second tests before the first panel on (\"Google Play searched directly\"), and from the third wave on they said \"Google Play itself\". A rough search of the records finds more than twenty runs before the eighth wave whose own account says so. The instructions of this wave also named both search pages and the Korean office's search.")

# ---------------------------------------------------------------------------------------------

if problems:
    print('NOTHING WRITTEN. Problems:')
    for p in problems:
        print(' -', p)
    sys.exit(1)

for p, s in text.items():
    open(p, 'w', encoding='utf-8').write(s)

summary = text[REPORT].split('## One-page summary')[1].split('## Part 1. Never done')[0]
prose = ' '.join(l for l in summary.split('\n') if not l.startswith('|'))
print('written. summary: %d words with the tables, %d without' % (len(summary.split()), len(prose.split())))
