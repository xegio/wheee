#!/usr/bin/env python3
"""Corrections to the report and the gap list after the fresh check of 27 December 2026.

Three checkers (workflows/wave-67-check.js) made 66 remarks on the update that
update_report.py had written. Each remark that changes a fact was looked up in the
records before it was applied here. Run once from the repository root. Every edit
asserts that its anchor occurs exactly once, so a second run stops at the first edit.
"""
import json

RF = 'round-two/03-candidates_round-two.md'
GF = 'round-two/04-what-was-not-searched.md'
CF = 'round-two/research/wave67-check-results.json'


def rep(t, old, new):
    c = t.count(old)
    assert c == 1, (c, old[:90])
    return t.replace(old, new)


def between(t, start, end, new):
    assert t.count(start) == 1, (t.count(start), start[:90])
    i = t.index(start)
    j = t.index(end, i + len(start))
    return t[:i] + new + t[j:]


t = open(RF).read()

# ---------------------------------------------------------------- the head
i = t.index('**Latest update: 27 December 2026, 07:15 MST')
j = t.index('Every score is out of 10 and is a judgment')
old_head = t[i:j]
k = old_head.index('Written by Claude on 26 December 2026, 09:12 MST')
history = old_head[k:].strip()
new_head = ('**Latest update: 27 December 2026, after a fifth, sixth and seventh wave of search.** '
            'This report has grown in layers. Notes marked with an earlier date are older, and where '
            'an older note differs from a later one, the later one counts. What each update changed is '
            'at the end, under "How this report grew".\n\n')
t = t[:i] + new_head + t[j:]

# ---------------------------------------------------------------- the one-page summary
SUMMARY = '''## One-page summary

**You asked for five ideas that were never done and five that were tried and failed. I can honestly give you three and one.** That is the same count as on the evening of 26 December. Since then three more rounds of search, which I call waves, have run. They brought 148 new ideas, and fresh researchers tested 32 of them. **No new idea passes.**

**How to read the verdicts.** After each wave three judges, called a panel, say of every tested idea that it passes, passes with a reservation, is a near miss (it came close) or falls. I count an idea only if most of its judges let it pass. Eighteen judges in six panels have read the four that count, and "Passed" in the tables is how many of them let each one pass.

**My pick is unchanged: Talk that melts.** You put on the podcast, audiobook or radio show you already fall asleep to. After a while the same voices go on talking, but their words slowly come apart until there is nothing left to follow, like grown-ups talking in the next room. One press brings the words back. Its simple form depends on no other app. Three researchers tried to prove that it exists, and none found it. All eighteen judges put it first. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade.

**Never done (ranked).** The numbers are my confidence, from 1 to 10, that it is new, that people would use it, and that it can be built.

| # | Name | What it is | New | Use | Build | Passed |
|---|------|------------|-----|-----|-------|--------|
| 1 | Talk that melts | The show you fall asleep to keeps its voices and slowly loses its words. | 7 | 4 | 7 | 18 |
| 2 | Since when? | You ask how long a mark on your face has been there, and your phone shows that spot across your own old photos, with dates. | 5 | 3 | 5 | 17 |
| 3 | The room that dings | A phone on the shelf watches you tidy. Each thing you put away flashes clean with a note, and the hour ends as a ten-second film. | 6 | 3 | 5 | 13 |

No fourth passes. The nearest is a murmur of your own family behind a nearly closed door, which the phone makes from the talk in your own old videos, to fall asleep to. Three of its six judges let it pass with a reservation and three call it a near miss, so it does not count. All six say that it may work best as a second kind of sound inside Talk that melts. It is described in Part 1.

**Tried but failed (ranked).** Here the first number is my confidence that something has truly changed since the earlier attempts.

| # | Name | What it is | Who tried | Changed | Use | Build | Passed |
|---|------|------------|-----------|---------|-----|-------|--------|
| 1 | Get back the pictures you are not in | The family's photographer is hardly in any picture. It finds the days you were surely there and writes one ordinary message to the people who were with you. | Facebook Moments, 2015 to 2019. PicSee, 2025 to 2026. | 6 | 4 | 6 | 18 |

No second passes. Nearest came a whole route drawn as one small sketch and a room thermometer that measures the air by sound. Both are in Part 11.

**What you should know**

- **"Use" is low everywhere, 3 or 4 out of 10.** Nobody was found asking for any of the four, and none has been tried on real people.
- **Camera glasses:** none of the 148 new ideas needs them.
- **Is the search finished?** No, and I was wrong to say so on 26 December. Of the 56 gaps on my list of what was not searched, the six that were wholly open have each had at least one researcher, and twenty more are filled only in part. Still open, among other things: 17 ideas that judges ranked and more than 200 that were set aside, none of them tested; Google's store for two of the four candidates; Chinese Android stores; Japanese and Korean patents; old phone platforms; websites that block automatic readers, such as Reddit; and everything that only a person can do. The list is at the top of `04-what-was-not-searched.md`.

Why the new ideas fell, and the whole search in numbers, is in Part 11.

---

'''
t = between(t, '## One-page summary\n', '## Part 1. Never done\n', SUMMARY)

