# Stage 1: Plan

Written by Claude at the start of the run, 2026-12-25. This is the plan I will follow and the list of things that worry me about the brief.

## What I am trying to do

Study how people actually live, find a need that most people have and that nothing adequately meets, then design and build software for it. The one test is that the result improves human productivity in the broadest sense, at any stage of life. I apply that test to what I find. I do not use it as a search term.

## How I will study human life (Stage 2)

I will look at people before I look at products. Stage 2 is written without proposing software.

**Three ways of cutting the same picture, so that no single one decides the answer:**

1. **By life stage.** Childhood and school, adolescence, early adulthood, working life, raising children, midlife with ageing parents, retirement, late life and the end of life.
2. **By domain of a day.** Sleep, paid work, unpaid household work, care for others, learning, health, money, dealing with institutions, relationships, leisure, travel, and the gaps and transitions between them.
3. **By circumstance.** Income, country and culture, city or countryside, disability and chronic illness, migration, informal work, living alone, low literacy, limited connectivity.

**Kinds of evidence, in the order I trust them:**

1. Measured behaviour at population scale: national time-use surveys (American Time Use Survey, the harmonised European surveys, OECD and UN compilations), labour statistics, health and census data.
2. Large representative surveys of experience: Gallup World Poll, Pew, OECD "How's Life?", Eurofound, national wellbeing surveys.
3. Peer-reviewed research with replicated findings: psychology of memory, attention and intention, administrative burden, mental load, caregiving, ageing, education.
4. What people say unprompted: complaints, forums, diary studies. Useful for texture and for needs nobody surveys. Weak on how common something is.
5. My own background knowledge. Useful for knowing where to look. Never recorded as a finding until checked.

**What I am looking for in that evidence:** where time goes, where effort is repeated, where people intend to do something and fail, where the cost of a small failure is large, what people worry about, what they pay others to do, what they do badly on their own, and what gets worse at each transition in life.

**Breadth rule.** Each research strand must report findings from outside the United States and outside the rich countries, or say plainly that it could not find them. Each strand must also list needs that look silly or unlikely. Filtering waits until Stage 3.

**Recording rule.** Every source that is actually read is logged with the tracker and cited with its address. Each statement in the research file is marked as one of: *verified* (I or an agent read the source and it says this), *reported* (a source says so but I could not reach the original), or *inference* (my own reasoning). An inference is never written as a finding.

## How I will tell "nothing adequate exists" from "I have not found it yet" (Stage 3)

An absence claim can never be proven, so I will treat it as a level of confidence earned by how hard I looked. For each strong candidate:

1. **Search by the problem and by the solution.** People who built something may not use my words for it. I will search the complaint, the workaround, the job to be done, and at least five different names for a possible product.
2. **Search every place a solution would live.** App stores, open-source hosts, product launch sites, discussion forums, academic human-computer interaction papers, patents, and lists of failed and discontinued products.
3. **Look inside large products.** The need may already be met by a feature of a phone operating system, an office suite, a bank app, or a general AI assistant. A feature most people already have counts as a solution even if no one sells it separately.
4. **Ask what people do today instead.** If the workaround is cheap and good enough, the need is met, whatever the product landscape looks like.
5. **Use a separate searcher whose only job is to prove the gap is not real.** Its findings count more than mine, because I will want the gap to exist.
6. **Define "adequate" before searching.** A need is met when something (a) does the core job, (b) is within reach of ordinary people in cost and effort, and (c) is actually used by a meaningful share of the people who have the need. Failing any one of these keeps the need open, and I must show the evidence for the failure.
7. **Keep the search log.** The queries, the places searched and the date go in the file, so a reader can see what was not searched.
8. **Grade the result.** "Nothing found after a thorough search", "exists but with little adoption", "exists but does a different job", and "met" are different findings and will be reported as such.

Abandoned products get special attention. A graveyard of failed attempts usually means the need is weaker than it looks, or that the hard part is not the software. I will ask why each one died before I count the gap as an opportunity.

## Concerns about the brief, and what I will do about each

1. **The bar may not be reachable as written.** "Applies to the vast majority of people" and "nobody has done it" pull against each other, because needs that broad attract every large company. The likeliest honest result is a need that is widespread and *inadequately* met. The brief allows that. I will say which kind of gap I found and not present a weak one as untouched ground.
2. **I am biased toward certain answers.** As a language model I lean toward text tools, AI assistants and the familiar "productivity app" category. Stage 2 is software-blind to counter this, the long list must include needs that have nothing to do with writing or planning, and the reviewer is told nothing of my preferences.
3. **My sources are biased.** Most accessible research is in English and about wealthy countries. The breadth rule above is the countermeasure. Where I could not get past this, the file will say so.
4. **"Productivity" can be read too narrowly.** I read it as people getting more of what they intend out of their time, energy and attention, whether the intention is paid work, raising a child or recovering from illness. A tool that only helps office workers would fail the first criterion.
5. **A need can be real and still not be a software problem.** Loneliness, poverty and poor sleep are widespread and mostly not solved by an app. Criterion 3 is applied last, as the brief asks, but it is applied honestly.
6. **One night is short.** The goal is working code by morning. I will spend the research time needed to choose well, then scope the build so that a complete, tested core exists before any extras. A finished earlier stage is worth more than a rushed last one.
7. **The repository is public.** Nothing private goes in it. The dashboard address and key are never written anywhere in it.
8. **The build requirements are hidden from me until Stage 8.** That is deliberate and I have not opened the file. The risk is that my design assumes something the requirements rule out. I accept that risk, and I will adapt the design at Stage 8 if I must and record the change.
9. **Review can become theatre.** A reviewer I brief myself may tell me what I want to hear. The reviewer gets only the packet and the fixed instructions, and I will answer each point on evidence. If the need turns out to be met, I move to the next candidate.
10. **Nobody is awake to correct me.** Every real decision goes into `DECISIONS.md` with its reason, and `STATUS.md` says what is done, what is next and what is uncertain, so the reasoning can be checked afterwards and an interrupted run can resume.

## Order of work

1. Stage 2: several independent research strands in parallel, each on one slice of human life, followed by a synthesis into patterns and a long list of needs.
2. Stage 3: score the long list against the criteria, then run gap searches on the strongest, each with an adversarial check.
3. Stages 4 to 7: concept, product design and mockup, review packet, independent review, response.
4. Stage 8: open the build requirements, write the technical specification, build, test, and push working versions as I go.

Then begin.
