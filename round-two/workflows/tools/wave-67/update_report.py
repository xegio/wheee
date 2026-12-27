#!/usr/bin/env python3
"""Writes the fifth, sixth and seventh waves into the report and the list of gaps, and adds the ideas of waves six
and seven to the list of judged ideas. Run once, from anywhere:

  python3 round-two/workflows/tools/wave-67/update_report.py

Every edit replaces a text that must occur exactly once, so a second run stops at the first edit."""
import os, re, json, datetime
S = os.path.dirname(os.path.abspath(__file__))
REPO = '/home/user/wheee'
R = REPO + '/round-two/research/'
now = datetime.datetime.now(datetime.timezone.utc)
mst = now - datetime.timedelta(hours=7)
STAMP = '%s MST (%s UTC)' % (mst.strftime('%H:%M'), now.strftime('%H:%M'))

def load(name):
    d = json.load(open(R + name))
    return d['result'] if 'result' in d else d

def clip(x, n):
    s = ' '.join(('' if x is None else (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False))).split())
    return s[:n] + '…' if len(s) > n else s

# ------------------------------------------------------------------ 1. the list of judged ideas
w6, w7, t67 = load('wave6-results.json'), load('wave7-results.json'), load('wave67-test-results.json')
picks = json.load(open(R + 'wave67-picks.json'))['picked']
jf = R + 'judged-so-far.md'
js = open(jf).read()
assert '## Ideas of wave six' not in js and '## Ideas of wave seven' not in js
pv = {}
for lens in ('person', 'doubter', 'brief'):
    for v in t67['panel'][lens]['verdicts']:
        pv.setdefault(v['id'], []).append(v.get('passes'))
tested = {}
for p in picks:
    t = t67['tests'].get(p['tkey']) or {}
    f, s2 = t.get('first') or {}, t.get('second')
    near = (f.get('nearest') or [{}])[0]
    v = str(f.get('verdict')) + ('; second test: ' + str(s2.get('verdict')) if s2 else '')
    for i in p['ids']:
        tested[i] = (v, near, p['root'])
out = []
for res, letter, title, n_res in ((w6, 'V', 'six', 22), (w7, 'Z', 'seven', 22)):
    byid, n = {}, 0
    for key, r in res['found'].items():
        for x in (r.get('ideas') or [])[:3]:
            if x and x.get('name'):
                n += 1; byid[letter + str(n)] = (key, x)
    assert n == res['n_ideas'] and all(byid[i['id']][1]['name'] == i['name'] for i in res['ideas']), title
    out += ['', '## Ideas of wave %s (27 December 2026): %d ideas from %d researchers' % (title, n, n_res), '',
            'Tested ideas give the verdicts of the tests, the nearest thing found, and what the three last judges said. The others were read by three first judges and not tested.', '']
    for i in sorted(byid, key=lambda k: int(k[1:])):
        key, x = byid[i]
        if i in tested:
            v, near, root = tested[i]
            judges = pv.get(i) or pv.get(root) or pv.get('Z16' if root == 'Z13' else root) or ['not judged']
            out.append('- %s %s: %s **%s.** Nearest: %s (%s). The three judges: %s.' % (i, x['name'], clip(x.get('what_it_is'), 170), v, clip(near.get('name'), 90), clip(near.get('use'), 110), ', '.join(judges)))
        else:
            out.append('- %s %s: %s **not tested.** (%s)' % (i, x['name'], clip(x.get('what_it_is'), 170), key))
out += ['', '## Ideas of wave five that were tested later (27 December 2026)', '',
        'Y5, Y20 and Y36 were tested in the run that tested waves six and seven, and Y60 was judged a second time there on its two existing tests.', '']
for root in ('Y60', 'Y5', 'Y20', 'Y36'):
    v, near, _ = tested[root]
    p = [p for p in picks if p['root'] == root][0]
    out.append('- %s %s: **%s.** The three judges of the later panel: %s.' % (root, p['name'], v, ', '.join(pv[root])))
open(jf, 'w').write(js.rstrip('\n') + '\n' + '\n'.join(out) + '\n')
print('judged-so-far.md: added', w6['n_ideas'], 'and', w7['n_ideas'], 'ideas;', len([i for i in tested if i[0] in 'VZ']), 'ids of waves six and seven tested')

