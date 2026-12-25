export const meta = {
  name: 'round2-widen',
  description: 'Round two: nine research strands that widen the long list of human needs',
  phases: [{ title: 'Widen', detail: 'one researcher per strand' }],
}

const STRANDS = [
  { key: 'asia-own-languages', title: 'Everyday life in Asia, from sources in its own languages',
    brief: `China, India, Japan, South Korea, Indonesia, Vietnam, the Philippines, Bangladesh and Pakistan. Search in Chinese, Japanese, Korean, Hindi and Indonesian at least, with queries written in those languages (question-and-answer sites, forums, consumer complaint centres, national surveys, newspapers). What do ordinary people there struggle with every day that people everywhere also have, and that English sources miss? Also report products that exist only there (super-apps, mini-programs, Japanese, Korean and Chinese apps) and already meet needs that an English search would call unmet.` },
  { key: 'africa-latam-mideast', title: 'Everyday life in Africa, Latin America and the Middle East',
    brief: `Search in Spanish, Portuguese, Arabic, French and at least one of Swahili, Hausa, Turkish or Persian, with queries written in those languages. Include life on a cheap Android phone with costly data, shared phones, low literacy, voice notes and informal work. What do ordinary people there struggle with every day that people everywhere also have, and that English sources miss? Also report products that exist only there and already meet needs an English search would call unmet.` },
  { key: 'hand-work', title: 'People who work with their hands or on their feet',
    brief: `Building trades, farming, driving and delivery, shops and markets, kitchens, cleaning, care work, factories and repair: most of the world's workers. What in their working day is lost, guessed, repeated, misheard, forgotten or learned the hard way? What do the experienced know that the new do not, and how is it passed on? Look at trade forums, union and safety-agency reports, studies of work, vocational training research, and apps made for these workers and how they fared.` },
  { key: 'young-and-very-old', title: 'The two ends of life',
    brief: `Children under 12 and teenagers: what they want to do or understand and cannot, what they keep asking for, where they get stuck when no adult is free. Not screen-time control and not homework trackers. People over 80: what they can no longer do alone and miss most, such as reading small print, hearing in company, knowing who people are, using machines and forms, getting about and being heard. Look at child development and ageing research, surveys of children and of the oldest old, and products for both ends and how they fared.` },
  { key: 'lost-time', title: 'Time and effort that leaks away unmeasured',
    brief: `Waiting (queues, on hold, for people, for things). Searching (for objects at home, for a file, for a fact one knew, for the right word or a name). Losing things. Redoing (work lost, forms filled in again, explaining the same thing again). Deciding (what to eat, wear, buy, watch). Find the best measurements that exist in any country, what people do about each, and which of them nobody has even tried to solve with software.` },
  { key: 'body-senses-making', title: 'The body as a skill, and making things',
    brief: `Seeing, hearing, speaking, voice, posture, movement, breathing, handwriting, singing, playing an instrument, sport technique, cooking, repairing, sewing, gardening, building. People learn these without ever seeing or hearing themselves from outside and without a teacher at their side. Where do learners and ordinary people get stuck? What feedback do only people with a coach, a teacher or a master get? Which of these could a phone camera, a microphone, earbuds or glasses now give, and has anyone done it? Leave out illness and fitness tracking.` },
  { key: 'newly-possible', title: 'What became possible in the last two years',
    brief: `Start from the technology. From primary sources (release notes and announcements for the large AI models, phones, operating systems, earbuds, glasses and browsers in 2025 and 2026), list what software could not do in December 2024 and can do now. Examples to check, not to assume: watching through a camera and talking about it in real time, natural speech both ways, acting for a person on a phone or computer screen, long private memory, capable models running on the device with no connection, live translation in the ear, reading any handwriting or document, making video and 3D. For each new ability, ask what widespread human need it could meet that could not be met before, check whether anyone has shipped that, and report the ones nobody has.` },
  { key: 'stopped-noticing', title: 'Needs people have stopped noticing',
    brief: `Needs people no longer voice because they assume nothing can be done. Three ways in. (a) What do rich or powerful people pay other humans to do for them that everyone needs: an assistant, a coach, a tutor, an interpreter, an editor, an advocate, a fixer, someone who briefs them before a meeting? Which of these has never reached ordinary people in any form? (b) What do disabled people need that everyone needs in a weaker form, such as captions, a describer, a reader, a prompter, a guide, a plain-language version? (c) What workarounds and rules of thumb have people used for generations because the real thing was impossible? Look at the history of everyday life, anthropology, accessibility research, and what servants, secretaries and stewards used to do.` },
  { key: 'graveyard', title: 'The graveyard: real needs, failed products',
    brief: `Find products, features and prototypes that met a real, widespread human need and died or stayed tiny: closed start-ups (post-mortems and "why we shut down" essays), features withdrawn by Google, Apple, Microsoft, Amazon and Meta, crowdfunded devices that failed, research prototypes from CHI, UIST and Ubicomp that never shipped, and old patents never built. For each: who tried, when, what happened, why it failed (with evidence, in their own words where possible), and whether the reason for failure has since gone away. Leave out business tools and niche hobbies: only things nearly everyone could use alone. Hand back the 10 to 15 where something has clearly changed.` },
]