# ---------------------------------------------------------------- notes under Talk that melts
t = rep(t, 'These came from you, on a call after you had read the report.',
        'These came from you after you had read the report.')
t = rep(t, 'a box on the shelf, which you suggested.** This came from you, on a call.',
        'a box on the shelf, which you suggested.** This came from you.')
t = between(
    t, '**Added on 27 December 2026: a second kind of sound, found by the search.**',
    '**Added after the final report, at 22:00 MST on 26 December 2026 (05:00 UTC on 27 December): a box on the shelf',
    '''**Added on 27 December 2026: a second kind of sound, found by the search.** Four researchers of the fifth and seventh waves separately reached the same idea: the murmur in the next room, made from your own family's voices in your own old videos. Every judge who read it says that it may fit best here, as a choice beside the podcast. One tester describes the form that would fit, and it differs from the form in Part 1: the talk stays clear for about a minute, so that you know who is behind the door, and then loses its words, and you say once whose voices may be in it and whose never. It is described in Part 1 under "Nearest to a fourth place" and in Part 11. It did not come from you. It is not a finding about what people want. One person was found who says that he or she loves the sound of family talking in another room while drifting off, and nobody who plays a recording of it or asks for a product.

''')

# ---------------------------------------------------------------- notes under The room that dings
t = rep(t, 'In an open list of 282,333 short videos with 300,000 views or more, the 936 cleaning films had a middle value of 1.5 saves per 1,000 views, against 3.2 for all the videos. Calm films of that kind are watched in passing and seldom kept, so watching people clean is weak evidence of wanting to clean. A save is a rough sign, and the list is a sample that others compiled.',
        'The researcher drew a sample of 46.2 million short videos from an open list that others had compiled, and 282,333 of them had 300,000 views or more. Among these, the 936 cleaning films had a middle value of 1.5 saves per 1,000 views, against 3.2 for all 282,333. I read this as a sign that such films are watched in passing and seldom kept, which would make watching people clean weak evidence of wanting to clean. A save is a rough sign.')
t = rep(t, 'These thoughts came from you, on a call.', 'These thoughts came from you.')
t = rep(t, '- *The film is a time-lapse of you working.* You called it that, and it is the part you found clever.',
        '- *The film is a time-lapse of you working.* That is the plain name for it.')
t = rep(t, '- *Your own caution.* People may not want', '- *A caution.* People may not want')

