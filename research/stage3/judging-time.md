# Judging how long things take and seeing where time goes

Stage 3 check: is this need already met? Research done 2026-12-25.

Every statement of evidence is tagged **verified** (I opened the source in this session and it says this), **reported** (a secondary source or a search listing says so) or **inference** (my reasoning or unchecked background knowledge). App-store numbers were read on 2026-12-25 from Apple's public lookup service (US store unless stated) and from Google Play pages (US).

## The need

People need a realistic idea of how long their own tasks and routines take and of when they will actually be finished, an honest record of how long a thing took last time, and a true picture of where their time goes, in ordinary life as well as at work.

The need has three parts, and they turned out to be met to very different degrees:

1. **Predicting**: how long will this take me, and when will I really be done?
2. **Remembering**: how long did this take last time?
3. **Seeing**: where does my time actually go?

Earlier evidence (from the project): only 30-45% finish by their own predicted date, completion runs about 1.6 to 1.9 times the prediction, self-estimates of time use differ from diaries in every activity examined. Mostly small student samples; nothing from low-income countries; harm not well measured.

Additions from this session:

- Pew, survey of 9,750 US adults, 26 May to 1 June 2026: 53% say they spend too much time on their smartphone; 45% tried to cut back in the past 12 months; of those, 25% were extremely or very successful, 52% somewhat, 23% not too or not at all. **verified**
- Deloitte Ireland, Digital Consumer Trends: 70% say they tend to spend too much time on their phone; 24% set screen time limits in the last year; 21% stopped using a digital wearable. **verified**
- A 2025 UCL doctoral thesis (Ahmetoglu, "Debiasing Optimistic Planning in Knowledge Work", submitted 30 Sep 2025) again finds the optimistic planning bias in early-career researchers. It is one more academic sample and adds no population breadth. It also records that some participants **over**estimate, so the error is not always in the optimistic direction. **verified**

## Search log (all on 2026-12-25)

**Web searches by the problem**
- app that tells me how long tasks actually take me "estimate" vs "actual" time blindness reddit
- reddit ADHD "time myself" doing chores how long things actually take list timed tasks time blindness tip
- site:reddit.com "how long" things "actually take" app track estimate "took" ADHD OR productivity "is there an app"
- "time tracking" for personal life I stopped OR quit OR "gave up" tracking my time too much effort why I stopped
- "time tracking" apps how many people track their time survey share of adults use time tracking app personal
- survey percent of smartphone users who use Screen Time or Digital Wellbeing features to track their usage
- share of adults who use screen time tracking feature weekly report "screen time" survey 2025 OR 2026 (Deloitte, YouGov, Ofcom)
- personal time tracking abandonment study, self-tracking lapse, CHI personal informatics, why people stop

**Web searches by the solution** (twelve different names for a possible product: time tracker, time log or diary, estimate versus actual, planned versus actual, time blindness timer, time estimator, evidence-based scheduling, automatic life logging, screen time dashboard, time insights, focus or Pomodoro timer, Lyubishchev time record)
- Sunsama planned time vs actual time AI predicts how long task will take based on history
- Amazing Marvin "time estimates" "time tracking" estimate vs actual; TickTick estimated duration vs actual; Reclaim planned vs actual
- TickTick "estimated pomo" OR "estimated duration" task focus statistics actual vs estimated
- FogBugz evidence-based scheduling still available 2025 OR 2026 IgniteTech
- goblin.tools Estimator how long task takes users million
- Tiimo iPhone App of the Year 2025 users downloads time blindness
- Structured day planner app "million" users downloads 2026
- Toggl Track / Clockify / RescueTime "million users"
- Life Cycle app automatic time tracking 2026
- Google Calendar Time Insights personal accounts availability 2026 Gemini
- Google Maps Timeline 2025 2026; Google Calendar tasks time blocking; Gemini Personal Intelligence calendar
- iOS 27 new features Screen Time, Reminders, estimates, Apple Intelligence, calendar, leave by
- ChatGPT OR Gemini OR Copilot 2026 feature tracks how you spend your time
- Microsoft Viva Insights personal insights 2026 changes; Google Digital Wellbeing 2026
- Samsung One UI 8.5 / One UI 9 Digital Wellbeing; WeChat mini program time record (Chinese query)
- Lyubishchev time record app, aTimeLogger, time block (Chinese query)
- wearable / smartwatch ownership percent of adults 2025 OR 2026
- time use diary app for individuals; MOTUS, Daynamica, Centre for Time Use Research
- Ahmetoglu Brumby Cox planning fallacy calendar time estimates knowledge workers
- Clockwise shut down; Rewind shut down; Timeular EARLY; Moves shut down; Saga; Smarter Time; RescueTime Android

