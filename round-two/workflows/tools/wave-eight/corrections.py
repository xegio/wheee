#!/usr/bin/env python3
"""Corrections of 29 December 2026, after three fresh checkers had read the update for the eighth wave.

Run once from the repository root, after update_report.py:
    python3 round-two/workflows/tools/wave-eight/corrections.py

It changes three files: the report, the list of what was not searched, and the list of judged ideas.
Every piece of old text must be found exactly once. Nothing is written unless all of them are found.
The checkers' remarks are in round-two/research/wave8-check-results.json.
"""
import re
import sys

REPORT = 'round-two/03-candidates_round-two.md'
GAPS = 'round-two/04-what-was-not-searched.md'
JUDGED = 'round-two/research/judged-so-far.md'

text = {p: open(p, encoding='utf-8').read() for p in (REPORT, GAPS, JUDGED)}
problems = []


def rep(path, old, new):
    n = text[path].count(old)
    if n != 1:
        problems.append('%s: found %d times, wanted once: %s' % (path, n, old[:90]))
        return
    text[path] = text[path].replace(old, new)


def between(path, start, end, new):
    """Replace everything from start up to (not including) end."""
    s = text[path]
    if s.count(start) != 1 or s.count(end) != 1 or s.find(end) < s.find(start):
        problems.append('%s: no single place between %s ... %s' % (path, start[:60], end[:60]))
        return
    i, j = s.find(start), s.find(end)
    text[path] = s[:i] + new + s[j:]


def after(path, anchor, addition):
    rep(path, anchor, anchor + addition)


# ---------------------------------------------------------------------------------------------
# 1. The report: title, head and one-page summary
# ---------------------------------------------------------------------------------------------

rep(REPORT, '# Round two: the candidates (after the exhaustive search and eight waves)',
    '# Round two: the candidates (after eight waves of search)')

rep(REPORT, '**Latest update: 29 December 2026, after an eighth wave of search.**',
    '**Latest update: 29 December 2026, after an eighth wave of search. Corrected the same day, after three fresh checkers had read it.**')

SUMMARY = '''## One-page summary

**You asked for five ideas that were never done and five that were tried and failed. I can honestly give you two and one that stand firmly. A third never-done idea, The room that dings, still counts by my rule and is now in doubt.** On 29 December one more small round of search ran, the eighth wave. It searched stores where nobody had looked for the four ideas, and found near things and no copy. It also tested 17 ideas that judges had ranked and nobody had tested. **No new idea passes: twelve fall and five came close.**

**How to read the tables.** Judges sit in panels of three. "Passed" counts the judges, of twenty-one in seven panels, who let an idea pass, with or without a reservation. I count an idea if most did. A near miss came close and did not pass. "You" in the descriptions means anyone who would use the thing.

**My pick is unchanged: Talk that melts,** the first row of the table below. Three researchers tried to prove that it exists, and none found it. All twenty-one judges put it first, and the newest panel let only this one pass without a reservation. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade.

**Never done (ranked).** The numbers are my confidence, from 1 to 10, that it is new, that people would use it, and that it can be built.

| # | Name | What it is | New | Use | Build | Passed |
|---|------|------------|-----|-----|-------|--------|
| 1 | Talk that melts | The podcast or radio show you fall asleep to keeps its voices and slowly loses its words, until there is nothing left to follow. One press brings them back. | 7 | 4 | 7 | 21 of 21 |
| 2 | Since when? | You ask how long a mark on your face has been there, and your phone shows that spot across your own old photos, with dates. | 5 | 3 | 5 | 20 of 21 |
| 3 | The room that dings (in doubt) | A phone on the shelf watches you tidy. Each thing you put away flashes clean with a note, and the hour ends as a ten-second film. | 5 | 3 | 5 | 14 of 21 |

**Why the third is in doubt.** My rule adds up all panels, and the earlier votes kept it on the list whatever the newest panel said. That panel alone knew what this wave found in Google's store, and two of its three judges call the idea a near miss: an app now makes the film from a propped phone, hardly anything shows that people want this, and things must be marked before you start. No product was found that answers each thing put away.

No fourth passes. The best of the 17 new ideas, Last orders, turns your washing-up into the sounds of an inn that you are closing. It was not found, and all six judges who read it call it a near miss, because nothing shows that people want it.

**Tried but failed (ranked).** Here the first number is my confidence that something has truly changed since the earlier attempts.

| # | Name | What it is | Who tried | Changed | Use | Build | Passed |
|---|------|------------|-----------|---------|-----|-------|--------|
| 1 | Get back the pictures you are not in | The family's photographer is hardly in any picture. It finds the days you were surely there and writes one ordinary message to the people who were with you. | Facebook Moments, 2015 to 2019. PicSee, 2025 to 2026. | 6 | 4 | 6 | 21 of 21 |

No second passes.

**What you should know**

- **"Use" is low everywhere, 3 or 4 out of 10.** Nobody was found asking for any of the four, and none has been tried on real people.
- **Camera glasses:** none of the four and none of the 17 needs them. The three ideas that do are in Part 4.
- **Two faults of mine,** found by a checker. Every panel after the first had your opinion of Since when? in its papers, though this report said that no judge knew it (Part 6). And my instructions sent researchers to search pages that two sites close to automatic readers (Part 12).
- **Is the search finished?** No, and it has no natural end. Six waves since the four were found have brought no new idea that passes. That says nothing certain about what is unsearched: more than 200 set-aside ideas, five Chinese stores, Japanese and Korean patents, old phone platforms, websites that block automatic readers, and everything that only a person can do (the list is at the top of `04-what-was-not-searched.md`). Whether to search further is your decision.

The eighth wave is in Part 12.

'''
between(REPORT, '## One-page summary\n', '---\n\n## Part 1. Never done', SUMMARY)