# ---------------------------------------------------------------- the family murmur's entry in Part 1
FAMILY = '''### Nearest to a fourth place, not counted: The family still up

*Added on 27 December. Three of the six judges who read it let it pass with a reservation and three call it a near miss, so by my rule it does not count. The full entry, with every fact marked, is in `research/wave5-outcome.md`.*

1. **What it is.** You lie in the dark and hear your own family still talking behind a nearly closed door, with never a word you can make out. The phone makes the sound by itself from the talk in your own old videos, and lets it thin out as you fall asleep. This is the form that the researchers handed in. One tester describes a better one, in which the talk stays clear for the first minute and you say once whose voices may be in it. It is in the note of 27 December under Talk that melts.
2. **Who needs it, and the evidence.**
   - *Who it is meant for.* People who sleep alone, have moved away or have lost someone, and more weakly anyone who sleeps to a sound (*inference*).
   - *What people play today.* People do play recordings of this scene that others made. A Japanese one of grown-ups talking far off had 712,382 views in two months. It is by a known comedy pair, so part of that is fame. An English one, "Sleeping on the couch at a party", had 523,073 (*verified* by the researcher on 27 December; the two testers could not recheck the counts). A view is not a night slept, and unknown makers of the same kind of recording get 64 to 2,000 views. In a survey of 1,004 American adults paid for by a television maker in 2014, 61% said they fall asleep with the television on (*verified* by a tester).
   - *Who asked for it.* Nobody was found asking for it. In about 70 web searches in several languages, the three testers found one person who says in a plain sentence that he or she loves the sound of loved people talking in another room while drifting off. That is a fond memory and not a request. They found nobody who plays a recording of their own family for this, makes the sound by hand or asks for a product. The testers could not read the comments on the large video sites, where such a wish would most likely stand.
   - *What the studies say.* Two come near and say little for it. In a sleep laboratory, 17 people heard single first names in their sleep. A name in an unfamiliar voice set off slightly more tiny awakenings than one in a familiar voice, which the authors do not count as disturbed sleep. The study says nothing about falling asleep or about talk without words. A small study of families who were given their own recorded sounds found that listening "demanded attention and focus". A tester read both in full.
3. **What a person would do with it on an ordinary day.** At bedtime you press one button where you now start a podcast or leave the television on. The first night the phone takes a few minutes to look through your videos for calm talk. After that there is nothing to choose or keep up, apart from saying once whose voices may be in it if the better form is built. Nobody has tried this (*inference*).
4. **What exists or was tried, and where the researchers looked.**
   - *Nearest things.* No product was found that does the whole thing. A free web page called Arsaze makes any sound seem to come from behind a door and accepts a video, so a rough version can be made by hand today. At least four small iPhone apps of 2026 loop your own recordings for sleep, and have 0 to 11 ratings. A sleep app with 46,711 ratings in the United States, White Noise, already lets people record a sound of their own home and loop it all night, and for that reason the third tester counts the idea as partly done. In 2003 the Media Lab of the Massachusetts Institute of Technology played a parent's home to a distant child with the speech made wordless, as work in progress that was never tested on listeners.
   - *Where they looked.* The first two testers put about 100 wordings to Apple's store, of which about two thirds were refused, about 25 to Google's store and 47 to GitHub, and searched the web in seven languages. The third searched in four languages.
   - *Why nobody has done it.* Most likely a missing idea, because apps that keep a loved voice prize the words, and makers of sleep sounds record strangers or rain (*inference*).
5. **Why it could work now.** Many people now hold ten years or more of phone videos, and no new ability of the phone is needed. One tester read the makers' pages and holds that it can be built: the phone can find the speech in a video, and an open library can tell the speakers apart. How many people hold enough calm talk in their videos was not checked, and nobody has tried it on real videos.
6. **The best argument against it.** What comforts the child is that the parents are really there, and a recording cannot give that. With the words gone, your family may sound like anybody's. If you do recognise them, they may keep you awake or hurt, most of all when one of them has died. Phone videos may hold no ten minutes of calm talk. And the free tools to do it by hand exist, and nobody was found using them this way.
7. **Confidence.** Mine: 5 that it is new, 3 that people would use it, and 6 that it can be built. The judges' range is 5 to 6, 3 to 4, and 6 to 7.

'''
t = between(t, '### Nearest to a fourth place, not counted: The family still up\n',
            '### Nearest to a fifth place', FAMILY)

# ---------------------------------------------------------------- the line above the second ranking
t = rep(t, 'first for all six judges of the fifth and sixth panels. The new ideas nearest to it are described in Part 11.',
        'first for all six judges of the fifth and sixth panels. The new ideas nearest to it, a route drawn as a small sketch and a room thermometer that measures by sound, are described in Part 11.')

# ---------------------------------------------------------------- Part 6
t = rep(t, ' and it kept its place on their reading alone. What I knew, and when I learnt it, is in the thread and not here.',
        ' and it kept its place on their reading alone.')
t = rep(t, 'Nothing in their instructions goes back to you, except that the search went on because you asked for it.',
        'What goes back to you in their instructions is what you asked for: your brief and your later rule on camera glasses, which the judges read in your own words, and the fact that the search went on because you asked. Nothing else in them goes back to you.')

# ---------------------------------------------------------------- Parts 9 and 10: the withdrawn judgment
t = rep(t, '**Is the search finished?** In my judgment, yes, for this kind of search.',
        '**Is the search finished?** *(Withdrawn on 27 December. I was wrong to call the search finished, and this paragraph is kept only as a record. See the end of Part 11.)* In my judgment, yes, for this kind of search.')
t = rep(t, '**Is the search finished?** In my judgment, yes, and now for both kinds of search.',
        '**Is the search finished?** *(Withdrawn on 27 December. I was wrong to call the search finished, and this paragraph is kept only as a record. See the end of Part 11.)* In my judgment, yes, and now for both kinds of search.')

# ---------------------------------------------------------------- Part 11
t = rep(t, 'and I asked you to choose. You answered that you preferred an exhaustive search, and that I seemed to be steering you towards a decision. You were right on both counts. "Finished" held only for one kind of search, the reading of lists of what already exists. My own list of what had not been searched still had open rows. So three more waves ran in the night, inside the limit you set.',
        'and I asked you to choose. Both were wrong. "Finished" held only for one kind of search, the reading of lists of what already exists, and my own list of what had not been searched still had open rows. You wanted the search to go on. So three more waves ran in the night, inside the limit you set.')