**Places opened**
- Apple lookup service: about 25 queries on the US store and 2 on the China store (rating counts, last update, descriptions)
- Google Play: 22 app pages (download bands, review counts)
- Hacker News search (Algolia): 6 queries
- Vendor pages: Sunsama changelog, roadmap and pricing; Amazing Marvin features and pricing; Super Productivity docs; Tiimo; Structured; Goblin Tools; Toggl; Clockify; RescueTime; Rize; Timing; ManicTime; IgniteTech FogBugz; Clockwise
- Research: UCL Discovery (full thesis text, 220 pages, searched); PubMed Central (Epstein et al. 2016)
- Surveys: Pew Research Center (two pages), Deloitte Ireland
- News: PCWorld, 9to5Mac (two), MacRumors, 9to5Google, TechCrunch, RevenueCat blog, Microsoft 365 Message Center archive, Google Workspace Updates
- Personal accounts: iter.ca retrospective, DEV Community post; advice pages: Understood.org, Laura Vanderkam

**Places that refused or failed**
- The page-fetch tool ran out of its shared allowance after three calls; everything after that was fetched with curl.
- Reddit: search JSON returned 403 and old.reddit.com returned an empty shell. No Reddit thread was read.
- Product Hunt 403; Indie Hackers 403; Apartment Therapy 403; Statista failed.
- GitHub API refused (no repository access in this session), so stars and last commits were not read.
- App Store pages for "TimeBoxer" returned 404 in two storefronts.
- llamalife.co renders only with scripts; the App Store description was used instead.

## What exists

### A. Widely used tools that cover a slice of the need

**1. Phone screen-time dashboards (Android Digital Wellbeing, Apple Screen Time)**
- What it does for this need: an automatic, objective record of time on the phone, per app, per day and week. It answers "where does my time go" for screens only.
- Adoption: Digital Wellbeing shows 10B+ downloads and 1.52M reviews (3.6 stars) on Google Play; it ships with Android. **verified**. Apple Screen Time is built into iOS. **inference** (not opened). Third-party screen-time apps: StayFree 10M+ downloads / 286K reviews, ActionDash 5M+ / 69.1K, YourHour 1M+ / 77.1K on Google Play; Opal 93,498 ratings, ScreenZen 57,250, ClearSpace 9,038 on the US App Store. **verified**
- Where it falls short: nothing off the screen; no predicting; no per-task record. Seeing the number is not enough for many: of the 45% of US adults who tried to cut back, only a quarter say they were very successful (Pew 2026). **verified**. I found no independent figure for how many people actually look at the report. **could not check**
- Status: active. https://play.google.com/store/apps/details?id=com.google.android.apps.wellbeing

**2. Navigation estimates (Google Maps, and by inference Apple Maps, Waze, Amap, Baidu)**
- What it does: predicts the duration of a trip and the arrival time from measured traffic and history, which is the "how long will it take, when will I be there" job for travel.
- Adoption: Google Maps shows 10B+ downloads and 19.6M reviews on Google Play. **verified**. "Leave by" alerts and calendar travel time exist in the big platforms. **inference**
- Where it falls short: travel only. It does not include the time to get out of the door, which is the person's own routine. **inference**
- Status: active. https://play.google.com/store/apps/details?id=com.google.android.apps.maps

