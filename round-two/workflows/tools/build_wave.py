#!/usr/bin/env python3
"""Builds the first run (seekers and three judges) of a later wave from a folder of parts.

  python3 build_wave.py FOLDER        e.g. python3 build_wave.py wave-seven

FOLDER (inside this folder) holds:
  wave.json        {"out": "wave-seven.js", "id": "Z", "dir": "wave7", "searches": "30", "tool_calls": "eighty",
                    "rank_word": "twelve", "judge_intro": "New ideas from about twenty researchers, ... Each idea"}
  head.part.js     meta and N_TEST
  groups.part.js   GROUPS and HEAD (HEAD may use PROJECT and GROUPS)
  kinds.part.js    the kinds of instructions (may use PROVE)
  jobs.part.js     JOBS and KIND

The code that is reused unchanged comes from the built round-two/workflows/wave-four.js, by line ranges that are checked first.
The judges' paragraph on how to weigh wanting is the one written for wave five.
"""
import os, re, sys, json
S = os.path.dirname(os.path.abspath(__file__)) + '/' + sys.argv[1].strip('/')
REPO = '/home/user/wheee'
cfg = json.load(open(S + '/wave.json'))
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

mid = '\n'.join(w4[101:160])   # RULES, TAIL, IDEA, SCHEMA
mid = rep(mid, 'wave4-@@KEY@@', cfg['dir'] + '-@@KEY@@', 2)
mid = rep(mid, 'after about ninety tool calls', 'after about ' + cfg['tool_calls'] + ' tool calls')
mid = line(mid, '    origin: {', "    origin: { type: 'string', description: 'where the idea comes from: the source and the rows in it, the moment of life with the accounts you read, the new ability with its maker\\'s page and date, or the earlier ideas of this project that it joins, with their ids' },")
mid = line(mid, '    record_of_use: {', "    record_of_use: { type: 'string', description: 'the evidence of real people: what people already do by hand or with a workaround, counts of votes, uses, copies, complaints, questions, backers or installs with their dates, people\\'s own words where you have them, and what this evidence does not show. Write \"none found\" if there is none' },")
mid = line(mid, '    read_in_full: {', "    read_in_full: { type: 'boolean', description: 'true only if you read in full the main source you lean on, and not just a summary or a search result' },")
mid = line(mid, '    seed_findings: {', "    seed_findings: { type: 'string', description: 'four to six sentences: what you read, how many rows the source holds and how many you looked at, how many rows or ideas you wrote down, what refused you, and the strongest things you found' },")

rest = '\n'.join(w4[202:])     # from "const fill" to the end
if cfg.get('rank_word', 'twelve') != 'twelve':
    rest = rest.replace('twelve', cfg['rank_word'])
rest = rep(rest, "DIR: 'wave4', KEY: j.key, SEARCHES: '26'", "DIR: '" + cfg['dir'] + "', KEY: j.key, SEARCHES: '" + cfg['searches'] + "'")
rest = rep(rest, "all.push({ id: 'X' + (all.length + 1)", "all.push({ id: '" + cfg['id'] + "' + (all.length + 1)")
rest = rep(rest, "a private sound when you walk into your own room (6, 3, 5)", "your own untidy room shown live as a cleaning game that sounds a note each time you put one thing right (6, 3, 5)")
rest = rep(rest, "New ideas from about thirty-five researchers, listed below with the ids X1, X2 and so on. This wave searched only where a record of real people already exists: things that research teams and students built and tried with people and never offered to the public, findings from trials, and features that makers patented and never shipped. Each idea", cfg['judge_intro'])
old_weigh = [l for l in rest.split('\n') if l.startswith('It is what the earlier candidates lack')]
assert len(old_weigh) == 1
rest = rep(rest, 'HOW TO WEIGH THE RECORD OF REAL PEOPLE\n' + old_weigh[0],
           'HOW TO WEIGH WANTING\nIt is what the earlier candidates lack, so weigh shown wanting above anything a researcher merely believes, and weigh it for exactly what it is. People who already do the thing by hand, pay for a clumsy version of it, make it for themselves, or do it again every day though nobody makes them count for much. A survey answer, a forum thread with a few voices, a prize from a jury, or a researcher\'s own sense that people would love it count for little. A new ability is no evidence of wanting at all.')
rest = rep(rest, r'.match(/X\d+/)', '.match(/' + cfg['id'] + r'\d+/)')
rest = rep(rest, 'if (!ids.length || i >= 12) return', 'if (!ids.length || i >= N_TEST) return')
rest = rep(rest, 'g.score += 12 - i', 'g.score += N_TEST - i')
rest = rep(rest, 'such as "X7"', 'such as "' + cfg['id'] + '7"')

out = [part('head.part.js'), ''] + w4[11:17] + [part('groups.part.js'), ''] + w4[49:51] + [part('kinds.part.js'), '', mid, '', part('jobs.part.js'), '', rest]
t = '\n'.join(out)
# ids of wave four such as X10 may stay inside the jobs' own texts; only the code and the judges' form must not use them
for bad in ["ids X1, X2", "id: 'X' +", '.match(/X', 'such as "X7"']:
    assert bad not in t, bad
assert "DIR: 'wave4'" not in t and 'wave4-@@' not in t
open(REPO + '/round-two/workflows/' + cfg['out'], 'w').write(t)
print('wrote', cfg['out'], len(t), 'characters')
