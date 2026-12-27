#!/usr/bin/env python3
"""Writes the part files of wave six (crossing and joining) and adds the ideas of wave five to the list of judged ideas.

  python3 make_parts.py        then: python3 ../build_wave.py wave-six
"""
import json, re, os
REPO = '/home/user/wheee'
R = REPO + '/round-two/research/'
S = os.path.dirname(os.path.abspath(__file__))
clip = lambda s, n: (' '.join(str(s or '').split()))[:n] + ('…' if len(' '.join(str(s or '').split())) > n else '')

# ---------------------------------------------------------------- wave five into the list of judged ideas
r5 = json.load(open(R + 'wave5-results.json'))['result']
t5 = json.load(open(R + 'wave5-test-results.json'))['result']
jf = R + 'judged-so-far.md'
js = open(jf).read()
if '## Ideas of wave five' not in js:
    byid = {}
    n = 0
    for key, res in r5['found'].items():
        for x in (res.get('ideas') or [])[:3]:
            if x and x.get('name'):
                n += 1; byid['Y' + str(n)] = (key, x)
    assert n == r5['n_ideas'], (n, r5['n_ideas'])
    tested = {}
    for p in r5['picked']:
        t = t5['tests'].get(p['tkey']) or {}
        f, s2 = t.get('first') or {}, t.get('second')
        near = (f.get('nearest') or [{}])[0]
        v = str(f.get('verdict')) + ('; second test: ' + str(s2.get('verdict')) if s2 else '')
        for i in p['ids']:
            tested[i] = (v, near)
    pv = {}
    for j, p in t5['panel'].items():
        for v in (p or {}).get('verdicts', []):
            pv.setdefault(v['id'], []).append(v.get('passes'))
    lines = ['', '## Ideas of wave five (27 December 2026): %d ideas from 40 researchers' % n, '',
             'Tested ideas give the verdicts of the tests, the nearest thing found, and what the three last judges said. The others were read by three first judges and not tested.', '']
    for i in sorted(byid, key=lambda k: int(k[1:])):
        key, x = byid[i]
        if i in tested:
            v, near = tested[i]
            lines.append('- %s %s: %s **%s.** Nearest: %s (%s). The three judges: %s.' % (i, x['name'], clip(x.get('what_it_is'), 170), v, clip(near.get('name'), 90), clip(near.get('use'), 110), ', '.join(pv.get(i, ['not judged']))))
        else:
            lines.append('- %s %s: %s **not tested.** (%s)' % (i, x['name'], clip(x.get('what_it_is'), 170), key))
    open(jf, 'w').write(js.rstrip('\n') + '\n' + '\n'.join(lines) + '\n')
    print('judged-so-far.md: added', n, 'ideas of wave five,', len(tested), 'tested')

# ---------------------------------------------------------------- the shelf of untested ideas with a good score from their inventor
shelf = []
t = open(R + 'invent-ideas.md').read()
tested_text = ''.join(open(R + f).read() for f in ['tests2-outcome.md', 'finalists-outcome.md', 'test2-results.json', 'finalists-results.json'])
tested_b = set(re.findall(r'\bB\d+\b', tested_text))
for p in re.split(r'(?m)^### ', t)[1:]:
    m = re.match(r'(B\d+)\. (.+)\n', p)
    if not m or m.group(1) in tested_b: continue
    sc = re.search(r"Inventor's scores: new (\d+), use (\d+), build (\d+)", p)
    inv = re.search(r'Inventor: ([\w-]+)\.', p)
    if not sc or int(sc.group(2)) < 5 or (inv and inv.group(1) == 'glasses'): continue
    shelf.append((m.group(1), m.group(2).strip(), clip(p[m.end():], 1500)))