**3. Wearables (smartwatches and bands)**
- What it does: automatic record of sleep and exercise durations, two of the activities where self-estimates are known to be wrong. **inference** for the function.
- Adoption: 37% of US adults say they have a smartwatch (Pew, survey of 17-23 Feb 2026). **verified**
- Where it falls short: sleep and exercise only. 21% of Irish respondents stopped using a digital wearable in the past year (Deloitte). **verified**
- Status: active. https://www.pewresearch.org/chart/about-4-in-10-u-s-adults-have-a-smartwatch

**4. Focus and Pomodoro timers (Forest, Focus To-Do, Tomato ToDo in China)**
- What it does: the user starts a timed session against a task; the app keeps statistics of focused time by task or tag. Focus To-Do also takes an "Estimated Pomodoro Number" per task and reports "time distribution". **verified** (Play description). This is the closest thing to estimate-versus-actual that has mass adoption, in units of 25-minute sessions.
- Adoption: Forest 50M+ downloads / 815K reviews and Focus To-Do 10M+ / 291K on Google Play; Tomato ToDo 945,228 ratings and Forest 258,843 ratings on the China App Store; Forest 49,662 and Flora 83,175 on the US App Store. **verified**
- Where it falls short: built to hold attention during study or desk work, not to teach how long things take. Covers only sessions the user starts by hand. No finish-time prediction from the person's own record. **inference** from the descriptions read.
- Status: active. https://play.google.com/store/apps/details?id=com.superelement.pomodoro

**5. Visual day planners for "time blindness" (Structured, Tiimo, Routinery, Llama Life, Sectograph, TimeTune, Time Timer)**
- What it does: the user gives each task a planned duration and sees the day as a timeline, with countdown timers. Tiimo's AI "estimates time for you". Llama Life shows "total List Time, and the estimated finishing time". **verified** (Tiimo home page; Llama Life App Store description)
- Adoption: Structured claims 15M+ downloads and 500K+ pro users (company claim, **verified** as stated on its page); 170,401 US App Store ratings; 1M+ downloads / 33.7K reviews on Google Play. **verified**. Tiimo: "over half a million people use Tiimo" (company claim), iPhone App of the Year 2025, 23,074 US ratings; about 55% of its users identify as neurodivergent; downloads ran about 68 times baseline after the award (RevenueCat). **verified**. Routinery 18,336 US ratings; Time Timer 14,695 US ratings and 100K+ on Play; Sectograph 5M+ / 101K; TimeTune 5M+ / 94.5K; Llama Life 119 US ratings. **verified**
- Where it falls short: these record the **plan**, not what happened. The Structured and Tiimo pages I read say nothing about comparing planned with actual duration or feeding the actual back into the next estimate. **verified** absence on the pages read; **inference** that the feature is absent. Tiimo's and Goblin Tools' AI estimates are general guesses, not the person's own history. **inference**
- Status: active, growing. https://structured.app/ and https://www.tiimoapp.com/

### B. Tools that do the core job but have little adoption

**6. Sunsama (daily planner for knowledge workers)**
- What it does: planned time per task, a timer for actual time, and since 17 Jan 2024 an AI suggestion of planned time that "uses its extensive memory of your existing task and timer data". **verified**. Since 30 Nov 2026 its analytics "compares planned and actual time by day, by objective, and by task size, and there's a scatter view that shows where your estimates miss task by task". **verified**. This is the most complete answer to parts 1 and 2 that I found.
- Adoption: 540 US App Store ratings (it is mainly a web and desktop product). No user count found. **verified** for the rating count.
- Where it falls short: paid subscription for desk work (price is drawn by script on its pricing page and I could not read it). It depends on the user running a timer. In the one field study found, ten postgraduate researchers were asked to use Sunsama for two weeks; nine were analysed; "most participants did not engage with the recommended functionalities", and there was no significant change in estimates or time-management measures (Ahmetoglu thesis, Study 5). **verified**. The estimate-versus-actual comparison was requested on 1 Sep 2020 and delivered six years later. **verified**
- Status: active. https://roadmap.sunsama.com/improvements/p/compare-actual-time-vs-planned-time

