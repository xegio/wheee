# Near miss: Is my price different from other people's?

Working notes, begun 26 December 2026. Marks: **verified** = I opened the source and saw it. **reported** = someone else says so. **inference** = my own reasoning.

## Early findings (first fifteen sources)

- The hunter's "nothing exists now" is wrong. It searched only Apple's App Store. This is a browser product, and it exists in browser form.
- **PriceLens** (GitHub, varien199x, created 14 December 2026, 0 stars): "See when surveillance pricing is charging you more." One press compares your live page with two clean guest sessions, a mobile device and a comparison-site referrer. It uses the second clean guest to tell a random test from a personal price. It is the idea, almost word for word (**verified**, README).
- **Price Guard** (GitHub, PrabgunMokha, 14 July to 19 September 2026, 0 stars): compares "current-session price" with a "fresh-session price" (**verified**, README).
- **BiasRadar** (Chrome Web Store, updated 19 March 2026, 20 users): side-by-side session comparison, "including pricing" (**verified**).
- **Priceglass** (priceglass.app): "See the prices other people are seeing." (**reported**: search result title only; the site and its store listing do not open).
- **$heriff**, first version (2013): 340 users from 18 countries, 1,500 checks in January to May 2013, 14 vantage points (**verified**, Mikians et al. 2013, read in full).
- **Price $heriff**, second version (2015 to about 2018): its site still answers, its Chrome listing is gone (**verified**). About 1,000 users (**verified** in the abstract only).
- **Volunteer Science price comparison tool** (Northeastern University, launched 12 December 2016, Knight grant): a Chrome extension for Amazon, Google Flights, Priceline and later Home Depot (**verified**). The makers: "little evidence of price discrimination was found".

## Second set of findings (measurements and law)

- **European Commission 2018** (**verified**, synthesis report, chapter 5): 160 websites, 8 countries, 34,403 matched product pairs. In 94% there was no price difference at all. In the other 6% the median was under 1.6%. "Did not find evidence of consistent and systematic price differences". Behaviour (what sites did), not opinion.
- **Karan, Balepur and Sundaram 2023** (**verified**, main paper read in full, appendices not): bots with nine browsing histories asked kayak.com for flights and hotels (4.2 million flight and 11.1 million hotel price pairs). It measured what sellers did. 25 of 34 flight sellers and 134 of 427 hotel sellers showed some difference. Largest expected loss against the best profile: about 6 dollars on a 270-dollar flight (about 2%) and 3 dollars on a 272-dollar room (about 1%). The clean browser was usually best for flights but was the WORST for some hotel sellers. A side test on Macy's found "minimal differences". Nobody was logged in; the authors leave that to later work.
- **Consumer Reports on Instacart, December 2025** (**verified**, read): 437 volunteers, about 200 usable. About three-quarters of items had more than one price. Same basket differed by about 7% on average. Assignment looked random, not personal. Ended 22 December 2025.
- **Consumer Reports on Uber and Lyft, June 2026** (**verified**, read): 174 volunteers, 30 routes; median gap between lowest and highest price group 42.4%. The companies dispute it. It happens in apps, behind an account.
- **Law** (**verified** in law-firm notes): New York disclosure since 10 November 2025; New York ban vetoed 19 December 2026; New York City ban from 12 December 2027; Maryland food ban from 1 October 2026; Connecticut from 1 July 2027; New Jersey groceries from 1 August 2027; FTC proposed disclosure policy 19 August 2026.
- **Mastercard** holds a US patent (filed 2015, granted 2019) on fetching a shop's page with two sets of browser settings and buying at the lower price (**verified**).

## The Price $heriff, second version (from the author's dissertation, chapter 3, the same study as "Who is Fiddling with Prices?")

Read: introduction, findings, live validation, systematic study and conclusions. Not read: every page on how the system was built. The published ACM paper refused (403), so the author's openly hosted dissertation was used.

- August 2015 to September 2016: **1,265 people from 55 countries** made at least one check; about **5,700 checks** (about 4.5 each in 13 months), 4,856 products, 1,994 shops. That was after five press articles and a Swiss television documentary (**verified**).
- 76 of 1,994 shops (3.8%) ever showed a difference. 7 of 76 differed inside one country. In the end 3 shops did, and the makers put that down to random tests and tax. "We do not believe that this practice is popular." Of the 400 biggest shops, none new (**verified**).
- It needed about 30 servers of its own plus other users' browsers in the same country, because shops block or challenge a server that asks too often (**verified**).

