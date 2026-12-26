# Near miss: Reviews you can believe (N196)

Working notes, 26 December 2026. Marks: **verified** = I opened the source and saw it. **reported** = someone else says so and I did not see the original. **inference** = my own reasoning.

## 1. Who tried

| Attempt | Dates | Use | What happened | Why |
|---|---|---|---|---|
| Fakespot (US) | public in January 2015 (Show HN); company 2016; Mozilla 2 May 2023; closed 1 July 2025 | 700,000 Chrome users and 1,700 ratings in about November 2024; 150,000 iPhone installs in six weeks of 2021 | Mozilla closed it | "it didn't fit a model we could sustain" |
| ReviewMeta (US) | 2016 to early 2026 | Firefox helper still has 6,506 daily users | site shows only a server error | no farewell; stopped taking new products in 2025 |
| TheReviewIndex (India/US) | to 2026 | says 10 million products | "Due to Amazon's policy changes, TheReviewIndex.com is permanently down" | Amazon closed the data |
| Sakura Checker (Japan) | 10 July 2019 to today | about 2.86 million visits in November 2026 (Semrush estimate) | ALIVE | one engineer, paid by Amazon advertising links |
| Fang Shua Shua (China) | 2017 to today | 818 Chrome, 25 Firefox, 30 App Store ratings | alive, tiny; now sells itself as a cashback app | |

Details:
- Fakespot's maker on Hacker News, 21 January 2015 (**verified**): the fakes it learned from were "a core number of stored reviews/and author profiles, that I overlook to confirm that are fake". There was never outside proof.
- 30 November 2020 (**verified**, TechCrunch): Chrome add-on "downloaded 300,000 times"; "millions of users" had visited the site; 7 million dollars raised.
- Users: "700,000 users", "4.3 out of 5", "1.7K ratings" (**verified**, stored copy of the Chrome store page, newest review 22 November 2024). The hunters could not find this.
- July 2021 (**verified**, 9to5Mac and GeekWire): Apple removed the iPhone app at Amazon's request, under rule 5.2.2 (showing another service's content without permission). Launched 3 June 2021. 150,000 installs.
- Amazon said it audited Fakespot and its ratings "were wrong more than 80% of the time" (**verified** that Amazon said it; Amazon is an interested party and published no method).
- In 2019 Fakespot said 34.65% of Amazon reviews were suspect. ReviewMeta said "under 10%". Amazon said under 1% (**verified**, Fortune). The two leading checkers differed by more than three times.
- 22 May 2025, Mozilla (**verified**): "We acquired Fakespot in 2023 to help people navigate unreliable product reviews using AI and privacy-first tech. While the idea resonated, it didn't fit a model we could sustain."
- What users said (**verified**, Hacker News, 761 and 273 comments; Slickdeals; a library blog). For: "I rely on Fakespot for a sort of ground-truth"; "losing Fakespot is brutal"; "arguably better than nothing". Against: "I had no confidence in fakespot's ratings"; "Fakespot was unreliable crap"; two sellers said it called their honest reviews fake; "fake reviews is not a problem I have".
- fakespot.com still got about 61,000 visits in November 2026 and 153,800 in September, sixteen months after it closed (Semrush estimate, **verified** on the page).

## 2. The real cause of death that the hunters missed: Amazon closed the data

- Late 2024: Amazon began to show only about 8 reviews to anyone not signed in. The maker of TrueStar says this "would have pretty much killed" Fakespot's way of working (**reported**).
- TheReviewIndex names "Amazon's policy changes" as its cause (**verified**).
- August 2026: Amazon also cuts some signed-in shoppers to eight reviews when it takes them for robots. They must appeal and wait up to five working days (**verified** as reported by TechSpot from Fast Company).
- So a checker that reads many pages from the person's own account may get that person locked out (**inference**).
- 4 August 2026: a US appeals court lifted Amazon's order against Perplexity. A tool that acts through the person's own device and account is the person's access, not the maker's (**verified**, Ballard Spahr). Contract claims and technical blocks stay open to Amazon.

## 3. Can it be done honestly?

- Meng et al. 2025 (preprint, read in full). 288 UK adults, 50 reviews: 50.8% right. Seven language models: 35.6% to 50%. They called 91% of the fakes real. Measured judgement on a test, not shopping.
- Soldner et al. 2022 (PLOS ONE, read in full). 1,169 people wrote true and false phone reviews. With the usual flaws removed, a classifier was right 60% to 70% of the time. Earlier studies had overstated by up to 46%.
- He et al. 2022 (PNAS, read in full). 1,500 products seen buying reviews, against 2,714 rivals. Text 77% right, counts and timing 81%, shared reviewers 82%, all together 86%. This judges the product, not the single review, and it needs every reviewer of thousands of products.
- Akesson et al. (NBER; main text read, appendices not). 10,000 UK adults chose a product they could win. Fake stars and fake text raised the share who chose the worst product from 10.5% to 23%. A plain banner with tips cut that harm by about 44%, with no checker at all.
- UK government study 2023 (summary read in full). 2.1 million reviews, 4,900 people: 11% to 15% fake in three categories. Harm of 50 to 312 million pounds a year for the whole country.

