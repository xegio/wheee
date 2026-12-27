// Runs a wave-four workflow script again with the answers that a finished run already gave, read from that run's journal.
// No researcher or judge is asked anything. Use it to change what the script does after they have answered,
// for example how many of the ranked ideas go on to be tested.
//   node replay-wave-four.js SCRIPT JOURNAL.jsonl OUT.json
const fs = require('fs'), vm = require('vm')
const [file, journal, out] = process.argv.slice(2)
const src = fs.readFileSync(file, 'utf8').replace('export const meta', 'const meta')
const started = {}, results = {}
for (const line of fs.readFileSync(journal, 'utf8').split('\n')) {
  if (!line.trim()) continue
  const d = JSON.parse(line)
  if (d.type === 'started') started[d.key] = d.label
  if (d.type === 'result') results[started[d.key]] = d.result
}
const used = [], missing = []
const sandbox = {
  agent: async (prompt, opts) => {
    if (!(opts.label in results)) { missing.push(opts.label); return null }
    used.push(opts.label)
    return results[opts.label]
  },
  parallel: async thunks => Promise.all(thunks.map(t => t().catch(e => { console.log('THUNK ERROR', e); return null }))),
  log: m => console.log('LOG', String(m).slice(0, 300)), phase: t => console.log('PHASE', t),
  args: undefined, budget: { total: null, spent: () => 0, remaining: () => Infinity }, console, JSON, Math, Object, Array, String, Promise, RegExp, Number,
}
vm.runInNewContext('(async () => {\n' + src + '\n})()', sandbox).then(r => {
  console.log('answers in the journal:', Object.keys(results).length, '| used:', used.length, '| asked for and missing:', missing.length ? missing.join(', ') : 'none')
  console.log('ideas', (r.ideas || []).length, '| ranked', (r.ranked || []).length, '| picked', (r.picked || []).map(g => g.tkey).join(','), '| untested', (r.untested || []).map(g => g.root).join(','))
  if (missing.length) { console.error('ERROR: the journal lacks answers, nothing written'); process.exit(1) }
  fs.writeFileSync(out, JSON.stringify(r, null, 1))
}).catch(e => { console.error('ERROR', e); process.exit(1) })
