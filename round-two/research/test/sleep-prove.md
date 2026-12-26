# Does it already exist? Evening study, played back in deep sleep

The researcher's notes, 26 December 2026. Tags: verified (opened the source), reported (a secondary source says so), inference (own reasoning).

## Products found (running list)

- **Remory** (Apple store id 6765495565, Brandon Christian, free). Evening study, sleep-timed scent and spoken notes, optional Apple Watch or Oura, a 60-second recall check each morning with a cued against uncued comparison. United States store: no ratings. Versions 1.0.3 (21 Jul 2026) to 1.0.7 (26 Sep 2026) in a copy stored 10 Oct 2026. verified
- **SomniCue** (somnicueapp.com). iPhone, "the first consumer app for Targeted Memory Reactivation"; "No headband, no wearables"; naps and nights; no morning test described; testimonials from "pre-launch testers". verified
- **TMR Memory Test** (Backyard Brains, id 1467896935, free). For classroom experiments; 1.0 on 12 Nov 2020, 1.1 on 2 Dec 2020; too few ratings to show. verified
- **NOVA / Nova One** (NOVA Neurac, of OPTES). A headband with optical sensors and bone-conduction cues; waiting list; "not yet been evaluated in independent clinical trials"; launch estimated for 2027. verified
- **Sloom** (sloom.ai). Page metadata only: EEG hardware plus memory reactivation; no price, date or users. verified

### From Apple's public store interface, 26 December 2026 (all verified)

| App | First, latest version | Ratings US / UK / DE / JP / KR / BR | How near |
|---|---|---|---|
| PhoneticSleep (cenk yilmaz) | 23 Jun 2026, 12 Oct 2026 | 0 / 0 / 0 / 0 / 0 / 0 | The nearest. Evening drill, quiet replay "during the first sleep cycles", half held back as a control, cued and uncued scored apart in the morning, eight languages. Timer, not live detection: watch sleep stages are only "read back the next morning". |
| Remory (Brandon Christian) | 28 Jul 2026, 26 Sep 2026 | 0 / not on sale in the other five | Same loop with scent as well as sound; watch or Oura "to tighten the timing"; morning check, cued against uncued. |
| Lullingo (Suna Ordulu) | 24 Nov 2026 | 0 / 0 / 0 / 0 / 0 / 0 | Phone on the mattress; plays words once movement stops, pauses if you move, morning quiz. Plays *new* words, not evening study, and for about an hour after sleep onset, not by stage. |
| DreamVocab (Tobias Goral) | 16 Oct 2026, 8 Dec 2026 | 0 / 0 / 1 / 0 / 0 / 0 | Falling-asleep listening, five-word morning check. No sleep detection. |
| SleepLingo (Neuber Software) | 30 Nov 2026, 15 Dec 2026 | 1 / 0 / 1 / 0 / 0 / 0 | Listening before sleep, three questions next morning. No sleep detection. |
| Lullcast (Graphicmade) | 22 Sep 2026 | 0 everywhere | Bedtime audio lesson and morning recall questions. |
| TMR Memory Test (Backyard Brains) | 12 Nov 2020, 2 Dec 2020 | 0 everywhere | Classroom experiment. |

### GitHub, from its public search interface (verified for dates and stars; read-me files not opened there)

- nathanww/home-tmr, "Targeted Memory Reactivation using smartphones and smartwatches": Nov 2020, last push Dec 2022, 24 stars. The code of the SleepStim study.
- nathanww/android-TMR and smartphone-tmr: Apr 2020, 1 and 0 stars.
- sketchc89/TMR-Anki, "Targeted Memory Reactivation Plugin for Anki SRS": Jan 2019, one day of work, 0 stars.
- HML-uos/tmr-study-app and TMR-Learning-App, flashcards with sound cues, a master's thesis: Feb 2025 to Nov 2025, 1 star each.
- riapap1982/project-insomnia-: Aug to Dec 2026, 0 stars.
- Frederik-D-Weber/cosleep: laboratory and home-made EEG, 2018 to 2023, 41 stars.

