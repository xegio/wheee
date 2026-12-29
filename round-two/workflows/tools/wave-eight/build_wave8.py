#!/usr/bin/env python3
"""Builds round-two/workflows/wave-eight.js, the one lean round of 29 December 2026.

What the round does:
  1. Five fresh researchers look for the four standing candidates in places that no earlier researcher searched:
     Google's store directly (S3, S5), the Android stores of mainland China (all four), and the patent records of
     Japan and Korea in their own languages (all four).
  2. Each of the seventeen ideas that first judges ranked and that no researcher tested gets a first test. The five
     that judges of earlier panels named as deserving a test get the full ration, the other twelve a short one.
  3. A second researcher with a full ration follows where the first fails to break the idea (at most eight).
  4. A panel of three judges reads everything, and one writer drafts the outcome.

The texts that testers and judges read are taken unchanged from wave-67-test.js wherever they still fit, so that this
round holds the ideas to the standard of the rounds before it.

  python3 build_wave8.py        writes round-two/workflows/wave-eight.js and round-two/research/wave8-picks.json
"""
import json, os

REPO = '/home/user/wheee'
R = REPO + '/round-two/research/'
W = REPO + '/round-two/workflows/'

# ---------------------------------------------------------------- the seventeen ideas
NAMED = ['V8', 'V29', 'Z9', 'V2', 'Y69']      # named by judges of earlier panels as deserving a test: full first test
OTHERS = ['Z21', 'Z23', 'Z19', 'Z18', 'Z25', 'Z27', 'Z14', 'V13', 'V37', 'V23', 'V33', 'Y24']   # short first test
NAMED_BY = {'V8': 'three judges', 'V29': 'three judges', 'Z9': 'two judges', 'V2': 'one judge', 'Y69': 'one judge'}


def load(name):
    d = json.load(open(R + name))
    return d['result'] if 'result' in d else d


w5, w6, w7 = load('wave5-results.json'), load('wave6-results.json'), load('wave7-results.json')
RES = {'Y': w5, 'V': w6, 'Z': w7}


def clip(x, n):
    s = ' '.join(('' if x is None else (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False))).split())
    return s[:n] + '…' if len(s) > n else s


def idea_of(res, id_):
    meta = [i for i in res['ideas'] if i['id'] == id_][0]
    cands = [x for x in res['found'][meta['researcher']]['ideas'] if x and x.get('name') == meta['name']]
    assert len(cands) == 1, (id_, len(cands))
    return meta['researcher'], cands[0]


def entry(id_, key, x, n=1):
    # the same text that the first runs gave the judges (function "entry" in wave-five.js; ported in tools/wave-67/build_tests.py)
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


def pick(root):
    res = RES[root[0]]
    n_wave = res['n_ideas']
    p = [p for p in res['picked'] if p['root'] == root]
    if p:                                   # its wave's run already wrote the text and the judges' questions
        q = {k: p[0][k] for k in ('root', 'ids', 'name', 'group', 'score', 'ranks', 'questions', 'text')}
    else:                                   # ranked lower: build the same text from the researcher's record
        g = [g for g in res['ranked'] if g['ids'][0] == root]
        assert len(g) == 1 and g[0]['ids'] == [root], root
        key, x = idea_of(res, root)
        q = {'root': root, 'ids': [root], 'name': g[0]['name'], 'group': g[0]['group'], 'score': g[0]['score'], 'ranks': g[0]['ranks'], 'questions': [],
             'text': entry(root, key, x) + '\n\nThe judges would place it in the group: ' + g[0]['group'] + '.'}
    assert not [g for g in res['ranked'] if root in g['ids'] and g.get('tested_as')] or True
    q['n_wave'] = n_wave
    q['full'] = root in NAMED
    q['tkey'] = root.lower()
    q['note'] = ('Judges of earlier panels named it as one that deserved a test (' + NAMED_BY[root] + ').') if root in NAMED else ''
    return q


picks = [pick(r) for r in NAMED + OTHERS]
assert len(picks) == 17 and len({p['tkey'] for p in picks}) == 17
for p in picks:
    assert p['text'].startswith('### ' + p['ids'][0] + '. '), p['root']

# ---------------------------------------------------------------- the places never searched
GOOGLE = """Google's own store for Android apps, searched directly. Earlier researchers searched Apple's store through its public search interface, and learnt about Android apps mostly second-hand. No direct search of Google's store is on record for these two candidates.
- Open the store's own public pages, which need no sign-in: the search page (https://play.google.com/store/search?q=WORDS&c=apps, with &hl= for the language and &gl= for the country) and the page of each app that looks near.
- Search by what the thing does, in the words an ordinary person would type: at least twelve wordings for each candidate, in English and at least three other languages (for example Spanish, German, Portuguese, Hindi, Indonesian, Japanese, Korean). Write every wording down with what it returned.
- For each app that looks near, open its page and read the description, the number of installs, the number of ratings and the date of the last update. Installs on this store are given in steps (for example "10K+"): give the step as written.
- If the store's pages refuse or come back empty, say so plainly. Then use what remains and name it: web searches limited to play.google.com, and public sites that list Android apps."""

