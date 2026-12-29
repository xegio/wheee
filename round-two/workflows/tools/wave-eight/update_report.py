#!/usr/bin/env python3
"""Writes the eighth wave into the report, the list of gaps and the list of judged ideas. Run once, from anywhere:

  python3 round-two/workflows/tools/wave-eight/update_report.py

Every edit replaces or follows a text that must occur exactly once, so a second run stops at the first edit.
The texts of Part 12 and of the new section of the gap list are in part12.md and gap-section.md beside this file."""
import os, json

S = os.path.dirname(os.path.abspath(__file__))
REPO = '/home/user/wheee'
R = REPO + '/round-two/research/'


def load(name):
    d = json.load(open(R + name))
    return d['result'] if 'result' in d else d


def clip(x, n):
    s = ' '.join(('' if x is None else (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False))).split())
    return s[:n] + '…' if len(s) > n else s


w8, y24 = load('wave8-results.json'), load('wave8-y24-results.json')
picks = json.load(open(R + 'wave8-picks.json'))['picked']
LENSES = ('person', 'doubter', 'brief')

# What the follow-up found for Last orders, checked here against its record so that the texts below cannot drift.
assert y24['second']['verdict'] == 'stands as never done'
assert [y24['panel'][l]['passes'] for l in LENSES] == ['near miss'] * 3
assert [w8['panel'][l]['overall_pick'][:2] for l in LENSES] == ['S1'] * 3

Y = {
    '@@Y24_JUDGES_DONE@@': 'After the follow-up, three judges of the same three kinds read the same papers with the second test of Last orders added, and judged that one idea again.',
    '@@Y24_RUNS@@': 'four: one tester and three judges',
    '@@Y24_SECOND@@': 'A short test and a full second test, and no product was found that hears the work and moves a story along because of it. Prototypes of 2007, 2013 and 2018 answered real housework with sound and told no story. People do pretend to close an inn while they clean, with free tavern music, and nobody was found asking for sound that answers.',
    '@@Y24_JUDGES_CELL@@': 'Near miss, near miss, near miss, both before and after its second test',
    '@@Y24_PARA@@': '- **Last orders, the best of the new ideas.** Two researchers found nothing that hears your housework and moves a story along because of it, so it holds as never done, though narrowly: prototypes of 2007, 2013 and 2018 already answered real dishes or appliances with sound, without a story. What it lacks is wanting. People who like to pretend already do so for nothing, with tavern music or in their heads. By the count of the researcher who proposed it, a tavern video made for cleaning to a deadline drew 12,424 views in 22 months, against 415,805 for the tavern music alone. Neither tester could confirm those counts. The two people who tried the prototype of 2007 expected its unchanging sounds to become boring. In a study of 2018, a program that recognises household sounds was right about four times in five, which is enough to tell that dishes are being washed and not enough to answer each plate. After the second test all three judges still call it a near miss, and all three put it below the four candidates, just behind The room that dings.',
    '@@Y24_ABOVE@@': 'In the main round one judge put it above and called it the best of the new ideas, and the other two put it below. After its second test all three put it just below.',
    '@@Y24_GAP@@': 'For "Last orders" it answered 4 of 14 wordings in the first test and 9 of 27 attempts in the second.',
}


def fill(text):
    for k, v in Y.items():
        text = text.replace(k, v)
    assert '@@' not in text, text[text.index('@@'):][:60]
    return text


# ------------------------------------------------------------------ 1. the list of judged ideas
jf = R + 'judged-so-far.md'
js = open(jf).read()
assert '## Ideas tested in the eighth wave' not in js
pv = {}
for lens in LENSES:
    for v in w8['panel'][lens]['verdicts']:
        pv.setdefault(v['id'], []).append(v.get('passes'))
out = ['', '## Ideas tested in the eighth wave (29 December 2026)', '',
       'These 17 ideas of waves five, six and seven were ranked by their first judges and stood as "not tested" until 29 December. Each line gives the verdicts of its tests, the nearest thing found, and what the three judges of the eighth wave said. The fuller record is `wave8-results.json`, and for Last orders also `wave8-y24-results.json`.', '']