t = between(t, '- **The fifth wave: invention where no inventor had been sent.**', '- **An auditor.**',
            '''- **The fifth wave: invention where no inventor had been sent.** Forty researchers, in three groups.
  - Fifteen each started from a part of life that no earlier inventor had started from. The parts were heartbreak, the sky and the weather, faith and practice, waiting, the first years of living alone, the later years, animals, journeys, grief years on, the garden, a changing body, the other senses, turning points, learning, and the inner life.
  - Thirteen each read, row by row, what one field of technology has newly allowed since 2025. The fields lay on phones, earphones and watches, in the living room, in programs that make speech, music and pictures, and in programs that act by themselves.
  - Twelve each read one language area for pastimes, habits and loved local products. The areas were Arabic; Persian and Turkish; Hindi and Urdu; Bengali and Tamil; Indonesian and Malay; Vietnamese, Thai and Filipino; Portuguese; Spanish; Russian, Ukrainian and Polish; German, Dutch and the Nordic languages; French and Italian; and languages of Africa.

  Together they wrote down 2,106 moments, abilities and habits, and handed back 78 ideas. Three judges ranked the best of them. Fresh researchers tested sixteen, eight of them twice. A panel of three then judged the sixteen together with the four candidates of this report.
''')
t = rep(t, 'and it named ten kinds of search that no wave had made. The sixth and seventh waves were built from its answer.',
        'and it named ten kinds of search that no wave had made. The sixth and seventh waves were already planned in outline when it read the list. Its answer added thirteen researchers to them for the ten kinds of search, and four more for gaps that it found covered by no wave: the needs that had vanished, complaint registers, catalogues of aids, and crowdfunding sites that had been missed.')
t = rep(t, 'Three gave a short test to 29 ideas of earlier waves that had been set aside untested.',
        'Three gave a short test to 28 ideas of earlier waves that had been set aside untested. A 29th on their list turned out to have been tested in the third wave.')
t = rep(t, 'desk work, and what adults cannot ask anyone. They handed back 43 ideas.',
        'desk work, and what adults cannot ask anyone. They wrote down 937 rows, the 480 cells among them, and handed back 43 ideas.')
t = between(t, '- **The seventh wave: sources that nobody had opened.**', '- **One test run for the sixth and seventh waves.**',
            '''- **The seventh wave: sources that nobody had opened.** Twenty-two researchers each read one kind of source.
  - Three read archives of programming contests. Two read public registers of research grants, in the United States, the European Union, Britain and Japan.
  - Two read low-star reviews. Two read old snapshots of the two app stores and compared them with the stores today.
  - One each read the records of helplines and library desks, advice columns, video, and catalogues of camera effects.
  - One each read what people type into search boxes, software that people made for one person, and large collections of people's own words.
  - One each read the crafts of people who hold an audience, such as radio makers, conjurers and storytellers, pleasures from before screens, and software toys.
  - One each read aids that were made for disabled people, complaint registers, and crowdfunding sites that earlier waves had missed.

  They wrote down 3,920 rows and handed back 27 ideas.
''')

t = rep(t, 'because several were reached by two or three researchers. I count an idea only if most of the judges who read it let it pass, and none of the 32 reached that.',
        'because several were reached by two or three researchers. The family murmur is two of the 32, because it came back in the seventh wave and was tested again. I count an idea only if most of the judges who read it let it pass, and none of the 32 reached that.')

t = rep(t, 'The sixth panel read the same tests and gave it one vote of three.',
        'The sixth panel read the same two tests and the third one, and gave it one vote of three.')
t = rep(t, 'One person was found who states the wish in a plain sentence, and nobody who asks for a product. All six judges say',
        'One person was found who says in a plain sentence that he or she loves the sound of family talking in another room while drifting off, and nobody who plays a recording of it or asks for a product. All six judges say')

t = rep(t, '**The other 30 ideas.** They are grouped by how far they got. "Near miss" is the judges\' word for an idea that they did not let pass and that came close.',
        '**The other 30 ideas.** They stand in 29 rows, because the two forms of the route idea share one. They are grouped by how far they got. "Near miss" is the judges\' word for an idea that they did not let pass and that came close. Twelve of them were offered by their inventors as "tried but failed", and their rows say so. The others were offered as "never done".')

