# Round two: plan

Written by Claude, 2026-12-25. The brief is [00-brief.md](00-brief.md). Round one's files stay where they are in the root of the repository.

## What I am looking for

Ten candidates, in two groups of five.

- **Never done.** I searched hard and found no product, past or present, that does it.
- **Tried but failed.** People built it, and it died or almost nobody uses it. The need is real, and something is different now.

Every candidate has to pass the same bar.

1. It matters to the vast majority of people, and one person alone gets the full value.
2. It is exciting. It is not another to-do list, planner, tracker or reminder, unless it does something truly new.
3. The benefit comes the same day and does not depend on the person keeping a record. This is the fifth lesson of the first review.
4. For "never done", a fresh agent has tried to prove it exists and failed.
5. For "tried but failed", I can name who tried, when, what happened and why, and what is different now.

## What round one taught, applied here

From the end of [08-review-response_00.md](../08-review-response_00.md):

1. Read in full any study a candidate rests on, and write down what changed: the prediction or the outcome.
2. Search for existing products in other languages, and for apps released in the last six months.
3. Hold every candidate to one standard.
4. Treat "exists, with little use after years" as a sign of weak demand unless there is evidence against that.
5. Prefer a need where the benefit comes the same day and does not depend on the person keeping a record.

Round one also kept ending in the same place: a record the person had to keep. Round two looks away from record-keeping, towards things software could not do at all until recently.

## The work, in order

### 1. Go back over what round one set aside

Round one screened 122 needs: 30 shortlisted, 18 marked as crowded, 74 set aside. Only nine were searched in depth. I go through all of them again and ask two new questions. Was it set aside because it needed a person, a body or a material thing, and can software now do that part? Was it set aside as crowded when the crowd does the easy half only? Output: `research/re-screening.md`.

### 2. Widen the research where round one was thin

Each strand is a separate piece of research with its own notes in `research/`. Each adds needs to the long list, numbered from N123.

| Strand | What it covers | Why |
|---|---|---|
| Asia in its own languages | Everyday friction in China, India, Japan, Korea, Indonesia and their neighbours, from sources in those languages | Round one's detail came from Europe, North America and Australia |
| Africa, Latin America and the Middle East | The same, from sources in Spanish, Portuguese, Arabic, French, Swahili and others | The same |
| Work done with the hands | Trades, farming, driving, shop, care and cleaning work: what is lost, guessed or repeated in a working day | Round one's working-life detail was mostly about offices |
| The young and the very old | What young children, teenagers and people over 80 cannot do for themselves that software might now help with | Time-use surveys start at age 6 to 15, and round one found little on either end of life |
| Waiting, searching, losing, redoing and deciding | Time and effort lost in ways no survey measures | Listed in round one as not found |
| The body, the senses and making things | Seeing, hearing, speaking, moving, cooking, repairing, growing, making | Round one treated the body as health and left out skill |
| Newly possible | What software could not do two years ago and can do now, and which widespread needs each new ability opens | The brief asks for it |
| Stopped noticing | Needs people no longer voice because they assume nothing can be done. Three ways in: what the rich pay other people to do for them, what disabled people need that everyone needs in a weaker form, and the workarounds people have used for generations | The brief asks for it |
| The graveyard | Products that died or stayed tiny although the need was real: closed start-ups, withdrawn features of large products, research prototypes that never shipped, patents never built | Feeds the "tried but failed" group |

### 3. Screen and shortlist

I screen the whole long list, old and new, against the bar. I expect a shortlist of about eighteen: nine hopefuls for each group.

### 4. Search each shortlisted candidate in depth

One searcher per candidate. Each searches by the problem and by the solution, in several languages. Each covers dead products, patents, research prototypes, open source, features inside large products and apps released in the last six months. Each reads in full the studies the candidate rests on. For a "tried but failed" candidate the searcher names who tried, when, what happened and why. Output: one note per candidate in `research/candidates/`.

### 5. Try to prove each "never done" candidate exists

A fresh agent on a different model is given only a description of the candidate and is told to find it. If it finds one, the candidate moves to the other group or is dropped.

### 6. Write the report

`03-candidates_round-two.md`: a one-page summary of all ten, then the seven points the brief asks for on each, a ranking of each group, and the one I would pick. Then I stop and wait for Beast.

## Rules for every piece of research

- Every source read goes into `reading-log.md` in the root through `tools/readlog.py`.
- Every statement is marked as verified, reported or inference, and the notes say where the searcher looked and could not look.
- Nothing is chosen from what I might know about Beast. I have not opened Beast's saved memory, past chats or other projects, and no agent is given anything about Beast. The report will say what I could see.
- `build-requirements.md` stays closed. No concept, design, review packet or code.
- Notes are committed and pushed as they arrive.

## Usage

Session usage was close to Beast's pause mark when round two began, and the window resets at 06:00 MST (13:00 UTC). I set round two up, pause, and start the research by myself after the reset. The research is about thirty agents in batches of nine or fewer, and I expect it to take about three usage windows. I read the usage figures before and after each batch and pause at the mark that Beast set.
