# Audit of the search: where it never looked, and the known unknowns

Written 26 December 2026. No web was used. Tags: **verified** = seen in a file named here. **inference** = my reasoning. **GK** = from general knowledge, not checked.
A zero in the reading log means that no page of that site was opened and logged. It does not prove that nobody saw it in a search result. Queries to search interfaces are not logged, and a few opened lists are missing (see 4.2).

## 1. The answer in short

1. **The hunt for dead products was a hunt through memory.** All seven primary hunters began with a list. Six wrote it from recall, and the seventh took it from the project's own notes. The seven lists hold 389 numbered rows (their own counts add to 459 products). 11 of the 389 rows carry a link or a "verified" mark. About 5 to 7 products came from an opened list of dead products. (verified, count of 5 to 7 is my reading)
2. **No crowdfunding page, no web-archive page, no Reddit, no X, and none of the large question-and-answer sites (Stack Exchange, Quora, Zhihu, Yahoo Chiebukuro) was opened in 4,675 entries.** Ask MetaFilter has 3 pages, all in round one. Of 149 kinds of place I tested, 79 have no page at all and 37 have three or fewer. (verified)
3. **Part of this was instructed, not suffered.** All six scripts told researchers that Reddit and Product Hunt often refuse. Five of the six added "say so and move on". 12 of the 31 reports that mention Reddit say it was not tried or not opened. The report says "Reddit and X were mostly blocked". That is not what those 12 say. (verified)
4. **The way in was not shared.** Several researchers wrote that Google Play "has no search interface I could call". Three others ran it: 12 wordings in one report, and 761 and 855 descriptions in two more. (verified)

## 2. The reading log, counted

Method: a script splits reading-log.md at line 1335 and reads each line that begins "- [". Round one: 1,321 entries, 487 sites. Round two: 3,354 entries, 1,144 sites. No link repeats, inside or across rounds. (verified)

### 2.1 By kind

| Kind | Round one | Round two | Share of round two |
|---|---|---|---|
| company site, help page, charity or other | 381 | 1135 | 33.8% |
| news, trade press or magazine | 137 | 609 | 18.2% |
| app store (Apple) | 87 | 456 | 13.6% |
| research paper or university | 293 | 414 | 12.3% |
| add-on store or other app catalogue | 0 | 192 | 5.7% |
| code host | 0 | 165 | 4.9% |
| patent | 0 | 88 | 2.6% |
| forum, community or launch site | 29 | 86 | 2.6% |
| government, statistics or world body | 245 | 72 | 2.1% |
| app store (Google Play) | 95 | 62 | 1.8% |
| personal blog or newsletter | 7 | 38 | 1.1% |
| encyclopaedia | 5 | 20 | 0.6% |
| market data, polls and consultancies | 42 | 15 | 0.4% |
| video | 0 | 2 | 0.1% |
| crowdfunding | 0 | 0 | 0% |
| web archive | 0 | 0 | 0% |

The kinds are assigned by rules on the site name. In a random sample of 45 from the last class ("company site, help page, charity or other"), I judged about 12 to belong elsewhere, mostly blogs and trade press. So read that class as about 25% too high, and news and blogs as too low. The other classes were not sampled.

What it shows (inference):
- Round two moved from people to products. Government and statistics fell from 245 pages to 72 while the total rose 2.5 times. App stores, add-on stores, code and patents rose from 182 to 963.
- Forums and launch sites are 86 pages of 3,354. 57 of those are Hacker News, Product Hunt, Hunted.space, Devpost and Y Combinator, where makers talk. Ordinary people talking to each other are about 15 to 20 pages. That is about half of one per cent.
- Video: 2 pages, one of them a YouTube search page. Crowdfunding: 0. Web archive: 0.

### 2.2 By site, the top 25

| Round one: site | pages | Round two: site | pages |
|---|---|---|---|
| nih.gov | 151 | apple.com | 498 |
| google.com | 99 | google.com | 335 |
| apple.com | 95 | github.com | 138 |
| doi.org | 46 | arxiv.org | 126 |
| who.int | 24 | doi.org | 97 |
| ilo.org | 23 | techcrunch.com | 74 |
| pewresearch.org | 23 | nih.gov | 65 |
| gov.uk | 20 | blog.google | 28 |
| techcrunch.com | 20 | ycombinator.com | 25 |
| worldbank.org | 16 | macrumors.com | 24 |
| un.org | 14 | 9to5google.com | 23 |
| ourworldindata.org | 11 | androidauthority.com | 20 |
| gallup.com | 11 | yahoo.com | 19 |
| europa.eu | 11 | wikipedia.org | 19 |
| algolia.com | 11 | github.io | 18 |
| which.co.uk | 10 | digitaltrends.com | 15 |
| trustworthy.com | 8 | producthunt.com | 15 |
| openai.com | 8 | mozilla.org | 15 |
| blog.gov.uk | 8 | 9to5mac.com | 14 |
| service.gov.uk | 7 | microsoft.com | 14 |
| kff.org | 7 | openai.com | 14 |
| blog.google | 7 | pages.dev | 13 |
| 9to5google.com | 7 | itmedia.co.jp | 11 |
| kivra.se | 7 | dev.to | 11 |
| bls.gov | 6 | financial-ombudsman.org.uk | 11 |

In round two apple.com (498) and google.com (335, of which Chrome Web Store 160, Google Patents 72, Google Play 62) are 25% of everything.
990 of 1,292 host names in round two were opened exactly once.

### 2.3 By country and time

- Country endings, both rounds together (verified): Britain 199, Japan 80, Germany 58, China 40, Korea 34, Netherlands 27, India 19, France 13, Russia 10, Brazil 8, Italy 6, Spain 5, South Africa 5, Taiwan 4, Mexico 3, Argentina 2. One each: Turkey, Indonesia, Nigeria, Kenya, Pakistan, Philippines, Poland. **None: Egypt, Saudi Arabia, Bangladesh, Vietnam, Thailand, Iran, Ukraine.** Many foreign sites end in .com, so these are floors.
- Titles in a script other than Latin, round two: 121 of 3,354 (3.6%). Researchers often translated titles, so this is a floor too.
- Apple listing pages logged in round two: US 314, Japan 37, China 15, Korea 12, Britain 10, India 8, Germany 5, Netherlands 5, Canada 3, Taiwan 3, Spain 2, and 1 each for Brazil, Turkey, Australia, France and Estonia. The store searches went wider than the pages opened.
- Time: 1,257 round-two titles carry a year. 668 (53%) say 2025 or 2026. 98 (8%) say 2012 or earlier. 36 (3%) say 2007 or earlier. For a hunt for dead products that is thin before the smartphone.

### 2.4 149 kinds of place, counted in the log

The list of places is GK. The counts are verified. They come from site-name patterns, and I corrected 11 rows by hand where a pattern caught the wrong site.

| Kind of place | Round one | Round two |
|---|---|---|
| 5channel, Hatena bookmark or anonymous diary | 0 | 0 |
| ACM Digital Library | 0 | 0 |
| APKMirror, APKPure and dead-app stores | 0 | 0 |
| Agony aunts and advice columns | 0 | 0 |
| Alexa skills, Google Actions, Bixby | 0 | 0 |
| AlternativeTo | 0 | 0 |
| Ars Technica | 0 | 0 |
| Baidu (search, Tieba, Zhidao) | 0 | 0 |
| Bilibili | 0 | 0 |
| CES and trade fair catalogues | 0 | 0 |
| CNKI, Wanfang (China) | 0 | 0 |
| Clinical trial registers | 0 | 0 |
| Company registers and filings (Companies House, SEC EDGAR) | 0 | 0 |
| Consumer spending surveys | 0 | 0 |
| Court and bankruptcy dockets | 0 | 0 |
| Crunchbase, PitchBook, Tracxn, Dealroom | 0 | 0 |
| Douban | 0 | 0 |
| Emergency-line and helpline logs | 0 | 0 |
| Espacenet, WIPO, J-PlatPat, KIPRIS, CNIPA, Lens | 0 | 0 |
| Ethnography (EPIC, HRAF, Ethnohub) | 0 | 0 |
| Facebook apps, chat bots, Slack, Telegram, Discord bots | 0 | 0 |
| Facebook groups and pages | 0 | 0 |
| GitLab, SourceForge, Codeberg, Gitee | 0 | 0 |
| Hammacher Schlemmer, SkyMall, As Seen On TV | 0 | 0 |
| Hugging Face | 0 | 0 |
| Idea lists and requests for start-ups (YC RFS, a16z) | 0 | 0 |
| Indiegogo | 0 | 0 |
| Jobs and occupation data (O*NET) | 0 | 0 |
| Kaskus | 0 | 0 |
| Kickstarter | 0 | 0 |
| Kicktraq, BackerKit, crowdfunding data (ICPSR, Web Robots) | 0 | 0 |
| Lego Ideas, IdeaStorm, MyStarbucksIdea | 0 | 0 |
| Libraries and reference desks | 0 | 0 |
| Makuake, Campfire, Greenfunding (Japan) | 0 | 0 |
| Mass Observation, oral history, StoryCorps, Studs Terkel | 0 | 0 |
| Mumsnet, Netmums, BabyCenter | 0 | 0 |
| Museum of Failure | 0 | 0 |
| Nairaland, JamiiForums | 0 | 0 |
| Naver Knowledge iN, Cafe | 0 | 0 |
| Newspaper archives | 0 | 0 |
| Old magazines, catalogues, book scans | 0 | 0 |
| Old software (CNET Download, Softpedia, Tucows, Vector, CD-ROM) | 0 | 0 |
| Our Incredible Journey | 0 | 0 |
| PDA and early phones (Palm, Symbian, Windows Mobile, BlackBerry, Java ME, Windows Phone, webOS) | 0 | 0 |
| PTT, Dcard | 0 | 0 |
| Patents granted to individuals, inventor fairs | 0 | 0 |
| Quirky, Betabrand and other co-creation sites | 0 | 0 |
| Quora | 0 | 0 |
| RISS, KCI (Korea) | 0 | 0 |
| Reddit | 0 | 0 |
| RuStore, Cafe Bazaar, Aptoide, ONE Store | 0 | 0 |
| Samsung, Amazon, Huawei, Xiaomi app stores | 0 | 0 |
| SciELO, Redalyc (Latin America) | 0 | 0 |
| Search-suggest and "people also ask" harvests | 0 | 0 |
| Slant, Capterra, G2, GetApp | 0 | 0 |
| Stack Exchange network | 0 | 0 |
| Tencent MyApp, Wandoujia, Coolapk, Qimai | 0 | 0 |
| Theses (ProQuest, EThOS, DART, OATD) | 0 | 0 |
| Threads, Bluesky, Mastodon | 0 | 0 |
| Trade mark registers | 0 | 0 |
| US FCC equipment filings | 0 | 0 |
| Ulule, KissKissBankBank, Startnext, Goteo | 0 | 0 |
| Wadiz, Tumblbug (Korea) | 0 | 0 |
| Walmart, Target, Best Buy reviews | 0 | 0 |
| Wayback Machine | 0 | 0 |
| Weibo | 0 | 0 |
| Wikipedia lists or categories of dead products (title) | 0 | 0 |
| Wired | 0 | 0 |
| World Values Survey, Eurobarometer, ESS, GSS, ISSP | 0 | 0 |
| World's Fair of old futurism, "why don't we have" | 0 | 0 |
| X / Twitter | 0 | 0 |
| Xiaohongshu | 0 | 0 |
| Yahoo Chiebukuro | 0 | 0 |
| Zeczec, flyingV, JD/Taobao crowdfunding | 0 | 0 |
| Zhihu | 0 | 0 |
| archive.today, other web archives | 0 | 0 |
| forocoches, Taringa, Reclame Aqui | 0 | 0 |
| gutefrage | 0 | 0 |
| i-mode and Japanese feature-phone services | 0 | 0 |
| Amazon product pages and reviews | 1 | 0 |
| Apple / Google / Microsoft / Samsung support communities | 0 | 1 |
| BetaList, Launching Next, Indie Hackers | 0 | 1 |
| Clien, DC Inside, Ppomppu, Blind | 0 | 1 |
| Core77, Yanko Design, design awards | 0 | 1 |
| Etsy, eBay, Gumroad | 0 | 1 |
| Franchise, trades and concierge services (what people pay others for) | 1 | 0 |
| Grant databases (NSF, NIH RePORTER, CORDIS, SBIR, UKRI, KAKEN) | 0 | 1 |
| IEEE Xplore | 0 | 1 |
| IFTTT, Shortcuts, Zapier, Tasker recipe galleries | 0 | 1 |
| Killed by Google / Microsoft / Apple graveyards | 0 | 1 |
| Parliament and local-government questions | 0 | 1 |
| Rakuten, Taobao, JD, Coupang, Mercado Libre, Flipkart, Shopee | 0 | 1 |
| Religious and community service sources | 0 | 1 |
| Smart watch, TV, car, headset app stores | 0 | 1 |
| Spreadsheet and Notion template markets | 1 | 0 |
| Teachers' and schools' sources (Tes, TPT) | 0 | 1 |
| The Verge | 0 | 1 |
| TikTok, Douyin | 0 | 1 |
| YC company directory | 0 | 1 |
| YouTube | 0 | 1 |
| CB Insights | 0 | 2 |
| CiNii, J-STAGE (Japan) | 0 | 2 |
| Failory, Startup Graveyard, Autopsy, Startup Cemetery, Loot Drop | 0 | 2 |
| Funded innovation contests (XPRIZE, Nesta, Grand Challenges, Longitude) | 0 | 2 |
| Lifehacker, MakeUseOf, How-To Geek | 0 | 2 |
| Pikabu, Habr, vc.ru | 0 | 2 |
| Podcasts and transcripts | 0 | 2 |
| Self-help and etiquette sources | 2 | 0 |
| V2EX | 0 | 2 |
| wikiHow, Instructables, iFixit, Hackaday | 0 | 2 |
| Ask MetaFilter | 3 | 0 |
| Google Trends, keyword data, AnswerThePublic | 0 | 3 |
| New Atlas, Gizmag | 0 | 3 |
| Occupational therapy, nursing and care sources | 3 | 0 |
| Technical Disclosure Commons | 0 | 3 |
| Trustpilot, Sitejabber, PissedConsumer | 0 | 3 |
| CNET, ZDNet | 0 | 4 |
| Custom GPT and AI tool directories | 0 | 4 |
| FTC cases | 3 | 1 |
| Feature-request boards (UserVoice, Canny, vendor ideas) | 2 | 2 |
| Government petitions and suggestion boxes | 0 | 4 |
| F-Droid | 0 | 5 |
| National consumer centres (Kokusen, 12315, KCA) | 0 | 5 |
| US FDA device database and MAUDE | 0 | 5 |
| Assistive technology catalogues (AbleData, EASTIN, RNIB, AppleVis) | 0 | 6 |
| App data (Sensor Tower, data.ai, AppBrain, 42matters) | 0 | 7 |
| Citizens Advice and similar | 3 | 4 |
| Lost-property, insurance claim and repair statistics | 0 | 7 |
| Consumer complaint databases (CFPB, FCC, NHTSA, CPSC) | 7 | 1 |
| Development aid and ICT4D (GSMA, Dimagi, ICTworks) | 5 | 4 |
| University and company lab pages (MIT Media Lab, MSR, Google Research, Sony CSL) | 1 | 8 |
| Devpost, hackathon archives | 0 | 10 |
| Time-use surveys | 9 | 1 |
| Ombudsman decisions | 0 | 11 |
| US patent office | 0 | 12 |
| Firefox, Edge, Opera, Safari add-ons | 0 | 15 |
| Consumer tests (Which?, Consumer Reports, test.de, Que Choisir) | 12 | 7 |
| Product Hunt | 1 | 21 |
| Scratch, Glitch, Replit and vibe-coded galleries | 1 | 22 |
| Wikipedia | 5 | 19 |
| Hacker News | 15 | 26 |
| Google Patents | 0 | 72 |
| TechCrunch | 20 | 74 |
| arXiv | 6 | 126 |
| Google Play | 95 | 62 |
| Chrome Web Store | 0 | 160 |
| GitHub | 3 | 164 |
| PubMed and PMC | 151 | 65 |
| Apple App Store | 87 | 456 |