# ---------------------------------------------------------------------------------------------
# 2. The report: the notes under the four candidates
# ---------------------------------------------------------------------------------------------

# Talk that melts
rep(REPORT, "the one large store of mainland China that could be searched properly, with 39 wordings in Chinese",
    "the one large store of mainland China that this researcher could search properly, with 39 wordings in Chinese")
rep(REPORT, "They show that some people like talk they cannot follow at bedtime, which eases the best argument against this idea a little. They do not show that anyone wants their own show to melt, and they mean that talk without words for sleep is not itself new.",
    "I read them as a small sign that some people like such talk at bedtime. A play is not a night slept, and nothing in them shows that anyone wants their own show to melt. They also mean that talk without words for sleep is not itself new.")
rep(REPORT, "the nearest thing is a Yamaha patent of 2007 that cuts speech into short pieces",
    "the nearest thing is a Yamaha patent, filed in 2007 by its application number and now run out, that cuts speech into short pieces")

# Since when?
rep(REPORT, "This is the leading idea of the first report. Nothing in the new search changed the facts about it.",
    "This is the leading idea of the first report. As written on 26 December: nothing in that day's search changed the facts about it. What has been found since is in the notes at the end of this entry.")
after(REPORT, "I think that is right, and the judges, who did not know your view, ranked it second all the same.",
      " *Correction of 29 December: that was true of the judges up to then. This entry was later copied into the papers of every panel from the third wave on, so the eighteen judges of the six later panels had read your view. Part 6 says what that may have done.*")
rep(REPORT, "In Tencent's Android store, searched with 32 wordings in Chinese, everything that follows one spot on the skin starts from today, and everything that searches old photos stops at the person.",
    "Tencent's Android store was searched with 32 wordings in Chinese, and Apple's Chinese store beside it. Among what was found, the things that follow one spot on the skin start from today, and the things that search old photos stop at the person.")
rep(REPORT, "If it let people bring in their old photos, it would come close. The same search turned up a study of acromegaly, an illness that changes the face slowly, in which only 110 of 582 people gave usable photos of their face (European Journal of Endocrinology, reported in China on 17 October 2026; the researcher read a Chinese summary and not the paper).",
    "If it let people bring in their old photos, it would come close. One app does take old photos, and the researcher of the Japanese patents met it on the way: BodyBook, a health notebook for the iPhone, first released on 14 October 2026, with 0 ratings in Japan. It keeps dated pictures of a mole, accepts pictures that you pick from your library, and compares two of them with a slider. It does not find the spot in your old photos by itself. The Chinese search also turned up a study of acromegaly, an illness that changes the face slowly. Only 110 of its 582 people gave usable photos of their face. (European Journal of Endocrinology, reported in China on 17 October 2026. The researcher read a Chinese summary and not the paper.)")

# The room that dings
rep(REPORT, "**After the eighth wave (29 December): on the line.** Fourteen of twenty-one judges have let it pass, so by my counting rule it still counts. But two of the three judges of the eighth wave call it a near miss, and theirs is the only panel that knew what follows. A researcher searched Google's store directly, with 44 wordings in 10 languages.",
    "**After the eighth wave (29 December): in doubt.** Fourteen of twenty-one judges have let it pass, so by my counting rule it still counts. The rule adds up all panels, and thirteen of the first eighteen judges had let it pass, so it would have stayed on the list whatever the newest panel said. Two of the three judges of the eighth wave call it a near miss, and theirs is the only panel that knew what follows. A researcher searched Google's store, with 44 wordings in 10 languages put to the store's own search and with web searches limited to the store. Only the web searches brought up Stazly.")