# ------------------------------------------------------------------ 2. the list of gaps
gf = REPO + '/round-two/04-what-was-not-searched.md'
g = open(gf).read()
sec = open(S + '/gap-section.md').read()
assert sec.count('@@TIME@@') == 1 and g.count('\n## Why this file exists\n') == 1 and '## Where this list stands on 27 December' not in g
g = g.replace('\n## Why this file exists\n', '\n' + sec.replace('@@TIME@@', STAMP).rstrip('\n') + '\n\n## Why this file exists\n')
open(gf, 'w').write(g)
print('04-what-was-not-searched.md: section added')

# ------------------------------------------------------------------ 3. the report
rf = REPO + '/round-two/03-candidates_round-two.md'
t = open(rf).read()

def rep(old, new):
    global t
    assert t.count(old) == 1, (old[:80], t.count(old))
    t = t.replace(old, new)

def before(anchor, new):
    rep(anchor, new + anchor)

rep('# Round two: the candidates (after the exhaustive search, a third wave and a fourth wave)\n',
    '# Round two: the candidates (after the exhaustive search and seven waves)\n\n'
    '**Latest update: 27 December 2026, ' + STAMP + ', after a fifth, sixth and seventh wave of search.** You asked for the search to go on, and these three waves ran in the night of 26 to 27 December. '
    'New in this update: the one-page summary, a note under Talk that melts on a second kind of sound, a note under The room that dings, an entry in Part 1 for the idea that came closest, '
    'a line above each ranking and above the pick, additions to Parts 4, 6 and 7, Part 11, and the closing section. Everything else stands as it was written on 26 December.\n')
rep('so twelve of them are worth less than twelve independent people.', 'so eighteen of them are worth less than eighteen independent people.')

