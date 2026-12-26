# Everything Google closed: notes

By the researcher, 26 December 2026. The rows are in google-ledger.md. Tags: **verified** (the source was opened and says so), **reported** (a secondary source or a search result says so), **inference** (the researcher's own reasoning).

## Result

**No candidate.** 419 rows were coded, 11 were kept for a closer look, and none passed. For most, something with many users does the job today. For the rest, the difference since the death is real but the wish for the thing is not shown. The fullest cases are written out below so that nobody has to repeat them.

## 1. What was obtained, and from where

| Part | Source | Rows | How complete |
|---|---|---|---|
| 1 | The data file of the "Killed by Google" list, on GitHub | 312 | Complete: every entry in the file (verified) |
| 2 | Wikipedia, "List of Google products", discontinued sections, raw text | 52 more | The section was read whole. Rows already in part 1 were matched by eye, so a few renamed ones may be missing or double |
| 3 | Google Labs experiments, 2002 to 2011 | 27 more | **Partial.** Wikipedia's Labs page has no list, neither today nor in a November 2011 version. Names come from a 2011 report on the closing, two retrospectives, and recall |
| 4 | Area 120 | 16 more | **Partial.** Wikipedia says over 200 ideas were funded and names 15 (verified). Most were never made public by name, as far as the researcher could see |
| 5 | Gmail Labs, YouTube tests, small phone experiments | 12 more | **From recall.** Not asked for, added because these were tools for one person. No list was found |

**How rows were judged.** One reading of the register's own sentence, with no search per row. Rows were then kept if an ordinary person alone got the value and the closing was the owner's choice. Products that earlier strands of this project had already searched (Google Now, Inbox, Google Trips, Google Clips, Google Health, PowerMeter, Datally, Science Journal, Paper Phone) were coded from that work and not dug again.

**Counts.** L 157, B 105, P 70, N 31, A 19, U 16, G 7, K 6, K? 5, T 3. Total 419.

## 2. The eleven kept rows, looked at closely

### 2.1 Living Stories (December 2009 to February 2010). Nearest miss
- **What it did.** One page for each running news story, with a summary and a timeline. It remembered what the reader had already seen and could mark or filter the new parts (verified, Wikipedia).
- **Who and what happened.** Google with The New York Times and The Washington Post. The two papers wound down the Labs version after about three months, and the code was given away on 17 February 2010 (verified, Google Open Source Blog). Google said 75% of the people who sent feedback preferred the form to an ordinary online article (verified, same post). Those are people who chose to write in, so the figure is not a measure of the public (inference).
- **Why it died.** Google gave no failure as a reason: it called the Labs version a test. It needed each publisher to build and edit the pages by hand, and Wikipedia notes that publishers could lose advertising, because the form does not send readers to the articles (verified that the page says so). Circa, which did much the same from 2012 to 2015, is in an earlier strand.
- **What is different.** The merging and the "what is new" can be done by a model on the phone, with no publisher taking part. This has already been built: **NewsGator** (October 2026) groups all reports of one event into one story, keeps the summary up to date, and runs on the device with no account. It has 1 US rating. **Signal News** (March 2026), with story timelines and "You're caught up", has 0. **Asaori** (November 2026), which moves stories you have read down, has 0 (verified, Apple's lookup service).
- **Is the need real?** Weakly shown. 42% say they sometimes or often avoid the news (verified, Digital News Report 2026), but the text read does not say that being unable to follow is a main reason. Only 27% are interested in summaries of articles and 18% in asking a chatbot about news (verified, 2025 report). The same report says under-35s are much more likely to find news too hard to follow, with no figure in the text.
- **Verdict: fails.** An assistant answers "what is new about this since June" when asked (inference, not tested). The large news apps have the readers: Google News 226,108 US ratings and Ground News 49,827 (verified). The only thing left is that nobody has to ask, and there is no evidence that people want that much.
- Scores: need 4, use 4, different now 7, can be built 7.

### 2.2 Android Auto for phone screens (2019 to 2022) and the driving mode that followed. Fails: it lives on
- **What it did.** Big buttons, maps, music and messages read aloud, on the phone itself, for cars with no smart screen.
- **What happened.** In mid-2022 Google said phone users "will be transitioned to Google Assistant driving mode" (verified, 9to5Google). That mode lost its app launcher in February 2024 and was gone by April 2025. Google: "This is an intentional removal that is part of the Gemini transition" (verified, Android Central, quoting 9to5Google). So this was the owner's strategy twice, and not a lack of drivers with old cars. The average US vehicle was 12.8 years old in 2025 (reported, S&P Global Mobility, title only).
- **What does it today.** **AutoZen** offers itself as a replacement for exactly this: over 1 million installs on Google Play, 4.3 stars, updated 24 December 2026. It reads messages aloud and takes spoken replies (verified). A reviewer: "Still keep it on my phone for when I drive older vehicles at my job" (verified). Google has also put a talking helper into Maps navigation on phones, Android and iPhone, for stops on the way, calendar entries and traffic reports (verified, Google; that page says nothing of messages or music).
- **Verdict: fails** on "a living copy with many users". What is different (free talk with the phone) is being shipped by the same owner. No iPhone copy was checked, because Apple's search stopped answering.

### 2.3 Google Audio Indexing (Labs, September 2008), turned towards your own videos. Near miss
- **What it did.** Found spoken words inside YouTube videos, mostly political speeches, and jumped to the moment (verified, Google Operating System blog). It was "far from being perfect": "free" was heard as "forty" (verified). A reader wrote in 2012 that it had "gone off the radar" (verified). No closing date or reason was found.
- **What is different.** Good speech recognition runs on the phone at no cost, so every film a family ever took could be searched by what was said in it.
- **What exists.** For your own videos on the iPhone: Recap (January 2026, 1 rating), VideoQuery (February 2025, 1), VideoScript (December 2024, 0) (verified, Apple's lookup service). Google Drive has had searchable transcripts for videos with captions, also for personal accounts, since February 2025 (verified, PhoneArena), one video at a time as far as the article says. For public videos the transcript is a normal feature.
- **Verdict: fails.** One search for people asking for this in Google Photos found no real request. The earlier strand on hearing one person's voice in family films covers the version with feeling in it.
- Scores: need 4, use 4, different now 8, can be built 8.

### 2.4 Mail Goggles (Gmail Labs, October 2008 to about May 2012). Fails
- **What it did.** Late at night it asked for a few sums before it would send your mail (reported, press headlines of October 2008).
- **What happened.** Retired with seven other Labs features that, the report says, never became popular (verified as a paraphrase, The Next Web, 1 May 2012).
- **What is different.** A model on the phone can judge the message itself, in place of the hour.
- **What exists.** A pile of unused copies: Text Regret (7 ratings), Subtext (22), Toxicity (2), Tonely (1), and Don't Send, ToneCheck, FeelWrite, mindfulAI Keyboard, Toximeter and VibeKey, all 0 (verified, Apple's lookup service). An earlier strand found Chrome add-ons of the same kind with 5 to 151 users.
- **Verdict: fails.** A dozen tries and no takers. A person in a temper does not open an app that slows them down (inference). No sound survey of regretted messages was found in one search.

### 2.5 Picasa (2002 to 2016). Fails: many living copies
- Loved, and still used after its death. One photographer in 2020 kept a quarter of a million pictures in it, because it shows them "lightning fast", watches the drives by itself and needs no import (verified, PetaPixel).
- Tonfotos, which sells a rival, lists eleven alternatives, five of them free (verified). Phones and Google Photos do the job for most people (inference). The lost part, speed over folders on your own disk, matters to people who keep pictures on a computer, and nothing has changed that would bring them more.

### 2.6 Google Desktop (2004 to 2011). Fails: the system does it
- Searched files, mail, chats and copies of every page visited. The reasons given: data moved online, and the operating systems got search of their own (reported, SlashGear, on Google's post). A 2010 post on its likely end drew 73 comments, many from people who depended on it for old Outlook mail (verified).
- The cause of death is stronger today than it was then. The wider wish, to find again anything ever seen, was searched by an earlier strand (Rewind, Recall) and dropped.

### 2.7 Field Trip (2012 to 2019). Already settled
- Two earlier strands judged it. Summer AI does the same thing and had 19 ratings in two and a half years. The first search here brought up nothing that changes this.

### 2.8 Google Photos Print (2020). Not dead
- The register lists it as killed, because the trial at $7.99 a month ended in June 2020. It came back that October at $6.99 as the premium print series, with more control because users had asked for it (verified, TechCrunch). Google's help page still describes it as current: ten photos chosen by software, by post each month, in the US only (verified; the page has no date). **This row of the register is wrong or out of date.**

### 2.9 Stack (2021 to September 2024). Fails: many scanners
- Named each scanned paper, sorted it and pulled out dates and amounts. Google said Drive now scans; the report notes that Drive had no naming, sorting or reading of details (verified, Android Authority, June 2024). So the loved part did die. But scanners with receipt reading have large use, for example SimplyWise with 39,281 US ratings and SwiftScan with 18,936 (verified). It is also a filing habit to keep up.

### 2.10 Google Fast Flip and BumpTop. Dropped without a search
- Fast Flip was a way to look at pages, and the feed replaced it. BumpTop was a desk with piles in three dimensions; it was admired, but nothing today removes the reason people did not need it (both inference).

### 2.11 YouTube Audio Preview (2008). Dropped
- It read your comment aloud before you posted it. One search for a tool that lets you hear your own message as the other person may hear it found tone checkers and message readers, but no exact match. See the leads.

## 3. What the register shows (inference)

- Google mostly closed things it had copies of. Nearly two thirds of the rows (262 of 419) are either still done by something popular or were never for ordinary people.
- Where one person alone got the value, Google usually closed the product because a bigger product of its own took the job (Picasa, Stack, Desktop, Android Auto on the phone, Google Trips). That is good for the owner and rarely leaves a hole.
- The rows that needed other people (70) are the largest group of true failures. They are outside this project's rules.
- Where a hole was left, small makers have often filled it already, and in 2025 and 2026 with several copies at once and almost no users (Mail Goggles, Living Stories, Audio Indexing).

## 4. Leads for "never done" (not checked beyond the search named)

- Hear your own message read back in the way a tired or worried reader would hear it, before you send it. One search, no exact match. The unused tone checkers above are a warning.

## 5. What could not be opened

- **Wikipedia's public query interface** answered "too many requests" on the first try. It was left alone. The ordinary page address for raw text worked later, and that was used.
- **The Internet Archive.** The availability service timed out and the page copy closed the connection, so the real Google Labs front pages, with the full list of experiments, were not seen. This is the largest gap.
- **Apple's store search** answered three of ten wordings and then stopped. Its lookup by number kept working. So the store checks here rest mostly on apps found by web search.
- **Reader comments** at 9to5Google and Android Authority did not load.
- Several pages were read through a tool that gives an extract, not the whole text. Figures above come from those extracts.

## 6. Limits

- 22 web searches of the 35 allowed, all in English.
- Codes for about 408 rows rest on one reading and general knowledge. A wrong L is the likeliest mistake: "something popular does this" was not checked row by row.
- Google Labs and Area 120 are far from complete.

## Sources

- Killed by Google data: https://raw.githubusercontent.com/codyogden/killedbygoogle/main/graveyard.json
- Google products: https://en.wikipedia.org/wiki/List_of_Google_products
- Area 120: https://en.wikipedia.org/wiki/Area_120
- Labs closing: https://googlesystem.blogspot.com/2011/08/whats-next-for-google-labs-projects.html
- Labs retrospective: https://hongkiat.com/blog/google-labs-experiments
- Closed services to 2015: https://gigazine.net/gsc_news/en/20150309-google-memorial
- Living Stories: https://opensource.googleblog.com/2010/02/open-sourcing-living-stories.html?m=0 and https://en.wikipedia.org/wiki/Living_Stories
- News reports: https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/dnr-executive-summary and https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary
- NewsGator: https://apps.apple.com/app/id6816198546
- Android Auto on phones: https://9to5google.com/2022/06/02/android-auto-for-phone-screens-shut-down/
- Driving mode: https://www.androidcentral.com/apps-software/google-assistant/google-officially-killed-driving-mode-after-stripping-most-of-its-features-in-2024
- AutoZen: https://play.google.com/store/apps/details?id=com.zenthek.autozen
- Talking navigation: https://blog.google/products-and-platforms/products/maps/gemini-navigation-global/
- Vehicle age: https://press.spglobal.com/2025-05-21-U-S-Vehicle-Age-Rises-Again-to-12-8-Years-in-2025%2C-According-to-S-P-Global-Mobility
- Audio Indexing: https://googlesystem.blogspot.com/2008/09/google-audio-indexing.html
- Drive transcripts: https://www.phonearena.com/news/finding-something-said-in-your-videos-will-now-be-easier-with-this-google-drive-update_id167934
- Mail Goggles: https://thenextweb.com/news/gmail-automatic-message-translation-comes-out-of-labs-mail-goggles-not-so-lucky
- Picasa: https://petapixel.com/2020/09/24/why-im-still-using-picasa-in-2020/ and https://tonfotos.com/articles/picasa_alternative/
- Google Desktop: https://www.slashgear.com/1628912/why-google-discontinued-desktop-app and https://googlesystem.blogspot.com/2010/09/10-reasons-why-google-desktop-will-be.html
- Photos Print: https://techcrunch.com/2020/10/20/google-photos-revives-its-prints-subscription-service-expands-same-day-print-options and https://support.google.com/photos/answer/9690421
- Stack: https://www.androidauthority.com/google-kills-yet-another-app-stack-pdf-scanner-3454879/