rep(REPORT, "What is left as new is the answer to each thing put away, and that is the part whose technique is least proven. The two judges give reasons that this entry already holds: the wanting is thin,",
    "What no product was found to do is answer each thing put away. A laboratory tried that once in 2024, with three toys (point 4 below), and it is the part whose technique is least proven. The two judges name the film that Stazly now makes, and three reasons that this entry already holds: the wanting is thin,")
after(REPORT, "- *How sure I am that it is new:* 6 out of 10. Google Play and several Asian stores were covered poorly.",
      " *(29 December: now 5. Google's store and two Chinese stores have since been searched. See the note of 29 December at the top of this entry.)*")
rep(REPORT, "1 Talk that melts, 2 Since when?, 3 The room that dings, on the line. All three judges of the eighth wave put the first two in that order. Two of them put The room that dings third, and one first put Last orders, the best of the newly tested ideas, above it. After Last orders had its second test, all three put it just below The room that dings.",
    "1 Talk that melts, 2 Since when?, 3 The room that dings, in doubt. All three judges of the eighth wave put the first two in that order. Two of them put The room that dings third, and one put Last orders, the best of the newly tested ideas, above it. After Last orders had its second test, three fresh judges with the same instructions all put it just below The room that dings.")

# Get back the pictures you are not in
rep(REPORT, "Google's store was searched directly with 42 wordings in 10 languages, and two Chinese stores with 39 and 12 words. The need is named there almost word for word. CameraLink is made for people who are always behind the camera,",
    "Google's store was searched with 42 wordings in 10 languages and with web searches limited to the store, and two Chinese stores with 39 and 12 words. The need is named there almost word for word. CameraLink, which only the web searches brought up, is made for people who are always behind the camera,")

# The pick
rep(REPORT, "Their versions have twenty to thirty people, and each would drop the idea if fewer than about half still chose the melt over a plain fade at the end.",
    "Their versions have twenty to thirty people. Two would drop the idea, and the third would drop it from first place, if fewer than about half still chose the melt over a plain fade at the end, or if the half-understood words kept people listening.")

# ---------------------------------------------------------------------------------------------
# 3. The report: Part 6, keeping you out of it
# ---------------------------------------------------------------------------------------------

after(REPORT, "- No researcher or judge was told anything about you. Every prompt said that the researcher knows nothing about the person who commissioned the work and must not try to find out.",
      '''
- **A correction, found by a checker on 29 December: later judges did read one opinion of yours.** Your view of "Since when?", that it is a feature for a large photo service more than an app, stands in that idea's entry in this report (point 6). When I prepared the papers for the judges of the third wave, I copied the entries of the standing candidates from this report, shortened, and that sentence went with them. I did the same for every later panel. So the eighteen judges of the six panels from the third wave to the eighth read your view, and so did the writer of each outcome. In the eighth wave three of the five researchers of the places and the three extra judges of Last orders read it too. The judges before the third wave had not.
  - **What it may have done.** Twelve of those eighteen judges name this point in their reservation about the idea, seven of them in nearly your words. The one judge of all twenty-one who did not let the idea pass gave it as the reason. The point was not yours alone: the entry already said in my words that Apple and Google hold the library and could add it, and one judge of the first panel, who had not read your view, wrote that a large photo library could add it. But I cannot call the later judges' reservation independent of your view, and I cannot tell whether they would have judged the idea differently without it. If it moved them, it moved them against the idea, which is my reading. Seventeen of the eighteen let it pass with a reservation, as all three judges of the first panel had.
  - **A second thing.** The writers of the outcomes since the third wave were given a few words of mine that describe their reader. They concern only how plainly to write, and they were my assumption. I should have worded them as a standard of writing and not as a description of you. The words are in the thread and not here. In the stored instructions they are now reworded, with a note in each file.
  - **What stays true.** No researcher, tester, judge or writer was told who you are, and none was given anything from your memory, your chats or your other projects. In any later round the papers will leave out both your view and those words.''')

after(REPORT, "- **The fourth wave.** Its 62 researchers and judges and its one writer were told nothing about you, like all the others.",
      " *(Corrected on 29 December: the three judges of its panel and its writer read your view of \"Since when?\". See the correction above.)*")
