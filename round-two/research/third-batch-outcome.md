# Round two: outcome of the third batch

Written on 25 December 2026 at 15:52 MST (22:52 UTC), after run `wf_38cac3a2-96a` of `round-two/workflows/deepen-c.js`.

The verdicts below are the agents'. I have not yet re-opened their sources myself. The decisions are mine. The structured results are in `deepen-c-results.json`. The agents' own notes are in `quick-checks/`, `candidates/does-this-match.md` and `hunters/`.

## What ran

The batch ran on the thread's own model, as agreed with Beast at 14:41 MST. It started 18 agents. Eight finished. I stopped ten to stay inside the usage rule, because an agent on this model cost about four times what I had planned for (see "Cost" below).

| Kind | Finished | Stopped by me |
|---|---|---|
| Quick check that the idea does not already exist | What Was That?, Does this match what I already said?, Straight Answer, Did You Miss It?, What You Told Sam | Nine Seconds of Dad (after 42 minutes, partial notes kept), Five Minutes Away, It Was Fine, You keep saying that |
| Hard search | Does this match what I already said? | What Was That? (dropped), Straight Answer, Did You Miss It?, What You Told Sam, Nine Seconds of Dad (all four deferred) |
| Hunter for "tried but failed" | The project's own list, What changed | Famous graves (35 minutes of thinking, nothing written) |

## The quick checks

| Idea | Agent's verdict | Nearest thing found | My decision |
|---|---|---|---|
| What Was That? | Close things exist. "The verdict is close to 'it exists'." | Sirene (Netherlands, 10 December 2026, 3 ratings) has an "I hear sirens" action and joins pager calls, helicopters, power cuts and news into one incident (closeness 8 of 10). Kaji Doko Sokuhou (Japan) has an "I heard a siren" button and counts 144,068 reports. Citizen has 531,838 US ratings. | **Dropped.** Only the bang, shake and flicker part outside those countries is open. |
| Does this match what I already said? | Close things exist, none the same. | Hipmunk's calendar "sort by conflict" (dead). Google's Gemini agent. | Hard search run. See below. |
| Straight Answer | Close things exist, none the same. | Filevine Depo CoPilot for lawyers (7 of 10). Hedy (7 of 10, 206 US ratings). AgendaPilot 2.0 for the Omi wearable (17 installs). | Hard search deferred. Two neighbours at 7 of 10 make this the weakest of the four. |
| Did You Miss It? | Close things exist, none the same (5 of 10 at most). | Chrome's automatic removal of notification permission. PrefMiner (research). The iOS 12 prompt. Nothing holds notifications back unannounced and then shows what you did. | Hard search deferred. |
| What You Told Sam | Close things exist, none the same (5 of 10 at most). | ChatGPT's Apple Messages plugin on Mac. Siri AI personal context (4 of 10). For the sister idea "It Was Fine": Level Mind, a manual log, 0 ratings. | Hard search deferred. |
| Nine Seconds of Dad | Not finished. | Partial notes only. | Deferred. |

## The hard search: "Does this match what I already said?"

- **Verdict: never done, narrowly.** New 5, people would use it 3, can be built 5 (all out of 10). 58 sources, 10 languages.
- **Where it looked:** GitHub (about 40 wordings), Hacker News (10), Apple's App Store (65 calls in 11 countries, 478 apps), Chrome Web Store (6 listings read). It says its search was thin in Google Play, other browsers' add-on stores, Product Hunt and patents.
- **Closest things:** Google's free Gemini agent (14 December 2026) is "quiet unless something is worth the nudge" and catches a double-booking, but from the inbox after the booking, not on the page before the button. Siri AI and Gemini in Chrome do the check when asked. UK banks check the payee's name before a payment (over 2 million checks a day). A fast-food group's apps warn "you are far away" before an order.
- **Best argument against:** it guards against a rare slip and nobody shops for a guard. Every small neighbour has 2 to 61 users. The free old ways are good enough: read the review page, read the confirmation email, use a free cancellation. Only "unasked" is left, and Google already has the parts.
- **Not found:** any count of wrong-date bookings from an airline, railway or hotel group. So the need rests on company polls.
- **The searcher's own advice:** this is the best-defined check inside "a second pair of eyes before the button", which was dropped in the first batch. It should not be carried as a separate candidate.
- **My decision:** it stands as a weak "never done". It ranks below "Since when?" and "You used to". It goes into the report only if fewer than five stronger ones pass.

## The hunters for "tried but failed"

Both hunters that finished handed back **no candidate**.