SUMMARY = '''## One-page summary

**You asked for five ideas that were never done and five that were tried and failed. I can honestly give you three and one.** That is the same count as on the evening of 26 December. You then asked for the search to go on, and three more waves ran in the night. The fifth invented in parts of life, new abilities and languages where no inventor had been sent. The sixth worked on what was already on file: it crossed, joined, widened and defended. The seventh read sources that nobody had opened. Together they brought 148 new ideas, and fresh researchers tested the 32 best. **No new idea passes.** Part 11 tells what happened.

**One idea came close, and it belongs with the pick.** It is a murmur of your own family behind a nearly closed door, made by the phone from the talk in your own old videos, to fall asleep to. Four researchers reached it separately. Three fresh researchers looked for it, and none found a product that does the whole thing. Two panels judged it: three of the six judges let it pass with a reservation, and three called it a near miss. I count only what most judges let pass, so it does not count. All six say that it may work best as a second kind of sound inside Talk that melts. It is noted there, and described in Part 1.

**My pick is unchanged: Talk that melts.** You put on the podcast, audiobook or radio show you already fall asleep to. After a while the same voices go on talking, but their words slowly come apart until there is nothing left to follow, like grown-ups talking in the next room. One press brings the words back. Three researchers in turn tried to prove that it exists, and none found it. A fourth read the studies behind it. All eighteen judges of six panels put it first. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade, where the sound just gets slowly quieter.

**Never done (ranked)**

The numbers are my confidence, from 1 to 10, that it is new, that people would use it, and that it can be built.

| # | Name | What it is | New | Use | Build |
|---|------|------------|-----|-----|-------|
| 1 | Talk that melts | The show you fall asleep to keeps its voices and slowly loses its words. | 7 | 4 | 7 |
| 2 | Since when? | You ask how long a mark on your face has been there, and your phone shows that spot across your own old photos, with dates. | 5 | 3 | 5 |
| 3 | The room that dings | A phone on the shelf watches you tidy. Each thing you put away flashes clean with a note, and the hour ends as a ten-second film. | 6 | 3 | 5 |

No fourth or fifth passes. The nearest is the family murmur described above. After it come nine ideas of the new waves that every judge of their panel calls a near miss. Part 11 lists them. From before, the nearest are "Half an ear" (live sports commentary that drops to a murmur until something happens), "The walk you know by heart", "The voice she can hear" and "the dog that is only a sound".

**Tried but failed (ranked)**

Here the first number is my confidence that something has truly changed since the earlier attempts.

| # | Name | What it is | Who tried | Changed | Use | Build |
|---|------|------------|-----------|---------------|-----|-------|
| 1 | Get back the pictures you are not in | The family's photographer is hardly in any picture. It finds the days you were surely there and writes one ordinary message to the people who were with you. | Facebook Moments, 2015 to 2019. PicSee, 2025 to 2026. | 6 | 4 | 6 |

No second passes. The nearest of the new waves is a whole route drawn as one small sketch, which is a near miss for all three judges of its panel. A room thermometer that measures the air by sound came with the strongest signs of wanting of all the new ideas, and it fell because no maker says why the earlier attempt ended. From before, the nearest are the three near misses of the fourth wave, "The adverts turn to rain" and "A radio station of real voices".

**What you should know**

- **"Use" is low everywhere, 3 or 4 out of 10.** For none of the four did anyone find people asking for it. That is the common weakness of the whole list, and seven waves of search have not cured it.
- **How firmly each one stands.** Six panels of three judges have now read these candidates, eighteen judges in all. Each judge was asked of each idea whether it honestly meets your brief. All eighteen said yes to Talk that melts and to the pictures you are not in, seventeen to Since when? and thirteen to The room that dings. A yes with a reservation counts as a yes. I count only what most of the judges let pass.
- **Why the new ideas fell.** For about two thirds of the 32, a fresh researcher found the thing itself, an older form of it or a large part of it. For every idea offered as "tried but failed", no maker says why the earlier attempt ended. Six ideas were found by nobody, but nothing shows that people want them or that they can be made to work.
- **The strongest signs of wanting belonged to an idea that fell.** Apps that claim to tell the temperature of the room have been installed tens of millions of times, although an ordinary phone has no sensor for it. Measuring it by sound was tried in an app of 2019 and has worked in one laboratory since. The idea fell on your own rule, because the maker never said why the attempt ended.
- **The simple form of Talk that melts does not depend on any other app.** Ordinary podcasts can be fetched by any player, so the app can play the programme itself. That the words can be melted well while the voices stay is my expectation and has not been tried. On an iPhone, Apple still checks every app before it enters the store. Reaching into other apps, such as television and video apps, depends on the phone's maker and on each app, and may not be possible. I would build and test the simple form first.
- **Camera glasses:** none of the 148 new ideas needs them, nor did any of the 77 of the third and fourth waves, and of the 88 before only three did. None came near the top.
- **The first step, if you choose Talk that melts,** is a listening test before any building. Twelve to twenty people who already fall asleep to talk listen at home to their own programme. Some nights the words dissolve, other nights the sound just gets slowly quieter, and at the end each person chooses. All six panels named a test of this kind. The two endings you suggested, pink noise and a warm heartbeat, can be tried in it.
- **Is the search finished?** No, and I was wrong to say so on 26 December. What I can report is how far it has gone. Every gap that was still open on my own list of what had not been searched has now had at least one researcher, and so have ten further kinds of search that an auditor named. Still open are 17 ideas that judges ranked and nobody tested, sources that refuse programs such as these researchers, and everything that only a person can do. They are listed at the top of `04-what-was-not-searched.md`. Since the four candidates were found, five waves have brought 225 more ideas and tested the 66 best, and none passes.

**How the search was done.** The first wave listed 35,886 dead products and unmet wishes. The second and third brought 116 new ideas. The fourth wrote down 6,042 research prototypes, trial findings and patents, and drew 49 more ideas from them. The fifth, sixth and seventh wrote down about 7,000 moments of life, new abilities, habits and rows of sources never opened before, and brought 148 more ideas. About 400 researchers and judges worked on all this, and none was told anything about you. Of these, 153 tried to prove that the best ideas already exist, or read their history and their studies. The details are in Parts 5, 9, 10 and 11 and in the files listed at the end.

---

'''
a, b = t.index('## One-page summary\n'), t.index('## Part 1. Never done\n')
assert t.count('## One-page summary\n') == 1 and t.count('## Part 1. Never done\n') == 1 and a < b
t = t[:a] + SUMMARY + t[b:]