after(REPORT, "- **The fifth, sixth and seventh waves.** Their 146 researchers, judges and writers were told nothing about you, like all the others.",
      " *(Corrected on 29 December: the six judges of their two panels and their two writers read your view of \"Since when?\". See the correction above.)*")

between(REPORT, "- **The eighth wave.** Its 34 researchers, testers, judges and writer,", "## Part 7. What I could not do",
        '''- **The eighth wave.** Which places were searched and which ideas were tested was decided by the list of what had not been searched (`04-what-was-not-searched.md`). None of its 34 researchers, testers, judges and writer, and none of the four of its follow-up, was told who you are. What goes back to you in their instructions is this: your brief, parts of which all of them read in your own words, your rule on camera glasses, which only the judges and the writer were given, and the fact that the round was kept small on purpose, which the writer was told and you had asked for. Two more things went back to you and should not have: the text on "Since when?" held your view of it, and the writer was told in a few words how to picture the reader. Both are described in the correction near the top of this part. As to the four standing candidates, the researchers in Google's store and in the Chinese stores were given the two that each had to look for, and the two patent researchers, the judges and the writer were given all four. The testers were not told what the four candidates are. Each had the idea to be tested, with the earlier judges' questions or, for a second test, what the first test had found.

''')

after(REPORT, "one auditor, 44 testers, fifteen judges and two writers. None was told anything about you.",
      " *(Corrected on 29 December: the six judges of the two panels and the two writers read your view of \"Since when?\". See Part 6.)*")

# ---------------------------------------------------------------------------------------------
# 4. The report: Part 12
# ---------------------------------------------------------------------------------------------

rep(REPORT, "To keep it small I left out two things that I had first planned, and both stay open: a second look at the ideas that were set aside, and a hunt for new ideas in the parts of life that the auditor of the fifth wave had named as thinly covered.",
    "To keep it small I left out two things that I had planned, and both stay open. One is a second look at the ideas that were set aside. The other is a hunt for new ideas in the parts of life that the auditor of the fifth wave had named as thinly covered.")
rep(REPORT, "Five tests had the full ration of searches, because judges of earlier panels had named those five ideas as deserving a test. Twelve were short, with about half the ration.",
    "Five tests were full, with up to 25 web searches each, because judges of earlier panels had named those five ideas as deserving a test. Twelve were short, with up to 12.")
rep(REPORT, "**A second researcher followed for nine of the ten ideas that survived their first test**, each with the full ration.",
    "**A second researcher followed for nine of the ten ideas that survived their first test**, each with up to 20 web searches.")
rep(REPORT, "After the follow-up, three judges of the same three kinds read the same papers with the second test of Last orders added, and judged that one idea again.",
    "After the follow-up, three fresh judges with the same instructions read the same papers with the second test of Last orders added, and judged that one idea. They are not counted among the twenty-one.")
rep(REPORT, "The follow-up added four: one tester and three judges. None was told anything about you.",
    "The follow-up added four: one tester and three judges. None was told who you are. By my mistake, the text on Since when? that the judges, the writer and three of the five researchers read still held your view of that idea (see Part 6).")

rep(REPORT, "**What the searches in the new places found: near things, and no copy.** The number after each verdict is how sure the researcher is, out of 10, that the place holds nothing that does the same job. It is a judgment.",
    "**What the searches in the new places found: near things and no copy in the stores, and too little could be read of the Japanese and Korean patents to say.** The number after a verdict is how sure the researcher is, out of 10, that the place holds nothing that does the same job. It is a judgment, and I leave it out where the researcher could not search.")

# the table of places: one verdict wording
n_near = len(re.findall(r'\| Near thing only, \d \|', text[REPORT]))
n_could = len(re.findall(r'\| Could not search, \d \|', text[REPORT]))
if (n_near, n_could) != (9, 5):
    problems.append('table of places: %d near, %d could not, wanted 9 and 5' % (n_near, n_could))
text[REPORT] = re.sub(r'\| Near thing only, (\d) \|', r'| Near thing only, \1 of 10 |', text[REPORT])
text[REPORT] = re.sub(r'\| Could not search, \d \|', '| Could not search |', text[REPORT])

rep(REPORT, "| Well: 44 wordings in 10 languages |",
    "| Well by number: 44 wordings in 10 languages in the store's own search, and web searches limited to the store. The store's own search misses small apps: Stazly came only from the web searches. |")