### Added at the end: machine-written reviews

- Jabarian and Imas 2025 (University of Chicago working paper; main text read in full). They tested four detectors on 1,992 human passages from before 2020 and matched machine-written ones, including 200 Amazon reviews. The best paid detector, Pangram, wrongly accused 0.5% of the human Amazon reviews and missed 0% to 0.5% of the machine-written ones. It mostly held on texts under 50 words. The free open detector wrongly accused about 31% of the human Amazon reviews. The price was about 0.16 US cents for a short text. This is a laboratory test on clean, fully machine-written text. It did not test text that a person wrote and a machine polished (**verified**).
- This corrects the simple reading of Meng et al. General chatbots cannot tell. A trained, paid detector can tell **machine-written from human-written**.
- But machine-written is not the same as fake. Pangram's own count, 4 May 2026: 909 of 30,000 front-page reviews on 500 Amazon best-sellers were machine-written, which is 3%. 93% of those carried the "Verified Purchase" mark (**verified** that the company says so; it sells the detector). So a perfect machine-text detector would mark 3 reviews in 100. A paid review written by a real buyer passes clean. Some honest buyers would be marked too (**inference**).
- Pangram's own add-on, which can check any text on any page, has 30,000 Chrome users and 1,867 daily Firefox users (**verified**).

**Plain answer: the job "tell me if this review is fake" cannot be done well by an outside tool.** What can be done: (a) say a text is machine-written, with a paid service; (b) say a product's numbers look odd (timing, spread of stars); (c) say who the seller or brand is. Only the store holds the accounts, addresses and payments that show real fakery. (**inference** from the studies above.)

## 4. Versions on sale now (counts read on 26 December 2026)

**Chrome users:** Null Fake 1,000 (28 ratings); Savinoo 1,000 (30); SureVett 1,000 (6); RateBud 1,000 (6); ReviewLens 591; Review Radar (Jolly Good Apps) 145; LegitScore 136; ShopSmart AI 109; Review Guardian 77 (model on the device); GradeGuard 77; TrustRadar 71; AmazeView 24; FakeCatch 13; StarSkew 13; ReviewSleuth 11; TrustGrade 11; Review Check 11; TrueStarReview 10; Review Checker for Amazon 9; another Review Radar 7; Reviews Scanner 4; TrueStars UK 3; Review X-Ray 2; Vettr 8; BuyShield 3; FakeScan, ReviewGuard and OneLevelHigher show no count. **Together about 5,300, under 1% of Fakespot's 700,000.** Store counts are rounded down, so the true sum is somewhat higher.

**Firefox daily users:** RateBud 730; Amazon No Fake 501; Fakespot Report V2 79; Review Radar 55; ReviewLens 26; Amazon Review Checker 19; FakeFind 17; ReviewSleuth 8; SpendMita 4; Caveat 1; Prime Reviews Pro 1 (closed 30 October 2026). Together about 1,440. The dead ReviewMeta helper from 2016 still has 6,506. The hunters' claim is **confirmed**.

**App Store:** SureVett 0 ratings; Proofly 0; ShopiQ 0; TruRex 0; ClearCart 1; WiseTip 1; NoFakes 4 (last changed 2023); a Japanese price app that links to Sakura Checker 4.

**Websites do better than add-ons:** RateBud claims over 130,000 products checked, Null Fake over 126,000. These are the makers' own figures.

**Quality is poor.** SaveDelete, 17 December 2026 (**verified**): RateBud's report on a Kindle rests on none of nearly 10,000 reviews and still gives 95 out of 100. Null Fake gave a petrol cap an A with no review text. A librarian's test: Null Fake passed an obvious scam watch.

**Why they are little used** (reasons in order of evidence):
1. They see about 8 reviews, or none, and grade anyway (**verified**).
2. Users doubted even Fakespot's grades (**verified**, user comments).
3. Few people search for this. It must be remembered and installed on a computer browser. An add-on cannot go inside the Amazon app (**inference**; I did not look up how much shopping happens in the app).
4. Reach is not the only cause. **Knockoff**, by one maker, went out in about 7 July 2026. It hides made-up brands from Amazon search. It has 100,000 Chrome users and 22,014 daily Firefox users in under six months (**verified**). It is instant, funny, free, runs on the device, and never judges a review.