const prompt = s => `You are one of nine researchers on a project that looks for human needs that software could meet and that nobody has met. Today is 25 December 2026. The project's repository is at /home/user/wheee.

WHAT WE ARE AFTER
Needs that (a) the vast majority of people have, in personal or working life, at any stage of life, (b) one person alone could be helped with, by software on a phone, a computer, earbuds or glasses, and (c) are either NEVER DONE (no product, past or present, does it) or TRIED BUT FAILED (it was built and died or almost nobody uses it, the need is real, and something is different now). We want to be surprised. We do not want another to-do list, planner, tracker or reminder app. In the first round every candidate ended with a record the person had to keep, and people do not keep records. Prefer needs where the help would come the same day without the person keeping any record.

READ FIRST
- /home/user/wheee/round-two/01-plan.md (the bar and the lessons of round one).
- The section "Long list of candidate needs" near the end of /home/user/wheee/02-human-research.md: the 122 needs already listed. Do not hand them back unless you found something new about one.
Do not open /home/user/wheee/build-requirements.md.

YOUR STRAND: ${s.title}
${s.brief}

HOW TO WORK
- Use live sources. Search the web and read the pages: studies, surveys, forums, complaint boards, app reviews, news. Where your strand names languages, search in them.
- For each need you propose, find out: who has it and how many; what they do about it today; whether anything exists or was tried (name it, link it, and say how widely it is used or how it ended); why it is unmet (nobody thought of it, the technology was not ready, or there is a good reason not to); and what changed in the last year or two that could make it possible now.
- When a need rests on a study, read the study in full when you can get it and say exactly what it measured. Say when you read only an abstract.
- Mark every statement as verified (you opened the source and saw it), reported (someone else says so) or inference (your own reasoning).
- Tools: web search works. The page-fetch tool has a shared hourly allowance that runs out; when it does, use curl -sL with python (bs4 is installed) or pdftotext. Reddit, Product Hunt and the GitHub API often refuse automated reading. Say so when they do and look elsewhere.
- Log every source you read, as you go. This is required: cd /home/user/wheee && python3 tools/readlog.py "Title of the source" "https://address"
- Write your notes to /home/user/wheee/round-two/research/${s.key}.md as you go: what you searched and in which languages, what you found, each need with its evidence and links, and what you could not find or open. Plain language, full sentences. Do not commit or push.
- Do not use any memory tool, and do not look for anything about the people who run this project. Choose from the research only.
- Quality over quantity. Hand back the 6 to 12 needs you would stand behind, and leave out anything that is plainly well served already.

Return the structured result.`

const SCHEMA = {
  type: 'object',
  properties: {
    notes_file: { type: 'string' },
    sources_read: { type: 'number' },
    languages_searched: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string', description: 'Five to ten sentences on what this strand found.' },
    needs: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          need: { type: 'string', description: 'The need in one or two plain sentences.' },
          who_and_how_many: { type: 'string' },
          evidence: { type: 'array', items: { type: 'object', properties: {
            claim: { type: 'string' }, tag: { type: 'string', enum: ['verified', 'reported', 'inference'] },
            source: { type: 'string' }, url: { type: 'string' } }, required: ['claim', 'tag'] } },
          what_people_do_today: { type: 'string' },
          attempts: { type: 'array', items: { type: 'object', properties: {
            name: { type: 'string' }, what_it_did: { type: 'string' }, how_it_fared: { type: 'string' }, url: { type: 'string' } }, required: ['name', 'how_it_fared'] } },
          why_unmet: { type: 'string' },
          what_changed_recently: { type: 'string' },
          group_guess: { type: 'string', enum: ['never done', 'tried but failed', 'probably exists', 'unknown'] },
          help_same_day_without_record: { type: 'boolean' },
          best_argument_against: { type: 'string' },
        },
        required: ['title', 'need', 'who_and_how_many', 'evidence', 'why_unmet', 'group_guess'],
      },
    },
    could_not_find_or_open: { type: 'array', items: { type: 'string' } },
  },
  required: ['notes_file', 'summary', 'needs'],
}

phase('Widen')
const results = await parallel(STRANDS.map(s => () =>
  agent(prompt(s), { label: `widen:${s.key}`, phase: 'Widen', schema: SCHEMA, effort: 'high' })))
return STRANDS.map((s, i) => ({ key: s.key, title: s.title, result: results[i] }))