before('**Added after the final report, at 22:00 MST on 26 December 2026 (05:00 UTC on 27 December): a box on the shelf, which you suggested.**',
       '**Added on 27 December 2026: a second kind of sound, found by the search.** Four researchers of the fifth and seventh waves separately reached the same idea: the murmur in the next room, made from your own family\'s voices in your own old videos. Every judge who read it says that it may fit best here, as a choice beside the podcast. The talk would stay clear for about a minute, so that you know who is behind the door, and then lose its words. You would say once whose voices may be in it and whose never. It is described in Part 1 under "Nearest to a fourth place" and in Part 11. It did not come from you. It is not a finding about what people want: one person was found who states the wish in a sentence, and nobody who asks for a product.\n\n')

before('**1. What it is.** You prop your phone on a shelf facing the messy room and press start.',
       '**After the seventh wave: still counted, and weaker.** Thirteen of eighteen judges have let it pass. One judge of each of the last three panels calls it a near miss. A researcher of the seventh wave also found a fact against the wanting behind it. In an open list of 282,333 short videos with 300,000 views or more, the 936 cleaning films had a middle value of 1.5 saves per 1,000 views, against 3.2 for all the videos. Calm films of that kind are watched in passing and seldom kept, so watching people clean is weak evidence of wanting to clean. A save is a rough sign, and the list is a sample that others compiled.\n\n')

before('### Nearest to a fifth place, not counted: the dog that is only a sound\n',
       '''### Nearest to a fourth place, not counted: The family still up

*Added on 27 December. Three of the six judges who read it let it pass with a reservation and three call it a near miss, so by my rule it does not count. The full entry, with every fact marked, is in `research/wave5-outcome.md`.*

1. **What it is.** You lie in the dark and hear your own family still talking behind a nearly closed door, with never a word you can make out. The phone makes the sound by itself from the talk in your own old videos, and lets it thin out as you fall asleep.
2. **Who needs it, and the evidence.** It is meant for people who sleep alone, have moved away or have lost someone, and more weakly for anyone who sleeps to a sound (*inference*). People do play recordings of this scene made by strangers. A Japanese one of grown-ups talking far off had 712,382 views in two months, and an English one, "Sleeping on the couch at a party", had 523,073 (*verified* by the researcher on 27 December; the two testers could not recheck the counts). A view is not a night slept, and unknown makers of the same kind of recording get 64 to 2,000 views. In a survey of 1,004 American adults paid for by a television maker in 2014, 61% said they fall asleep with the television on (*verified* by a tester). In about 70 web searches in several languages, the three testers found one person who states the wish in a plain sentence, and nobody who makes this sound from their own family by hand or asks for a product. The testers could not read the comments on the large video sites, where such a wish would most likely stand. Two studies come near and say little for it. A sleep-laboratory study of 17 people found that unfamiliar voices disturb sleep slightly more than familiar ones, and says nothing about falling asleep or about talk without words. A small study of families who were given their own recorded sounds found that listening "demanded attention and focus". A tester read both in full.
3. **What a person would do with it on an ordinary day.** At bedtime you press one button where you now start a podcast or leave the television on. The first night the phone takes a few minutes to look through your videos for calm talk. After that there is nothing to choose or keep up. Nobody has tried this (*inference*).
4. **What exists or was tried, and where the researchers looked.** No product was found that does the whole thing. A free web page called Arsaze makes any sound seem to come from behind a door and accepts a video, so a rough version can be made by hand today. Three small iPhone apps of 2026 loop your own recordings for sleep, and have 0 to 11 ratings. In 2003 the Media Lab of the Massachusetts Institute of Technology played a parent's home to a distant child with the speech made wordless, as work in progress that was never tested on listeners. The first two testers put about 100 wordings to Apple's store, of which about two thirds were refused, about 25 to Google's store and 47 to GitHub, and searched the web in seven languages. The third searched in four languages and counts the idea as partly done, because a sleep app with 46,711 ratings in the United States, White Noise, already lets people record a sound of their own home and loop it all night. Why nobody has done it: most likely a missing idea, because apps that keep a loved voice prize the words, and makers of sleep sounds record strangers or rain (*inference*).
5. **Why it could work now.** Many people now hold ten years or more of phone videos, and a phone can probably find the calm talk and blur it without sending anything away. Neither was checked (*inference*). No new ability of the phone is needed.
6. **The best argument against it.** What comforts the child is that the parents are really there, and a recording cannot give that. With the words gone, your family may sound like anybody's. If you do recognise them, they may keep you awake or hurt, most of all when one of them has died. Phone videos may hold no ten minutes of calm talk. And the free tools to do it by hand exist, and nobody was found using them this way.
7. **Confidence.** The judges' range is 5 to 6 that it is new, 3 to 4 that people would use it, and 6 to 7 that it can be built.

''')

