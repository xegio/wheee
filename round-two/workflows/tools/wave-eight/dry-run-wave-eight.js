// Runs wave-eight.js with made-up answers, to check the plumbing before any researcher is paid for.
//   node dry-run-wave-eight.js SCRIPT [normal|many|none|lost|show] [all]      set OUT=file.json to save what the script returns
//   normal: a mix of verdicts.  many: every first test survives (the cap on second tests must bite).  none: nothing survives.
//   lost: some researchers and one judge return nothing.  show: print parts of prompts named in SHOW=label::from::n|...
const fs = require('fs'), vm = require('vm')
const file = process.argv[2], mode = process.argv[3] || 'normal'
const src = fs.readFileSync(file, 'utf8').replace('export const meta', 'const meta')
const prompts = []
const lorem = n => Array.from({ length: n }, (_, i) => 'word' + i).join(' ')
const VERD = ['not found', 'many users', 'stands as tried but failed', 'part only', 'died', 'falls', 'few users', 'not found', 'not found', 'falls']
let tcount = 0
const test = (v, use) => ({ notes_file: 'x', idea: 'i', verdict: v, nearest: [{ name: 'Near', does: 'does ' + lorem(10), use: '12 ratings US' }], missing_part: 'm', claimed_change: 'c', origin_check: 'origin ' + lorem(30),
  need_evidence: 'need ' + lorem(50), history: 'h', studies: [{ citation: 'Cit 2025', read_in_full: true, result: 'res', limits: 'lim' }], strongest_form: 'sf', argument_against: 'aa',
  confidence_new_or_different: 6, confidence_people_would_use: use, where_looked: 'wl', leads_not_opened: ['lead one', 'lead two'], could_not_open: ['site x'] })
const sandbox = {
  agent: async (prompt, opts) => {
    prompts.push({ prompt, opts })
    const L = opts.label
    if (L.startsWith('place ')) {
      if (mode === 'lost' && L === 'place korea-patents') return null
      const ids = (prompt.match(/### S\d\. /g) || []).map(s => s.slice(4, 6))
      return { notes_file: 'x', place: 'p', how_well_searched: 'well ' + lorem(20), candidates: ids.map((id, i) => ({ id, verdict: i ? 'nothing found' : 'near thing only', found: i ? [] : [{ name: 'App', does: 'does ' + lorem(8), same_or_near: 'near ' + lorem(8), use: '1K+' }], confidence: 6, note: i ? undefined : 'note' })), could_not_open: ['store y'] }
    }
    if (L.startsWith('test ')) {
      if (mode === 'lost' && L === 'test z21') throw new Error('made-up failure')
      if (L.endsWith('-second')) return mode === 'lost' && L === 'test v8-second' ? null : test('not found', 5)
      const n = tcount++
      if (mode === 'many') return test('not found', 3 + (n % 5))
      if (mode === 'none') return test(n % 2 ? 'many users' : 'part only', 5)
      return test(VERD[n % VERD.length], n % 4 === 3 ? 2 : 5)
    }
    if (L.startsWith('panel ')) return mode === 'lost' && L === 'panel doubter' ? null : { verdicts: [], never_done_ranking: [], tried_but_failed_ranking: [], how_many_pass: '0', overall_pick: 'S1', overall_why: 'y', standing_after_new_searches: 'no change' }
    if (L.startsWith('write ')) return { file: 'f', new_ideas_that_pass: [], summary: 's' }
    return null
  },
  parallel: async thunks => Promise.all(thunks.map(t => t().catch(e => { console.log('THUNK ERROR', e); return null }))),
  log: m => console.log('LOG', String(m).slice(0, 900)), phase: t => console.log('PHASE', t),
  args: undefined, budget: { total: null, spent: () => 0, remaining: () => Infinity }, console, JSON, Math, Object, Array, String, Promise, RegExp, Number, Error,
}
vm.runInNewContext('(async () => {\n' + src + '\n})()', sandbox).then(r => {
  const byKind = {}
  let searches = 0
  for (const p of prompts) {
    const bad = ['undefined', '[object Object]', 'NaN', '@@'].filter(b => p.prompt.includes(b))
    const kind = p.opts.label.split(' ')[0]
    byKind[kind] = (byKind[kind] || 0) + 1
    const m = p.prompt.match(/at most (\d+) for you/); if (m) searches += Number(m[1])
    const tools = kind === 'place' || kind === 'test'
    const flags = (bad.length ? ' BAD ' + bad.join(';') : '') + (p.prompt.includes('mcp__hearthbot__') ? '' : ' NO-HEARTHBOT-RULE') + (p.prompt.includes('You know nothing about the person') ? '' : ' NO-PERSON-RULE')
      + (p.opts.model === 'opus' && p.opts.schema && p.opts.phase && (p.opts.effort === 'high' || p.opts.effort === 'medium') ? '' : ' OPTS?')
      + (tools && !(p.prompt.includes('HOUSE RULES') && m && p.prompt.includes('tools/readlog.py') && p.prompt.includes('Tag every factual claim')) ? ' NO-HOUSE-RULES' : '')
      + (p.opts.label.startsWith('test ') && !p.opts.label.endsWith('-second') && (p.opts.effort === 'medium') !== p.prompt.includes('THIS IS A SHORT FIRST CHECK') ? ' SHORT-MISMATCH' : '')
    if (flags || process.argv[4] === 'all') console.log(' -', p.opts.label, '| chars', p.prompt.length, '|', p.opts.phase, '|', p.opts.effort, '| searches', m ? m[1] : '-', flags)
  }
  console.log('agents by kind', JSON.stringify(byKind), 'total', prompts.length, '| web searches rationed in all:', searches)
  console.log('returned keys', Object.keys(r), '| places', Object.keys(r.places || {}).join(','), '| tests', Object.keys(r.tests || {}).length, '| seconds', JSON.stringify(r.second_tests))
  if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(r))
  if (mode === 'show') {
    const show = (label, from, n) => { const p = prompts.find(p => p.opts.label === label || p.opts.label.startsWith(label)); if (!p) return console.log('NO PROMPT', label); const a = from ? p.prompt.indexOf(from) : 0; console.log('\n=====', p.opts.label, '(' + p.prompt.length + ' chars) from', JSON.stringify(from), 'at', a, '\n' + p.prompt.slice(Math.max(a, 0), Math.max(a, 0) + n)) }
    for (const s of (process.env.SHOW || '').split('|').filter(Boolean)) { const [label, from, n] = s.split('::'); show(label, from, Number(n) || 1500) }
  }
}).catch(e => { console.error('ERROR', e); process.exit(1) })
