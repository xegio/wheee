# Audit: the method's blind spots, and kills that may be wrong

26 December 2026. Repository only, no web. **[V]** = verified, seen in the file named. **[I]** = inference, my own reasoning. Paths are from `round-two/` unless they begin with `/`.

## 1. The short version

1. The pipeline tested newness hard and wanting hardly at all. Every idea that a hard searcher scored 4 or 5 for "people would use it" was dropped. Both ideas that stayed scored 3. [V: scores in `research/deepen-*-results.json`]
2. Several ideas were killed by copies that are 10 to 139 days old, have almost no users, and were never run by anybody here. When an idea fell that way, the brief says to move it to the other group or drop it. No fallen "never done" idea was ever judged for the other group. [V]
3. Two ideas rated 7 and 6 out of 10 for newness ("Five Minutes Away", "You keep saying that") were never searched, because their checks were stopped for cost. The report says such ideas were dropped because "a quick look or their own inventor already found the thing", a free old way, or a yearly need. For "Five Minutes Away" none of those is what the files show. [V]

## 2. Counts

| What | Number | How counted |
|---|---|---|
| Hard searches | 13 | "deep" entries in the five result files |
| Of these, verdict "never done" | 5 | Since when, Does this match, Nine Seconds, What You Told Sam, Did You Miss It |
| Fresh "prove it exists" tests | 12 | "prove" and "check" entries in batches d and e |
| Of these, plain "stands" | 0 | 7 "stands only in a narrower form", 5 "falls" |
| Inventor prompts written / finished | 7 / 6 | `workflows/deepen-a.js` and `deepen-b.js`; result files |
| Ideas the inventors handed back | 26 | their `ideas` lists (two are both called "What was that?") |
| Ideas they killed themselves | 100 rows | their `killed` lists |
| Killed rows that admit no search, memory or inference | 27 of 100 | text match on the reason, so approximate |
| Killed rows whose reason names an assistant | 17 of 100 | text match; 10 of the 17 are also in the 27 |
| Hunters' rejected rows | 151 | `rejected` lists of seven hunters and the second reader (some rows hold several products) |
| ... whose reason names tiny or unused copies | about 50 | text match |
| ... whose reason names an assistant | about 20 | text match |
| ... whose reason names excitement | 3 | text match |
| Second reading's own marks | about 197 entries: 155 "B", 24 "S/B", 13 "B?", 5 "S" | script on section 2 of `research/hunters/second-reading.md`; some entries hold two or three products |
| Of the 42 not marked plain "B", checked with new searches | 8 | section 3 of the same file |
| New needs screened / set aside at that step | 79 / 55, plus 2 "with regret" | `research/screening_round-two.md` |
| Products or assistants run by hand | 0 | report Part 6; the notes say the same |
| Result fields that score "exciting" | 0 | the forms in all five deepen scripts; the word is only in the instructions |

## 3. How ideas were invented

| Inventor | What the prompt asked for | Result |
|---|---|---|
| The second person | What someone at your side does unasked, that software could now do | 6 ideas |
| Why nobody would | Useful things unbuilt because they earn nothing, clash with a big firm's interest, carry liability or embarrassment, or serve ignored people | 5 |
| The last six months | Abilities that arrived since June 2026, and what nobody gives people with them | 4 |
| No AI needed | Plain software and ordinary sensors; also delight and play | 3 |
| What you already hold | Questions nobody asks of old photos, messages and mail; what is absent from them | 5 |
| Turn the tool around | Tools companies use on people, given to the person; a phone that keeps a secret from you | 3 |
| **Live facts no page holds** | Live feeds and sensors answering "what is happening around me now" | **Never finished.** The second outcome file says it "will be run again". The third says it will not. |

All six shared one filter. An idea "qualifies only if" it meets a need of the vast majority; is fully useful alone; helps the same day with no record; needs no new hardware and no deals; is not already done by an assistant when asked; and is exciting. [V: `workflows/deepen-a.js`, `deepen-b.js`]

## 4. Structural blind spots