## China

- Beijing consumer association, March 2022: 32 test purchases on 16 platforms, 14 gave old and new customers a different final price. In a survey 86.9% believed it had happened to them (**verified**, press copy).
- Beijing, Tianjin and Hebei associations, November 2024: takeaway priced 22 yuan cost 4 to 22 yuan at checkout, because of coupons (**verified**, press copy).
- Beijing Daily, 20 August 2026: three phones, three prices (470, 443, 433 yuan) for one 500-yuan voucher. People fight it with spare accounts and by comparing phones (**verified**).
- The difference sits in coupons inside an app, tied to an account. A clean browser cannot see it (**inference**).
- Rule in force since 10 April 2026 bans it in a named way (**verified**).

## Demand, and the strongest evidence against

- **Harris Poll, November 2026** (**verified** in the pollster's own Fortune column; said, not observed): asked what they have done or plan to do this season, 32% compare the same item across devices or accounts, 29% use private browsing, 25% ask a friend to look up the same deal. 50% know the term "surveillance pricing" (37% in March).
- **Dutch authority ACM, 2026** (**verified**, draft report): airlines in the study do not personalise fares; earlier searches and device do not matter; "pointless to delete the cookies on your device or to use a different device". In e-commerce at large sellers aimed at the Netherlands it found no sign of it. 46% of people believe otherwise (**reported**, IamExpat).
- **Ninth Circuit, 4 August 2026** (**verified**, Cooley note): when an agent acts through the person's own computer, the person is the one who "accessed" the shop. Terms-of-service claims stay open.

## A late and important find: NordVPN's PriceMice

- **What it is** (**verified**): a free Chrome extension from NordVPN, launched about 7 September 2026. On a Booking.com listing you press "Find better price". It asks for the same room, dates and guests from dozens of countries and shows the lowest total. To buy at that price you need a VPN, which NordVPN sells.
- **Use** (**verified**, store listing, 26 December 2026): 10K users, 17 ratings, 3.8 out of 5 (4 of 17 give one star). It works on one site only.
- **Maker's figures** (**reported**, L'Echo touristique): in its own tests about one hotel in four was at least 20 dollars a stay cheaper from another country; the biggest saving was over 500 dollars.
- **Independent test** (**verified**, AwardWallet, 29 November 2026): savings of about 12, 20 and 8 dollars. "The savings I found weren't huge."
- **A counter-test** (**verified**, USA Today, January 2026): a reporter used two VPNs on Hotels.com, Booking.com and Hertz. Prices were nearly the same or worse. Expedia says a VPN "does not impact the price they see".
- **GeoPrice** (**verified**): a small French-made copy of the idea for Booking.com, 180 users, 2 ratings, 5.99 euros a search.
- What it means (**inference**): the one kind of difference that a clean browser finds reliably is the COUNTRY difference. That half already exists, free, from a large company, with real but modest use. It is not "other people like me pay less". It is "people in another country pay less".

## Every attempt, in one table

| Name | Maker and dates | Use | What happened | Why |
|---|---|---|---|---|
| $heriff, version 1 | Mikians and others, UPC with Telefonica Research, beta January to May 2013 | 340 users, 1,500 checks | Site dead | Research project; replaced by version 2 (**inference**) |
| Price $heriff, version 2 | Iordanou, Laoutaris and others, September 2015 to about November 2017 | 1,265 people, about 5,700 checks in 13 months | Chrome listing gone, website still answers | Makers: "We do not believe that this practice is popular." No closing statement found |
| Volunteer Science price tool | Northeastern University, December 2016 | No figure found | No live copy found | Makers: "very resource-intensive"; "little evidence of price discrimination" |
| Hannak and others 2014 | Northeastern University | A study with over 300 people, not a product | Published | Not applicable |
| Mastercard patent | Filed 2015, granted 2019 | None | No product found | Unknown |
| Chinese code projects | 2018, 2021, 2023, 2026 | 0 to 2 stars | Unfinished or never spread | One says its price analysis was never completed |
| Priceglass | 2026, "See the prices other people are seeing." | Unknown | Store page and site no longer open | Unknown (**reported**, seen in search results only) |