- **The project's own list** went through 60 dead, withdrawn or unused products named in the project's files, and made fresh checks on 14 needs (about 49 sources).
- **What changed** verified about twenty changes since 2024 (rules, phone abilities, prices), paired 74 dead or unused products with the change that might rescue each, and searched fourteen of the pairs (53 sources, over 2,100 App Store descriptions read by script).

Their shared finding, which is their inference: when the change is an ability of the phone, the phone maker ships the obvious use itself. When it is a rule, the regulated company or the state must provide the fix. When it is a price, 5 to 40 tiny apps appear within months and stay unused. "A change public enough to list is public enough for everyone to have acted on."

The nearest misses, with the reason each failed:

| Near miss | Who tried | Why it failed the tests |
|---|---|---|
| Reviews you can believe | Fakespot (2016 to 1 July 2025), ReviewMeta | Mozilla's words: "While the idea resonated, it didn't fit a model we could sustain." At least 15 successors exist, three run on the device at no cost, and the largest has about 1,000 users. The fake-review bans give an app no new signal. The hunter notes this is the one case where low use may show lack of reach and not lack of demand. |
| "What did they just say?" | Heard (2013), Kapture (2013), Apple's Live Rewind and Siri Recap (2026) | Apple built it, tested it in public and held it back on 14 December 2026, saying it will come later. |
| Find it again, across everything you have seen | Greplin/Cue (2011 to 2013), Atlas Recall (2016 to about 2018), Rewind (2022 to December 2025) | The EU data portability rule is real, but the one app using it has 0 ratings and Google ships the main part. |
| Ask once for a lost thing | DoNotPay page (2021), Bounty (2018), Foundify (2022) | Works in Japan from the venue's side (about 84,000 enquiries in April 2026). Tiny elsewhere. An occasional need. |
| Skip the advertisements in podcasts | Adblock Radio (2018); ReplayTV and Dish AutoHop on television | Fourteen small apps, none above 53 ratings, and Podcast Addict, Overcast and Spotify now sell it. |
| Is my price different from other people's? | $heriff (2014), InvisibleHand, PriceBlink | Nothing exists now (43 descriptions, 0 matches). But the hunter could not name two dead products with the makers' reasons, and found no evidence the need is wide. |

The first hunter also corrected eight statements in the project's notes (section 5 of `hunters/the-projects-own-list.md`). Among them: Apple's rewind features are delayed, not dropped; the ear app for parents did ship (WavelyDx, 13 ratings); the Oral-B and Philips brushing apps are heavily used.

## What I make of it

1. **My test was stricter than the brief.** The brief asks who tried, when, what happened, why it failed, and what is different now. I added a "trap check": the "different now" version must not already exist unused, and no large company may ship it. Both hunters found nothing that passes all of that. Before the report I will read the near misses again against the brief's own words. For each I will say which tests it passes and which it fails. I will not present a near miss as a pass.
2. **"Never done" keeps meaning "narrow".** Three ideas have now survived a hard search. None scores above 4 out of 10 on "people would use it".
3. **The famous-graves hunter and the "live facts no page holds" inventor have still produced nothing.** Two hunters covering 134 products found the same pattern, so a third is unlikely to differ. I will not re-run it unless Beast wants it.

## Where the pool stands after three batches

| Group | Idea | State |
|---|---|---|
| Never done | Since when? (face only) | Hard-searched, not found. New 7, use 3, build 4. Waits for the prove-it-exists test. |
| Never done | You used to (activities and places only) | Hard-searched. The friends half exists; this half was not found. New 5, use 4, build 7. Waits for the prove-it-exists test. |
| Never done | Does this match what I already said? | Hard-searched, not found, narrowly. New 5, use 3, build 5. Reserve. |
| Never done, not yet hard-searched | Did You Miss It?, What You Told Sam (with It Was Fine), Nine Seconds of Dad, Straight Answer | Passed or part-passed a quick check. Hard searches deferred. |
| Tried but failed | None yet | Six near misses, listed above. |
| Dropped in this batch | What Was That? | Close to existing. |

## Cost

On the thread's model at the highest effort settings, a 35-minute hard search cost about four times as much as the earlier agents had cost on the other model. The batch took most of one session window and a large share of the week's figure for this model. That is why ten agents were stopped. (The usage figures were taken out of this note on 29 December 2026, at the wish of the person who asked for the work.) A decision card in the thread asks Beast how the remaining agents should run.

## Next

1. Pause for session usage until the reset at 19:30 MST.
2. Then, as Beast decides on the card: hard searches on the four deferred ideas, a fresh agent to try to prove each "never done" survivor exists, and one agent to check the facts of the "tried but failed" near misses.
3. Read in full, myself, any study a final candidate rests on.
4. Write `round-two/03-candidates_round-two.md`, with fewer than five in a group if fewer honestly pass.