# rows offered as "tried but failed" by their inventors
TBF = [
    ('with the long dull stretches squeezed short. |', 'with the long dull stretches squeezed short. Both forms were offered as tried but failed. |'),
    ('and it tells you how warm the air in this room really is. Reached by three researchers. |', 'and it tells you how warm the air in this room really is. Reached by three researchers. Offered as tried but failed. |'),
    ('and the phone scores you against the contestants. An earlier form is in Part 2. |', 'and the phone scores you against the contestants. An earlier form is in Part 2. Offered as tried but failed. |'),
    ('by going on from the last sentence you heard. |', 'by going on from the last sentence you heard. Offered as tried but failed. |'),
    ('is hidden somewhere in one of your own old pictures. |', 'is hidden somewhere in one of your own old pictures. Offered as tried but failed. |'),
    ('and at each crossing you choose the way. |', 'and at each crossing you choose the way. Offered as tried but failed. |'),
    ('and the phone starts the song so that the two meet. |', 'and the phone starts the song so that the two meet. Offered as tried but failed. |'),
    ('Reached by two researchers of the fifth wave and one of the seventh. |', 'Reached by two researchers of the fifth wave and one of the seventh. Offered as tried but failed by one of them. |'),
    ('goes silent while you sing and comes back when you stop. |', 'goes silent while you sing and comes back when you stop. Offered as tried but failed. |'),
    ("each character's lines keep their own colour. |", "each character's lines keep their own colour. Offered as tried but failed. |"),
    ("sits on your phone's picture as one bird. |", "sits on your phone's picture as one bird. Offered as tried but failed. |"),
]
for old, new in TBF:
    t = rep(t, old, new)

t = rep(t, 'It came with the strongest signs of wanting of all the new ideas: thermometer apps for the room have at least 38 million installs in Google\'s store, though an ordinary phone has no sensor for it. An app of 2019',
        'It came with the strongest signs of wanting of all the new ideas. By one researcher\'s count, thermometer apps have about 38 million installs or more in Google\'s store, with some people counted more than once and many of them after the weather outside. An ordinary phone has no sensor for the room, and the most installed of these apps give a slow, rough figure from the phone\'s own warmth. An app of 2019')
t = rep(t, 'A Japanese app offered from December 2021 did this. It can no longer be reached, and why it ended is not known.',
        'A free Japanese web page, Ninja WINDOW, offered from December 2021, did this. It can no longer be reached, and why it ended is not known.')
t = rep(t, 'sold exactly this for years as a knob called Auto Voice Control, and no failure is on record.',
        'sold this for years as a knob called Auto Voice Control, for special karaoke discs only. A Korean firm sells a form for any song to businesses. No failure is on record.')
t = rep(t, 'whose phone app already let people build a clock from their own pictures of numbers.',
        'whose phone app already let people add their own pictures of numbers to a shared collection and compose a clock from it.')

t = between(t, '- **Most already exist.** For about two thirds of the 32', '- **Where nothing exists, nothing shows the wanting.**',
            '''- **Most already exist.** For about three quarters of the 32, which is 25 by the test records, a fresh researcher found the thing itself, an older form of it, a patent that describes it, or a large part of it inside something that already exists. In most cases the researcher who had the idea had searched and not found it.
- **No cause that has since gone away.** Twelve of the 32 were offered by their inventors as "tried but failed". For none of them was a cause of the earlier failure found that has since gone away. For most, no maker says why the attempt stopped, or the thing is still on sale. In two cases the owner does say why. The alarm that wakes you with your story broke when newer iPhone software stopped letting its alarm ring reliably. Others have already used the repair, and they have a handful of ratings. The route sketch was dropped when its owner moved everyone to live maps, and that has not been reversed. Your rule asks what is different now, and here that question has no honest answer.
''')
t = rep(t, 'Six of the 32 were found by nobody: the family murmur, the song that speaks your language,',
        'Six of the 32 were found by nobody: the family murmur in the form of the fifth wave, the song that speaks your language,')

t = between(t, '**One thing that was new.**', '**What the judges said about the four that stand.**',
            '''**One thing that was new.** The seventh wave showed that wanting can be found and counted if the source counts it. Old snapshots of the app stores and the suggestions of search boxes turned up a plain wish. People ask their phone how warm the room is, in six languages and about fifty wordings, and install by the million apps that can only estimate it, from the phone's own warmth or from the weather outside. Two judges call this the strongest sign of wanting among the new ideas, and I agree. It is still weak: an install shows that someone looked for a thermometer, not that they want one that works by sound, and a cheap thermometer does the job. The idea then met the second wall.

''')

t = rep(t, 'The six gaps that were still open each got at least one researcher, and so did the ten kinds of search that the auditor named. They got 13 researchers where the auditor had asked for 21, to stay inside the usage you had allowed. What they covered, what refused them and what is still open is at the top of `04-what-was-not-searched.md`.',
        'The six gaps that were still wholly open each got at least one researcher, and so did the ten kinds of search that the auditor named. The ten kinds got 13 researchers where the auditor had asked for 21, to stay inside the usage you had allowed. Twenty more gaps are filled only in part. What was covered, what refused and what is still open is at the top of `04-what-was-not-searched.md`.')

