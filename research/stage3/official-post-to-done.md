# Official post, from arriving to dealt with and findable

Stage 3 check: is this need already met by something that exists? Read on 25 December 2026.

Evidence tags used throughout: **[verified]** = I opened the source in this session and it states this. **[reported]** = a secondary source says so (or I only saw a search-result title). **[inference]** = my reasoning or unchecked background knowledge. Company-sponsored surveys are marked as such.

## The need

People need every official message that reaches them (letter, bill, statement, notice or form, on paper or on a screen, from a company, school, clinic or public office) to end up dealt with. Five jobs:

1. **Understand it**: what it is, whether it is genuine, whether it is right, what must be done and by when.
2. **Not lose it between opening and done**.
3. **Find it again** months or years later, with its facts.
4. **See the whole**: what is open, what recurs, which accounts, policies and obligations exist, for the person and for whoever would have to step in.
5. **Know what was done last time** when the same sender writes again.

## Search log

- Method: web searches for discovery, then every source below opened with curl and read as text (python3 + bs4). App adoption from the Apple iTunes Search/Lookup API and Google Play listing pages. 116 sources opened and logged with the project's readlog command.
- Search queries run (about 55), in English, German, Swedish, Danish, Norwegian, Dutch and Italian. Themes: each digital mailbox by name with user counts and features; scanning apps' 2025-2026 AI features; fileee, Evernote, paperless-ngx, Trustworthy Autopilot; "AI app household paperwork mail scan letter extract deadlines reminders 2026"; "KI App Behördenbriefe verstehen Fristen erkennen"; ChatGPT, Gemini and Apple features for reminders, memory and documents (including iOS 27 and Gemini's November 2026 task mode); Gmail bill summary cards; doxo, Prism, Mint Bills, Manilla, Papaya; Outbox, Zumbox, Volly, epost, Australia Post Digital Mailbox, doo, FileThis; surveys on late bills, lost paperwork, unopened post, how people store documents; advice-desk volumes; family AI assistant start-ups of 2026.
- Sites that refused or failed, and what I used instead: mastercard.com (403; Kivra's own page used for the user count), ftc.gov press release (404 through the proxy; a law-firm summary used), helpx.adobe.com (403; Adobe's community announcement used), paymentsdive.com (403), it-finanzmagazin.de (403; a mobiFlip summary of the same survey used), wearepay.uk (403; no replacement found), medium.com (403), macobserver.com (403), Wikipedia for e-Boks and Mint Bills (429), GitHub API (not enabled in this session; star counts taken from shields.io badge data), link.springer.com (503), billgo.com blog (404), kivra.se/en (404), OpenAI community thread (needs JavaScript, not read), MacPowerUsers forum page (needs JavaScript; its JSON endpoint read instead).
- Tooling note for the main session: the session scratchpad is shared by sibling agents. A helper named `gettext.py` in `scratchpad/tools/` shadows Python's standard `gettext` module, so any script run from that folder that imports `argparse` fails. I moved my own scripts to `scratchpad/optd/tools/` and ran them with `python3 -I`. I changed nothing that belonged to another agent.

## What exists

### A. Digital mailboxes run by states, postal services and banks

**Kivra (Sweden)**
- Does: receives letters and invoices from 61,667 senders, pays invoices in the app with BankID, "We remind you of every payment", "A payment in Kivra remains forever", uploads of the user's own documents kept until deleted, and a **shared mailbox** for a partner or an elderly relative ("You can make payments, remind about important things") [verified, kivra.se]. Jobs 2 (for payments), 3, and the "someone steps in" part of 4.
- Adoption: 6,545,129 users and 3.83 billion items on the live counter on kivra.se, 25 Dec 2026 [verified]. 957,452 App Store ratings in Sweden; 1M+ Android installs with 238K reviews [verified]. That is roughly three in four Swedish adults [inference from population].
- Falls short: nothing found on explaining a letter (a search for a Kivra AI summary feature found none) [inference from absence]; reminders are described for payments, not for other actions [verified wording]; covers only senders that use Kivra; paper post is outside it unless uploaded by hand.
- Status: active, growing (Mastercard receipts partnership announced November 2026 [reported, search result]).
- https://www.kivra.se/en/private/how-it-works/digital-bills-invoices

**Digital Post, e-Boks and mit.dk (Denmark)**
- Does: public authorities send to it by default; citizens are obliged to read it unless exempt [verified, lifeindenmark.borger.dk]. The state app offers folders, search, forwarding, switching to mailboxes you have read access to, and "save appointments from messages ... in your calendar ... don't forget important meetings, appointments or deadlines" [verified, App Store description]. e-Boks adds companies' mail, bill payment (card or Betalingsservice), signing, a multi-level folder tree, reading mail others have given access to, and uploads [verified, App Store description]. Read or read-and-write access can be given to a helper [verified, borger.dk]. Jobs 2 (partly), 3, sharing part of 4.
- Adoption: 4,880,886 citizens registered and 225,120 exempt (second half of 2026); about 253.8 million messages from authorities in 2025; 81% of citizens satisfied or very satisfied (2025 survey); 4,205,990 signed up for e-mail notice and 3,746,749 for text notice (31 Oct 2026) [verified, digst.dk]. e-Boks.dk has 589,567 App Store ratings in Denmark, mit.dk 55,626, the state's own app 811 [verified].
- Falls short: 225,120 exempt people still get paper [verified]; no explanation of content, no "open/done" state beyond read/unread and folders [inference from feature lists]; covers only what is sent digitally.
- Status: active, mandatory by default.
- https://en.digst.dk/systems/digital-post/digital-post-user-data/

