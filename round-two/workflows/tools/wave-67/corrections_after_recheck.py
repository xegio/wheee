#!/usr/bin/env python3
"""Second round of corrections, after a fourth checker (workflows/wave-67-recheck.js)
had read the first round against the remarks and the records.

Run once from the repository root. Every edit asserts that its anchor occurs exactly once.
It also shortens, in the tool files of this folder and in two older files, the old wording
of sentences about the person that the first round had made general in the report.
That part is described in words below and no longer holds the old wording.
"""
import json

RF = 'round-two/03-candidates_round-two.md'


def rep(t, old, new):
    c = t.count(old)
    assert c == 1, (c, old[:90])
    return t.replace(old, new)


def between(t, start, end, new):
    assert t.count(start) == 1, (t.count(start), start[:90])
    i = t.index(start)
    j = t.index(end, i + len(start))
    return t[:i] + new + t[j:]


OUT = {}
t = open(RF).read()

# the summary: seven waves had six panels, so a panel follows a round of tests, not a wave
t = rep(t, 'After each wave three judges, called a panel, say of every tested idea',
        'After each round of tests three judges, called a panel, say of every tested idea')

# Part 6: who read what in the person's words
t = rep(t, 'your brief and your later rule on camera glasses, which the judges read in your own words, and the fact that the search went on because you asked.',
        'your brief, parts of which the researchers, testers and judges read in your own words, your later rule on camera glasses, which the judges were given, and the fact that the search went on because you asked.')

# Part 11, the table: two of the three researchers offered the runner as tried but failed
t = rep(t, 'Offered as tried but failed by one of them. |', 'Offered as tried but failed by two of them. |')

# Part 11, the second wall
t = between(t, '- **No cause that has since gone away.**', '- **Where nothing exists, nothing shows the wanting.**',
            '''- **No change since the earlier attempts that helps.** Twelve of the 32 were offered by their inventors as "tried but failed". For eleven of them no cause of the earlier failure was found that has since gone away. For most of these, no maker says why the attempt stopped, or the thing is still on sale. For the route sketch, the owner of the old map site says why that site was closed in 2006: everyone was moved to maps that you drag and zoom. The sketch most likely went down with the site (*inference*), and that change has not been reversed. The twelfth is the alarm that wakes you with your story. Its maker says why it broke: newer iPhone software stopped letting its alarm ring reliably, and Apple has since repaired that. But another podcast alarm has already used the repair and has 82 ratings in the United States, and the app that does the whole idea did not need the repair and has about four. Your rule asks what is different now. For the eleven that question has no honest answer, and for the twelfth the answer has already been tried.
''')

# Part 11, what was new: what the fifty wordings are
t = rep(t, 'People ask their phone how warm the room is, in six languages and about fifty wordings, and install by the million apps that can only estimate it, from the phone\'s own warmth or from the weather outside.',
        'People ask search engines for a temperature from their phone, in six languages and fifty wordings, 32 of which name the room or the house. They install by the million apps that can only estimate it, from the phone\'s own warmth or from the weather outside.')

# the account of the check
t = rep(t, 'I looked up in the records each remark that changes a fact, and all of those held. What I corrected:\n\n- The report said that no maker says why an earlier attempt ended. One maker does, for the alarm that wakes you with your story, and one owner does, for the route map. Neither cause helps the idea, and Part 11 now says exactly that.',
        'I looked up in the records each remark that changes a fact. They held, with one exception: the two checkers counted the ideas offered as "tried but failed" differently, ten and twelve, and twelve is right by the group that each researcher gave. What I corrected:\n\n- The report said that no maker says why an earlier attempt ended. One maker does, for the alarm that wakes you with your story, and one owner says why the site that carried the route map was closed. Neither helps the idea, and Part 11 now says exactly that.')
t = rep(t, 'Their remarks are in `research/wave67-check-results.json` and their notes in `research/wave67-check/`. A few remarks that quoted wording about you are shortened there. Their instructions are in `workflows/wave-67-check.js`.',
        'A fourth checker then read my corrections against the remarks and the records. It found that I had corrected one paragraph of Part 11 wrongly: which podcast alarm has how many ratings, and what the owner of the route map had really said. It also found one row of the table, two smaller wordings, and old sentences about you that the correction script still held. All of these are corrected.\n\nThe remarks are in `research/wave67-check-results.json` and `research/wave67-recheck-results.json`, and the notes in `research/wave67-check/`. A few remarks that quoted wording about you are shortened there, and so is one sentence of the instructions. The instructions are in `workflows/wave-67-check.js` and `workflows/wave-67-recheck.js`.')
OUT[RF] = t
print('report:', len(t), 'characters')

# ---------------------------------------------------------------- old wording about the person in tool files
# What this block did, in words. Its search text was the old wording itself, so the
# block was replaced by this description once it had run, and the script cannot be run again.
#   - tools/wave-67/corrections.py: seven anchors that held old sentences about the person
#     were replaced by the note "(old wording about the person, shortened after the run)".
#   - tools/wave-67/part11.md: "Why they were run" and "What it cost" were given their
#     corrected form, and a line at the top says so.
#   - workflows/wave-67-check.js: one sentence of the reader's instructions was shortened.
#   - tools/wave-four/apply_check_fixes.py: one sentence that the report no longer has was taken out.
#   - STATUS.md: one quotation of 26 December was put in general words.

# ---------------------------------------------------------------- the fourth checker's answer, with one quote shortened
src = '/tmp/claude-0/-home-user/207823a6-9164-5542-b5d3-10dff29ad678/scratchpad/recheck-full.json'
r = json.load(open(src))
n = 0
for prob in r['recheck']['new_problems']:
    if prob.get('kind') == 'personal':
        prob['quote'] = '(shortened)'
        prob['shortened'] = True
        n += 1
OUT['round-two/research/wave67-recheck-results.json'] = json.dumps(r, indent=1, ensure_ascii=False)
# every edit has passed its check: write everything now
for path, text in OUT.items():
    open(path, 'w').write(text)
print('written:', len(OUT), 'files; recheck remarks shortened:', n)

# Two wordings were then touched by hand in the report: what the owner of the old map site
# wrote in 2006 (that the site was ending and that everyone had to move to its new maps),
# and the line in the account of the check about what the instructions quote.
