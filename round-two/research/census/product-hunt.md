# Product Hunt census: notes

By the researcher, 26 December 2026. Tags: **verified** (the source was opened and says so), **reported** (a secondary source says so, or only a search result was seen), **inference** (own reasoning).

**Result: no candidate passes.** 2,306 rows were coded, 39 marked K or K?, and the best of those were looked into. Each fell to one of three things: a living copy with many users, an assistant or the phone itself that now does the job, or copies that have been there for years with no users.

## What was got, and from where

| Years | Rows | Source | What it holds |
|---|---|---|---|
| 2014 to 2021 | 76,822 | The TidyTuesday copy of the "product hunt products" dataset: https://raw.githubusercontent.com/rfordatascience/tidytuesday/main/data/2022/2022-10-04/product_hunt.csv | name, votes as of January 2022, tags, description (**verified**) |
| 2015 to 2019 | 21,747 | A public dataset, https://huggingface.co/datasets/lumalik/Product-Hunt-Data | name, tagline, votes, website, and a check of about May 2024 marking the site Up or Down; 8,054 are Down (**verified**) |
| 2022 | 10,495 | The twelve monthly pages reached from https://hunted.space/history-monthly | name, tagline, votes; no tags (**verified**) |

Hunted.space keeps a "Product Hunt Graveyard" (https://hunted.space/product-hunt-graveyard). On 25 December 2026 it had checked 3,256 of 138,806 launches and had confirmed none as down, so it is no use yet (**verified**).

This is close to the whole register. Limits: most 2014 rows have no description, so they were judged by name alone. The Up or Down check covers 2015 to 2019 only and has errors: it marks Pexels as down.

## How rows were chosen

1. A filter on tags and words took out launches for developers, marketing, design, teams, hiring, crypto, games and books. 37,469 launches were left. The filter will have lost some consumer products that carried a trade tag.
2. Part 1 of the ledger: the 125 with the most votes in each year, 2014 to 2022. That is 1,125 rows, all coded.
3. Part 2: every other launch of 2015 to 2019 with 230 votes or more whose site was marked Down, after a second word filter took out more hardware, habit trackers, social apps and brand names. That is 1,181 rows, all coded.
4. Another 2,025 launches of 2014 and 2020 to 2022 (130 or 190 votes and up) were printed out. Most were skimmed for a K and part of the 2022 list was not seen. They are **not coded and not counted**.

Counts, as in the ledger: L 1,029, B 362, N 299, G 208, P 192, T 77, A 67, U 33, K 16, K? 23.

What the count says (**inference**): votes here measure what software people like, not what ordinary people need. Nearly half the rows are L.

## Rows looked at closely, and why each fell

### 1. Find the accounts you forgot you had: Deseat.me (2016), Mine (2020)
The strongest dead products in the register.
- Deseat.me: sign in with your mail account, see every service you ever joined, get a link to each one's delete page (**verified**, https://betanews.com/article/deseat-me-delete-online-accounts). 1,979 votes. The site no longer answers (**verified**, tried 26 December 2026). The makers' reason was not found in three searches.
- Mine did the same from the mailbox. 3,174 votes. Its own page says "5.000.000 + consumers" (**verified**, https://www.saymine.com/). The maker turned to companies and sold the consumer app to McAfee, announced on 24 November 2025 (**verified**, https://mineos.ai/hub-articles/mineos-completes-strategic-sale-of-its-consumer-privacy-app-to-mcafee-accelerating-our-shift-to-enterprise-autonomy). The old app page now only points to McAfee (**verified**, https://www.saymine.com/mineapp).
- The need: a study by a data recovery firm says 94% of people have accounts they no longer use (**verified** that it says so; it is a marketing survey, https://www.securedatarecovery.com/blog/study-of-people-with-zombie-accounts).
- What could be different: reading the mailbox on the person's own machine. Google asks for a security assessment when restricted mail data is stored on or sent through a server (**verified**, https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification).
- **Why it fell: L.** PrivacyHawk claims 2 million users protected, and its customers' quotes speak of old accounts being found and removed (**verified** that its page says so, https://privacyhawk.com/). It has 8,631 US ratings and was updated on 21 December 2026 (**verified**, App Store listing data). McAfee also sells a tool named "Online Account Cleanup" (**reported**; its page refused). It is also a job for once a year.

### 2. Hear the muted TV: Tunity (2014)
Point the phone at a silent TV and hear its sound in your ears.
- **It is not dead.** 9,712 US ratings, 4.2 stars, version 2.3.0 on 21 April 2026 (**verified**, https://apps.apple.com/us/app/tunity-hear-any-muted-tv-live/id944230455). By its own words it works with live TV only, not with streaming.
- The new standard for this, where a venue broadcasts sound to any earphones, was not announced for the iPhone in June 2026 (**verified** that the page says so, https://news.hearingtracker.com/news/fd96391d-5f5b-4cf6-bd99-cc09281c5e51).
- **Why it fell:** alive, and nothing found that lifts its limit for one person acting alone.

### 3. CTRL+F for the real world: SearchCam and Find It (2018)
Type a word, point the camera at a page or shelf, and it lights up.
- 1,027 and 363 votes. Press in two languages (**verified**, https://ios.gadgethacks.com/how-to/search-real-world-text-for-words-phrases-using-your-iphone-0190551/ and https://siecledigital.fr/2018/11/09/searchcam-ctrlf-mais-dans-la-vie-reelle/). The French writer racked his brain and could think of little use for it. SearchCam is gone from the US App Store (**verified**).
- **Why it fell: U.** Copies have existed for years and nobody uses them. US ratings: Hyperfind (2023) 0, Findr (2020) 2, FFiP (2025) 0, CtrlF Pro (2026) 0, Find in Camera (2026) 1, Live OCR Search (2020) 24 (**verified**, App Store listing data).

### 4. A teacher who watches you move: Onyx and Zenia (2019)
The phone's camera follows your joints and a voice corrects you.
- Onyx was bought by the Indian fitness firm Cure.fit (**reported**, title of a VentureBeat article that would not open). Zenia, a yoga teacher, did its sums on the phone (**verified**, https://devby.io/news/zenia-bulba-ventures) and is gone from the US App Store (**verified**).
- **Why it fell: L.** Zenia was bought by Zing. Its founder says he carried on "building toward our original vision there", and that Zing now serves over a million users (**verified**, https://www.unite.ai/alexey-kurov-chief-product-officer-co-founder-of-zing-coach-interview-series/). Zing has 30,784 US ratings (**verified**).

### 5. Tell me when anything happens: Hooks (2014)
About 100 kinds of alert. 110,000 users five months after version 2 and 450,000 notifications a day (**verified**, https://techcrunch.com/2015/07/07/hooks-android-apple-watch/). How it closed was not found.
- **Why it fell: A.** Google rolled out monitoring worldwide in its AI search, and chat assistants run standing tasks (**reported**, titles at https://www.seroundtable.com/google-ai-mode-monitoring-capabilities-42179.html and an Engadget report on standing tasks).

### 6. Fix all my passwords: Dashlane Password Changer (2014)
- **Why it fell: L.** The iPhone's own Passwords app does this from iOS 27 (**verified**, https://9to5mac.com/2026/08/27/ios-27s-passwords-app-can-change-your-passwords-for-you-automatically/), and Chrome has it too (**reported**).

### 7. What the world reads that your country does not: Unfiltered.News (2016)
A map by Google's Jigsaw of stories covered elsewhere and missing at home. 1,056 votes.
- What it did is described by Nieman Lab (**verified**, https://www.niemanlab.org/2016/03/a-new-data-viz-tool-shows-what-stories-are-being-undercovered-in-countries-around-the-world/). The Civic Tech Field Guide lists it as "put to rest", with a last copy of November 2020 (**verified**, https://civictech.guide/projects/unfilterednews). The site no longer answers (**verified**).
- What is different: translating and grouping stories across languages is now nearly free (**inference**).
- **Why it fell:** no user figure and no reason for the closing were found, and nothing shows ordinary people want it. This is the nearest miss for anyone who can find that evidence.

### 8. Beat social anxiety in small steps: Steps (2017)
1,857 votes. Its site was marked Down.
- **Why it fell:** at least fifteen apps now do this and almost none is used. US ratings: Hatchr 27, UNSHY 12, FACING IT 43, and eight with 0 (**verified**, App Store listing data). The largest near it, MindShift, has 610.

### 9. Learn a language while you browse: Toucan (2020), Flowlingo (2018), Fluent (2021)
- **Why it fell: L.** Toucan is alive under Babbel: 200,000 users, 3.5 stars, last updated July 2025 (**verified**, https://chromewebstore.google.com/detail/toucan-by-babbel-language/lokjgaehpcnlmkebpmjiofccpklbmoci).

### 10. Music that follows your running pace: Weav Run (2017)
Gone from the US App Store (**verified**). An earlier note in this project found that Spotify now ships a running mode. **L.**

### K rows not looked into further
- Already covered by earlier work here: Inbox by Google, Google Trips, Detour, Circa, Rewind, Sift, Claimdog, Service for Hotels, Kapture, Backtrack, Word Flow.
- An assistant does it when asked (**inference**, not tested): Guard, Polisis, Climate Finder, Average Cookbook, Identity.
- Not checked for lack of time: Google Tone, Capsule.ai, History Search, Heyday, Rita, CityHeat.
- Camma (2018, your own notes on real objects): one search gave no account of its end. A near relative, Sticky Notes AR, has 1 US rating (**verified**).

## Never done, one line each (first thoughts, not checked for rivals)
- Point the phone at any silent screen with captions, in any country, and hear the captions spoken in your own language.
- Say a note once at the fuse box or the boiler, and get it back whenever anyone in the house points a phone at that same thing. (Camma tried part of this.)

## What could not be opened
- producthunt.com, leaderboards, product pages and Golden Kitty newsletters: refused with a browser check. Two product pages were read as stored copies.
- Product Hunt's developer interface: not tried with a key. The address answers 404 without one.
- mcafee.com, medium.com, trustpilot.com, alternativeto.net, support.babbel.com, venturebeat.com: refused.
- components.one, the first home of the 2014 to 2021 dataset: now redirects elsewhere. The TidyTuesday copy was used.
- The Golden Kitty award lists were therefore not gone through as lists.

## Searches
26 web searches. English, except that French and Russian pages were read when they came up.