Notes on the table:
- All the zeros the author named are confirmed for opened pages: Reddit, X, Kickstarter, Indiegogo, the Wayback Machine, Crunchbase, the ACM library, Zhihu, Xiaohongshu, Bilibili, Baidu, and the Huawei and Xiaomi app stores. "crunchbase", "zhihu" and the rest were matched on the site name. One ACM paper was read from a copy on a university site.
- "Killed by Google: full list" was opened (log line 3518). It lists every closed Google product (roughly 300, GK). The hunters' notes never mention it, and no row-by-row reading is recorded.
- Two V2EX threads of wished-for apps, three MetaFilter pages, one MacRumors thread "What apps do you miss?" and four petitions are nearly the whole of "people asking for a thing in their own words".

## 3. What the researchers say they could not do

Source: could_not_find_or_open, could_not_check and where_the_first_search_was_thin in the six results files (454 statements, 43 of 57 results), plus the "What I could not" sections of the inventors' and hunters' notes. **The 14 results from inventors and hunters have no field for obstacles.** Their results do not hold one; only their notes files do. So anyone who works from the results files is blind to them exactly where "tried but failed" was decided. (verified) The hunter died-abroad.md has no such section at all. (verified)

### 3.1 By kind of obstacle

528 statements in all. One statement can have more than one kind. Kinds are set by word rules, so treat the numbers as good to about 10 to 15%.

| Obstacle | Code | Statements | Reports (of 56 with any) |
|---|---|---|---|
| refused, blocked, empty or broken page | R | 165 | 53 |
| no figure, study or fact found | N | 150 | 47 |
| other detail not established | O | 97 | 46 |
| read only as abstract, summary or through others | A | 85 | 43 |
| language or country not searched or thin | G | 60 | 41 |
| source type not searched | S | 49 | 33 |
| no hands-on test | H | 31 | 26 |
| paywall or only free part read | P | 11 | 9 |
| shared search allowance or limit ran out | L | 7 | 7 |

### 3.2 The obstacles that repeat, by place

Counted as reports (of 57) whose statements name the place as refused, thin or not tried. Six inventors add a few more, given in brackets where counted.

| Place or limit | Reports |
|---|---|
| Product Hunt | 31 (37 with inventors) |
| Patents of any office | 31 (Google Patents refused or limited: 19; Espacenet or WIPO not reached: 7) |
| Reddit | 27 (31 with inventors; 12 of the 31 not tried or not opened) |
| No figure for use | 25 |
| Studies read as abstracts only | 23 |
| No app or assistant tried by hand | 22 |
| GitHub, whole or in part | 19 |
| WeChat mini-programs | 19 |
| Google Play thin or not searched | 17 (19 with inventors) |
| Apple's store search failed or was slowed | 16 |
| Huawei, Xiaomi or other Chinese stores | 15 |
| A language or country not searched | 14 |
| Firefox, Edge or Opera add-ons | 13 |
| Chrome Web Store pages empty or not searched | 12 |
| Xiaohongshu | 10 |
| X | 9 |
| Android Authority | 7 |
| Web archive | 6 |
| Shared search allowance ran out | 6 |
| Paywall | 6 |
| ACM library | 5 |
| Fast Company | 5 |
| YouTube, TikTok or Douyin | 5 |
| Zhihu, Devpost, Springer, SamMobile | 4 each |
| AlternativeTo, NPR, Kickstarter or Indiegogo, PubMed Central pages | 3 each |
| Trustpilot, Indie Hackers | 2 each |

Counted by word patterns per report. Some reports name a place because it was reached in part.

What nobody wrote down as missing, because nobody thought of it (verified by search of all the statements): Stack Exchange, Kaggle or other store snapshots, Wikidata, the Mozilla archive of old add-ons, Palm, Symbian or i-mode software, trade marks, FCC filings, company registers, grant databases, theses as a class, assistive-technology catalogues, advice columns, newspaper archives, oral history.

### 3.3 Files and projects somebody said should be opened by hand

- BookingGuard by Vianmell-lab (GitHub, October 2025). Could be the same idea as "Does this match".
- AttentionTwin, PhoneWhisperer and notification_auditor (GitHub). Could be close to "Did You Miss It?".
- onghaig/haircare-app, pull request 23. Could be close to "Since when?" for the hairline.
- Patents US 10,832,160 and US 11,574,339 (notifications); US 11,133,099 and US 11,366,634 (memory recall); JP6251489B2 (photos).
- Ask Photos, Gemini and Siri tried by hand on "Since when?". The researcher wrote "someone should do this first". The top pick of the report still rests on not knowing. (verified; deep since-when and prove since-when)

### 3.4 The full list, by idea

Codes are those of table 3.1. The words are the researchers' own. Statements that only repeat the places in 3.2 are counted and not written out.

#### Strands (widening) (107 statements)