**7. Amazing Marvin**
- What it does: "Track your estimation accuracy. Compare estimates vs. actual time", and a capacity meter "based on your actual pace (learns from your history)". **verified** (vendor page)
- Adoption: 133 US App Store ratings, average 4.04. **verified**
- Where it falls short: $8 a month billed yearly, 14-day trial, no free plan. **verified**. A complex power-user tool. **inference**. Manual timers.
- Status: active. https://amazingmarvin.com/features/time-estimates

**8. Super Productivity (free, open source)**
- What it does: estimate per task, time tracking, and the docs say it "emphasizes learning from the comparison between estimated and actual time". **verified**
- Adoption: 100K+ downloads / 1.9K reviews on Google Play. **verified**. GitHub stars not read (API refused).
- Where it falls short: aimed at developers and desk work; manual timers. **inference**
- Status: active (Play listing updated 18 Dec 2026). https://super-productivity.com/docs/explanation/time-estimates/

**9. Manual time trackers for work and billing (Toggl Track, Clockify, Harvest and similar)**
- What it does: start-stop timers against projects, reports of where the hours went. Some compare tracked time with a project estimate. **inference** for the estimate feature.
- Adoption: Clockify "trusted by 7M+ users in companies worldwide" (company claim); Toggl "millions trust" (company claim); on Google Play both show 1M+ downloads (26.4K and 3.14K reviews); on the US App Store Toggl Track (Legacy) has 9,639 ratings and Clockify 4,795. **verified**
- Where it falls short: sold to teams and freelancers for timesheets and billing ("track work hours across projects"). **verified**. The thesis notes that such tools "rely on continuous task-based tracking, which may not align with users' routines". **verified**. Not built for ordinary life.
- Status: active. https://clockify.me/

**10. Personal whole-day time trackers (aTimeLogger, ATracker, Simple Time Tracker, Boosted, Timery; Lyubishchev-style logs in China)**
- What it does: one tap per activity, pie charts of the day and week. Covers part 3 for all of life, and part 2 if the person tags finely enough.
- Adoption: aTimeLogger 1M+ downloads / 26.8K reviews; Boosted 1M+ / 19.9K; Simple Time Tracker 500K+ / 7.46K; ATracker 100K+ / 3.21K on Google Play. US App Store: ATracker 3,211 (free) and 721 (paid), aTimeLogger 1,149 and 320, Timery 1,143. China App Store: a Lyubishchev-method log has 660 ratings, a similar app 3,547. **verified**. Against billions of smartphone users these are small. **inference**
- Where it falls short: every change of activity needs a tap, all day, for ever. Personal accounts describe the result: "I never really ended up using the time tracking data for much"; the value was awareness, which came quickly; "too much overhead" (iter.ca). **verified**. No predicting.
- Status: active. https://play.google.com/store/apps/details?id=com.aloggers.atimeloggerapp

**11. Automatic computer trackers (RescueTime, Timing, Rize, ManicTime, ActivityWatch)**
- What it does: records apps, sites and documents with no timers; shows where computer time went. Timing now answers questions "from the time you actually tracked". ManicTime added a link to Claude, ChatGPT and Copilot in Feb 2026. **verified**
- Adoption: RescueTime claims 2 million+ users (company claim); its current iOS app has 4 ratings. Rize sells a team plan from $29.99 per person per month. ActivityWatch on Android: 10K+ downloads / 323 reviews. **verified**
- Where it falls short: computer only, mostly sold for client work. One user who went looking for zero-input tracking of everything concluded "I couldn't find anyone doing it". **verified**
- Status: active. https://www.rescuetime.com/

**12. Life Cycle (automatic life logging by location, from the makers of Sleep Cycle)**
- What it does: "automatically keeps track of your time and presents your life sorted into slices", with daily activities, places and a weekly journal. **verified**. The nearest thing to an effortless picture of where off-screen time goes.
- Adoption: 38,883 US App Store ratings, updated 23 Dec 2026. iPhone only. **verified**
- Where it falls short: it knows where you were, not what you did there; home is one slice. No task durations, no predicting. **inference**
- Status: active. https://itunes.apple.com/lookup?id=1064955217&country=us