t = rep(t, '**What it cost.** Three of the three or four periods of usage that you allowed. The figures are in the thread.',
        '**What it cost.** The three waves stayed within the limit you set. The figures are in the thread.')

t = between(t, '**What was not covered.**\n\n- **Seventeen ideas were ranked by their first judges and not tested,**', '**Is the search finished?** No. A search of this kind',
            '''**What was not covered.**

- **Seventeen ideas were ranked by their first judges and not tested,** for lack of budget. The judges say that five of them deserve a test:
  - "Like the evening on the pier": the forecast says that today will feel like one of your own days, and shows your picture from that day. Named by all three judges of the sixth panel.
  - "The dub that steps aside": a video in a language you half know keeps the real speaker, and says in your own language only the sentence where you would lose the thread. Named by all three.
  - "Goodnight from your own station": the television closes down for the night as stations once did. Named by two.
  - "The second after": it shows the second and a half that an iPhone kept after each posed picture. Named by one.
  - "What she is about to sing": before a song in a language you do not know, a low voice tells you in two or three lines what the singer is about to say. Named by one judge of the fifth panel.
- **More than 200 ideas were set aside and never tested.** Ninety of these three waves were read by three judges each and ranked by none. About 77 ideas handed back in the second, third and fourth waves are in the same state, and so are the 51 ideas of the first report that were dropped without a search. The ideas of the waves are listed in `research/judged-so-far.md`.
- **Places that were not searched.** Google's store was not searched directly for The room that dings or for Get back the pictures you are not in, and no Chinese Android store was searched for any candidate. The Japanese and Korean patent offices were not searched. No catalogue was found for old phone platforms such as Windows Phone and BlackBerry.
- **Websites that block automatic readers.** Reddit, the large video sites' own counts, the second-largest American crowdfunding site before March 2019, a Korean one and two sites of small games and toys could not be read. Apple's store search refused between a third and nearly all of the wordings that a researcher put to it, most often a half to two thirds. So every "not found" stays provisional.
- **No researcher could try an app or show anything to a person.** The auditor's list of what only a person can do is in `04-what-was-not-searched.md`.

''')

t = between(t, '**Is the search finished?** No. A search of this kind', '## Where this leaves you',
            '''**Is the search finished?** No. A search of this kind has no natural end, and I was wrong to call it finished on 26 December. What I can report is what came back. Since the four candidates were found, five waves have brought 225 more ideas. Fresh researchers tested 66 of them, and none passes. One reached half of its judges. Before the sixth and seventh waves the auditor guessed that its ten extra kinds of search together would add one or two candidates. They added none. That says nothing certain about what is still unsearched. Whether to search further is your decision.

**The whole search in numbers.** Seven waves have listed 35,886 dead products and wishes, written down about 13,000 notes on research projects, patents, habits, new abilities of phones and other sources, and brought 313 new ideas. About 400 researchers and judges worked on this, 153 of them to prove that the best ideas already exist, or to read their history and their studies.

''')

# ---------------------------------------------------------------- where the notes are, and how the report grew
t = rep(t, '`workflows/tools/` (how those were built and rehearsed, and how this update was written into the report).',
        '`workflows/tools/` (how those were built and rehearsed, and how this update and its corrections were written into the report).')

