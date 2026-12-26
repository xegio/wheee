# W3, second test: the article with what you already know greyed out

Written by the researcher, 26 December 2026. Tags: (verified) source opened and says so; (reported) secondary source or search result; (inference) own reasoning.

## Log as I go
- What's Up With That? (Marshall Kirkpatrick, Chrome store page opened): 441 users, 5.0 from 3 ratings, version 6.1.25, updated 20 December 2026. Marks "what's really new" in ONE article against the field; the page does not say it compares with what the reader has read. (verified)
- DejaRead (Chrome store page opened): 5 users, no ratings, version 1.0.2, 1 June 2026. Records pages really read, indexes key passages on the device with a small matching model, for search. Does not grey a new article. (verified)
- Firefox add-on interface, 10 more wordings (English, Japanese, Chinese): nothing that greys repeated sentences across papers except the known Already Seen (3 users). (verified)
- GitHub repository search, 14 wordings: nothing relevant. (verified)
- Searches so far in English, Japanese, Chinese, German and Korean: every wording returns the same small set (Already Seen, Nunus, Fresh News, SeenIt Gray News, read smart, DejaRead). (verified, search results only)
- NewsGator (Apple lookup): 1 US rating, first version 10 October 2026, version of 11 December 2026. Merges articles on one event into one story, runs on the device. (verified)
- Asaori (Apple lookup): 0 US ratings, first version 18 November 2026. Stories already read move down. Whole stories, not sentences. (verified)
- NewsBlur: story clustering, 18 March 2026, groups duplicate stories. (reported, search result)
- The page tool refused three times (shared hourly budget used up): github.com/eethersway/Curiosity, Cognoscente, US20080141126.
- Curiosity (GitHub page opened): 2 stars; ask questions of a selection; no comparison with what was read. Not a match. (verified)
- TREC novelty track, "Novelty detection: the TREC experience" (abstract only, from OpenAlex): the task was to highlight sentences that are relevant and new in a stream of articles. People "tended to select small blocks of consecutive sentences, whereas current systems identified many relevant and novel passages"; opinions much harder than events. (verified for the abstract)
- Google help page 16716225 refused again; US20080141126 refused four times. Left unopened.
- LEAD: "Stop Reading Everything. Start Reading What's New to You.", profmarkprice.substack.com. (reported, search result)
- "Stop Reading Everything..." opened: Mark Price, 16 December 2026. A method, not a program: a prompt for any large assistant holding your own knowledge base. First question: "Is it new to me?" It returns the ideas that are new to the reader. (verified)
- What's Up With That?, more: the TWiT article says it has a "Personal Research Memory" that "keeps track of the topics and articles you've analyzed", so a later article can be checked against earlier ones. (reported) The maker's site says reading reviews "build on everything you'd saved before" and does not explain the comparison. (verified) Firefox: 45 daily users, created January 2026. (verified) It covers only articles the person chose to analyse, and no page found says it greys text.
- Kaffae (Firefox interface): 1 daily user, 2019 to 2020. Recorded reading by itself and told you of "similar articles you have read in the past". Whole articles, not sentences. (verified)
- SeenIt Gray News: 0 daily users, April 2025. Greys items already seen. (verified)
- Cognoscente: 4 users; predicts tone and logs feelings. Not a match. (verified)
- US20080141126: abandoned; paced highlighting, not already-read text. The last sixth was not read. (verified as far as read)
- Google Chrome help: its assistant can search the person's Chrome history to find a page again. The page says nothing of comparing the open article with earlier ones. (verified)
- Tell Me More (Iacobelli, Birnbaum, Hammond, 2010, abstract only): given one story, finds stories from other sources and picks out the snippets that add new information. The comparison itself, across papers, is 16 years old. (verified for the abstract)

## The studies
- TREC novelty track (Soboroff and Harman 2005; read through the page tool's detailed extract). 50 topics in 2003 and 50 in 2004, two people judging each. Their agreement on which sentences are NEW: 0.56 (2003) and 0.35 (2004); on events 0.65 and 0.45. In 2004 the systems marked 41% of sentences new, the person 8.4%. Given the relevant sentences, most systems were only slightly better than calling everything new. (verified) Limits: old methods, long before today's models; "new" was mixed with "relevant to a topic"; same document set for all, not one person's reading. It means there is no agreed right answer to grey against (inference).
- Guardian Smarticles (Nieman Lab, 27 Feb 2018, and the lab's own Medium post, both through the page tool's extract). Three runs of about three days: 11,295, 1,214 and 6,685 users. 77% found seeing only the new parts useful; 63% were satisfied with what they found on each return, a number the first test did not give; 15 to 25% of those asked answered. The lab named as a difficulty that people rarely go back to an article (paraphrase). No return-visit figure is published. Each run needed a team of four. (verified) The post said testing would go on and does not say why it stopped. (verified)

## Answers
1. Does it exist? Yes, in weak forms. read smart (7 users, found by the first test, not reopened) does the job by meaning; the 2017 Tokyo prototype did the exact mechanism by letters; What's Up With That? remembers analysed articles (441 users on Chrome). No product found greys sentences in place, by meaning, across papers, by itself. The remaining gap is a display and convenience gap. (inference)
2. Why has nobody finished it? Partly cost and privacy, which small on-device models do ease: DejaRead already indexes all reading on the device in 2026, and has 5 users. Mostly low demand, and no agreed answer to what is new. (inference)
3. Does the change touch the cause? It touches speed and privacy. It does not touch demand, reading in apps, or the disagreement on what is new. (inference)

## Verdict
"few users". New or different 2. People would use 3.

Strongest honest form: when a second article on the same event is opened, a strip says how many sentences look new and marks those, never greying a sentence with a changed name, number or date; everything runs on the device from browser history. A refinement for heavy news readers at a computer, not a broadly useful or never-done idea.

Not opened: siliconflorist article; US 6370551 (showing references to a person's browsing history inside a new document, the closest patent title found) and US 8881007; NewsArc; Ripple (no result from Apple's lookup in five countries); Google Play apps newswipe and Newsfacts.info. Chinese and Korean stores were reached only by web search. Apple search refused 4 of 5 queries.
Searches: 20. Page tool: 12 pages opened, plus refusals because the shared hourly budget was used up.