rep(REPORT, "| Well: 42 wordings in 10 languages. The old store pages of PicSee and Facebook Moments could not be opened. |",
    "| Well by number: 42 wordings in 10 languages in the store's own search, and web searches limited to the store. CameraLink came only from the web searches. The old store pages of PicSee and Facebook Moments could not be opened. |")
rep(REPORT, "| One store properly (Tencent's), with 39 wordings. The others could not be searched. |",
    "| One store properly (Tencent's), with 39 wordings. The vivo store was not searched for this idea, because this researcher found no working search there. Five others could not be searched. |")
rep(REPORT, "| One store properly (Tencent's), with 32 wordings |",
    "| One store properly (Tencent's), with 32 wordings, and Apple's Chinese store beside it, where SkinTrace was read. The vivo store was not searched for this idea. Five others could not be searched. |")
rep(REPORT, "| A Yamaha patent of 2007 on sound masking. It cuts speech",
    "| A Yamaha patent on sound masking, filed in 2007 by its application number and now run out. It cuts speech")
rep(REPORT, "HOKUTORU, a Japanese mole album, starts from today (1 rating in Japan). | Not really: 6 wordings. The nearest patents by title could not be opened. |",
    "HOKUTORU, a Japanese mole album, starts from today (1 rating in Japan). BodyBook, a health notebook, accepts mole pictures that you pick from your library and compares two of them with a slider. It does not find the spot by itself (0 ratings in Japan). | Not really: 6 wordings. The four nearest patents by title are unread. |")
rep(REPORT, "its use is not known. | Not really: 6 wordings. The nearest patents by title could not be opened. |",
    "its use is not known. | Not really: 6 wordings. Two of the five nearest patents by title would not open, and three were not tried. |")
rep(REPORT, "| A patent filed in 2009 on a service in which you point at a spot on a picture of your own face, with no old photos and no dates. It is listed as ceased.",
    "| A patent application of 2009 on a service in which you mark points on one picture of your face and it measures the distances and angles between them, with no old photos and no dates. It is listed as ceased.")

rep(REPORT, "The Chinese videos are a small sign that some people like talk they cannot follow at bedtime. They also show",
    "I read the Chinese videos as a small sign that some people like talk they cannot follow at bedtime. A play is not a night slept. They also show")
rep(REPORT, "- **Since when? stands, and its lead is fragile.** Everything found that follows one spot starts from today. SkinTrace would come close if it let people bring in their old photos.",
    "- **Since when? stands, and its lead is fragile.** Almost everything found that follows one spot starts from today. SkinTrace would come close if it let people bring in their old photos. BodyBook, a mole notebook with 0 ratings in Japan, accepts old photos that you pick yourself, and does not find the spot in them.")
rep(REPORT, "- **The room that dings is on the line.** Its heart, a camera that answers each thing put away, was looked for well in Google's store and not found.",
    "- **The room that dings is in doubt.** No product was found whose camera answers each thing put away, though Google's store was searched for it with many wordings.")

# the table of the 17 ideas: one verdict word in each row
rep(REPORT, "| Idea | What the tests found | The three judges |", "| Idea | What the tests found | Verdict of all three judges |")
n_falls = text[REPORT].count("| Falls, falls, falls |")
n_miss = text[REPORT].count("| Near miss, near miss, near miss |")
if (n_falls, n_miss) != (12, 3):
    problems.append('table of ideas: %d falls, %d near misses, wanted 12 and 3' % (n_falls, n_miss))
text[REPORT] = text[REPORT].replace("| Falls, falls, falls |", "| Falls |").replace("| Near miss, near miss, near miss |", "| Near miss |")
rep(REPORT, "| Near miss, near miss, near miss. The judges count it as never done. |",
    "| Near miss. It was offered as tried but failed, and the judges moved it to the never-done group. |")
rep(REPORT, "| Near miss, near miss, near miss, both before and after its second test |",
    "| Near miss, and again from three fresh judges after its second test |")
rep(REPORT, "while the furniture stood as before, and for 43% after it had been moved. |",
    "while the furniture stood as before, and for 43% after it had been moved. In ten real rooms scanned again weeks later it managed about half (49.8%). It had a full scan of each room to work from, which a family's old photos do not give. |")

rep(REPORT, "By the last test of each idea, four of the 17 already exist with hardly any users, for four more a product already does part of the job, five fall because the claim made for them does not hold, and four were not found as products.",
    "By the last test of each idea, four of the 17 already exist with hardly any users. For four more a product does part of the job. Five fall because their claim does not hold or because the need is thin. Four were not found as products.")