- [RA] PubMed and PubMed Central pages returned a browser check; I read those papers through Europe PMC or as abstracts only. (young-and-very-old)
- [R] Globes (first report of OrCam's closure), the Alzheimer's Society page on CrossSense and Product Hunt (KindredMind) refused automated reading. (young-and-very-old)
- [R] Tom's Guide and AARP pages on new products for older people returned only menus. (young-and-very-old)
- [RG] I did not open the Japanese Cabinet Office white paper on older people's daily difficulties or the Chinese oldest-old survey (CLHLS). (young-and-very-old)
- [N] I found no survey asking people over 80 directly what they miss most. (young-and-very-old)
- [O] I did not manage to read a study of how much slowing speech helps older listeners. (young-and-very-old)
- [AG] Chouinard 2007, Muris 2001, Gordon 2007, Hamdy 2018, the voice-disorder meta-analysis and the Japanese voice-and-hearing study were read as abstracts only. (young-and-very-old)
- [S] I did not check Voiceitt, Google Project Relate, KindredMind, MentiaCompanion or toilet-map apps. (young-and-very-old)
- [R] Product Hunt pages (YourBestAccent and others): bot check (body-senses-making)
- [RA] PubMed Central pages (P&G connected-toothbrush app data study PMC11640869; Wagner 2013): bot check, abstracts read through Europe PMC where available (body-senses-making)
- [R] Springer article s12903-025-05907-5 on toothbrushing: 503 error (body-senses-making)
- [R] Zhihu articles on Robam AI cooking glasses: empty page (Xinhua read instead) (body-senses-making)
- [R] UC Davis EatSmart CoChef page: bot check (body-senses-making)
- [R] App Store pages for SlowEat, Truthbrush, Speak Quieter, StepChef: empty (body-senses-making)
- [A] Fitbit community thread asking for a signal when the voice is raised: page loaded without the thread (body-senses-making)
- [A] The FakeForward paper itself (only the University of Bath press release was read) (body-senses-making)
- [A] The full AARP Home Alone Revisited report (only the press release was read) (body-senses-making)
- [N] Usage figures for Amazon Halo Tone, and the share of connected-toothbrush owners who keep using the app: not found (body-senses-making)
- [R] The CHI 2019 paper on voice navigation of how-to videos (KAIST repository page did not load) (body-senses-making)
- [O] Posture wearables (Lumo Lift and similar): not researched in depth (body-senses-making)
- [GN] No searches in Korean, Spanish, German, Hindi or other languages (body-senses-making)
- [O] Reddit and trade-forum threads: the search tool returned almost none and the one forum link tried was dead, so there is little unprompted worker voice (hand-work)
- [A] Full Bourne AI survey report and questionnaire (read two trade-press reports of it only) (hand-work)
- [P] Full ServiceTitan 2026 State of AI in the Trades report (behind a form) (hand-work)
- [A] Full JILPT report No.271 (read the summary page and first two tables) (hand-work)
- [O] The UCL Nanjing delivery-rider heat paper itself (news page only, no sample size) (hand-work)
- [R] NIOSH and GAO documents on worker wearables (refused) (hand-work)
- [R] Cochrane page on manual handling advice (refused) (hand-work)
- [RA] Pages on the Skoda Sound Analyser and on Viture Helix glasses (refused; known from search-result titles only) (hand-work)
- [R] Springer 2026 paper on pesticide advice (refused) and CABI Crop Sprayer page (refused) (hand-work)
- [N] Usage figures for the OSHA-NIOSH heat app beyond its 316 ratings, and for ClimApp, Jornaler@ and the DOL timesheet app (hand-work)
- [N] Whether Amazon Part Finder still exists (hand-work)
- [N] Outcome of the 2023 Grand Challenges pesticide speech-app grant (hand-work)
- [PN] Solid evidence on kitchens, shops and markets, cleaning and paid care work (hand-work)
- [O] Evidence on phone-based drowsy-driving detection (one search run, nothing read) (hand-work)
- [R] JamiiForums Swahili thread on operators and data (Cloudflare block) (africa-latam-mideast)
- [R] GSMA and Viamo report 'Voice-First Generative AI for Impact 2025' (blocked) (africa-latam-mideast)
- [R] PhoneArena on Datally's removal (blocked); used 9to5Google instead (africa-latam-mideast)
- [R] El Toque on Cuba's medicine crisis (blocked) (africa-latam-mideast)
- [R] The Standard (Kenya) on subscribers losing inactive lines (403) (africa-latam-mideast)
- [R] Al-Ahram on Dar al-Ifta's 2024 figures (blocked) (africa-latam-mideast)
- [R] Retail Insider on AI calling businesses (blocked) (africa-latam-mideast)
- [R] JMIR 2026 paper e113397 (empty page) (africa-latam-mideast)
- [RA] News-Medical on the ChatCPR proof of concept (page did not render; known from the search-result title only) (africa-latam-mideast)
- [RGN] WhatsApp help page on transcript languages (error); used WABetaInfo instead (africa-latam-mideast)
- [R] TecMundo on why Brazilians send so many voice notes (fetch failed) (africa-latam-mideast)
- [RA] Mehr News (Persian) on petition writers outside Tehran courts (fetch failed; title only) (africa-latam-mideast)
- [R] La Tribuna (Honduras) 'no hay sistema' (blocked) (africa-latam-mideast)
- [N] No survey found that counts people who lost an account or phone number in these regions (africa-latam-mideast)
- [N] No usage figures found for the Egyptian Drug Authority medicine-finding service or the IFRC first aid app (africa-latam-mideast)
- [A] Full text not read: NBER w18093 (Lima taxis) and the APSR Ghana taxi experiment (abstracts only); IDB 'El fin del trámite eterno' (press release only) (africa-latam-mideast)
- [PG] Hausa search returned only how-to blogs and a paid e-book title, nothing citable as evidence (africa-latam-mideast)
- [RA] Full text of Holt and Vinopal 2023 on waiting (journal returned an error, preprint server refused); abstract only (lost-time)
- [N] Any independent measurement of time spent looking for things at home, deciding what to eat, or deciding what to wear; all figures are sellers' surveys (lost-time)
- [R] Meta's Connect 2026 announcement page would not load, so what Meta's glasses shipped in September 2026 is not certain (lost-time)
- [R] Patent files on left-behind alerts (scanned images, unreadable) (lost-time)
- [R] Carta Healthcare release on patients repeating information (access denied) (lost-time)
- [R] Two pages on the fate of UK auto-switching services (did not load) (lost-time)
- [A] The Eager 1991 paper and the original tip-of-the-tongue diary studies were not opened; figures are from a review abstract (lost-time)
- [GN] No searches in French, Portuguese, Korean, Hindi or Arabic (lost-time)
- [SN] How much Microsoft Recall is used, and the list of dead parking apps, were not checked (lost-time)
- [R] Blocked or broken: webtan.impress.co.jp report of the Softsu survey (read the company release instead), nhadautu.vn, news1.kr, 36kr.com, newsclick.in, ditoday.com, atsoho.com, one removed livedoor page, one korea.kr page that timed out (asia-own-languages)
- [RG] Urdu search returned only questionnaires and training guides; Tagalog search returned English-language Philippine pages that I did not open; Hindi results were mostly English-language Indian pages, so Pakistan, the Philippines and Vietnam are thin (asia-own-languages)
- [GN] No national survey found for getting lost indoors, for the daily meal decision in China or Korea, or for money owed by friends in China or India (asia-own-languages)
- [HN] No app-store reviews or download figures checked for any product (asia-own-languages)
- [N] No academic study read in full; evidence is surveys, company releases and news, and several surveys were run by a company with something to sell (asia-own-languages)
- [O] Sample size of the Mynavi resignation-agency survey was not on the page I read (asia-own-languages)
- [N] What became of Google's 2022 prescription-reading prototype (asia-own-languages)
- [O] For A1 and the kiosk half of A3 the search for an existing product was only one or two queries, so 'never done' is not yet proven (asia-own-languages)
- [R] Meta's page 'Everything We Announced at Meta Connect 2026' (server error); I used the Meta newsroom page of the same day instead (newly-possible)
- [R] University of Pittsburgh page on Wang and Kenny's harsh verbal discipline study (fetch tool failed, PubMed returned nothing); its numbers are not used (newly-possible)
- [A] Straus and Field 2003 paper itself; only the press release was read, which gives no percentages (newly-possible)
- [R] OpenAI help page on 1-800-ChatGPT (error), so its current status is unconfirmed (newly-possible)
- [O] Chrome Web Store page for 'Smart Checkout Guard' (returned the store home page) (newly-possible)
- [RA] App Store pages and the GSMA Viamo PDF could not be read with curl; both were read through the fetch tool's summary (newly-possible)
- [A] Yeung et al. 2023 on Amazon Halo Tone: abstract and introduction read, not the whole paper (newly-possible)
- [A] COACH dementia study: PubMed abstract only (newly-possible)
- [N] No primary source opened today for video and 3D generation, ChatGPT video mode of December 2024, or the first computer-use previews; those are from recall (newly-possible)
- [N] Whether Ring's custom anomaly alerts or Arlo's custom detection shipped (newly-possible)
- [N] Whether Meta's 'super sensing' or 'Name Tag' shipped (newly-possible)
- [S] Reddit, forums and patents were not searched in this strand (newly-possible)
- [N] No history-of-service or anthropology source was read; the list of human roles is my own background knowledge (stopped-noticing)
- [N] No survey of how many people want feedback on how they come across, or a private cue in the moment (stopped-noticing)
- [N] Usage figures for Amazon Halo Tone, Nirva, Ambi and Apple Live Rewind (stopped-noticing)
- [N] How the Companion walk-home app ended (stopped-noticing)
- [N] Whether a check-in app that needs no check-in (phone activity only) exists: searched once, found none, not a never-done claim (stopped-noticing)
- [A] Full text of Abi-Esber et al. 2022 and of Hunsaker, Zhang and Lee: releases only (stopped-noticing)
- [A] Citizens Advice 'Built to fail' PDF: summary page only (stopped-noticing)
- [RA] Pages that returned nothing or a robot check: APA press release, Motor1 (twice), Android Authority on Meta face-recognition code, The Ladders, the NCMR journal page, New Statesman on Companion (stopped-noticing)
- [S] Reddit, Product Hunt and Google Play were not tried; app use is judged from US App Store rating counts only (stopped-noticing)
- [GS] Not searched in Spanish, Portuguese, Arabic, Hindi or Korean (stopped-noticing)
- [A] Indoor wayfinding, hearing in noise, regretted messages and machine-noise diagnosis were searched once each and not read in depth (stopped-noticing)
- [RA] NPR, the FTC's own press release and class-action report, Top Class Actions, Fast Company, Springer (Scientific Reports), MobiHealthNews, Wareable, eMarketer and Android Headlines refused automated reading; facts resting on them are marked reported from search-result titles (graveyard)
- [N] User counts in the Chrome Web Store for the AI readers of terms and the fake-review checkers (graveyard)
- [N] What became of the University of Washington ear-infection app, of the Senosis phone tests inside Google, and whether Kinsa's illness map still runs (graveyard)
- [O] The original papers behind the 'biggest lie on the internet' experiment, the JAMA analysis of the Apple Watch hypertension feature, and the ear-infection study in Science Translational Medicine (I read press accounts only) (graveyard)
- [N] Any figure for how much money goes unclaimed in price-drop refunds, and any survey of how many people want to know what illness is going around (graveyard)
- [N] Whether Google Maps or Apple Maps added a lit-streets walking option in any country in 2026: I found no report of one, which is not proof (graveyard)
- [S] The 2026 field of news apps that tell you only what changed (Circa's successors): not surveyed (graveyard)
- [G] Dead products in China, Japan, Korea and India: all searching was in English (graveyard)
- [S] Several histories are from my own recollection and were not checked today: SketchFactor's closing date, Bose ending its audio-glasses programme, Terms of Service; Didn't Read, Privacy Bird, Google Schemer, Sosh, Upcoming, and shops withdrawing price-match policies (graveyard)
- Repeats, not written out again: 6 statement(s) that name only the obstacles in table 3.2.

#### Since when? (16 statements)

- [N] Any figure for how often an ordinary photo library shows a given spot (deep since-when)
- [N] Any count of how often people ask 'has this always been there?' (deep since-when)
- [H] Siri AI, Ask Photos and Gemini could not be tried by hand on a small spot; someone should do this first (deep since-when)
- [O] Full text of the 2026 and 2025 acromegaly studies, Hanrahan 1997, the 2004 mole photo trial, the European dermatologists' statement on apps (doi 10.1111/jdv.19521) and a 2026 review of photo aids (doi 10.1177/10901981261479324) (deep since-when)
- [O] The FTC's own notice on MelApp and Mole Detective (known only through the BMJ review) (deep since-when)
- [A] Help pages of Xiaomi, Naver, Kakao, LINE, Baidu, Tencent, Alibaba, Meta, Amazon, Microsoft and ByteDance were not opened; those makers were covered at most by store and web searches (deep since-when)
- [RL] Web search refused many queries for part of the day because of a limit, and some App Store searches outside the US returned few results (deep since-when)
- [GN] What the first search missed: It missed the plain settings of Apple's own Photos app, which is the biggest gap. It ran only a handful of Google Play searches, and the closest small product was there. It undercounted open source tools: there are dozens, and one has 846 stars. It did not cover dead products such as Picasa Face Movies, or Korean products. It also read the IBM patent mainly by its claim. (prove since-when)
- [RAN] A pull request in an open source hair app titled "Add past photos from the library, measured on the phone" (https://github.com/onghaig/haircare-app/pull/23). The page was rate limited each time, so I saw only the title. It could be close for the hairline. (prove since-when)
- [A] Five Immich discussions, titles only, for the same reason. (prove since-when)
- [N] Whether Ask Photos, Gemini or Siri can answer this for a facial feature today. (prove since-when)
- [RG] Japanese patent JP6251489B2 did not load. (prove since-when)
- [N] How often people really ask "since when?" about their face. I found no count. (prove since-when)
- Repeats, not written out again: 3 statement(s) that name only the obstacles in table 3.2.

#### What You Told Sam (35 statements)

- [RA] Google Patents refused my direct request; one patent hit (US 11,768,879 'Advice presentation system') is a scanned PDF I could not read. Patents are the weakest part of this check (quick what-you-told-sam)
- [R] Chrome Web Store and Firefox add-on listing pages would not open (Chatfossil, Dabir); I saw search results only (quick what-you-told-sam)
- [R] GitHub refused individual repository pages, so star counts come only from search results; Solodox's code not seen; the PyPI page for chatself refused (quick what-you-told-sam)
- [R] Boing Boing, Devpost ('Past Me'), 36Kr and Springer refused or failed (quick what-you-told-sam)
- [GS] Chinese mini-programs and anything inside WeChat cannot be searched from outside (quick what-you-told-sam)
- [O] Samsung, Xiaomi, Huawei, Doubao, Alexa and Copilot: one search, nothing relevant, no pages opened (quick what-you-told-sam)
- [A] OpenAI's own page on the Apple Messages plugin not opened; I rely on Proton's description (quick what-you-told-sam)
- [A] Slater and others 2019 was read in part only (abstract, parts of methods and results); the next researcher should read it in full, since it is the nearest test of hearing your own advice back and the inventor reported finding no such study (quick what-you-told-sam)
- [RG] One German App Store search ('vergangenes Ich Chat') failed and was not retried (quick what-you-told-sam)
- [PA] The Atlantic's November 2026 article on 32,245 text messages (paywall); only the headline and lead were seen. (deep what-you-told-sam)
- [O] The full texts of Trouche 2015, Fingerman 2016 and Cheng 2026. (deep what-you-told-sam)
- [R] The Memora page on Devpost, one Penn State file, the ANZCTR trial page and one Indie Hackers post (blocked). (deep what-you-told-sam)
- [N] Whether WhatsApp Side Chat is now open to everyone. (deep what-you-told-sam)
- [H] I could not try ChatGPT, Gemini or Siri on real messages, so 'they would do it if asked' is a guess. This should be tried first. (deep what-you-told-sam)
- [N] User reports for Take Your Own Advice, Pratibmb, Past Me or Worry Box. (deep what-you-told-sam)
- [R] Some App Store searches outside the US returned nothing or failed, which may be a limit of the service. (deep what-you-told-sam)
- [N] What the first search missed: App Store wording: it used 'own advice' and 'past self', not 'word for word', 'ask your past self' or 'how did I get through it last time', which is where Echo and Offscript sit. GitHub: it searched 'Solomon's paradox' but not 'self-distancing', so it missed Dear Alex. It also took the iPhone message barrier as fixed, although iOS 26 opened a way through Shortcuts. (prove what-you-told-sam)
- [L] Web search stopped after 17 searches because the allowance shared by all agents was used up. I did not work around it (prove what-you-told-sam)
- [GN] No web searches in German, French, Spanish, Portuguese, Hindi or Russian, only store searches (prove what-you-told-sam)
- [H] I did not test ChatGPT, Gemini, Gemini Notebook or Siri on a real chat (prove what-you-told-sam)
- [O] None of the three re-opened studies was read in full; I read the methods and main results (prove what-you-told-sam)
- [N] What the first search missed: Both earlier checks missed plain ask-your-exported-chat tools such as Staty, Chat Inspector and WhatsApp Ask. They also missed two studies on recalling help you gave, which test the idea more closely than most studies they cite. Patents were hardly looked at. They are better covered now, but still not well. (prove what-you-told-sam-2)
- [RGS] WIPO, Espacenet and Justia refused access. Lens, FreePatentsOnline and KIPRIS gave nothing. The US patent office search returned errors. The Japanese patent office was opened but not searched. (prove what-you-told-sam-2)
- [R] About half of the Google Patents queries were blocked. The claims of US10853717B2, KR102975950B1 and JPWO2019082687A1 were not seen. (prove what-you-told-sam-2)
- [H] Reddit and X were not really searched. That is where stories of doing this by hand would most likely be. (prove what-you-told-sam-2)
- [S] The custom ChatGPT store cannot be browsed from here. (prove what-you-told-sam-2)
- [N] Whether WhatsApp Side Chat is open to everyone, and how far back WeChat's Xiaowei can read. (prove what-you-told-sam-2)
- Repeats, not written out again: 8 statement(s) that name only the obstacles in table 3.2.

#### Walk me back (memory interview) (26 statements)

- [RGSN] What the first search missed: It searched for daily life and lost things, not for the technique under its forensic names. So it missed Spot, iWitnessed and the digital self-interview. It flagged the VMAT paper by title but did not open it. It did not try short everyday phrases in Chinese or Japanese ('帮我想起来', '思い出す'), did not treat hypnosis recordings as a rival, and read no patent text. (check one-place-only 1)
- [G] The open web in Chinese, Japanese, Korean, German, French, Spanish, Hindi and Russian (App Store and GitHub only in those languages) (check one-place-only 1)
- [O] Google Play beyond one search, and Alexa skills (check one-place-only 1)
- [O] The store of custom versions of ChatGPT (check one-place-only 1)
- [N] What the big assistants shipped or announced since July 2026 (check one-place-only 1)
- [A] Patents: US 11,133,099, US 2021/0349686 and US 11,366,634 are known by title only; no claim was read (check one-place-only 1)
- [R] Full text of the VMAT paper (publisher refused) and of the iWitnessed trial (check one-place-only 1)
- [O] The retrace-app page (this session has no access to that repository) (check one-place-only 1)
- [HN] What Was It Again? was not installed, so I do not know whether it speaks or how many questions it asks (check one-place-only 1)
- [N] Whether app.talktospot.com still works for individuals, and whether Spot's voice line runs the cognitive interview (check one-place-only 1)
- [R] Current state of iWitnessed's own site (one address empty, one did not resolve) (check one-place-only 1)
- [AN] What the first search missed: The first check searched the open web in English only and did not look inside the custom GPT directories, where three of the lost-thing and lost-memory matches were. It rested on the App Store and on papers, while the new matches are plain websites and GitHub projects. The first hunter listed Finderian by title only and got it wrong. Retrace My Steps had been seen by its description only. (prove walk-me-back-2)
- [HN] A live test of any voice assistant (prove walk-me-back-2)
- [O] Gemini gems: no public list found (prove walk-me-back-2)
- [O] The plugin store beyond what gptstore.ai lists (prove walk-me-back-2)
- [N] Whether Lost Item Helper has any users, and whether anyone used the GPTs by voice (prove walk-me-back-2)
- [A] Full texts of Tenney 1984, Fisher 2000 and Mosser 2017: abstracts only (prove walk-me-back-2)
- [AN] Results of the review of technology for misplaced objects at home: only the plan was read (prove walk-me-back-2)
- [O] Devpost entries TraceBack, Refindi and FoundIt! (prove walk-me-back-2)
- [O] Patents cited by the three that were read (prove walk-me-back-2)
- [O] The source count of 50 is approximate (prove walk-me-back-2)
- Repeats, not written out again: 5 statement(s) that name only the obstacles in table 3.2.

#### Did You Miss It? (30 statements)

- [RA] Google Patents refused direct reading. US 10,832,160 was read only through a summarising fetch of a stored copy dated 21 Oct 2026; I did not see the claim text word for word. (quick did-you-miss-it)
- [RA] Four patents were returned by title only and are scanned images at the patent office: 'Adaptive notifications' (EP 2698016, US 8,655,321), US 9,306,888 (filtering notifications by a user's action), US 10,462,281 (notification suppression), US 11,237,885 (notifications and app-launching behaviour). Their claims should be read. (quick did-you-miss-it)
- [O] Google Play has no search I could use directly. Web searches limited to the site miss small apps. (quick did-you-miss-it)
- [RS] Product Hunt, Indie Hackers, AlternativeTo and one Android Authority page (Pixel priority notifications) refused me. I did not try Reddit. (quick did-you-miss-it)
- [O] ChatGPT, Meta AI, Copilot, Alexa, Doubao, Huawei, Honor and Samsung One UI 9: search results only, no page opened. (quick did-you-miss-it)
- [S] Apple's own pages on the iOS 27 Shortcuts notification automation. I saw it only in app makers' descriptions. I did not check whether an iPhone app can see a later app-open or hold back single notifications. (quick did-you-miss-it)
- [RA] The Hacker News threads, the 2017 survey and the 2026 paper were scanned by keyword or read in part, not in full. (quick did-you-miss-it)
- [N] Whether Daywise is still alive and when Echo died. (quick did-you-miss-it)
- [A] The studies behind the need (Fitz 2019, Dekker 2025, Pielot and Rello 2017) were not read; that was outside this task. (quick did-you-miss-it)
- [N] Any study of hiding notifications from their owner without saying which, or of whether knowing about it changes checking (deep did-you-miss-it)
- [R] US 10,832,160 claims, and US 11,574,339 beyond its title: Google Patents refused after a few pages (deep did-you-miss-it)
- [A] Visuri 2019 and Facebook's year-long test: read only through machine summaries or quotes (deep did-you-miss-it)
- [A] Li 2022, Martin and Katz 2010, Goo 2020, Dowrick 2007 and the Spotify paper: abstracts only (deep did-you-miss-it)
- [O] Why Daywise closed (deep did-you-miss-it)
- [R] ACM pages, Android Authority, SamMobile and Apple's developer forum refused me (deep did-you-miss-it)
- [RGS] Chinese Android stores and mini-programs cannot be searched from outside; several App Store searches failed after retries (deep did-you-miss-it)
- [N] A clear Google Play rule on notification access: none found, but I may not have had the right page (deep did-you-miss-it)
- [GN] What the first search missed: I went to wordings the first researcher had not used (scream test, necessity, regret, bouncer, quarantine, fasting, 'diet' in Asian languages) and to 855 Google Play and 1,553 App Store descriptions they had not seen. I also looked at the email cousin (Outlook Clutter), Windows, older dead products (Snowball) and GitHub README text. Still thin after both of us: extension stores, Reddit, X, Product Hunt, patents, Chinese stores and mini-programs, and the open web in other languages. (prove did-you-miss-it)
- [LN] The shared web search allowance ran out after about 25 of my searches. I did not go round the limit, so I did not reach the 60 to 90 web searches and page reads by that route. (prove did-you-miss-it)
- [RS] Patents: only 4 of 5 queries answered before Google Patents refused. US 10,832,160 and US 11,574,339 are still unread. Espacenet and Patentscope were not tried. (prove did-you-miss-it)
- [R] Three GitHub projects that might be close could not be opened after two tries each: rakshit-ladda/AttentionTwin, AbhiLight07/PhoneWhisperer and fabiantorrestech/notification_auditor. Somebody should open them. (prove did-you-miss-it)
- [R] SamMobile, NewsBytes, Eleven Forum and two Android Authority pages refused me. (prove did-you-miss-it)
- Repeats, not written out again: 8 statement(s) that name only the obstacles in table 3.2.

#### Does this match what I already said? (41 statements)

- [O] Google's own 14 December 2026 post on the Gemini agent; read two news reports that quote it (quick does-this-match)
- [R] Travel Sane's own site; Toolify and AlternativeTo refused; read on one directory page only (quick does-this-match)
- [S] Edge add-ons store, Opera add-ons, and Safari extensions as a separate list: not searched (quick does-this-match)
- [O] Google Play: no search limited to play.google.com was run in this pass (quick does-this-match)
- [RG] Chinese app stores and phone assistants (Honor, Xiaomi, Doubao, vivo, OPPO) beyond one web search and one Huawei support page; Apple's China store returned 0 or failed for every wording (quick does-this-match)
- [N] Whether Hipmunk's calendar feature was used, and whether it lasted until the 2020 shutdown (quick does-this-match)
- [N] Whether Booking.com, Airbnb, Expedia, Ctrip or airlines warn about a clash with another booking held with them; two searches gave nothing clear (quick does-this-match)
- [O] Google's library of Chrome skills, for a ready-made 'check against my calendar' skill, and whether an auto-applied skill speaks before the Gemini panel is opened (quick does-this-match)
- [O] Samsung, Microsoft, Meta and OpenAI pages were not re-opened; relied on the earlier hard search (quick does-this-match)
- [R] Four Google Patents pages answered 'Sorry'; this was not a proper patent search (quick does-this-match)
- [R] Four Chrome Web Store listings returned empty pages (ids bpahgklk..., kkfmoafl... 'No Stress Booking', joopnmod... 'Smart Checkout Guard', cgofldkj... 'Cart Reality Check') (quick does-this-match)
- [A] IntentLock and Cascade READMEs not opened; seen in search results only (quick does-this-match)
- [A] arXiv papers read as abstracts only; no study was read in full and none was relied on (quick does-this-match)
- [G] The web search tool is US-only, so searches in Japanese, Korean and Chinese were thin; no search in Hindi (quick does-this-match)
- [N] No count of wrong-date, wrong-place or wrong-party bookings from any airline, railway, hotel group or ticket seller (deep does-this-match)
- [N] No count of use of 12306's mistaken-purchase refund (deep does-this-match)
- [SN] No parcel-carrier figure on parcels sent to an old address (not searched well) (deep does-this-match)
- [N] No figure for how many US passengers use the 24-hour free cancellation (deep does-this-match)
- [N] No study measuring behaviour after a forgotten-attachment prompt (deep does-this-match)
- [N] No independent study of M-Pesa's name display (deep does-this-match)
- [R] The method behind Pay.UK's 59%; Pay.UK's page would not open (deep does-this-match)
- [N] No measurement of how often a booking differs from a calendar or message for a good reason (deep does-this-match)
- [N] No study of a mismatch notice on a booking or shop page (deep does-this-match)
- [N] No guest-side overlap warning found on Booking.com, Expedia or Airbnb (deep does-this-match)
- [R] Google Patents: every page and query refused; Justia blocked. The patent search is thin. (deep does-this-match)
- [A] Full papers of Vance and others 2018 and Dredze and others 2006 (abstracts or news only) (deep does-this-match)
- [O] Finextra, the Austrian central bank's paper, NZ Herald, Android Authority, Android Headlines, SamMobile, Product Hunt pages (deep does-this-match)
- [R] Four Chrome Web Store listings came back empty, three with names close to this idea (Safe Checkouts, No Stress Booking, Smart Checkout Guard) (deep does-this-match)
- [R] Huawei support pages showed menus only (deep does-this-match)
- [GS] Not searched or thin: Chinese app stores and phone assistants, Google Play directly, Edge, Opera and Safari extension lists, Google's library of Chrome skills, Comet, Dia and Opera's own pages, corporate travel tools such as Navan and Concur (deep does-this-match)
- [GN] What the first search missed: Patents: the first search had none on point, and three were waiting, one describing the calendar half almost word for word. Languages: the Spanish agency tool turned up only in French and Spanish searches. Second Glance: carried over as "reported" at 5 of 10 without its page being re-read; its page shows it is closer. Business tools: Concur had one search and nothing opened. Railways: 12306 was known but not weighed as the same pattern at national scale. (prove does-this-match)
- [RH] BookingGuard by Vianmell-lab on GitHub (October 2025, 0 stars), described as 'Help you to avoid errors when you book a hotel or a flight'. It could be the same idea. The page was refused three times and there is no README at the usual address. Someone should open it by hand: https://github.com/Vianmell-lab/BookingGuard (prove does-this-match)
- [RN] A Chrome listing that search ranks first for wrong-date queries but that opens empty (bpahgklkimlokhcandlaioipganpjjcm), and 'No Stress Booking' (kkfmoaflbacidmgmkddkhjfdepckmggg). They may be withdrawn. (prove does-this-match)
- [N] Whether the Cisco and eBay applications were granted or dropped. (prove does-this-match)
- [RGN] A complete patent search in Google Patents, Espacenet or Patentscope. One Chinese flight-booking patent (CN103745263A) could not be opened. (prove does-this-match)
- [R] Apple's store in most countries, because its search service refused about half of my calls. I first sent a few requests with a browser's name in the header to get past the refusals; two were answered. The permission check then stopped a script that would have done this in bulk, and I dropped the method. No finding rests on those answers. (prove does-this-match)
- [N] What Booking.com, Expedia or Trip.com show a guest at checkout when two stays overlap. No written source turned up. (prove does-this-match)
- Repeats, not written out again: 4 statement(s) that name only the obstacles in table 3.2.

#### Straight Answer (17 statements)

- [HN] Whether ChatGPT, Gemini or Hedy already does this when you simply tell it your questions first. Nothing was tested by hand. This is the largest gap. (quick straight-answer)
- [RN] A proper patent search: Google Patents blocked me after one search. US 12,295,696 and US 10,714,079 appeared in results and would not open. (quick straight-answer)
- [R] Product Hunt, Reddit and Firefox add-on listing pages, Even Realities' own page and Filevine's support article all refused to load. (quick straight-answer)
- [G] Chinese mini-programs, Doubao's own features, and Japanese and Korean stores beyond Apple's search. The non-English Apple searches returned few results, so they are weak evidence. (quick straight-answer)
- [O] Google Play has no search interface I could call, so Android is covered by one web search and four listings. (quick straight-answer)
- [A] Research prototypes (LlamaPIE, Jarvis, a survey of overhearing agents, an MIT wearable for critical thinking) were seen in search results only and not opened. (quick straight-answer)
- [N] Whether VisitRecall is still on sale, and how many people use Filevine Depo CoPilot. (quick straight-answer)
- [O] Recruiting tools that detect interview questions live (Evidenced and others) were seen in results only. (quick straight-answer)
- [A] Marvel 1999 and Bitterly 2020 in full (abstracts only). (deep straight-answer)
- [G] The official French law text. I used a secondary site, and the same site for India. (deep straight-answer)
- [O] The FTC's own page on funeral homes. I used CBS News. (deep straight-answer)
- [O] Canada's bank mystery-shopping report. (deep straight-answer)
- [O] One GitHub change that built a 'question tracker window' (project mprefuge/ideal-dollop). (deep straight-answer)
- [N] User numbers for Contio, Stand, Cluinn, Triangle Health and SENTINEL-IEP. (deep straight-answer)
- [N] No study outside medicine of questions left unanswered without the asker noticing. (deep straight-answer)
- [AN] No figures on how garages, landlords or banks react to a phone that listens. For doctors, a 2018 US survey found 49.5 per cent of those who had not recorded a visit for a patient would be willing to (https://doi.org/10.2196/11308, abstract). (deep straight-answer)
- Repeats, not written out again: 1 statement(s) that name only the obstacles in table 3.2.

#### You used to (18 statements)

- [N] When Facebook ended Reconnect, and how many people ever acted on it (deep you-used-to)
- [N] When Memoir, Cardwheel and Zyl closed (deep you-used-to)
- [N] Any study of people going back to an activity after being shown they had stopped (deep you-used-to)
- [RN] Any published error rate for lapsed activities, including Rollup's (deep you-used-to)
- [R] Blocked or refused: archive.org, Reddit, Product Hunt, GitHub pages (including Rollup's repository), the New York Times original, NPR, Zhihu, dl.acm.org, eprints.soton.ac.uk, many Google Patents searches, a law firm's note on the Apple ruling (deep you-used-to)
- [A] Read only as abstracts: Abeyta 2015, Kersten 2016, Barlow 2020 (deep you-used-to)
- [A] Known but not read: Levin and others 2011 on dormant ties, Epstein and others 2016 on lapses in self-tracking (deep you-used-to)
- [RGSN] What the first search missed: GitHub was closed to the first researcher, and KISEKI lives there. Chinese got only one to three web searches plus store searches, and Magnets had been out for nine days. The search looked at photographs only, so Foursquare's 2012 check-in version was missed. Add-on stores, Product Hunt and Reddit were not reached. I found nothing in those, but my own reach there was also limited. (prove you-used-to)
- [O] The Magnets listing gives one phrase only. I do not know what the page shows or how it decides. (prove you-used-to)
- [R] KISEKI's own GitHub page would not load. I read its files directly and took star counts from shields.io and ecosyste.ms. (prove you-used-to)
- [RS] Google Patents refused 7 of 12 searches. I did not try Espacenet or WIPO Patentscope. (prove you-used-to)
- [N] I found no figure for how many people used Foursquare's 'haven't been back in a while' part, or why it went. (prove you-used-to)
- [O] I read the hobby study (Abedeen 2026) only in the parts on forgetting, reminders and design. (prove you-used-to)
- Repeats, not written out again: 5 statement(s) that name only the obstacles in table 3.2.

#### Nine Seconds of Dad (19 statements)

- [PA] Kurtz 2008 paper itself (paid); read the thesis record and a full summary (deep nine-seconds)
- [A] Pizzoli 2024 on made-up voices: header only (deep nine-seconds)
- [R] Product Hunt pages for Memoria and Capsule, and Android Authority on Ask Photos complex tasks (blocked) (deep nine-seconds)
- [N] Any user numbers for Babbly, MediaFind or Last Photo Together (deep nine-seconds)
- [N] Any product from Beijing Love And Information Technology (deep nine-seconds)
- [N] Any test of asking Siri or Gemini how many seconds of a person there are (deep nine-seconds)
- [N] A source stating that the iPhone prints a count on a person's page (deep nine-seconds)
- [O] Android apps by scan, WeChat mini-programs, Douyin and TikTok could not be searched properly (deep nine-seconds)
- [R] About half of the Google Patents queries were refused (deep nine-seconds)
- [O] Google Play, the largest gap: an Android app could be hiding there (prove nine-seconds)
- [R] Patents: Google Patents refused CN122269099A and US10497382B2 on two tries, so I read no claims (prove nine-seconds)
- [R] The live Voice Excavation service, which did not answer on two tries, and when it first opened (prove nine-seconds)
- [N] Whether iOS 27 really gives outside apps person matching; only one app maker says so (prove nine-seconds)
- [GN] What the first search missed: GitHub text inside files: their notes list only GitHub repository and web searches, and Voice Excavation describes itself as speaker recognition, so searches for 'dad' or 'loved one' do not reach it. Japanese and Korean App Store wordings about balance in family photos and about voices in Live Photos were also missing. The two Japanese apps found are 17 and 6 days old. Google Play and Chinese mini-programs were thin for them and stay unsearched by me. (prove nine-seconds)
- Repeats, not written out again: 5 statement(s) that name only the obstacles in table 3.2.

#### An evening's eye (trained seeing) (8 statements)

- [GN] What the first search missed: It searched by product, not by method, so it missed the Visual Learning programs, the machine-teaching research and Second Nature. It listed eBird's quiz without looking for its use, which is large. It could not open the later patent, which is also expired. Its Japanese and German web searches were one each, and it lists no French, Spanish or Portuguese ones. Its notes on the studies leave out that the pilot study had four pilots per task, and call the skin-mark pictures 'fast' when each could stay up for 30 seconds.
- [R] US 7,052,277 (Google Patents refused twice)
- [R] eBird's own quiz page, Merlin, iNaturalist's blog and Cornell's BirdWise page (blocked or not reachable)
- [R] Species.app itself (down for maintenance) and the reason Visual Learning ended
- [A] Full text of Krasne 2020, Lee 2026 and Burrows 2014 (abstracts only)
- Repeats, not written out again: 3 statement(s) that name only the obstacles in table 3.2.

#### Can You Tell? (11 statements)

- [RA] Bronnenberg, Dube and Sanders: direct downloads refused; read through a fetching tool, conclusions section never seen
- [A] Milk study (DOI 10.1017/S1368980014001980): abstract only
- [A] Weil (wine) and Almenberg (lager) results: reported by other papers, originals not opened
- [O] Home-Barista page on tasting alone: the site forbids automatic reading
- [R] "Taste testing for fun and profit" (2015): page gone
- [R] Product Hunt, Consumer Affairs, Money Talks News, Trend Hunter, RateBeer: blocked
- [RA] US12282932: Google Patents began refusing me, not opened
- [N] Just Neat's patent filing and unit sales: not found
- [N] Whether the Libation Aficionado machine was ever made: not found
- [GS] Chinese mini-programs, Douyin and TikTok filters: cannot be searched from outside
- [N] A good study of ordinary people telling decaf from ordinary coffee or dear chocolate from cheap: not found

#### What Was That? (10 statements)

- [HN] Whether any large assistant answers the question well today: I did not test one, and found no announcement in three searches.
- [O] Google Play install counts: no Play listing page was opened.
- [R] The start dates of HardeKnal, LauterKnall and WhatWasThatBang before the app release in November 2026: the Wayback Machine was blocked.
- [O] lauterknall.com and sireneapp.nl show almost no text without a browser; I relied on the App Store listings and on hardeknal.nl.
- [RA] Single GitHub repository pages mostly refused; READMEs were read through the raw file address where that worked. cbus-helicopter-watch could not be read.
- [O] The Verge's 2021 article on Citizen's helicopter feature (read only as reported by Mental Floss) and the WingPing Firefox add-on page.
- [G] China (one store search, no web search in Chinese), Korea (one web search and two store searches, nothing found), and Russia, India, Brazil, France and Spain in their own languages.
- [O] Patents: a weak check only. Google Scholar, arXiv and ACM: one web search, nothing found.
- [S] Phone makers (Apple, Samsung, Xiaomi, Huawei) and Tencent, Alibaba, Baidu, ByteDance, Naver, Kakao and LINE were not checked beyond the store searches.
- Repeats, not written out again: 1 statement(s) that name only the obstacles in table 3.2.

#### The money you are owed (11 statements)

- [N] Any figure for how many people use Muse, dots or Settlemate for refunds, or how much they got
- [O] The closing dates of Earny, Service and Misterfox, or their owners' own reasons
- [N] Any statement linking Google's 2019 audit rule to a named closure in this field
- [A] The FTC report as a direct PDF; read through a summarising tool
- [A] The Steer 2020 study and the Financial Times analysis; quoted through others
- [A] The full FCA report; executive summary only
- [A] The New York Times review of Muse; quoted through others
- [R] Web archive copies of old pages; blocked
- [R] Trustpilot, Law Gazette, Bloomberg Law, Axios, Capital.bg, Skycop's Wikipedia page, the Brazilian supreme court; refused or empty
- [O] The current standing of Skycop, Harvest, Sift and Slice
- [N] Good evidence of use from India, Japan and Spain; my searches there were thin

#### The honest mirror (13 statements)

- [N] Usage figures for Halo Tone, Bee's insight pages, Nirva, Larkin or ABOVE
- [N] Any study of Halo Tone's users
- [O] Amazon's own reason for ending Halo Tone
- [P] The rest of the 404 Media article on Apple's listening features (paid)
- [A] Not read in full: MeetingCoach (machine summary only), Kluger and DeNisi, WSCoach, CoCo, Meeting Mediator, Immediate or Reflective, M-Powering Teachers, TeachFX, Yeung, Switchboard-Affect, Wang and Kenny, Vazire 2010 (introduction in part), Van Stan 2015 (abstract only)
- [A] Not opened: TalkLIME, the Augsburg Logue paper, Conversation Clock
- [RG] Blocked or empty: ABOVE's website, Product Hunt, Apple's developer forum, Trustpilot, AlternativeTo, the California code site, the German law site (dejure used instead), NPR, two Chinese pages
- [O] Text of US patents 12597423 and 10944708
- [O] Best Buy ratings for Nuna
- [R] Several App Store searches failed because of rate limits, so the count of small apps is a floor
- [N] What happened to VersaMe Starling, Talk-o-Meter, LikeSo and Ummo, in their makers' words
- [N] Whether California's SB 1130 became law
- [GN] A Japanese legal source on all-day listening

#### The coach that speaks first (11 statements)

- [N] Any independent test of ChatGPT or Doubao catching mistakes through a whole recipe or build
- [N] Any test of the newest phone models on LiveCPR or Ego-MC-Bench
- [N] How many people use the video call in either app for tasks
- [G] The price of SeedRealtime 1.0, and whether ByteDance's app outside China has it
- [O] Measured battery or heat figures for long live-video sessions
- [O] An observed study of mistakes by ordinary home cooks or home repairers
- [A] Full text of Sanchis 2016, Wang 2020 and the 2026 smart inhaler trial (abstracts read)
- [R] Two 2026 Journal of Medical Internet Research papers (e109180, e113397) came back empty
- [R] Pages that blocked me: parts of Devpost and Product Hunt, Justia, uspto.report, ConsumerAffairs, Food Network, some Zhihu pages
- [O] GitHub search returned nothing, so open-source projects were not properly checked
- [A] Fate of Cooksy, Cube o1, Drop, Pantelligent and Innit; LightGuide's own site not opened

#### Eyes before the button (11 statements)

- [R] Product Hunt, Reddit and the GitHub service refused.
- [S] The Edge add-ons store gave no results, so it was not checked.
- [R] The App Store search was partial because many replies came back empty.
- [N] No proper patent search: Google Patents stopped answering after two queries.
- [O] Final 2021 version of Luguri and Strahilevitz (2019 draft read instead).
- [A] The ICPEN sweep report itself (read through a law firm and TechCrunch).
- [A] The QUT 2007 bank study (press release only) and the JMIR review of ignored alerts (no text).
- [N] A good count of how often people book the wrong date. None found.
- [N] Whether Gmail's wrong-recipient check still runs, and how often Chrome's charge warning still appears.
- [N] Use figures for India's Jagriti and Jago Grahak Jago apps.
- [N] Any AI browser that checks a purchase for slips or tricks unasked. None found, but that does not prove there is none.

#### The night route (13 statements)

- [N] Use figures for Yandex's Lively route, Amap's lamp route or Citymapper's Main Roads
- [N] Whether Amap's lamp route is still live or has spread past 15 cities
- [N] Whether Citymapper shows Main Roads today (last outside description found: March 2024)
- [O] The exact date SketchFactor closed
- [N] Any trial of a lit-route app
- [P] The journal version of the New York lighting trial (paywall; full working paper read instead)
- [PA] The 2024 experiment 'Crime control or just theater?' on a safety app (paywall; only a machine-made summary seen)
- [R] ScienceDirect papers, most ACM pages, ResearchGate, GitHub and Product Hunt (blocked)
- [O] Mapillary's July 2026 post on Safest Way and Mapillary's own terms page
- [O] The Guardian piece on a night-safe mode beyond its first lines
- [O] Malalai's page (Brazil)
- [O] The name of the Berlin app a travel site describes as EU-backed (August 2026)
- [R] An OpenStreetMap count for Manhattan (the server did not answer)

#### Reviews you can believe (10 statements)

- [N] No independent test of Fakespot's accuracy was found. The only figures are its own, a rival's and Amazon's.
- [RG] sakura-checker.jp itself would not open. Its story comes from J-CAST, Netorabo and other Japanese pages.
- [R] Mozilla's support pages and the Mozilla Connect thread about Fakespot's quality would not open.
- [R] TrueStar's own site, Fast Company, CNBC and Axios would not open.
- [N] Fakespot's number of iPhone and Firefox users at the end was not found.
- [N] ReviewMeta's own reason for closing and its peak use were not found.
- [N] The share of Amazon shopping done in the phone app was not looked up.
- [A] Not read in full: Gandhi, Hollenbeck and Li 2025 (abstract and a short brief only), the appendices of Akesson et al., and the full UK government report.
- [O] Google Play, Product Hunt and Google Patents had one search each. The App Store sweep of 10 countries was stopped before it finished, because Apple slows repeated requests.
- [GN] No checker for buyers was found in Korea. In Germany and France I found nothing local with real use.

#### What did they just say? (9 statements)

- [R] Kickstarter's page and both Kapture sites refused me, so the end of Kapture is not established.
- [R] Android Authority (the source for Google's Conversation Capture), PhoneArena, SamMobile, Product Hunt and Google Patents refused me.
- [PA] The full 404 Media, Bloomberg and Jerusalem Post articles; I read only the free parts.
- [O] Download numbers for the small apps. Ratings are the only sign of use and undercount users.
- [N] Any study of people using a text rewind in daily life.
- [N] How often people miss words and do not ask, outside company polls.
- [GN] Figures for second-language listeners, or for missed announcements in the general public.
- [N] A court ruling on a rewind of this kind in any country.
- [RS] Google Play was searched only thinly, and UK App Store searches failed.

#### Is my price different? (9 statements)

- [RA] FTC study of January 2025: the site refused my direct request. I saw it only through a tool's summary, so it is not read in full.
- [R] The published ACM paper 'Who is Fiddling with Prices?' refused (403). An attempt at an archived copy was blocked by this session's permission rules and I did not go around that. I used the author's openly hosted dissertation, and read its introduction, findings, live validation, systematic study and conclusions, not every page.
- [N] Closing statements for the second $heriff and the Volunteer Science tool, and user numbers for the latter: not found.
- [O] Priceglass: neither the store listing nor the site opens.
- [R] Product Hunt, Gizmodo, Moneywise, chrome-stats.com and Fast Company pages: refused or empty.
- [R] App Store: 22 searches worked in 11 countries, but 13 terms were refused by rate limits. Google Play was checked by web search only.
- [GN] No tool of this kind was found for Korea or Japan. For Germany and France, only GeoPrice (France) was found.
- [O] Some need and law entries have no web address here because I did not have it to hand when writing this. The addresses are in the repository's reading log.
- [H] I did not run a live test of an assistant or of any extension.

#### Ask once for a lost thing (11 statements)

- [LGN] The shared web search allowance ran out before my last two searches: a Spanish-language one, and a last look for people using Gemini, ChatGPT or Muse for lost property. The earlier English searches for the second found nothing.
- [GS] The web was not searched in Spanish, Portuguese or Hindi. Germany, China and India rest on thin searching, much of it titles and store listings only.
- [A] West 2003 ("Losers"): abstract and references only.
- [R] Cohn and others 2019 in Science on returned wallets: would not open.
- [A] Berry 2012: read in part only.
- [R] Meta's help page on Muse calls: would not open, so I relied on BetaNews.
- [R] The US trade commission's own DoNotPay order: blocked, so I relied on Digital Policy Alert.
- [N] No use figures found for DoNotPay's lost-items page, Jasumo or the airport sites.
- [RG] Some Apple store searches failed (Korea, France, Germany and the Netherlands, once each). Google Play was searched through the web only.
- Repeats, not written out again: 2 statement(s) that name only the obstacles in table 3.2.

#### The television goes quiet for adverts (10 statements)

- [RSN] What the first search missed: GitHub was looked at by stars, so the new projects with no stars since July 2026 were missed. In Apple's US store the wording 'silence commercials' was not tried, and it finds AdFade. France was thin: Free Mute (2013) and Adblock-tv (2020) were missed. The window length in the RadIA study was not reported. The notes did not say that the popular recorder features work only on recordings.
- [RLG] Web search ran out (a limit of 1,000 shared by all agents). Three searches were refused: iPhone test versions, Chinese television makers, Japanese home-made devices.
- [GS] The Apple stores of Spain, Mexico, Italy, Russia, Turkey, Poland, the Netherlands and Sweden were on my list but not reached.
- [N] What happened to TiVo's SkipMode after 2 November 2026.
- [N] Whether AdHush or Commercial Killer work in a real living room; neither publishes a measured score by phone.
- [O] Downloads of AdHush's Android file; GitHub's release data was not open to me.
- [RN] Whether YouTube pauses an advert when the set is muted; the Roku thread did not load.
- [R] The BASIC thinking page on TV Werbefrei and US patent 7,872,691 did not open.
- [N] How often people really mute adverts. I found only surveys of what they say.
- Repeats, not written out again: 1 statement(s) that name only the obstacles in table 3.2.

#### Walk towards your own music (8 statements)

- [GN] What the first search missed: It was thin in several places: - Japanese store descriptions: it missed byEar, which used your chosen song in 2020. - Research after 2008: it missed the 2020 field test that found no gain over a voice, and the 2006 test on real walks. - Google's patents on the same method. - What Android allows. - Apple's 'sole purpose' rule in the permission page. - The 2026 spoken walking directions from Naver and Meta. - It also described Google's 12-person study as a test of the sound alone, which it was not.
- [RN] What Ord 1.0 did in 2024 (the web archive is blocked here)
- [O] Posts about Ord on X or Reddit, and downloads of any iPhone app
- [RP] Full papers of Attracktion, NavigaTone, EyeSound, Guided by music and ONTRACK (closed, or the library was down for maintenance)
- [RN] Apple's US 12,264,931, which the notes cite (page not found; the related US 11,709,068 was read instead)
- [N] Whether byEar could play songs from a streaming service
- [O] Meta's own release note for v128 (four press reports read instead)
- Repeats, not written out again: 1 statement(s) that name only the obstacles in table 3.2.

#### Inventors (from their notes files; their results have no such field) (33 statements)

- [RA] The NBER, Marketing Science and CEPR PDFs by direct download. The Home-Barista thread. Product Hunt pages. Wikipedia on RjDj (too many requests). Three Chrome store pages and one Firefox page. The text of the final KAKEN report (font problem; I read its English summary instead). GitHub projects. One App Store query in Japan and one in Britain were refused. (invent no-ai-needed)
- [R] Reddit, Product Hunt, Fast Company, TechPowerUp, Mozilla's add-on store and PubMed's own web pages refused me. I used Apple's lookup, the Chrome store and the PubMed tool instead. (invent the-last-six-months)
- [HS] I did not search Google Play in any systematic way. I tested no product with my own hands. (invent the-last-six-months)
- [A] Search results came back as titles only. Where I name something from a title, it is marked reported. (invent the-last-six-months)
- [R] Apple's app search failed for some queries. An empty result there proves nothing. (invent the-last-six-months)
- [GS] For "Since when?" I searched in English, German, Chinese, Japanese and Korean, by problem and by solution, plus the App Store (US, Japan), patents, GitHub, arXiv and PubMed. I did not search French, Spanish, Portuguese, Hindi or Russian. (invent the-last-six-months)
- [G] For the other three I searched fewer languages: German, Japanese and Chinese for the voice idea; Japanese and Chinese for reading; Japanese for noise. (invent the-last-six-months)
- [N] No study was found on how often ordinary people look back through photographs to date something. (invent the-last-six-months)
- [O] According to PubMed, [Regan and others 2022](https://doi.org/10.1007/s42761-022-00150-5) (916 students, read in full) found small self-reported gains from sending thanks. I did not use it, because it does not test re-reading. (invent the-last-six-months)
- [R] Google Patents opened once and then refused automated reading; Justia blocks it. Patent findings are mostly titles. (invent the-second-person)
- [R] GitHub is closed to this session's shell. I read one project through the fetch tool; two others were rate-limited. (invent the-second-person)
- [R] Product Hunt, AlternativeTo and Reddit refused. (invent the-second-person)
- [RG] Apple's search refused about a third of my requests, among them the Korean one and some in German, French and Portuguese. A small app in those languages could have been missed. (invent the-second-person)
- [GS] I did not search the Play Store on its own, nor in Hindi, Russian or Spanish. (invent the-second-person)
- [H] I did not test any app, nor ask any assistant these questions directly. "An assistant does not do this" rests on what the companies say. (invent the-second-person)
- [O] The ski survey, the noise survey and the Seoul survey were read in press reports, not in the original. (invent the-second-person)
- [RG] Searches were refused by a rate limit for about half an hour near the end, then worked again. Still not done: Spanish searches for the first two ideas. I could not find the age of Asking for a friend. (invent turn-the-tool-around)
- [RS] Google Patents refused me throughout. Patents were searched only through ordinary web search. None of the patents named here was read. (invent turn-the-tool-around)
- [S] Google Scholar was not searched itself. I used web search, arXiv and PubMed. (invent turn-the-tool-around)
- [R] Pages that refused me: Indie Hackers, Product Hunt, Medium, Stanford news, core.ac.uk, the ETH collection, the web archive, NPR, Business Insider, the full Trouche paper, the Firefox page of one add-on, GitHub pages. (invent turn-the-tool-around)
- [RG] Apple's lookup failed on several terms, among them "ask AI both sides", "account recovery test", "advise yourself", "mystery walk" and one Chinese term. Those look-ups were not repeated. (invent turn-the-tool-around)
- [H] I did not install or use any product named here. "How near" comes from descriptions. (invent turn-the-tool-around)
- [RS] Reddit was not tried. Product Hunt, AlternativeTo, Devpost, Google Patents and Justia refused me. I read two patents as PDFs from the US patent office. (invent what-you-already-hold)
- [R] The App Store search refused some calls when I asked fast; I repeated the important ones. (invent what-you-already-hold)
- [RG] Photo Statistic's page did not load, and it is not in the US or German App Store search. (invent what-you-already-hold)
- [RL] The web search tool stopped answering (rate limit) near the end. Three last checks were not done: a second search for anything that counts seconds of a parent's voice, a search for Photo Statistic, and what became of Twist and SeeYoo. (invent what-you-already-hold)
- [O] I had no access to Android's Play Store search in a form I could count. (invent what-you-already-hold)
- [O] The full papers of Roy (2008) and Buehler (1994). (invent what-you-already-hold)
- [O] Read in full: Rogers and Norton (2011) and Flynn and Lake (2008). (invent why-nobody-would)
- [O] Open: Trustpilot's page on EyeQue, the GitHub pages for WhyChopper and copterbot, Firefox add-on pages, one customer-email survey page. (invent why-nobody-would)
- [S] Google Play was not checked, so Android use is not counted. Reddit and Product Hunt were not tried. (invent why-nobody-would)
- [R] About a third of my App Store searches returned an error, probably a rate limit. I say above where that matters. (invent why-nobody-would)
- [H] I tested no assistant or rival app by hand. (invent why-nobody-would)

#### Hunters (from their notes files; their results have no such field) (41 statements)

- [O] Home Assistant community threads, MediaPost (one article on muting), eMarketer, Product Hunt, Kickstarter, Kicktraq, Horizont on the return of the Fernsehfee, the survey page of All About Cookies, the Roku thread about YouTube, Ofcom's 2026 report. (hunt loved-and-killed)
- [O] Not found: how many people used AutoHop, ReplayTV's skipping or SkipMode; how many Fernsehfee boxes were sold; what became of Commercial Break; any test of advert detection by a phone microphone in a living room. (hunt loved-and-killed)
- [O] Drews, Pasupathi and Strayer 2008 in full, and the open 2004 version (the government library sent a web page, not the paper). (hunt one-place-only)
- [A] The document behind "Safer audio consumption while driving" (2023); only its summary page. (hunt one-place-only)
- [A] Mosser and Evans 2019 on the memory method; only the abstract. The 2023 paper on a "virtual memory assistance tool"; only its title. (hunt one-place-only)
- [RS] Product Hunt pages by direct request, and one of the patents (blocked as automatic traffic). I did not try to get round this. (hunt one-place-only)
- [O] retrace-app's own page on GitHub (this session has no access to it). I used only what GitHub's search shows. (hunt one-place-only)
- [RG] Apple's search refused me for part of the morning. App Store searches for these were **not** finished: swapping seats (52), navigation that teaches (9), accents, letter shapes, future thinking, sleep retraining, sleep sound cues, own-voice language learning (15). They are not cleared. They are only unchecked. (hunt proven-in-research)
- [O] Google Play has no open search I could use. I saw it only through the web search. (hunt proven-in-research)
- [A] Not opened: the 2023 paper on ranking faces (Strohm, UIST), the CESifo paper on advice, the 2024 Cascade paper, the 2025 review of exercise music beyond its abstract, the TechCrunch piece on WalkStar. (hunt proven-in-research)
- [O] Rows 5, 6, 11, 12, 16 to 18, 20 to 50 and 55 to 58 of the wide list were judged from memory only. The reasons in the table are my first view, not findings. (hunt proven-in-research)
- [A] ONTRACK (its library is shut until 5 January 2027); "Guided by music" (2016), no open copy; NavigaTone (2018), abstract only; Shimokihara 2025, abstract only. (hunt second-reading)
- [R] Apple's developer forum (security check). Two glasses reviews came back empty. (hunt second-reading)
- [N] Any figure for how many people use Ord or Audinav, other than ratings. Any test of Ord by someone else. (hunt second-reading)
- [N] How many AirPods in use track the head. (hunt second-reading)
- [N] Any study of a month or more in which people walked with their own music as the guide. This is the biggest gap. (hunt second-reading)
- [O] Fakespot's number of users. (hunt the-projects-own-list)
- [N] Whether Kinsa's illness map still runs. (hunt the-projects-own-list)
- [RA] The 2026 review of cuffless blood pressure beyond its abstract (the page blocked me after one read). I read no study in full today. No verdict above rests on a study I did not read; the one study that carries weight (talk repair, section 3.3) was read by an earlier researcher, not by me. (hunt the-projects-own-list)
- [RP] GitHub pages (closed to this session), the TrueStar and Mozilla support pages on Fakespot, the page on Look After My Bills, Ofcom's switching pages, the PlanningAlerts Australia "about" page, the PlanningAlerts.ie listing. (hunt the-projects-own-list)
- [N] Use figures for PlanWatch, Planning Signal and Pine AI beyond rating counts. (hunt the-projects-own-list)
- [A] Product Hunt and Reddit were not opened. No proper patent search was run. (hunt the-projects-own-list)
- [H] I did not test any app by hand. (hunt the-projects-own-list)
- [GS] Chinese mini-programs cannot be searched from outside. My Chinese, Korean, German and French checks were App Store searches only. (hunt the-projects-own-list)
- [RA] The SweepLED paper itself (blocked). I read the abstract, the KAIST release and New Atlas. (hunt wanted-and-let-down)
- [O] The UCL news page, Cybernews, AllAboutCookies, Croma, Fast Company, the Indiegogo page for Minuum, Slashdot, autoevolution. (hunt wanted-and-let-down)
- [RG] Three Chinese pages on what phone makers build in: two came up empty, one was about other privacy features. (hunt wanted-and-let-down)
- [A] Reddit was not readable, so its "I wish there were an app" threads are missing. This is a real gap in my way in. (hunt wanted-and-let-down)
- [GS] Crowdfunding was searched thinly: two web searches on Kickstarter in English and one on Makuake and Campfire in Japanese. They gave almost only hardware. I did not search Wadiz (Korea) or Modian (China). So "no crowdfunded app fits" is not shown; I only say that I did not find one. (hunt wanted-and-let-down)
- [N] No independent count of how many rooms really have hidden cameras. The 47% figure in the 2025 poll does not separate hidden cameras from open ones. (hunt wanted-and-let-down)
- [R] Digitec's article "Opening up WhatsApp like this achieves nothing" refused automated reading. (hunt what-changed)
- [R] FourWeekMBA's page on live model prices showed only a browser check. (hunt what-changed)
- [R] Truestar's blog post on Fakespot's closure did not load. (hunt what-changed)
- [R] Google's developer page on location data did not parse. I used the Google Account Help page. (hunt what-changed)
- [O] Google's 2011 post on closing Google Health and PowerMeter: the title and date loaded, the text did not. So I have no maker's words for those two. (hunt what-changed)
- [RN] The European Commission page on the product safety rule returned "page not found". (hunt what-changed)
- [O] The makers' own price pages for the live models. I relied on a comparison page. (hunt what-changed)
- [O] The articles on Chrome's history search and on Google's assistant reading Search and YouTube history. Seen as headlines only. (hunt what-changed)
- [O] Makers' own words on why Greplin, Atlas Recall, ReviewMeta, Truepic's app, Serelay, Heard and Kapture ended. Their dates and fates are from recall. (hunt what-changed)
- [O] Fakespot's user numbers at closure. (hunt what-changed)
- [O] I read no study in full for this file. No claim here rests on a study. Where I mention one it is marked reported. (hunt what-changed)

## 4. Languages

### 4.1 Table

43 of 57 results say which languages were used. **14 say nothing: the six inventors and all eight hunters.** Their results have no such field. (verified)

| Language | Results | Of which said to be thin |
|---|---|---|
| English | 43 | 1 |
| Japanese | 41 | 1 |
| Chinese | 39 | 3 |
| German | 37 | 2 |
| Korean | 36 | 0 |
| Spanish | 35 | 3 |
| French | 35 | 2 |
| Portuguese | 32 | 4 |
| Russian | 29 | 1 |
| Hindi | 26 | 6 |
| Turkish | 12 | 2 |
| Italian | 10 | 1 |
| Indonesian | 9 | 1 |
| Vietnamese | 6 | 0 |
| Dutch | 6 | 1 |
| Polish | 3 | 1 |
| Arabic | 2 | 1 |
| Thai | 2 | 0 |
| Persian, Swahili, Hausa, Tagalog, Bengali, Urdu, Ukrainian, Swedish | 1 each | 0 |

- "Used" often means one store search. The field hides this. Only a few researchers said so. One wrote that the web search tool is US-only, so its Asian-language searches were thin (quick does-this-match).
- **Arabic, about 330 to 400 million speakers (GK), was used in one strand and then in one hard search, on Google Play only.** Bengali (about 270 to 280 million, GK) and Urdu (about 230 to 240 million, GK) were used in one strand and in no search for an existing product. Same for Persian, Swahili, Hausa and Tagalog.
- The report says "up to twelve languages". One fresh test names 18. Across the results 26 are named. The report's figure is too low for the widest test and hides how thin most were.

### 4.2 Never used at all (speakers in millions, first and second language, GK)

Marathi 99, Telugu 96, Tamil 86, Cantonese and other Yue 85, Wu 83, Western Punjabi 90 and Eastern Punjabi 30, Javanese 68, Gujarati 62, Kannada 59, Amharic 60, Bhojpuri 53, Yoruba 47, Oromo 45, Burmese 43, Igbo 31, Malayalam 37, Odia 40, Uzbek 35 to 45, Sindhi 35, Pashto 40 to 60, Azerbaijani 24, Romanian 25, Zulu 28, Nepali 30, Sinhala 17, Khmer 17, Malay (as distinct from Indonesian) about 20 to 30 as a first language, Greek 13, Hungarian 13, Czech 12, Hebrew 9.
For finding products, the best returns are likely in Arabic, Indonesian, Vietnamese, Thai, Polish, Tamil and Telugu, Persian, Hebrew, Czech, Hungarian and Romanian: places with their own app makers. (inference)

## 5. How the hunters found the dead

### 5.1 Counts (verified in hunters/*.md and the results files)

| Hunter | Products counted by the hunter | Numbered rows | Rows with a link or "verified" | Where the list came from, in its own words |
|---|---|---|---|---|
| the-projects-own-list | 60 | 60 | 0 | the project's own notes |
| what-changed | 74 | 74 | 11 | "from my recall, not opened today" |
| loved-and-killed | 100 | 36 | 0 | "first version, from recall" |
| one-place-only | 53 | 51 | 0 | "from recall unless marked" |
| died-abroad | 70 | 68 | 0 | "from recall" |
| wanted-and-let-down | 37 | 35 | 0 | "from recall" |
| proven-in-research | 65 | 65 | 0 | "from recall"; about 40 rows "judged from memory only" |
| **Sum** | **459** | **389** | **11** | |
| second-reading | 285 | none | | re-read the others' rejections; adds almost no new names |

- **From memory: about 390 of 459 (85%).** From the project's notes: 60 (13%). Those notes also hold "several histories from my own recollection" (graveyard.md). From an opened list of dead things: about 5 to 7 (1 to 2%), all in died-abroad.md: Ali Xiaohao, Li Tiaotiao, NewsLokal, WhatsOnFlix, the dead-site finder, perhaps Resi News and bokete. (my reading of the notes, so inference on the last two)
- The 459 are not all different products, and not all are products. 118 of them (one-place-only and proven-in-research) are practices, local services or methods. Several names appear in more than one list (Hike, StudiVZ, Fakespot, Rewind). So "about 450 products and procedures" is fewer than 340 dead products. (inference)
- Of the 459, the seven hunters hand back 143 written rejections and 3 candidates in their results. The rest were dropped in one line of the table, on a first view.

### 5.2 Lists of dead things that were opened (round two, from the log)

About 13: Killed by Google full list; Android Authority "5 apps died this year"; BGR "5 discontinued Android apps"; Engadget "six products Google discontinued in 2026"; MacRumors thread "What apps do you miss?"; TMTPost, 57 apps withdrawn by Chinese companies; Woshipm, nine Chinese products; ITmedia end-of-service page; INTERNET Watch end-of-service page; T-J, 13 forgotten services (Russian); ITmedia on 32-bit apps; Nokia beta labs; Archive Team on Skyblog. Round one opened TechCrunch's "AI graveyard" (log line 633).
The hunter died-abroad.md also says it read Wikipedia's lists of closed sites in Japanese, Spanish, Chinese and Russian. **None of these is in the reading log**, which is meant to hold every source read. (verified)
Nobody recorded reading any list row by row with a verdict for each row. That is what a census is.

### 5.3 What a systematic census could use (all sizes GK, orders of magnitude only)

| Register | Rough size | Used so far |
|---|---|---|
| Killed by Google (open JSON on GitHub) | about 300 | opened once, no row verdicts |
| Killed by Microsoft, dead Apple, Amazon, Meta and Yahoo products | 100 to 300 each | no |
| Wikipedia categories "Products and services discontinued in [year]", "Discontinued software", "Defunct websites", and Wikidata items with an end date | 5,000 to 15,000 | five language lists only |
| Android snapshots: public dumps of Google Play, about 10,000 apps (2018) and 2.3 million (2021), compared with today | tens of thousands of apps with over 100,000 installs that are gone | no |
| Apple snapshots: public dumps, about 1.2 million apps (2021) | the same, with rating counts | no |
| Kickstarter and Indiegogo monthly dumps (Web Robots) | over 500,000 Kickstarter projects; 40,000 or more in technology; several thousand in apps and software | no |
| Makuake, Campfire, Wadiz, Zeczec, Startnext, Ulule | tens of thousands of projects | no |
| Product Hunt posts since 2013 | over 100,000 | about 15 pages |
| Crunchbase 2015 open export | about 66,000 companies, about 6,000 marked closed | no |
| Y Combinator directory (public) | over 5,000 companies, near 1,000 inactive | 1 page |
| Failory, Autopsy, Startup Graveyard, Loot Drop | 100 to 1,500 each | 2 pages of Failory |
| CB Insights post-mortems | about 400 to 480 | no (2 company pages) |
| TechCrunch "deadpool" posts, 2007 on | several hundred | no |
| Our Incredible Journey (closing notices) | several hundred | no |
| Classic Firefox add-ons archive (GitHub) | about 19,000 add-ons | no |
| Palm, Pocket PC, Symbian, BlackBerry, webOS, Windows Phone catalogues | 5,000 to 50,000 titles each | no |
| Pebble store (Rebble), Alexa skills, Google Actions, Facebook apps | 10,000 to 100,000 each | no |
| Vector, Softpedia, Tucows, magazine cover discs | over 100,000 titles | no |
| Japanese i-mode and feature-phone services | tens of thousands | no |
| AbleData (assistive products, closed about 2020) | about 40,000 | no |
| Microsoft Garage, Google Area 120 and Experiments, Nokia Beta Labs, Samsung C-Lab, Yahoo, Mozilla Test Pilot | 50 to 1,500 each | single pages |
| MIT Media Lab project pages; CHI, UIST, UbiComp and DIS demos | thousands | single papers |
| US SBIR, NSF, NIH, EU CORDIS and Japan KAKEN grants | hundreds of thousands | 1 KAKEN page |
| "Best apps of the year" lists, 2008 to 2020, from Time, NYT, Wired, PC World, Apple, Google | about 50 to 100 lists, 2,000 to 5,000 names | no |
| Museum of Failure | about 150 | no |

A filter can cut these before any human reading: had at least 100,000 installs, 1,000 ratings or 1,000 backers; gone today; one person could use it alone.

## 6. The gaps, largest first

1. **No census of the dead.** Evidence in part 5. Fill: four to six researchers. Take one register each, load it as data, filter, and give every row that is left a one-line verdict. Expect 2,000 to 5,000 rows for a first pass.
2. **Crowdfunding: 0 pages.** It is the one place where strangers paid before the thing existed, and where failure is public. One hunter had it as its first way in and ran three web searches that returned "almost only hardware". Fill: two researchers with the monthly dumps, one on Asian sites.
3. **People asking in their own words: about 15 to 20 pages of 3,354.** Stack Exchange "Software Recommendations", Ask MetaFilter, Yahoo Chiebukuro, Naver Knowledge iN, Zhihu, Quora, Reddit wish threads: zero or near zero. Fill: two to three researchers. Start with the Stack Exchange data dump, because unanswered questions there are a ready list of "looked for and not found".
4. **Old platforms: 0 pages.** Nothing on Palm, Symbian, i-mode, webOS, Pebble, old Firefox add-ons, Alexa skills or Facebook apps. An idea can be 20 years old and dead for a reason that has gone. It also weakens each "never done". Fill: two researchers.
5. **Reddit, X and Product Hunt written off by instruction.** Fill: one tester spends an hour finding a permitted way in (official interfaces, a public archive dump, Hunted.space, which was opened 6 times). Then re-run the wish and complaint searches. Do not try to get round a refusal.
6. **Google Play: 62 pages against 456 for Apple.** Three researchers found a way to search it, and two of them read hundreds of descriptions. Others said there was none. The fresh test for "Nine seconds" called it "the largest gap". Fill: publish the working script to all, then re-run the last two or three ideas on Play.
7. **Patents outside Google Patents: 0 pages opened** at Espacenet, WIPO, J-PlatPat, KIPRIS or Lens. 31 of 57 results name patents as thin or refused. A patent is the best record of "somebody thought of it". Fill: one researcher, open datasets (USPTO bulk data) in place of web pages.
8. **The top pick was never tried by hand.** 22 results say no app or assistant was run. For "Since when?" two reports said it should be done first. Fill: one person, one hour, a phone with Google Photos and one with Apple Photos.
9. **Languages.** Arabic, Bengali, Urdu, Persian, Swahili and the whole of South India: no search for an existing product worth the name. Fill: two researchers.
10. **Search demand: 3 pages.** No use of what people type: autocomplete, Google Trends, "people also ask". Fill: one researcher.
11. **Video: 2 pages.** Repair, cooking, ageing and craft habits are shown on video, not written. Fill: one researcher on titles, comments and transcripts.
12. **Institutional records of need: near zero.** Helplines, library enquiry desks, occupational therapists, ombudsmen beyond one, complaint registers beyond Kokusen (5 pages) and the UK financial ombudsman (11). Fill: one to two researchers.
13. **Obstacles and languages were not collected from the 14 hunters and inventors.** Fill: no search. Add the two fields to the scripts.
14. **The log is not complete.** Wikipedia lists missing; search queries are not logged, so a "zero" cannot be told apart from a search that found nothing. Fill: log every query with its count of results.

## 7. The 25 kinds of source to search next

Reach is taken from the researchers' reports and the log where they say so. "Not tested" means nobody tried.

| # | Source | Search it for | Can the tools reach it? |
|---|---|---|---|
| 1 | Google Play and Apple store snapshots (public datasets) | Apps with many installs that are gone | Not tested. Datasets, so no page-by-page refusal |
| 2 | Kickstarter and Indiegogo dumps | Software with many backers, delivered badly or never | Kickstarter and Indiegogo pages refused; the dumps are not tested |
| 3 | Stack Exchange data dump (Software Recommendations first) | Questions asked often, with no accepted answer | Not tested; an open dump |
| 4 | Wikipedia and Wikidata, by year of closure | Every dead product with an article | Wikipedia opens (24 pages; once "too many requests") |
| 5 | Reddit wish and "what app do you miss" threads | Needs in people's own words, dead favourites | Pages refused; public archive dumps not tested |
| 6 | Classic Firefox add-ons and removed Chrome extensions | Features people installed that browsers later broke | GitHub raw files open; chrome-stats refused |
| 7 | Yearly "best apps" lists, 2008 to 2020 | Praised apps that no longer exist | Mostly ordinary news pages; TechCrunch opens (94); Fast Company refused; old copies need the web archive, which is blocked |
| 8 | Web archive | Makers' closing notices, old listings | Blocked (6 reports). Ask whether access can be allowed |
| 9 | Killed by Google, Microsoft and others | Row-by-row verdicts | Opened once already (GitHub raw file) |
| 10 | Start-up post-mortems (Failory, CB Insights, Autopsy, Loot Drop, Y Combinator inactive list) | Consumer products with a stated cause of death | Failory, CB Insights and Y Combinator opened; others not tested |
| 11 | Product Hunt, all years, through its official interface | Launches with many votes that are dead | Pages often refused (31 reports), 15 opened; Hunted.space opened 6 times |
| 12 | Yahoo Chiebukuro and Naver Knowledge iN | "Is there an app that..." in Japanese and Korean | Not tested |
| 13 | Zhihu, Xiaohongshu, Douban, V2EX, Bilibili | The same in Chinese, and home-made uses of chatbots | V2EX opened (2); Zhihu came back empty; Xiaohongshu no way in |
| 14 | Makuake, Campfire, Wadiz, Zeczec, Modian | Asian crowdfunded ideas unknown in the West | Not tested; one web search only |
| 15 | Palm, Symbian, i-mode, webOS, Pebble and BlackBerry catalogues | Old good ideas killed by the platform and not by lack of demand | Not tested; many sit in the web archive, which is blocked |
| 16 | Google Play, live, by script | Android-only rivals for the ideas still alive | Works for some researchers; share the method |
| 17 | Patent bulk data; Espacenet, WIPO, J-PlatPat | Never-built patents; prior art for "never done" | Google Patents refuses after a few pages; Espacenet and WIPO refused (one report); bulk data not tested |
| 18 | Assistive-technology catalogues and AppleVis | Solutions for a few that everyone needs in a weaker form | Not tested |
| 19 | CHI, UIST, UbiComp and DIS proceedings, by title through OpenAlex | Prototypes that worked and never shipped | ACM pages refused (5 reports); OpenAlex and arXiv open |
| 20 | Grant databases: SBIR, CORDIS, NSF, KAKEN | Publicly paid consumer prototypes that stopped | One KAKEN page opened; others not tested |
| 21 | Recipe galleries: Shortcuts, IFTTT, Tasker, Zapier, spreadsheet templates | Things people build for themselves because no product does it | Not tested |
| 22 | Autocomplete and search demand | Frequent questions with no product | Not tested; Semrush opened 3 times |
| 23 | Complaint boards and centres: Reclame Aqui, consumer centres, app-store reviews with one or two stars | Repeated failures nobody fixes | Kokusen opened (5); Trustpilot refused in 3 reports, opened twice; review text not read in bulk |
| 24 | Helplines, library desks, occupational therapists, advice columns | Needs people tell to a person and not to a survey | Not tested |
| 25 | YouTube and TikTok titles, comments and transcripts | Workarounds shown and not written | One YouTube search page and one TikTok page opened; transcripts not tested |

Sites the researchers report as refusing automated access: Reddit, Product Hunt, Kickstarter, Indiegogo, Kicktraq, the web archive, Google Patents (after a few pages), Espacenet, WIPO, Justia, uspto.report, ACM, ScienceDirect, ResearchGate, Springer, PubMed Central pages (the PubMed tools and Europe PMC work), GitHub pages (raw files work), AlternativeTo, Indie Hackers, Toolify, Trustpilot, ConsumerAffairs, chrome-stats, Android Authority (some pages opened), Android Headlines, SamMobile, PhoneArena, NPR, Fast Company, eMarketer, paywalled news (New York Times, Bloomberg, 404 Media), Medium (some), Zhihu, 36Kr, JamiiForums. Apple's store search slows down after many calls.

## 8. Surprises

- The author wrote the instruction to move on into the scripts, and the report then described the gap as a wall.
- The one full register of dead products that was opened left no trace in the notes.
- died-abroad.md concluded from closure lists that most dead services "needed other people, content or couriers". It read titles only. That sentence may have closed the way in too early. (inference)
- One hunter was given crowdfunding, petitions, waiting lists and wish threads as its brief. It reached almost none of the four: 0 crowdfunding pages, 4 petitions, 0 Reddit threads, 2 V2EX threads. It says so itself. The report's Part 6 does not mention crowdfunding at all.

## 9. What I could not establish

- How many of the 459 are different products. The rows hold several names each.
- Whether any untested site would open. No web was allowed.
- How deep each "language searched" went.
- The sizes in 5.3 and speakers in part 4: general knowledge, to be checked.
