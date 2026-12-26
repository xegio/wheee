# Trying to prove that "Since when?" (face only) already exists

Work of a fresh agent acting as prosecutor. 26 December 2026. Labels: **[V]** verified (I opened the source and saw it), **[R]** reported (someone else says so, or I saw only a search listing), **[I]** inference (my own reasoning).

The candidate: you notice something about your face and ask since when. The app finds every clear photo of you already on the phone, lines the face up, and shows only that feature in a dated strip with three states: seen, in view but not seen, cannot tell. No diagnosis, never "it is fine".

## Verdict

**Stands only in a narrower form.** The claim "never done" is too strong. [I]

- I found nothing that is the same thing. No product, feature, open source project or prototype takes one feature you point at and shows only that feature, dated, with "in view but not seen". [V for the search, not proof that none exists]
- But every part of it exists, and most parts are free. [V]
  - Finding every photo of you and showing only your face, in date order: Apple's Photos app, on every iPhone, for years.
  - Finding you by itself, lining up the eyes, throwing out blurred, turned, dark and covered faces, and stamping the date: an open source tool with 846 stars. FaceFlip and Life Reel do a simpler version on the iPhone.
  - Graphs of how your face changed, made from old photos, with a "not a diagnosis" line: Face Chronicle, ten weeks old, almost no users.
  - The whole flow on paper, with a feature "customizable by a user", a crop to that feature and photos in date order: an IBM patent that has lapsed.
- **What is left as new**: the question as the way in, the cut-out of one feature you choose, and the three honest states. That is a new view on a known engine. Any maker above could add it in weeks. [I]
- **How sure I am that this narrow form is new: 5 out of 10.** [I]
- **The strongest case against it**: the free old way is probably good enough. Open People & Pets, tap yourself, tap Faces, sort oldest first, scroll. The need is also rare. I found no count of how often people ask this. [I]

## 1. Ten ways to name this thing

| Who | Wording |
|---|---|
| Ordinary person | "have I always had this?", "when did my eyelid start drooping", "was my face always this crooked", "when did I start going bald", "how my face changed" |
| Developer | "scan camera roll, face timeline, crop one landmark", "auto find selfies and align", "facial landmark history from photo library", "face flipbook from Apple Photos" |
| Researcher | "retrospective analysis of personal / family photographs", "longitudinal facial change from smartphone gallery / photo album", "facial landmarks in old photographs, ptosis / acromegaly / Bell's palsy" |
| Patent lawyer | "determining onset of a facial feature change from a plurality of time-stamped images stored on a user device", "region of interest across historical images of the same subject" |
| Chinese | 我的脸什么时候开始变的, 相册 历年 人脸 对比, 发际线 什么时候 后移 老照片, 大小眼 以前的照片 对比 |
| Japanese | いつから 顔 シミ 過去の写真, 眼瞼下垂 昔の写真 比較, カメラロール 顔 変化 自動 |
| Korean | 언제부터 얼굴 변했, 옛날 사진 얼굴 비교, 갤러리 얼굴 변화 자동, 탈모 언제부터 사진 |
| German | seit wann hängt mein Augenlid, alte Fotos Gesicht vergleichen, Gesicht Veränderung Fotomediathek |
| French | depuis quand ma paupière tombe, comparer visage anciennes photos |
| Spanish / Portuguese | desde cuándo tengo el párpado caído fotos antiguas, desde quando meu rosto mudou fotos antigas |

## 2. Limited searches run

All of these are limited by nature. They can miss things.

| Where | What | Result |
|---|---|---|
| Apple's search interface, by script | about 110 calls in 13 countries, then 15 more phrases. 1,298 different apps. Descriptions scanned for old photos plus face plus time | Nothing the same. FaceFlip, Recap, Life Reel type apps [V] |
| Google Play search pages, by script | 60 queries in en, ja, ko, zh, hi, pt, de, es, fr, ru, tr, id, it. About 700 different apps, descriptions scanned | **Found Face Chronicle.** Nothing the same [V] |
| GitHub search interface | 41 wordings, 149 repositories | Dozens of face timelapse tools. None shows one feature [V] |
| Hacker News search | 12 wordings | Nothing [V] |
| Product Hunt | 1 web search limited to the site | Nothing [R] |
| Chrome, Firefox, Edge extension stores | 1 web search limited to the sites | Nothing [R] |
| Google Patents | about 9 web searches in English, Chinese, Japanese, Korean. About 11 patents opened | IBM pair is the nearest [V] |
| OpenAlex, PubMed, arXiv | 10 wordings, 2 searches, 4 papers checked | No prototype [V] |
| Open web | about 88 web searches, all wordings above | Nothing the same [V] |