rep(REPORT, "- **Most already exist, at least in part.** Several of the copies are very young.",
    "- **Eight of the 17 already exist, at least in part.** Several of the copies are very young.")
rep(REPORT, "I read this as a sign that small makers now fill such gaps within months, which also bears on how long any of the four candidates would stay new.",
    "I read this as a sign that small makers now fill such gaps within months.")
rep(REPORT, "The two people who tried the prototype of 2007 expected its unchanging sounds to become boring.",
    "The two women who tried the kitchen part of the prototype of 2007 enjoyed it, and said that unchanging sounds may become boring.")
rep(REPORT, "After the second test all three judges still call it a near miss, and all three put it below the four candidates, just behind The room that dings.",
    "After the second test three fresh judges with the same instructions also call it a near miss, and all three put it below the four candidates, just behind The room that dings.")
rep(REPORT, "a standard method for recognising a room fell from 76% to 43% in a simulated flat once the furniture had been moved.",
    "a standard method for recognising a room fell from 76% to 43% in a simulated flat once the furniture had been moved, and managed about half in real rooms scanned again weeks later.")
rep(REPORT, "Their versions have twenty to thirty people, and each judge would drop it if fewer than about half still chose the melt at the end. That bar is the judges' own.",
    "Their versions have twenty to thirty people. Two judges would drop it, and the third would drop it from first place, if fewer than about half still chose the melt at the end, or if the half-understood words kept people listening. That bar is the judges' own.")
rep(REPORT, "The other two call it a near miss, because the wanting is thin, things must be marked before you start,",
    "The other two call it a near miss, because the film is now made by Stazly, the wanting is thin, things must be marked before you start,")
rep(REPORT, "In the main round one judge put it above and called it the best of the new ideas, and the other two put it below. After its second test all three put it just below.",
    "In the main round all three ranked it first among the new ideas. One put it above The room that dings, and the other two put it below. After its second test three fresh judges all put it just below.")
rep(REPORT, " All six fall for a reason that a longer search is unlikely to change, which is my judgment.",
    " The reason each one fell is in the table above.")

between(REPORT, "**A fault in my instructions.** I told the researchers to use the search page", "**What this wave did to the list of what was not searched.**",
        '''**A fault in my instructions, wider than I first wrote.** Two sites publish rules that ask automatic readers to stay off their search pages: Google's store for Android apps and Google's search for patents. Single app pages and single patent pages are open. I had never checked. The instructions for second tests have said "Search where the first researcher did not: Google Play itself" since the third wave. In this wave I also gave the researcher in Google's store the address of its search page, and I named Google's patent search and the Korean patent office's own search, whose rules bar programs as well, to the two patent researchers. What followed, by the records of this wave:

- The researcher in Google's store noticed after the first request and went on, because the task named that page: 86 wordings, one page for each, three seconds apart.
- Five of the eight second testers of the main round searched the store's own search too, with between four and about 47 wordings each. So did the first tester of Last orders, with six, and its second tester in the follow-up, with 33. The follow-up went out with the same instruction after the researcher in Google's store had written the warning, and I had not acted on it.
- The researcher of the Japanese patents sent three queries to Google's patent search before noticing, and then stopped. One second tester put four queries to it, of which one was refused, and another names Google's patent pages without saying how it used them. The Korean researcher tried it and was refused, and could not use the Korean office's own search.

The instructions forbade disguised requests and signing in, and no record mentions either. Testers of the third to the seventh wave were given the same words about Google's store and may have done the same. I have not counted them. Later rounds must be told to read a site's rules before searching it, and must not be sent to those pages. I have written that into the list of what was not searched. Little is lost by it: in this wave the web searches limited to the store found the nearest small apps, which the store's own search had missed.

''')

# ---------------------------------------------------------------------------------------------
# 5. The report: where the notes are, and how the report grew
# ---------------------------------------------------------------------------------------------