marked = 0
SHORT = {'V8': 'Like the evening on the pier', 'V37': 'The bird table', 'V33': 'The passenger who takes your side', 'V23': 'Never together'}
for p in picks:
    t = w8['tests'][p['tkey']]
    f, s2 = t['first'], t.get('second')
    if p['root'] == 'Y24':
        s2 = y24['second']
    near = (f.get('nearest') or [{}])[0]
    v = '%s (%s first test)' % (f['verdict'], 'full' if p['full'] else 'short')
    v += '; second test: ' + s2['verdict'] if s2 else '; no second test'
    judges = ', '.join(pv[p['root']])
    if p['root'] == 'Y24':
        judges += '. After its second test three judges of the same kinds judged it again: ' + ', '.join(y24['panel'][l]['passes'] for l in LENSES)
    name = SHORT.get(p['root']) or p['name'].split(' (')[0]
    out.append('- %s %s: **%s.** Nearest: %s (%s). The three judges: %s.' % (p['root'], name, v, clip(near.get('name'), 90), clip(near.get('use'), 110), judges))
    for i in p['ids']:
        lines = [ln for ln in js.split('\n') if ln.startswith('- %s ' % i)]
        assert len(lines) == 1 and lines[0].count('**not tested.**') == 1, (i, len(lines))
        js = js.replace(lines[0], lines[0].replace('**not tested.**', '**not tested then; tested in the eighth wave, see the end of this file.**'))
        marked += 1
js_new = js.rstrip('\n') + '\n' + '\n'.join(out) + '\n'

# ------------------------------------------------------------------ 2. the list of what was not searched
gf = REPO + '/round-two/04-what-was-not-searched.md'
gs = open(gf).read()
anchor = '## Where this list stands on 27 December 2026, after seven waves'
assert gs.count(anchor) == 1 and '29 December 2026, after eight waves' not in gs
gs_new = gs.replace(anchor, fill(open(S + '/gap-section.md').read()).rstrip('\n') + '\n\n' + anchor)

# ------------------------------------------------------------------ 3. the report
rf = REPO + '/round-two/03-candidates_round-two.md'
rs = open(rf).read()


def rep(old, new):
    global rs
    assert rs.count(old) == 1, (rs.count(old), old[:90])
    rs = rs.replace(old, new)


def before(anchor, new):
    rep(anchor, new + anchor)


def after(anchor, new):
    rep(anchor, anchor + new)


def between(a, b, new):
    """Replaces everything from the start of a up to the start of b."""
    global rs
    assert rs.count(a) == 1 and rs.count(b) == 1, (rs.count(a), rs.count(b), a[:60])
    i, j = rs.index(a), rs.index(b)
    assert i < j
    rs = rs[:i] + new + rs[j:]


# --- the head
rep('# Round two: the candidates (after the exhaustive search and seven waves)',
    '# Round two: the candidates (after the exhaustive search and eight waves)')
rep('**Latest update: 27 December 2026, after a fifth, sixth and seventh wave of search.**',
    '**Latest update: 29 December 2026, after an eighth wave of search.**')
rep('so eighteen of them are worth less than eighteen independent people.',
    'so twenty-one of them are worth less than twenty-one independent people.')

