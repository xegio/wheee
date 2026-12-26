const fs = require('fs'), vm = require('vm')
const file = process.argv[2], mode = process.argv[3] || 'normal'
let src = fs.readFileSync(file, 'utf8').replace('export const meta', 'const meta')
const prompts = []
const lorem = n => Array.from({ length: n }, (_, i) => 'word' + i).join(' ')
let nIdeas = 0
const fakeIdea = (key, i) => ({ name: 'Idea ' + key + ' ' + i, group: (key.startsWith('cause') || i === 2) ? 'tried but failed' : 'never done', device: 'phone', glasses_only: false,
  what_it_is: 'What ' + lorem(30), wanting: 'Want ' + lorem(200), ordinary_day: 'Day ' + lorem(60), exists_or_tried: 'Exists ' + lorem(200),
  tried_by: key.startsWith('cause') ? 'Tried ' + lorem(50) : undefined, stated_cause: key.startsWith('cause') ? 'Cause ' + lorem(40) : undefined,
  why_now_or_why_never: 'Why ' + lorem(100), argument_against: 'Against ' + lorem(60), score_new: 6, score_use: 5, score_build: 7, sources: ['https://example.org/a', 'https://example.org/b'] })
const VERD = ['not found', 'many users', 'stands as tried but failed', 'part only', 'died', 'falls', 'few users', 'not found', 'not found', 'falls']
let tcount = 0
const sandbox = {
  agent: async (prompt, opts) => {
    prompts.push({ prompt, opts })
    const L = opts.label
    if (L.startsWith('seek ')) {
      const key = L.slice(5)
      if (key === 'want-languages') return null
      if (key === 'habit-work') return { notes_file: 'x', seed_findings: 'none', ideas: [] }
      const n = key.startsWith('cause') ? 5 : 3
      return { notes_file: 'x', seed_findings: 's', ideas: Array.from({ length: n }, (_, i) => fakeIdea(key, i + 1)) }
    }
    if (L.startsWith('judge ')) {
      if (mode === 'nojudge') return null
      if (L === 'judge doubter') return null
      const off = L === 'judge person' ? 0 : 3
      const ranking = Array.from({ length: 12 }, (_, i) => ({ rank: i + 1, ids: i === 0 ? ['W2', 'w5.'] : ['W' + (3 * i + 1 + off)], name: 'n', group: i % 2 ? 'tried but failed' : 'never done', why: 'w', deciding_question: 'Question ' + i + ' from ' + L + '?' }))
      return { verdicts: [{ ids: ['W1'], name: 'x', verdict: 'falls', reason: 'r' }, { ids: ['W4'], name: 'x', verdict: 'possible', reason: 'r', needs_glasses: true }, { ids: ['W7'], name: 'x', verdict: 'possible', reason: 'r', only_platform_owner_can_build: true }], ranking, overall: 'o' }
    }
    if (L.startsWith('test ')) {
      const v = L.endsWith('-second') ? 'not found' : VERD[tcount++ % VERD.length]
      return { notes_file: 'x', idea: 'i', verdict: v, nearest: [{ name: 'Near', does: 'does ' + lorem(10), use: '12 ratings US' }], missing_part: 'm', claimed_change: 'c', need_evidence: 'need ' + lorem(50), history: 'h', studies: [{ citation: 'Cit 2025', read_in_full: true, result: 'res', limits: 'lim' }], strongest_form: 'sf', argument_against: 'aa', confidence_new_or_different: 6, confidence_people_would_use: 4, where_looked: 'wl', leads_not_opened: ['lead one', 'lead two'], could_not_open: ['site x'] }
    }
    if (L.startsWith('panel ')) return { verdicts: [], never_done_ranking: [], tried_but_failed_ranking: [], how_many_pass: '0', overall_pick: 'S1', overall_why: 'y' }
    return null
  },
  parallel: async thunks => Promise.all(thunks.map(t => t().catch(e => { console.log('THUNK ERROR', e); return null }))),
  log: m => console.log('LOG', String(m).slice(0, 600)), phase: t => console.log('PHASE', t),
  args: undefined, budget: { total: null, spent: () => 0, remaining: () => Infinity }, console, JSON, Math, Object, Array, String, Promise, RegExp, Number,
}
vm.runInNewContext('(async () => {\n' + src + '\n})()', sandbox).then(r => {
  const byKind = {}
  for (const p of prompts) {
    const bad = ['undefined', '[object Object]', 'NaN', '@@'].filter(b => p.prompt.includes(b))
    const kind = p.opts.label.split(' ')[0]
    byKind[kind] = (byKind[kind] || 0) + 1
    const flags = (bad.length ? ' BAD ' + bad.join(';') : '') + (p.prompt.includes('mcp__hearthbot__') ? '' : ' NO-HEARTHBOT-RULE') + (p.prompt.includes('You know nothing about the person') ? '' : ' NO-PERSON-RULE') + (p.opts.model === 'opus' && p.opts.effort === 'high' && p.opts.schema ? '' : ' OPTS?')
    if (flags || process.argv[4] === 'all') console.log(' -', p.opts.label, '| chars', p.prompt.length, '|', p.opts.phase, flags)
  }
  console.log('agents by kind', JSON.stringify(byKind), 'total', prompts.length)
  console.log('returned keys', Object.keys(r), '| ideas', (r.ideas || []).length, '| ranked', (r.ranked || []).length, '| tests', Object.keys(r.tests || {}).join(','))
  if (mode === 'show') {
    const show = (label, from, n) => { const p = prompts.find(p => p.opts.label === label); if (!p) return console.log('NO PROMPT', label); const a = from ? p.prompt.indexOf(from) : 0; console.log('\n=====', label, '(' + p.prompt.length + ' chars) from', JSON.stringify(from), '\n' + p.prompt.slice(a, a + n)) }
    show('seek cause-crowd', 'YOUR JOB', 5200)
    show('seek want-refused', 'YOUR JOB', 900)
    show('seek habit-bed', 'HOW TO WORK', 2600)
    show('judge person', 'WHAT YOU JUDGE', 2500)
    show('judge person', '### W2.', 1500)
    const t = prompts.find(p => p.opts.label.startsWith('test t01'))
    show(t.opts.label, 'YOUR JOB', 1200); show(t.opts.label, 'WHAT THE JUDGES WANT', 500); show(t.opts.label, 'HOUSE RULES', 600)
    const t2 = prompts.find(p => p.opts.label.endsWith('-second'))
    show(t2.opts.label, 'WHAT THE FIRST TEST FOUND', 1500)
    show('panel brief', 'HOW YOU JUDGE', 700); show('panel brief', 'PART TWO', 900); show('panel brief', 'PART THREE', 700); show('panel brief', 'HOW TO ANSWER', 1400)
  }
}).catch(e => { console.error('ERROR', e); process.exit(1) })