## 5. The counter-example: Japan

Sakura Checker did not fail. One engineer runs it. It lives on Amazon advertising links. It gets about 2.9 million visits a month. It judges price, brand name, shop, spread of stars, growth in the count and dates before it judges words. So the death of Fakespot and ReviewMeta was not a law of nature. It also suggests that "no money" was not the deciding cause (**inference**). Some people call it unreliable too. I could not open the site itself.

China: small. Korea: I found no checker for buyers. Germany and France: nothing local with users.

## 6. Large companies, regulators, assistants

- Amazon says it blocked "hundreds of millions" of suspected fakes in 2025 and got over 100 broker sites closed (**verified** that it says so).
- Amazon's own assistant pulls review highlights into comparisons. Asked about fake reviews in December 2026, its India shopping chief described staff and penalties and gave no numbers and no check per product (**verified**, Gizbot).
- Chrome shows summaries of shop reviews, not of product reviews. Edge shows price history and reviews. I found no large assistant that says whether a product's reviews are real.
- Trustpilot removed 7.8 million in 2025, 11% of the total, 91% by machine, using addresses, devices and text (**reported**).
- US rule against fake reviews in force since October 2024; ten warning letters in December 2025; first settlement 2026. UK ban since April 2025; Google and Amazon gave promises in 2025; five investigations opened 27 March 2026. Japan banned hidden advertising on 1 October 2023. None of this gives a shopper's tool any new data.
- General assistants: guess at chance on the text (Meng et al.). A 2026 preprint found one polluted web page made twelve assistants recommend an invented product in up to 27% of tries, and up to 73.8% when the top three pages were polluted (abstract and introduction read). A librarian's ChatGPT told her to use Fakespot.

## 7. Signals that do not need the words

Growth of the review count over time; spread of stars; shared reviewers (needs mass data); brand identity; price history; the "frequently returned item" mark; independent tests; a plain warning. Most of these already exist as Sakura Checker, Knockoff, Keepa (276,654 daily Firefox users), or Amazon itself.

## 8. Best argument against

Nobody outside Amazon can know. Fakespot had 700,000 Chrome users, a big owner and ten years. It still showed grades that its own users doubted, and that a rival put at a third of its figure. Since then Amazon has cut the data to about eight reviews and machines have learned to write good fakes. The harm per person is a few pounds a year (my division of the UK figure), returns are often free, and the experiment shows that a plain warning removes almost half the harm. A tool that tells people "these are real" when it cannot know may do more harm than none.

## 9. Verdict: does not pass

It fails this sentence: "say what is different now. If nothing is different, it does not make the list."

- Cause 1, no money: **removed in part.** A free model on the device (Chrome, 2025) needs no server. But at least five free tools that say they run in the browser or on the device already exist, with 2 to 77 users each.
- Cause 2, Amazon closed the data: **not removed; worse in 2026.** The August 2026 court ruling helps with one US law only.
- Cause 3, grades nobody could prove: **not removed.** Detectors of machine text are good now, but they answer a different question.

Narrower form I looked at: judge the product and seller, never the review. It can be built. But it is already alive in Japan (Sakura Checker) and in the US (Knockoff). So it is not "tried but failed", and it is not "never done".

Scores out of 10: need is real 7; something is different 3; people would use it 4; can be built honestly 3.

## 10. Corrections to earlier notes

- "Permanently down" is TheReviewIndex's wording, not ReviewMeta's. ReviewMeta left no message that I could find.
- Fakespot was public by 21 January 2015, not 2016. The company dates from 2016.
- Fakespot's Chrome count was findable: 700,000.
- RateBud and SureVett each have about 1,000 Chrome users; earlier notes missed both.
- Sakura Checker is alive and large. It belongs in any account of this idea.

## 11. What I searched and could not open

Searched: Apple's App Store search in 10 countries (about 180 apps looked at; the sweep was not finished because Apple slows repeated requests); Chrome's store (about 15 wordings); Firefox's store (10 wordings); Hacker News; GitHub (39 projects for "fake review detector amazon", the most liked has 4 stars); Google Play, Product Hunt and Google Patents by one search each, so those three are thin.

Could not open: sakura-checker.jp; Mozilla's support pages and the Mozilla Connect thread about Fakespot's quality; TrueStar's own site; Fast Company; CNBC; Axios. Archive copies were not available. I found no independent test of Fakespot's accuracy. The only figures are Fakespot's own, a rival's, and Amazon's.
