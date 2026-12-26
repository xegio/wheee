# Closing-day rescue: an attempt to prove it exists (the small and the far)

Researcher: the researcher. Date: 2026-12-26. Tags: verified, reported, inference.

## Running log
- GhostSweep (alternativeto page, listed Dec 2025, 0 likes): scans Gmail/Outlook for accounts, breaches, subscriptions, deletion links. Page does not mention closures, idle deadlines or export. [verified, listing page only]
- The shared page-fetch budget ran out early (100 an hour for all researchers); some pages below are known only from search results and are tagged reported.
- GitHub repository search by description and readme (English, Japanese, Korean) and Hacker News story search: only one-service rescue tools and general lists; nothing yet that joins a mailbox to closings. One-service tools for the coming close of Microsoft To Do (June 2027) appear in Nov-Dec 2026: onlyoung4u/todo-mover (9 stars), krupni/outdo (1), Ademcan31/lifeboat (0). [verified through the GitHub search interface]
- sunsetwatch/SunsetWatch (created 2026-12-04, 0 stars) and OsakaSaul/sunset-watch (created 2026-11-30, 0 stars): closing alerts for APIs used by programmers. [verified through the GitHub search interface]
- Leads from web search, all still to open: SunsetProof (echai.ventures), Sunset Radar and Zombify 2 (Product Hunt), Datareaper (GitHub), takeoutday.org, flaviocopes.com/shutdowns, 5W software shutdown study, Gould and Wiseman 2022 "Dealing with Digital Service Closure". [reported]
- Japan: Dengeki Online keeps a hand-made list of closing phone games (dengekionline.com/special/endofservice). Search in Japanese found lists and no tool that matches a person's own accounts. [reported]
- Korean, Chinese, German, Spanish searches on the problem and on the solution: help pages of single services and news; no tool. [reported]
- Sunset Radar (Product Hunt, 2025, 0 points, 1 follower): end-of-life dates for programming tools; for programmers, not personal accounts. [verified, Product Hunt page]
- Digital Takeout Day (takeoutday.org): a site with a reminder twice a year (May 8, November 8) to download your data everywhere, with manual guides per service. No matching to a person's accounts and no exporting. [verified, one page]
- Datareaper (GitHub, 11 commits): Gmail connection, but for finding data brokers and sending deletion requests. No closure or idle detection, no rescue of a person's things. [verified, project page]
- sunsetproof.com/pro ("Know Before Your SaaS Disappears"): the site could not be opened (its robots file did not answer). Search results show guides and alternatives for companies' software (OpsGenie, Delighted). [reported]
- danielrosehill/SaaS-Data-Export-Plugin (GitHub, created 2026-11-22, last push 2026-12-06, 0 stars): "Request your personal data exports from SaaS providers (one chat assistant first), via browser automation or guided manual steps". This is the pressing-the-export-button half, by an assistant plug-in, five weeks old. Its description says nothing of closures. [verified through the GitHub search interface; the project page itself did not open]
- vana-com/data-connect (created 2026-01-20, last push 2026-07-18, 26 stars): "open-source desktop app to export your personal data from across platforms. Local-first storage". Export half only. [verified through the GitHub search interface]
- timelinize/timelinize (created 2024-08-11, 3,732 stars; Hacker News 630 points on 2025-10-07): brings already exported data into one timeline. [verified through the GitHub and Hacker News interfaces]
- seanpm2001/Is-it-Takeout-Tuesday (2024, 6 stars): a reminder to export, no matching. [verified, same]
- 5W software shutdown notice study (public evidence observed 2026-11-21): 30 closings from 2023 to 2026, chosen by search; median notice 90.5 days; 2 under 30 days; 24 of 30 published export instructions; shortest were consumer products (Humane Ai Pin 10 days, Cohost 22, Sora 33, Revue 35). A PR agency's work, one coder, prepared with a chat assistant, not a fair sample. [verified, page opened through a reader that summarises]
- Google's assistant app, help page on schedules (stored copy of 2026-12-26): a "Gmail monitor" runs a task "when you receive an email that satisfies a Gmail filter". Mail and topic monitors are listed under the paid plans; up to 50 active schedules there, 10 otherwise; not available in the European Economic Area, the United Kingdom, Switzerland or Nigeria; 18 and over; personal accounts only. The page only links to separate articles on browser permissions and a remote computer and does not say whether a triggered task may sign in to a third service and download files. [verified, through a reader that summarises: https://support.google.com/gemini/answer/17094710?hl=en]
- Gould and Wiseman 2022, "Dealing with Digital Service Closure" (PACMHCI 6, CSCW2): online questionnaire, 55 complete answers, of whom 25 had a service close while they used it. The chance to download one's content ranked as the most important of seven factors (mean rank 2.818), a year's notice second (3.582). Some said they may have missed closing notices among other messages; some said moving was too much effort and they would start again. It proposes duties for the service (staged closing, readable exports, personal closing messages); it builds and tests no tool. Recruited from Reddit and Twitter, small, self-chosen. [verified, first 100,000 of 106,510 characters, through a reader that summarises: https://www.sjjg.uk/pdfs/service-closure-cscw22.pdf]

## Verdict: not found, within what was reachable

No product, add-on, project, patent or prototype was found that joins (a) a person's own accounts, (b) closing or idle-deletion notices and (c) getting the things out. [inference from the searches above]

What does exist, by part:
1. Knows your accounts from your mail: Paperweight (public launch post 2026-03-11, 2 points on Hacker News), GhostSweep, Find My Accounts, Yorba, and at least four tiny GitHub projects of 2026 (P-3G0/digital-footprint-cleaner, 2026-12-05, 1 star; revansyahfaris/digital-footprint-map; Cyberpunkph/digital-footprint-cleaner; Datareaper). In what was read, all aim at deleting accounts, not saving what is in them. [GhostSweep and Datareaper pages verified; dates and stars verified through interfaces; Yorba, Find My Accounts reported]
2. Knows what is closing: Dengeki's list, flaviocopes.com/shutdowns, SunsetProof (companies' software), SunsetWatch and Sunset Watch (programmers' interfaces, both weeks old). None shown to know a person's accounts. [mostly reported]
3. Gets things out: Vana's data-connect (26 stars), SaaS-Data-Export-Plugin (0 stars, five weeks old), and a one-off tool for each big closing. [verified through the GitHub interface]
4. Notices the letter: a large assistant can already be told once to watch the mailbox for such letters. That takes the noticing half from the idea for paying users in the countries served. [mechanism verified; that it does this job well was not tested]

## Claimed change
Real for noticing (see the assistant help page). Not established for rescuing: no page opened here says that a mail-triggered task may sign in to another service and bring files home without the person there. Sign-in codes, emailed download links that arrive days later, and password prompts before an export are the likely places it stops. [inference]

## Strongest honest form
Not a scanner and not a list. A rescue that begins with the letter: when a closing or idle-deletion letter lands (or is forwarded), it says what you have there and the last day, starts the service's own export, waits for the link that comes by mail, checks that the file opens and holds what it should, and puts it somewhere the person can look at it. The checking and the readable result are the parts nobody was seen to do. For most people this fires perhaps once a year or less, so it is better as one duty of a larger helper than as a product alone. [inference]

## Argument against
The closing service already writes to you. In the 5W sample 24 of 30 published export instructions and the median notice was 90.5 days. People who care use the button; people who ignore the letter may also not care. In the questionnaire some preferred to start again. A single-service tool appears within weeks of each big closing. The whole job is also one sentence to an assistant that can read mail and drive a browser. And it asks for full mail access and signed-in sessions, for a rare event. [verified facts as tagged above, the reasoning is inference]

## How sure, and what was not done
- About 6 in 10 that nothing small does the joined job. Searched in English, Japanese, Korean, Chinese, German and Spanish; 27 web searches; GitHub names, descriptions and some readmes; Hacker News stories.
- The shared page budget refused most fetches. NOT opened: Paperweight's, Yorba's and Find My Accounts' own pages, flaviocopes.com/shutdowns, sunsetproof.com, the Vana page, the SaaS-Data-Export-Plugin page. Any of these could hold a closing alert that was missed.
- No ratings or installs were counted in three countries' stores. No store was browsed directly; Naver, Baidu, Gitee and Firefox add-ons were not searched on their own sites. Product Hunt only through web search.
- Patents: one web search, nothing on point; no patent database was searched.
- One batch of GitHub queries ran the wrong list (a shared script had been replaced by another researcher's); the main ones were run again.