**13. Goblin Tools Estimator, and general AI assistants**
- What it does: type an activity, get a rough duration. "It's not exact, it's just a rough guess." Free on the web; the paid iOS app has 3,097 ratings. **verified**. Any chatbot can do the same. **inference**
- Where it falls short: a general guess about the task, not a record of this person. It cannot say how long it took you last time.
- Status: active. https://goblin.tools/Estimator

**14. FogBugz Evidence-Based Scheduling**
- What it does: "a statistical algorithm that produces ship date probability distributions based on historical timesheet data". **verified**. The classic working example of predicting from one's own estimate history.
- Adoption: not found. Hacker News posts about it drew 36 points in 2007 and single digits since. **verified**
- Where it falls short: software teams only, inside a bug tracker that Fog Creek sold in 2018 and IgniteTech now maintains. **verified**
- Status: active but marginal. https://ignitetech.com/softwarelibrary/fogbugz

### C. Features inside the large platforms, as of late 2026

- **Google Calendar Time Insights**: shows time in meetings. Launched Sept 2021 for paid Workspace editions from Business Standard up, on a computer only. **verified** (2021 notice). I did not find a consumer version. **inference** that it is unchanged.
- **Gemini Personal Intelligence**: free to US users from 29 Jun 2026; draws on Gmail, Calendar, Maps, Photos to personalise answers. **verified**. Nothing in the article about measuring how long things take.
- **Apple iOS 27**: natural-language entry for Reminders and Calendar, Siri with personal context. **verified**. In the two feature lists I searched (9to5Mac's Apple Intelligence list and MacRumors' 50 features) I found no duration estimate, no estimate-versus-actual and no change to Screen Time. **verified** for those two pages only.
- **ChatGPT Computer History** (reported 18 Aug 2026): opt-in, Mac app only, not yet in the European Economic Area; keeps a timeline of computer activity; the demo has it "summarize what the computer user did in the morning". **verified**. This is the first general assistant with a passive record of time, but for the computer only and not yet aimed at time use.
- **Microsoft**: Viva Insights personal insights exists for work accounts (**reported**, search listing). Microsoft retired the admin chart of its active users in Nov 2026 (**verified**), which says nothing about use but suggests little attention.
- **Samsung, WeChat, Alipay**: one search each found nothing relevant. Not a thorough check.
- **Research time-diary apps** (MOTUS for European statistical offices, light diaries from the Centre for Time Use Research): **reported** from search listings only. They are survey instruments, not products offered to the public.

## What people do without software

- **Nothing systematic.** Most people rely on memory, which is the source of the error. **inference**
- **Clocks and timers.** Standard advice for time blindness: "Put clocks everywhere", set a timer for 15 minutes at a time, use a Pomodoro app (Understood.org). **verified**. Every phone has a stopwatch. Cheap, common, and good for feeling time pass; it leaves no record.
- **A one-week paper or spreadsheet log.** Laura Vanderkam's free "168 Hours" sheets (PDF, Excel, Google Sheets, in 15 or 30 minute blocks): "checking in 3-4 times a day is sufficient, with each check-in taking about a minute", kept for one week. **verified**. This is cheap and good enough for a one-off picture of where time goes. How many people do it: not found.
- **A spreadsheet of estimate against actual.** In the UCL thesis, early-career researchers already used task breakdown and manual time tracking to plan better (Study 2), and a four-week researcher-made spreadsheet tracker, filled in at natural break points, kept the habit going better than Sunsama's start-stop timer (Study 6). Participants reported more awareness and some corrected both under- and over-estimates. No control group. **verified**
- **Rules of thumb**: pad the estimate, double it, ask someone else, set an early deadline. **inference**. Common and free; how well they work for an individual is not measured.

Judgement: for the "seeing" part, a one-week paper log is a cheap and adequate workaround for anyone motivated enough to do it. For the "predicting" and "remembering" parts there is no cheap workaround that people sustain.

## Abandoned attempts and why they died

