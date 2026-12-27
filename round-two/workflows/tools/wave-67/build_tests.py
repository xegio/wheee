#!/usr/bin/env python3
"""Builds round-two/workflows/wave-67-test.js: one test run for waves six and seven together.

It merges the best ideas of wave six and wave seven (those above the gap in the first judges' scores) with three
ideas of wave five that its panel said deserved a test, and with Y60 of wave five, whose two tests are reused so
that a second panel judges it. The merged list is saved as round-two/research/wave67-picks.json. The script is
then built by tools/wave-four/build_wave4.py b, and the wave-four wording is replaced, as tools/wave-five/build_wave5.py b does.

  python3 build_tests.py
"""
import os, re, sys, json, subprocess, tempfile
S = os.path.dirname(os.path.abspath(__file__))
REPO = '/home/user/wheee'
R = REPO + '/round-two/research/'
T = REPO + '/round-two/workflows/tools/'

KEEP7 = ['Z13', 'Z1', 'Z17', 'Z10', 'Z22', 'Z24']            # wave seven: scores 36 to 22, then a gap to 14
KEEP6 = ['V31', 'V17', 'V5', 'V10', 'V35', 'V40', 'V19']     # wave six: scores 34 to 17, then a gap to 12
Y_NEW = ['Y5', 'Y20', 'Y36']                                 # named by at least two of wave five's three panel judges
Y_AGAIN = 'Y60'                                              # passed that panel with a reservation, two votes of three

def load(name):
    d = json.load(open(R + name))
    return d['result'] if 'result' in d else d

w5, w6, w7, t5 = load('wave5-results.json'), load('wave6-results.json'), load('wave7-results.json'), load('wave5-test-results.json')

def clip(x, n):
    s = ' '.join(('' if x is None else (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False))).split())
    return s[:n] + '…' if len(s) > n else s

def idea_of(res, id_):
    meta = [i for i in res['ideas'] if i['id'] == id_][0]
    cands = [x for x in res['found'][meta['researcher']]['ideas'] if x and x.get('name') == meta['name']]
    assert len(cands) == 1, (id_, len(cands))
    return meta['researcher'], cands[0]

def entry(id_, key, x, n=1):
    # the same text that the first runs give the judges (function "entry" in wave-five.js), so that a tester reads what a judge read
    t = '### ' + id_ + '. ' + clip(x['name'], 120)
    t += ('\nResearcher: ' + key + '. Group claimed: ' + x['group'] + '. Device: ' + clip(x.get('device'), 80) + '. Needs camera glasses: '
          + ('yes' if x.get('glasses_only') else 'no') + ". Researcher's scores: new or different " + str(x.get('score_new'))
          + ', people would use ' + str(x.get('score_use')) + ', can be built ' + str(x.get('score_build')) + '.')
    t += '\n- What it is: ' + clip(x.get('what_it_is'), 500)
    t += '\n- Where it comes from: ' + clip(x.get('origin'), 320)
    t += '\n- The record of real people: ' + clip(x.get('record_of_use'), round(1100 * n)) + ' Read in full by the researcher: ' + ('yes' if x.get('read_in_full') else 'no') + '.'
    t += '\n- Who wants it today, and the evidence: ' + clip(x.get('wanting'), round(900 * n))
    if x.get('ordinary_day'): t += '\n- An ordinary day: ' + clip(x['ordinary_day'], round(520 * n))
    t += '\n- What exists today, and where the researcher looked: ' + clip(x.get('exists_or_tried'), round(900 * n))
    if x.get('tried_by'): t += '\n- Who built it, when, and what happened afterwards: ' + clip(x['tried_by'], round(600 * n))
    if x.get('stated_cause'): t += '\n- What held it back, and in whose words: ' + clip(x['stated_cause'], round(560 * n))
    t += '\n- Why now, or why never: ' + clip(x.get('why_now_or_why_never'), round(760 * n))
    t += '\n- Best argument against: ' + clip(x.get('argument_against'), round(560 * n))
    if n >= 1 and isinstance(x.get('sources'), list) and x['sources']:
        t += '\n- Sources named by the researcher: ' + clip(' ; '.join(x['sources'][:6]), 700)
    return t

