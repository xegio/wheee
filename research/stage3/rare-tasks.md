# Stage 3 check: Doing a rarely done task without relearning it

Research date: 25 December 2026. One agent, about 20 minutes, 52 sources opened and read.
Evidence tags: **[verified]** = I opened the source in this session and it states this; **[reported]** = a secondary source says so; **[inference]** = my reasoning or unchecked background knowledge.

## The need

People need to do a task that comes round rarely (once a year, once a season, every few years) without working it out from the beginning each time: to know how they did it last time, what they needed, how long it took, whom they used, what they would do differently, and when to start. Examples: the yearly tax return; preparing a home, vehicle or garden for winter or summer; hosting a festival or holiday meal; preparing for a trip; yearly school enrolment; a benefit renewal; servicing a boiler; an annual report at work; seasonal jobs on a small farm.

To judge whether it is met, I split it into five jobs, because different things meet different parts:

1. **Remember it is due, and when to start** (lead time).
2. **Retrieve the facts of last time** (what was bought, who was used, what it cost, how long it took).
3. **Retrieve the procedure as I did it** (my house, my forms, my car - not the generic how-to).
4. **Retrieve the lessons** ("what I would do differently").
5. **Re-acquire the generic skill** (how this kind of task is done at all).

## Search log (all on 25 December 2026)

Tools: WebSearch (about 35 queries); WebFetch for the first 7 pages until the shared session allowance ran out, then `curl` + bs4 for about 60 pages; Apple iTunes lookup/search API for US App Store rating counts; Google Play listing pages for download bands; Hacker News Algolia comment search.

Problem-side queries (examples): "how do you keep track of how you did annual tasks once a year notes for next year"; "is there an app for tasks you only do once a year remember how I did it last time"; "note to self taxes next year every year I forget how I did it last year"; "every year I forget / every year I have to relearn / I always forget how I did it last year"; "notes for next year / note to future self recurring calendar event"; "Christmas notebook notes for next year holiday hosting debrief"; "how do you track the irregular maintenance of life"; HN comment search for "once a year" + "forget how" (3 hits in total), "once a year notes for next year forgot how" (0 hits), "every year relearn taxes" (0 hits).

Solution-side names searched (more than eight): personal SOP / standard operating procedures for home life; personal runbook; household binder / home management binder; home manual / house manual / owner's manual for the home; "notes to next time"; holiday debrief; garden journal; home maintenance log / tracker; "last time" tracker; recurring checklist app; life admin app / family assistant; Notion life OS / home management template; personal wiki / second brain.

Named products checked: HomeZada, Centriq, BrightNest, HomeBinder, Dib, Oply, Homer, Hippo Home, Thumbtack, Tody, Sweepy, Todoist, TickTick, Things, Microsoft To Do, Google Tasks, Remember The Milk, OmniFocus, Gardenize, Planter, Drivvo, Fuelly/aCar, PackPoint, Packr, Christmas gift list apps, FutureMe, Day One, Apple Journal, Notion, Obsidian, Process Street/Manifestly/Checkli (via a secondary source), Yohana, Ollie, and the small "last time" trackers (Sometime, Relog, Wheneri, When The Last Time, LastWhen, Dueful, Timestamp, SinceWhen).

Large platforms checked for 2025-2026 changes: Google (Gemini Personal Intelligence: January, March, April and August 2026 posts), OpenAI (ChatGPT memory, June 2026), Apple (Siri AI, September 2026; iOS 27 feature list, December 2026), Todoist help (updated 10 December 2026), TurboTax help, IRS filing statistics.

Academic: searched personal information management and HCI literature for infrequent, seasonal or annual household tasks; opened one relevant CSCW paper page.

Blocked or failed (details under "What I could not check"): Reddit, GitHub, Etsy, Amazon, Product Hunt product pages, Indie Hackers, Android Authority, Apartment Therapy, Tax Policy Center, OECD, Springer.

## What exists

### A. General tools that almost everyone already has

**1. Calendar with a yearly recurring event and notes in the event (Google Calendar, Apple Calendar, Outlook)**
- For this need: does job 1 fully; holds jobs 2-4 only if the person types them into the event.
- Adoption: universal on phones [inference]. Google Calendar alone has 133,326 US App Store ratings [verified, iTunes API, 25 Dec 2026]. The practice of putting "how" notes in the event is recommended by writers: Seth Godin, August 2026: "create a recurring event in your calendar. Also mention where you store the extra filters, and include a link on where to buy more of them" [verified]. Laura Vanderkam puts a November reminder on her calendar about holiday card quantities [verified].
- Falls short: nothing prompts the person to write the note when the task is finished; a recurring event shares one description, so there is no per-year log [inference]. No figure found on how many people do this.
- Status: active. https://seths.blog/2026/08/replace-the-filters/

