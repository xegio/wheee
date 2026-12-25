# Does this match what I already said?

Deep search on one candidate. 25 December 2026.

Tags: **[V]** verified, I opened the source and saw it. **[R]** reported, someone else says so, or I saw it only in a search listing, or an earlier search in this repository verified it and I did not open it again. **[I]** inference, my own reasoning.

**The candidate.** Just before you pay, book or send, it compares the date, time, place, number of people, amount and address on the page with what you already told someone or typed earlier (a message, your calendar, your first search). It speaks only when two facts disagree, and shows both.

**The sharpest form left uncovered by the quick check.** A helper in the browser that reads the final review page of any booking or order made by the person's own hand, compares it with that person's recent messages, calendar and the search they started from, stays silent unless two disagree, and then shows both.

This search builds on the quick check (`round-two/research/quick-checks/does-this-match.md`) and on the earlier hard search of the parent idea (`round-two/research/candidates/eyes-before-the-button.md`). I did not repeat their work. Where I lean on them I say so.

---

## 1. Verdict in short

**Never done, in the exact form. Only just.** [I, from everything below]

- I found no product, add-on, app, open-source project, patent or research prototype that waits on the review page of any site, compares it with the person's own earlier words (messages, calendar, first search), and speaks only on a mismatch [V that I looked in the places listed in section 3; absence is not proof].
- Every part exists somewhere, and the nearest whole is eleven days old. Google's free Gemini agent now stays "quiet unless something is worth the nudge" and its listed nudges include "catching a double-booking" [V]. It works from the inbox and the calendar, after the booking, not on the page before it.
- Sellers who hold the facts build this exact pattern themselves: banks (name check), a fast-food group (address far from where you are), scheduling pages (your calendar laid over the slots) [V].
- Small developers' neighbours are almost unused: 2 to 61 users, 0 to 4 ratings [V and R].
- How sure: about 6 in 10 that nothing does exactly this today. Much less sure that it will stay that way for a year, because Google and Apple each hold every part.

Scores (1 to 10): **new 5, people would use it 3, can be built 5.** Reasons in section 13.

---

## 2. What I searched, and in which languages

About 50 web searches and about 60 sources opened and read in this pass, on top of the limited searches in section 3. Every source I opened and read is in section 16 and in the reading log.

Languages: English, Chinese, Japanese, Korean, German, French, Portuguese, Spanish, Russian. Hindi only through the India store. The web search tool is US-only, so searches in other languages were thin. That is a real limit.

I searched by the problem ("booked the wrong date", "sent to the old address", "paid the wrong amount", "误购", "予約 日付 間違い") and by the answer ("check before you book against your calendar", "mismatch", "intent", "discrepancy", "double-check before pay").

---

## 3. Limited searches run

| Place | How | Searches | What came back |
|---|---|---|---|
| GitHub | Its repository search service. Long wordings return nothing, because every word must match, so I used 2 to 4 word wordings. | About 40 wordings that answered, 10 more that failed | Nothing that checks a booking or shop page against the person's own messages, calendar or search. Two neighbours read (PayAble AI Guardian, Travel Itinerary Validator). Three more seen in listings only. |
| Hacker News | Its search service | 10 wordings | Nothing on point. One 2022 thread (565 points) about a date picker causing wrong birth dates, a third of one firm's support load. Side note only. |
| Apple App Store | Apple's search service, 11 countries (us, gb, in, de, fr, jp, kr, cn, br, es, ru) | 65 calls, 34 with results, 478 different apps. 79 passed a keyword filter in several languages. | None checks a booking or shop page against your own facts. Neighbours listed in section 4. China and most long non-English wordings returned nothing or failed. |
| Chrome Web Store | Web search limited to the store, then each listing opened | About 6 wordings (English, Japanese, German, French). 6 listings opened and read, 4 more came back empty. | Form fillers, hotel staff tools, office room rules. None is the candidate. |
| Firefox, Edge, Opera add-ons, Safari | Web search limited to those stores | 2 wordings | Only calendar and scheduling tools (Checker Plus, Book Your Calendar, a temple-booking helper). Thin. |
| Google Play | Web search limited to the store | 2 wordings | Calendar and payment-reminder apps only. Thin. Play has no open search service. |
| Product Hunt | Web search limited to the site | 1 wording | AgentProof, Cartinel (a pause before impulse buys), AgreeGuard. Pages refused to open. |
| Patents | Web search, then the patent office's own copies. Google Patents answered "Sorry" to every page and query. | 3 searches, 3 front pages read, claims of one | Three patents read (section 5.6). Not a proper patent search. |
| Papers | Web search, arXiv, PubMed | About 8 searches | PACE (read). Two reviews of alert overrides. No study of a mismatch check on shopping or booking pages. |
| Ordinary web search | English plus Chinese (4), Japanese (3), Korean (1), German and French (1) | About 50 | Sections 4 to 9. |

