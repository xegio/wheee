# Check of the eighth wave: the searches in the new places

Written by the checker, 29 December 2026. No web was used. Compared: the report, `04-what-was-not-searched.md`, `wave8-results.json` (places, tests, panel), `wave8-y24-results.json`, the five notes in `wave8-places/`, the second-test notes in `wave8-tests/`, and `wave-eight.js`.

## Table of places, row by row (14 rows)

| Row | Verdict and number | Nearest thing, use, dates | How well searched |
|---|---|---|---|
| Google, S3 | right (near, 7) | Stazly 10+, AR Cleaning 1,000+: right | 44 in 10 languages: right. Omits that Stazly came only from web searches |
| Google, S5 | right (near, 7) | CameraLink 100+, 29 Apr 2025, so 20 months: right | 42 in 10: right. Same omission for CameraLink |
| China, S1 | right (near, 6) | 504,869 plays: right | 39, Tencent: right |
| China, S2 | right (near, 7) | SkinTrace, 10 Dec 2026, 0 ratings: right | 32: right. SkinTrace was found through Apple's Chinese store |
| China, S3 | right (near, 7) | 93 downloads: right | 43 and 18: right |
| China, S5 | right (near, 6) | 1,352, 30,000, 634: right | 39 and 12: right |
| Japan, S1 | right (near, 5) | Yamaha: purpose right. 2007 is the filing year, by inference; number JP2008233670A | 10: right (and 2 script queries) |
| Japan, S2 | right (4) | HOKUTORU, 1 rating: right. BodyBook left out, see below | 6: right |
| Japan, S3 | right (5) | NeatPin, 0: right | 8, Panasonic missed: right |
| Japan, S5 | right (4) | Totte: right | 6: right. Three of the five near titles were not tried |
| Korea, S1 | right (near, 5) | WO2024080647A1: right | 9: right |
| Korea, S2 | right (4) | WO2009145596A2: described wrongly, it measures distances and angles between marked points | 5: right |
| Korea, S3 | right (3) | Clean Your Room, 0: right | 7: right |
| Korea, S5 | right (near, 3) | Galaxy S3, 2012: right | 9: right |

## The unread patents
All 26 numbers in both tables (14 Japanese, 12 Korean) match the notes and stand with the right candidate: S1 4 and 4, S2 4 and 3, S3 1 and 2, S5 5 and 3. The numbers named in the notes of the entries (four and four; seven; two) agree.

## The four notes, judges
S1 passes three times (7, 4, 6). S2 passes with a reservation three times (6, 3, 5). S3 near miss, near miss, passes with a reservation (5/6/6, 3, 4). S5 passes with a reservation three times (6, 4, 6). All right in the report. 18+3=21, 17+3=20, 13+1=14: right. The study: 110 of 582, reported 17 October 2026, Chinese summary only: right; all three judges use it as described.

## What does not hold
1. Fault paragraph and caution in file 04. They name two researchers. By their own records, second testers also used Google's store search: v2 (9 wordings in the JSON, 12 in the notes), v8 (4), v13 (8), v37 (about 47 in 15 languages), v33 (10, by script), y24 follow-up (33 wordings). v2 also sent four queries to Google Patents (three usable, one refused). The Korean researcher tried the Google Patents search page too (503, robots disallowed). The second-test instruction (wave-eight.js line 179) says "Google Play itself". The instructions also named KIPRIS, whose robots file forbids programs.
2. File 04: "a general web search limited to the store, which finds small apps badly". The record says the reverse: Stazly, Sweepr, TIDY UP!, CameraLink, Prism and Fottow appeared in none of the 86 store searches and came only from the web searches.
3. Same fact missing in the summary, the notes under S3 and S5, the table and "In short".
4. "Everything found that follows one spot starts from today": BodyBook (japan-patents, S2) keeps dated mole photos, compares two and accepts pictures picked from the library.
5. S2 note: "In Tencent's Android store ... everything that follows one spot": the spot-following apps found were iPhone apps from Apple's Chinese store and one WeChat program known from an article. Mole Journal was looked for in Tencent's store and not returned.
6. "Nothing was found that watches a room and answers each thing put away" and "What is left as new": the report's own entry names a Tokyo laboratory prototype of 2024 that played a note for each of three toys.
7. "Nobody disguised a request or signed in": only the Google researcher writes "undisguised"; both China researchers write that searching needed no sign-in. The Japan and Korea notes are silent. The instructions forbade both.
8. File 04 "four rows": in the older section they are three rows (Android is one row).
9. File 04 leaves out two open items of the older list: patents of the large makers (one in five or six reached) and the small gaps in the bookkeeping.
10. S1 note: Tencent's as "the one large store" that could be searched properly; the other researcher counts vivo's as properly searched too.

## Right as written
Part 12 bullets on Chinese stores, Japanese and Korean patents, Apple's store, old store pages. Part 7 items 8 and 9. Summary bullet on the Chinese videos (505,000). File 04: wordings, stores and reasons, Last orders 4 of 14 and 9 of 27, 90 + 77 + 51 set-aside ideas, gap numbers.