**Digipost (Norway)**
- Does: letters from public and private senders, invoice payment, personal archive of received and uploaded documents; family or others can be given access to the mailbox [verified, Posten press release and App Store description]. Jobs 3, part of 2 and 4.
- Adoption: passed 3 million users in November 2023, about two in three inhabitants over 15 [verified, Posten]. 96,107 App Store ratings in Norway [verified].
- Falls short: "payment status is not updated in Digipost if you pay through another channel" [verified, digipost.no help]; competes with e-Boks for public post; no explanation or task tracking found.
- Status: active. The 3 million figure is three years old.
- https://www.mynewsdesk.com/no/posten-bring/pressreleases/digipost-passerer-tre-millioner-brukere-3285342

**Doccle (Belgium)**
- Does: documents from "more than 150 companies and government agencies", pay, sign, share, upload and scan own documents, "Payment reminder when the due date approaches", documents kept as long as wanted, free [verified, doccle.be and App Store description]. Jobs 2 (payments), 3, part of 4.
- Adoption: Belgian users up from 2.5 to 4.2 million since 2022 [verified, ITdaily 2026, quoting the company]. 117,830 App Store ratings in Belgium [verified].
- Falls short: only linked senders; nothing found on explaining content or tracking non-payment actions.
- Status: active, expanding to the Netherlands and (April 2027) Germany for business e-invoicing [verified, ITdaily].
- https://doccle.be/en-be/

**MijnOverheid Berichtenbox (Netherlands)**
- Does: inbox, archive and bin for government messages; attachments can be forwarded or saved [verified, App Store description]. Job 3 for government post.
- Adoption: more than 10 million accounts (May 2023), used on average 8 times a year [verified, Binnenlands Bestuur]. App: 382,115 ratings [verified].
- Falls short, with evidence: the National Ombudsman found in 2017 that more than 2 million people rarely or never checked it, that a new message stayed unread for over a year for almost one in three users, and that people got fines and debts as a result [verified, NOS 6 Sept 2017]. In 2020 a large share of the 3 million app users did not open post within six weeks [verified, Binnenlands Bestuur]. Both figures are old; I found no newer measurement.
- Status: active.
- https://nos.nl/artikel/2191693-aanmaningen-boetes-mensen-missen-massaal-digitale-post-van-overheid

**DigiLocker (India)**
- Does: a locker of issued documents. 72.43 crore (724 million) registered users, August 2026 [verified, Free Press Journal quoting the minister]; 100M+ Android installs [verified]. It holds certificates and licences rather than letters, bills or deadlines [inference, features not opened]. Job 3 for credentials only.
- https://www.freepressjournal.in/business/digilocker-crosses-7243-crore-users-umang-records-1166-crore-registrations-govt-informs-rajya-sabha

**Deutsche Post Briefankündigung, "Digitale Kopie", Postscan (Germany)**
- Does: a photo of the envelope before delivery, in the Post & DHL app and at GMX/Web.de; "almost 4 million users" in May 2024 [verified, heise]. Postscan opens and scans post for 15 euros a month [verified, heise].
- Falls short: the envelope only. "Digitale Kopie" (the letter content as PDF, since 2021) was shut at the end of June 2024 "because fewer and fewer of its business customers were using it" [verified, heise]. Nothing after delivery.
- https://www.heise.de/en/news/Post-Sendungen-per-E-Mail-Deutsche-Post-schaltet-Digitale-Kopie-ab-9719748.html

**USPS Informed Delivery (United States)**
- Does: greyscale images of the outside of letter-sized mail, "not the inside contents", plus parcel tracking [verified, facts.usps.com].
- Adoption: more than 74.8 million enrolled since 2017; 14.7 billion daily digest e-mails in fiscal 2025 [verified, USPS facts dated 15 May 2026].
- Falls short: no contents, no deadline, no archive of the letter itself. It tells you post is coming, nothing more.
- https://facts.usps.com/innovation/

### B. Scanning apps and what they do with a scan