- **Moves** (automatic activity and place diary): Facebook shut it in July 2018 for "low usage", at about 13 million installs. **verified**. Big by this category's standards, small for its owner.
- **Rewind** (recorded everything seen and heard on a Mac): capture disabled 19 Dec 2025 after Meta bought its parent Limitless. Killed by acquisition, not by lack of interest. **verified**
- **Clockwise** (calendar focus-time tool, a neighbour of this need): product ended 27 Mar 2026 when the team joined Salesforce. **verified**
- **TimeBoxer: Plan vs Actual Time** (small iOS app that did exactly the estimate-versus-actual job): listed in search results, but its App Store pages now return 404 in two storefronts. Reason unknown. **verified** 404, **reported** existence.
- **ADHD Timer: End Time Blindness** (released 29 Apr 2026, promises to show "how badly you misjudge" time): 1 rating. Alive, unnoticed. **verified**
- **EARLY, formerly Timeular** (physical tracking die plus app): iOS app has 149 ratings and was last updated 29 Apr 2025. Possibly stalled; not confirmed dead. **verified** for the numbers.
- **FogBugz**: sold by its makers in 2018; evidence-based scheduling never spread beyond it. **verified**
- **Individual trackers**: the pattern in personal accounts and in research is the same. Collecting is a burden, awareness arrives early, the data then goes unused. Epstein and colleagues (CHI 2016) surveyed 193 people who had stopped tracking activity, finances or location and found six reasons for stopping; 49% had used more than one tool. **verified** (abstract and method). The Sunsama field study failed on engagement, not on the idea. **verified**

## Signs of demand

- Sunsama's request "Compare actual time vs planned time": 401 votes, open from 2020 to 2026. Comments: "I NEED this. My under-estimation is chronic and needs some tough love"; "I haven't found any app that does this". **verified**
- A time-blindness planner won Apple's iPhone App of the Year for 2025 (Tiimo), and its rival Structured has 170,401 US ratings. The pain of misjudging time is real and people pay for help with it. **verified**
- Focus timers have very large followings (Forest 50M+ Play downloads; Tomato ToDo 945,228 China ratings). People will start a timer when the reward is immediate. **verified**
- About half of US adults think they spend too much time on their phones and 45% tried to cut back in a year. **verified**
- New small apps for time blindness keep appearing in 2026 (Focusmo, DayZen, ADHD Timer). **verified** (Hacker News listings, App Store)
- Amazing Marvin sells on the line "You never learn how long things actually take for you". **verified** (vendor copy)
- **Weak signals too**: Hacker News launches of such tools drew 1 to 17 points; evidence-based scheduling has had almost no discussion since 2009; I found no independent survey of how many people track their time; dedicated trackers sit in the low millions of downloads after fifteen years. **verified** for the counts.

## The strongest case that the need is already met

Wherever a device can observe the activity, the record is automatic, free and close to universal. Phone time is logged by default on Android (10B+ installs) and built into iOS. Travel time is predicted to the minute by map apps with billions of installs. Sleep and exercise are logged for the 37% of US adults with a smartwatch. For the rest, every phone has a stopwatch, a free one-week spreadsheet takes about four minutes a day, and several products (Sunsama, Amazing Marvin, the free Super Productivity) now do the full estimate-versus-actual loop, with Sunsama predicting from the person's own history since 2024 and showing the misses since November 2026. AI assistants give a base-rate estimate for any task for free, and ChatGPT began keeping an activity timeline on the Mac in August 2026. That the dedicated tools stay small may simply mean that most people do not want this enough: Moves closed for low usage at 13 million installs, long-term trackers say they never used their data, and the harm from misjudging time has not been measured. People get by with padding, deadlines and habit.

## The strongest case that it is not

