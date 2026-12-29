#!/usr/bin/env python3
"""Builds round-two/workflows/wave-eight-y24.js, a small follow-up to wave eight.

Ten of the seventeen ideas survived their first test, and the budget gave a second test to eight. Of the two left out,
Y24 "Last orders" was "not found" after one short test and is the idea the judges of wave eight placed highest among
the new ones (a near miss for all three, who each named the single short test as a weakness). This run gives Y24 the
second test with a full ration that the plan promised to every survivor. If the second researcher does not break it,
the three judges read the same dossier again, with the second test added, and judge Y24 only.
Z14 "See the Air" is left without a second test: its first test found the same thing in use by few people, no cause
of failure is documented, and all three judges let it fall.

  python3 build_y24.py        writes round-two/workflows/wave-eight-y24.js
"""
import json

REPO = '/home/user/wheee'
W = REPO + '/round-two/workflows/'
R = REPO + '/round-two/research/'

src = open(W + 'wave-eight.js').read()
prev = json.load(open(R + 'wave8-results.json'))['result']


def cut(text, start, end):
    assert text.count(start) == 1 and text.count(end) >= 1, (text.count(start), text.count(end), start[:50])
    i = text.index(start)
    return text[i:text.index(end, i)]


meta_old = cut(src, 'export const meta = {', '\n}\n') + '\n}\n'
head = cut(src, meta_old, "phase('Places')")[len(meta_old):]
panel_block = cut(src, '// ---------------------------------------------------------------- Panel', "phase('Panel')")

META = """export const meta = {
  name: 'wave-eight-y24',
  description: 'Wave eight, follow-up: the second test with a full ration for Y24, the one new idea that was not found after a short first test and had no second test; if it is not broken, the three judges read the dossier again and judge Y24 only',
  phases: [
    { title: 'Test', detail: 'a second fresh researcher with a full ration tries to break Y24', model: 'opus' },
    { title: 'Panel', detail: 'if Y24 is not broken, three judges read the dossier with the second test added and judge Y24 only', model: 'opus' },
  ],
}
"""

FLOW = """
// ---------------------------------------------------------------- what wave eight found, from round-two/research/wave8-results.json
const PREV = /*PREV*/
const placeRes = places.map(pl => PREV.places[pl.key])
const firsts = picked.map(g => PREV.tests[g.tkey].first)
const seconds = {}
picked.forEach((g, i) => { if (PREV.tests[g.tkey].second) seconds[i] = PREV.tests[g.tkey].second })
const iY = picked.map(g => g.root).indexOf('Y24')
const dropped = [picked.map(g => g.root).indexOf('Z14')]      // survived its first test as "few users" and stays without a second test
if (iY < 0 || dropped[0] < 0 || seconds[iY] || !firsts[iY]) throw new Error('the record does not look as expected')

phase('Test')
const second = await safe(fill(THEAD + ORIGIN + T2 + TTAIL, withRation({ IDEA: ideaText(picked[iY]), FIRST: firstText(firsts[iY]), DIR: 'wave8-tests', KEY: 'y24-second' }, 'second')),
  { label: 'test y24-second', phase: 'Test', schema: TSCHEMA, effort: 'high', model: 'opus' })
if (second) seconds[iY] = second
const stands = second && ['not found', 'stands as never done', 'stands as tried but failed', 'died'].indexOf(second.verdict) >= 0
log('second test of Y24: ' + (second ? second.verdict : 'lost') + (stands ? '; the judges read it again' : '; no second sitting'))
if (!stands) return { second, panel: null }

"""

SITTING = """
const YHOW = `HOW TO ANSWER
This is a second sitting. Three judges read this dossier a short while ago, when the idea Y24 had had only one short test. Nothing in the dossier has changed since, except that Y24 has now had a second test by a fresh researcher with a full ration, which is shown in its entry. Judge Y24 only, by the same standard as you would judge everything else in the dossier: give the group it belongs to now ("never done", "tried but failed" or "neither"); whether by the person's words it "passes", "passes with a reservation", is a "near miss" or "falls"; three scores from 1 to 10 (that it is new, or for "tried but failed" that something is truly different now; that people would use it; that a small maker can build it); and one or two sentences that name the deciding fact. Then say in one sentence where it stands beside S1, S2, S3 and S5.
`
const i0 = PHEAD.indexOf('HOW TO ANSWER\\n')
if (i0 < 0) throw new Error('no HOW TO ANSWER in the panel instructions')
const YHEAD = PHEAD.slice(0, i0) + YHOW
const YSCHEMA = {
  type: 'object',
  properties: {
    id: { type: 'string', description: 'Y24' },
    group: { type: 'string', enum: ['never done', 'tried but failed', 'neither'] },
    passes: { type: 'string', enum: ['passes', 'passes with a reservation', 'near miss', 'falls'] },
    score_new_or_different: { type: 'integer' }, score_people_would_use: { type: 'integer' }, score_can_be_built: { type: 'integer' },
    reason: { type: 'string' },
    beside_the_standing_candidates: { type: 'string' },
  },
  required: ['id', 'group', 'passes', 'score_new_or_different', 'score_people_would_use', 'score_can_be_built', 'reason', 'beside_the_standing_candidates'],
}
phase('Panel')
const panel = await parallel(LENSES.map(l => () =>
  safe(fill(YHEAD, { LENS: l[2], DOSSIER: pdossier }), { label: 'panel ' + l[0] + ' on y24', phase: 'Panel', schema: YSCHEMA, effort: 'high', model: 'opus' })))
const panelOut = {}
LENSES.forEach((l, i) => { panelOut[l[0]] = panel[i] })
return { second, panel: panelOut }
"""

# The dossier's sentence about the short first tests must now say that Y24 has had its second test.
old = "The first test of the other twelve was a short one with about half the ration."
assert panel_block.count(old) == 1
out = META + head + FLOW.replace('/*PREV*/', json.dumps({'places': prev['places'], 'tests': prev['tests']}, ensure_ascii=False)) + panel_block + SITTING
assert out.count('export const meta') == 1 and "phase('Places')" not in out
open(W + 'wave-eight-y24.js', 'w').write(out)
print('wave-eight-y24.js', len(out), 'characters')