The quick check before me ran its own set: 75 App Store calls, 21 Chrome listings, 18 GitHub queries, 10 Hacker News wordings. Together the two passes cover about 140 App Store calls and about 60 GitHub wordings [V for mine, R for the quick check's].

---

## 4. The closest things

Closeness is my judgement [I]. 10 would be the same thing.

| Name | Maker | Kind | Dates | What it does | How it differs | Use | State | Close |
|---|---|---|---|---|---|---|---|---|
| **Gemini agent** [V] ([Google](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)) | Google | Feature of a large product | 14 Dec 2026 | Free. A morning rundown with "schedule clashes". Through the day it "stays quiet unless something is worth the nudge", for example "catching a double-booking". Reads Gmail, Calendar, Drive. Google Messages texts "soon", opt-in, Android. | After the booking, from the inbox. Not on the page. Calendar clashes only, as far as the post shows. | No figures. US, Canada, Australia, South Korea. | Rolling out | 6 |
| **Gemini in Chrome with saved skills** [V] ([Google](https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/), [TNW](https://thenextweb.com/news/gemini-chrome-skills-automatic-reference-files)) | Google | Feature of a large product | Skills Apr 2026; auto-apply 10 Dec 2026 | Reads the page, Gmail and Calendar. A saved skill is applied "when they're relevant to the page you're viewing and what you're trying to get done". | Both of Google's examples start with the person asking. Nothing says it speaks with the panel shut [I]. | No figures | Live, desktop | 6 when asked |
| **Siri AI** [V] ([Apple](https://www.apple.com/newsroom/2026/12/things-to-try-with-siri-ai/)) | Apple | Feature of a large product | 27.3 updates, 14 Dec 2026 | Sees the screen, reads the whole page in Safari, draws on messages and mail. | Every example is "just by asking". Not in the EU. | No figures | Live | 5 when asked |
| **Magic Cue / Proactive Assistance** [V] ([help](https://support.google.com/pixelphone/answer/17579905?hl=en), [help](https://support.google.com/pixelphone/answer/16508057?hl=en)) | Google | Feature of a large product | Aug 2025; Pixel 10 and 11 | Speaks unasked inside other apps, "shopping apps" included, using screen, messages, mail, calendar. | It supplies a fact. No example compares or warns. | Pixel only, seven countries | Live | 5 |
| **ChatGPT dots** [V] ([OpenAI](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)) | OpenAI | Feature of a large product | Plus worldwide 2 Dec 2026 | Unasked help. One example: "Spot a scheduling conflict at the volunteer event you're organizing". | From inbox and calendar, not the page. Paid. | No figures for dots | Live | 4 |
| **"Customer is far away"** [V] ([RBI wiki](https://rbictg.atlassian.net/wiki/x/AQBNMwE)) | Restaurant Brands International (Burger King, Popeyes, Tim Hortons apps) | Seller's own check | Date not on page | A pop-up at checkout if the delivery address or store is 1 km or more from where you are, or differs from your last good order. "Yes, Deliver Here" or "No, Change Address". | Built by the seller, with facts the seller holds, in its own app. One fact pair only. | No figures | Live | 6 for the pattern |
| **Confirmation of Payee** [V] ([regulator](https://www.psr.org.uk/media/ugtogbad/cp26-2-extending-specific-direction-17-july-2026.pdf)) | UK banks, Pay.UK | Seller's own check, by rule | 2020 on | Compares the name you typed with the name on the account. Speaks on no-match or close-match. | Bank holds the true fact. Payments only. | Over 2 million checks a day | Live | 6 for the pattern |
| **Calendar Overlay** and **Mutual availability** [V] ([YouCanBookMe](https://ycbm.capacity.com/article/619193/overlay-your-availability-to-see-common-free-times), [Calendly](https://calendly.com/help/mutual-availability-overview.html)) | YouCanBookMe, Calendly | Feature of a product | Dates not on pages | The person booking connects their own calendar. Clashing slots show with a dashed border. YouCanBookMe's works on Calendly pages too. | Meeting slots only. You must switch it on. Shows all the time, not only on a clash. | No figures | Live | 5 |
| **Hipmunk calendar overlay** [R, quick check; obituaries V] ([TechCrunch](https://techcrunch.com/2020/01/14/hipmunks-co-founders-tried-to-buy-it-back-before-the-shutdown/), [AFAR](https://www.afar.com/magazine/hipmunk-is-shutting-down-heres-everything-you-need-to-know)) | Hipmunk | Dead product | 2011 to 23 Jan 2020 | Drew your Google Calendar over flight results and sorted by conflict. | Calendar only, search step only, one site. | No figures. Neither obituary mentions the feature. | Dead | 6 |
| **PACE** [V] ([arXiv 2609.03293](https://arxiv.org/abs/2609.03293)) | Kim, Jang, Kim (EMNLP 2026) | Research | Sep 2026 | A test set of requests to an assistant that look fine but clash with the user's own records. First example: booking a restaurant against an existing commitment. | Requests to an agent, synthetic people, no page, no product. | Research only | Paper | 5 |
| **PayAble AI Guardian** [V, README] ([GitHub](https://github.com/miraclinejovita-svg/payable-ai-guardian)) | One developer | Open source prototype | Nov 2026 | For blind users. You say what you mean to pay. It compares merchant, amount and currency with the order and blocks a mismatch. | The intent is spoken to the tool for that purpose. Sandbox only. | 0 stars | Prototype | 5 |
| **Agent checkout checks** (IntentGuard, AgentProof and others) [R, quick check] | Small developers | Open source | Aug to Nov 2026 | Hold an AI agent's order against what the customer asked for. | The buyer is an agent. | 0 to 1 stars | Prototypes | 5 |
| **Second Glance** [R, quick check] | Small developer | Browser extension | Updated Nov 2026 | Warns on the final booking page when price or trip length breaks a limit you set by hand. Shows both dates. | Knows nothing of what you said elsewhere. | 7 users | Live | 5 |
| **Google patent US 9,141,940** [V, front page and claims] ([patent office copy](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9141940)) | Google | Patent | Filed 2008 and 2010, granted 2015 | "A message that is designated for sending can be compared to the sender's intention data and if a discrepancy ... is detected ... an alert". Intention data comes from the user's prior messages. | Email only. No product traced to it. | None known | Granted | 4 |
| **Slotcheck, The Helper, CalPeek** [R, quick check] | Small developers | Browser extensions | 2026 | Show your calendar beside a booking page. | You do the comparing. | 2 users each where shown | Live | 4 |
| **Travel Scan: Flight Itinerary** [V, store text] | Small developer | App | 2023 | Marks each flight on an itinerary "Confirmed, Doesn't match or Not found" against real flight data. | Checks against the airline's facts, not yours. After booking. | 4 ratings | Live | 3 |
| **Booking paste helper** [V] ([store](https://chromewebstore.google.com/detail/anddjcaaloogbnbfglfjibaneaiafeji)) | Small developer | Browser extension | Apr 2026 | Fills forms from a pasted confirmation. Says it reduces "wrong dates, names, flight numbers". | Fills, does not check. | No count shown | Live | 3 |

Also opened and found not to be the candidate [V]: Room Availability Checker (office room rules, 958 users), Confirmed Superconnector (61 users), Mates Rates Check (17 users), a hotel staff reconciliation tool (12 users), CatchHotels (409 users), Travel Itinerary Validator (a test for AI agents reviewing corporate trips; about 40% of its cases are traps where nothing is wrong, 0 stars).

### The tiny-app pattern (lesson 4)

It is here too. Scam "second look before you pay" apps with no ratings: ProofBefore (30 Nov 2026), debunqed (Jun 2026), 송금전톡 (Korea, 11 Dec 2026). CartKey ("stops at checkout so you pay yourself", Dec 2026, 0 ratings). ヒトワク (Japan, 1 rating). rePUSHTI (booking re-verification for firms, 0 ratings). Avenly (3 ratings) [V, store text]. The quick check found about ten more in Japan alone [R]. None is the exact candidate. All show the same thing: people who build near this get no users [I].

---

## 5. Existence, place by place

### 5.1 Browsers and assistants

- **Google.** Closest. Section 4. Google holds the page (Chrome), the mail, the calendar and soon the texts, and already ships both an unasked on-screen helper (Magic Cue) and an unasked clash nudge (Gemini agent) [V]. It has not joined them at the pay button, in anything I read [V that the posts show no such example].
- **Apple.** Siri AI can do the asked-for version, and is the only assistant allowed to read iMessage [V for the features; I for "only"].
- **OpenAI.** The Atlas browser shut on 9 August 2026 and was folded into one desktop app [V, [Wikipedia](https://en.wikipedia.org/wiki/ChatGPT_Atlas)]. Dots is the unasked part, from inbox and calendar [V]. ChatGPT has about 1.2 billion weekly users [V, as TechCrunch reports it].
- **Microsoft.** Edge Copilot Mode: chat in each tab, an agent that can make reservations, "Journeys" that group past browsing. Asked-for or agent-led. No mismatch check described [V, [MacRumors, Oct 2025](https://www.macrumors.com/2025/10/24/microsoft-edge-copilot-mode-ai-browser/)]. I did not find a 2026 change [one search].
- **Samsung.** Now Nudge suggests from what is on screen (add to calendar, view events, autofill). No comparison [V, [Samsung](https://www.samsung.com/us/support/answer/ANS10010355/)].
- **Honor.** YOYO shows cards after you buy a film or show ticket. No clash check [V, [Honor](https://www.honor.com/cn/support/content/zh-cn15834945/)]. Huawei's pages showed me only menus.
- **Comet, Dia, Opera.** One search found nothing on point. I did not open their own pages. Unknown.

### 5.2 Sites' own checks

- Banks: name check (UK, now EU law) [V and R].
- RBI's far-away pop-up [V].
- China's rail app 12306 warns of clashing trips [R, earlier search]. From 19 January 2026 it also gives a free refund for a ticket bought by mistake, within 30 minutes of paying and more than 4 hours before departure, one order a day [V, [Science and Technology Daily](https://www.stdaily.com/web/gdxw/2026-01/18/content_463193.html)]. So the railway chose an undo, not a better warning. No count of use given.
- US airlines cancel duplicate bookings by themselves [R, search listings only].
- Airbnb's help page on double booking is for hosts (two guests, one home). Nothing for a guest whose trips overlap [V, [Airbnb](https://www.airbnb.com/help/article/4319)]. I found no guest-side overlap warning on Booking.com, Expedia or Airbnb [two searches, nothing clear].
- Scheduling pages: Calendly and YouCanBookMe overlays [V].

### 5.3 Mail and calendar checks

- The forgotten-attachment prompt is the oldest relative. Research on predicting it dates from 2006 [V, abstract only, [Dredze and others](https://research.google/pubs/sorry-i-forgot-the-attachment-email-attachment-prediction/)].
- Weekday and date mismatch ("Wed 16th" when the 16th is a Thursday) was asked for in 2014 [V, [Limoncelli](https://everythingsysadmin.com/2014/10/wed-the-16th.html)] and is now a grammar rule [V, [Linguix](https://linguix.com/english/common-mistake/date_weekday); LanguageTool has date-check classes, [V for the class list](https://languagetool.org/development/api/org/languagetool/rules/AbstractDateCheckFilter.html)].
- Superhuman Go and Grammarly underline a meeting time in your writing that clashes with your calendar [R, earlier search].
- Motorola holds a patent on flagging a meeting invitation whose time differs from its own agenda [V, front page, [US 11,907,911](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11907911)].

### 5.4 Extensions and open source

Section 4 and the quick check. Nothing on point. All neighbours tiny.

### 5.5 Agents that book

- The same comparison is being built for purchases made by agents [R, quick check].
- Lawyers now write about who pays when a bot books the wrong dates or Naples, Florida for Naples, Italy [V, [Morgan Lewis, Aug 2026](https://www.morganlewis.com/blogs/sourcingatmorganlewis/2026/08/ai-concierge-services-who-is-liable-when-a-bot-books-the-wrong-vacation)].
- Google's agent asks for a tap before "completing purchases" [V]. That is a confirm step, not a compare step.

### 5.6 Patents (thin)

- Google, US 9,141,940 (section 4). The "send" half, for email, on paper since 2008 [V].
- JPMorgan Chase, US 12,154,115, granted 2024: alerts when a tip on a card payment is more than the tip you preset in the app [V, front page, [copy](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12154115)]. A mismatch notice against something you said earlier, for one field.
- IBM application on a date in a message against your calendar, abandoned [R, quick check].
- I found no patent on a review page against the user's own messages or search. I could not search Google Patents at all, so this is weak.

### 5.7 People already do it by hand

A travel blog gives a prompt to "stress-test my upcoming trip". The writer pasted his plan into a chatbot and got 12 warnings [V, [Points Path, Jul 2026](https://pointspath.com/blog/ai-stress-test-trip-prompt)]. This shows a want, in one keen traveller. It also shows the free way already works when asked [I].

---

## 6. Why nobody has done it, who tried, what is different now

**Why not** [I, built on the findings above]:

1. **No third party holds both halves.** The page is in the browser. The words you said are in mail, chat and calendar. Until 2025 only the person joined them. Now Google and Apple do, inside their own assistants.
2. **The slip is rare for any one person.** So nobody goes looking for a guard. Every neighbour made by a small developer has almost no users.
3. **Those who carry the cost build a narrow check or an undo themselves.** Banks, the fast-food group, the railway. They hold the true fact and reach everyone with no install.
4. **Sellers gain nothing from stopping a sale** unless the mistake costs them later.
5. **False alarms.** Two facts often differ for a good reason (section 9).
6. **Phones are closed** to this kind of helper (section 11).

**Who tried.** Hipmunk did the calendar half at the search step from 2011 and died in 2020. Nobody who wrote its obituary mentioned the feature [V]. Second Glance does the review page against hand-set limits, 7 users [R]. Google patented the email half in 2008 to 2015 and, as far as I can see, shipped only the attachment prompt [I].

**What is different now.**

- Assistants got permissioned access to mail, calendar, screen and (soon) texts in 2025 and 2026 [V].
- A language model can read a messy review page. Rules could not [I].
- A large company has just shipped "quiet unless two of your facts clash" to the public. That proves the pattern is wanted by a product team. It also means the ground is being taken [I].
- Agent bookings make "does the order match what was asked" a legal question [V].

---

## 7. Evidence of the need

**What is counted well (payments and email):**

- Monzo: 1.6 million bank transfers undone in under a year with a 15-second undo, about 6,389 a day. BEHAVIOUR, company figures [R, earlier search, not re-opened].
- Korea: 59,515 requests to the state insurer to recover money sent to the wrong account, July 2021 to July 2025 [R, earlier search].
- UK: 11,214 data breaches from email sent to the wrong recipient reported to the regulator since 2020; 1,519 in 2020, 2,459 in 2025. Reported incidents, a security firm's reading of the regulator's data [V, [Intelligent CIO, Oct 2026](https://www.intelligentcio.com/blog/2026/10/14/uk-organisations-report-over-26000-data-breaches-caused-by-staff-mistakes-since-2020/)].
- M-Pesa: 12,000 reversal requests a day before the name pop-up [V, company figures].

**What is counted badly (bookings):**

- Flight Centre Canada with YouGov: 33% of Canadians say they have made a costly booking error online. "Incorrect travel dates: 10%". "Flights booked too close together: 13%". "Wrong accommodation: 7%". "Wrong destination entirely: 2%". SELF-REPORT, ever, sample size not given in the article, paid for by a travel agency that sells the cure [V, [Travel Market Report](https://www.travelmarketreport.com/canada/articles/travel-fails-1-in-3-canadians-make-booking-errors-when-planning-trips-online)].
- Skyscanner Australia, 2018: "Booking for the wrong flight date or time" was the top mistake, 55% of those who had made one. 54% worry about booking a hotel for the wrong dates. 34% spend over 15 minutes re-checking before they confirm. SELF-REPORT, sample not given, company poll [V, [Travel Weekly](https://www.travelweekly.com.au/article/skyscanner-reveals-the-top-booking-mistakes-made-by-aussie-travellers/)].
- Japan, 300 people who travel at home, 2026: 76% had some travel failure. The top ones were forgotten items 44.0%, an over-packed schedule 31.7%, overspending 24.3%. A wrong booking date is not among the top answers reported. SELF-REPORT [V, [Business Insider Japan](https://www.businessinsider.jp/article/2610-travel-failure-pre-departure-causes/)].
- Japan's consumer centre warns people to check the confirmation screen on travel sites. Its cases are cancellation fees and a double booking [V, [Kokusen, Mar 2025](https://www.kokusen.go.jp/news/data/n-20250318_1.html)].
- China's railway thought mistaken purchases common enough to build a free 30-minute refund for them in January 2026. It gave no count [V].

**The gap.** I found no count of wrong-date, wrong-place or wrong-party bookings from any airline, railway, hotel group or ticket seller. I found no figure from a parcel carrier on parcels sent to an old address. The booking half of this candidate rests on company polls of what people say they once did [V that I looked; see section 15].

**What the polls suggest** [I]: perhaps one adult in ten has ever booked a wrong travel date. That is a real slip. It is also perhaps once in many years for one person.

---

## 8. Evidence that this kind of help works

### Studies and evaluations I read in full, and what each measured

1. **UK Payment Systems Regulator, CP21/6, May 2021** ([paper](https://www.psr.org.uk/media/ehfnk4qh/cp21-6-confirmation-of-payee-call-for-views.pdf)). Chapter 3 and the messaging section read in full, the rest skimmed. Data: quarterly figures from the six directed banking groups, Q3 2019 to Q4 2020, about 85% of Faster Payments by volume. **OUTCOME**: customers' claims for payments sent to the wrong account, as a share of payments. Before and after, no comparison group, phased start. Claims fell from early 2020 and levelled off by the end of 2020. No percentage in the text. Limits the regulator states: the slips the check can catch were "around 25% of all misdirected payments" in Q4 2020; checks could not be done in 10 to 15% of cases; "some customers have still gone ahead" after a no-match; banks reported "message/click fatigue"; scams of the relevant kind kept rising and moved to banks without the check [V].
2. **UK Payment Systems Regulator, CP26/2, July 2026** ([paper](https://www.psr.org.uk/media/ugtogbad/cp26-2-extending-specific-direction-17-july-2026.pdf)). Main text read in full. Quotes Pay.UK: "a 59% reduction in claims for payments to the wrong account", over 2 million checks a day, over 320 providers. **OUTCOME**, but no method given, and Pay.UK's own page would not open [V].
3. **Campbell and Byrne, 2009** ([paper](https://www.usenix.org/legacy/event/evtwote09/tech/full_papers/campbell.pdf)). Read in full. 108 adults in Houston on a mock voting machine whose review screen showed 1, 2 or 8 choices changed. 50% noticed (95% interval 40% to 60%). With one change, 36%. People voting from a written list noticed more (64%) than people making their own choices (44%). Those who did not notice spent 40 seconds on the review screen, the others 130. Noticing was measured by asking afterwards, **SELF-REPORT**, which the authors call imperfect; time was recorded [V]. This is the best evidence that people do not catch a wrong line on a review screen by themselves. It is voting, not shopping [I].
4. **Poly and others, 2020** (according to PubMed; [DOI](https://doi.org/10.2196/15653)). Read in full. A review of 23 studies of medication alerts shown to clinicians. **BEHAVIOUR**, from system logs. Overrides ran from 46.2% to 96.2%. Reviewers judged 29.4% to 100% of overrides appropriate. Commonest reasons: "will monitor", "patient has tolerated before" [V]. This is what happens to a checker that often fires when the person already knows [I].
5. **PACE, 2026** ([arXiv](https://arxiv.org/abs/2609.03293)). Introduction, method, both main result tables read; appendices not. Synthetic personas, no real users. Given the whole personal record, three small models handled 30.8%, 55.7% and 71.9% of the clashing requests correctly, and gave a wrong outcome on 5.2%, 3.8% and 18.0% of the harmless ones. Even when handed exactly the right facts, they passed 79.5%, 76.5% and 92.6% of the clashing requests. A **model test**, not human behaviour [V].

### Read in part, or second hand

- **M-Pesa name pop-up.** Reversal requests fell from 12,000 to 4,000 a day. Company figures, before and after, **OUTCOME**. The first design (a name on screen and 15 seconds to cancel by dialling) "wasn't working as intended". A Yes or No pop-up that must be answered did work [V, [TechCabal, Mar 2025](https://techcabal.com/?p=152951)]. No independent study found.
- **Lloyds survey**, 2,000 UK adults, 2022, **SELF-REPORT**: 8% had pressed on without more checks after a non-exact match; 24% would read "no match" as a sign of a scam [V, press report, [LBC](https://lbc.co.uk/business/78cdd992af7b442dbf1b755bd630b1ad)].
- **Vance and others, 2018**: 15-day field test of app-permission warnings. Adherence at the end was 55% with unchanging warnings and 76% with changing ones. **BEHAVIOUR**. University news and abstract only; the paper would not open [V for the [news page](https://news.byu.edu/news/study-android-users-how-get-people-pay-attention-mobile-security-notifications)].
- Two more reviews, abstracts only (according to PubMed): pooled override of drug-interaction alerts 90% ([DOI](https://doi.org/10.1177/14604582241263242)); drug-allergy alert overrides 43.7% to 97% ([DOI](https://doi.org/10.1016/j.ijmedinf.2021.104673)) [V, abstracts].
- From the earlier hard search, not re-opened by me [R]: Bernhard 2020 (6.6% reported a changed ballot unprompted; 73% to 86% caught it when they held a written list and were told to check); Adelman 2013 (a "right patient?" check cut wrong-patient orders by 16%, retyping by 41%); Akhawe and Felt 2013 (people click through 70% of often-wrong warnings and 9% to 23% of rarely-wrong ones).
- **Forgotten attachment.** I found no study that measures whether the prompt changes what people do. Only the 2006 prediction paper (abstract) and patents [V that I looked].

### What it adds up to [I]

- A notice that says "these two facts do not match", backed by a fact the person trusts, cut real slips at national scale twice (UK, Kenya). Both are before-and-after counts with no comparison group. In both, the true fact came from the provider, not from the person's own earlier words.
- People alone miss half or more of the changes on a review screen. People who hold a written list catch far more. This candidate is, in effect, the written list, held by a machine.
- A share of people click through even a correct notice. A notice that is often wrong for a good reason is waved away most of the time, and attention fades with repeats.
- Nobody has measured a mismatch notice on a booking or shop page.

---

## 9. False alarms

- **No measurement exists** of how often a booking differs from the calendar, the messages or the first search for a good reason [V that I found none].
- Good reasons are common in ordinary life [I]: you arrive the day before the event; you book for someone else; a gift goes to another address; the party shrank after the message; you searched 2 adults to see prices and book 4; the calendar entry is a hold; the flight lands the next day; time zones.
- The model side is not clean. In PACE, given the whole record, small models gave a wrong outcome on about 4% to 18% of harmless requests and on 18% to 55% of real clashes [V]. A helper that runs on every review page would raise a false flag on roughly 1 page in 6 to 1 in 25 at those rates [I, a rough reading across from a different task].
- What happens to often-wrong alerts is well measured: 46% to 96% overridden in medicine [V]; 70% clicked through for often-wrong browser warnings [R]; "message/click fatigue" at UK banks [V]; attention decays over 15 days unless the notice changes [V, abstract].
- "Shows both facts and lets you carry on" softens this. It does not remove it [I].

---

## 10. An ordinary day

[I, all of this section.]

On an ordinary day it does nothing. That is the design.

Most people reach a pay or book page a few times a week: food, a train, a parcel, a bill. Nearly all match. The helper stays silent. The person cannot see it working.

A true catch might come a few times a year at most. Dinner told to a friend as Friday, the table booked for Thursday because the site's date picker opened on today. A hotel that ends the day before the return flight. A parcel going to the old flat because the shop remembered it.

A false flag would come more often than a true catch, unless the checks are kept very narrow. "You told Sam 7 pm, this says 6:30" when you moved it by phone.

So the ordinary experience is: silence, an occasional wrong nudge, and once in a long while a save worth the price of a flight change. People value that kind of save highly afterwards. They rarely install anything for it beforehand.

---

## 11. How it could be built now, and what stands in the way

**Where it can be present at the moment.**

- **Desktop browsers: yes.** A Chrome, Edge or Firefox extension can read the page and speak on it [I, standard extension abilities].
- **iPhone: only inside Safari.** Safari takes web extensions on iPhone [R, not opened in this search]. Nothing can watch other apps. No third party can read iMessage.
- **Android phones: no, in Chrome.** Extension support was built for a "desktop" build of Chrome for Android, "not for phones or tablets" [V, [Chrome Unboxed](https://chromeunboxed.com/a-development-version-of-chrome-for-android-now-supports-extensions/), [Beebom, Apr 2025](https://beebom.com/google-bringing-chrome-extensions-to-android-desktop/)]. I found no 2026 report that phone Chrome takes extensions. Firefox and Edge on Android do take some [R].
- **Android, watching all apps: blocked by store rules.** Google Play says assistants are not accessibility tools, an app using the accessibility service needs a declaration and prominent consent, and any use that lets an app "autonomously initiate, plan, and execute actions or decisions is strictly prohibited" [V, [Play policy](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en)]. A read-only checker is not plainly banned, but it would be a hard review [I].
- Most bookings are made on phones [I, not checked]. So a desktop-only helper misses most of the moments.

**Where "what I already said" can come from.**

| Source | Can a third party read it in December 2026? |
|---|---|
| The first search on the same site (dates, people, place typed earlier in this session) | Yes. The extension saw it. No account access needed [I]. |
| Calendar | Yes, with the person's consent, read-only [I]. |
| Gmail | Yes, but it is a restricted scope. Google says: "Apps accessing restricted data from or through a third-party server must undergo an annual security assessment." Keeping all data on the device avoids the yearly assessment, not the verification [V, [Google](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification)]. |
| Messages to a person (iMessage, WhatsApp, texts) | Mostly no. Apple and Google can. A desktop extension could read a chat only if it is open in a web tab, which is fragile [I]. |

**A plain build** [I]: a desktop extension. It spots a review page (a pay, book or confirm button next to a date, a count, an amount or an address). A small model on the device pulls out those few fields. It compares them with the first search it saw and with calendar entries on those days. It speaks only on a hard conflict of the same kind of fact, and shows both. Nothing leaves the device.

**What stands in the way.**

1. Reading review pages on thousands of sites reliably.
2. Dates: formats, time zones, overnight arrivals, check-out day against event day.
3. False flags (section 9).
4. The best source, messages, is shut to outsiders.
5. Trust. It must read every page and the calendar or mail. Store review of broad permissions is slow.
6. Getting installed at all. Section 4 shows what happens to small neighbours.
7. Phones.
8. Google or Apple can add the compare step to helpers that already sit on the screen.

---

## 12. The best argument against

1. **It is a guard against a rare slip, and nobody shops for one.** The need evidence for bookings is company polls of "have you ever". The measured need is in payments, and banks have met it. Every small neighbour has 2 to 61 users. A product that is silent on nearly every day gives no reason to keep it and none to pay.
2. **The free old ways are good enough, and getting better.** Read the review page. Read the confirmation email. US flights can be cancelled free for 24 hours [R, earlier search]. China's railway now refunds a mistaken ticket free for 30 minutes [V]. Monzo gives an undo. And since 14 December 2026 Google's free agent tells you about a double-booking by itself once the confirmation lands [V]. An undo plus an after-the-fact nudge covers most of the harm with no reading of pages.
3. **A general assistant already does it when asked.** Siri AI and Gemini in Chrome can read the page and your calendar and mail. A saved skill makes it one click. The only thing left is "unasked". Google's Magic Cue is already unasked inside shopping apps, and its agent is already "quiet unless". Joining them needs no new technology. A small builder would be racing the two firms that own the page, the mail, the calendar and the messages.
4. **Does the person already know the answer?** In the true slip, no. That is the candidate's one strong point: half of people miss a wrong line on a review screen. But in most disagreements the person does know, and has a reason. Those are the alerts people learn to wave away, and then they wave away the real one.
5. **It cannot be there at the moment for most people.** Desktop only. Phones are closed to it.
6. **Its most distinctive source is closed.** "What I told someone" lives in iMessage and WhatsApp. Without it, what is left is "your calendar and your first search", and the calendar half died with Hipmunk and has 2 users today.
7. **Where the pattern works, the true fact came from the provider** (the bank's name on the account), not from the person's own earlier words. Nobody has shown that a clash with your own earlier words changes what you do on a booking page.

---

## 13. Scores, and one candidate or two

- **New: 5.** Not found in its exact form after a wide search. But the search was thin in patents, Google Play and China, and the nearest thing is a large company's product eleven days old.
- **People would use it: 3.** No count of the slip for bookings. Tiny use of every neighbour. Silent by design. Free substitutes.
- **Can be built: 5.** A narrow desktop version, yes (about 7). The candidate as written, with messages and on phones, no (about 3).

**One candidate or two.** One. This is the best-defined check inside "A second pair of eyes at the moment of pressing send, pay or book" (`eyes-before-the-button.md`). It should not be carried as a separate candidate [I].

**A sharper version** [I]. Trips only (flights, trains, hotels, tickets). Desktop browser. Compare the review page with two things only: the search you typed at the start on that site, and your calendar. On the device. Silent unless a date, a place or a head-count flatly disagrees. Show both. Drop messages (closed) and payments (banks do it). The narrowest piece of all, "this page no longer matches the search you started with", needs no account access. It would catch date-picker slips and sites that quietly change a date or a count. I found nothing that does that piece. I also found no number that says how often it happens.

---

## 14. Verdict

**Never done**, in the exact form described and in the sharpest form. Confidence about 6 in 10.

It sits on the border of two other verdicts. The comparison itself exists in research (PACE) and in prototypes (PayAble, the agent checkout checks), so "done only in research or demos" is arguable. And a large company shipped the after-the-booking version this month, so "being shipped by a large company now" may be true within a year [I].

---

## 15. What I could not find or open

**Not found:**

- Any count of wrong-date, wrong-place or wrong-party bookings from an airline, railway, hotel group or ticket seller.
- Any count of use of 12306's mistaken-purchase refund.
- Any figure from a parcel carrier on parcels sent to an old address. I did not search this well.
- How many US passengers use the 24-hour free cancellation.
- Any study that measures behaviour after a forgotten-attachment prompt.
- Any independent study of M-Pesa's name display.
- The method behind Pay.UK's 59%.
- Any measurement of how often a booking differs from a calendar or message for a good reason.
- Any study of a mismatch notice on a booking or shop page.
- A guest-side overlap warning on Booking.com, Expedia or Airbnb.

**Could not open:**

- Google Patents, every page and query ("Sorry"). Justia (blocked). So the patent search is thin: three front pages from the patent office's own copies.
- Pay.UK's page. Finextra. The Austrian central bank's paper (returned a web page, not the file). The full paper of Vance and others 2018. The full paper of Dredze and others 2006.
- Product Hunt pages. Android Authority, Android Headlines, SamMobile. NZ Herald.
- Four Chrome Web Store listings came back empty. Three had names close to this idea ("Safe Checkouts", "No Stress Booking", "Smart Checkout Guard"), so they are a loose end.
- Huawei support pages (menus only). One help-centre article behind a login.

**Not searched, or searched thinly:**

- Chinese app stores and phone assistants. Google Play directly. Edge, Opera and Safari extension lists (one or two limited searches).
- Google's library of Chrome skills, for a ready-made "check this against my calendar" skill.
- Comet, Dia and Opera's own pages.
- Corporate travel tools (Navan, Concur). One search, nothing opened.
- Hindi, Arabic, Indonesian and other languages not listed in section 2.

---

## 16. Sources opened and read in this search (58)

Google and Android: [Gemini agent post](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/); 9to5Google [14 Dec](https://9to5google.com/2026/12/14/gemini-app-agent/) and [15 Dec 2026](https://9to5google.com/2026/12/15/googles-gemini-agent-will-win-because-its-already-everywhere/); [Magic Cue post](https://blog.google/products-and-platforms/devices/pixel/google-pixel-magic-cue-ai-feature/); [Magic Cue store page](https://store.google.com/us/magazine/magic-cue?hl=en-US); [Magic Cue help](https://support.google.com/pixelphone/answer/16508057?hl=en); [Proactive Assistance help](https://support.google.com/pixelphone/answer/17579905?hl=en); [skills update](https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/); [skills launch](https://blog.google/products-and-platforms/products/chrome/skills-in-chrome/); [TNW on skills](https://thenextweb.com/news/gemini-chrome-skills-automatic-reference-files); [restricted scope rule](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification); [Play accessibility policy](https://support.google.com/googleplay/android-developer/answer/10964491?hl=en); [Beebom](https://beebom.com/google-bringing-chrome-extensions-to-android-desktop/); [Chrome Unboxed](https://chromeunboxed.com/a-development-version-of-chrome-for-android-now-supports-extensions/).

Other large makers: [Apple Newsroom](https://www.apple.com/newsroom/2026/12/things-to-try-with-siri-ai/); [Samsung Now Nudge](https://www.samsung.com/us/support/answer/ANS10010355/); [OpenAI dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/); [TechCrunch on dots](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/); [ChatGPT Atlas, Wikipedia](https://en.wikipedia.org/wiki/ChatGPT_Atlas); [MacRumors on Edge](https://www.macrumors.com/2025/10/24/microsoft-edge-copilot-mode-ai-browser/); [Honor YOYO](https://www.honor.com/cn/support/content/zh-cn15834945/).

Sellers' own checks: [PSR CP21/6](https://www.psr.org.uk/media/ehfnk4qh/cp21-6-confirmation-of-payee-call-for-views.pdf); [PSR CP26/2](https://www.psr.org.uk/media/ugtogbad/cp26-2-extending-specific-direction-17-july-2026.pdf); [LBC](https://lbc.co.uk/business/78cdd992af7b442dbf1b755bd630b1ad); [TechCabal on M-Pesa](https://techcabal.com/?p=152951); [RBI wiki](https://rbictg.atlassian.net/wiki/x/AQBNMwE); [12306, Science and Technology Daily](https://www.stdaily.com/web/gdxw/2026-01/18/content_463193.html); [China Daily](https://cn.chinadaily.com.cn/a/202602/05/WS698460d2a310942cc499e796.html); [Airbnb help](https://www.airbnb.com/help/article/4319); [YouCanBookMe overlay](https://ycbm.capacity.com/article/619193/overlay-your-availability-to-see-common-free-times); [Calendly mutual availability](https://calendly.com/help/mutual-availability-overview.html).

Studies: [Campbell and Byrne 2009](https://www.usenix.org/legacy/event/evtwote09/tech/full_papers/campbell.pdf); [Poly and others 2020](https://doi.org/10.2196/15653); [PACE](https://arxiv.org/abs/2609.03293); [BYU news on Vance and others](https://news.byu.edu/news/study-android-users-how-get-people-pay-attention-mobile-security-notifications); [Dredze and others, abstract](https://research.google/pubs/sorry-i-forgot-the-attachment-email-attachment-prediction/).

Need: [Travel Market Report](https://www.travelmarketreport.com/canada/articles/travel-fails-1-in-3-canadians-make-booking-errors-when-planning-trips-online); [Travel Weekly](https://www.travelweekly.com.au/article/skyscanner-reveals-the-top-booking-mistakes-made-by-aussie-travellers/); [Business Insider Japan](https://www.businessinsider.jp/article/2610-travel-failure-pre-departure-causes/); [Kokusen](https://www.kokusen.go.jp/news/data/n-20250318_1.html); [Intelligent CIO](https://www.intelligentcio.com/blog/2026/10/14/uk-organisations-report-over-26000-data-breaches-caused-by-staff-mistakes-since-2020/); [Morgan Lewis](https://www.morganlewis.com/blogs/sourcingatmorganlewis/2026/08/ai-concierge-services-who-is-liable-when-a-bot-books-the-wrong-vacation); [Points Path](https://pointspath.com/blog/ai-stress-test-trip-prompt); [date-picker gist](https://gist.github.com/RobertAKARobin/850a408e04d5414e67d308a2b5847378).

Small products, code and patents: Chrome Web Store listings [Booking paste helper](https://chromewebstore.google.com/detail/anddjcaaloogbnbfglfjibaneaiafeji), [Room Availability Checker](https://chromewebstore.google.com/detail/cokkpkgbfbkjjmcaiofdaebglhgcbchn), [Mates Rates Check](https://chromewebstore.google.com/detail/kkbimifhfngbadnfjfmebmmdjlfbcamn), [Reservation Validator](https://chromewebstore.google.com/detail/okjgogefkapliclabgbeflgenfdfcmge); [PayAble AI Guardian](https://github.com/miraclinejovita-svg/payable-ai-guardian); [Travel Itinerary Validator](https://github.com/nyuubi/travel-itinerary-validator); [LanguageTool date check](https://languagetool.org/development/api/org/languagetool/rules/AbstractDateCheckFilter.html); [Linguix](https://linguix.com/english/common-mistake/date_weekday); [Limoncelli 2014](https://everythingsysadmin.com/2014/10/wed-the-16th.html); patents [US 9,141,940](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9141940), [US 12,154,115](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12154115), [US 11,907,911](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11907911); Hipmunk obituaries [TechCrunch](https://techcrunch.com/2020/01/14/hipmunks-co-founders-tried-to-buy-it-back-before-the-shutdown/), [AFAR](https://www.afar.com/magazine/hipmunk-is-shutting-down-heres-everything-you-need-to-know).

App Store text for the apps named in section 4 was read through Apple's search service, not as separate pages.