# --- the one-page summary
SUMMARY = '''## One-page summary

**You asked for five ideas that were never done and five that were tried and failed. I can honestly give you three and one, and the third of the three is now on the line.** On 29 December one more round of search ran, kept small on purpose, which I call the eighth wave. It looked for the four ideas in places where nobody had searched, and it tested the 17 ideas that earlier judges had ranked and nobody had tested. **No new idea passes: twelve fall and five came close. The room that dings lost ground.**

**How to read the verdicts.** After each round of tests three judges, called a panel, say of every tested idea that it passes, passes with a reservation, is a near miss (it came close) or falls. I count an idea only if most of its judges let it pass. "Passed" in the tables is how many of the twenty-one judges of seven panels let each idea pass.

**My pick is unchanged: Talk that melts.** You put on the podcast, audiobook or radio show you already fall asleep to. After a while the same voices go on talking, but their words slowly come apart until there is nothing left to follow, like grown-ups talking in the next room. One press brings the words back. Its simple form depends on no other app. Three researchers tried to prove that it exists, and none found it. All twenty-one judges put it first. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade.

**Never done (ranked).** The numbers are my confidence, from 1 to 10, that it is new, that people would use it, and that it can be built.

| # | Name | What it is | New | Use | Build | Passed |
|---|------|------------|-----|-----|-------|--------|
| 1 | Talk that melts | The show you fall asleep to keeps its voices and slowly loses its words. | 7 | 4 | 7 | 21 of 21 |
| 2 | Since when? | You ask how long a mark on your face has been there, and your phone shows that spot across your own old photos, with dates. | 5 | 3 | 5 | 20 of 21 |
| 3 | The room that dings (on the line) | A phone on the shelf watches you tidy. Each thing you put away flashes clean with a note, and the hour ends as a ten-second film. | 5 | 3 | 5 | 14 of 21 |

**Why the third is on the line.** By my counting rule it still counts. But the newest panel is the only one that knew what a direct search of Google's store found, and two of its three judges call the idea a near miss. Nothing was found that watches a room and answers each thing put away, but the film from a propped phone now exists, and so do live rewards for vacuuming. Counted by the newest panel alone, you would have two and one.

No fourth passes. The nearest is still a murmur of your own family behind a nearly closed door (Part 1). The best of the 17 ideas tested now is Last orders, in which your own washing-up becomes the sounds of an inn that you are closing. Two researchers did not find it, and all three judges call it a near miss, because nothing shows that people want it.

**Tried but failed (ranked).** Here the first number is my confidence that something has truly changed since the earlier attempts.

| # | Name | What it is | Who tried | Changed | Use | Build | Passed |
|---|------|------------|-----------|---------|-----|-------|--------|
| 1 | Get back the pictures you are not in | The family's photographer is hardly in any picture. It finds the days you were surely there and writes one ordinary message to the people who were with you. | Facebook Moments, 2015 to 2019. PicSee, 2025 to 2026. | 6 | 4 | 6 | 21 of 21 |

No second passes, and none of the ideas tested now came near in this group.

**What you should know**

- **The new places.** Google's store, searched directly for two of the ideas, and two Android stores of mainland China hold near things and no copy. Five other Chinese stores could not be searched, and Japanese and Korean patents hardly at all.
- **"Use" is low everywhere, 3 or 4 out of 10.** Nobody was found asking for any of the four, and none has been tried on real people. One small sign for the pick: in China, videos of talk that cannot be followed are played for falling asleep, the clearest about 505,000 times. That is a taste for such talk, not a wish to have your own show melt.
- **Camera glasses:** none of the 17 ideas needs them.
- **Is the search finished?** No, and a search of this kind has no natural end. Since the four were found, six waves have brought no new idea that passes. Still open, among other things: more than 200 set-aside ideas that were never tested, five Chinese stores, Japanese and Korean patents, old phone platforms, websites that block automatic readers, and everything that only a person can do. Whether to search further is your decision. The list is at the top of `04-what-was-not-searched.md`.

The eighth wave is in Part 12, with the whole search in numbers at its end.

'''
between('## One-page summary\n', '---\n\n## Part 1. Never done', SUMMARY)

# --- a note under each of the four candidates
before('**Added after the report, on 26 December 2026: two endings you suggested.**',
       '**After the eighth wave (29 December): it stands, and one more place was searched.** A researcher searched Tencent\'s Android store, the one large store of mainland China that could be searched properly, with 39 wordings in Chinese. No app there melts your own programme. What the researcher did find are videos on the Chinese video site Bilibili under the name "fish-tank effect": ready-made human talk that cannot be made out, played for falling asleep. The clearest has 504,869 plays (read by the researcher on 29 December 2026). They show that some people like talk they cannot follow at bedtime, which eases the best argument against this idea a little. They do not show that anyone wants their own show to melt, and they mean that talk without words for sleep is not itself new. In the Japanese patent records, which could be searched only poorly, the nearest thing is a Yamaha patent of 2007 that cuts speech into short pieces and reorders them so that it cannot be understood, for privacy in meeting rooms. Making a voice meaningless is therefore an old technique. Four Japanese patents and four Korean ones that look near by their titles are unread, and Part 12 lists them. All three judges of the eighth wave let the idea pass and put it first. My confidence is unchanged.\n\n')