CHECK = '''The check of the update of 27 December: three fresh checkers read it before I called it finished. Two compared the new text with the records: one took the table of Part 11 row by row and everything said about the family murmur, the other took every count and the new section of `04-what-was-not-searched.md`. The third read the whole report as you would. They made 66 remarks. None changes which ideas stand, their votes or the pick. I looked up in the records each remark that changes a fact, and all of those held. What I corrected:

- The report said that no maker says why an earlier attempt ended. One maker does, for the alarm that wakes you with your story, and one owner does, for the route map. Neither cause helps the idea, and Part 11 now says exactly that.
- The existing thing or a large part of it was found for 25 of the 32 tested ideas. That is about three quarters, not two thirds.
- Twelve of the 32 were offered as "tried but failed", not about ten, and the table now marks them.
- The runner outside the window was a web page and not an app. The karaoke machines did it with special discs only. The clock's app drew on a shared collection of pictures.
- Three sentences made the evidence for the family murmur look stronger than it is. The one person found describes a fond memory and asks for nothing. The Japanese recording is by a known comedy pair. The sleep study measured tiny awakenings to single names.
- The thermometer apps do give a rough figure, from the phone's own warmth. The 38 million installs are one researcher's count, with people counted more than once.
- The auditor's guess of one or two more candidates concerned its ten kinds of search, not everything that is unsearched. The sixth and seventh waves were planned before the auditor answered, and its answer added to them.
- The instructions of these waves do quote your brief and your rule on camera glasses. Part 6 had said that nothing in them goes back to you.
- Twenty-eight set-aside ideas got a short test, not 29. The crowdfunding site that refused is the second-largest American one, not the largest. Apple's store search refused between a third and nearly all wordings, not only a half to two thirds.
- The 282,333 videos are the much-viewed part of a sample of 46.2 million, and what I conclude from the cleaning films is now marked as my reading.
- The summary said too little about what is still unsearched, and it was about twice the length you asked for. It is now shorter, explains its words and names the open places.
- Two older paragraphs that called the search finished are marked as withdrawn. Sentences that argued for stopping are gone.
- Some sentences that repeated what you had said to me were made general.
- The family murmur's entry now gives my own confidence, and its long points are broken up. Long sentences in Part 11 were broken up too.
- The history that stood at the head of the report was moved to the end.

Two remarks I did not follow. One asked to remove the clock times from the notes, which the files of this project carry throughout. One asked to remove your view of "Since when?" from its entry, which needs it to show that the judges did not know that view.

Their remarks are in `research/wave67-check-results.json` and their notes in `research/wave67-check/`. A few remarks that quoted wording about you are shortened there. Their instructions are in `workflows/wave-67-check.js`.

'''
t = rep(t, "The check of the evening's text: two fresh checkers read it", CHECK + "The check of the evening's text: two fresh checkers read it")

GREW = '''
## How this report grew

''' + history + '''

**The update of 27 December 2026, after a fifth, sixth and seventh wave.** New in it: the one-page summary, a note under Talk that melts on a second kind of sound, a note under The room that dings, an entry in Part 1 for the idea that came closest, a line above each ranking and above the pick, additions to Parts 4, 6 and 7, Part 11, and the closing section. Two paragraphs in Parts 9 and 10 that called the search finished are marked as withdrawn. The same day three fresh checkers read the update, and the corrections listed under "Where the notes are" were made.
'''
t = t.rstrip('\n') + '\n' + GREW
open(RF, 'w').write(t)
print('report:', len(t), 'characters')

# ================================================================ the gap list
g = open(GF).read()
g = rep(g, 'Added by Claude on 27 December 2026 at 07:15 MST (14:15 UTC). Everything below this section is the list as it was written on 25 December.',
        'Added by Claude on 27 December 2026, and corrected the same day after a fresh check. Everything below this section is the list as it was written on 25 December.')
g = rep(g, '**What waves six and seven then did.** They were built from the auditor\'s answer. The ten kinds of search got 13 researchers and not 21, to stay within the usage that the person had allowed.',
        '**What waves six and seven then did.** Both waves were already planned in outline when the auditor read the list. Its answer added 13 researchers to them for the ten kinds of search, where it had asked for 21, and four more for gaps that it found covered by no wave. The number was held down to stay within the usage that the person had allowed.')
g = rep(g, 'One researcher of wave six went through them row by row. The reason for dropping the need holds for 25, holds in part for 13, does not hold for 5 and was never shown for 1. It tested the claim "this exists" or "this is crowded" for 14 needs. It found no shelf of lost ideas.',
        'One researcher of wave six went through them row by row, 44 needs in all. By its reading, the reason for dropping a need holds for 25 of them, holds in part for 13, does not hold for 5 and was never shown for 1. It tested the claim "this exists" or "this is crowded" for 14 needs. It found no store of good ideas that had been overlooked. One need was reopened, the wish to be of use, and one idea came from it.')
g = rep(g, 'Three researchers of wave six gave a short test to the 29 handed-back ideas that their own inventors had scored 5 or 6 out of 10 for "people would use it". The other 76 or so of the 105 ideas handed back in waves two to four are still untested, and so are the 51 ideas of the first report that were dropped without a search.',
        'Three researchers of wave six gave a short test to 28 handed-back ideas that their own inventors had scored 5 or 6 out of 10 for "people would use it". A 29th on their list turned out to have been tested in wave three. About 77 of the 105 ideas handed back in waves two to four are still untested, and so are the 51 ideas of the first report that were dropped without a search.')
g = rep(g, 'One researcher of wave seven collected about 6,800 completions in eleven languages. A completion carries no count, so it shows that a wish exists and not how common it is.',
        'One researcher of wave seven collected about 6,800 of the suggestions that a search box offers while you type, in eleven languages. A suggestion carries no count, so it shows that a wish exists and not how common it is.')
g = rep(g, 'advice columns, two registers of grants, complaint registers and catalogues of aids.',
        'advice columns, public registers of research grants in the United States, the European Union, Britain and Japan, complaint registers and catalogues of aids.')
