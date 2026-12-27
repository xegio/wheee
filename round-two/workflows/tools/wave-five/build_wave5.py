#!/usr/bin/env python3
"""Builds round-two/workflows/wave-five.js, the first run of wave five (seekers, one auditor, three judges).

It takes the code that is reused unchanged from the built round-two/workflows/wave-four.js, by line ranges that are
checked first, and the new texts from the *.part.js files in this folder.

  python3 build_wave5.py a                       writes round-two/workflows/wave-five.js
  python3 build_wave5.py b RESULTS.json [N]      writes round-two/workflows/wave-five-test.js, the second run (tests, panel, writer);
                                                 N is how many of the first picks get a second test if they survive (16 if left out)
"""
import os, re, sys
S = os.path.dirname(os.path.abspath(__file__))
REPO = '/home/user/wheee'
w4 = open(REPO + '/round-two/workflows/wave-four.js').read().split('\n')
CHECK = {1: 'export const meta', 8: '}', 10: 'const N_TEST', 12: 'const PROJECT', 18: 'const GROUPS', 24: 'const HEAD',
         50: 'const PROVE', 52: 'const PROTO', 102: 'const RULES', 116: 'const TAIL', 121: 'const IDEA', 147: 'const SCHEMA',
         161: 'const JOBS', 199: ']', 201: 'const KIND', 203: 'const fill'}
for n, start in CHECK.items():
    assert w4[n - 1].startswith(start), (n, w4[n - 1][:60])

def part(name):
    return open(S + '/' + name).read().rstrip('\n')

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

if sys.argv[1] == 'b':
    import subprocess, tempfile
    results = os.path.abspath(sys.argv[2])
    n_second = sys.argv[3] if len(sys.argv) > 3 else '16'
    tmp = tempfile.mkdtemp() + '/raw-b.js'
    subprocess.check_call([sys.executable, REPO + '/round-two/workflows/tools/wave-four/build_wave4.py', 'b', results, tmp, '--second', n_second])
    t = open(tmp).read()
    t = rep(t, "name: 'wave-four-test',", "name: 'wave-five-test',")
    t = rep(t, "description: 'Wave four, second run:", "description: 'Wave five, second run:")
    t = rep(t, const_text(t, 'GROUPS'), const_text(part('groups.part.js'), 'GROUPS'))
    t = rep(t, 'wave4-@@KEY@@', 'wave5-@@KEY@@', 2)
    t = rep(t, "DIR: 'wave4-tests'", "DIR: 'wave5-tests'", 2)
    t = rep(t, 'You are one of about ten researchers working in parallel', 'You are one of about sixteen researchers working in parallel')
    old_origin = [l for l in t.split('\n') if l.startswith('The ideas of this wave come from records of real people:')]
    assert len(old_origin) == 1
    t = rep(t, old_origin[0], "The ideas of this wave were invented by researchers who each started from a part of life, from a new ability of 2025 or 2026, or from a habit or a loved local product in one language area. So besides the search for a product that exists, check the origin at its source. If the idea leans on a new ability, open the maker's own developer page and say whether an outside developer may really do what the idea needs, on which devices and under which limits, and quote the sentence. If it leans on a local product, a habit or a figure of use, open the source and say whether it shows what the idea's researcher claims, and how the local product fares at home: a thing that exists with many users anywhere is not \"never done\", and a thing loved in one country that was tried elsewhere and died may be \"tried but failed\". If it leans on a study, read it in full and say what it does not show.")
    t = line(t, '    origin_check: {', "    origin_check: { type: 'string', description: 'the origin checked at its source: for a new ability, the maker\\'s developer page and the sentence that allows or forbids what the idea needs; for a local product, a habit or a figure, whether the source says what the idea\\'s researcher claims; for a study, whether you read it in full and what it does not show' },")
    t = rep(t, 'was judged by three earlier panels of three judges. Of those nine judges, nine let S1 pass, nine S5, eight S2 and seven S3.',
            'was judged by four earlier panels of three judges. Of those twelve judges, twelve let S1 pass, twelve S5, eleven S2 and nine S3.')
    old_weigh = [l for l in t.split('\n') if l.startswith('None of the four standing candidates has been tried on real people:')]
    assert len(old_weigh) == 1
    t = rep(t, 'HOW TO WEIGH THE RECORD OF REAL PEOPLE\n' + old_weigh[0],
            'HOW TO WEIGH WANTING\nNone of the four standing candidates has been tried on real people: every "people would use it" about them is a judgment. The same is true of the new ideas. Weigh shown wanting for exactly what it is. People who already do the thing by hand, pay for a clumsy version of it, or do it again every day though nobody makes them count for much. A survey answer, a few voices in a forum, a researcher\'s own sense that people would love it, or a thing that is loved in one country count for little. A new ability is no evidence of wanting at all.')
    t = rep(t, 'for example S3 or X17', 'for example S3 or Y17')
    t = rep(t, 'round-two/research/wave4-outcome.md', 'round-two/research/wave5-outcome.md')
    assert 'wave4' not in t and 'Wave four' not in t and 'wave-four' not in t, [m.start() for m in re.finditer('wave4|Wave four|wave-four', t)][:5]
    # ids such as X36 may stay inside the ideas' own texts: researchers refer there to ideas judged in wave four
    open(REPO + '/round-two/workflows/wave-five-test.js', 'w').write(t)
    print('wrote wave-five-test.js', len(t), 'characters')
    sys.exit(0)

assert sys.argv[1] == 'a'