before('**After the fourth wave** the ranking is unchanged. All three judges of the fourth panel gave it as 1 Talk that melts',
       '**After the seventh wave** the ranking is unchanged: 1 Talk that melts, 2 Since when?, 3 The room that dings. All six judges of the fifth and sixth panels put the three in that order. They placed the family murmur between second and fourth, and it does not count.\n\n')
before('**After the fourth wave** there is still one candidate in this group, Get back the pictures you are not in',
       '**After the seventh wave** there is still one candidate in this group, Get back the pictures you are not in, first for all six judges of the fifth and sixth panels. The new ideas nearest to it are described in Part 11.\n\n')
before('**After the fourth wave the pick stands again.**',
       '**After the seventh wave the pick stands.** All six judges of the fifth and sixth panels chose Talk that melts as the best of everything. Each named the listening test described below as the one thing that would change their mind. What they hold against it has not changed either: nobody has asked for it, and a plain fade may do as well.\n\n')
rep('None of the 28 ideas of the third wave and none of the 49 of the fourth needs glasses.',
    'None of the 28 ideas of the third wave and none of the 49 of the fourth needs glasses. None of the 148 ideas of the fifth, sixth and seventh waves needs them either.')
before('## Part 7. What I could not do, and what you can check in ten minutes each\n',
       '- **The fifth, sixth and seventh waves.** Their 146 researchers, judges and writers were told nothing about you, like all the others. Where they were sent was decided by the list of what had not been searched (`04-what-was-not-searched.md`) and by an auditor who read that list against the records. Nothing in their instructions goes back to you, except that the search went on because you asked for it. One thing may have steered them, and it comes from the project and not from you: every researcher was told what the four standing candidates are, so as not to hand them back. The idea that came closest is a relative of the pick, and that may be part of the reason.\n\n')
before('## Part 8. How the five lessons of round one were used\n',
       '7. **The family murmur.** Scroll through the videos on your phone and look for calm grown-up talk without shouting, wind or music. If you cannot find about ten minutes in all, the idea fails for you before it begins. Then put one such video through the free web page Arsaze, with its muffled sound, and listen in the dark. Notice whether you can still tell who is speaking, and whether you relax or strain to follow. One tester opened that page, and none tried it.\n\n')

PART11 = open(S + '/part11.md').read()
assert '@@' not in PART11
before('## The choice is now yours\n', PART11.rstrip('\n') + '\n\n')
rep('## The choice is now yours\n\nYou can take one of the four, or none. I have designed and built nothing, and I will start nothing, not even the listening test, until you say so.',
    '## Where this leaves you\n\nNothing here needs an answer by any date. I have designed and built nothing, and I will start nothing, not even the listening test, until you say so. Three things are open to you whenever you like: to take one of the four, to take none, or to have more searched. What is still unsearched is listed at the top of `04-what-was-not-searched.md`.')
before('The check of the evening\'s text: two fresh checkers read it before I called this report finished.',
       'Fifth, sixth and seventh waves: `research/wave5-outcome.md` and `research/wave67-outcome.md` (the outcomes, each written by a researcher from the records; I compared their verdicts, scores and rankings with the records), `research/wave5-results.json`, `research/wave5-test-results.json`, `research/wave6-results.json`, `research/wave7-results.json`, `research/wave67-picks.json` and `research/wave67-test-results.json` (everything the researchers and judges returned), `research/wave5/`, `research/wave6/` and `research/wave7/` (their notes), `research/wave5-tests/` and `research/wave67-tests/` (the testers\' notes), `research/wave5/gaps-after-four-waves.md` (the auditor), `research/judged-so-far.md` (every idea of all seven waves with its verdicts), `workflows/wave-five.js`, `workflows/wave-five-test.js`, `workflows/wave-six.js`, `workflows/wave-seven.js` and `workflows/wave-67-test.js` (their instructions), and `workflows/tools/` (how those were built and rehearsed, and how this update was written into the report).\n\n')
open(rf, 'w').write(t)
print('report updated:', len(t), 'characters, stamp', STAMP)