g = rep(g, '2. The shelf of handed-back ideas that were never tested: three researchers of wave six, 29 ideas (see gap 30 above).',
        '2. The handed-back ideas that were never tested: three researchers of wave six, 28 ideas (see gap 30 above).')
g = rep(g, '6. The craft of people who shape attention and feeling: one researcher of wave seven.',
        '6. The craft of people who hold an audience, such as radio makers, conjurers and storytellers: one researcher of wave seven.')
g = rep(g, 'The American site before March 2019 and the Korean site refused.',
        'The second-largest American site before March 2019 and the Korean site refused.')
g = rep(g, 'A second panel judged it on the same two tests and gave it one vote of three.',
        'A second panel judged it on the same two tests and a third one, and gave it one vote of three.')
g = between(g, '- **Ideas that judges ranked and nobody tested.**', '- **Old platforms.**',
            '''- **Ideas that judges ranked and nobody tested.** Seventeen ideas of waves five to seven, for lack of budget. Each is described in `research/judged-so-far.md`. The judges say that five of them deserve a test, and those are marked.
  - From wave seven:
    - The set for the story in your head: you whisper one line of the story you send yourself to sleep with, and its place is there in your ears.
    - The small story you catch in glimpses: a tiny island on your home screen, where a man's story goes on for about four months whether you look or not.
    - Goodnight from your own station: your television closes down for the night the way stations once did. *Deserves a test, say two judges.*
    - The next picture was already in this one: your own photographs follow one another on the television, each turning into the next because something in it lines up.
    - You have stood here: it finds the films and series that were shot on the spots where your own photographs were taken.
    - The floor that sparkles: with the light out, you sweep the phone's lamp low over the floor, and every splinter or dropped earring winks.
    - Sit in with the song: you tap or stroke your phone while a song plays in the room, and every touch comes out as a note that belongs to the song.
    - See the Air: your phone, facing a screen with a fine pattern, shows the invisible air of whatever you hold in between, such as the plume over a hot cup.
  - From wave six:
    - The second after: the second and a half that an iPhone kept after each posed picture, when the pose falls apart. *Deserves a test, says one judge.*
    - This room, before: you hold up your phone at home, and the people from your old photos stand where they stood.
    - Like the evening on the pier: the forecast says that today will feel like one of your own days, and shows your picture from that day. *Deserves a test, say three judges.*
    - The bird table: birds that are really recorded near you this month turn up on your home screen.
    - Never together: each day you look for two everyday words that nobody has ever written side by side.
    - The passenger who takes your side: alone in the car, you swear at another driver, and a voice joins in on your side with one grand, absurd line.
    - The dub that steps aside: a video in a language you half know keeps the real speaker, and says in your own language only the sentence where you would lose the thread. *Deserves a test, say three judges.*
  - From wave five:
    - What she is about to sing: before a song in a language you do not know, a low voice tells you in two or three lines what the singer is about to say. *Deserves a test, says one judge of the fifth panel.*
    - Last orders: your own washing-up becomes the clatter of an inn that you are closing for the night.
- **Ideas that judges read and set aside.** Ninety ideas of waves five to seven were read by three judges each, ranked by none and not tested. The ideas of gap 30 above are in the same state: about 77 of waves two to four, and the 51 of the first report.
''')
g = rep(g, 'In these waves Apple\'s store search refused between a half and two thirds of the wordings put to it. Every "not found" in this project is therefore provisional.',
        'In these waves Apple\'s store search refused between a third and nearly all of the wordings that a researcher put to it, most often a half to two thirds. Every "not found" in this project is therefore provisional.')
g = rep(g, '- **Small gaps in the bookkeeping.**',
        '- **Also left open by the auditor\'s list.** Health records as a personal archive (gap 29), older fallen ideas that never had a hearing for the other group (gap 3), e-readers and games consoles as the main home of an idea (gap 7), and the keyboard and things that two people share (gap 28).\n- **Small gaps in the bookkeeping.**')
open(GF, 'w').write(g)
print('gap list:', len(g), 'characters')

# ================================================================ the checkers' answer: shorten remarks that quote wording about the person
c = json.load(open(CF))
n = 0
for p in c['reader']['problems']:
    if p.get('kind') == 'personal' or 'usage limits' in p.get('what', ''):
        p['quote'] = '(shortened)'
        p['what'] = 'A sentence in a public file that repeats or points to something the person said or to their circumstances. Shortened here for the same reason.'
        p['fix'] = '(shortened)'
        p['shortened'] = True
        n += 1
json.dump(c, open(CF, 'w'), indent=1, ensure_ascii=False)
print('check results: shortened', n, 'remarks')