- **Adobe Scan**: 100M+ Android installs, 3.05M reviews; 1,619,449 US App Store ratings [verified]. An "AI Assistant" in the Android app answers questions about one scanned document with citations [verified, Adobe community announcement dated 12 May 2026]. No reminder, sender grouping or tracking mentioned [verified absence in that announcement].
- **Genius Scan**: 10M+ Android installs; 1,387,737 US App Store ratings [verified]. Version 8 (May 2025) suggests a file name from the content by sending text to OpenAI; the maker says it has extracted data from receipts since 2020 [verified, maker's blog]. Naming only.
- **CamScanner**: 500M+ Android installs, 5.08M reviews [verified]. Features not opened.
- **Microsoft Lens**: retired. Removed from the stores on 9 February 2026; no new scans after 9 March 2026; Microsoft points to scanning in OneDrive [verified, Microsoft Support].
- **Google Drive scanner**: an AI-powered faster automatic scanner was in test in September 2025 [verified, 9to5Google]. Capture quality, not extraction.
- **Samsung**: "Document Scan" in the camera on Galaxy S26 and One UI 8.5 makes multi-page PDFs [verified, GSMArena April 2026]. Nothing on extraction.
- **Apple**: iOS 26 lets you share text or a web page to Reminders and get suggested reminders (iPhone 15 Pro or later) [verified, Apple Support]; Visual Intelligence can "create a calendar entry when you photograph something with dates and times" [verified, Tom's Guide]; iOS 27 adds "intelligent file and folder name suggestions" in Files [verified, 9to5Mac 8 Dec 2026].
- Summary: scanning apps reach hundreds of millions of people and do job 3 at the level of "a searchable, sensibly named PDF". None I read extracts a deadline, an amount and a reference into a record, sets the reminder by itself, groups by sender, or tracks an item to done [verified for the pages read; inference for CamScanner and Samsung].

### C. Document organisers that read what they store

- **fileee (Germany)**: scans or imports, "automatically recognises the document type and important details such as sender or invoice amount", sorts by sender, full-text search, reminds of "deadlines and payment targets" by push and "displays all open deadlines", shares with family [verified, fileee.com]. This is the closest established product to jobs 2, 3 and part of 4. Adoption: "More than 270,000 users" (company claim on its site); 100K+ Android installs with 852 reviews; 740 German App Store ratings; last app update 20 August 2026 [verified]. Against roughly 70 million German adults that is well under 1% [inference]. Does not explain a letter in plain language and does not record what was done [inference from feature pages]. https://en.fileee.com/fileee-fuer-dich
- **paperless-ngx** and add-ons: 50k GitHub stars; paperless-ai 6.3k, paperless-gpt 2.9k, Docspell 2.4k, Papra 5.9k [verified, shields.io badge data]. A 2023 Hacker News post drew 627 points and 182 comments [verified]. Self-hosted, so outside the reach of ordinary households in effort [inference]. Strong signal of demand among technical people. https://img.shields.io/github/stars/paperless-ngx/paperless-ngx.json
- **Evernote**: 100M+ Android installs [verified]; version 11 (October 2025) added AI features, one developed with OpenAI, and a long-awaited search tool, after years of decline and its 2022 sale to Bending Spoons [verified, Engadget]. A general notebook; nothing read on deadlines or official post.
- **Trustworthy ("Family Operating System", Autopilot)**: Autopilot "understands and categorizes household documents ... extracts key metadata and generates concise natural language summaries ... links each document to relevant household entities" [verified, company blog April 2024]. Plans: free (1 family member; "Intelligent Reminders" shown as not included, as far as the flattened plan table can be read), then 10, 20 and 40 dollars a month billed yearly [verified, pricing page]. Adoption: 10K+ Android installs, 26 reviews [verified]. Jobs 3 and 4 for those who pay and upload; very small use.  https://www.trustworthy.com/pricing
- **Dext** (500K+ Android installs [verified]), Hubdoc, Shoeboxed: receipt and invoice capture for businesses and accountants [inference; not opened]. A different job.
- **NotebookLM** ("Gemini Notebook", 50M+ Android installs [verified]): question answering over documents you add. Not a tracker [inference].
- **FileThis**: fetched statements from providers' sites; "shutting down at the end of the month" in a user's post of 8 August 2023 [verified, forum post]. Reason not found.

### D. General AI assistants and operating systems

- **Reach**: ChatGPT had 700 million weekly users at the time of OpenAI's 2025 study and three-quarters of conversations were practical guidance, information seeking and writing [verified, openai.com]; ChatGPT and Gemini each show 1B+ Android installs [verified].
- **How many use them for official letters**: Bitkom, representative phone survey of 1,004 adults in Germany, weeks 33-37 of 2026: 11% have used AI in dealing with authorities, another 27% can imagine it, 58% have not and cannot imagine it. Among the 109 users, 25% had letters from authorities explained [verified, bitkom.org 4 Nov 2026]. That puts "AI explained an authority's letter to me" at about 3% of German adults [inference: 11% x 25%, small subsample].
- **ChatGPT after the explanation**: scheduled tasks and reminders exist since early 2025, at first as a beta for paying users [verified, Popular Science, February 2025]. A "Library" keeps uploaded and created files and offers a searchable list (March 2026) [verified, PCWorld]; "Space" replaced it for higher plans in September 2026 [verified, Nerds Chalk]. Memory can draw on past chats, saved memories, Library files and connected apps such as Gmail, but "Memory does not retain every detail from every conversation" [verified, OpenAI Help Center, updated December 2026]. So a letter can be explained, a reminder set on request, and the file found again; nothing I read keeps a structured record per item, lists what is still open, or says it will notice that the same sender wrote last year.
- **Gemini and Google**: Gemini can add, edit and show tasks and reminders in Google Tasks and Samsung Reminder, including from a photo [verified, Gemini Help]. Gmail shows a **Bills summary card** with due date, total, account number, "Pay bill", "View bill" and "Remind me" (Google Tasks) [verified, Gmail Help and 9to5Google], but smart features are off by default in the European Economic Area, Japan, Switzerland and the UK [verified, Gmail Help]. "Personal Intelligence" connects Gemini to Gmail and Photos (beta, US, January 2026) [verified, Google blog]. On **17 November 2026** Google made "Tasks in Gemini" free "for hundreds of millions of people across the U.S., Japan, Korea, Canada, Australia, and India": forward e-mails to it and "every date was on my calendar", analyse billing statements, and a Google vice-president writes that his family uses it "to sort out medical bills, keep track of insurance renewals" [verified, Google blog]. Google adds that tasks can fail [verified]. This is five weeks old; no usage figures; Europe is not in the list.
- **Apple**: iOS 27's rebuilt Siri offers "personal context understanding: find what you need across Messages, Mail, Calendar, Notes, Reminders", on-screen awareness and app actions [verified, 9to5Mac 8 Dec 2026]. No feature in that list tracks documents, bills or deadlines.
- **Copilot, Claude, Meta AI, Samsung's assistant**: not checked individually.
- **Is it genuine?** Ask Silver (UK, 2024) checks a photo of a letter, text or leaflet for signs of a scam [verified, Which?]. No assistant can check a letter against the sender's own records [inference].

### E. Bill managers and bank apps

- **Autopay and online payment**: in the US, mail's share of household bill payments fell from 81% in 2000 to 13% in 2024; online by computer is 28%, and mobile and automatic deduction are each about 20% [verified, Brookings analysis of the USPS household survey]. For recurring bills, "dealt with" increasingly happens without anyone acting.
- **Photo transfer in German bank apps** (Gini): awareness 46.6% and active use 66.6% in 2025, up from 39.3% and 56.6% in March 2023 [reported: mobiFlip summarising a YouGov survey commissioned by Gini, the vendor]. Pays a photographed invoice; does not track it.
- **doxo**: 500K+ Android installs; 1,073 US App Store ratings [verified]. In August 2026 it agreed to pay 2.1 million dollars to settle FTC allegations that it used misleading search ads to pose as consumers' billers and added undisclosed fees [verified, Consumer Finance Monitor].
- **Papaya** (pay a bill from a photo): active, 118,517 US App Store ratings, updated 15 Dec 2026 [verified].
- **Mint Bills** (earlier Check): ended 30 June 2018; a company representative said they "did not see a high volume of users paying bills through Mint" [verified, Tiller, quoting Lifehacker].
- **Manilla**: closed 1 July 2014 [verified, TechCrunch]. **Prism**: "shutting down permanently" [reported, search-result title]; its old address now redirects to a business billing-data company [verified].

### F. Newcomers of 2025 and 2026 that describe themselves as AI for post or household paperwork

I looked up every app the searches returned. The App Store descriptions I read (the first thirteen rows) each promise some or all of the chain "photograph, explain, pull out deadline and amount, set a reminder"; Paperspell and PDF AI are broader document managers. For the Android-only listings I read only the title and the install count. Adoption on 25 Dec 2026 [all verified from store data]:

| App (first release) | Ratings or installs |
|---|---|
| PaperlessHero Scan Mail / Briefscanner Erinnerungen (Jan 2026) | 0 US ratings, 1 German |
| Sorted. (Mar 2026) | 0 |
| BriefAI: Scan Official Letters (Jun 2026) | 1 US rating |
| Mail Scanner & Smart Summary, listed as "Karen AI Translator" (Dec 2025) | 0 |
| Paperspell AI Document Manager (Mar 2025) | 0 US |
| skendy (Sep 2023, last update Jun 2024) | 0 |
| Billigent AI (May 2025, never updated) | 0 |
| SnapReminder (Feb 2026) | 0 |
| Papeer (mid 2025) | 3 German ratings |
| Postera (Jun 2026) | 0 |
| Bureaucracy Buddy: German Mail (Dec 2025) | 0 |
| xPlainly: Decode Letters (May 2026) | 0 iOS, 50+ Android installs |
| PDF AI / DocsAI (Jun 2025) | 0 |
| Mailrecap.co (Android) | 10+ installs |
| Docriva: Mail & Deadlines (Android) | 10+ installs |
| DocuGuru: AI Document Scanner (Android) | 50+ installs |
| DokuDex: Documents & Deadlines (Android) | 10+ installs |
| Behördenhelfer Checklisten (Android) | 10+ installs |

- **Totoy** (Vienna, 2023): explains official letters in 18 languages and answers follow-up questions [verified, Trending Topics]. Adoption not found.
- **Avec**: an e-mail app (8.4 million dollars raised) that extracts a due date from a message and brings it back that day; iOS and Gmail only, US and Canada [verified, TNW 19 Aug 2026].
- **Family assistants**: Nori says more than 200,000 families use its apps; its "Family Library can keep track of documents like school forms, medical records, bills" and "turn any photos or documents into calendar events and tasks" [verified, TechCrunch 8 Dec 2026, company figures]. Fambot connects e-mail, calendar and WhatsApp groups and gives a daily checklist [verified, TechCrunch 1 Sept 2026]. Ollie (7.5 million dollars) and Orbits (2 million) [reported, search results only]. These are aimed at family logistics, with paperwork as one part.

## What people do without software

- **The binder** (Germany): people keep on average 7.7 binders of bills, contracts and the like; 42% have four or five, 28% six to nine, 22% ten or more. 47% scan or photograph some of the paper they keep (19% regularly), 48% never. Of those who digitise, 69% just take a photo, 61% use a printer or scanner, 28% a dedicated app [verified, Bitkom representative survey of 1,004 people, May 2021]. Five years old.
- **How well it works** (US): 89% said they were at least fairly well organised; 40% could find a document at a moment's notice and 49% with a little looking; nearly a quarter had lost or forgotten critical paperwork; 16% had lost money or paid a charge because of poor paperwork organisation [verified, Consumer Reports national poll, March 2010]. Sixteen years old.
- **Paper is social, e-mail is private**: an ethnographic study found letters are shared around the household, while e-mail "tends to make people think in a more individualistic way" [verified, University of Surrey project summary]. This bears on job 4: paper on the table is visible to a partner; a message in one person's inbox is not.
- **What still comes on paper**: "transactions mail" fell from 24% to 14% of US household mail between 2010 and 2025; financial, medical, utility and insurance bills were 92% of the bills received by post in 2025 [verified, Brookings].
- **Advice desks**: Citizens Advice gave one-to-one advice to 2.4 million people in England and Wales in 2025-26, with an average of 6 interrelated problems each [verified]. Not specific to letters.
- **Avoidance**: "One in eight in debt are scared to open mail" [verified at headline level, Credit Connect January 2024, reporting UK debt-charity research].
- The pile, the fridge door, and photographing a letter to send to a relative: I found no measurement of any of them.

## Abandoned attempts and why they died

**Needed senders or the postal service to cooperate**
- **Zumbox** (US, 2009-2014): a digital mailbox for every street address. "The time and cost required to deliver on the vision is more than the market is prepared to invest"; it "struggled to attract consumers" even though free [verified, Post & Parcel].
- **Volly** (Pitney Bowes): consumer launch delayed in 2011 because research showed "it needs more mailers to use the service than it had initially thought" [verified, Post & Parcel]. Its end is not verified.
- **Manilla** (Hearst, 2011-2014): "unable to achieve the scale necessary to make the economics of the business viable" [verified, TechCrunch].
- **Canada Post epost** (2000-2022): ended December 2022; "other companies are now better suited"; "Banks have withdrawn from epost services as well"; all stored mail was removed [verified, Canada Post].
- **Digital Post Australia** (2012-2014): closed "citing a lack of consumer demand and support from organisations"; of 983 sending organisations, 977 were already clients of its owner [verified, Wikipedia].
- **Australia Post MyPost Digital Mailbox**: dropped free file storage and bill payment in 2017 and told users to move their documents [verified, iTnews]. Final closure not verified.
- **Deutsche Post "Digitale Kopie"** (2021-2024): too few business senders [verified, heise].

**People did not want it enough, or did not keep using it**
- **Outbox** (US, 2012-2014): collected, opened and scanned paper post for 4.99 dollars a month. Its own post: waitlist yield under 10%, more than 50 dollars per lead, "there wasn't enough demand to support the cost model" [verified, TechCrunch]. Other accounts blame the Postal Service's refusal to cooperate [reported, search-result titles from Techdirt and R Street].
- **doo** (Germany, 2011-2014): automatic collection and tagging of documents, 10 million dollars raised, 200,000 users; "download and user activity figures dropped like a knife after initial installations"; shut "for lack of traction" [verified, Tech.eu].
- **Mint Bills**: low volume of users paying bills there [verified via Tiller].
- **Zumbox** and **Digital Post Australia** belong here as well: both cited weak consumer take-up.

**Owner's decision, not lack of users**
- **Microsoft Lens** (2026): a much-used free scanner retired in favour of scanning inside OneDrive [verified].

**Unclear**: FileThis (2023), Prism.

Reading across them: the mailbox idea worked only where a state or a dominant bank-and-post alliance brought the senders (Sweden, Denmark, Norway, Belgium) and failed where a start-up or a postal operator had to recruit senders and users separately. Stand-alone organisers that asked users to feed them (doo) lost people after the first week. Archives died with the services.

## Signs of demand

- Where the mailbox exists it is used by most adults: Kivra 6.5 million, Denmark 4.9 million registered with 81% satisfied, Digipost 3 million, Doccle 4.2 million [verified].
- Scanning is a mass habit: Adobe Scan 100M+, CamScanner 500M+, Genius Scan 10M+ Android installs [verified].
- paperless-ngx at 50k stars: technical people build this for themselves [verified].
- At least 18 small apps for exactly this chain appeared in 2025-2026, plus funded family assistants [verified]. That is supply-side belief in demand. Their own adoption is near zero.
- 11% of German adults have used AI in dealing with authorities and 27% more would consider it [verified, Bitkom 2026].
- Late payment from forgetting: 32% of US consumers had paid a bill late in the past six months; of those, 23% "forgot their bill entirely" and 22% "mixed up due dates" (61% lacked money) [verified, LendingTree survey of about 1,600 people, 2022; a company survey].
- "60% of households have missed deadlines or faced penalties from disorganization"; "Just 52% of parents say they could quickly retrieve vital documents" [verified on the page; survey of 2,048 US families with children, July 2025, commissioned by Trustworthy, which sells the remedy].
- 91% of Americans "have lost money due to forgetfulness" [verified on the page; TopCashback survey, a cashback company; weak].
- Missed government messages leading to fines and debt in the Netherlands [verified, Ombudsman via NOS, 2017].

## The strongest case that the need is already met

1. In four countries a single free mailbox, used by most adults, delivers the message, notifies, takes the payment, reminds before the due date, keeps the document for good and lets a relative in. That is jobs 2 (for bills), 3 and the stepping-in part of 4, at population scale.
2. Most bills are no longer "dealt with" by a person at all. In the US only 13% of household bill payments go by post; automatic deduction and mobile each carry about a fifth.
3. Understanding is a solved capability and it is free. Assistants on more than a billion phones explain a photographed letter; Gemini adds the task or calendar entry on request; Gmail shows a bill's due date with a "Remind me" button; since 17 November 2026 Gemini's task mode is free in six countries and Google describes it sorting medical bills and tracking insurance renewals; iOS 27's Siri searches across Mail, Notes and Reminders.
4. Finding it again mostly works: 89% of Americans said they could find a document at once or with a little looking (2010), scans and photos are text-searchable, and ChatGPT now keeps a library of uploaded files.
5. Every dedicated attempt at the whole chain has met indifference: doo's users left after installing, Outbox's waitlist converted under 10%, Mint Bills saw low use, and eighteen 2025-2026 apps have essentially no ratings. If people felt this as a pressing gap, at least one of them would have users.

## The strongest case that it is not

1. Nothing in wide use keeps a state for each item. Outside bill payment, no mailbox, scanner or assistant I read marks a letter as "needs action by the 14th" and later "done", for the form to return, the appeal window, the renewal to confirm. The Danish calendar export is the nearest thing.
2. Jobs 4 and 5 are barely touched. A household-wide view of accounts, policies and obligations exists only in products with tiny adoption (Trustworthy 10K+ installs; fileee under 1% of German adults). I found nothing whose stated function is to record what was done and bring it back when the same sender writes again.
3. The mailbox route covers digital post from participating senders in a handful of countries. Germany, the US, the UK and most of the world have an envelope photo at best. And even a state mailbox is not "dealt with": in the Netherlands almost one in three users left a message unread for over a year (2017).
4. Use of AI for this is still small: about 3% of German adults have had an authority's letter explained by AI, and 58% say they would not use AI with authorities at all (2026).
5. The assistants do not promise to remember: "Memory does not retain every detail from every conversation". Each step (photograph, ask, ask for the reminder) is started by the person each time. Gemini's task mode is five weeks old, absent from Europe, and Google says tasks can fail. Gmail's bill card is off by default across Europe and Japan.
6. What still arrives on paper is the consequential part: financial, medical, utility and insurance bills are 92% of posted bills in the US.
7. Archives are not durable. epost, Manilla, Zumbox and Digital Post Australia deleted users' stored post when they closed; Australia Post withdrew storage; Microsoft retired Lens.
8. Failure is common and costs money: about a quarter of late payers simply forgot or mixed up dates; 16% had lost money through disorganised paperwork (2010).

## Verdict

| Job | Verdict | Why |
|---|---|---|
| 1. Understand it | **Partly met by widely used tools** | The capability exists, is free and sits on a billion phones, but measured use for official letters is about 3% of adults in Germany; "is it genuine, is it right" is weakly covered. |
| 2. Not lose it between opening and done | **Partly met by widely used tools** | Met for bills where autopay, a national mailbox with reminders, or Gmail's bill card applies. Not met for paper and for anything that is not a payment. |
| 3. Find it again with its facts | **Partly met by widely used tools** | National mailboxes, e-mail search and scanner apps make documents findable for very many people. The facts as a record (reference, amount, date, sender) exist only in fileee, paperless-ngx and similar, with little adoption. |
| 4. See the whole | **Exists but with little adoption** | Sharing a mailbox with a relative is met in Sweden, Denmark, Norway and Belgium. A register of what is open, what recurs and what the household holds exists only in Trustworthy, fileee and new family assistants, all small. |
| 5. Know what was done last time | **Nothing found** that does this as a stated function | By-sender archives and chat history let a determined person reconstruct it. |
| The chain | **Partly met by widely used tools** | Largely met for digitally delivered post from participating senders in four countries. Elsewhere and for paper, people assemble it by hand from a scanner, an assistant, a calendar and a binder. End-to-end products exist in number and have almost no users. The large platforms moved into this space during 2025-2026. |

Two things the evidence says plainly, without designing anything:
- The capability is not scarce. Eighteen small teams shipped it in two years and none found users; Google shipped a version to hundreds of millions in November 2026. A new build would not stand out by being able to read a letter and set a reminder.
- What is missing in wide use is persistence across time and people: item state, the household register, and the memory of what was done. I found no evidence either way on whether people would adopt that if it cost them no effort, because every past attempt cost effort.

**What would have to be different for this to count as met**: one of the things people already use (the national mailbox, the phone's assistant, the bank app) would have to keep each official item with its facts and its open or done state, cover paper as well as screen, stay available for years, and be reachable by a partner or helper. In Sweden or Denmark that is a short step from what exists. In Germany, the US or the UK it does not exist in wide use today.

## What I could not check

- Usage numbers for Gmail's bill cards, Gemini's task mode, ChatGPT tasks or Apple's suggested reminders. None are published. The claim that these are "widely used" rests on the reach of the apps, not on measured use of these features.
- How accurately assistants explain real official letters, and how often they get a deadline wrong.
- Whether Kivra, e-Boks, Digipost or Doccle have added any explanation of content. Searches found nothing; I did not open every feature page.
- Reddit, forums and app-review texts (not reachable or not read). The demand evidence is therefore surveys and adoption figures, not people's own words.
- Copilot, Claude, Meta AI and Samsung's assistant individually; CamScanner's and Samsung's features in detail; Sortd, Hubdoc, Shoeboxed and Docspell beyond install or star counts; NotebookLM's use for household paper.
- DigiLocker's features (only its user count was opened).
- Other national systems: Italy's IO app, Finland's Suomi.fi messages, France's Digiposte, the UK's NHS App and GOV.UK app, Australia's myGov inbox.
- The end of Volly, the final closure of Australia Post's Digital Mailbox, the reason FileThis closed, Prism's shutdown notice, and the primary account of Outbox's dispute with the Postal Service.
- UK Direct Debit reach (source refused). Gini's photo-transfer figures are second-hand and vendor-commissioned.
- Any measurement of piles, fridge doors, or photographing letters for a relative.
- Newer Dutch figures on unread Berichtenbox messages (the ones here are from 2017 and 2020). The German binder survey is from 2021 and the Consumer Reports poll from 2010.
- No fact in these notes came from stored memory.

## Sources

All opened on 25 December 2026.

Digital mailboxes
- Digital Post User-Data, Danish Agency for Digital Government: https://en.digst.dk/systems/digital-post/digital-post-user-data/
- Digital Post, Life in Denmark: https://lifeindenmark.borger.dk/apps-and-digital-services/digital-post
- Funktioner i Digital Post: https://www.borger.dk/hjaelp-og-vejledning/hvad-har-du-brug-for-hjaelp-til/digital-post/funktioner-i-digital-post
- Læse- og skriveadgang til Digital Post: https://www.borger.dk/hjaelp-og-vejledning/hvad-har-du-brug-for-hjaelp-til/digital-post/laese-skrive-adgang-til-digital-post
- Kivra, digital bills and invoices: https://www.kivra.se/en/private/how-it-works/digital-bills-invoices
- Kivra, shared mailbox: https://www.kivra.se/en/private/how-it-works/personal-settings/shared-mailbox
- Kivra, uploads: https://www.kivra.se/en/private/how-it-works/uploads
- Digipost passerer tre millioner brukere: https://www.mynewsdesk.com/no/posten-bring/pressreleases/digipost-passerer-tre-millioner-brukere-3285342
- Digipost, receiving and sending letters: https://www.digipost.no/en/consumer/help-and-contact/receiving-and-sending-letters
- Doccle: https://doccle.be/en-be/
- Doccle expands to Germany, ITdaily: https://itdaily.com/news/business/doccle-germany-e-invoicing/
- 10 miljoen gebruikers MijnOverheid: https://www.binnenlandsbestuur.nl/digitaal/informatiehuishouding/10-miljoen-gebruikers-mijnoverheid
- Berichtenbox matig gelezen: https://www.binnenlandsbestuur.nl/digitaal/bestuurlijke-vernieuwing/berichtenbox-matig-gelezen
- NOS on missed digital government post: https://nos.nl/artikel/2191693-aanmaningen-boetes-mensen-missen-massaal-digitale-post-van-overheid
- DigiLocker crosses 72.43 crore users: https://www.freepressjournal.in/business/digilocker-crosses-7243-crore-users-umang-records-1166-crore-registrations-govt-informs-rajya-sabha
- heise on Deutsche Post's "digital copy": https://www.heise.de/en/news/Post-Sendungen-per-E-Mail-Deutsche-Post-schaltet-Digitale-Kopie-ab-9719748.html
- Deutsche Post, digital letter services help: https://www.deutschepost.de/de/hilfe-kundenservice/digitale-briefservices.html
- USPS Postal Facts, innovation: https://facts.usps.com/innovation/

Scanning apps, organisers, assistants
- Retirement of Microsoft Lens: https://support.microsoft.com/en-gb/topic/retirement-of-microsoft-lens-fc965de7-499d-4d38-aeae-f6e48271652d
- Adobe Scan AI Assistant announcement: https://community.adobe.com/announcements-516/ask-your-scans-anything-meet-adobe-scan-ai-assistant-1561233
- Genius Scan 8: https://blog.thegrizzlylabs.com/2025/05/genius-scan-8-genius-renaming.html
- Google Drive AI scanner test: https://9to5google.com/2025/09/29/google-drive-testing-ai-scanner/
- Samsung Document Scan: https://www.gsmarena.com/samsung_galaxy_s26_series_document_scan_feature_old_models-news-72549.php
- Apple, suggested reminders in iOS 26: https://support.apple.com/en-us/124025
- Tom's Guide on Visual Intelligence: https://www.tomsguide.com/phones/iphones/apple-intelligences-best-feature-gains-new-powers-in-ios-26-whats-new-with-visual-intelligence
- 9to5Mac, Apple Intelligence in iOS 27: https://9to5mac.com/2026/12/08/apple-intelligence-has-20-brand-new-features-in-ios-27-heres-the-full-list/
- fileee: https://en.fileee.com/ and https://en.fileee.com/fileee-fuer-dich
- Star counts (badge data): https://img.shields.io/github/stars/paperless-ngx/paperless-ngx.json (and the same address for clusterzx/paperless-ai, icereed/paperless-gpt, eikek/docspell, papra-hq/papra)
- Hacker News search: https://hn.algolia.com/api/v1/search?query=paperless-ngx&tags=story&hitsPerPage=6
- Engadget on Evernote v11: https://www.engadget.com/evernotes-biggest-update-since-2020-goes-all-in-on-ai-180000340.html
- Trustworthy Autopilot: https://www.trustworthy.com/blog/autopilot ; pricing: https://www.trustworthy.com/pricing ; survey: https://www.trustworthy.com/resilience
- FileThis shutting down (forum): https://talk.macpowerusers.com/t/filethis-shutting-down-replacement-ideas/34452
- How people are using ChatGPT: https://openai.com/index/how-people-are-using-chatgpt/
- Memory in ChatGPT: https://help.openai.com/en/articles/8590148-memory-in-chatgpt
- ChatGPT tasks and reminders, Popular Science: https://www.popsci.com/diy/how-to-set-up-reminders-in-chatgpt/
- ChatGPT Library, PCWorld: https://www.pcworld.com/article/3097976/chatgpt-just-added-a-locker-for-file-uploads.html
- ChatGPT Space: https://nerdschalk.com/chatgpt-space-announced/
- Gemini tasks and reminders help: https://support.google.com/gemini/answer/15230285
- Gemini Personal Intelligence: https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/
- Put Gemini to work for you (17 Nov 2026): https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/
- Gmail summary cards: https://support.google.com/mail/answer/15195630?hl=en
- Gmail bills card, 9to5Google: https://9to5google.com/2025/02/14/gmail-bills-summary-card/
- Bitkom, AI help with official language and letters (4 Nov 2026): https://www.bitkom.org/Presse/Presseinformation/KI-Hilfe-Amtsdeutsch-und-Behoerdenschreiben
- Which? on Ask Silver: https://www.which.co.uk/news/article/how-a-150000-scam-inspired-a-tool-that-could-help-you-avoid-fraud-aJaSR9Q3xy3L

Newcomers
- TNW on Avec: https://thenextweb.com/news/avec-never-forget-anything-email-deadlines-privacy
- Totoy: https://www.trendingtopics.eu/wiener-ki-app-totoy-erklaert-behoerdenbriefe-in-der-muttersprache/
- Nori: https://techcrunch.com/2026/12/08/nori-launches-an-ai-agent-to-help-families-manage-their-everyday-lives/
- Fambot: https://techcrunch.com/2026/09/01/fambot-introduces-an-ai-chief-of-staff-for-families/
- App Store lookups: https://itunes.apple.com/lookup?id=6758307043,6745841430,6759054138,6757674090,6755808186,6737549507,6449485579,6745528779,6758023554&country=us ; https://itunes.apple.com/lookup?id=6757674090,6745841430,6758307043&country=de ; https://itunes.apple.com/lookup?id=6768274889,6756278057,6764679503,6746380492,1501681835&country=us
- Google Play listings (https://play.google.com/store/apps/details?id= followed by): com.mailrecap, com.docriva.app, ch.docuguru.app, app.xplainly, com.archio.app, de.checkde.master

Adoption lookups for established apps
- iTunes Search and Lookup API (https://itunes.apple.com/search and /lookup): fileee (DE), Kivra (SE), Digital Post, e-Boks and mit.dk (DK), Digipost (NO), Doccle (BE), Berichtenbox (NL), DigiLocker (IN), Informed Delivery, Adobe Scan, Genius Scan, Papaya, doxo (US), Post & DHL (DE)
- Google Play listings: com.fileee.android.simpleimport, com.kivra.Kivra, com.adobe.scan.android, com.thegrizzlylabs.geniusscan.free, com.intsig.camscanner, com.evernote, com.doxo.android, com.trustworthy.app, com.openai.chatgpt, com.google.android.apps.bard, com.google.android.apps.labs.language.tailwind, com.receiptbank.android, com.digilocker.android

Bills, paper and people
- Brookings, what American households still use the mail for: https://www.brookings.edu/articles/beyond-the-balance-sheet-what-american-households-still-use-the-mail-for/
- mobiFlip on photo transfer: https://www.mobiflip.de/banking-apps-fotoueberweisung-punktet-bei-den-nutzern/
- Doxo settles FTC complaint: https://www.consumerfinancemonitor.com/2026/08/28/online-bill-payment-company-doxo-settles-ftc-complaint/
- Tiller on the end of Mint Bill Pay: https://tiller.com/2018-5-9-alternatives-now-that-mint-bill-pay-is-discontinued/
- LendingTree late bills study: https://www.lendingtree.com/personal/late-bills-study/
- TopCashback "forgetfulness tax" report: https://www.kjrh.com/money/consumer/new-study-examines-the-cost-of-the-forgetfulness-tax
- Bitkom, paper documents at home (2021): https://www.bitkom.org/Presse/Presseinformation/Abschied-vom-Papierberg-Fast-die-Haelfte-der-Bevoelkerung-digitalisiert-Dokumente
- Consumer Reports paperwork poll (2010): https://www.prnewswire.com/news-releases/consumer-reports-money-adviser-survey-disorganized-financial-paperwork-is-costing-americans-money-88264812.html
- University of Surrey, the affordances of paper mail: https://www.surrey.ac.uk/digital-world-research-centre/funded-projects/affordances-paper-mail
- Citizens Advice, all our impact: https://www.citizensadvice.org.uk/about-us/information/all-our-impact/
- Credit Connect on fear of opening mail: https://www.credit-connect.co.uk/news/one-in-eight-in-debt-are-scared-to-open-mail-due-to-their-finances/

Abandoned attempts
- Outbox: https://techcrunch.com/2014/01/21/outbox-shuts-down/
- Zumbox: https://postandparcel.info/60813/news/us-digital-postal-mail-provider-zumbox-to-close-down/
- Volly: https://postandparcel.info/42178/news/pitney-bowes-to-delay-volly-consumer-launch-to-2012/
- Manilla: https://techcrunch.com/2014/05/09/manilla-shuts-down/
- Canada Post epost: https://www.canadapost-postescanada.ca/cpc/en/personal/manage-mail/epost.page and https://www.iphoneincanada.ca/2022/02/07/canada-post-epost-service-and-apps-are-shutting-down-this-year/
- Digital Post Australia: https://en.wikipedia.org/wiki/Digital_Post_Australia
- Australia Post MyPost: https://www.itnews.com.au/news/auspost-is-ditching-free-file-storage-bill-payments-in-mypost-471391
- doo: https://tech.eu/2014/02/17/doo-dead/