## Studies

- Whitmore, Harris, Kovach and Paller 2022, SleepStim, read in full (https://doi.org/10.1111/jsr.13731, through PubMed). Fitbit Versa plus Android phone at home: exactly the machinery of the idea. Experiment 1: 120 recruited, 61 analysed, no significant effect. Experiment 2, quieter: 44 recruited, 24 analysed, effect at last test p = 0.007. Object positions on a grid, not words. The watch model reached an area under the curve of 0.77, and only 34.7% of cues fell in N3 against a base rate of 21.1%; about 16% fell in wake. Loud cues tended to reverse the effect. verified
- Salfi and others 2025 (https://doi.org/10.1111/jsr.70000, through PubMed), abstract: 24 adults at home with a Dreem 2 EEG headband, 40 pseudowords, cued +8.6%, uncued -4.6% (not significant). verified
- Borghese and others 2022 (https://doi.org/10.3389/fpsyt.2022.904704, through PubMed), abstract: headband at home, REM cues for social anxiety, 48 patients, no difference between groups. verified
- Hu and others 2020, meta-analysis (https://doi.org/10.1037/bul0000223, through PubMed), abstract: 91 experiments, 212 effect sizes, N = 2,004, Hedges' g = 0.29 [0.21, 0.38]; slow-wave sleep 0.27; stage 2 0.32; nothing in REM or awake. The claim in the idea is right. verified
- Goeldi and Rasch 2019, read in full (https://doi.org/10.1038/s41539-019-0044-2, through PubMed). The nearest test of what the 2026 apps do: 66 people, 120 Dutch words, half replayed at home on a timer for three nights by mp3 player. No overall benefit (cued 163.4%, uncued 167.3%, p = 0.26). A benefit of about 12 points in the 15 undisturbed sleepers; a *loss* of about 17 points in the 19 woken by the words; the third night alone was positive. Sleep quality fell on nights one and two. verified

## The claimed change, checked

- "The phone and watch wait for deep sleep": on Apple Watch this is **not** offered. An Apple engineer on Apple's own developer forum (thread 849362, asked about watchOS and `HKCategoryValueSleepAnalysis`): "the sleep-stage samples are not written incrementally to the Apple Watch's local HealthKit store during sleep. They are written in a batch after the sleep session ends ... There is no API that exposes more information". An app must build its own detector from movement and pulse. verified
- Muse "Deep Sleep Boost" (InteraXon; page dated 7 Jan 2026, press release 9 Feb 2026). The large neighbour: EEG headband from $474.99 finds N3 live, plays pink-noise pulses timed to slow waves, pauses at signs of waking. It never replays studied material and the page reports no memory test. verified. Muse app ratings on 26 Dec 2026: US 1,472, UK 136, Germany 103, Japan 79, Brazil 37, Korea 4. verified

## More studies that go against

- Wick and Rasch 2023 (https://doi.org/10.1101/lm.053683.122, through PubMed), abstract: the Fribourg group's own Dutch vocabulary task, 34 people, laboratory EEG: "we failed to find an overall memory benefit", and "Our results question the robustness and replicability of the TMR benefit on memory using our Dutch vocabulary learning task." verified
- Wilhelm and others 2020 (https://doi.org/10.1038/s41598-020-61183-z, through PubMed), abstract: ages 11 to 13, Dutch words, no benefit. verified
- Ball and others 2025 (https://doi.org/10.1016/j.neuropsychologia.2025.109264, through PubMed), abstract: no benefit on word meaning or recall of context. verified
- Cho and others 2025 (https://doi.org/10.1016/j.neuropsychologia.2025.109275, through PubMed), abstract: 31 people, no significant benefit, perhaps because of an interference task. verified

## More neighbours, patents and prototypes

- SleepSpace (Proactive Life, id 1193763939): 864 US ratings, updated 22 Dec 2026. Plays sound timed to deep sleep, with Apple Watch, an under-mattress sensor or a phone on the mattress, and turns down if you wake. Its page describes memory reactivation as a separate research method and does not offer it. verified
- SomniCue has two addresses (somnicueapp.com and somnicue.com), one product. Its ratings could not be read: the store search refused the query. verified, except ratings
- MIT thesis, Anita Podrug, May 2024: a smartwatch program that classed sleep stages live from pulse and movement and gave *vibration* cues in N3. Recall of a documentary seemed better at 24 hours and one week, not significant, sample too small. verified (record page)
- United States patent family 10,417,923 (application US20190103034A1, Lotus Magnus LLC, Walter and Marar, priority 9 Apr 2008). It describes a wearable movement sensor, a phone as controller, cues re-presented in sleep for material learned awake, and choice of cues from recall after sleep. The 2018 application is listed as abandoned; the state of the granted patent was not checked and the claims were not read. verified (Google Patents, description only)
- Also in the record, titles only, not opened: US 10,660,569 "targeted memory enhancement during sleep"; US 10,328,234 "enhanced knowledge consolidation by sleep slow wave induction and sensory context re-creation"; US 8,573,980 "modulating consolidation of memory during sleep". reported

## Where the researcher looked

Apple's store interface with English searches in the US, UK, Germany, Japan, Korea and Brazil (several country searches were refused for rate; the direct look-ups by app number worked in all six). Local-language store searches mostly failed; only Japanese and Portuguese (Brazil) answered, with nothing near. Google Play: web search only, no installs counted. GitHub: search listing only. Web searches in English, Japanese, Chinese, Korean, German and Spanish. PubMed. 23 web searches.

Not opened: rynjung1/nightcue on GitHub (three searches put it at the top for this idea; the page was refused by a rate limit each time, so it is an unread lead); the read-me files of project-insomnia- and home-tmr; Huxiu, 36Kr and iThome articles on Chinese sleep hardware; "Lazy Learn" (Der Standard); Samsung's forum thread opened but came back empty, so live sleep stages on Galaxy watches are unchecked.

## Verdict: "few users"

The same loop is in the Apple store today, twice. PhoneticSleep (June 2026) has evening study, quiet replay, a held-back half and a morning score, for words in eight languages; it lacks only live deep-sleep detection. Remory (July 2026) has the loop plus Apple Watch or Oura timing. Both show 0 ratings in the US. The watch-and-phone version was built and tested at Northwestern in 2020 to 2022 with open code (24 stars). "Never done" falls. verified for the facts, inference for the verdict

"Tried but failed" is weak too. (1) The apps are three to six months old: unnoticed, not yet failed. (2) What is said to be different now is not: third-party apps cannot read Apple Watch deep sleep during the night. An app must guess from pulse and movement, as SleepStim did in 2022, when about one cue in three landed in deep sleep. (3) The evidence for words at home on ordinary devices is null overall (66 people), and cued words did *worse* in those the sound woke. The good home result for words (24 people, +8.6%) needed an EEG headband. inference from verified sources

**Strongest honest form.** Not a memory product but a personal experiment for people who already sleep with an EEG headband that finds slow waves live (Muse has the detector, the sound and the safety stop): load tonight's 20 words, replay half, keep half silent, and after two or three weeks tell the person plainly whether it works for them, stopping by itself if it does not. That is a feature for headband owners, a small group (the Muse app has 1,472 US ratings), not something for the vast majority. For a phone and watch alone the honest form is an evening review and a morning test with no sound at night, which ordinary flashcard apps already cover. inference

**Best argument against this verdict.** Pooled laboratory evidence is positive (g = 0.29, 91 experiments); no store app yet does live detection, volume control and a fair test together for names and speeches; and no one has marketed it well. Someone could still be first to do it properly. The gain would be a few words a night, against a real chance of worse sleep. inference
