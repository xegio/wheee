#!/usr/bin/env python3
"""Updates round-two/03-candidates_round-two.md after the fourth wave. Every edit asserts that the old text is there."""
import subprocess, datetime, sys
P = '/home/user/wheee/round-two/03-candidates_round-two.md'
s = open(P).read()
now = datetime.datetime.now(datetime.timezone.utc)
mst = now - datetime.timedelta(hours=7)
STAMP = '%s MST (%s UTC on %d December)' % (mst.strftime('%H:%M'), now.strftime('%H:%M'), now.day)

def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (s.count(old), old[:80])
    s = s.replace(old, new)

# ---- E1 title, E2 header
rep('# Round two: the candidates (after the exhaustive search and a third wave)',
    '# Round two: the candidates (after the exhaustive search, a third wave and a fourth wave)')
rep('**Updated the same day at 14:45 MST (21:45 UTC) after a third wave of search.** New since the morning:',
    '**Updated the same day at 14:45 MST (21:45 UTC) after a third wave of search, and again at ' + STAMP + ' after a fourth wave.** New in the evening update: the one-page summary, points 5 and 7 of Talk that melts, a note at the top of The room that dings, a line above each ranking and above the pick, additions to Parts 4, 6 and 7, and Part 10. New since the morning:')
rep('*inference* means reasoning. Nothing here has been tried on real people.',
    '*inference* means reasoning. None of the four candidates has been tried on real people.')

# ---- E3 summary
a = s.index('**You asked for five ideas that were never done and five that were tried and failed.')
b = s.index('---\n\n## Part 1. Never done')
SUMMARY = '''**You asked for five ideas that were never done and five that were tried and failed. I can honestly give you three and one.** That has not changed since this afternoon. You then chose a different kind of search, and it ran this evening: a fourth wave that looked only where real people had already tried things. It found no new idea that passes. Part 10 tells what happened.

**My pick is unchanged: Talk that melts.** You put on the podcast, audiobook or radio show you already fall asleep to. After a while the same voices go on talking, but their words slowly come apart until there is nothing left to follow, like grown-ups talking in the next room. One press brings the words back. Four researchers in turn tried to prove that it exists, and none found it. All twelve judges of four panels put it first. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade.

**Never done (ranked)**

| # | Name | What it is | New | Use | Build |
|---|------|------------|-----|-----|-------|
| 1 | Talk that melts | The show you fall asleep to keeps its voices and slowly loses its words. | 7 | 4 | 7 |
| 2 | Since when? | You ask how long a mark on your face has been there, and your phone shows that spot across your own old photos, with dates. | 5 | 3 | 5 |
| 3 | The room that dings | A phone on the shelf watches you tidy. Each thing you put away flashes clean with a note, and the hour ends as a ten-second film. | 6 | 3 | 5 |

No fourth or fifth passes. The nearest are "Half an ear" (live sports commentary that drops to a murmur until something happens), "The walk you know by heart", "The voice she can hear" and "the dog that is only a sound". The fourth wave added none to this group.

**Tried but failed (ranked)**

| # | Name | What it is | Who tried | Different now | Use | Build |
|---|------|------------|-----------|---------------|-----|-------|
| 1 | Get back the pictures you are not in | The family's photographer is hardly in any picture. It finds the days you were surely there and writes one ordinary message to the people who were with you. | Facebook Moments, 2015 to 2019. PicSee, 2025 to 2026. | 6 | 4 | 6 |

No second passes. From the fourth wave the nearest are "Your own life between the songs" (ten seconds of sound from your own old videos, now and then between two songs) and "Where is that?" (it tells you where an address is from a place you already know). From before, the nearest are "The adverts turn to rain" and "A radio station of real voices".

**What you should know before choosing**

- **"Use" is low everywhere, 3 or 4 out of 10.** For none of the four did anyone find people asking for it. That is the common weakness of the whole list, and four waves of search have not cured it.
- **How firmly each one stands.** Four panels of three judges have now read these candidates, twelve judges in all. Talk that melts and the pictures you are not in passed twelve times of twelve, Since when? eleven times and The room that dings nine. I count only what most of the judges let pass.
- **The fourth wave looked where real people had already tried things.** Thirty-five researchers read research prototypes, trial findings and patents that never shipped. They wrote down 6,042 of them and brought back 49 ideas. Fresh researchers tested the nineteen that the judges ranked and read each original study at its source. All nineteen fell. About two thirds already exist in some form, and in the rest the study shows less than was claimed. Hardly any research team says why its work stopped, so the cause of a failure can almost never be named.
- **The simple form of Talk that melts needs nobody's permission.** Ordinary podcasts are open to any player, so the app can play the programme itself and melt what it plays. Reaching into other apps, such as television and video apps, depends on the phone's maker and on each app, and may not be possible. I would build and test the simple form first.
- **Camera glasses:** none of the 49 new ideas needs them, nor did any of the 28 of the third wave, and of the 88 before only three did. None came near the top.
- **The first step, if you choose Talk that melts,** is a listening test before any building: twelve to twenty people who already fall asleep to talk, their own programme at home, the melt against a plain fade, then a free choice. All four panels named this test. The two endings you suggested, pink noise and a warm heartbeat, can be tried in it.
- **Is the search finished?** In my judgment, yes. Two different kinds of search in a row have found nothing new that passes. What the four candidates lack is a trial with real people, and no further reading can supply it.

**How the search was done.** A census of 35,886 dead products and wishes, 116 newly invented ideas in two waves, 6,042 things that were tried with real people and 49 ideas drawn from them, and about 260 researchers and judges in all, of whom 109 tried to prove that the best ideas already exist, or read their history and their studies. None knew anything about you. The details are in Parts 5, 9 and 10 and in the files listed at the end.

'''
s = s[:a] + SUMMARY + s[b:]