InvisibleHand and PriceBlink are NOT this idea. They compared shops. Both were moved into CNET Shopping by their owner. PriceBlink still shows 90K users and says it is "going away soon" (**verified**).

## Versions that exist now, and use

PriceMice 10K users. GeoPrice 180. BiasRadar 20. PriceGlass (pooled price history) 8. Price markup detector 7. Flight Stealth Auditor 4. PriceGit 4. PriceLens, Price Guard, PriceGhost and PriceShield: GitHub only, 0 stars. JACOBI: GitHub only, 4 stars. (**verified**, December 2026.) This is the "5 to 40 tiny apps" pattern, with one exception that has a famous maker.

Why the tiny ones are little used (**inference**): most are under a year old, several must be loaded by hand, none had press found. So they do not prove weak demand. The better test is $heriff: with press and television, people made about 4.5 checks each in 13 months.

## Large companies and general assistants

- No feature that answers "is my price different from other people's" was found at Honey, Capital One Shopping, Keepa, Klarna or Google (one search; absence is not proof).
- **ChatGPT cloud browser** (**verified**, help page): "runs on a separate computer", opens public and signed-in sites, on paid plans. So it is itself a clean browser elsewhere.
- **Gemini in Chrome** (**verified**, help page): can use your own local Chrome with your sign-ins or a remote browser in the cloud. Both halves of the check sit in one product. The page says nothing about comparing the two. It is not available in Incognito mode.
- No report of anybody asking an assistant for this check was found. That it could do so for an open web page is **inference**; I did not test it.

## How it could be built, in short

A Chrome extension reads the price on the page, opens the same address in a clean window with cookies removed, then a second clean window as a control for random changes, and optionally asks a server in another place. It shows "same", "different by X" or "could not check". Hard parts: reading the final price with tax and coupons, sites that ask for a human check, apps with no web page, and shop terms that forbid automated reading. On an iPhone, one app cannot read another app's screen, so Uber, Instacart and delivery apps need screenshots (**inference**).

## The best argument against

On open web pages the honest answer is usually "same price", or a difference of one or two per cent. The European Commission (94% identical), the $heriff (3.8% of shops), the German and Dutch checks and Karan 2023 (about 1 to 2% at most, on average) all point that way. Where the gaps are large (Instacart until December 2025, Uber and Lyft, Chinese coupons) the price sits in an app tied to an account, and only other people's phones can show it. A clean browser is blind there and would say "same" when it is not. People already have two free ways: a private window, or a friend's phone.

## Verdict

**Does not pass.** By its history it is "tried but failed". It should not go on the list, because what is new (laws, awareness, assistants) does not remove the reason it failed. It also fails the bar on being fully valuable to one person alone, and on being useful to most people.

A narrower form: "same ride or order, two phones, what does each pay?" It would show real gaps. But it needs a second person, and asking a friend does it free. The other narrow form, hotel prices by country, is already PriceMice.

Scores: need is real 5; something is different 4; people would use it 3; it can be built 4.

## Limited searches run

- **App Store** (Apple's search interface): 22 successful searches in 11 countries, 342 apps, none does this. 13 more were refused by rate limits.
- **Google Play**: by web search only, no match.
- **Chrome Web Store**: about 24 listings opened. **Firefox**: 10 queries, no match.
- **GitHub**: 10 queries. **Hacker News**: 7 queries. **Product Hunt**: by web search only; pages refused.
- **Google Patents**: Mastercard found.
- Languages: English, Chinese, German, French, Korean, Japanese, Dutch; App Store terms also in Portuguese, Spanish and Russian. No tool found for Korea, Japan, Germany or France apart from GeoPrice.

## Could not open or find

- The FTC January 2025 study: the site refused my direct request. Read only through a tool's summary.
- "Who is Fiddling with Prices?" at ACM: refused (403). A try at an archived copy was blocked by this session's permission rules, so I stopped. The dissertation was used.
- Product Hunt, Gizmodo, Moneywise, chrome-stats.com and Fast Company: refused or empty.
- Closing statements or final user numbers for $heriff version 2 and the Volunteer Science tool: not found.
- Priceglass: neither the listing nor the site opens.
