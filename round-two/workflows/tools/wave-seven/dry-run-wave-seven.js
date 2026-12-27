// Runs one of the two wave-five workflow scripts with made-up answers, to check the plumbing before any researcher is paid for.
//   node dry-run-wave-five.js SCRIPT [normal|nojudge|show] [all]      set OUT=file.json to save what the script returns
const fs = require('fs'), vm = require('vm')
const file = process.argv[2], mode = process.argv[3] || 'normal'
let src = fs.readFileSync(file, 'utf8').replace('export const meta', 'const meta')
const prompts = []
const lorem = n => Array.from({ length: n }, (_, i) => 'word' + i).join(' ')
const fakeIdea = (key, i) => ({ name: 'Idea ' + key + ' ' + i, group: i === 2 ? 'tried but failed' : 'never done', device: 'phone', glasses_only: false,
  what_it_is: 'What ' + lorem(30), origin: 'Origin ' + lorem(20), record_of_use: 'Record ' + lorem(220), read_in_full: i === 1,
  wanting: 'Want ' + lorem(200), ordinary_day: 'Day ' + lorem(60), exists_or_tried: 'Exists ' + lorem(200),
  tried_by: i === 2 ? 'Tried ' + lorem(50) : undefined, stated_cause: i === 2 ? 'Cause ' + lorem(40) : undefined,
  why_now_or_why_never: 'Why ' + lorem(100), argument_against: 'Against ' + lorem(60), score_new: 6, score_use: 5, score_build: 7, sources: ['https://example.org/a', 'https://example.org/b'] })
const VERD = ['not found', 'many users', 'stands as tried but failed', 'part only', 'died', 'falls', 'few users', 'not found', 'not found', 'falls']
let tcount = 0
const sandbox = {
  agent: async (prompt, opts) => {
    prompts.push({ prompt, opts })
    const L = opts.label
    if (L.startsWith('seek ')) {
      const key = L.slice(5)
      if (key === 'grants-america') return null
      if (key === 'own-words') return { notes_file: 'x', seed_findings: 'none', ideas: [] }
      const n = key.startsWith('contests') ? 4 : 2
      return { notes_file: 'x', seed_findings: 's', ideas: Array.from({ length: n }, (_, i) => fakeIdea(key, i + 1)) }
    }
    if (L === 'audit gaps') return { notes_file: 'g', counts: { filled: 30, in_part: 10, open: 12, needs_a_person: 4 }, still_open: [], not_covered_by_any_wave: [], summary: 's' }
    if (L.startsWith('judge ')) {
      if (mode === 'nojudge') return null
      if (L === 'judge doubter') return null
      const off = L === 'judge person' ? 0 : 3
      const ranking = Array.from({ length: 12 }, (_, i) => ({ rank: i + 1, ids: i === 0 ? ['Z2', 'z5.'] : ['Z' + (3 * i + 1 + off)], name: 'n', group: i % 2 ? 'tried but failed' : 'never done', why: 'w', deciding_question: 'Question ' + i + ' from ' + L + '?' }))
      return { verdicts: [{ ids: ['Z1'], name: 'x', verdict: 'falls', reason: 'r' }, { ids: ['Z4'], name: 'x', verdict: 'possible', reason: 'r', needs_glasses: true }, { ids: ['Z7'], name: 'x', verdict: 'possible', reason: 'r', only_platform_owner_can_build: true }], ranking, overall: 'o' }
    }
    if (L.startsWith('test ')) {
      const v = L.endsWith('-second') ? 'not found' : VERD[tcount++ % VERD.length]
      return { notes_file: 'x', idea: 'i', verdict: v, nearest: [{ name: 'Near', does: 'does ' + lorem(10), use: '12 ratings US' }], missing_part: 'm', claimed_change: 'c', origin_check: 'origin ' + lorem(30), need_evidence: 'need ' + lorem(50), history: 'h', studies: [{ citation: 'Cit 2025', read_in_full: true, result: 'res', limits: 'lim' }], strongest_form: 'sf', argument_against: 'aa', confidence_new_or_different: 6, confidence_people_would_use: 4, where_looked: 'wl', leads_not_opened: ['lead one', 'lead two'], could_not_open: ['site x'] }
    }
    if (L.startsWith('panel ')) return { verdicts: [], never_done_ranking: [], tried_but_failed_ranking: [], how_many_pass: '0', overall_pick: 'S1', overall_why: 'y' }
    if (L.startsWith('write ')) return { file: 'f', new_ideas_that_pass: [], summary: 's' }
    return null
  },
  parallel: async thunks => Promise.all(thunks.map(t => t().catch(e => { console.log('THUNK ERROR', e); return null }))),
  log: m => console.log('LOG', String(m).slice(0, 700)), phase: t => console.log('PHASE', t),
  args: undefined, budget: { total: null, spent: () => 0, remaining: () => Infinity }, console, JSON, Math, Object, Array, String, Promise, RegExp, Number,
}
vm.runInNewContext('(async () => {\n' + src + '\n})()', sandbox).then(r => {
  const byKind = {}
  let searches = 0
  for (const p of prompts) {
    const bad = ['undefined', '[object Object]', 'NaN', '@@'].filter(b => p.prompt.includes(b))
    const kind = p.opts.label.split(' ')[0]
    byKind[kind] = (byKind[kind] || 0) + 1
    const m = p.prompt.match(/at most (\d+) for you/); if (m) searches += Number(m[1])
    const flags = (bad.length ? ' BAD ' + bad.join(';') : '') + (p.prompt.includes('mcp__hearthbot__') ? '' : ' NO-HEARTHBOT-RULE') + (p.prompt.includes('You know nothing about the person') ? '' : ' NO-PERSON-RULE') + (p.opts.model === 'opus' && p.opts.effort === 'high' && p.opts.schema ? '' : ' OPTS?')
    if (flags || process.argv[4] === 'all') console.log(' -', p.opts.label, '| chars', p.prompt.length, '|', p.opts.phase, flags)
  }
  console.log('agents by kind', JSON.stringify(byKind), 'total', prompts.length, '| web searches rationed in all:', searches)
  console.log('returned keys', Object.keys(r), '| ideas', (r.ideas || []).length, '| ranked', (r.ranked || []).length, '| picked', (r.picked || []).map(g => g.tkey).join(','), '| tests', Object.keys(r.tests || {}).join(','))
  if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(r))
  if (mode === 'show') {
    const show = (label, from, n) => { const p = prompts.find(p => p.opts.label === label || p.opts.label.startsWith(label)); if (!p) return console.log('NO PROMPT', label); const a = from ? p.prompt.indexOf(from) : 0; console.log('\n=====', p.opts.label, '(' + p.prompt.length + ' chars) from', JSON.stringify(from), '\n' + p.prompt.slice(a, a + n)) }
    for (const s of (process.env.SHOW || '').split('|').filter(Boolean)) { const [label, from, n] = s.split('::'); show(label, from, Number(n) || 1500) }
  }
}).catch(e => { console.error('ERROR', e); process.exit(1) })