**2. A notes file ("Notes to next time") in Apple Notes, Google Keep, OneNote, Evernote, a Google Doc**
- For this need: can do jobs 2, 3 and 4 completely and at no cost. Vanderkam (30 January 2026): "create a universal 'Notes to Next Time' file about anything you might do repeatedly but rarely" [verified]. A reader: "My husband and I log these in a shared Apple Notes folder so we can both reflect on them" [verified]. Remember The Milk's blog describes writing reflection notes in Evernote a day or two after an event and setting a task "due 11 months from the event with a link to the Evernote note" [verified].
- Adoption: the apps are universal (OneNote 1,077,887 US App Store ratings; Google Keep 29,059; Apple Notes preinstalled) [verified counts, iTunes API]. How many people keep such a file: **not found**; the only evidence is anecdote (17 comments on the Vanderkam post, several saying they only just started) [verified].
- Falls short: depends on writing at the moment of finishing, and on remembering the note exists a year later. Readers on the same post: "You think you'll remember....but I don't"; "I wish I'd started this years ago" [verified]. A Remember The Milk forum user who paid to keep history wrote that they "suspect I will never go back to review notes" [verified, 2017].
- Status: active. https://vanderhacks.substack.com/p/write-notes-to-next-time

**3. To-do apps with recurring tasks (Todoist, TickTick, Microsoft To Do, Google Tasks, Things, Apple Reminders, Remember The Milk, OmniFocus)**
- For this need: job 1. Todoist logs each completion: "every completion is logged in Reporting, and you can see when you completed each occurrence" [verified, help page updated 10 Dec 2026]. One blogger uses Remember The Milk for yearly jobs "for things happening rarely enough that its important for the app to remind me" [verified, 2021].
- Adoption: Todoist 50M+ Android downloads and 131,954 US App Store ratings; TickTick 10M+ and 47,705; Microsoft To Do 272,184 ratings; Google Tasks 109,208; Things 3 28,230 [verified, Google Play pages and iTunes API, 25 Dec 2026].
- Falls short on jobs 2-4: the unit is a task with a date, not a round of a procedure with its own notes. Documented complaints: OmniFocus forum, 2017 - a user logging pool-filter pressure readings found "the new notes are not copied to the newly created future task" [verified]; Remember The Milk forum, 2017 - several users reported that notes on repeating tasks disappeared when the task was completed, and one that note timestamps are overwritten on each completion [verified]. A June 2026 podcast page (AI-generated, so weak) says consumer to-do apps have "no concept of process completion" and that process tools such as Process Street are "priced per seat and designed for compliance departments" [reported].
- Status: active.