# ---- E4 point 5 of Talk that melts
a = s.index('**5. Why it could work now.** Two things changed in 2026, and neither is the heart of it.')
b = s.index('**6. The best argument against it.** Nobody asked for it. Nearly half of bedtime listeners')
POINT5 = '''**5. Why it could work now.** The idea has two forms, and only the second depends on anything new. (Rewritten on the evening of 26 December to say this plainly. The facts about the iPhone are those of the morning.)

- *Its own player.* The app plays the programme itself and melts what it plays. Ordinary podcasts are published as open feeds that any player may fetch, and files you own can be opened, so this form needs no permission from the phone's maker or from any other app. It does not reach television, YouTube or books locked to one shop. Nothing stopped anyone from building it years ago. What is newer is that speech tools on the phone can now find where words and syllables begin, which should let the melt keep the voice (inference, untested).
- *Inside the app you already use.* Since iOS 27 an iPhone app can be chosen as the place where another app's sound goes, and can change that sound on the way. Five sound-effect apps in the American store already work like this (6 to 39 ratings each; verified by the researcher from the store). But Apple wrote that route for makers of speakers, its rules say that the "sole purpose" of such an app must be to deliver that connection (Part 9), and it could refuse this use. On Android an app may capture the sound of another app only if you approve it and the playing app allows it, and the maker of any app can switch that off (Android's developer page "Capture video and audio playback", read on 26 December 2026; verified). Which television and video apps switch it off was not checked. So this form is an uncertain extra, and the idea should not depend on it.

'''
s = s[:a] + POINT5 + s[b:]

# ---- E5 point 7
rep('The three final judges gave 7 for new, 4 to 5 for use and 6 to 7 for build.',
    'The three final judges gave 7 for new, 4 to 5 for use and 6 to 7 for build. The panel of the fourth wave, in the evening, gave 7 for new, 4 to 5 for use and 6 for build.')

# ---- E7 note at the top of The room that dings
rep('### 3. The room that dings\n\n**1. What it is.** You prop your phone on a shelf',
    '### 3. The room that dings\n\n**After the fourth wave: still counted, by the smallest margin of the four.** Nine of twelve judges have let it pass. One judge of the fourth panel calls it a near miss, for two reasons that this entry already gives: its heart, a note for each thing put away, was tried in a laboratory with three toys and 11 adults, and marking twenty things before you start is work that few would repeat the next week.\n\n**1. What it is.** You prop your phone on a shelf')

# ---- E6 ranking lines
rep('**After the third wave** the ranking is: 1 Talk that melts, 2 Since when?, 3 The room that dings.',
    '**After the fourth wave** the ranking is unchanged. All three judges of the fourth panel gave it as 1 Talk that melts, 2 Since when?, 3 The room that dings, and no idea of the fourth wave joins the group.\n\n**After the third wave** the ranking is: 1 Talk that melts, 2 Since when?, 3 The room that dings.')
rep('**After the third wave** one candidate is left in this group: Get back the pictures you are not in.',
    '**After the fourth wave** there is still one candidate in this group, Get back the pictures you are not in, first for all three judges of the fourth panel. The new ideas nearest to it are near misses and are described in Part 10.\n\n**After the third wave** one candidate is left in this group: Get back the pictures you are not in.')