# self-test of the port: it must rebuild the text that wave five's own run wrote for Y60 and its two twins
p60 = [p for p in w5['picked'] if p['root'] == Y_AGAIN][0]
mine = '\n\n'.join(entry(i, *idea_of(w5, i)) for i in p60['ids']) + '\n\nThe judges would place it in the group: ' + p60['group'] + '.'
assert mine == p60['text'], 'the port of entry() differs from the run: ' + str([(a, b) for a, b in zip(mine.split('\n'), p60['text'].split('\n')) if a != b][:1])

def pick_of(res, root, n_wave):
    p = [p for p in res['picked'] if p['root'] == root]
    assert len(p) == 1, root
    q = dict(p[0]); q['n_wave'] = n_wave
    return q

def pick_from_ranked(res, root, n_wave, note):
    g = [g for g in res['ranked'] if g['ids'][0] == root]
    assert len(g) == 1 and g[0]['ids'] == [root], root
    key, x = idea_of(res, root)
    return {'root': root, 'ids': [root], 'name': g[0]['name'], 'group': g[0]['group'], 'score': g[0]['score'], 'ranks': g[0]['ranks'], 'questions': [],
            'text': entry(root, key, x) + '\n\nThe judges would place it in the group: ' + g[0]['group'] + '.', 'n_wave': n_wave, 'note': note}

n5, n6, n7 = w5['n_ideas'], w6['n_ideas'], w7['n_ideas']
again = pick_of(w5, Y_AGAIN, n5)
pv = [x for x in t5['panel']['person']['verdicts'] + t5['panel']['doubter']['verdicts'] + t5['panel']['brief']['verdicts'] if x['id'] == Y_AGAIN]
assert sorted(x['passes'] for x in pv) == ['near miss', 'passes with a reservation', 'passes with a reservation'], [x['passes'] for x in pv]
again['note'] = ('This idea was tested and judged in wave five, and the two tests below are those tests. Of that panel\'s three judges, two let it '
                 'pass with a reservation and one called it a near miss, and all three said it may work best as a second source of sound inside S1. '
                 'Judge it again here by the same standard as the others.')
picks = [again]
z = [pick_of(w7, r, n7) for r in KEEP7]
v = [pick_of(w6, r, n6) for r in KEEP6]
for i in range(max(len(z), len(v))):          # the two waves take turns, best first
    if i < len(z): picks.append(z[i])
    if i < len(v): picks.append(v[i])
for r in Y_NEW:
    picks.append(pick_from_ranked(w5, r, n5, 'This idea is from wave five. Its first judges ranked it low, and no fresh researcher looked at it then. '
                                             'The panel that judged wave five named it as one that deserved a test.'))
for i, p in enumerate(picks):
    old = p.get('tkey')
    p['tkey'] = 't%02d-%s' % (i + 1, p['root'].lower())
    if p['root'] == Y_AGAIN: assert p['tkey'] == old == 't01-y60', (old, p['tkey'])
assert len({p['tkey'] for p in picks}) == len(picks) == 17

def what_of(res, root):
    return clip(idea_of(res, root)[1].get('what_it_is'), 260)

untested = []
for res, keep in ((w7, KEEP7), (w6, KEEP6)):
    for p in res['picked']:                    # ranked high enough for a test, and cut here to keep the run inside its budget
        if p['root'] not in keep:
            g = [g for g in res['ranked'] if g['ids'] == p['ids']][0]
            untested.append({'root': p['root'], 'name': p['name'], 'group': p['group'], 'glasses': g.get('glasses', 0), 'platform': g.get('platform', 0), 'what': what_of(res, p['root'])})
    untested.extend(res['untested'])
untested.extend(u for u in w5['untested'] if u['root'] == 'Y69')

merged = {'picked': picks, 'untested': untested, 'n_ideas': n6 + n7}
json.dump(merged, open(R + 'wave67-picks.json', 'w'), ensure_ascii=False, indent=1)

