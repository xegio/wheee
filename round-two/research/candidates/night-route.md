# The way home a careful local would choose: deep search

Written on 25 December 2026 by one of the round-two searchers.

Tags:

- **verified**: I opened the source and saw it.
- **reported**: someone else says so and I did not see the original.
- **inference**: my own reasoning. It is not a finding.

The candidate: "a walking route chosen for after dark: lit, overlooked, past open shops and other people, in place of the quickest way. Possibly with a voice that stays on the line until you are home." The working guess was "tried but failed".

## 1. The answer

**The guess is only half right, and the half that is wrong decides it. Large map companies already ship this.** The route exists in at least five big map apps. All of these are verified.

1. **Yandex Maps (Russia)** launched a walking route called "Lively" (Оживлённый) on 29 May 2026, across all of Russia. It sits next to "Fast" and "Walk". Yandex says it is for walking "safely through an unfamiliar area without courtyards or deserted stretches", and its head of navigation says "in the evening it is more important to go along a lively street". Yandex Maps has 95 million monthly users. ([Yandex press release](https://ir.yandex.ru/press-releases?year=2026&id=29-05-2026-01), [Yandex engineers' own account, read in full](https://habr.com/ru/companies/yandex/articles/1040764/))
2. **Amap (Alibaba, China)** launched "street-lamp navigation" on 16 January 2023 in 15 cities. For walking and cycling at night it warns that a stretch has no lamps and offers a route with more lamps. ([GeekPark](https://www.geekpark.net/news/314139), [UISDC](https://www.uisdc.com/hunter/0221496930.html))
3. **Citymapper** has had a "Main Roads" walking choice since late 2019. Its own page says: "When it's late and you want to stick to more well-lit streets". It works on OpenStreetMap, worldwide. ([Citymapper](https://citymapper.com/news/2407/pick-main-roads-for-your-walk-route))
4. **NAVITIME (Japan)** added "main streets first" for walking in August 2024. Its stated reason is earthquakes, not crime. It is for paying members. ([Navitime](https://corporate.navitime.co.jp/topics/pr/202408/28_5782.html), [NAVITIME notes](https://note.com/navitime_app/n/nd1229d17239e))
5. **KakaoMap (Korea)** offers three walking routes: shortest, "main road first", and comfortable. ([Kakao help](https://cs.kakao.com/helps_html/1073186895?locale=ko))

The city of Seoul also has it, in its own Ansimi app, since December 2023.

**Google Maps and Apple Maps do not have it.** Google had test text for a "Lighting" layer in December 2019 ([9to5Google](https://9to5google.com/2019/12/06/google-maps-light-streets-layer/)). I found no launch in the seven years since.

**What to do with it (inference):**

- Drop it from NEVER DONE. It is not close.
- It is also a poor fit for TRIED BUT FAILED. The stand-alone apps did fail or stay tiny. But the need is now being met inside the map apps people already have. A stand-alone app has no clear new reason to win.
- The voice on the line is a second, separate candidate. It also exists already, in a crowd of tiny apps.

**How sure I am:** very sure that the route is shipped by large companies (I read their own pages). Fairly sure that no stand-alone app has done well. Less sure how many people use the big companies' version: none of them has published that number.

## 2. Where I looked

- **Languages searched:** English, Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Italian, Russian, Hindi. Hindi, Portuguese and Italian got only one to three searches each.
- **App Store lookups with rating counts:** US, UK, France, Germany, Austria, Spain, Italy, Turkey, India, Japan, Korea, China, Russia, Brazil, Mexico. Google Play pages for named apps.
- **Other places:** company press pages and help pages, engineering blogs, Google Patents, arXiv, CHI and transport papers, PubMed, Japanese planning journals, Hacker News, launch lists, Peerlist, local newspapers, city council reports, startup-incubator lists.
- **Size of the search:** about 95 web searches and about 105 pages and papers opened. The opened ones are in `reading-log.md`.

## 3. What exists

### 3a. Large companies and cities

| Who | What it does | How it differs from the candidate | State and use |
|---|---|---|---|
| **Yandex Maps, "Lively"** (29 May 2026) | Offers a named walking route along busy streets, away from courtyards and industrial areas. | Built on how busy a street is, not on a lamp map (my reading of the engineers' article). No voice companion. Not on the web version, say commenters. | Live. App has 95 million monthly users. No figure for this option. **verified** |
| **Amap, street-lamp navigation** (16 Jan 2023) | Warns of stretches with no lamps, offers a route with more lamps. Walking and cycling. | Lamps only. Fifteen cities at launch. | I could not confirm that it is still live or has grown. No use figure found. **verified** launch |
| **Citymapper, "Main Roads"** (2019) | Walking route on main roads, avoiding parks, fields and river paths. | Uses road size as a stand-in for lit. It has no lamp data. | App has 284,081 UK ratings. Android Police described the option in March 2024. I could not check inside the app today. **verified** ([Android Police](https://www.androidpolice.com/citymapper-tips-and-tricks/)) |
| **NAVITIME, main streets first** (Aug 2024) | Walking route on main streets. | Sold for disasters. Paying members only. | Live when announced. **verified** |
| **KakaoMap, main road first** | One of three walking routes. | Not described as a night route. | On the Android help page today. **verified** |
| **Seoul Ansimi, safe route** (20 Dec 2023) | Up to three routes past cameras, smart lamps, police and busy paths. A control room can watch you home by camera. | Seoul only. Run by the city. | 69,000 members in September 2026, in a city of about 9.4 million (city size from general knowledge). 35% of members use none of the main services. **verified** ([Seoul Shinmun, 5 Nov 2026](https://go.seoul.co.kr/news/newsView.php?id=20261105500117), [Seoul city](https://mediahub.seoul.go.kr/archives/2009817)) |
| **Strava Night Heatmap** (Nov 2024) | Shows where others are active after sunset. | A map, not a route. Strava says it is "not meant to be used as a safety feature". | Live for subscribers. **verified** ([Strava](https://support.strava.com/en-us/articles/15401610-night-heatmap)) |
| **Google Maps "Lighting" layer** (2019) | Would have marked well-lit streets in yellow. | Never launched, as far as I can find. | Test text only. **verified** that it was reported |
| **Google Maps with Gemini, walking** (29 Jan 2026) | Talk to Gemini while you walk. | No lit route is mentioned. | Live. **verified** ([Google](https://blog.google/products-and-platforms/products/maps/gemini-navigation-biking-walking/)) |

Checked and **not** found to have it: Apple Maps in iOS 27 ([MacRumors list](https://macrumors.com/guide/ios-27-maps)), Naver Map ([press release, June 2026](https://www.navercorp.com/media/pressReleasesDetail?seq=10034408)), Tmap walking, new in August 2026 ([ZDNet Korea](https://zdnet.co.kr/view/?no=20260818172901)), Baidu Maps V22, September 2026 ([IT Home](https://stock.10jqka.com.cn/20260930/c680393693.shtml)). These are announcements, not full feature lists, so this is weak proof of absence. I found nothing from Samsung, Xiaomi, Huawei, Tencent, Meta, Microsoft, Amazon or Mappls.

**A telling comparison.** Amap also has a daytime cousin of this: a walking route that stays in the shade, launched in August 2022. In July 2023 it went from 22 cities to 100, and Amap said it had been used more than 1.7 billion times in under a year ([IT Home](https://www.ithome.com/0/705/157.htm), **verified** that Amap says so). For the lamp route, launched in January 2023, I found no such figure and no news of growth. That silence is only a hint, not proof (inference).

### 3b. Stand-alone apps: what happened to each

App Store ratings are for the country named, read on 25 December 2026. **verified** unless marked.

| App | Dates | Did it plan a route? | What happened |
|---|---|---|---|
| **My Safetipin** (India) | 2013 to now | Yes, "Safest route" | 100,000+ Play downloads, 2.9 stars. 28 ratings in India's App Store, 11 in the US. After eight years it had about 100,000 users. Its real effect was on cities: Delhi used its data to fix thousands of dark spots. ([Play](https://play.google.com/store/apps/details?id=com.safetipin.mysafetipin), [The Better India](https://thebetterindia.com/250569/kalpana-vishwanath-delhi-app-safetipin-women-safety-public-spaces-reclaim-roads-urban-spaces/amp)) |
| **SketchFactor** (US) | Aug 2014 to about 2015 | Partly: rated streets by "sketchiness" | Called racist within days. By October 2015 the founder had moved to another walking app, Walc. I did not find the exact closing date. ([NBC](https://www.nbcnews.com/news/amp/ncna178136), [Business Insider](https://yahoo.com/lifestyle/s/walc-app-helps-places-landmark-143539567.html)) |
| **Path Community** (UK) | Jan 2022 | Yes, with a watcher | Backed by the Home Office. Campaigners called it "insulting to women and girls". No longer in the UK App Store. ([Guardian via inkl, opening part](https://www.inkl.com/news/women-s-safety-app-backed-by-home-office-is-insulting-experts-say), [Bustle](https://www.bustle.com/life/path-community-app-uk)) |
| **Wayfe** (France) | May 2023 | Yes: lit, wide, busy streets | Claimed 15,000 users in Nantes and Lille. No longer in the French App Store. ([Clubic](https://www.clubic.com/actualite-508288-pour-eviter-les-agressions-l-application-wayfe-ameliore-les-itineraires-des-pietons-a-nantes-et-lille-et-partage-leur-position-a-leurs-proches.html)) |
| **Safest Way** (UK, UCL team) | 2025 to now | Yes, the closest serious one | Live in London, Northern Ireland, York, Greater Manchester, Birmingham and Surrey. 8 UK ratings, 1,000+ Play downloads. Updated 19 December 2026. ([App Store](https://apps.apple.com/gb/app/safest-way/id6502523910), [the maker's article](https://theconversation.com/whats-the-safest-way-to-walk-home-at-night-weve-created-an-ai-powered-app-that-shows-you-271710)) |
| **Streetwise** (Berlin and Paris) | Dec 2025; App Store 7 July 2026 | **Yes, and it has the voice too** | Routes by lighting, how busy it is and reports, plus an "AI companion you can call anytime during your walk". Free. 0 ratings in Germany, 3 in France, 100+ Play downloads. It now sells to cities. ([site](https://www.street-wise.app/en), [Play](https://play.google.com/store/apps/details?id=app.streetwise.mobile), [Adlershof incubator](https://www.adlershof.de/en/startuplab/teams-2026)) |
| **Walkonomics** | 2010 to 2018 | Tree-lined, walkable routes | Closed. The site says so. ([site](https://www.walkonomics.com)) |
| **Likeways** | 2015 | Pleasant detours | No longer in the US App Store. |
| **Happy Maps** (Quercia, 2014) | Research | Beautiful, quiet, happy routes | A paper and a web page, not a product. ([Good City Life](https://goodcitylife.org/happymaps)) |
| **Woomie** (Mexico City), **Malalai** and **Caminho Delas** (Brazil), **IUDX Safe Route** (Pune) | 2017 to 2023 | Yes, or a heat map | Prototype, or no sign of wide use. Malalai's page would not open: **reported** only. ([Animal](https://grupoanimal.mx/tecnologia/woomie-mapa-rutas-seguras-para-mujeres-proyecto), [Mobile Time](https://www.mobiletime.com.br/colunistas/15/05/2023/a-tecnologia-em-favor-da-seguranca-feminina/), [IUDX](https://iudx.org.in/wp-content/uploads/2021/06/IUDX-Safe-Route-for-citizens.pdf)) |
| **Jeonju and Gunsan city apps** (Korea) | three years | Safe return, watched by the city | 527 and 1,327 downloads in three years. Jeonju is thinking of closing it. "Citizens did not know." ([Jeolla Ilbo](http://www.jeollailbo.com/news/articleView.html?idxno=789757)) |

### 3c. The swarm of tiny new apps (the lesson 4 pattern)

The pattern is here, and it is strong. All of these promise a lit or safer walking route. **verified** by App Store lookup.

| App | First release | Ratings |
|---|---|---|
| Walkable (US) | April 2026 | 2 in the US, 5 in Turkey |
| SafeRoute Global (says what share of each route is lit) | June 2026 | 2 US, 4 UK |
| よるみち, "Night road" (Tokyo's 23 wards; lamps, foot traffic, crime figures) | 4 June 2026 | 0 |
| Streetwise (Berlin) | 7 July 2026 | 0 to 3 |
| Street Lamap (Japan; "brightness route" against shortest) | 2 September 2026 | 1 |
| 夜道防犯マップ (Japan; grades the walk from A to D) | 5 December 2026 | 0 |
| Ghar Tak (Delhi; how lit, what is open, how busy "for the exact hour") | November 2026, web | about 7 upvotes on a launch site, no comments ([Peerlist](https://peerlist.io/swayam999/project/ghar-tak)) |
| Safetymap | 2022 | 0 |

Search results also showed at least eight student or hackathon projects on GitHub with names like HerRoute, HerWay, NaviHer, SafeWay, LANTERN and Lightpath. I could not open GitHub here, so these are **reported** by title.

So the idea occurs to a new builder almost every month, and almost nobody installs the result (inference from the table).

### 3d. Watching and alarm apps (not routes)

- **Large and used, but not this:** Citizen, 531,923 US ratings. Noonlight, 16,657 US. The Sorority, 9,655 France. SafeNow, 2,044 Germany. These send alarms or crime news. **verified**
- **Small:** App-Elles 725 France, WalkSafe+ 687 UK, bSafe 208 US, KommGutHeim 194 Germany, Umay 142 France, Hollie Guard 41 UK. **verified**
- **Gone:** WayGuard, by the insurer AXA with Cologne police, had trained staff on the phone and is now discontinued ([Handyhase](https://www.handyhase.de/magazin/begleit-apps/), [Netzwoche](https://www.netzwoche.ch/news/2020-01-10/begleit-app-fuer-den-heimweg-warum-die-polizei-nicht-nur-begeistert-davon-ist)). Kitestring has shut down; this comes from a rival's blog, so **reported** ([Beacon](https://beaconsafe.app/blog/kitestring-shut-down-what-now)). Circle of 6, Sitowie and SafeUP did not turn up in the App Store searches I ran.
- **Tokyo's Digi Police** has 1.86 million downloads. The growth came from blocking scam calls. It has no route. ([BCN+R](https://www.bcnretail.com/news/detail/20260729_646450.html))
- **Built into phones:** Apple's Check In tells a friend when you arrive. It does not talk to you and does not choose a route. ([Apple](https://support.apple.com/guide/personal-safety/ips56b5bc469/web))

### 3e. The voice on the line

- **Volunteers:** Heimwegtelefon in Germany and Strut Safe in the UK will talk to you until you are home. Both are free and need no app. Heimwegtelefon cut its hours at the end of 2019 for lack of volunteers. Strut Safe was growing in 2024. ([web.de](https://web.de/magazine/panorama/telefonist-heimwegtelefons-arbeit-veraendert-40551904), [STV](https://news.stv.tv/east-central/growing-demand-for-strut-safe-service-that-helps-women-who-feel-unsafe-walking-alone-at-night)) **verified**
- **AI voices, already on sale:** Safella (September 2026, 1 US rating), BuddyAI ([site](https://buddyai.org/)), Walk With Me AI (April 2026, 1 rating), ExitCall (May 2026, 0), Talkie in Korea (August 2026, 3), Streetwise's companion. **verified**
- **General assistants** can already hold a long voice chat on a walk. Google Maps itself lets you talk to Gemini while walking. (inference that people could use it this way; I found no figures)

### 3f. Patents

- Microsoft, US8090532B2, "Pedestrian route production", filed 2007, granted 2012. It covers a walking route built from security, weather and terrain information. Google Patents lists it as active until June 2029. ([link](https://patents.google.com/patent/US8090532B2/en)) **verified**
- Uber, US9927252B1, "Safe routing", filed 2016. It scores road segments for safety and names lighting as one input. It is about rides, not walks. Listed as active until December 2036. ([link](https://patents.google.com/patent/US9927252B1/en)) **verified**
- I am not a lawyer. The Microsoft one would need a real check in the US.

## 4. Why the stand-alone apps failed or stayed small

What the sources show:

1. **People do not open a second map.** Yandex's engineers found that before the routes had names, people saw the other choices as "just another way, only longer" and took the fastest. **verified** ([Habr](https://habr.com/ru/companies/yandex/articles/1040764/)) If that is true inside a map people already use, a separate app has it harder (inference).
2. **People never hear of it.** Two Korean cities said so about their own apps. Seoul spent years on its app and 35% of members use none of the main services. **verified**
3. **Rating places as unsafe causes a fight.** SketchFactor was called racist. Path was called insulting because it puts the work on women. **verified**
4. **It needs either everyone's reports or good public data.** An expert quoted on Safetipin said such a tool would "need billions of users". **verified** ([Reasons to be Cheerful](https://reasonstobecheerful.world/get-there-fast-or-safe-a-crowdsourced-map-gives-women-the-option/))
5. **No way to earn.** Wayfe charged €2.99 a month for extras and is gone. Streetwise has turned to selling to cities. Reviewers of safety apps object to being charged for safety. **verified** ([Ford and others 2022](https://doi.org/10.1186/s12889-022-13551-9))
6. **People already know the way home** (inference). Most walks home after dark are on a route the person has walked many times.

I found no written post-mortem by any founder.

## 5. What is truly different now

- **Different: big maps can work it out without a lamp map.** Yandex used how busy each area is and a language model to label thousands of routes. **verified** This helps Yandex, not a small maker, who has no such movement data (inference).
- **Different in Great Britain only: a national lamp map.** Ordnance Survey released 6.5 million street lights in 2025, with every road marked fully lit, mostly lit, mostly unlit or unlit. **verified** ([OS](https://www.ordnancesurvey.co.uk/news/new-national-street-lights-data-from-ordnance-survey)) It is part of the public-sector agreement and is sold to others through the OS Data Hub. I did not find the price for a free app.
- **Different: pictures can be read by software.** Safest Way does this with open Mapillary pictures. **verified** (the maker's own article)
- **Not different: the reason people would open it.** Nothing I found shows that people now want a separate app for this.

### How good is the open data outside London?

I counted streets and footways in OpenStreetMap myself, in a box about 3 by 4 km in each place, on 25 December 2026. The figure is the share that carries any "lit" tag, yes or no. **verified** (my own count, through a public Overpass server)

| Place | Tagged | Place | Tagged |
|---|---|---|---|
| Paris centre | 88% | Mexico City centre | 35% |
| Berlin centre | 88% | Rome centre | 30% |
| Moscow centre | 77% | Leeds | 27% |
| Lyon | 71% | Tokyo (Shibuya) | 23% |
| Madrid centre | 71% | Istanbul (Sisli) | 21% |
| London centre | 62% | Sydney centre | 18% |
| Warsaw centre | 61% | Mumbai (Bandra) | 14% |
| São Paulo centre | 57% | Jakarta centre | 7% |
| London (Croydon) | 37% | Chicago centre | 6% |
| | | Houston | 5% |
| | | Phoenix | 3% |
| | | Seoul centre | 3% |
| | | Delhi centre | 2% |
| | | Lagos (Ikeja) | 0% |

These are counts of map pieces, not lengths. One box is not a whole city. Manhattan did not return an answer. Worldwide the tag is on 15.9 million objects ([taginfo](https://taginfo.openstreetmap.org/keys/lit)).

**Shop hours are thinner.** In the same boxes, the share of mapped shops with opening hours was 76% in Warsaw, 71% in Berlin, 45% in Paris, 22% in central London, 8% in Croydon, 6% in Seoul and in Delhi. **verified** (same count) So "past open shops" cannot be done from open data in most places.

### What the licences allow

- **Google.** Its terms forbid bulk download of Street View pictures, building an index from them (the example given is trees), and using Google Maps content to train models. ([terms](https://cloud.google.com/maps-platform/terms)) **verified** So a small maker cannot copy the Street View way.
- **Mapillary.** Pictures are under CC BY-SA 4.0. **verified** on the [OSM wiki](https://wiki.openstreetmap.org/wiki/Mapillary); Mapillary's own terms page would not open.
- **The phone's light sensor.** The NightLight researchers built a lamp map from phone light sensors, on Android. On iPhone the sensor is open only to research studies that Apple has approved. ([Apple](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.sensorkit.reader.allow)) **verified**

## 6. The need

### People change their route at night: mostly from what they say

| Study | What it measured | Result | Read |
|---|---|---|---|
| Fotios, Uttley, Gorjimahlabani, Sheffield, 2021. Eight places, real walkers counted either side of the clock change | **What people did** | Darkness cut the number of walkers (odds ratio 1.56). The effect was the same for men (1.55) and women (1.59). It was larger for older people (3.38). | In full. **verified** ([paper](https://eprints.whiterose.ac.uk/id/eprint/188216/7/fotios-et-al-2022-extending-observations-of-ambient-light-level-and-active-travel-to-explore-age-and-gender-differences.pdf)) |
| NightLight, CHI 2025. 13 people, a convenience sample at a university | **What people planned.** They drew routes on printed maps. Nobody walked. | When shown brightness, 50 of 72 routes (69%) were redrawn to a brighter path. People said that others around and open shops matter most. | In full. **verified** ([paper](https://par.nsf.gov/servlets/purl/10635625)) |
| Kinashi and Kin, Japan, 2010. 354 survey replies, then choices by 12 students | **What people said** | 48.6% of women and 30.1% of men said they sometimes take a different way at night. Of those women, 61.5% gave a bright road as the main reason. | In part. **verified** ([paper, Japanese](https://www.jstage.jst.go.jp/article/journalcpij/45.3/0/45.3_451/_pdf)) |
| Davoudian and Mansouri, Tehran, 2025 preprint. 28 residents | **What people said**, set beside measured light | Routes they dropped averaged 4 to 5 lux. Routes they kept averaged about 8. | In full. Not peer reviewed. **verified** ([preprint](https://www.preprints.org/frontend/manuscript/61d780d3d31a20ef2227a62ff412f3b1/download_pub)) |
| Kampala campus, 2026. 106 people asked, 105 people tracked by GPS on 309 trips | **Both** | People said they wanted the short way. Tracked, they took longer ways past greenery and shops. | Abstract only. **verified** for the abstract ([paper](https://doi.org/10.1016/j.sciaf.2026.e03434)) |

Surveys also say that far more women than men feel unsafe after dark in the UK. **reported** by the Safest Way article. These are attitudes.

**The careful reading (inference):** many people already choose the lit way themselves. That is proof of the need. It is also proof that they manage without an app.

### How often would it matter?

In Britain's 50 largest towns and cities, 81% (York) to 98% (Sunderland) of roads are fully or mostly lit. **verified** ([OS](https://www.ordnancesurvey.co.uk/news/new-national-street-lights-data-from-ordnance-survey)) So for most walks in a British city, "take the lit way" changes nothing (inference). What is left is parks, paths, underpasses and empty streets. Citymapper's simple rule already covers most of that.

## 7. Does the help work?

### Does lighting cut crime?

| Study | What it measured | Result | Read |
|---|---|---|---|
| Chalfin and others, New York. 80 public housing sites, 40 given light towers by lot, 6 months of 2016 | **Outcome:** crimes known to police, outdoors, at night. Rape was left out. | The well-known 36% fall comes from a model of how much light each treated site got. The plain comparison of treated and untreated sites was minus 12% and not significant. The towers gave 600,000 lumens. A street light gives 5,000 to 35,000. | Full working paper of 2019. The journal version is behind a paywall. **verified** ([paper](https://urbanlabs.uchicago.edu/attachments/e95d751f7d91d0bcfeb209ddf6adcb4296868c12/store/cca92342e666b1ffb1c15be63b484e9b9687b57249dce44ad55ea92b1ec0/lights_04242016.pdf)) |
| Mitre-Becerril and others, 2022, the same sites over 3 years | **Outcome** | Minus 45% at night by the model. The plain comparison was about minus 10%, not significant. | In full. **verified** ([paper](https://prohic.nl/wp-content/uploads/2022/08/454-StreetLightingDeterrenceLongTermEvidenceEffectivenessUSA.August2022.pdf)) |
| Welsh, Farrington, Douglas, review of 21 studies, 17 pooled | **Outcome** | All crime minus 14%. Property crime minus 12%. **Violent crime: no effect** (0.99, range 0.87 to 1.13). Studies of night crime alone: minus 3%, not significant. | Findings sections. **verified** ([review](https://bra.se/download/18.47bb43da192711ebb374ea5/1729505968738/2022_Effectiveness_of_Street_Lighting_in_Preventing_Crime_in_Public_Places.pdf)) |
| Chalfin, Kaplan, LaForest, Chicago, about 300,000 lamp failures | **Outcome** | No significant change on the dark street. **Robberies rose 7% on the lit streets next to it.** The authors think that both possible victims and offenders move to the lit streets. | Main text. **verified** ([paper](https://michaellaforest.github.io/streetlights_paper_042021.pdf)) |

All of these ask whether a place gets safer when you light it. None asks whether one person is safer for choosing the lit street. I found no study of that. The Chicago result points the wrong way for this product.

### Does an app like this change anything?

- **No trial of a lit-route app exists that I could find.** Not of the route, not of harm, not of fear.
- A review of 61 papers on crime-prevention apps found that most kinds had never been properly tested, and that the enthusiasm "is not supported by an adequate evidence base". **verified**, read in part ([Wood and others 2021](https://prohic.nl/wp-content/uploads/2021/02/159-2feb2020-PrimaryCrimePreventionAppsEffectivenessMeta.pdf))
- A UK review of 86 safety apps in 2021 found "little or no evidence base". Of 171 that passed the first screen, 45 did not do what they said after more than three tries. Reviewers did often mention peace of mind. According to PubMed, read in full, **verified** ([Ford and others 2022](https://doi.org/10.1186/s12889-022-13551-9))
- A review of 178 apps against violence to women found that new releases peaked in 2020 and then fell. According to PubMed, read in full, **verified** ([JMIR 2025](https://doi.org/10.2196/66247))
- One experiment gave people a safety app and looked at what they meant to do and did. It is behind a paywall. A machine-made summary says that having the app went with more self-protective behaviour, and that wide use "seems premature". **reported** ([2024](https://doi.org/10.1007/s11292-024-09613-0))

### Does company on the line help?

- **For.** Qi and others, Würzburg, 2021. 134 people heard frightening sounds alone or beside a stranger. In women the skin's fear response was lower with company. In a second study of 51 women a silent virtual figure in the room had the same effect. What they said they felt did **not** change. It measured the body in a lab, not a walk, and there was no voice. According to PubMed, read in full, **verified** ([paper](https://doi.org/10.1038/s41398-021-01761-5))
- **Against.** Surveys of about 300 US students in each of 2001 and 2002. Most said they felt safer with a phone. 42% of women and 28% of men said they had walked somewhere after dark that they would normally avoid. The researcher said they were probably less safe, because they paid less attention. Self-report. **verified** from the news report only ([NBC](https://www.nbcnews.com/health/health-news/students-feel-safer-when-armed-cell-phone-flna1c9461554))
- I found no study of a voice, human or AI, during a real walk home.

**So the honest promise is comfort, not safety** (inference). Even the comfort has not been measured for either part.

## 8. An ordinary day with it

You leave a friend's flat at 11 pm in a part of town you do not know. You tap one button. It shows two lines: "14 minutes, through the park" and "17 minutes, along the high street, lit all the way, three places still open". You take the second. It buzzes at the turns, so the phone stays in your pocket.

On most days nothing like this happens. You are walking a way you know, or the quickest way is already the lit way, or you are not out after dark at all (inference).

## 9. How it could be built now

1. Take streets and paths from OpenStreetMap. Take lit tags where they exist. In Britain, add the Ordnance Survey lamp data. Add city lamp lists where they are open.
2. Where no lamp data exists, use road size, shops and transport stops as a stand-in. This is what Citymapper does with road size.
3. Give each piece of street a cost for dark, empty or cut off. Use an open routing engine to find the best way within, say, five extra minutes.
4. Show two routes and the reason in one sentence. Never colour a district as bad. Never use crime figures.
5. Hand the walk to the map app the person already uses.

One or two people could build a version for a well-mapped city such as Paris or Berlin in weeks. That is why so many exist (inference).

**What stands in the way:**

- In the US, India, Korea and much of Africa the open data is nearly empty.
- Nobody outside the big map companies knows how busy a street is at a given hour.
- A lamp on the map may be broken tonight.
- A wrong answer could send someone down a bad street, and there is no way to prove a right one.

## 10. The best argument against it

You are proposing a feature, not a product, and the owners of the maps have begun to ship it. Yandex did it for 95 million people in May. Citymapper has done the simple version for seven years, free, worldwide. Kakao has a button for it. Google could switch it on any week and has better data than anyone.

Meanwhile every separate app has died or stayed tiny, over twelve years, in India, France, Britain, Korea, Germany, Japan and the US. Some had government money, police backing, a university, or a mayor's praise. Seoul gave its version to a whole city for nothing and got 69,000 members. People do not install a map for the few nights a year when the way is both dark and strange to them.

Worse, the promise cannot be kept. The best review finds that street lighting has no effect on violent crime. The Chicago study finds that robberies rise on the lit streets when the dark ones empty. A person who trusts the app may walk where they would have taken a taxi. And the campaigners have a point: it asks the person who is afraid to walk the long way round.

## 11. One candidate or two?

**Two.** They share a moment but nothing else. The route needs map data. The voice needs none.

- **The route** has the clearer use and works with no other person. It is also the one that large companies have taken. Verdict: being shipped by a large company now.
- **The voice** is simple to build and works everywhere. Small apps already sell it, and nobody seems to use them. Volunteers do it better. Verdict from this lighter look: exists with little use.

**Which is stronger?** The route, as a need. But it is the one with no room left. I would not carry either forward (inference).

**Joining them does not make something new.** Streetwise has offered both together, free, since July 2026. It has 0 ratings in its home country.

## 12. The sharpest version still open

The narrowest gap I can see: a walking route that knows **which places are open at this hour**, says so in one sentence, and works in countries without Yandex or Amap. Ghar Tak in Delhi claims it already, with no sign of use. The data for it does not exist openly in most cities. And Google holds both the hours and the crowd figures, so it is the likely one to do it. I do not think this rescues the idea (inference).

## 13. Scores

- **New: 1 out of 10.** Five big map apps, a city, and a crowd of small apps have it.
- **People would use it: 4 out of 10.** The need is real and many already do it by hand. But twelve years of separate apps point down, and nobody has published use of the in-map version.
- **Can be built: 6 out of 10.** Easy where the map is rich. Not possible to do well in most of the world.

## 14. What I could not find or open

- How many people use Yandex's Lively route, Amap's lamp route, or Citymapper's Main Roads.
- Whether Amap's lamp route is still live or has spread past 15 cities.
- Whether Citymapper still shows Main Roads today. The last outside description I found is from March 2024.
- The exact date SketchFactor closed.
- Any trial of a lit-route app.
- Blocked or behind a paywall: the journal version of the New York trial, the 2024 safety-app experiment, ScienceDirect papers, most ACM pages, ResearchGate, GitHub, Product Hunt, Mapillary's blog post on Safest Way (July 2026) and Mapillary's terms page, the Guardian piece on a "night-safe mode" past its first lines, Malalai's page.
- A travel site wrote in August 2026 of an app backed by the EU and the city of Berlin. It gave no name. It may be Streetwise, which is in a Berlin incubator (inference). ([The Traveler](https://www.thetraveler.org/europe-tries-to-make-womens-travel-routes-feel-safer/))