# ---- E8 the pick
rep('**After the third wave the pick stands.** All three judges of both later panels chose Talk that melts again, and each named a listening test of the same kind as the step that would decide it.',
    '**After the fourth wave the pick stands again.** The new ideas came with records of real people, which Talk that melts does not have, and all three judges of the fourth panel still chose it. Each says that the choice is by margin and not by strength, and each named the same listening test: twelve to twenty people who already fall asleep to talk, two or three weeks at home with their own programme, the melt against a plain fade, then a free choice. If fewer than half chose the melt, or if people said that it made them strain to listen, all three would drop it and take the pictures you are not in.\n\n**After the third wave the pick stands.** All three judges of both later panels chose Talk that melts again, and each named a listening test of the same kind as the step that would decide it.')
rep('- A small maker can build it: first as a player for open podcasts and your own files, and on the iPhone possibly as a sound choice that works with any app.',
    '- A small maker can build it: first as a player for open podcasts and your own files, which needs nobody\'s permission, and on the iPhone possibly as a sound choice that works with any app, which is uncertain (point 5 of its entry).')

# ---- E9 glasses
rep('None came near the top, so the lists above are unchanged by the rule.',
    'None came near the top, so the lists above are unchanged by the rule. None of the 28 ideas of the third wave and none of the 49 of the fourth needs glasses.')

# ---- E10 keeping you out of it
rep('You should still weigh that I may be biased without knowing it.\n',
    '''You should still weigh that I may be biased without knowing it.
- **The fourth wave.** Its 63 researchers and judges were told nothing about you, like all the others. The registers were chosen by where records of real people exist, and not by subject. One phrase in the instructions for the researcher who read sleep trials goes back to you: "a slow steady beat that is felt or heard", which follows the heartbeat ending you had suggested. That researcher was also told to leave Talk that melts alone. Nothing that came back from it passed.
- **What you said about the pick, after it was made.** On the evening of 26 December you pointed out that the pick lies near your own field and your own habits, and said that candidates must not be weighted towards you. They were not, and here is the trail. Talk that melts was invented in the second wave by two researchers whose instructions were about changing the sound of other apps and about models that make sound and pictures in real time. Neither set of instructions mentions sleep or medicine (I checked them again in `workflows/invent.js`). Three judges who knew nothing about you put it first of 88 ideas, and twelve judges in four panels have let it pass. I knew of the professional field from the list of skills, as said above, and I did not know of the habit until you mentioned it, which was after the pick. I did not raise the idea for either reason, and I have not lowered it for them since. The fourth panel judged it again by the same standard as the new ideas, and it kept its place on their reading alone.
''')

# ---- E11 a check
rep('5. **The pictures.** Send one relative: "Have you any pictures of me from that day? I took all the ones I have."\n',
    '5. **The pictures.** Send one relative: "Have you any pictures of me from that day? I took all the ones I have."\n6. **Your own programme.** Look in any podcast app for the programme you would fall asleep to. If it is there, the simple form of Talk that melts covers it and needs nobody\'s permission.\n')

# ---- E12 Part 10, before "## Where the notes are"
PART10 = open('/tmp/claude-0/-home-user/207823a6-9164-5542-b5d3-10dff29ad678/scratchpad/w4/part10.md').read()
rep('## Where the notes are\n', PART10.rstrip('\n') + '\n\n## Where the notes are\n')

# ---- E13 notes
rep('Third wave: `research/wave3-outcome.md` (the outcome, written by a researcher from the records;',
    'Fourth wave: `05-plan_wave-four.md` (the plan, and what was built in the end), `research/wave4-outcome.md` (the outcome, written by a researcher from the records; I compared its verdicts, scores and rankings with the records and looked up the deciding fact for each idea in the tester\'s own record, and I did not open the testers\' sources again), `research/wave4-results.json`, `research/wave4-results-all-ranked.json`, `research/wave4-test-first-results.json` and `research/wave4-test-results.json` (everything the researchers and judges returned), `research/wave4/` and `research/wave4-tests/` (their notes), `research/judged-so-far.md` (every idea of all four waves with its verdicts), `workflows/wave-four.js`, `workflows/wave-four-test-first.js` and `workflows/wave-four-test.js` (their instructions), and `workflows/tools/wave-four/` (how those were built and rehearsed).\n\nThird wave: `research/wave3-outcome.md` (the outcome, written by a researcher from the records;')

open(P, 'w').write(s)
print('report updated at', STAMP, '| characters', len(s))