## 3. Near matches

Closeness is my own judgement, 1 to 10. [I]

| Name | Maker, date | What it does | How it differs | Use | Close |
|---|---|---|---|---|---|
| **Photos, "Faces" view** | Apple, in the iOS 16 and macOS 12 guides, still there January 2026 | See below | See below | On every iPhone. No figure for this view | 7 |
| **Face Chronicle** | Ben App Studio, South Korea, 19 Oct 2026 | See below | See below | 10+ downloads | 7 |
| **IBM patents US10755414B2 and US10755415B2** | Filed 2018, granted 2020, lapsed for unpaid fees | See section 4 | On paper only | No product found | 7 |
| **immich-automated-selfie-timelapse** [V, README read] | ArnaudCrl, open source, March 2025, updated 23 Dec 2026 | Finds all photos of one person, crops, aligns by the eyes. Skips turned heads, sunglasses, covered faces, closed eyes, blur, dark photos and small faces. Keeps the best per period. Puts the date on each. Saves the aligned pictures as well as a film | Needs a home photo server. Whole face. Makes a film. No question, no feature, no states | 846 stars | 7 |
| **FaceTimelapse** [V] | Gingerman960, open source, April 2026 | One reference photo with a crop you can adjust. Finds you in thousands, aligned, with a year and day ribbon, a contact sheet and a difference view | The crop must hold a face. Not one feature | 5 stars | 6 |
| **CRADLE White Eye Detector** [V] | Baylor University, 2014, last updated 2019 | Searches the photos already on the phone for white eye and shows them to you | One fixed sign, chosen by the app, for children. Not a dated strip | 42 US ratings, 2.95 | 6 |
| **Life Reel** [V] | MZSoft, 25 Sept 2026 | Scans the library, groups people, aligns eyes, orders by date, lets you scrub the years by hand | Whole face, makes a film | 0 ratings | 6 |
| **Facelapse for Mac** [V] | adamteale, open source | Finds the face in every photo of a person in Apple Photos and shows each photo by year | Whole face, makes a film | Small | 6 |
| **FaceFlip** [V] | Wayback Labs, 27 Aug 2025, updated 20 Dec 2026 | Scans the whole camera roll by itself and plays your face as a dated flipbook | Whole face, for fun | 11 US ratings, 5.0 | 5 |
| **Ask Photos** [V for the launch words] | Google, May 2024 on | Launched with "When did Lucia learn to swim?" and "Show me how Lucia's swimming has progressed" | An activity, not a facial feature. No source shows it tracking a feature | Large. Not tried by hand | 5 |
| **Recap** [V] | Curious Creators, Sept 2024, last updated May 2025 | "Automatically finds your best selfies and aligns your face" | Makes a film | 8 US ratings, 3.6 | 5 |
| **Picasa Face Movies** [V, research paper read] | Google, 2010, gone with Picasa in 2016 | One click, every photo of one person, aligned, in rough date order. The research behind it compared eyes, mouth and hair separately, only to order the frames | Made a film. Dead | Unknown | 5 |
| **facelapse** (allenwang0), **grow-up** [V] | Open source, July and Aug 2026 | Find, align, make a film | Whole face | 0 and 26 stars | 5 |
| **Sundrop** [V, press article] | The makers of Matter, Nov 2026 | Scans both parents' camera rolls by itself, makes time-lapses and same-age comparisons of a child | Children, keepsake, no feature | No figure. $39.99 a year | 4 |
| **Photo Search: Ask Your Photos** [V] | Vibe Kitchen, 2 Dec 2026 | Answers when, where and who from your library | No face strip | 0 ratings | 4 |
| **Apple Photos links for Claude and other agents** [V] | thenavidm and others, open source | Let an assistant search and look at your library, so a technical person could ask this today | You must build the rest | Small | 4 |
| **AgeLapse, Lapse, ChronosFace, Janus, Face Over Time, Daily Selfie** [V] | Various | Selfie timelapse or two-photo compare. Some take old photos you pick | Built for new or hand-picked photos | 0 to 20 ratings | 3 to 4 |