for f, pref in [('wave3-results.json', 'W'), ('wave4-results.json', 'X')]:
    d = json.load(open(R + f))
    if 'result' in d and 'found' not in d: d = d['result']
    done = set()
    for k in (d.get('tests') or {}): done.update(x.upper() for x in re.findall(r'[wx]\d+', k))
    if f == 'wave4-results.json':
        a = json.load(open(R + 'wave4-results-all-ranked.json'))
        if 'result' in a and 'picked' not in a: a = a['result']
        for p in a.get('picked', []): done.update(p.get('ids', []))
    n = 0
    for key, res in d['found'].items():
        for x in ((res or {}).get('ideas') or [])[:3]:
            if not (x and x.get('name')): continue
            n += 1
            i = pref + str(n)
            if i in done or (x.get('score_use') or 0) < 5 or x.get('glasses_only'): continue
            shelf.append((i, x['name'], clip('What it is: %s Who wants it: %s What exists, by its own researcher: %s Why now or why never: %s' % (x.get('what_it_is'), x.get('wanting'), x.get('exists_or_tried'), x.get('why_now_or_why_never')), 1500)))
print('shelf:', len(shelf), 'ideas:', ', '.join(s[0] for s in shelf))
third = (len(shelf) + 2) // 3
shelves = [shelf[i:i + third] for i in range(0, len(shelf), third)]
assert len(shelves) == 3

def shelf_slice(part):
    return 'Your part of the shelf: %d ideas.\n\n' % len(part) + '\n\n'.join('%s. %s\n%s' % s for s in part)

# ---------------------------------------------------------------- parts
open(S + '/wave.json', 'w').write(json.dumps({
    'out': 'wave-six.js', 'id': 'V', 'dir': 'wave6', 'searches': '24', 'tool_calls': 'sixty-five', 'rank_word': 'twelve',
    'judge_intro': 'New ideas from about twenty researchers, listed below with the ids V1, V2 and so on. This wave did not look for new sources. It worked on what the project already holds. Ten researchers each crossed one kind of material with every moment of the day and every kind of feeling, and wrote an idea in each cell. Two joined and widened ideas already on file. Four defended near misses of earlier waves, and had to bring a new fact or a changed form. Three gave a short test to ideas that had been handed back and never tested. One screened again the needs that had vanished. Two invented from parts of life that no inventor had touched. Each idea'}, indent=1) + '\n')

open(S + '/head.part.js', 'w').write("""export const meta = {
  name: 'wave-six-seek',
  description: 'Wave six, first run: 22 researchers work on what the project already holds (ten cross one kind of material with every moment of the day and every feeling, two join and widen ideas on file, four defend near misses, three test ideas that were set aside unread, one screens vanished needs again, two invent from parts of life nobody touched); three judges rank what comes back',
  phases: [
    { title: 'Seek', detail: '10 crossers, 2 joiners, 4 defenders, 3 testers of the shelf, 1 reader of vanished needs, 2 inventors', model: 'opus' },
    { title: 'Judge', detail: 'three judges read every idea and rank the best twelve', model: 'opus' },
  ],
}

const N_TEST = 12
""")

g = open(S + '/../wave-five/groups.part.js').read()
def rep(text, old, new):
    assert text.count(old) == 1, old[:50]
    return text.replace(old, new)
g = rep(g, 'You are one of about forty researchers working in parallel', 'You are one of about twenty researchers working in parallel')
g = rep(g, 'Four large waves are done.', 'Five large waves are done.')
i, j = g.index('All three "never done" candidates came from inventing.'), g.index('Read round-two/research/judged-so-far.md first')
g = g[:i] + ('A fifth wave sent forty inventors into parts of life, new abilities and language areas that had been skipped. Of its 78 ideas one passed, with a reservation: a wordless murmur of your own family, made from your own old videos, to fall asleep to. A seventh wave is reading sources that nobody had opened. This wave looks for no new source. It works on what the project already holds: it crosses materials with moments and feelings so that no pairing is missed because nobody happened to think of it, it joins and widens the ideas on file, it defends the near misses, and it tests ideas that were set aside unread.\n') + g[j:]
open(S + '/groups.part.js', 'w').write(g)