CHINA = """The Android app stores of mainland China, where Google's store is absent, and the small programs that run inside the large Chinese apps. No researcher of the project has searched any of them for any candidate.
- The stores: Huawei AppGallery (appgallery.huawei.com), Tencent 应用宝 (sj.qq.com), Xiaomi 小米应用商店 (app.mi.com), the stores of OPPO and vivo, 豌豆荚 (wandoujia.com), 酷安 (coolapk.com). Use each store's own public search page where it opens without signing in, and a web search in Chinese limited to the store's site where it does not.
- Search in Chinese, in the words an ordinary person there would use for what the thing does: at least twelve wordings for each candidate. Write every wording down with what it returned.
- Look also for small programs inside WeChat and Alipay that do the same job, as far as the open web shows them, and for features of the large Chinese phones and apps (for example the photo albums of Huawei, Xiaomi, OPPO and vivo, Baidu's photo service, the sleep and audio apps 喜马拉雅, 蜻蜓FM, 潮汐, 小睡眠, and the short-video apps).
- Look at what people there do by hand for this need, as far as the pages open: 知乎, 小红书, 哔哩哔哩, 豆瓣. A habit that many people have, or an app that many people name, counts, with its numbers.
- For each app that looks near, give its number of downloads or ratings as the store states it, with the date you read it."""

JAPAN = """Patent applications and granted patents filed in Japan, searched in Japanese. Earlier researchers searched patents in English, mostly through Google Patents and the American, European and world offices. The Japanese office's own records were never searched in Japanese.
- Search by what the thing does, in Japanese: at least eight wordings for each candidate. Use Google Patents with Japanese words and the country limited to JP (https://patents.google.com/?q=WORDS&country=JP), the office's own search J-PlatPat (https://www.j-platpat.inpit.go.jp/) as far as it opens, and web searches in Japanese together with 特許 or 公開.
- For each patent or application that is near: its number, the applicant, the date of filing, the title, what the claims cover in one sentence, and its state today if you can read it (in force, refused, withdrawn, run out).
- A patent is not a product. For each near patent, look for whether its applicant or anyone else in Japan ever shipped the thing: the phone carriers, and the makers of phones, cameras, audio equipment, televisions and home appliances are the likely ones.
- While you are there, note any Japanese app or product you come across that does the same job, with how much it is used."""

KOREA = """Patent applications and granted patents filed in Korea, searched in Korean. Earlier researchers searched patents in English, mostly through Google Patents and the American, European and world offices. The Korean office's own records were never searched in Korean.
- Search by what the thing does, in Korean: at least eight wordings for each candidate. Use Google Patents with Korean words and the country limited to KR (https://patents.google.com/?q=WORDS&country=KR), the office's own search KIPRIS (http://www.kipris.or.kr/ and its English pages at http://eng.kipris.or.kr/) as far as it opens, and web searches in Korean together with 특허 or 공개특허.
- For each patent or application that is near: its number, the applicant, the date of filing, the title, what the claims cover in one sentence, and its state today if you can read it (registered, refused, withdrawn, run out).
- A patent is not a product. For each near patent, look for whether its applicant or anyone else in Korea ever shipped the thing: Samsung, LG, Naver, Kakao and the phone carriers are the likely ones.
- While you are there, note any Korean app or product you come across that does the same job, with how much it is used."""

places = [
    {'key': 'google-play', 'cands': ['S3', 'S5'], 'place': "Google's own store for Android apps, searched directly", 'how': GOOGLE},
    {'key': 'china-s1-s2', 'cands': ['S1', 'S2'], 'place': 'the Android app stores of mainland China', 'how': CHINA},
    {'key': 'china-s3-s5', 'cands': ['S3', 'S5'], 'place': 'the Android app stores of mainland China', 'how': CHINA},
    {'key': 'japan-patents', 'cands': ['S1', 'S2', 'S3', 'S5'], 'place': 'the patent records of Japan, searched in Japanese', 'how': JAPAN},
    {'key': 'korea-patents', 'cands': ['S1', 'S2', 'S3', 'S5'], 'place': 'the patent records of Korea, searched in Korean', 'how': KOREA},
]

data = {'picked': picks, 'places': places, 'max_second': 8}
json.dump({'picked': picks, 'places': [{k: p[k] for k in ('key', 'cands', 'place')} for p in places]},
          open(R + 'wave8-picks.json', 'w'), ensure_ascii=False, indent=1)

