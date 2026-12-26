export const meta = {
  name: 'judge',
  description: 'Independent judges read every idea of wave two, and the ideas still standing from earlier work, against the words of the brief and rank them',
  phases: [{ title: 'Judge', detail: 'three readers with different lenses, no web research', model: 'opus' }],
}

const HEAD = `You are one of three independent judges for a small research project. Its repository is the current directory, /home/user/wheee. Start at once.

THE PROJECT
A person asked for ideas for software. Their words for the bar:
- "Broadly useful still applies: the vast majority of people, and fully valuable to one person alone. It should also be exciting. Leave out another to-do list, planner, tracker or reminder app unless it does something truly new."
- Two groups. "NEVER DONE: you searched hard and found no product, past or present, that does it." And "TRIED BUT FAILED: people built it, and it died or almost nobody uses it, but the need is real", with who tried, when, what happened, why it failed, and what is different now. "If nothing is different, it does not make the list."
- "Aim for five in each group and do your best. Do not pad. If you cannot find five that honestly pass, give me fewer and say so."
- Any device that a large share of people already own counts: phone, computer, earphones, watch, television, car, home speaker. Glasses with a camera are not widely owned: an idea that needs them is ranked like any other but must be marked, because it cannot count towards the five.

WHAT YOU READ
The file round-two/research/invent-ideas.md, whole, in pieces if you must. Read nothing else in round-two/research: other people's opinions are there and you must form your own.
- Part A holds the few ideas still standing from earlier work. Fresh researchers have already tried to prove that each of them exists, and what they found is stated.
- Part B holds about ninety new ideas. Each has only its own inventor's search behind it. In earlier rounds about half of such "nobody does this" claims fell when a fresh researcher looked, usually to a small app a few months old, to a feature of a large product, or to a large assistant that does it when simply asked.

YOUR LENS
LENS

HOW TO WORK
1. Merge ideas that are the same idea found by two inventors, and say so. Ideas found independently more than once deserve a note.
2. Give every idea a verdict, "strong", "possible" or "falls", with one or two sentences that name the deciding fact. Use the scores in the file as one person's guess, not as evidence.
3. Mark each idea that needs camera glasses. Mark each idea that only the maker of the phone, the television, the photo library or the music service could build, because an outsider cannot reach what it needs.
4. Rank your best fifteen across Part A and Part B together. For each, say why, and name the one question whose answer would decide it, so that a researcher can go and answer it.
5. Say which ideas you would put in "never done" and which in "tried but failed" if you had to fill the two lists today, in order, and how many in each list honestly pass.
6. You need no web research. You may make at most five searches, only to settle a fact that decides a verdict.

HOUSE RULES
- Write exactly one new file and touch no other: your notes, round-two/research/judge/KEY.md.
- Do not open build-requirements.md. Do not edit existing files. Do not commit or push.
- NEVER call a tool whose name begins with mcp__hearthbot__. It would end your work at once.
- You know nothing about the person who commissioned this and must not try to find out.
- The repository is public: nothing private in your file, and do not name any AI model in it. Call yourself "the judge".
`

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    verdicts: { type: 'array', items: { type: 'object', properties: {
      ids: { type: 'array', items: { type: 'string' }, description: 'the ids in the file that this verdict covers, such as "A3" or "B41"' },
      name: { type: 'string' },
      verdict: { type: 'string', enum: ['strong', 'possible', 'falls'] },
      reason: { type: 'string' },
      needs_glasses: { type: 'boolean' },
      only_platform_owner_can_build: { type: 'boolean' },
    }, required: ['ids', 'name', 'verdict', 'reason'] } },
    ranking: { type: 'array', items: { type: 'object', properties: {
      rank: { type: 'integer' }, ids: { type: 'array', items: { type: 'string' } }, name: { type: 'string' },
      group: { type: 'string', enum: ['never done', 'tried but failed'] },
      why: { type: 'string' }, deciding_question: { type: 'string' },
    }, required: ['rank', 'ids', 'name', 'group', 'why', 'deciding_question'] } },
    never_done_list: { type: 'array', items: { type: 'string' }, description: 'ids in order, only those that honestly pass' },
    tried_but_failed_list: { type: 'array', items: { type: 'string' }, description: 'ids in order, only those that honestly pass' },
    overall: { type: 'string', description: 'four or five sentences on the whole set' },
  },
  required: ['notes_file', 'verdicts', 'ranking', 'never_done_list', 'tried_but_failed_list', 'overall'],
}

const JUDGES = [
  { key: 'judge-person', lens: `The ordinary person. Picture people of every age and trade in several countries, most of whom never read about technology. For each idea ask: would most of them want this, would they come across it without being told, would they tell a friend about it, and would they still use it after a month? An idea that delights once and is then forgotten is worth less than one that comes back by itself.` },
  { key: 'judge-doubter', lens: `The doubter. You have watched "nobody does this" turn out false again and again. For each idea ask: does this already exist under another name, would a large assistant do it today when simply asked, will the owner of the phone, the photo library or the music service add it in one release, and can anyone but that owner build it at all? Prefer ideas whose value lies in a moment, a place, a sensor or a store of material that a chat window does not have.` },
  { key: 'judge-brief', lens: `The reader of the brief. Take the person's words quoted above one at a time and apply them as written, nothing stricter and nothing looser: the vast majority of people; fully valuable to one person alone; exciting; not another list, planner, tracker or reminder; and for "tried but failed", a real need, a real failure, and something different now that touches the reason for the failure.` },
]

const safe = async (prompt, opts) => {
  try { return await agent(prompt, opts) } catch (e) { log('lost ' + opts.label + ': ' + (e && e.message)); return null }
}

phase('Judge')
const results = await parallel(JUDGES.map(j => () =>
  safe(HEAD.split('LENS').join(j.lens).split('KEY').join(j.key), { label: 'judge ' + j.key, phase: 'Judge', schema: SCHEMA, effort: 'high', model: 'opus' })))
const out = {}
JUDGES.forEach((j, i) => { out[j.key] = results[i] })
return out