Not matches, noted so nobody checks again [V]: hair apps (HairLoss AI, Trichometrics, HairTrack, HairKit) start from new photos. MeThen, FACED, Private Face Memo and Symmetry IQ start from new or single imported photos. Two hairline sites tell people to compare with an older photo by hand. Rephotograph does the idea for places. Patents from Aura, Lovemydelta, KPN, USAA, Skinio and Healthy.io do other things.

### The most important find: the iPhone's own Photos app already shows only your face, in date order

- Apple's help page "Find People and Pets in Photos on your iPhone or iPad" (dated 16 January 2026): open People & Pets, tap the person, "Tap the Sort and Filter button, tap View Options, then tap **Faces** to focus on just their face in each photo." https://support.apple.com/en-us/108795 [V]
- Apple's iPhone guide: "You can also sort items in a collection to display newest first or oldest first." https://support.apple.com/guide/iphone/browse-your-photo-collections-iph4f36c4148/ios [V]
- The older iPhone guide (iOS 16) has the same thing as "Tap Select, then tap Show Faces". The Mac guide (macOS 12) says "To see entire photos or only faces, click the Photos or Faces button in the toolbar". So it is years old. [V]
- So with no new app, a person can open their own page in People & Pets, tap Faces, sort oldest first, and scroll by year through every photo of their own face, cropped to the face. The first notes do not mention this. [V for the parts, I for the use]
- What it lacks: it does not line the face up by eyes or angle, does not cut out one feature, does not pick the clear ones, does not say "in view but not seen", and Apple does not present it as an answer to "since when?". Closeness 7 of 10. [I]

### Closest product found: Face Chronicle (얼굴 연대기), South Korea, October 2026

- Google Play, com.benapplabs.face_chronicle, Ben App Studio, released 19 October 2026, "10+" downloads, no rating shown, free. https://play.google.com/store/apps/details?id=com.benapplabs.face_chronicle [V, page read in English and Korean, screenshots looked at]
- "Make a face timelapse from photos you already have. No need to take a selfie every day: pick old photos from your gallery". The gallery is grouped by year and month, with a switch "Only photos with faces". Every photo is lined up by the eyes, with its date. "Gaps: see where photos are missing and fill a gap with photos taken in that period." "Change report and face timeline: graphs of facial symmetry, face proportions, eye spacing and jawline angle over the years." "Not medical measurements or a diagnosis." Photos with the head turned far are left out. Works with no internet access.
- How it differs: the person picks the photos (the app does not find you by itself), it shows the whole face and not one cut-out feature, it measures four fixed things and not a mark, a hairline, an eyelid or a pupil, and it is sold as a family keepsake. Closeness 7 of 10. [I]
- Use: almost none, and it is ten weeks old.

## 4. The IBM patent is closer than the first notes say

The first notes call it a silent watcher that warns. That is right for claim 1, and incomplete for the description. [V] https://patents.google.com/patent/US10755414B2/en

- It mines photos already on the device, in the cloud and on social media, "that span multiple years".
- The feature can be found by the machine "or customizable by a user". Examples: hair loss, a lump, skin colour, sun damage, weight.
- It picks the pictures where the feature shows best, puts them in date order, crops "to focus on the specific physical characteristic", rotates, evens out brightness, and can show "the progression of change over time".
- Claim 1 needs an alert past a threshold and mining of the person's activities. The candidate does neither. [V for the claim, I for the comparison]
- Status shown: expired, fee related. Google Patents now also lists the insurer USAA. I am not a lawyer and did not check the register.

So the idea is not new on paper. It was written down in 2018. What I could not find is anyone who built it.

