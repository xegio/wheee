#!/usr/bin/env python3
"""Builds the two workflow scripts of wave four from the source files in this folder
and from line ranges of round-two/workflows/wave-three.js (code that is reused unchanged).

  python3 build_wave4.py a                          writes round-two/workflows/wave-four.js
  python3 build_wave4.py b RESULTS.json OUT.js      writes the second run, with the first run's picks built in
     optional: --drop X12,X40   leave these picks out      --keep 12   keep only the first N picks
               --first-only     stop after the first tests  --done FILE.json   reuse the tests of an earlier, shorter run
               --second N       give a second test to survivors among the first N picks (12 if left out)
"""
import re, json, sys, os
S = os.path.dirname(os.path.abspath(__file__))
REPO = '/home/user/wheee'
w3 = open(REPO + '/round-two/workflows/wave-three.js').read().split('\n')

CHECK = {16: 'const PROJECT', 106: 'const TAIL', 173: 'const fill', 219: 'const QUOTES', 230: 'const ALONE', 258: 'const JSCHEMA',
         277: '}', 279: 'const LENSES', 286: ']', 296: '// ---', 361: "log('to be tested", 365: 'const THEAD', 369: '`',
         371: 'const T1', 395: '`', 397: 'const T2', 413: '`', 415: 'const TTAIL', 417: '` + RULES', 419: 'const TSCHEMA',
         441: '}', 445: 'const rec', 462: 'const SURVIVES', 512: 'const PSCHEMA', 531: '}', 533: "phase('Panel')", 537: 'LENSES.forEach'}
for n, start in CHECK.items():
    assert w3[n - 1].startswith(start), (n, w3[n - 1][:60])

def standing():
    line = w3[479]
    assert line.startswith('const STANDING = ')
    s = json.loads(line[len('const STANDING = '):])
    parts = re.split(r'(?m)^(?=### S\d)', s)
    keep = [p.strip('\n') for p in parts if re.match(r'### S(1|2|3|5)\.', p)]
    assert len(keep) == 4, len(keep)
    return 'const STANDING = ' + json.dumps('\n\n'.join(keep), ensure_ascii=False)

def build(src_name):
    out = []
    for ln in open(S + '/' + src_name).read().split('\n'):
        m = re.match(r'^//@@SLICE (\d+)-(\d+)@@$', ln)
        if m:
            out.extend(w3[int(m.group(1)) - 1:int(m.group(2))]); continue
        m = re.match(r'^//@@INCLUDE (\w+)@@$', ln)
        if m:
            out.append(open(S + '/' + m.group(1) + '.inc.js').read().rstrip('\n')); continue
        if ln == '//@@STANDING@@':
            out.append(standing()); continue
        assert '//@@' not in ln, ln
        out.append(ln)
    return '\n'.join(out)

def rep(text, old, new):
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new)

mode = sys.argv[1]
if mode == 'a':
    t = build('a.src.js')
    t = rep(t, r'.match(/W\d+/)', r'.match(/X\d+/)')
    t = rep(t, 'such as "W7"', 'such as "X7"')
    open(REPO + '/round-two/workflows/wave-four.js', 'w').write(t)
    print('wrote wave-four.js', len(t), 'characters')
elif mode == 'b':
    res = json.load(open(sys.argv[2]))
    if 'result' in res and 'picked' not in res: res = res['result']
    picked = res['picked']
    extra = sys.argv[4:]
    if '--drop' in extra:
        drop = set(extra[extra.index('--drop') + 1].split(','))
        picked = [p for p in picked if p['root'] not in drop]
    if '--keep' in extra:
        picked = picked[:int(extra[extra.index('--keep') + 1])]
    data = {'picked': picked, 'untested': res.get('untested', []), 'n_ideas': res.get('n_ideas', len(res.get('ideas', [])))}
    if '--first-only' in extra: data['first_only'] = True
    if '--second' in extra: data['n_second'] = int(extra[extra.index('--second') + 1])
    if '--done' in extra:
        done = json.load(open(extra[extra.index('--done') + 1]))
        if 'result' in done and 'tests' not in done: done = done['result']
        data['done'] = {k: v for k, v in (done.get('tests') or {}).items() if v and (v.get('first') or v.get('second'))}
    t = build('b.src.js')
    t = rep(t, '/*DATA*/', 'const DATA = ' + json.dumps(data, ensure_ascii=False))
    t = rep(t, 'for example S3 or W17', 'for example S3 or X17')
    t = rep(t, "    strongest_form: { type: 'string' },",
            "    origin_check: { type: 'string', description: 'the origin checked at its source: whether the paper, trial or patent says what the idea\\'s researcher claims (who, how many, where, how long, what was measured, the result, the limits), whether you read it in full, and what its makers did afterwards' },\n    strongest_form: { type: 'string' },")
    t = rep(t, "    + '\\n  Need: ' + clip(v.need_evidence, 760)",
            "    + (v.origin_check ? '\\n  The origin, checked at its source: ' + clip(v.origin_check, 800) : '')\n    + '\\n  Need: ' + clip(v.need_evidence, 760)")
    open(sys.argv[3], 'w').write(t)
    print('wrote', sys.argv[3], len(t), 'characters;', len(picked), 'picks:', ', '.join(p['root'] for p in picked))