**4. The archive people already have: email, photos, bank statements, order history**
- For this need: job 2 for anything that left a trace (who was booked, what was ordered, what it cost, photos of last year's table or of the car loaded for the trip). This is the default way people answer "what did I do last year" [inference].
- Adoption: universal [inference].
- Falls short: holds nothing on the procedure or the lessons; the person has to think of searching and know what to search for [inference]. Vanderkam: a food app "shows past orders but not whether she liked them" [verified].

**5. AI assistants that can read the person's own data (the main change in 2026)**
- **Google Gemini "Personal Intelligence"**: launched 14 January 2026 as a US beta for paying subscribers, connecting Gmail, Photos, YouTube and Search, off by default [verified]. From 17 March 2026 "available in the U.S. for free-tier users" in AI Mode and rolling out in the Gemini app and Chrome, personal accounts only [verified]. From 14 April 2026 worldwide "excluding the EEA, Switzerland, and the UK", subscribers first and free users "over the next few weeks"; by then it covered Gmail, Calendar, Drive, Photos, YouTube, Search, Maps [verified, 9to5Google and Thurrott]. Google's own examples are close to this need: finding "a specific brand of sneakers you previously purchased", planning "based on your hotel confirmations and past travel memories", pulling a tyre size and number plate from Photos and Gmail while standing in the shop [verified]. Google announced on 11 August 2026 that the Gemini app had passed 1 billion monthly users [verified, Google blog]. I did not confirm that the worldwide free-tier rollout was completed.
- **ChatGPT memory**: saved memories since April 2024, reference to past chats since April 2025, a new memory system from 4 June 2026 for Plus and Pro in the US, "Free and Go users over the coming weeks"; OpenAI speaks of "hundreds of millions of users and multi-year time horizons" [verified]. 900 million weekly users in February 2026 [verified, TechCrunch]; 1 billion monthly in June 2026 [reported, TechCrunch and The Next Web]. If someone did last year's task with ChatGPT, the conversation is still there [inference].
- **Apple Siri AI**: released 14 September 2026 with iOS 27, in beta, English first; "draws on personal context understanding to help users find what they need in the moment across messages, emails, photos, and more" [verified, Apple]; listed as covering "Messages, Mail, Calendar, Notes, Reminders" [verified, 9to5Mac]; it must be switched on in Settings and has a waitlist [verified, The Next Web].
- Any of these also does job 5 (explaining the generic procedure) on demand [inference].
- Falls short: (i) they can only retrieve what was recorded somewhere - a lesson never written down is not in Gmail; (ii) opt-in, and the share of users who have connected their data is not published [verified that it is opt-in; share not found]; (iii) Gemini's version was not available in the EEA, Switzerland or the UK as of April 2026 [verified]; later status not checked; (iv) OpenAI itself says saved memories "tend to go stale over time and eventually become incorrect or irrelevant" [verified]; (v) I found no test of how well any of them answers "how did I do this last year".
- Status: active and expanding. https://blog.google/products-and-platforms/products/search/personal-intelligence-expansion/ ; https://openai.com/index/chatgpt-memory-dreaming ; https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/

### B. Things that meet the need for one kind of task

**6. Tax software that carries last year forward, and paid preparers (US)**
- TurboTax: "Sign in with the same user ID you used last year and we'll transfer your information over" [verified]. Intuit, 2014: returning customers "are often already about a third of the way done with their tax return before they even start" [verified, company claim].
- Adoption: of 165,824,000 US individual returns received in 2025, 87,855,000 were e-filed by tax professionals (53%) and 67,056,000 were self-prepared e-files (40%) [verified, IRS, week ending 26 Dec 2025; percentages are my arithmetic]. So for most US filers the preparer or the software holds "how it was done last year".
- Falls short: the remaining work is finding this year's documents and recalling what changed [inference]. In many other countries the tax office pre-fills the return, which removes the task for most people [inference; the two sources I tried were blocked].
- Status: active. https://www.irs.gov/newsroom/filing-season-statistics-for-week-ending-dec-26-2025

**7. Home management apps (HomeZada, Homer, Oply, Dib, Hippo Home, Thumbtack, many small ones)**
- For this need: maintenance schedules with reminders, a home inventory, a log of work done; HomeZada added an AI chat that "integrates with maintenance tasks to offer step-by-step instructions" and "remembers previous questions and answers" [verified, HousingWire].
- Adoption is very small for the dedicated ones: HomeZada (founded 2012) - Android "10K+" downloads, 56 reviews, 2.3 stars, last updated 4 March 2024; 2 ratings on the US App Store [verified]. Homer - 50K+ Android downloads, 175 App Store ratings. Oply - 1K+ Android downloads, 61 App Store ratings. Dib - 4 ratings, not updated since release in December 2025. "HomeBinder Home Manager" - 2 ratings (I could not confirm this is the HomeBinder service named in the brief). HomeBeacon 23, HomeLedger 17, HomePing 0. Hippo Home (an insurer's app) 1,599 [all verified, 25 Dec 2026]. Thumbtack is large (489,290 App Store ratings, 5M+ Android downloads) but is a marketplace for hiring tradespeople; use of its home-plan feature is not published [verified counts; inference on the rest].
- Falls short: they need a long set-up, hold generic schedules more than "how I did it in this house", and almost nobody uses them [inference from the counts]. HomeZada's Android rating of 2.3 suggests the experience is poor [verified number].
- Status: mostly active, tiny. https://play.google.com/store/apps/details?id=com.homezada.mobile

**8. Cleaning and chore schedulers (Tody, Sweepy, FlyLady)**
- For this need: interval-based reminders, including long intervals. They record when, not how.
- Adoption: Tody 1M+ Android downloads and 11,059 App Store ratings; Sweepy 1M+ and 10,881; FlyLady 23,733 ratings [verified].
- Falls short: aimed at weekly and monthly cleaning; no notes per round [inference].

**9. "When did I last do it" trackers**
- For this need: log an event and see the gap since last time (part of job 2).
- Adoption: negligible. Wheneri 105 ratings (released March 2026), Sometime 76, Relog 49 (not updated since July 2024), When The Last Time 25, Timestamp 3, LastWhen 0, Dueful 0; three older ones ("Did? Do! Done.", "Last Time - Memory Help", "Again") returned no US listing in the lookup on the day, so they may have been withdrawn [verified that the lookup was empty; the reason is not known].
- Falls short: when, not how; and seven years of such apps have not found an audience [inference].

**10. Vehicle logs (Drivvo, Fuelly/aCar)**
- For this need: service history and reminders by mileage or date; garages and the car itself also remind [inference for the latter].
- Adoption: Drivvo 5M+ Android downloads, 117K reviews; aCar 1M+; Fuelly 29,892 App Store ratings (iOS app not updated since June 2024) [verified].
- Falls short: one domain only.

**11. Garden journals (Gardenize, Planter, paper)**
- For this need: what was planted where and when, year on year. A blogger has kept a paper 10-year gardener's journal since 2001 and can read "that same day, all the way back to 2001, all on the same page" [verified].
- Adoption: Planter 500K+ Android downloads; Gardenize 100K+ (Android app not updated since October 2024) [verified]. Same blogger: "Many gardeners don't embrace garden journaling" [verified, opinion]. No survey figure found.
- Falls short: one domain; small numbers next to the number of gardeners [inference].

**12. Packing and gift-list apps (PackPoint, Packr, Christmas Gift List apps)**
- For this need: a reusable list that survives to next time.
- Adoption: PackPoint 1M+ Android downloads and 2,516 App Store ratings; Packr 7,186; Christmas Gift List Tracker 28,436; The Christmas Gift List 6,374; an Android Christmas Gift List app 1M+ [verified].
- Falls short: lists only - no timings, lessons or people.

**13. Journals with "on this day" (Day One, Apple Journal, five-year paper diaries, photo memories)**
- For this need: resurfaces what happened a year ago. Adoption: Apple Journal 356,963 ratings, Day One 119,456 [verified].
- Falls short: a reader on the Vanderkam post: "my five year journal [is] good for seeing when something was on my mind in the past but those more hard-won life lessons are harder to keep top of mind" [verified].

**14. Notion, Obsidian and "home manual" templates; process tools**
- For this need: can be built into exactly the right thing. Notion's marketplace has a "Top 10 Free Home Management Templates" collection that names "Maintenance Logs" as a component [verified]. Notion has 10M+ Android downloads [verified]; how many people use a home-manual template: not found.
- Falls short: hours of set-up, and the person must still write the notes [inference]. Process Street, Manifestly, Tango and Scribe are sold to businesses [reported, weak source].

**15. FutureMe (letters to a future self)**
- For this need: could deliver a note on a chosen date. iOS app has 141 ratings at 2.7 stars [verified]. Not built for procedures and I found nobody using it this way.

## What people do without software

- **A notebook kept with the task.** A family's Thanksgiving notebook, started in 1984, records guests, seating, menus, when the bird goes in, and debrief notes such as "more mashed potatoes and rutabagas next year"; "It surely reminded us of what worked and didn't work from year to year" [verified, Food52]. Christmas and holiday "debriefs" are a small genre of advice posts [verified: Life As Mom 2023, several others seen in results].
- **A note left where the future self will trip over it.** A quilter leaves a note "in the top of the container"; a professor writes next-time notes in red "directly on the most recent syllabus" because that is the first thing she will open; cooks annotate the recipe [verified, Vanderkam comments]. Paint type "on the back of the switchplates" [verified, Seth Godin]. Wire positions written inside an appliance with a marker [verified, Permies forum].
- **A household binder or "owner's manual" for the house.** Printable binder kits are sold; one seller calls binders "inexpensive and quick to assemble" [verified]. A homesteader is "making an owner's manual for my house and life" because "we may get spacey and forget what we knew last year" [verified]. Sales figures: not obtained (Etsy and Amazon refused my requests).
- **Asking someone.** 36% of US homeowners turn to family and friends for maintenance advice [verified; Hippo, a company survey, 2024].
- **Paying someone who remembers.** 53% of US tax returns go through a professional [verified, IRS]. 87% of homeowners had an issue in the past year that needed a professional [verified; American Home Shield, company survey, November 2024, n=993].
- **Working it out again each time** (search, video, now an AI assistant), and accepting the cost. A Hacker News commenter on resetting an oven clock: "Instructions for resetting the clock are just not worth remembering, as it only happens once a year or so" - he presses buttons until it works [verified, 2023].

How common and how good: the notebook and the note-in-place are very good for the people who do them, and free. How many people do them is **not measured anywhere I could find**. The weak point is the same in every account: the note has to be written at the end of the task, when the person is tired of it, and has to be found a year later.

## Abandoned attempts and why they died

- **BrightNest** (home maintenance planner, launched 2012): 120,000 monthly active users when Angie's List bought it in August 2013 for $2.65 million in cash; the buyer wanted its "content delivery and member engagement tools" because its own use was "episodic" [verified, TechCrunch]. It was absorbed; I found no source for the date or reason the standalone product ended.
- **Centriq** (home manuals and records; a feature let users "add your own video notes ... recording a short clip of exactly how to restart the master pilot on the stove" [verified, This Old House] - the closest thing I found to capturing "how I do it here"): on 25 December 2026 its App Store id returns nothing, its Google Play page returns 404 and its help-centre collection returns 404 [verified]. Reason not found.
- **Yohana** (Panasonic; a subscription service where staff took on household tasks; US launch 2021): closed on 30 January 2026 after a "comprehensive assessment of the business environment" [verified, ChannelNews].
- **Ollie** (family AI assistant connected to email and calendar; raised $7.5 million): closed 6 November 2026. Founder: "With Muse, Instinct, and others entering the space, it became harder to stand out, grow, and raise the capital we needed" [verified, TechCrunch].
- **Stale or tiny**: HomeZada Android (last update March 2024, 10K+ downloads after 14 years), Relog (July 2024), Gardenize Android (October 2024), Fuelly iOS (June 2024) [verified].
- **Why, as far as the evidence goes** [inference]: (1) the rarity of the task starves the product - an app opened once a year is forgotten, and the company may not survive between uses; (2) the dedicated apps ask for a lot of data entry before giving anything back; (3) people will not pay much for it; (4) from 2025 the general assistants took the ground (Ollie's founder says so directly).

## Signs of demand

- Vanderkam's "Write notes to next time" (January 2026) drew readers describing home-made systems and regret at not having one: "I've been repeating the same mistakes with family trips because I never wrote down which hotels..." [verified].
- Thumbtack survey of more than 1,700 homeowners (page updated May 2022; a company survey that supports its own product): 64% "would feel better prepared with a personalized owners manual for their home" (79% of new homeowners); 68% feel "overwhelmed, confused or stressed" about maintenance [verified].
- A new homeowner's "52-Week Home Checklist", begun as a personal Google Doc, went viral and became a paid journal and logbook with places "to log key details for future reference" [verified, Yahoo/BuzzFeed].
- A Product Hunt thread (spring 2026, 115 views, 9 replies) started by the maker of a tracker; the repliers use calendars, a notes app, emails to themselves, and one a maintenance calendar plus AI-written briefs for tasks that need context [verified, read through a summarising fetch, so the wording is not theirs].
- Hacker News, 2023: "If there was a ... tool ... that allows you to define checklists and then have multiple 'instantiations' of them to produce some form of paper trail of the execution that would be great!" [verified].
- Forum complaints about losing notes on recurring tasks (OmniFocus and Remember The Milk, both 2017) [verified].
- At least six new small apps in this space were released in 2026 (Wheneri, LastWhen, Dueful, HomeBinder Home Manager, Home Binder: Important Records, HomePing) [verified from App Store release dates]; makers see a gap, but the best of them has 105 ratings.
- A CSCW 2020 study of ten families found they "struggle to organize, store, retrieve, and share information" and speaks of "numerous challenges and unmet needs" [verified, abstract] - about household information in general, not rare procedures.
- **Against**: searching by the complaint itself found little. Hacker News comment search for "once a year" with "forget how" returned 3 hits in the whole archive, and one of them says the task is "not worth remembering" [verified]. I found advice posts, not crowds asking for a product. Free dedicated apps exist and are ignored. I found no study measuring time lost to relearning household tasks, which matches the earlier research.

## The strongest case that the need is already met

Everything needed is free and already on every phone. A yearly calendar event tells you when to start; a notes file or a line in the event holds what you did and what to change; your mail, photos and bank statements hold who you used and what it cost. People who bother get excellent results with a paper notebook (one family, more than 30 years). For the largest single example, the tax return, the memory is held for you: 53% of US filers use a professional and the main software transfers last year's return automatically. In 2026 the last hard part, retrieval, was taken on by products with about a billion users each: Gemini can read Gmail, Photos, Calendar and Drive (free in the US since March 2026, and announced for free users in most of the world from April), Siri AI reads Messages, Mail, Notes and Reminders, and ChatGPT remembers past conversations. Anyone can now ask "what did I order for the boiler service last year and who came" and expect an answer, and can ask the same assistant how to do the job. Meanwhile every dedicated product for this has failed to attract users, and direct complaints are scarce, which suggests people do not feel a gap they would change behaviour for: for a task done once a year, relearning for twenty minutes is often cheaper than keeping a system.

## The strongest case that it is not

What exists remembers **that** and **when**, and now **what was bought and from whom**. Nothing in wide use remembers **how I did it and what I would change**, unless the person wrote it down at the end, unprompted, and most accounts say they did not ("You think you'll remember....but I don't"). The widely used task apps treat a yearly job as a date that rolls forward, and users who try to keep notes on it report losing them. The assistants can only retrieve what left a trace: the order confirmation is in Gmail, the fact that the job took two weekends and the second ladder was too short is nowhere. They are opt-in, the personal-data features were under a year old at the time of writing, Google's was not offered in the EU or UK as of April 2026, Apple's is a waitlisted English-first beta, and I found no evidence on how well any of them handles year-old tasks. The purpose-built products that do try to hold the procedure have almost no users (HomeZada: 10K+ Android downloads in 14 years; the "last time" trackers: 0 to 105 ratings). A company survey reports 64% of homeowners wanting a personal owner's manual for their home. So criterion (c), real use by a meaningful share, is shown only for the reminder and the receipt, not for the experience.

## Verdict

**Partly met by widely used tools.**

- Jobs 1 (when to start) and 2 (facts of last time) are met by tools nearly everyone has, and job 2 became much easier during 2026. Job 5 (the generic how-to) is met by search, video and assistants.
- Jobs 3 and 4 (my procedure, my lessons) are met only for people who write notes. The means are free and good; the share who do it is unknown and, by every account I read, a minority. No widely used product captures this without deliberate effort. Dedicated products exist and have negligible adoption.
- For some tasks (US tax returns, car servicing) an outside party or the software carries the memory, so those examples overstate the gap.
- The remaining gap is as much a habit problem as a product problem, and the record of attempts is poor. That should weigh heavily before building.

What a new attempt would have to do differently: capture has to be a by-product of doing the task inside something the person already uses every week (an assistant, the calendar, mail, the camera), and the record has to return by itself at the right lead time next year. A separate app that needs deliberate note-taking, and is itself opened once a year, repeats the pattern that failed.

## What I could not check

- **Reddit**: the search page returned a login wall and the search tool rejected a reddit-only query. Problem-side threads there are unread.
- **GitHub** (stars and last commit for Grocy, Homebox, Donetick, LubeLogger and similar): the API and site were blocked in this session.
- **Sales of paper products** (household binders, home maintenance log books, Christmas planners, garden journals): Etsy returned 403 and Amazon 503.
- **How many people keep any "next time" notes**: no survey found.
- **How well Gemini, ChatGPT or Siri AI answer "how did I do this last year"**: no test found; I did not run one.
- **What share of Gemini, ChatGPT or Siri users have connected personal data or use memory**: not published in what I read.
- **Whether Personal Intelligence reached the EEA, Switzerland and the UK after April 2026.**
- **Pre-filled tax returns outside the US**: Tax Policy Center and OECD pages returned 403.
- **Why Centriq disappeared, and when and why BrightNest ended.**
- **WeChat, Alipay, Samsung, WhatsApp, Microsoft Copilot and Claude** features for this need: not opened. (This session's own tool list shows Claude can connect to Gmail, which I note only as an observation.)
- **Springer JCSCW 2024 article** (10.1007/s10606-024-09495-w): 503. **Android Authority, Apartment Therapy, Indie Hackers, Product Hunt product pages**: 403.
- **One blog post, "Documenting rare processes"**: the blog is gone and has no archive copy.
- App Store rating counts are US only and are a proxy for use, not a user count. Google Play shows download bands, not exact numbers.
- The shared WebFetch allowance ran out after seven pages; the rest were fetched with curl, so pages that need JavaScript (for example Todoist's section on viewing completion history) were read only in part.

## Sources

Opened and read on 25 December 2026:

1. Vanderhacks, "Write notes to next time" (30 Jan 2026) - https://vanderhacks.substack.com/p/write-notes-to-next-time
2. The same post's reader comments - https://vanderhacks.substack.com/p/write-notes-to-next-time/comments
3. Food52, "My family's 33-year-old Thanksgiving notebook" - https://api.food52.com/blog/20862-my-family-s-33-year-old-thanksgiving-notebook
4. Life As Mom, "My Christmas Debrief" (30 Dec 2023) - https://lifeasmom.com/my-christmas-debrief/
5. Product Hunt discussion on tracking irregular maintenance - https://www.producthunt.com/p/general/we-are-obsessed-with-daily-streaks-but-how-do-you-track-the-irregular-maintenance-of-life
6. My Weird Prompts #3728, "The Checklist App That Doesn't Exist" (19 Jun 2026, AI-generated) - https://my-weird-prompts.vercel.app/618031
7. OmniFocus forum, "Notes on reoccurring tasks are lost" (24 Jan 2017) - https://discourse.omnigroup.com/t/notes-on-reoccurring-tasks-are-lost/29539
8. Remember The Milk forum, "Losing my notes when repeating tasks are completed" (9 Apr 2017) - https://rememberthemilk.com/forums/help/21954
9. Remember The Milk blog, "Reflecting on past events as you plan for this year's events" - https://blog.rememberthemilk.com/tips-tricks-tuesday-reflecting-on-past-events-as-you-plan-for-this-years-events/
10. Todoist help, "Complete a task with a recurring date" (updated 10 Dec 2026) - https://www.todoist.com/help/articles/complete-a-task-with-a-recurring-date-dmI6SVqdP
11. bassistance.de, "Maintenance Intervals" (29 Dec 2021) - https://bassistance.de/2021/12/29/maintenance-intervals/
12. Seth's Blog, "Replace the filters" (Aug 2026) - https://seths.blog/2026/08/replace-the-filters/
13. Permies forum, "Owner's Manual for odd lives" - https://permies.com/t/139368/Owner-Manual-odd-lives
14. The Homes I Have Made, "The Family HUB" binder system - https://thehomesihavemade.com/?p=22835
15. Carol J. Michel, "How does a gardener remember anything without a garden journal?" (24 Aug 2008) - https://caroljmichel.com/?p=7412
16. Cedar's Substack, "Routine Maintenance" (Nov 2025) - https://cedarlila.substack.com/p/routine-maintenance
17. Yahoo Lifestyle / BuzzFeed, new homeowner's viral 52-week checklist - https://au.lifestyle.yahoo.com/homeowner-went-viral-genius-approach-054603978.html
18. Jungle Red Writers, "Taxed. Taxing. Overtaxed." (10 Apr 2023) - https://www.jungleredwriters.com/2023/04/taxed-taxing-overtaxed.html
19. Hacker News comment thread on checklists (Jan 2023) - https://news.ycombinator.com/item?id=34318072
20. Hacker News Algolia comment search (three queries; includes comment 34968900) - https://hn.algolia.com/api/v1/search?query=%22once%20a%20year%22%20%22forget%20how%22&tags=comment
21. Google blog, "Gemini introduces Personal Intelligence" (14 Jan 2026) - https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/
22. Google blog, "Bringing the power of Personal Intelligence to more people" (17 Mar 2026) - https://blog.google/products-and-platforms/products/search/personal-intelligence-expansion/
23. 9to5Google, "Gemini app starts rolling out Personal Intelligence globally" (14 Apr 2026) - https://9to5google.com/2026/04/14/gemini-personal-intelligence-global/
24. Thurrott, "Google Delivers Personal Intelligence in Gemini (Mostly) Worldwide" - https://www.thurrott.com/a-i/google-gemini-a-i/334919/google-delivers-personal-intelligence-in-gemini-mostly-worldwide
25. Google blog, "Gemini app hits 1 billion monthly active users" (11 Aug 2026) - https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/
26. TechCrunch, "Google's Gemini nears billion-user milestone" (23 Jul 2026) - https://techcrunch.com/2026/07/23/google-closes-in-on-another-billion-user-product-with-gemini/
27. OpenAI, "Dreaming: Better memory for a more helpful ChatGPT" (4 Jun 2026) - https://openai.com/index/chatgpt-memory-dreaming
28. Engadget, "ChatGPT's memory is getting better, especially if you're on the free tier" - https://engadget.com/2187811/chatgpt-s-memory-is-getting-better-especially-if-you-re-on-the-free-tier
29. TechCrunch, "ChatGPT reaches 900M weekly active users" (27 Feb 2026) - https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users
30. The Next Web, "OpenAI hit its billion-user goal, just seven months late" - https://thenextweb.com/news/chatgpt-1-billion-weekly-active-users-openai-target
31. OpenAI, "How ChatGPT adoption has expanded" - https://openai.com/index/how-chatgpt-adoption-has-expanded
32. Apple Newsroom, "Siri AI, a profoundly more capable and personal assistant, is here" (14 Sep 2026) - https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/
33. 9to5Mac, "Apple Intelligence has 20+ brand new features in iOS 27" (8 Dec 2026) - https://9to5mac.com/2026/12/08/apple-intelligence-has-20-brand-new-features-in-ios-27-heres-the-full-list
34. The Next Web, "Apple releases iOS 27 and Siri AI, but you'll have to join a waitlist" (15 Sep 2026) - https://thenextweb.com/news/apple-ios-27-siri-ai-release-icloud-plus-child-safety
35. MacRumors, "Apple Confirms Revamped Siri is Still Coming in 2026" (12 Feb 2026) - https://www.macrumors.com/2026/02/12/siri-ios-26-launch-confirmed-apple/
36. IRS, filing season statistics for week ending 26 Dec 2025 - https://www.irs.gov/newsroom/filing-season-statistics-for-week-ending-dec-26-2025
37. TurboTax help, "How do I transfer last year's return into TurboTax Online?" - https://ttlc.intuit.com/turbotax-support/en-us/help-article/import-export-data-files/transfer-last-year-return-turbotax-online/L279eUvY2_US_en_US
38. Intuit press release on returning customers (14 Jan 2014) - https://investors.intuit.com/news-events/press-releases/detail/646/intuit-turbotax-introduces-new-data-driven-personalization-for-returning-customers
39. TechCrunch, "Angie's List Acquires DIY Home Improvement Site BrightNest" (7 Aug 2013) - https://techcrunch.com/2013/08/07/angies-list-acquires-diy-home-improvement-site-brightnest
40. This Old House, home organization app (Centriq) - https://thisoldhouse.com/storage-organization/21016104/future-house-home-organization-app
41. HousingWire, "HomeZada rolls out AI-powered chat assistant for homeowners" - https://www.housingwire.com/articles/homezada-rolls-out-ai-powered-chat-assistant-for-homeowners/
42. ChannelNews, "Panasonic's AI Ambitions Stumble As Consumer Apps Hit Delays and Closures" (Yohana) - https://www.channelnews.com.au/panasonics-ai-ambitions-stumble-as-consumer-apps-hit-delays-and-closures
43. TechCrunch, "Ollie, a privacy-focused AI assistant, is shutting down" (30 Oct 2026) - https://techcrunch.com/2026/10/30/ollie-a-privacy-focused-ai-assistant-is-shutting-down/
44. Thumbtack, "Survey finds 68% of homeowners stress about home maintenance" (updated 23 May 2022) - https://thumbtack.com/guide/content/survey-home-maintenance-stress-454171293741948943
45. Hippo, "Where Homeowners Turn for Maintenance Advice in 2024" - https://www.hippo.com/blog/hippo-home-assist-differentiators-survey
46. American Home Shield / Frontdoor, home maintenance survey (Nov 2024) - https://www.frontdoor.com/blog/home-maintenance-habits-across-america
47. Microsoft Research / CSCW 2020, "Am I doing this all wrong? Challenges and Opportunities in Family Information Management" - https://www.microsoft.com/en-us/research/?p=696943
48. Notion Template Marketplace, "Top 10 Free Home Management Templates" - https://www.notion.com/templates/collections/top-10-free-home-management-templates-in-notion
49. Apple iTunes lookup API (US rating counts) - https://itunes.apple.com/lookup?id=1478678326&country=us
50. Apple iTunes search API (US rating counts) - https://itunes.apple.com/search?term=Tody&entity=software&country=us
51. Google Play listing pages (download bands), for example HomeZada - https://play.google.com/store/apps/details?id=com.homezada.mobile&hl=en_US&gl=US
52. Google Play search, "home maintenance tracker" - https://play.google.com/store/search?q=home%20maintenance%20tracker&c=apps&hl=en_US&gl=US

Tried and refused or failed: androidauthority.com (403), apartmenttherapy.com (403), indiehackers.com (403), producthunt.com product pages (403), taxpolicycenter.org (403), oecd.org (403), etsy.com (403), amazon.com (503), link.springer.com (503), github.com and api.github.com (blocked), old.reddit.com search (login wall), perpetual-rewiring.mataroa.blog (gone, no archive copy).