tmpd = tempfile.mkdtemp()
done = {'tests': {'t01-y60': t5['tests']['t01-y60']}}
assert done['tests']['t01-y60']['first'] and done['tests']['t01-y60']['second']
json.dump(done, open(tmpd + '/done.json', 'w'), ensure_ascii=False)
subprocess.check_call([sys.executable, T + 'wave-four/build_wave4.py', 'b', R + 'wave67-picks.json', tmpd + '/raw-b.js', '--second', str(len(picks)), '--done', tmpd + '/done.json'])
t = open(tmpd + '/raw-b.js').read()

def rep(text, old, new, count=1):
    assert text.count(old) == count, (old[:70], text.count(old))
    return text.replace(old, new)

def line(text, start, new):
    ls = text.split('\n')
    hits = [i for i, l in enumerate(ls) if l.startswith(start)]
    assert len(hits) == 1, (start, len(hits))
    ls[hits[0]] = new
    return '\n'.join(ls)

def const_text(text, name):
    m = re.search(r"(?ms)^const " + name + r" = `.*?^`$", text)
    assert m, name
    return m.group(0)

t = rep(t, "name: 'wave-four-test',", "name: 'wave-67-test',")
t = rep(t, "description: 'Wave four, second run:", "description: 'Waves six and seven, second run:")
t = rep(t, const_text(t, 'GROUPS'), const_text(open(T + 'wave-seven/groups.part.js').read(), 'GROUPS'))
t = rep(t, 'wave4-@@KEY@@', 'wave67-@@KEY@@', 2)
t = rep(t, "DIR: 'wave4-tests'", "DIR: 'wave67-tests'", 2)
t = rep(t, 'You are one of about ten researchers working in parallel', 'You are one of about sixteen researchers working in parallel')
old_origin = [l for l in t.split('\n') if l.startswith('The ideas of this wave come from records of real people:')]
assert len(old_origin) == 1
t = rep(t, old_origin[0], 'The ideas tested in this run come from three kinds of work, and the letter of the id tells which. An id with Z comes from a researcher who read, row by row, one source that nobody in the project had opened: a contest archive, a register of grants, letters to helplines and advice columns, video, camera effects, low-star reviews, search suggestions, old app-store snapshots, home-made software, people\'s own words, a craft, a pastime from before screens, software toys, aids, a complaint register or a crowdfunding site. An id with V comes from a researcher who worked only on what the project already holds: crossing one kind of material with a moment of the day and a feeling, joining or widening earlier ideas, defending an earlier near miss in a changed form, or testing an idea that had been set aside untested. An id with Y comes from an inventor who started from a part of life, a new ability or a local habit. So besides the search for a product that exists, check the origin at its source. If the idea leans on a row of a source (a contest entry, a product that was once sold, a count of installs, votes, reviews or searches), open that source and say whether it shows what the idea\'s researcher claims, and what it does not show. If the idea is offered as "tried but failed", find the maker\'s own words on why it ended: a cause that is only inferred counts as not known. If it leans on a new ability, or on something a phone or computer is said to allow, open the maker\'s own developer page and say whether an outside developer may really do what the idea needs, on which devices and under which limits, and quote the sentence. If it is a changed form of an earlier idea, say whether the change answers the objection it was made for. If it leans on a study, read it in full and say what it does not show.')
t = line(t, '    origin_check: {', "    origin_check: { type: 'string', description: 'the origin checked at its source: for a row of a source (a contest entry, a product once sold, a count of installs, votes or searches), whether the source says what the researcher of the idea claims; for a new ability, the developer page of the maker and the sentence that allows or forbids what the idea needs; for a changed form of an earlier idea, whether the change answers the objection; for a study, whether you read it in full and what it does not show' },")
t = rep(t, 'was judged by three earlier panels of three judges. Of those nine judges, nine let S1 pass, nine S5, eight S2 and seven S3.',
        'was judged by five earlier panels of three judges. Of those fifteen judges, fifteen let S1 pass, fifteen S5, fourteen S2 and eleven S3.')