before('### 3. The room that dings',
       '**After the eighth wave (29 December): it stands, and its lead is fragile.** In Tencent\'s Android store, searched with 32 wordings in Chinese, everything that follows one spot on the skin starts from today, and everything that searches old photos stops at the person. The nearest thing is SkinTrace, an iPhone app first released on 10 December 2026, with 0 ratings in Apple\'s Chinese store. You choose one small area of your face and see that spot by date, but its description names only photos taken from now on. If it let people bring in their old photos, it would come close. The same search turned up a study of acromegaly, an illness that changes the face slowly, in which only 110 of 582 people gave usable photos of their face (European Journal of Endocrinology, reported in China on 17 October 2026; the researcher read a Chinese summary and not the paper). The researcher and all three judges take that as support for the fear that the answer will often be "cannot tell". All three judges of the eighth wave let the idea pass with a reservation. The patent records of Japan and Korea could not really be searched for it, and seven patents that look near by their titles are unread (Part 12).\n\n')

before('**1. What it is.** You prop your phone on a shelf facing the messy room and press start.',
       '**After the eighth wave (29 December): on the line.** Fourteen of twenty-one judges have let it pass, so by my counting rule it still counts. But two of the three judges of the eighth wave call it a near miss, and theirs is the only panel that knew what follows. A researcher searched Google\'s store directly, with 44 wordings in 10 languages. This entry names that store among the places that had been covered poorly. Nothing there watches a room with a still camera and answers each thing put away, and nothing in the two Chinese stores that could be searched does. But two parts of the idea can no longer be called new. Stazly, first released on 4 December 2026 (10+ installs), makes a short film with music from a propped phone while you do a job, and it does not look at the room. AR Cleaning, a Japanese app by Hitachi (1,000+ installs; a press report dates its announcement to August 2024), rewards vacuuming live in the camera picture, for floors only. What is left as new is the answer to each thing put away, and that is the part whose technique is least proven. The two judges give reasons that this entry already holds: the wanting is thin, things must be marked before you start, and the phone cannot tell "put away" from "moved to the bed". The third judge lets it pass narrowly, because the heart of the idea was looked for well and not found. I have lowered my confidence that it is new from 6 to 5. It stays in the table, marked, and I would not lean on it. The patent records of Japan and Korea could not be searched for it.\n\n')

rep('**7. My confidence.** New 6. Use 3. Build 5. The final judges gave 6 to 7, 3 to 4, and 4 to 5.',
    '**7. My confidence.** New 6. Use 3. Build 5. The final judges gave 6 to 7, 3 to 4, and 4 to 5. *(29 December: New is now 5, for the reason in the note at the top of this entry. The judges of the eighth wave gave 5 to 6, 3 and 4.)*')

before('### 2. A radio station of real voices, made for one listener',
       '**After the eighth wave (29 December): it stands, and the need turns out to be noticed.** Google\'s store was searched directly with 42 wordings in 10 languages, and two Chinese stores with 39 and 12 words. The need is named there almost word for word. CameraLink is made for people who are always behind the camera, and offers a shared album and reminders for pictures still to be taken (100+ installs, 20 months after its first release). Xiangtu, a Chinese app, names the photographer as the one who lacks pictures, and answers with a shared album that the others must fill (1,352 downloads in Tencent\'s store, 30,000 in vivo\'s, 634 ratings in Apple\'s Chinese store). Every maker found answers the need with sharing that other people must join. The form that needs one person and one ordinary message was not found. That supports the account of why the earlier products failed. It also means that nobody should call the need unnoticed, and the low use of CameraLink is a weak sign against strong demand. All three judges of the eighth wave let the idea pass with a reservation. The Japanese patent records could not be searched for it, and two Korean patents with the nearest titles refused to open (Part 12).\n\n')

# --- the rankings and the pick
before('**After the seventh wave** the ranking is unchanged: 1 Talk that melts, 2 Since when?, 3 The room that dings.',
       '**After the eighth wave** the order is unchanged, and third place is no longer firm: 1 Talk that melts, 2 Since when?, 3 The room that dings, on the line. All three judges of the eighth wave put the first two in that order. Two of them put The room that dings third, and one first put Last orders, the best of the newly tested ideas, above it. After Last orders had its second test, all three put it just below The room that dings.\n\n')
before('**After the seventh wave** there is still one candidate in this group, Get back the pictures you are not in,',
       '**After the eighth wave** there is still one candidate in this group, Get back the pictures you are not in. It is the only one that the three judges of the eighth wave ranked here. They say that the group has no near miss this time, because none of the newly tested ideas offered for it has a documented cause of failure that has since changed.\n\n')
