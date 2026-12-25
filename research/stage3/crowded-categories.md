# Stage 3: eight "crowded" needs - are they really met?

Date of work: 25 December 2026. One research pass of roughly 20 minutes. Evidence is mostly from the United States unless stated.

## How to read this

- **[V] verified**: I opened the source in this session and it states this. Two reading routes were used: "WF" (the WebFetch tool, which returns a small model's extraction of the page, so a transcription slip is possible) and "curl" (I read the page text myself).
- **[R] reported**: a secondary source says so, or I only saw the search-result title.
- **[I] inference**: my reasoning, or background knowledge I did not check in this session.
- App-store figures are install bands and rating counts read on 25 Dec 2026. They show reach, not active use.
- Rule applied: a need is **met** when something (a) does the core job, (b) is within reach of ordinary people, and (c) is used by a meaningful share of people who have the need.

## Summary table

| # | Need | Verdict | Working assumption ("met or nearly met") |
|---|------|---------|------------------------------------------|
| 1 | One-off reminders | Met | Confirmed |
| 2 | Taking long-term medicines | Partly met by widely used tools | Half right: reminding is met, adherence is not, and the remainder is not a reminder problem |
| 3 | Habits and starting what one puts off | Partly met by widely used tools | Not confirmed: tools are everywhere but most users drop them and effects are weak |
| 4 | Telling genuine from fake | Partly met by widely used tools | Overturned on outcomes: protection at billions scale, losses still rising about 25% a year |
| 5 | Using food before it spoils, deciding what to eat | Partly met by widely used tools | Split: deciding what to eat is met, tracking what will spoil is not |
| 6 | Seeing what one owes and when | Partly met by widely used tools | Nearly confirmed: remainder is small and mostly about money, not visibility |
| 7 | Keeping friendships alive | Partly met by widely used tools | Contact is free and universal; dedicated tools have almost no users; the remainder is reluctance, not memory |
| 8 | Sharing household planning | Partly met by widely used tools | Coordination is met; sharing the thinking is not, and software has not shifted it |

The plain reading: only need 1 is cleanly met. For needs 2, 3, 6, 7 and 8 the part that remains is mostly not a software-reminder problem (money, motivation, reluctance, who takes responsibility), so a new app of the usual kind would likely repeat known failures. Needs 4 and 5 have the most concrete unserved parts, but in need 4 the platform owners control the channels, and in need 5 the blocker is getting the inventory without typing.

---

## 1. Remembering to do a one-off thing at the right moment

**Verdict: met.**

### Most used
| Thing | Kind | Adoption | Tag |
|---|---|---|---|
| Phone built-ins: Apple Reminders and Calendar; Google Calendar, Tasks, Keep | Feature of a larger product | Google Calendar 10B+ Play installs, 5.04M reviews; Google Keep 1B+, 2.71M reviews; Google Tasks 10M+, 627K reviews; Apple Reminders 1,100,253 US App Store ratings | [V] curl, store pages |
| Calendar and reminder alerts in general | Feature | YouGov, 11-17 Feb 2026, 2,012 US adults: calendar and scheduling apps used often 34%, sometimes 26%, rarely 19%, never 19%. 49% say they get calendar or reminder alerts on their phone | [V] WF |
| Voice assistants (Alexa, Siri, Google Assistant) | Feature | YouGov (date not captured): among digital-assistant users, 40% set timers or alarms; weather 59%, music 51%, quick answers 47%. Non-users' main reason: do not see the need, 42% | [V] curl |
| Paper to-do lists, wall calendars, planners | Paper practice | YouGov Feb 2026: paper to-do lists often 34%, sometimes 30%, rarely 20%, never 15%. Physical calendars or planners often 35%, sometimes 29% | [V] WF |
| Third-party to-do apps | App | Todoist 50M+ Play installs, 310K reviews, 131,954 US App Store ratings; Microsoft To Do 10M+, 487K reviews; Any.do 10M+, 507K reviews; TickTick 10M+, 168K reviews, 47,705 US App Store ratings | [V] curl |
| AI assistants' scheduled tasks | Feature | ChatGPT "scheduled tasks" relaunched 17 Jun 2026 (reminders, recurring work, monitoring), replacing Pulse; rolling out to Go, Plus, Pro, Business and Enterprise users; capped at one run per hour; unattended tasks may pause. Share of users using it: not found | [V] curl, 9to5Mac and ifun.de |

### Share using any
About 80% of US adults use calendar or scheduling apps at least rarely and about 85% use paper to-do lists at least rarely (YouGov Feb 2026, 100% minus "never") [V]. No survey found that asks about "reminders" as such.

### Without software
Paper lists are as common as calendar apps (64% often or sometimes for each of paper lists and physical planners) [V]. Cheap and good enough for most one-off tasks, though paper does not alert at the moment.

### Evidence the need persists
- Gilbert et al. 2022 (Psychonomic Bulletin & Review, review of "intention offloading"): diary studies suggest 50-70% of everyday memory failures are failures to remember delayed intentions; "intention offloading works", external reminders have a large effect when set; people have stable biases in whether they choose to set one [V] curl.
- TopCashback survey reported by KJRH, 31 Jul 2026: 91% of Americans say they have lost money through forgetfulness; 48% have forgotten to pay a bill on time; 71% forgot to cancel a free trial. Sample size not stated; company-sponsored; "ever" wording inflates the figures [V] WF.
- Android Authority, 15 Feb 2026: first-person account of productivity apps failing the author; one case, not data [V] curl.

### What changed in 2025-2026
ChatGPT tasks (Jan 2025, search-result titles only) [R]; Gemini scheduled actions (search-result titles only) [R]; ChatGPT scheduled tasks hub, Jun 2026, and removal of Pulse [V].

### Unserved part
The reminder that was never set. When a reminder exists it fires; failures come from not capturing the intention (people overrate their own memory) and from wanting a trigger tied to a situation (arriving somewhere, seeing someone) rather than a clock time [I, drawing on Gilbert 2022]. No evidence found on how often set reminders are dismissed and then forgotten.

### A new attempt
Would have to capture intentions without the user doing anything and fire on context. The phone and assistant makers own the signals needed and are already moving there, so this is not an opening for a newcomer [I].

---

## 2. Taking long-term medicines as prescribed

**Verdict: partly met by widely used tools.** Reminding is met. Adherence is not, and the trials say more reminding does not fix it.

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Pillboxes, pharmacy blister packs | Physical / paper practice | No representative figure found | REMIND trial (53,480 poorly adherent CVS Caremark members, 12 months): optimal adherence 15.5% with a mailed pillbox, 15.1% with a digital timer cap, 16.3% with a toggle strip, 15.1% control; no significant difference | [V] Europe PMC abstract |
| Phone alarms and built-in medication reminders (clock, Apple Health Medications) | Feature | Gualtieri et al. survey, Nov-Dec 2021, 580 adults aged 40+, not representative and more digitally literate than the population: 39% use a smartphone app or alarm, 56% any digital method, 44% none; smartwatch 15%, Siri 15%, electronic dispenser 13%, Alexa 7% | Usage of Apple's built-in feature not found | [V] WF; Apple feature [I] |
| Medisafe | App | 5M+ Play installs, 250K reviews; 101,736 US App Store ratings | MedISAFE-BP trial (411 people, 12 weeks): self-reported adherence up 0.4 points on an 8-point scale; systolic blood pressure difference -0.5 mm Hg (95% CI -3.7 to 2.7), no change | [V] curl and Europe PMC |
| MyTherapy | App | 5M+ Play installs, 244K reviews; 8,615 US App Store ratings | No app-specific trial read | [V] curl |
| Pharmacy services: auto-refill, refill synchronisation, multi-dose packaging | Service | Not found | AJMC (2017) notes synchronised refills were associated with better adherence in its own journal's study | [R] |

### Share using any
No representative survey found. In the non-representative Gualtieri sample, 56% used some digital method [V].

### Evidence the need persists
- REMIND and MedISAFE-BP, above [V].
- Lanke et al. 2025 (JMIR), meta-analysis of 14 trials of adherence apps for chronic conditions, 2014-2022, samples 57-412: mean difference 0.57 on the 8-point scale (95% CI 0.33-0.80); 11 of 14 trials used self-report; average length about 3 months; quality moderate [V] WF.
- Kidman et al. 2024 (JMIR scoping review, 18 studies, 525,824 participants): a median of 70% of users of lifestyle and mental-health apps stop within 100 days. This is about health apps generally, not medication apps [V] WF.
- A 2024 trial in heart failure (189 patients, 3 months) found both text messages and pillboxes raised adherence over control, so results are mixed in small short trials [V] Europe PMC abstract.

### Unserved part
Non-adherence that is not forgetting: cost, side effects, doubts about the medicine, running out and refill friction, and keeping going after the first three months [I, consistent with REMIND's null result]. I did not find a source in this session that sizes these causes.

### Dead products
Not researched in this session beyond search titles (for example the digital-pill company Proteus) [I]. See "What I could not check".

### A new attempt
Would have to act on the reasons people choose to skip or cannot refill, through the pharmacy or prescriber, and be judged on refill records or clinical measures rather than self-report. Another reminder app has direct trial evidence against it.

---

## 3. Forming a habit and starting what one is putting off

**Verdict: partly met by widely used tools.**

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Forest (focus timer) | App | 50M+ Play installs, 815K reviews; 49,663 US App Store ratings | Helps staying on a task once started, not starting | [V] numbers; shortfall [I] |
| Habit trackers: Fabulous, Habitica, HabitNow, Loop, Streaks | App | Fabulous 10M+ (591K reviews, 3.8 stars); Habitica 5M+ (77.1K); HabitNow 5M+ (94.2K); Loop Habit Tracker 5M+ (64K, open source); Streaks 27,363 US App Store ratings | High drop-off, see below | [V] curl |
| Built-in phone features: Screen Time and Focus modes, Digital Wellbeing, streaks inside other apps | Feature | Not found | - | [I] |
| Body doubling and commitment contracts: Focusmate, stickK, Beeminder | Service | Focusmate "over 22K users" in a Starter Story headline, marked there as estimated from public sources; stickK site refused my request | Little adoption | [R] |
| AI assistants for breaking a task down (ChatGPT, Goblin Tools) | Feature | Not found | No outcome evidence found | [I] |

### Share using any
Not found.

### Evidence the need persists
- Kidman et al. 2024: median 70% stop within 100 days; some studies saw half of users gone within days and over 95% by last follow-up (80-300 days). Reasons include burdensome data entry, annoying notifications, lack of accountability, fading motivation [V] WF.
- Rozental et al. 2018 (Frontiers in Psychology), meta-analysis of psychological treatments for procrastination: "small benefits" overall (95% CI of the effect 0.11-0.56, high heterogeneity); cognitive behavioural therapy moderate, g = 0.55 (95% CI 0.32-0.77), based on few studies [V] curl. The overall point estimate was cut off in my read.
- Android Authority, Feb 2026: "focus tools were essentially all Pomodoro timers"; "one-size-fits-all" [V] curl, single anecdote.

### Unserved part
Getting started on an avoided task, and still using the tool after the first weeks. What has trial support is structured therapy, which the mass-market trackers and timers do not deliver [I from the two reviews].

### A new attempt
Would have to show retention and behaviour change at three months or more in a controlled test, which none of the popular tools has shown. Without that, a new tracker is the same product again.

---

## 4. Telling a genuine message, caller or offer from a fake one

**Verdict: partly met by widely used tools.** This is the need where the working assumption is most clearly wrong on outcomes.

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Android built-ins: Google Messages spam and Scam Detection, Phone by Google | Feature | Messages 10B+ Play installs; Phone 5B+. Google says Android blocks or flags over 10 billion suspected malicious calls and messages a month (Oct 2025, company figure) | In-call Scam Detection: Pixel in US, Australia, Canada, India, Ireland, UK, and Galaxy S26 in the US. Gemini-based detection of slow scams in Messages: latest flagship phones in US, Canada, UK (Feb 2026) | [V] curl and WF |
| Apple iOS 26 Call Screening and on-device spam filtering in Messages | Feature | On all iPhones that run iOS 26; usage not found | Screening has to be chosen in Phone settings; unknown-sender folder is opt-in; it sorts by "unknown", it does not judge whether a known-looking sender is genuine | [V] Apple newsroom, gHacks |
| Truecaller | App | 476.2M average monthly users outside iOS, 411.1M daily (Q3 2026, +8% on the year); 1B+ Play installs, 30.3M reviews | Calls and SMS only | [V] numbers; shortfall [I] |
| Other caller-ID apps | App | Whoscall 50M+ Play installs (807K reviews, 3.7 stars); Robokiller 5M+ (126K, 3.8 stars) | Same | [V] curl |
| Carrier and bank protections (call authentication, payment warnings, payee name checks) | Service | Not checked | - | [I] |
| AI assistants as "is this a scam?" checkers | Feature | ChatGPT had 700M weekly users in Sep 2025; share using it this way not found | No data | [V] user total; use [I] |

### Share using any
Default spam filtering reaches nearly every smartphone user [I]. GASA 2025: 93% of adults say they take at least one step to check an offer, but common steps are weak: checking spelling (27%), reading reviews on the same site (24%), checking for a social media presence (21%) [V] WF.

### Evidence the need persists
- FTC, 15 Jun 2026: reported fraud losses of about $16 billion in 2025, the highest on record and about 25% up on 2024; imposter scams $3.5 billion, nearly three times 2020 [V] WF.
- GASA and Feedzai, 7 Oct 2025, 46,000 adults in 42 markets: 57% met a scam in the past 12 months, 23% lost money, while 73% feel confident they can recognise one [V] WF.
- Pew, 14-20 Apr 2025, 9,397 US adults: 73% have experienced an online scam or attack, 32% in the past year; 68% get scam calls, 63% scam emails and 61% scam texts at least weekly; 21% have lost money [V] curl.
- Google's cross-platform comparisons were run with or funded by Google [V]; treat with care.

### Without software
Hanging up and calling back on a known number, asking a relative. Free, and effective when done, but GASA shows people mostly use weaker checks [V for GASA, rest I].

### Unserved part
A check at the moment of decision that works across channels, especially for scams that build trust over days or weeks (romance, investment, job offers) and for live calls from someone posing as a bank, an official or a relative. Strong in-call and conversational detection exists only on a few recent phones in a few countries. A positive sign that a caller or sender is who they claim is much weaker than "this is spam" filtering [I from the availability limits above].

### A new attempt
Would need access to the call, message or payment at the moment of risk, which phone makers, carriers and banks control and a third-party app mostly cannot get, least of all on iPhone [I]. An outsider's realistic role is narrow: a second opinion the person or a relative asks for.

---

## 5. Using the food one buys before it spoils, and deciding what to eat

**Verdict: partly met by widely used tools.** Two halves with different answers.

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Shopping list, looking in the fridge, freezing, routine meals | Paper practice | Not found | - | [I] |
| AI assistants for "what can I make with what I have" and meal plans | Feature | NFRA and Morning Consult, reported 4 Dec 2026: 37% of US adults used AI for a grocery-related decision in the past six months (53% of Gen Z, 46% of Millennials); 56% say they would be likely to use AI to plan meals from preferences and ingredients on hand. Industry-sponsored | Knows only what the person types or photographs; keeps no stock or dates | [V] curl; shortfall [I] |
| Recipe and meal-planning apps | App | Samsung Food 1M+ Play installs (23.3K reviews, last updated 29 Jul 2026); SuperCook 1M+ (18.9K); Paprika 4 500K+ (21.2K) | Small reach | [V] curl |
| Too Good To Go | App | 50M+ Play installs, 2.05M reviews | Different job: sells shops' surplus food, does nothing about food already at home | [V] numbers; job [I] |
| Pantry and expiry trackers, food-waste diaries | App | No consumer adoption figure found | Manual logging; see studies below | [V] studies |

### Share using any
37% used AI for a grocery decision in six months (sponsored survey) [V]. Pantry trackers: no survey found; store figures suggest a tiny share [I].

### Evidence the need persists
- UNEP Food Waste Index 2024 via UN News: 1.05 billion tonnes of food wasted in 2022; households 631 million tonnes, up to 60% of the total; 79 kg per person per year; high- and middle-income countries differ by only 7 kg per person [V] curl.
- TU Berlin, 28 Sep 2026: 222 households keeping a food-waste diary in the "Too Good for the Bin!" app cut avoidable waste 27.1% (45.5 to 33.2 g per person per day) across seven days before and after a campaign, but the design cannot separate the campaign from the act of recording. A randomised study of 420 people found one-off psychological exercises added nothing. Households taking part a second time barely improved [V] curl.
- Jaramillo et al. 2026 (Sustainability): photo-logging app using Gemini, 11 households in Lima, four weeks, no control group: waste rate 31.3% to 23.0%; authors mention "reporting fatigue" and cite earlier work that manual tracking apps lose users because logging is effortful [V] WF.
- Innit (a meal app) survey reported by CBS Minnesota, undated: 62% say meal planning stresses them. Sponsored and old [V] curl.

### Dead products
Yummly: Whirlpool laid off the whole team (The Spoon, 3 Apr 2024); the article reads it as appliance makers dropping editor-made recipe content as generative AI arrives [V] WF. Later shutdown date seen only in search titles [R].

### Unserved part
Knowing what is in the house and what will spoil soon without typing it in, joined to tonight's choice of meal. Deciding what to cook from named ingredients is now served.

### A new attempt
Would have to get the inventory with no logging (receipts, loyalty-card data or a camera) and prove an effect against a control group for longer than a month. Evidence that software lowers waste at all is thin, and over-buying may matter more than tracking [I].

---

## 6. Seeing what one owes, to whom and when it is due

**Verdict: partly met by widely used tools.** Close to met.

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Autopay plus each biller's or bank's app | Feature | doxo survey of its own users, Nov 2026: 76% use autopay but only 13% for every bill; 21% prefer to pay by hand; 77% spend under an hour a month on bills; 41% have four to six recurring bills, 29% seven or more | One biller at a time; no single view | [V] WF; shortfall [I] |
| Spreadsheet, paper, calendar, memory | Paper practice | YouGov, 12-18 Feb 2026, 1,340 US adults: spreadsheets 35% (base unclear: all adults or those who budget) | - | [V] WF |
| Credit Karma (took over Mint's users) | App | 50M+ Play installs, 3.26M reviews | Shows debts on the credit file, not utilities, rent, medical or informal debts | [V] numbers; shortfall [I] |
| Rocket Money | App | 10M+ Play installs, 144K reviews; 418,753 US App Store ratings | Needs bank linking | [V] numbers; shortfall [I] |
| Budgeting apps and bank tools as a class (YNAB 1M+, Monarch 1M+ and 124,420 US App Store ratings, Goodbudget 1M+) | App | YouGov Feb 2026: budgeting apps 16% (34% of ages 25-34); bank-provided money tools 17%. PYMNTS, May 2025, 2,040 consumers: 37% "advanced budgeters" using trackers or apps; only 14% take daily reminders | Low uptake | [V] WF and curl |

### Share using any
76% of doxo's users use some autopay; 16% of adults use a budgeting app; 17% bank tools (above) [V].

### Evidence the need persists
- doxo, Nov 2026: 35% of households paid at least one late fee in the past year (doxo users, company source) [V] WF.
- LendingTree, Oct 2022, about 1,600 consumers: 32% paid a bill late in the past six months. Of those, 61% did not have the money, 23% forgot the bill entirely, 22% mixed up due dates [V] curl. My arithmetic: about 7% of adults forgot a bill in six months [I].
- Federal Reserve household survey for 2025 (published May 2026): 16% of adults did not pay all bills in full in the prior month [V] WF. That is about money, not visibility.
- TopCashback 2026: 48% have at some time forgotten to pay a bill on time (sponsored) [V] WF.

### Dead products
Mint: over 20 million users in 2016, 13 million registered in 2020, closed 23 Mar 2024 and folded into Credit Karma; its founder said in 2020 it had been "in maintenance mode the last eight years" [V] curl, Wikipedia citing Fast Company and Bloomberg. Mint's bill-payment service had already ended on 30 Jun 2018 [V].

### Unserved part
One view of obligations that do not show in a bank feed or credit file until they are paid or overdue: irregular and annual bills, medical bills, instalment plans spread over several lenders, money owed to people, and bills in a partner's name [I].

### A new attempt
Would have to pull in bills that have no data feed and earn enough to survive, which the largest free product in the field did not. Most lateness is lack of money, which no tracker fixes.

---

## 7. Keeping friendships alive and getting back in touch

**Verdict: partly met by widely used tools.** Dedicated tools exist with almost no adoption and do a different job.

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Messaging and social networks (WhatsApp, iMessage, Facebook birthdays, Instagram, group chats) | Feature of a larger product | Not checked in this session | Makes contact free but does not prompt it or ease the awkwardness | [I] |
| Contacts and calendar birthdays, ordinary reminders | Feature | Not found | - | [I] |
| Dex | App | 272 US App Store ratings | Reminds and stores notes | [V] curl |
| Mesh (formerly Clay; bought by Automattic in 2025) | App | 774 US App Store ratings | Same | [V] ratings; acquisition per Dex blog [V] WF |
| Monica | Open source | Hacker News: 414 points and 198 comments (Dec 2020), 372 points (Dec 2019); "New version of Monica" 41 points on 14 Dec 2026. GitHub stars not checked | Self-hosting; same job | [V] curl, HN search |

### Share using any
No survey found for personal relationship managers. Rating counts in the hundreds mean a negligible share of the population [I].

### Evidence the need persists
- Aknin and Sandstrom 2024 (Communications Psychology, seven studies): 90.9% had lost touch with a friend they care about. Given time and encouragement to write, only 27.8% (Study 3) and 36.8% (Study 4) sent a message. Top barriers: the friend may not want to hear from me; it would be awkward. Prompts and encouragement did not help; a warm-up of messaging current friends first raised sending to 53% against 31% [V] WF.
- American Friendship Project, 2025 survey of over 2,000 (KU News, 28 Jul 2026): 58.6% see friends monthly or more, down from earlier polls. Barriers: money 38.2%, mental health 31.2%, too busy or tired to reach out 30.8%, not enough time 29.7%. The authors say people are not lonelier [V] WF.
- Pew, Jul 2023, 5,057 adults: 8% have no close friends; 72% of those with a close friend are completely or very satisfied [V] WF.
- AARP, Oct-Nov 2025, 1,488 adults: adults report fewer close friends than five years ago and see friends less in person while texting more (no percentages on the page) [V] WF.

### Dead products
UpHabit closed its personal apps in April 2026 after moving toward sales software in 2022; Garden not updated since mid-2020; FollowUp stopped being a personal tool after a 2018 acquisition; Nouri moved to events. Source is a competitor's blog (Dex), which gives no reasons [V] WF.

### Unserved part
The first message after a long gap, and turning contact into time together. The block is fear of being unwelcome plus money, time and energy, not forgetting. Reminder tools do not touch this.

### A new attempt
Would have to lower the social risk of reaching out (for example by showing that both sides want contact) rather than remind. The one tested approach that worked was a practice exercise, so software has a weak lever here.

---

## 8. Sharing the planning of a household between partners

**Verdict: partly met by widely used tools.**

### Most used
| Thing | Kind | Adoption | Where it falls short | Tag |
|---|---|---|---|---|
| Shared calendars and lists built into Google and Apple accounts | Feature | Google Calendar 10B+ Play installs; share of couples who share a calendar not found | Shows events, not who is responsible for thinking ahead. A New York Times writer describes a three-way clash her shared Google calendar did not catch | [V] installs and anecdote |
| Cozi Family Organizer | App | 5M+ Play installs, 123K reviews; 406,171 US App Store ratings | Cozi's own data: 86% of users are women (MIT Technology Review, May 2022) | [V] curl and WF |
| TimeTree | App | 10M+ Play installs, 245K reviews; 94,865 US App Store ratings. Company user total not found | - | [V] curl |
| Wall-display calendars: Skylight, Hearth | Hardware plus service | "About 888,000 families own a Skylight" (co-founder, May 2025). Skylight US$170-630 plus optional $79 a year; Hearth $700 plus $9 a month | Cost; a Hearth founder describes the aim as to "externalise the primary caregiver's brain" | [V] curl, company claim |
| Paper wall calendar, whiteboard, talking | Paper practice | YouGov Feb 2026: physical calendars or planners often 35%, sometimes 29% | - | [V] WF |

Also: FamilyWall 5M+ Play installs (118K reviews); chore apps Sweepy 1M+ (last updated 10 Nov 2025) and Tody 1M+ [V] curl.

### Share using any
Not found for couples or parents.

### Evidence the need persists
- Catalano Weeks and colleagues (Bath and Melbourne), Journal of Marriage and Family, Dec 2024, 3,000 US parents: mothers handle 71% of household mental-load tasks, fathers 45% (self-reports overlap); daily tasks 79% against 37%; fathers more often think the load is equal [V] WF, press release.
- MIT Technology Review, May 2022: one user dropped Cozi within a week because it "doesn't solve the problem: that you're nagging someone else or parenting your partner"; another says Nipto moved her split from about 90-10 to about 60-40. Researchers: running the app "is still going to be seen as women's work"; getting the other partner to engage is the biggest hurdle and none knows of anyone who has solved it [V] WF.

### Unserved part
Moving the noticing, anticipating and deciding from one partner to both. Current tools make the plan visible and let one person hand out tasks; they leave that person as the administrator.

### A new attempt
Would have to hand whole areas to the less-involved partner from first notice to completion, and be adopted by that partner, which is the step every product so far has failed at. Researchers point to leave policy and norms rather than tools.

---

## Search log

Searches run (problem side and solution side), 25 Dec 2026:
- survey share of adults using to-do list app vs paper list reminders
- prospective memory failures, smartphone reminders, forgetting despite reminders
- Apple Reminders, Google Tasks, Todoist, TickTick user numbers
- smart speaker and voice assistant use cases, reminders, timers
- ChatGPT tasks, Pulse, Gemini scheduled actions, Alexa+ reminders
- medication reminder apps adherence meta-analysis; REMIND trial; Medisafe and MyTherapy users; pill organizer prevalence; National Poll on Healthy Aging
- habit tracker retention and abandonment; procrastination intervention meta-analysis; Focusmate, stickK, Beeminder, Goblin Tools users; Reddit-style "I always stop using" complaints
- Global State of Scams 2025; FTC 2025 fraud losses; Google and Android scam detection 2026; iOS 26 call screening; Truecaller users 2026; Pew online scams 2025
- food waste app effectiveness and data entry burden; UNEP Food Waste Index 2024; Yummly shutdown; Samsung Food users; meal planning stress survey; AI for grocery and meal planning
- missed bill and late fee surveys; autopay share; budgeting app adoption; Mint and Prism shutdown reasons
- personal relationship manager shutdowns (Monica, Clay, Dex, UpHabit); Pew and AARP friendship surveys; American Friendship Project; reluctance to contact old friends
- family organiser adoption (Cozi, TimeTree, Skylight); mental load studies; share of couples using shared calendars

Direct lookups: 33 Google Play listings and 15 US App Store listings by a small script; Hacker News search API for "personal CRM"; Europe PMC API for two trial abstracts.

## What I could not check

- WebFetch allowance ran out part-way; later pages were read with curl. Sites that refused: PubMed and PubMed Central (bot check), preprints.org, stickk.com, i-jmr.org. The REMIND and MedISAFE-BP results come from Europe PMC abstracts instead.
- GitHub was not reachable in this session, so stars and last commits for Monica, Loop Habit Tracker, Grocy and Actual Budget are unchecked.
- Product Hunt and Reddit threads were not opened. One search for user complaints returned blogs, not Reddit.
- No representative figure found for: share of patients using any medication reminder; share of couples sharing a calendar; share of adults using a habit or focus app; share using a pantry tracker; share using a personal relationship manager.
- Not checked at all: WeChat, Alipay, Samsung and Microsoft features; markets outside the US apart from the global scam and food-waste figures; carrier and bank scam protections; Apple Health Medications usage; pharmacy packaging and refill-sync uptake; smart pill dispensers and their closures; Facebook birthday-reminder use; user totals for TimeTree, Cozi, Focusmate, stickK, Beeminder and Goblin Tools; Mealime, Hiya and Habitify store listings (my package names were wrong).
- Dates not captured for the YouGov digital-assistant article and the Innit meal-planning survey.
- Several surveys are from companies with an interest (doxo, TopCashback, LendingTree, Innit, NFRA, Google, the Dex blog on competitors). They are marked where used.
- The YouGov spreadsheet figure (35%) has an unclear base.
- I found no data on how often reminders that are set get dismissed and then forgotten.

## Sources

Opened in this session (WF = WebFetch, curl = read directly):

1. YouGov Technology Use poll, Feb 2026 - https://d3nkl3psvxxpe9.cloudfront.net/documents/Technology_Use_poll_results.pdf (WF)
2. YouGov, Americans use digital assistants mainly for weather, music, and timers - https://yougov.com/en-us/articles/52780-americans-use-digital-assistants-mainly-for-weather-music-and-timers (curl)
3. Gilbert et al. 2022, Outsourcing Memory to External Tools - https://discovery.ucl.ac.uk/id/eprint/10151884/1/Gilbert2022_Article_OutsourcingMemoryToExternalToo.pdf (curl)
4. KJRH on the TopCashback forgetfulness survey, Jul 2026 - https://www.kjrh.com/money/consumer/new-study-examines-the-cost-of-the-forgetfulness-tax (WF)
5. 9to5Mac, OpenAI launches scheduled tasks in ChatGPT, Jun 2026 - https://9to5mac.com/2026/06/17/openai-launches-scheduled-tasks-in-chatgpt-details-here/ (curl)
6. ifun.de, ChatGPT bekommt neue Aufgabenfunktion, Pulse wird eingestellt - https://www.ifun.de/chatgpt-bekommt-neue-aufgabenfunktion-pulse-wird-eingestellt-281980/ (curl)
7. Android Authority, Productivity apps failed me when I needed them most, Feb 2026 - https://www.androidauthority.com/productivity-apps-failed-3639859/ (curl)
8. Lanke et al. 2025, JMIR - https://www.jmir.org/2025/1/e60822 (WF)
9. Choudhry et al. 2017, REMIND trial abstract - https://europepmc.org/article/MED/28241271 (Europe PMC API)
10. Morawski et al. 2018, MedISAFE-BP trial abstract - https://europepmc.org/article/MED/29710289 (Europe PMC API)
11. AJMC, Medication Reminder Devices Not Effective at Boosting Adherence, Feb 2017 - https://www.ajmc.com/view/medication-reminder-devices-not-effective-at-boosting-adherence-study-finds (curl)
12. Gualtieri et al. 2022, Frontiers in Digital Health - https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2022.999981/full (WF)
13. Kidman et al. 2024, JMIR scoping review - https://pmc.ncbi.nlm.nih.gov/articles/PMC11694054/ (WF)
14. Rozental et al. 2018, Frontiers in Psychology - https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.01588/full (curl)
15. Starter Story, Focusmate breakdown - https://www.starterstory.com/focusmate-breakdown (curl)
16. FTC press release, 15 Jun 2026 - https://ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025 (WF)
17. GASA, Global State of Scams 2025 release - https://gasa.org/knowledge-base/blog/global-scams-on-the-rise-over-half-of-adults-worldwide-report-scam-encounters (WF)
18. Pew, Online Scams and Attacks in America Today, Jul 2025 - https://www.pewresearch.org/internet/2025/07/31/online-scams-and-attacks-in-america-today/ (curl)
19. Google Security Blog, How Android protects you from scams, Oct 2025 - https://security.googleblog.com/2025/10/how-android-protects-you-from-scams.html (WF)
20. 9to5Google, Scam Detection in Google Messages gets Gemini boost, Feb 2026 - https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/ (curl)
21. Apple Newsroom, scams and fraud protections, Oct 2025 - https://www.apple.com/sg/newsroom/2025/10/apple-helps-safeguard-users-from-scams-and-fraud-while-protecting-personal-data/ (curl)
22. gHacks, iOS 26 Call Screening, Jan 2026 - https://www.ghacks.net/2026/01/12/ios-26-adds-call-screening-that-effectively-blocks-spam-calls/ (curl)
23. Truecaller preliminary Q3 2026 numbers - https://www.morningstar.com/news/pr-newswire/20261019hs75029/truecaller-announces-preliminary-numbers-for-the-third-quarter-2026 (WF)
24. OpenAI, How people are using ChatGPT, Sep 2025 - https://openai.com/index/how-people-are-using-chatgpt/ (curl)
25. UN News on the UNEP Food Waste Index 2024 - https://news.un.org/en/story/2024/03/1148036 (curl)
26. TU Berlin, Less Food Waste and New Questions for Research, Sep 2026 - https://www.tu.berlin/en/news/detail/weniger-lebensmittelabfaelle-und-neue-fragen-fuer-die-forschung (curl)
27. Jaramillo et al. 2026, Sustainability - https://www.mdpi.com/2071-1050/18/6/2814 (WF)
28. MEAT+POULTRY on the NFRA and Morning Consult study, Dec 2026 - https://www.meatpoultry.com/articles/34410-nfra-study-tracks-ais-role-in-grocery-shopping (curl)
29. CBS Minnesota on the Innit survey - https://www.cbsnews.com/minnesota/news/dinner-stress-meal-planning (curl)
30. The Spoon, Whirlpool lays off entire Yummly team, Apr 2024 - https://thespoon.tech/whirlpool-lays-off-entire-team-for-cooking-and-recipe-app-yummly/ (WF)
31. doxo, How Americans Pay Their Bills 2026 - https://www.doxo.com/wp-content/uploads/2026/12/How-Americans-Pay-Their-Bills-2026.pdf (WF)
32. Federal Reserve, Economic Well-Being of U.S. Households in 2025, Economic Hardships - https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-economic-hardships.htm (WF)
33. LendingTree late bills study, Oct 2022 - https://www.lendingtree.com/personal/late-bills-study (curl)
34. YouGov, US consumer spending and budgeting trends in 2026 - https://yougov.com/en-us/articles/54197-us-consumer-spending-and-budgeting-trends-in-2026 (WF)
35. PYMNTS, Daily Budget App Adoption Stalls at 14%, Jul 2025 - https://www.pymnts.com/mobile/2025/daily-budget-app-adoption-stalls-at-14-percent/ (WF)
36. Wikipedia, Intuit Mint - https://en.wikipedia.org/wiki/Intuit_Mint (curl)
37. Pew, What does friendship look like in America?, Oct 2023 - https://www.pewresearch.org/short-reads/2023/10/12/what-does-friendship-look-like-in-america/ (WF)
38. AARP Friendship Study 2025 - https://www.aarp.org/pri/topics/social-leisure/relationships/friendship-study-2025/ (WF)
39. KU News on the American Friendship Project, Jul 2026 - https://news.ku.edu/news/article/research-shows-people-arent-lonelier-theyre-changing-how-they-spend-their-time (WF)
40. Aknin and Sandstrom 2024, Communications Psychology - https://pmc.ncbi.nlm.nih.gov/articles/PMC11332216/ (WF)
41. Dex blog on personal relationship managers, Jan 2026 - https://getdex.com/blog/personal-crm-for-networking/ (WF)
42. Hacker News search for "personal CRM" - https://hn.algolia.com/api/v1/search?query=personal%20CRM&tags=story&hitsPerPage=12 (curl)
43. University of Bath press release, Dec 2024 - https://bath.ac.uk/announcements/mothers-bear-the-brunt-of-the-mental-load-managing-7-in-10-household-tasks (WF)
44. MIT Technology Review on chore apps, May 2022 - https://www.technologyreview.com/2022/05/10/1051954/chore-apps/amp/ (WF)
45. The Star, reprinting The New York Times, Can a US$700 calendar save your marriage?, May 2025 - https://www.thestar.com.my/tech/tech-news/2025/05/13/can-a-us700-calendar-save-your-marriage (curl)
46. Google Play listings (33), form https://play.google.com/store/apps/details?id=PACKAGE - com.todoist, com.ticktick.task, com.google.android.apps.tasks, com.google.android.keep, com.microsoft.todos, com.anydo, com.google.android.calendar, com.medisafe.android.client, eu.smartpatient.mytherapy, com.habitrpg.android.habitica, cc.forestapp, co.thefabulous.app, com.habitnow, org.isoron.uhabits, com.truecaller, com.robokiller.app, gogolook.callgogolook2, com.google.android.apps.messaging, com.google.android.dialer, com.supercook.app, com.app.tgtg, com.foodient.whisk, com.hindsightlabs.paprika.android.v3, com.truebill, com.youneedabudget.evergreen.app, com.monarchmoney.mobile, com.creditkarma.mobile, com.dayspringtech.envelopes, com.cozi.androidfree, works.jubilee.timetree, com.familywall, app.sweepy.sweepy, com.looploop.tody (curl)
47. US App Store listings (15), form https://apps.apple.com/us/app/idNUMBER - 572688855 Todoist, 626144601 TickTick, 1108187841 Reminders, 573916946 Medisafe, 662170995 MyTherapy, 866450515 Forest, 963034692 Streaks, 448142450 Truecaller, 407108860 Cozi, 952578473 TimeTree, 1130616675 Rocket Money, 1010865877 YNAB, 1459319842 Monarch, 1472132715 Dex, 1463073824 Mesh (curl)

48. Randomized comparison of tailored text messaging versus pillbox organizers in heart failure, BMC Cardiovascular Disorders 2024, abstract - https://europepmc.org/article/MED/38724943 (Europe PMC API)

Total opened and used: 94 pages (46 articles, reports and papers; 33 Google Play listings; 15 App Store listings).

Opened but gave nothing usable: UNEP key-messages page (landing page only), TimeTree corporate page (no user figure), Focusmate llms.txt (not found).

No fact in these notes came from stored memory; none was consulted.