CHECK = '''The check of the update of 29 December: three fresh checkers read it before I called it finished. One compared everything said about the places with the records. One did the same for the 17 ideas, the judges and the counts. The third read the whole report as you would. They made 62 remarks. None says that a verdict, a score, a vote, a total, a patent number or a count is wrong. I looked up in the records each remark that changes a fact, and all of those held. What I corrected:

- **Your view of "Since when?" had reached the judges.** The report said that no judge knew it. The papers of every panel from the third wave on held it, because I had copied that idea's entry into them. Part 6 now says this, and what it may have done. The writers' instructions also described their reader in a few words of mine. Those are reworded in the stored instructions, with a note in each file.
- **The fault with search pages was wider than I had written.** It goes back to the third wave, and in this wave five second testers and both testers of Last orders searched Google's store directly as well. Part 12 now gives the whole account.
- The list of what was not searched said that a web search limited to Google's store finds small apps badly. The record says the opposite, and the list now does too.
- "Everything that follows one spot starts from today" left out BodyBook, which takes old photos that you pick yourself.
- "Most already exist" was wrong. Eight of the 17 do.
- A laboratory did once answer each thing put away, with three toys. The report now says "no product was found" where it said "nothing was found".
- The summary now gives the firm count first, two and one. It says that the counting rule could not have dropped The room that dings whatever the newest panel said, and that "passed" includes passing with a reservation.
- The two judges who call The room that dings a near miss also name the film that Stazly now makes. All three judges ranked Last orders first among the new ideas. The judges who read it after its second test were three fresh ones, and they are not among the twenty-one. One of the three judges would drop Talk that melts from first place and not drop it altogether.
- Smaller things: who was given which candidates and rules, the two women who tried the prototype of 2007, the figure for real rooms in the study behind This room, before, the date and state of the Yamaha patent, the Korean patent application of 2009, which Japanese patents were tried, where SkinTrace was read, the numbers of searches allowed, and the wording of the two tables in Part 12.
- The list of what was not searched now names three more things that are unchanged and open. The list of judged ideas gives the nearest thing of the second test where it differs from the first.
- Three sentences that leaned towards stopping the search are gone or shortened, and the title no longer calls the search exhaustive.

One remark I followed only in part. The reader asked for a summary of about 500 words without its tables. It has about 600, because the two faults and the explanation of the count were added. No fresh checker has read these corrections. A fourth check would have taken the round past the share of the week that I had named to you, so I compared each correction with the records myself. Take that as weaker than a fresh reading.

The remarks are in `research/wave8-check-results.json` and the notes in `research/wave8-check/`. One remark that repeated the words about the reader is shortened there. The checkers' instructions are in `workflows/wave-eight-check.js`, and the corrections were written in by `workflows/tools/wave-eight/corrections.py`.

'''
rep(REPORT, "Fifth, sixth and seventh waves: `research/wave5-outcome.md` and `research/wave67-outcome.md`",
    CHECK + "Fifth, sixth and seventh waves: `research/wave5-outcome.md` and `research/wave67-outcome.md`")

after(REPORT, "One asked to remove your view of \"Since when?\" from its entry, which needs it to show that the judges did not know that view.",
      " *(29 December: that checker was right in a way that I did not see. The entry was the text that I copied into the judges' papers, so your view reached the later judges through it. See Part 6.)*")

after(REPORT, "additions to Parts 4, 6 and 7, a pointer in Part 11, Part 12, and the closing section.",
      " The same day three fresh checkers read the update, and the corrections listed under \"Where the notes are\" were made. Two of them concern what my papers for the judges and my instructions held, and Parts 6 and 12 now say so.")

# ---------------------------------------------------------------------------------------------
# 6. The list of what was not searched
# ---------------------------------------------------------------------------------------------

rep(GAPS, "It took four rows from the list of open things in the section after this one: the ideas that judges had ranked and nobody had tested, the direct search of Google's store, the Chinese Android stores, and the Japanese and Korean patent offices.",
    "It took three rows from the list of open things in the section after this one: the ideas that judges had ranked and nobody had tested, the stores on Android (Google's own and the Chinese ones), and the Japanese and Korean patent offices.")
rep(GAPS, "The researcher found near things only. Two of them, a film from a propped phone and live rewards for vacuuming, take away part of what was new in \"The room that dings\".",
    "The researcher also made web searches limited to the store. The store's own search missed the nearest small apps, which came only from those web searches. The researcher found near things only. Two of them, a film from a propped phone and live rewards for vacuuming, take away part of what was new in \"The room that dings\".")
rep(GAPS, "The rows the auditor left open are health records as a personal archive (gap 29), older fallen ideas that never had a hearing for the other group (gap 3), e-readers and games consoles as the main home of an idea (gap 7), and the keyboard and things that two people share (gap 28).",
    '''The rows that the auditor left open are these:
  - health records as a personal archive (gap 29),
  - older ideas that fell in one group and were never considered for the other (gap 3),
  - e-readers and games consoles as the main home of an idea (gap 7),
  - the keyboard, and things that two people share (gap 28).''')