mid = '\n'.join(w4[101:160])   # RULES, TAIL, IDEA, SCHEMA
mid = rep(mid, 'wave4-@@KEY@@', 'wave5-@@KEY@@', 2)
mid = rep(mid, 'after about ninety tool calls', 'after about seventy tool calls')
mid = line(mid, '    origin: {', "    origin: { type: 'string', description: 'where the idea comes from: the moment of life with the accounts you read, the new ability with its maker\\'s page and date, or the local practice or product with place, language and address' },")
mid = line(mid, '    record_of_use: {', "    record_of_use: { type: 'string', description: 'the evidence of real people: what people already do by hand or with a workaround, how many and how often, in their own words where you have them, any study or counted use of a near thing, and what this evidence does not show. Write \"none found\" if there is none' },")
mid = line(mid, '    read_in_full: {', "    read_in_full: { type: 'boolean', description: 'true only if you read in full the main source you lean on, and not just a summary or a search result' },")
mid = line(mid, '    seed_findings: {', "    seed_findings: { type: 'string', description: 'four to six sentences: what you read, how many rows or moments you wrote down, how many ideas you wrote before sieving, and the strongest things you found' },")

rest = '\n'.join(w4[202:])     # from "const fill" to the end
n12 = rest.count('twelve')            # the judges rank sixteen in this wave; done before the new texts go in
rest = rest.replace('twelve', 'sixteen')
rest = rep(rest, """const found = await parallel(JOBS.map(j => () =>
  safe(fill(HEAD + KIND[j.kind] + TAIL, { SLICE: j.slice, DIR: 'wave4', KEY: j.key, SEARCHES: '26' }),
    { label: 'seek ' + j.key, phase: 'Seek', schema: SCHEMA, effort: 'high', model: 'opus' })))""",
"""const JOBLIST = JOBS.map(j => '- ' + j.key + ': ' + clip(j.slice, 230)).join('\\n')
const both = await parallel([() => safe(fill(AUDIT, { JOBLIST }), { label: 'audit gaps', phase: 'Seek', schema: ASCHEMA, effort: 'high', model: 'opus' })]
  .concat(JOBS.map(j => () =>
    safe(fill(HEAD + KIND[j.kind] + TAIL, { SLICE: j.slice, DIR: 'wave5', KEY: j.key, SEARCHES: '24' }),
      { label: 'seek ' + j.key, phase: 'Seek', schema: SCHEMA, effort: 'high', model: 'opus' }))))
const audit = both[0] || null
const found = both.slice(1)""")
rest = rep(rest, "log(JOBS.length + ' researchers')", "log(JOBS.length + ' researchers and one auditor')")
rest = rep(rest, "all.push({ id: 'X' + (all.length + 1)", "all.push({ id: 'Y' + (all.length + 1)")
rest = rep(rest, "if (!all.length) return { found: foundOut,", "if (!all.length) return { audit, found: foundOut,")
rest = rep(rest, "return {\n  found: foundOut,", "return {\n  audit,\n  found: foundOut,")
rest = rep(rest, "a private sound when you walk into your own room (6, 3, 5)", "your own untidy room shown live as a cleaning game that sounds a note each time you put one thing right (6, 3, 5)")
rest = rep(rest, "New ideas from about thirty-five researchers, listed below with the ids X1, X2 and so on. This wave searched only where a record of real people already exists: things that research teams and students built and tried with people and never offered to the public, findings from trials, and features that makers patented and never shipped. Each idea",
           "New ideas from about forty researchers, listed below with the ids Y1, Y2 and so on. This wave was invention in places where no inventor of the project had been sent: fifteen parts of life, thirteen fields of new abilities of 2025 and 2026 read row by row, and twelve language areas read for pastimes, habits and wishes. Each idea")
old_weigh = [l for l in rest.split('\n') if l.startswith('It is what the earlier candidates lack')]
assert len(old_weigh) == 1
rest = rep(rest, 'HOW TO WEIGH THE RECORD OF REAL PEOPLE\n' + old_weigh[0],
           'HOW TO WEIGH WANTING\nIt is what the earlier candidates lack, so weigh shown wanting above anything a researcher merely believes, and weigh it for exactly what it is. People who already do the thing by hand, pay for a clumsy version of it, or do it again every day though nobody makes them count for much. A survey answer, a forum thread with a few voices, or a researcher\'s own sense that people would love it count for little. A new ability is no evidence of wanting at all, and neither is the fact that something is loved in one country.')
rest = rep(rest, r'.match(/X\d+/)', r'.match(/Y\d+/)')
rest = rep(rest, 'if (!ids.length || i >= 12) return', 'if (!ids.length || i >= N_TEST) return')   # sixteen ranks count, not twelve
rest = rep(rest, 'g.score += 12 - i', 'g.score += N_TEST - i')
rest = rep(rest, 'such as "X7"', 'such as "Y7"')

out = [part('head.part.js'), ''] + w4[11:17] + [part('groups.part.js'), ''] + w4[49:51] + [part('kinds.part.js'), '', mid, '', part('jobs.part.js'), '', rest]
t = '\n'.join(out)
assert 'wave4' not in t.replace('wave4-outcome.md', '').replace('wave4/', ''), [m.start() for m in re.finditer('wave4', t)][:5]
assert not re.search(r"\bX\d+\b", t), re.search(r"\bX\d+\b", t)
open(REPO + '/round-two/workflows/wave-five.js', 'w').write(t)
print('wrote wave-five.js', len(t), 'characters;', 'twelve replaced', n12, 'times')