## 5. Big assistants and phone makers, last six months

None could be tried by hand. This is all from help pages, news and teardowns.

- **Apple.** The Faces view above. Articles on iOS 27 and the new Siri describe photo search and editing. None shows a feature across years. [V for the pages opened]
- **Google.** Android Authority, 4 November 2026: unreleased code for Ask Photos that searches, looks through up to 200 results, edits and makes albums and collages from one request. 9 December 2026: scheduled tasks, unreleased. Gemini can use your Photos, mostly to make pictures. [V, teardown articles read] This is the maker most able to swallow the idea. [I]
- **Microsoft.** OneDrive Photos test version with face grouping, July 2026. Nothing like this. [V]
- **Samsung, Meta, OpenAI, Amazon, ByteDance, Xiaomi, Huawei, Honor, Baidu.** Web search only. Nothing found. [R]

## 6. Key sources opened again

| Source | What the first notes claim | What it says |
|---|---|---|
| Mittal 2012, BMJ Case Reports, read in full. https://pmc.ncbi.nlm.nih.gov/articles/PMC4544917/ | Facebook photos changed the diagnosis and led to a torn neck artery | **Partly.** One patient. The narrowed artery was already found and stented before anyone looked. One recent close-up out of eight profile pictures showed no droop. That led to the question about a chiropractor and to the cause. The uneven pupil could not be judged. It shows what doctors did, once |
| Sawhney 2009, J AAPOS, read in full. https://pmc.ncbi.nlm.nih.gov/articles/PMC2988491/ | 11 children, 9 dated, 43 of 93 photos usable | **Holds.** Measured what was in photos the parents chose. No link to how well the children saw later |
| Munson 2019, CRADLE, abstract, results and key figures checked, not read line by line. https://par.nsf.gov/servlets/purl/10183391 | Showed before diagnosis in 16 of 20 children, 484 days on average. Flagged 80% of healthy children aged two or under | **Holds.** 52,982 photos, 20 children with an eye disease and 20 without. Measured what was in ordinary family photos, not what parents did with the app |
| AAFP photo quiz 2019. https://www.aafp.org/pubs/afp/issues/2019/0201/p191.html | Old photos help with uneven pupils | **Holds.** Harmless uneven pupils in about one in five people |
| Camroll, arXiv 2606.05275, checked by text search. https://arxiv.org/abs/2606.05275 | The authors name "Am I losing weight in recent years?" as a question current methods fail | **Does not hold.** The paper says automatic ways of *writing* test questions fail to produce such questions. So people wrote them. Agents, Claude Code among them, did better than plain search |

The Camroll error matters. It was used to suggest that assistants cannot do this. The paper does not say so, and points a little the other way. [I]

## 7. Where the first search was thin

- It did not look at the plain settings of Apple's own Photos app. That is the biggest miss.
- Google Play: a handful of searches. The closest small product was there.
- GitHub: it called apps like FaceFlip "three or more". There are dozens, and one has 846 stars.
- Dead products: Picasa Face Movies did find, align and order in 2010.
- Korean and Japanese products.

## 8. What I could not check

- I could not run any app. All of this is from store text, help pages, screenshots and code pages.
- Five Immich discussions and one pull request in a hair app ("Add past photos from the library, measured on the phone") were blocked by a rate limit. I saw only the titles. The hair one could be close for the hairline. https://github.com/onghaig/haircare-app/pull/23
- Chinese Android stores, WeChat mini programs and Kakao services cannot be searched from here.
- Whether Ask Photos or Siri answers "since when is my eyelid like this?" today.
- One Japanese patent (JP6251489B2) did not load.
- How often people really ask this.

## 9. The narrower form that survives

"Point at one thing on your face. See only that thing, lined up and dated, from photos you already have, and be told which photos are too poor to tell."

Do not claim to be the first to find or line up your face in old photos. That is false. Do not claim that assistants fail at this. That is not shown. The one part to test first is the cut-out: whether a small mark or a millimetre of eyelid can be judged at all in ordinary phone photos. The old cases say about half of photos can be used for an eye reflex, and one paper could not judge a pupil. [I, from the sources in section 6]