before('**After the seventh wave the pick stands.**',
       '**After the eighth wave the pick stands.** All three judges of the eighth wave chose Talk that melts, as the eighteen before them did. Each again named a listening test as the thing that would change their mind. Their versions have twenty to thirty people, and each would drop the idea if fewer than about half still chose the melt over a plain fade at the end. What they hold against it is unchanged: the habit is shown, and the wish for melting words is not.\n\n')

# --- Parts 4, 6 and 7
rep('None of the 148 ideas of the fifth, sixth and seventh waves needs them either.',
    'None of the 148 ideas of the fifth, sixth and seventh waves needs them either, and so none of the 17 that the eighth wave tested does.')
before('## Part 7. What I could not do, and what you can check in ten minutes each',
       '- **The eighth wave.** Its 34 researchers, testers, judges and writer, and the four of its follow-up, were told nothing about you, like all the others. Which places were searched and which ideas were tested was decided by the list of what had not been searched (`04-what-was-not-searched.md`). What goes back to you in their instructions is your brief, parts of which they read in your own words, and your rule on camera glasses. The writer of the outcome was also told that the round had been kept small on purpose, and you had asked for that. Nothing else in them goes back to you. The five researchers of the places and the judges were given the four standing candidates, because their work was about them. Each tester was given only the idea to be tested.\n\n')
after('One tester opened that page, and none tried it.\n',
      '8. **The room that dings.** Look up Stazly in Google\'s store, the app that the eighth wave found, or film yourself tidying with any time-lapse camera and add music. If the film alone gives you the pleasure, what is left of the idea is the note for each thing.\n9. **Talk that cannot be followed.** On Bilibili, search for 鱼缸效应, the "fish-tank effect" that the eighth wave found, and listen to one of the videos for a minute.\n')

# --- Part 11 gets a pointer, and Part 12 is new
before('- **Seventeen ideas were ranked by their first judges and not tested,** for lack of budget.',
       '*(Note of 29 December: the eighth wave has since tested these seventeen ideas and searched some of the places named below. See Part 12.)*\n\n')
before('## Where this leaves you', fill(open(S + '/part12.md').read()).rstrip('\n') + '\n\n')

# --- the closing sections
rep('Nothing here needs an answer by any date. I have designed and built nothing, and I will start nothing, not even the listening test, until you say so. Three things are open to you whenever you like: to take one of the four, to take none, or to have more searched.',
    'Nothing here needs an answer by any date. I have designed and built nothing, and I will start nothing, not even the listening test, until you say so. I will also search no further unless you say so, because the eighth wave was the one round you had agreed to. Three things are open to you whenever you like: to take one of the four, to take none, or to have more searched.')
after('## Where the notes are\n\n',
      'Eighth wave: `research/wave8-outcome.md` (the outcome of the main round, written by a researcher from the records before Last orders had its second test; I compared its verdicts, scores and rankings with the records and looked up the deciding fact for each idea in the tester\'s own record, and I did not open the testers\' sources again), `research/wave8-results.json` and `research/wave8-y24-results.json` (everything the researchers and judges returned), `research/wave8-picks.json` (the 17 ideas and the five places as they were given out), `research/wave8-places/` and `research/wave8-tests/` (their notes), `research/judged-so-far.md` (every idea of all eight waves with its verdicts), `workflows/wave-eight.js` and `workflows/wave-eight-y24.js` (their instructions), and `workflows/tools/wave-eight/` (how those were built and rehearsed, and how this update was written into the report).\n\n')
rs = rs.rstrip('\n') + '\n\n**The update of 29 December 2026, after an eighth wave.** New in it: the one-page summary, a note under each of the four candidates, a line above each ranking and above the pick, additions to Parts 4, 6 and 7, a pointer in Part 11, Part 12, and the closing section.\n'
# Nothing is written until every edit above has found its place.
open(jf, 'w').write(js_new)
print('judged-so-far.md: 17 ideas added,', marked, 'older lines marked')
open(gf, 'w').write(gs_new)
print('04-what-was-not-searched.md: section added')
open(rf, 'w').write(rs)
print('03-candidates_round-two.md: updated,', len(rs.split('\n')), 'lines')