old_weigh = [l for l in t.split('\n') if l.startswith('None of the four standing candidates has been tried on real people:')]
assert len(old_weigh) == 1
t = rep(t, 'HOW TO WEIGH THE RECORD OF REAL PEOPLE\n' + old_weigh[0],
        'HOW TO WEIGH WANTING\nNone of the four standing candidates has been tried on real people: every "people would use it" about them is a judgment. The same is true of the new ideas. Weigh shown wanting for exactly what it is. People who already do the thing by hand, pay for a clumsy version of it, or do it again every day though nobody makes them count for much. A survey answer, a few voices in a forum, a researcher\'s own sense that people would love it, or a thing that is loved in one country count for little. A new ability is no evidence of wanting at all.')
t = rep(t, 'for example S3 or X17', 'for example S3 or Z17')
t = rep(t, 'round-two/research/wave4-outcome.md', 'round-two/research/wave67-outcome.md')
t = rep(t, "' (of ' + DATA.n_ideas + ' ideas).\\n'", "' (of the ' + (g.n_wave || DATA.n_ideas) + ' ideas of its own wave).' + (g.note ? ' ' + g.note : '') + '\\n'")
t = rep(t, 'PART TWO: THE BEST IDEAS OF THE NEW WAVE, EACH WITH EVERY TEST MADE OF IT\\n\\n',
        'PART TWO: THE BEST IDEAS OF THE THREE NEWEST WAVES, EACH WITH EVERY TEST MADE OF IT\\nThe letter of an id tells where the idea comes from. V: wave six, in which researchers worked only on what the project already holds (crossing one kind of material with a moment of the day and a feeling, joining and widening earlier ideas, defending earlier near misses in a changed form, testing ideas that had been set aside). Z: wave seven, in which each researcher read one source that nobody in the project had opened. Y: wave five, invention from parts of life, new abilities and local habits.\\n\\n')
WAVES = (' What the waves looked at: in wave six, 22 researchers worked only on what the project already holds. Ten of them each crossed one kind of material '
         '(photographs, messages, things heard, watched or read, places, the sound around, what is in front of the camera, the body, money, time, a person\'s own words) '
         'with eight moments of the day and six feelings, two joined and widened ideas on file, four defended twelve earlier near misses in a changed form, three tested '
         '29 ideas that had been set aside untested, one screened 43 vanished needs again, and two invented from desk work and from questions people cannot ask anyone. '
         'They handed back ' + str(n6) + ' ideas, V1 to V' + str(n6) + '. In wave seven, 22 researchers each read one source that no researcher of the project had opened '
         '(contest archives, grants, helplines and advice columns, video, camera effects, low-star reviews, search suggestions, old app-store snapshots, home-made software, '
         'people\'s own words, crafts of attention, pleasures from before screens, software toys, aids, complaint registers, crowdfunding sites missed before). They handed back '
         + str(n7) + ' ideas, Z1 to Z' + str(n7) + '. Three judges ranked each wave, and the ideas above the gap in their scores were tested here: seven of wave six and six of wave seven. '
         'The rest of the ranked ideas are in part three, untested for lack of budget. Three ideas of wave five that its panel said deserved a test (Y5, Y20, Y36) are tested here too, '
         'and Y60, which that panel let pass with a reservation by two votes of three, is judged a second time on its two existing tests.')
t = rep(t, 'with one paragraph that says in plain words what this wave looked at and what it found.',
        'with one paragraph that says in plain words what these waves looked at and what was found.' + WAVES)
assert 'wave4' not in t and 'Wave four' not in t and 'wave-four' not in t, [m.start() for m in re.finditer('wave4|Wave four|wave-four', t)][:5]
assert '`' not in WAVES and '${' not in t.split('const DATA')[0]
open(REPO + '/round-two/workflows/wave-67-test.js', 'w').write(t)
print('wrote wave-67-test.js', len(t), 'characters;', len(picks), 'picks:', ', '.join(p['tkey'] for p in picks))
print('part three (untested):', ', '.join(u['root'] for u in untested))