1. **Anything whose value grows with use.** The brief's fifth lesson says "Prefer" a same-day benefit with no record. The inventors' prompt turned it into "qualifies only if". [V] Skills, practice, slow personalisation and long games could not come out. [I]
2. **Anything on glasses, earpieces or other devices.** The screening calls N140 (told where a thing is without having said) "Honestly never done", then drops it for needing glasses, and drops N141 the same way. [V] Six more needs fell mainly on hardware or sensing grounds. The brief itself has no such rule. The report does not tell the reader that these two exist. [V]
3. **Anything needing a partner, licensed data or a venue.** "No deals with companies" is the project's rule, not the brief's. [V]
4. **Wants that are not needs.** Ideas had to cite need numbers. Of 201 need titles I found none about delight, play or wonder for adults; two mention play, both for children. [V] Yet the brief asks for "exciting".
5. **Work.** The brief asks for "jobs". By my reading none of the 26 inventor ideas is mainly about paid work. [I, from the names and descriptions]
6. **Ideas where quality is the invention.** The test is "does it exist?", not "does it work?". A field with 25 bad copies and no good one counts as closed. [V: the trap check; I: the consequence]
7. **Bolder or joined-up ideas.** Every searcher was asked for "the narrowest version that does not" exist. Nobody was asked to widen an idea or join two. [V: `sharper_version` field] So survivors shrink: 7 of 7 are "only in a narrower form". [V]
8. **Live events near you.** The seventh inventor never delivered. Its own prompt says that products about something happening right now "are the ones that have users". [V]
9. **What people already pay for or flock to.** I found no use of top charts, revenue lists or fast risers. The words "top charts", "top grossing" and "fastest growing" appear 0 times in the notes. [V] Successes by small makers turned up by accident: Knockoff, one maker, 100,000 Chrome users in under six months (`research/near-misses/reviews-you-can-believe.md`). [V]
10. **Any contact with a person.** No interview, poll or trial was run. All "would use" scores are a researcher's guess. [V: none is reported]
11. **A defender.** Twelve runs were told to knock ideas down. The forms demand a "best argument against". I found no field for the best argument for. [V] An idea had only one advocate, its inventor, and that person had also been told to kill it.
12. **Moves between groups.** The brief says "move the candidate to the other group or drop it". No run was ever given a fallen "never done" idea to judge as "tried but failed". The second reader was told to skim them, but its ranked pool of eight holds none. [V]
13. **A second pass by the inventors.** Each inventor ran once. Later ones were told not to hand back about 40 killed ideas, many killed by reasoning only. [V]

## 5. Tests that were stricter than the brief

| Test as applied | Does the brief require it? | Ideas it removed | Judgement |
|---|---|---|---|
| **An assistant would do it if asked** | No. The brief asks to search "features inside big products". The report lists this as an added rule. | About 17 inventor kills and 20 hunter rows name it, sometimes with other reasons; also N161, N183 and N099 in the screening | **Assumed, never tested.** No assistant was given a prompt. The project disproved it once: one inventor killed "Police-style interview to find a lost thing" because "a voice assistant does it when asked". The same idea later came back as "Walk me back" and is number 3 in the report. |
| **A tiny copy exists, so it is taken** | For "never done": yes, if it is the same thing, but then "move" is an option. For "tried but failed": no. "Almost nobody uses it" is the definition of the group. | About 50 hunter rows mention it; 29 second-reading entries are marked S or S/B | **Too strict, and still used after the author admitted it.** The batch d hunters kept a softened trap check. The checkers' form in d and e still offered "falls: the same thing exists with little use" for both groups. |
| **Little use means weak demand** | Lesson 4 says "after years". | It weighs on most kills | Seven deciding copies were 10 to 139 days old (section 6). That is not "after years". The report half concedes this in Part 7. |
| **One person alone** | Yes. The first prompt adds that features with other people "are welcome as extras" (`/model-prompt.md`, line 31). | About 9 hunter rows | Mostly fair. The "extras" were lost: nobody was asked for a solo tool that is better with others. |
| **The vast majority** | Yes | 4 screening rows on narrowness; "What did they just say?" | Applied unevenly. "What did they just say?" fails since "people can simply ask again". "Since when?" passes though its searcher calls it "a need of a few people a few times in a life". |
| **Exciting** | Yes ("should") | 3 hunter rows; "Ask once for a lost thing" | Applied unevenly and never scored. "Ask once" falls as "a rare bad day". The report says of its first pick, "On an ordinary day you would not open it." |
| **Same day, no record** | Lesson 5 says "prefer" | Cannot be counted; it acted before ideas were written | Stricter than the brief. |
| **No glasses, no deals** | No | N140, N141 and about six more | A choice worth putting to the person. |