life = open(S + '/../wave-five/kinds.part.js').read()
m = re.search(r"(?ms)^const LIFE = `.*?^`$", life)
kinds = m.group(0) + r'''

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
'''
open(S + '/kinds.part.js', 'w').write(kinds)

FILES5 = 'Their full texts are in round-two/research/wave5-results.json (under "picked", each with its "text"), their tests in round-two/research/wave5-tests/, and the judges\' verdicts in round-two/research/wave5-outcome.md and wave5-test-results.json (under "panel").'
FILES4 = 'Its full text and tests are in round-two/research/wave4-results.json, wave4-results-all-ranked.json, wave4-test-results.json and round-two/research/wave4-tests/, and the judges\' verdicts in round-two/research/wave4-outcome.md.'
FILES3 = 'Its full text, tests and verdicts are in round-two/research/wave3-results.json, round-two/research/wave3-tests/ and round-two/research/wave3-outcome.md.'
jobs = [
 ('cross-photos', 'cross', 'The photographs and videos a person already holds: years of them on the phone and in a photo service, with their dates, places, faces, the sound in the videos, the screenshots and the pictures other people sent. Standing already: one spot on your own face followed through old photos; the pictures other people took of you; a murmur of your own family from old videos.'),
 ('cross-messages', 'cross', 'The messages and mail a person already holds: years of chats, voice notes, group threads, letters and mail, with who wrote, when, and how often. Already judged: your own past advice to a friend; a once-a-day letter of the real news of people you know. Stay away from anything that watches another person or writes in the person\'s name.'),
 ('cross-heard-watched-read', 'cross', 'The record of what a person has listened to, watched and read: listening history of the music services, viewing history, the books and articles read, the podcasts followed, the things searched for. People in the European Union can now pull much of this out continuously. Already judged: your own life between the songs; the search you gave up.'),
 ('cross-places', 'cross', 'The places a person has been: the location history that phones and map services keep, the places in the photographs, the journeys, the ordinary routes of every week, the addresses lived at. Already judged: a walk you know by heart, told at night; the old way home; a walk that tells you when to turn back.'),
 ('cross-sound-around', 'cross', 'The sound around a person, heard live by the microphone of a phone, of earphones, of a watch or of a home speaker: the room, the street, the voices, the kitchen, the weather, the animal, the silence. Stay away from recording or reporting other people. Already judged: talk that melts into a murmur; the room that dings; a two-minute recording that says what a noise is.'),
 ('cross-in-front', 'cross', 'What is in front of a person, seen live by the camera of a phone or by the camera of a television, a computer or a doorbell: the room, the table, the shelf, the sky, the street, the own face and hands. Already judged: the room that dings as you tidy; the map on the sign; naming birds and plants, which exists.'),
 ('cross-body', 'cross', 'The signals of a person\'s own body that the devices they wear already read: the pulse and its rhythm, breathing, steps and gait, sleep and waking, the movement of the head with earphones in, skin temperature, the voice. Not health advice and no diagnosis: the body as something that can steer sound, light, pictures or play.'),
 ('cross-money', 'cross', 'The trail a person\'s money leaves: bank and card records, receipts in the mail, orders, tickets, subscriptions, loyalty cards. People can now hand an outside program much of this. Not budgets, not spending reports and not subscription lists, which exist with many users: what else lies in a record of everything a person has bought, eaten out, travelled to and given?'),
 ('cross-time', 'cross', 'Time itself: the clock, the date, the calendar already filled in, daylight and the seasons, the weather of today and of any past day, the phases of the moon, the tides, anniversaries, the number of days a person has lived. Not calendars, planners or reminders: what can a device give a person out of time and the sky alone?'),
 ('cross-own-words', 'cross', 'A person\'s own words and voice: notes, files, drafts, old school work, diaries, voice memos, saved voicemail, the things typed into search boxes, the recordings of their own voice over the years. Already judged: your own past advice to a friend; the voice behind the camera. Stay away from anything that imitates a voice of a dead person.'),
 ('join-pairs', 'join', 'JOIN. Put two or three ideas together so that the weakness of one is covered by the strength of another. The best joins are between an idea that people would love and that already exists, and an idea that is new and that nobody would open: the loved habit carries the new thing. Also join an idea with one of the four standing candidates where that makes the candidate something a person comes back to in the second week.'),
 ('join-widen', 'join', 'WIDEN AND MOVE. Take ideas that fell for being narrow (one country, one trade, one illness, one kind of household) and find the wish underneath that most people share. Take ideas that fell because the device or the moment was wrong, and move them: to the earphones, the watch, the television, the car, the lock screen, the alarm, the last minutes before sleep. Take ideas that fell because they were "a delight for one evening" and find the form that returns by itself.'),
 ('defend-voices', 'defend', 'Y76 "The song that speaks your language" and Y41 with Y53 "The podcast that turns Italian" (two tests each found no product; all three last judges called them near misses). ' + FILES5 + ' And W25 "The voice she can hear" from wave three. ' + FILES3),
 ('defend-music', 'defend', 'Y29 "The record comes in where you are" from wave five. ' + FILES5 + ' And X10 "The message that joins the song" and X1 with X36 "Your own life between the songs" from wave four, which all three judges of that wave called near misses. ' + FILES4.replace('Its', 'Their')),
 ('defend-place', 'defend', 'Y74 "The way in one breath" from wave five (it once existed and died; the judges want the reason). ' + FILES5 + ' X26 "Where is that?" from wave four. ' + FILES4 + ' And W23 "Half an ear" from wave three. ' + FILES3),
 ('defend-screen', 'defend', 'Y50 "Called it: the television that hears you", Y61 "Don\'t move (the lucky seat, live)" and Y48 with Y51 "The search you gave up", all from wave five. ' + FILES5),
 ('shelf-a', 'shelf', shelf_slice(shelves[0])),
 ('shelf-b', 'shelf', shelf_slice(shelves[1])),
 ('shelf-c', 'shelf', shelf_slice(shelves[2])),
 ('needs-vanished', 'needs', 'An audit found that 46 needs of the first long list vanished between the two rounds without a row-by-row second look. Three of them were later given to an inventor. Nobody went through the other 43 and wrote a reason. Among them are needs about small children, basic skills, the sense of having too much to carry, and making new friends. The audit also found that many needs were closed with the words "it exists" or "it is crowded" with no search behind the claim.'),
 ('life-desk-work', 'life', 'Desk work as one person lives it: meetings, mail, waiting for other people, the hour after lunch, the walk to the coffee machine, working at home alone, the last half hour of the day, Sunday evening. Nothing that an employer must buy or allow, and no assistant for tasks, notes or mail: that is the most crowded market of all. What would one person at a desk be glad to be given for themselves?'),
 ('life-private-questions', 'life', 'What adults wonder about in private and cannot ask anyone: about their own body, about closeness and desire in a long life together, about being alone, about whether they are normal. Work from large surveys, advice columns and the public pages of clinics and counselling services, in several countries. Firm limits: nothing explicit in your notes, nothing about people under eighteen, nothing that watches, rates or contacts another person, no diagnosis and no treatment. Most people share these questions and almost nobody speaks them.'),
]
kindmap = "const KIND = { life: LIFE, cross: CROSS, join: JOIN, defend: DEFEND, shelf: SHELF, needs: NEEDS }"
out = 'const JOBS = [\n' + '\n'.join("  { key: '%s', kind: '%s', slice: %s }," % (k, kd, json.dumps(sl, ensure_ascii=False)) for k, kd, sl in jobs) + '\n]\n\n' + kindmap + '\n'
open(S + '/jobs.part.js', 'w').write(out)
print('jobs:', len(jobs))