rep(GAPS, "- **Old platforms** (gap 22). Unchanged: no catalogue was found for Windows Phone, BlackBerry World, Tizen, Firefox OS, Google Glass or desktop gadgets.",
    '''- **Old platforms** (gap 22). Unchanged: no catalogue was found for Windows Phone, BlackBerry World, Tizen, Firefox OS, Google Glass or desktop gadgets.
- **The patents of the large makers** (gap 43). Unchanged: the reader of those patents reached about one patent in five or six.
- **Websites that block automatic readers.** Unchanged: Reddit, two galleries of software that people made for themselves, the large video sites' own counts, and two crowdfunding sites (the second-largest American one before March 2019, and the Korean one).
- **Small gaps in the bookkeeping.** Unchanged: gaps 11, 16, 34, 36 and 49 concern needs of round one that were closed or merged without a search of their own, and gaps 55 and 56 concern method.''')
between(GAPS, "**A caution for any later round.** The instructions of this wave named the search page", "**What came of it.** No new idea passes. Of the four candidates, three stand as before.",
        '''**A caution for any later round.** Two sites publish rules for automatic readers that close their search pages, while single app pages and single patent pages are open: Google's store and Google's search for patents. The Korean patent office's rules bar programs as well. I had not checked any of this. The instructions for second tests have said "Google Play itself" since the third wave, and the instructions of this wave named both search pages and the Korean office's search. By the records of this wave, the researcher in Google's store noticed after the first request and went on, with one page for each wording and three seconds between them. Five of the eight second testers, and both testers of "Last orders", searched the store's own search as well. The researcher of the Japanese patents sent three queries to Google's patent search before noticing, and then stopped. One second tester sent four, and the Korean researcher was refused. The instructions forbade disguised requests and signing in, and no record mentions either. Instructions for a later round must say that a site's rules are read before it is searched, must not name those pages, and must not say "Google Play itself". What is left for Google's store is a general web search limited to the store. In this wave that search found the nearest small apps, which the store's own search had missed.

''')

# ---------------------------------------------------------------------------------------------
# 7. The list of judged ideas
# ---------------------------------------------------------------------------------------------

rep(JUDGED, "Each line gives the verdicts of its tests, the nearest thing found, and what the three judges of the eighth wave said.",
    "Each line gives the verdicts of its tests, the nearest thing that the first test found, the nearest thing of the second test where that is a different one, and what the three judges of the eighth wave said.")

SECOND_NEAREST = {
    '- V29 The dub that steps aside:': "Don't Wanna Miss a Thing, a research player of Ontario Tech University that cuts to a dubbed voice when you look away from the subtitles (a study with 24 people, May 2026)",
    '- V2 The second after:': "Photo Booth Strips: Inbetween (first version 22 October 2026; 0 ratings in the seven countries checked)",
    '- Z19 The next picture was already in this one:': "Hewlett-Packard patent US 7,302,113 B2, Displaying digital images (first filed in Britain on 31 July 2001, granted 27 November 2007)",
    '- V37 The bird table:': "Merlin Bird ID (114,541 ratings in the United States on 29 December 2026), which shows the birds recently reported near you inside the app and not on the home screen",
    '- V33 The passenger who takes your side:': "Keep Yelling Assistant, a research prototype of Texas A&M and Kyungil University in which a camera sees another car cut in and a voice reacts on the driver's behalf",
    '- Y24 Last orders:': "Jingle Kitchen and Table, a research prototype of Ochanomizu University (2007) that answered real kitchen work with sound and told no story",
}
lines = text[JUDGED].split('\n')
start = next((i for i, l in enumerate(lines) if l.startswith('## Ideas tested in the eighth wave')), None)
if start is None:
    problems.append('judged-so-far.md: the eighth-wave section was not found')
else:
    for key, nearest in SECOND_NEAREST.items():
        hits = [i for i in range(start, len(lines)) if lines[i].startswith(key)]
        if len(hits) != 1 or lines[hits[0]].count(' The three judges: ') != 1:
            problems.append('judged-so-far.md: no single line for ' + key)
            continue
        i = hits[0]
        lines[i] = lines[i].replace(' The three judges: ', " The second test's nearest: " + nearest + '. The three judges: ')
    text[JUDGED] = '\n'.join(lines)
rep(JUDGED, "After its second test three judges of the same kinds judged it again: near miss, near miss, near miss.",
    "After its second test three fresh judges with the same instructions judged it: near miss, near miss, near miss.")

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
print('still "on the line":', text[REPORT].count('on the line'))