## 6. The kills

"Age" is days before 26 December 2026. Nobody ran any killer. "Does it do it?" is my judgement from the notes.

| Idea | What killed it | Age | Evidence of use | The kill rests on | Does it do what the idea meant? |
|---|---|---|---|---|---|
| Coach that speaks first | Doubao; ChatGPT live video | 143; 8 | Hundreds of millions of users of the whole app; none for this use | Makers' pages and demos | **Partly.** Shipped, but on a CPR test under 1 in 20 warnings from general models were right |
| Eyes before the button | About 40 browser add-ons | mixed | 0 to 134 users | Listings, one trial | Yes for tricks; no for own slips |
| Night route | Yandex, Amap, Citymapper and others | 211 to years | Large apps; no figure for the option | Makers' pages | Yes, in some countries |
| Honest mirror | Larkin and a dozen small apps | 10 | 0 ratings | Listing | **Partly.** Started by hand, sends sound to the cloud, keeps others' words |
| Money owed | Muse, dots, Settlemate | 109; 24; about 2 years | 1,292,249 and 76,343 US ratings | Listings, news | Yes |
| Can You Tell? | Coffee Tasting: Palate Course; a turntable; a patent | 50; about 2 years | 0 ratings; 53 shop reviews | Listing | **Partly.** Teaches coffee; no brands, no preference, no money |
| What Was That? | Sirene; Kaji Doko Sokuhou; Citizen | 16; years | 3 ratings; 144,068 reports; 531,838 ratings | Listings, site | **Partly.** The quick check says one question for every trigger, with ranked causes, was not found. The hard search was stopped |
| It Was Fine | Worry Box | 87 | 0 ratings | Listing | **No.** You type each worry. The idea reads old messages. Possible harm is the better reason |
| You used to | KISEKI; Magnets | 139; 10 | 0 or 1 star; 0 ratings | Source code read, not run; listing | **Partly.** KISEKI is typed commands on a computer, photos must be exported, and "dormant" is judged over weeks. Magnets does places only |
| Nine Seconds of Dad | Voice Excavation | 40 | 1 star | README; web service down on two tries | **Partly.** You choose the files (30 at most on the web). Its notes say it is untested on real family recordings over years |
| Straight Answer | Contio, Stand, Cluinn, Teams | 157; 30 | 2 ratings; 97 votes | Makers' pages | **Partly.** All are for work. The better kill: doctors left only 3 in 100 questions unanswered |
| An evening's eye | eBird quiz; Second Nature; Visual Learning | years; 29; dead | 40,000 people and 17.9 million answers; 1 star | A paper; README | **Partly.** Birds or living things. Nothing found for any subject |
| Walk me back | Seven lost-item tools; Spot | up to about 3 years | about 200 conversations at most | Pages read | Yes for lost things |
| Television goes quiet | AdHush | 120 | 5 stars | Repository | **Cannot tell.** Not in any store. Its guide says a real break end to end was "not yet observed" in the one test described |
| Walk towards your music | Ord 2.0 | 39 | 1 US rating | Listing | **Yes**, 10 out of 10 |
| Your movement makes the music | StepBeats, MusicFit, Movuku, Motio | about 9, 8 and 5 years; 6 months | 0 to 5 ratings | Listings | **Cannot tell** whether any follows the tested method. Three have had years, so lesson 4 counts against the idea |
| Ask once for a lost thing | Google's assistant rings businesses | 39 | none found | Help page | Partly: no web forms, no working out of places |
| Reviews you can believe | No access to the data | n/a | n/a | Tests and reports | A sound kill |
| Is my price different? | The answer is nearly always "no" | n/a | n/a | Studies | A sound kill |
| **Five Minutes Away** | **Nothing** | n/a | nearest: 0 ratings, logged by hand | Check stopped by the author | **Not a kill.** The inventor asked for "a hard look by someone else" |
| **You keep saying that** | **Nothing decisive** | n/a | nearest: 0 stars | Check stopped by the author | **Not a kill** |

