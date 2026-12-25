# Quick check: "Does this match what I already said?"

Date: 25 December 2026. Role: prosecutor. Aim: prove the idea already exists.

The idea: just before you pay, book or send, it compares the date, time, place, number of people, amount and address on the page with what you already told someone or typed earlier (a message, your calendar, your first search). It speaks only when two facts disagree, and shows both.

Marks: [V] verified, I opened the source and saw it. [R] reported, someone else says so and I did not see the original. [I] inference, my own reasoning.

## Verdict

**Close things exist, but none is the same.**

I did not find a product, add-on, open-source project, patent or prototype that waits at the pay button on any site, compares the page with the person's own messages or calendar, and speaks only on a mismatch [V that I looked; absence is not proven].

What I did find changes the picture in three ways.

1. **A dead product did the calendar half at booking time.** Hipmunk, 2011 to 2020.
2. **Google shipped the unasked "two of your facts disagree" check eleven days ago**, but after the booking, not on the page. Google also has every part needed to do it on the page.
3. **The same comparison is being built for purchases made by AI agents**, by card networks, by Chrome and by a handful of tiny projects. Nobody found does it for a purchase made by the person's own hand.

## Near matches

Closeness: 10 means the same thing.

| Name | Kind | What it does | Use | Closeness |
|---|---|---|---|---|
| **Hipmunk, Google Calendar integration** [V] | Dead product | Flight and hotel search site. From 25 October 2011 it read your Google Calendar and drew your events as bars over the flight results. A "sort by Conflict" button hid flights that overlapped your commitments. It also used the places of your meetings to suggest hotels. TechCrunch: Hipmunk "says that it's the first travel site to delve into your schedule and find potential conflicts". | No use figures found for the feature. The whole site shut in January 2020, about three and a half years after SAP Concur bought it [V, TechCrunch 14 Jan 2020]. | 6 |
| **Gemini agent** (Google, 14 December 2026) [V, news reports quoting Google; Google's own December post not opened] | Feature of a large product | Free "Agent" tab in Gemini. Connects to Gmail, Calendar and Drive. Stays quiet unless something matters. Google's words as quoted by Android Authority: "catching a double-booking". WinBuzzer: a morning summary "can also flag an appointment in Gmail that clashes with an event on Google Calendar". The checks are read-only. | Rolling out free to adults in the US, Canada, Australia and South Korea. No use figures. | 6 |
| **Gemini in Chrome, connected apps and saved skills** [V] | Feature of a large product | Since January 2026 Gemini in Chrome can read Gmail and Calendar while you look at a page. Google's own example: when you need to book a flight for a conference it "can dig up that old email with event details" and use it with Google Flights. Since 10 December 2026 saved skills apply by themselves "when they're relevant to the web page and the task at hand". So a person can ask "does this match my calendar?" today, and can save that as a skill. | Desktop Chrome where Gemini in Chrome is offered. No figures. | 6 when asked. Not shipped as an unasked check [V that no such example is in the two posts]. |
| Superhuman Go and Grammarly [V in the earlier hard search, not re-opened] | Feature of a large product | Underlines a wrong meeting time in your writing when it conflicts with your connected calendar. Writing only, paid work plans. | Company claims over 1 million Go users. | 5 |
| Second Glance, booking check [V] | Browser extension | Warns on the final booking page when price or trip length breaks a limit you set by hand. Shows both dates. Knows nothing about what you said elsewhere. | 7 users, 0 ratings, updated 15 Nov 2026 | 5 |
| Checkout checks for AI agents: IntentGuard, AgentProof AI, IntentLock, Cascade [V for the first two READMEs; the other two seen in search results only] | Open source | Hold an AI agent's proposed order against what the customer asked for (product, quantity, top price) before payment, and block on a mismatch. IntentGuard: the checkout stack "has no way of knowing whether the order itself still matches what the customer actually asked for". | 0 to 1 stars each, all from August to November 2026 | 5. Same comparison. The buyer is an agent, and the "intent" is typed into the tool first. |
| Chrome "Suggested by Gemini" autofill (28 October 2026) [V] | Feature of a large product | Fills web forms with facts pulled from your Gmail, such as order numbers and flight bookings. It fills. It does not check what you typed. | US, Gemini in Chrome users with Personal Intelligence on. No figures. | 4 |
| Slotcheck [V] | Browser extension | Shows your Google Calendar in the side panel beside Calendly and similar pages, on the day you picked. You do the comparing. | 2 users, 0 ratings, Aug 2026 | 4 |
| The Helper [V] | Browser extension | Opens by itself on booking pages for salons, clinics and restaurants and shows your free time from Google Calendar. | 2 users, 0 ratings, Apr 2026 | 4 |
| Hodor CalPeek [V] | Browser extension | Floating week view of your calendar on booking pages, to "spot conflicts". | No count shown, 0 ratings, Apr 2026 | 4 |
| Timely, calendar conflict detection [V] | Browser extension | "Like Grammarly for your calendar". Flags calendar clashes inline. | No count shown today, 0 ratings, Oct 2025 | 4 |
| Travel Sane [V on a directory page; its own site and two other pages refused] | Product | You upload booking confirmations. It builds a timeline and flags missing hotel nights, tight transfers and "arriving at BKK and departing from DMK". After booking, by hand. | No figures. Listed from 75 dollars a month. | 4 |
| IBM, "Event conflict detection in a communication", US20170091715A1 [V, abstract and claim 1] | Patent application, abandoned | Finds a date in a message, compares it with your calendar, and shows a conflict by itself. Filed 2015. About messages, not booking pages. | Abandoned | 4 |
| SnapCal (Korea store, Dec 2026) and TodayLine (Japan store, Oct 2026) [V, store text] | Apps | Add an event from a photo or a typed line. Before saving, they check your real calendar and show the overlap. | 0 ratings each | 3 |
| Avenly trip planner [V, store text] | App | Flags overlapping plans and tight transfers inside its own itinerary. | 3 ratings, May 2026 | 3 |
| FOMO, don't miss the game [V] | Browser extension | Reads trip dates on Google Flights, Skyscanner, Kiwi and Kayak. Warns if a big sports final falls on a travel day. An outside calendar, not yours. | 7 users, 1 rating, Jun 2026 | 3 |
| Veradate and Weekday Checker [V] | Browser extensions | Flag a date whose weekday name does not match the calendar. | 5 and 11 users, 0 ratings, Feb 2026 | 3 |
| Amazon Purchase Check [V] | Browser extension | Confirmation box before Buy Now. No comparison. | 2 users, Apr 2026 | 2 |

Not relevant after reading: Calendar Check, Calendrz, Getaway Simplified, PlanMyNext, TripRadar Pro, Miles, AI On It, CalAIder (calendar or trip tools with no mismatch check) [V]. The Banjo patents "Detecting and validating planned event information" are about public events [V]. Hipmunk's own patent US10382568B2 (active) is about suggesting hotels from calendar events, not about warning [V, abstract and claim 1]. Chrome's test of a Gemini check on Buy Now, Pay Later totals reads the total off the page; it does not compare it with anything of yours [V, one secondary article; Windows Report refused].

## The pattern from this round holds here too

- **Tiny apps with no ratings.** Japan's App Store alone returned about ten apps from 2026 that stop a double-booking in one narrow setting (job interviews, dates, meeting proposals), all with 0 or 1 rating [V, store text: ヒトワク, ダブらん, Juggly, TodayLine, rondo, Chronock, CalMirror, schquick, kariosae]. The extensions that put your calendar beside a booking page have 2 users each where a count is shown.
- **"Exists with little use".** Every neighbour made by a small developer is almost unused. The ones with reach are inside Google, Superhuman or a bank [I, from the counts above].
- Lesson 4 applies to the neighbours. It does not settle the exact form, because nobody has offered it.

## Large assistants and phone makers

- **Google.** Closest of all. Gemini agent flags a double-booking unasked, from Gmail and Calendar [V, reports]. Gemini in Chrome can read Gmail and Calendar beside a booking page when asked [V, Google]. Skills now fire by themselves [V, TechCrunch quoting Google]. Google says Personal Intelligence would come to Chrome "in the coming months" for "a more personal, proactive Chrome" [V, Google, January 2026]. No post I read shows an unasked check at the pay button [V]. Google could ship this with no new technology [I].
- **Apple.** Siri AI in the 27.3 updates has "onscreen awareness" and personal context, but every example is "just by asking". On a calendar conflict, "users can simply ask Siri to propose a new time" [V, Apple Newsroom, December 2026]. No unasked check at purchase.
- **Huawei.** Xiaoyi's companion mode reads the screen in WeChat, QQ and school apps after a double tap and pulls out to-dos. No mismatch check [V, Huawei support page].
- **Samsung, Microsoft, Meta, OpenAI.** The earlier hard search found Now Nudge (incoming messages against the calendar), Edge (price and cashback only), Muse and dots (inbox, refunds). My searches today found nothing newer that checks a booking page. I did not open their pages again [R].
- **Honor, Xiaomi, Doubao, Alexa.** One Chinese search found nothing on point. Not checked further.

## Limited searches run

| Place | How | Searches | What came back |
|---|---|---|---|
| Apple App Store | Apple's search service | About 75 calls in 11 countries (us, gb, de, fr, jp, kr, cn, in, br, es, ru), 37 with results, 444 different apps. Descriptions filtered for mismatch, conflict, double-check and "before you pay or book" wording in each language. | Avenly, SnapCal, TodayLine and the Japanese scheduling apps. Nothing that checks a booking or shop page. All China searches returned 0 or failed. Most long non-English wordings returned 0. |
| Chrome Web Store | Web search limited to the store, then each listing opened | 6 wordings, 21 listings opened | The table above. Four of the 21 came back empty (removed or blocked). |
| Firefox add-ons | Web search limited to the store | 1 wording | Only Address Alert and a Ticketmaster helper. Thin. |
| GitHub | Its search service (answered today) and web search | 18 service queries, 2 web searches. READMEs read through raw file addresses. | The agent-checkout cluster, Solis, an itinerary benchmark. No booking-page checker for people. |
| Hacker News | Its search service | 10 wordings | Nothing on point. The Gemini agent story had 621 points. |
| Product Hunt | Web search limited to the site | 1 wording | Travel planners only. Pages not opened. |
| Patents | Web search, then single Google Patents pages | 4 searches, 4 pages read, 4 pages refused | IBM application above. Hipmunk and Google calendar-travel patents suggest options; none found that warns at the button. Not a proper patent search. |
| Papers | Web search and arXiv abstracts | 2 searches, 6 abstracts | Benchmarks for proactive agents (ProEvent, pi-Bench, Proactive Agent), an attention nudger, WebSeek. None compares a pay page with the user's earlier words. Abstracts only, not read in full. |
| Ordinary web search | English, Japanese, Korean, Chinese | About 20, beyond those above | Hipmunk, Gemini agent, Chrome features, Travel Sane. |

Languages used: English, Japanese, Korean, Chinese, German, French, Portuguese, Spanish, Russian. The web search tool is US-only, so searches in other languages were thin.

## What I could not check

- Google's own post of 14 December 2026 on the Gemini agent. I read two news reports that quote it.
- Travel Sane's own site. Toolify, AlternativeTo and the product page refused. Read on one directory page.
- Edge add-ons store, Opera add-ons, Safari extensions as a separate list. Not searched.
- Google Play, directly. Web search limited to it was not run in this pass.
- Chinese app stores and phone assistants beyond one search and one Huawei page.
- Whether Hipmunk's calendar feature was used, and whether it lasted until 2020.
- Whether Booking.com, Airbnb, Expedia, Ctrip or airlines warn about a clash with another booking you hold with them. Two searches gave nothing clear. The earlier search verified this for China's rail app 12306 only.
- Google's library of Chrome skills, for a ready-made "check against my calendar" skill.
- Product Hunt and Reddit pages. PhocusWire, Travel Weekly, uspto.report and Windows Report refused.
- Four Google Patents pages answered "Sorry".
- No study was read in full. This check did not rest on any.

## The sharpest form still uncovered

A helper in the browser that reads the final review page of any booking or order made by the person's own hand, compares date, time, place, party size, amount and address with that person's recent messages, calendar and the search they started from, stays silent unless two disagree, and then shows both facts side by side.

Three things narrow it further [I]:

- The calendar-only half is "tried and died" (Hipmunk), and the "after the booking" half is shipped (Gemini agent). What is left is the moment before the button, and sources beyond the calendar: a message to a person, the first search.
- Google has all the parts in one browser. A saved skill may already do this for someone who asks.
- As agents do more of the buying, the same check is being built for them, with the person's request as the fact to compare against.

## Is it worth a hard search?

Yes, with a warning. It survived this attempt in its exact form. A hard search should look at Google's skills library and Personal Intelligence in Chrome, the Edge add-ons store, Chinese phone assistants, Hipmunk's history, and airline and travel-site self-checks. The likeliest ending is "not done in this exact form, easy for Google to absorb, and every neighbour is almost unused" [I].