The widely used tools cover the parts of life that a device can see: screens, roads, sleep, workouts. The need is mostly about the parts it cannot: getting ready, housework, care, errands, writing the report. For those, the mass-market planners (Structured, Tiimo, TickTick, Todoist) hold a planned duration and never learn the real one, and the AI estimators guess about the task in general, not about this person. The products that do close the loop are paid tools for knowledge workers with a few hundred App Store ratings, and all of them depend on the user starting and stopping a timer, which is the step people do not keep up: in the only field test found, most participants did not use the tracking at all and their estimates did not change. An independent review of 47 task apps (UCL thesis, completed before Sunsama's November 2026 analytics) found native time tracking in 23%, time analytics in 26% (mostly for teams), no default way to see the spread of past durations for similar tasks (custom charts existed in 17%, in team tools, and did not effectively serve that purpose), and concluded that features for planning accuracy were "largely absent or burdensome to use". **verified** A feature request for exactly this drew 401 votes and waited six years. So the core of the need, a personal and effortless record that turns into a realistic "you will finish at about", is not in the hands of ordinary people.

## Verdict

**Partly met by widely used tools.**

- Part 3 (seeing where time goes) is met for screens, travel, sleep and exercise by tools that hundreds of millions to billions already have, and can be met for a single week by a paper log.
- Part 1 for travel is met by map apps.
- Parts 1 and 2 for a person's own tasks and routines exist in products (Sunsama, Amazing Marvin, Super Productivity, FogBugz) but with little adoption, at a cost in money or effort that ordinary people do not pay, and with one small field test showing people do not keep up the tracking. On this part the honest label would be "exists but with little adoption".
- Whether the small adoption reflects a hard-to-use solution or weak demand is not settled by the evidence. Both readings fit. That uncertainty is the main risk for any new build.

What a new attempt would have to do differently: capture actual durations of off-screen tasks and routines with no start-stop timer (passively, or with one confirmation at a natural break), and give the personal answer ("last three times this took 50 to 70 minutes; you will finish about 4:40") at the moment of planning, inside something people already use. Anything that asks for continuous manual logging repeats the attempts that already failed.

## What I could not check

- Reddit threads (blocked), so problem-side complaints come from a product forum, blogs and one thesis, not from the largest public forum.
- Product Hunt and Indie Hackers (blocked).
- GitHub stars and last commits for ActivityWatch, Super Productivity, Simple Time Tracker, Dayflow, screenpipe (API refused).
- How many people open their Screen Time or Digital Wellbeing report, and how many people use any time tracker. I found only vendor claims and download bands.
- User counts and prices for Sunsama, Motion, Reclaim, Akiflow. Whether Motion, Reclaim, Akiflow, TickTick, Todoist, Structured and Tiimo compare planned with actual time: I read their listings, not their full documentation.
- Arc, Gyroscope and Google Timeline as they stand in 2026; whether Smarter Time and RescueTime's Android app still exist.
- Samsung, WeChat and Alipay features beyond one search each. Microsoft Copilot and Viva personal insights beyond one admin notice.
- Whether Google Calendar Time Insights has changed since its 2021 notice.
- Research time-diary apps (MOTUS, Centre for Time Use Research, Daynamica): seen in search listings, not opened.
- Any evidence from low-income countries. None found.
- Whether showing people their actual durations improves their predictions at scale. The evidence found is one study of nine people (no effect, low use) and one uncontrolled four-week study (self-reported benefit).
- Why TimeBoxer disappeared.
- The Epstein et al. list of six reasons in detail (the page asked for a captcha on the second request; only the abstract and method were read).

## Sources

Opened in this session (all 2026-12-25):

- Pew Research Center, "About half of Americans say they spend too much time on their smartphone", 1 Sep 2026. https://www.pewresearch.org/short-reads/2026/09/01/about-half-of-americans-say-they-spend-too-much-time-on-their-smartphone/
- Pew Research Center, "About 4 in 10 U.S. adults have a smartwatch", 17 Jun 2026. https://www.pewresearch.org/chart/about-4-in-10-u-s-adults-have-a-smartwatch
- Deloitte Ireland, "70% spend too much time on phones". https://www.deloitte.com/ie/en/about/press-room/ireland-sets-screen-time-limits.html
- Ahmetoglu, Y., "Debiasing Optimistic Planning in Knowledge Work: A Human-Centered Approach", PhD thesis, UCL, submitted 30 Sep 2025. https://discovery.ucl.ac.uk/10217723/9/Ahmetoglu_10217723_Thesis_sig_removed.pdf
- Epstein et al., "Beyond Abandonment to Next Steps", CHI 2016. https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074/
- Sunsama changelog, "AI planned time and #channel recommendations", 17 Jan 2024. https://roadmap.sunsama.com/changelog/ai-planned-time-and-channel-recommendations
- Sunsama roadmap, "Compare actual time vs planned time". https://roadmap.sunsama.com/improvements/p/compare-actual-time-vs-planned-time
- Sunsama pricing (prices not readable). https://www.sunsama.com/pricing
- Amazing Marvin, time estimates feature and pricing. https://amazingmarvin.com/features/time-estimates and https://amazingmarvin.com/pricing
- Super Productivity docs, "Time Estimates". https://super-productivity.com/docs/explanation/time-estimates/
- Tiimo home page. https://www.tiimoapp.com/
- RevenueCat blog on Tiimo after App of the Year, 9 Dec 2026. https://www.revenuecat.com/blog/growth/tiimo-app-of-the-year
- Structured home page. https://structured.app/
- Goblin Tools Estimator and About. https://goblin.tools/Estimator and https://goblin.tools/About
- IgniteTech, FogBugz. https://ignitetech.com/softwarelibrary/fogbugz
- Wikipedia, FogBugz. https://en.wikipedia.org/wiki/FogBugz
- Google Workspace Updates, Time Insights in Calendar, Aug 2021. https://workspaceupdates.googleblog.com/2021/08/better-understand-how-youre-spending.html
- 9to5Google, Personal Intelligence free rollout, 29 Jun 2026. https://9to5google.com/2026/06/29/gemini-personal-intelligence-free/
- 9to5Mac, Apple Intelligence features in iOS 27, 8 Dec 2026. https://9to5mac.com/2026/12/08/apple-intelligence-has-20-brand-new-features-in-ios-27-heres-the-full-list
- MacRumors, 50 new things in iOS 27, 15 Sep 2026. https://www.macrumors.com/2026/09/15/50-new-things-iphone-can-do-ios-27/
- PCWorld, ChatGPT Computer History, 18 Aug 2026. https://www.pcworld.com/article/3214858/chatgpt-newest-feature-is-like-windows-recall-without-screenshots.html
- ManicTime blog, AI link, Feb 2026. https://blog.manictime.com/articles/2026-feb/ai-automatic-time-tracking-manictime-mcp/
- Microsoft 365 Message Center archive, MC1546411. https://mc.merill.net/message/MC1546411
- Toggl https://toggl.com/track/ ; Clockify https://clockify.me/ ; RescueTime https://www.rescuetime.com/ ; Rize https://rize.io/ ; Timing https://timingapp.com/
- Clockwise closing notice. https://www.getclockwise.com/
- 9to5Mac, Rewind shutting down, 5 Dec 2025. https://9to5mac.com/2025/12/05/rewind-limitless-meta-acquisition/
- TechCrunch, Facebook shuts Moves, 2 Jul 2018. https://techcrunch.com/2018/07/02/facebook-is-shutting-down-hello-moves-and-the-anonymous-teen-app-tbh-due-to-low-usage
- iter.ca, "Tracking all my time, a retrospective". https://iter.ca/post/tt-retro/
- DEV Community, "I Wanted Zero-Input Time Tracking". https://dev.to/tielec-takashi/i-wanted-zero-input-time-tracking-heres-what-i-learned-3cmd
- Understood.org, "ADHD and Time Blindness". https://www.understood.org/en/articles/adhd-time-blindness
- Laura Vanderkam, "Manage Your Time". https://lauravanderkam.com/manage-your-time/
- Hacker News search, six queries. https://hn.algolia.com/api/v1/search?query=evidence+based+scheduling&tags=story&hitsPerPage=8
- Apple lookup service, about 27 queries, for example https://itunes.apple.com/search?term=Tiimo&entity=software&country=us&limit=3 and https://itunes.apple.com/lookup?id=1450486923,6454469750,1064955217,1499198946,1480220328&country=us
- Google Play, 22 app pages, for example https://play.google.com/store/apps/details?id=com.superelement.pomodoro&hl=en&gl=US

88 sources were entered in the project reading log.