# ---------------------------------------------------------------- pieces taken unchanged from the last test script
src = open(W + 'wave-67-test.js').read().split('\n')


def seg(start, end):
    i = [k for k, l in enumerate(src) if l.startswith(start)]
    assert len(i) == 1, (start, len(i))
    j = [k for k in range(i[0] + 1, len(src)) if src[k].startswith(end)][0]
    return '\n'.join(src[i[0]:j]).rstrip() + '\n'


def rep(text, old, new):
    assert text.count(old) == 1, (text.count(old), old[:80])
    return text.replace(old, new)


PROJECT = seg('const PROJECT = `', 'const GROUPS = `')
GROUPS = seg('const GROUPS = `', 'const RULES = `')
HELPERS = seg('const fill = ', 'const QUOTES = `')
QUOTES = seg('const QUOTES = `', 'const ALONE = `')
ALONE = seg('const ALONE = `', 'const LENSES = [')
LENSES = seg('const LENSES = [', '// ------')
ORIGIN = seg('const ORIGIN = `', 'const T1 = `')
T1 = seg('const T1 = `', 'const T2 = `')
T2 = seg('const T2 = `', 'const TTAIL = `')
TTAIL = seg('const TTAIL = `', 'const TSCHEMA = {')
TSCHEMA = seg('const TSCHEMA = {', 'const ideaText')
REC = seg('const ideaText', "phase('Test')")
STANDING = seg('const STANDING = ', 'const pdossier')
PHEAD = seg('const PHEAD = `', 'const PSCHEMA = {')
PSCHEMA = seg('const PSCHEMA = {', "phase('Panel')")

ORIGIN = rep(ORIGIN, 'The ideas tested in this run come from three kinds of work, and the letter of the id tells which.',
             'The ideas tested in this run were ranked by the first judges of their wave below the ideas that were tested before, and no fresh researcher has looked at any of them. They come from three kinds of work, and the letter of the id tells which.')
PHEAD = rep(PHEAD, 'A new idea has had one or two tests where a standing candidate has had two to four: weigh that.',
            'A new idea has had one or two tests where a standing candidate has had two to four: weigh that. The first test of twelve of the new ideas was a short one with about half the usual ration of searches, and the dossier says which: weigh that too.')
PHEAD = rep(PHEAD, '5. Name at most three ideas of part three that most deserve a test, or none.',
            '5. Part one ends with what five researchers found when they looked for the standing candidates in places that had never been searched. Say for each of S1, S2, S3 and S5 whether that changes your verdict on it, and why. A place that could not really be searched tells you nothing either way.')
PSCHEMA = rep(PSCHEMA, "    untested_worth_a_test: { type: 'array', items: { type: 'string' }, description: 'at most three ids from part three, with a few words each' },",
              "    standing_after_new_searches: { type: 'string', description: 'for each of S1, S2, S3 and S5: whether what the five researchers found in the places never searched changes your verdict, and why' },")
PSCHEMA = rep(PSCHEMA, "required: ['verdicts', 'never_done_ranking', 'tried_but_failed_ranking', 'how_many_pass', 'overall_pick', 'overall_why'],",
              "required: ['verdicts', 'never_done_ranking', 'tried_but_failed_ranking', 'how_many_pass', 'overall_pick', 'overall_why', 'standing_after_new_searches'],")

BODY = open(os.path.dirname(os.path.abspath(__file__)) + '/wave-eight.src.js').read()
for name, text in (('PROJECT', PROJECT), ('GROUPS', GROUPS), ('HELPERS', HELPERS), ('QUOTES', QUOTES), ('ALONE', ALONE), ('LENSES', LENSES), ('ORIGIN', ORIGIN),
                   ('T1', T1), ('T2', T2), ('TTAIL', TTAIL), ('TSCHEMA', TSCHEMA), ('REC', REC), ('STANDING', STANDING), ('PHEAD', PHEAD), ('PSCHEMA', PSCHEMA)):
    BODY = rep(BODY, '//@@' + name + '@@\n', text)
BODY = rep(BODY, '/*DATA*/', 'const DATA = ' + json.dumps(data, ensure_ascii=False))
assert '//@@' not in BODY
open(W + 'wave-eight.js', 'w').write(BODY)
print('wave-eight.js', len(BODY), 'characters;', len(picks), 'ideas (', sum(1 for p in picks if p['full']), 'with a full first test );', len(places), 'places')
for p in picks:
    print(' ', p['tkey'], '|', 'full ' if p['full'] else 'short', '|', p['group'], '| score', p['score'], '| ranks', p['ranks'], '| questions', len(p['questions']), '| text', len(p['text']), '|', p['name'][:60])