**A correction to the report.** Its summary says a hard search of "50 to 95 sources would find nothing" and a fresh researcher then "found it within the hour". `fourth-batch-outcome.md` names three cases. Only one fits: Nine Seconds (95 sources). "You used to" had 150 sources and was already judged "exists with little use". The television idea came from a hunter and had no hard search. So the headline lesson of the round rests on one clean case and two loose ones. [V]

**Another.** "Almost none has found users" is said of small apps in general. The project's own notes hold counter-examples: Knockoff, Settlemate, Mutify (over a million installs), Hulu Ad Skipper (100,000 users), Kin (1,618 ratings in eight months). [V for the figures in the notes]

## 7. Where dropped ideas might belong

**"Tried but failed", if "what is different now" were argued properly** [I]
- *Television goes quiet.* The loved versions died because broadcasters could squeeze the box makers. A phone app has no such owner. Demand next door is proven by Mutify and Hulu Ad Skipper. Open question: can a phone tell a break fast enough? Nobody measured it.
- *Adverts in your ears go quiet, in any app.* Adblock Radio (2018 to 2021) is the dead one. iOS 27 is the change. One sweep of four stores found no iOS 27 app. It was dropped partly for being "a near relative" of the television idea, not on its own search.
- *Walk towards your music.* The second reader called it "the clearest change I saw in this project". It fell to a 39-day-old app. Against it: byEar has had 4 ratings since 2020, so it needs a reason why a new one would do better.
- *Your movement makes the music.* The hunter called it the "best fit with the product bar". It fell to the trap check. Against it: three of the four apps have had 5 to 9 years with almost no users, the studies are small, their author part-owns the company, and nobody was tested alone or with a phone. A weak case for reopening.
- *An evening's eye.* Visual Learning died, and the notes say the maker had to supply the pictures for each subject. Whether checked pictures can now be had for other subjects is the open question.

**"Never done", if stated more sharply** [I]
- *Five Minutes Away*, in the inventor's wider form: how long this really took you last time, worked out from old messages and photos.
- *Nine Seconds of Dad*: the phone scans everything itself, with no files to choose, and names the one recording worth getting. The tester agreed that this part is new.
- *You used to*: catch a lapse as it begins ("every July for six years, and nothing yet this July"). The searcher found nothing that does it. Risk: it is close to a reminder.
- *What Was That?*: one question for bang, shake, helicopter and flicker, ranked causes, stated confidence.
- *Honest mirror*: one fact only, how loud you were against your own usual level. The searcher "did not find this".

## 8. Kills I would leave alone

Money owed, night route, reviews, price check, Walk me back, Straight Answer, It Was Fine. Either the thing is shipped and used, or the cause of failure stands, or the need or the safety is in doubt whatever the copy does.

## 9. Changes to the method

1. Put wanting before newness. Score "would use" and "exciting" first, and show ten or more ideas to about 20 real people before any hard search.
2. Run the killers. Install each and try it for 15 minutes. Give the assistant claim ten written prompts. A kill counts only if the thing does the job.
3. Give every fallen idea a transfer hearing for the other group, with a defender as well as a prosecutor. Take the trap check out of the form.
4. Ask inventors for bigger ideas: no need numbers, no rule against glasses or growing value, plus one run whose job is to join and widen. Run the lost "live facts" inventor.
5. Start one search from success: what small makers got people to adopt in the last two years, and which wants that shows.

## 10. What I could not establish

- Whether any killer works. That needs the web and a phone.
- How many ideas the "no record" and "no hardware" rules stopped before they were written down.
- Exact counts per reason. My counts are text matches on short reasons, and one row can match several.
- I read the results as returned and parts of the notes, not every note in full.
