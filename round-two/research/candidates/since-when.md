# Since when?

Deep search on one candidate. Notes written 25 December 2026.

**The idea.** You point your phone at something (a mole, a crack in the wall, a stain on the ceiling, a dent in the car, a thinning patch of hair) and ask "since when?". It goes through the photographs already on your phone, finds earlier shots in which that same spot happens to be in view, and lays them out by date.

Tags used below. **[V]** verified: I opened the source and saw it. **[R]** reported: someone else says so, or I saw only a search listing or an abstract. **[I]** inference: my own reasoning or my own sums.

---

## 0. Short answer

- **I found no product, past or present, that does this.** Not in the app stores, not in the big phone galleries, not in patents, not in research. [V for the places searched]
- **The idea itself is not new.** Doctors have told patients to bring old photographs for decades. People do it by hand. Insurers do it to homeowners with street and aerial pictures. A 2014 app looks through a parent's existing photos for one sign in one place, a white pupil. [V]
- **The reason nobody built the general version looks like a good reason, not a missed chance.** Outside the face, an ordinary photo shows a mole as a few dots. Hairline cracks do not show at all. When people do find an old picture, it is often too far away or not trusted. [I, resting on V below]
- **The strongest single use is the face**: hairline, eyelid, pupil, a mark on the face, a child's eye. Photos are many, the face is easy to line up, and all the good evidence sits there. But three or more tiny 2026 apps already line up one person's face across a library, with 0 to 3 ratings each.
- **Verdict: never done.** Newness 7 out of 10. People would use it 3 out of 10. Can be built 4 out of 10 for the general version, about 6 for the face only.

---

## 1. What I searched and where

| Where | How | Languages |
|---|---|---|
| Apple App Store | 113 search phrases in the stores of the US, UK, Germany, France, Spain, Brazil, Japan, Korea, China, India and Russia. 2,191 different app descriptions saved and scanned with patterns such as "since when", "same spot", "existing photos", "scans your library" | English, German, French, Spanish, Portuguese, Japanese, Korean, Chinese, Hindi, Russian |
| Google Play | 5 searches, 30 results each, 11 app pages read | English |
| Web search | about 76 searches. The tool refused many of them for part of the day because of a limit | English, Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Russian, Hindi |
| Hacker News | 8 searches through its public search. Nothing | English |
| Patents | IBM, Digimarc and Welch Allyn documents opened | English |
| Research | arXiv, OpenAlex, PubMed, Europe PMC | English |
| Large companies | Apple, Google, Samsung, Honor and Huawei help pages. Reviews of iOS 27 and Ask Photos | English, Chinese, Russian |
| Real disputes | 54 published decisions of the UK Financial Ombudsman, opened by script and scanned for older pictures | English |

**Limits.** Some App Store searches outside the US returned few or no results. That may be a limit on the service and not a true zero. I could not open GitHub issue pages, Reddit or Product Hunt. I could not try Siri AI, Ask Photos or Gemini by hand. Xiaomi, Naver, Kakao, LINE, Baidu, Tencent, Alibaba and Meta were covered only through web and store searches, not by opening their help pages.

---

## 2. Does it exist? The closest things

### 2a. Closest in what they do

| Name | Maker, dates | What it does | How it differs | Use |
|---|---|---|---|---|
| **CRADLE White Eye Detector** [V for the paper; R for the store count, from the inventor notes] | Baylor University, 2014. Last updated 2019 | Looks through photos a parent already has for a white pupil in a child's eye | One disease sign. It raises an alarm. You cannot point at a spot and ask. It gives no dated strip | On about 100,000 devices since 2014-15 by the authors' count. 42 US ratings, 2.95 stars |
| **IBM patent US10755414 and US10755415** [V] | IBM, 2020. Lapsed, fee not paid | Watches a person's photos on the phone, cloud and social media for slow change in a chosen body feature, then warns | A silent watcher that warns, for health only. The candidate answers a question the person asks | No product found |
| **Siri AI in iOS 27** [V, a reviewer's test of the beta, 30 June 2026] | Apple, 2026 | Asked for "the first time I captured a picture of a robotic vacuum cleaner", it answered 31 March 2026. The library held pictures from October 2025. It corrected itself only when told | It dates a kind of thing, not one spot. And it got it wrong. https://www.digitaltrends.com/phones/finding-photos-is-so-much-easier-with-siri-ai-in-ios-27-that-i-no-longer-scroll/ | On every new iPhone |
| **Google Ask Photos and the Ask button** [V] | Google, announced May 2024 | Answers questions about your library, finds "photos like this" | No help page or post describes following one spot through time, or searching your own library with a cut-out region. Help page: https://support.google.com/photos/answer/15318661. A look inside the app on 4 Nov 2026 found "Automations" in preparation, and nothing about change over time | Large |
| **Life Reel** [V] | MZSoft, 25 Sept 2026 | Scans the library, groups faces, puts one person in order of age, lines up the eyes, makes a clip. https://mzjpg.com/products/agescanner/ | A keepsake film. Answers no question. Face only | 0 ratings |
| **Lapse: Face Timelapse** [V] | Perry Nelson, 5 Aug 2026 | Same. https://mylapse.app/ | Same | 3 ratings |
| **Facelapse** [V, read-me file] | adamteale, open source, Mac | Picks a person from Apple Photos and lines up every face over the years. https://github.com/adamteale/facelapse | Same | Not readable |
| ChronosFace, AgeLapse [V] | 2026 and 2024 | Same idea | Same | 0 and 20 ratings |
| **Google Photos "Then & Now"** [V] | Google, October 2017 | Pairs an old and a new photo of the same person by itself. https://phandroid.com/2017/10/24/google-photos-then-now-feature/ | For fun. You choose nothing | Not known |
| **類似写真検索** (similar photo search) [V] | Masashi Kawakami, Japan, 30 Mar 2026 | You choose one photo. It searches the whole library offline and lets you compare with an overlay or a slider. https://apps.apple.com/jp/app/id6760923877 | Matches whole pictures, not a small spot in the background | 5 ratings |
| Nitamono [R, inventor notes] | Japan, 2020 | Similar whole scenes | Same. Last updated 2021 | 0 ratings |
| Queryable [V] | SmashMelon LLC, Dec 2022, updated 20 Dec 2026 | Offline search of the library by words or by a photo | Whole pictures. No spot, no timeline | About 100 ratings, $4.99 |

### 2b. Skin and hair apps: they all start a new record

I went through more than 30 mole trackers and more than 40 hair trackers in the stores. **Every one starts from today.** None searches the old library for you. [V for the descriptions read]

- **Mole Tracker: Skin Check Diary** (29 Apr 2026, 0 ratings) says "start with your existing photos". You pick each photo by hand. It keeps the original date. [V] https://apps.apple.com/gb/app/id6762293988
- **HairAgain** (9 Sept 2026, 0 ratings) says "start from a photo you already have". You import one by hand and type the date. [V] https://apps.apple.com/us/app/id6788725442
- **SkinLogs** (12 Nov 2026, 0 ratings). A diary. See the founder's story in section 4. [V] https://www.skinlogs.com/
- Skin Tracker: Moles & Spots (6 Apr 2026, 0 ratings), SkinTrack, DermaPrime: photograph on a schedule. [V]
- **Miiskin** began as a mole tracker [R]. Its app page and store page now sell paid visits to a skin doctor from $59. The store text no longer mentions following a mole. [V] https://miiskin.com/app/
- **SkinVision** is "not yet available in the United States", subject to FDA permission. [V] https://www.skinvision.com/

**The tiny-app pattern shows again.** At least nine apps found here came out in 2026 and have 0 to 5 ratings.

### 2c. Phone galleries

- Honor (MagicOS 8 and 10), Huawei and Samsung describe search by words, time, place and people. None describes search with a cut-out region of your own library. [V] https://www.honor.com/cn/support/content/zh-cn15886195/ and https://www.samsung.com/ru/support/mobile-devices/how-to-use-search-in-gallery-app-by-key-word-or-phrase/
- Circle to Search and Apple's Visual Intelligence take a cut-out region, but they search the web and shops, not your own photos. [V]
- Ente has on-device faces and word search, no region search. [V] Immich gained "similar photo" search in version 1.141 in September 2025. [R, search listing only] PhotoPrism has an open proposal for similar images. [R]

### 2d. The outdoor cousin exists, and it is used against people

This was the surprise of the search. Somebody already asks "since when?" with old pictures. It is the insurer.

- **Nearmap** sells dated aerial pictures to insurers. Its site says it helps find "pre-existing damages" and "prevent unnecessary payouts". [R, quoted by NBC Connecticut] https://uphelp.org/eye-in-the-sky-how-a-connecticut-insurance-company-is-using-third-party-data-to-help-deny-claims/
- **Historic Aerials** (23 Mar 2026) lets anyone step back through aerial pictures of the US. About 220 ratings in nine months. [V] https://apps.apple.com/us/app/id6760678130
- It works because every picture is already pinned to the same place on the map. A phone library has no such pin for a spot on your back. [I]

### 2e. Patents and research

- Digimarc US20140316235 speaks of linking pictures of the same patch of skin "even if not expressly so-identified". It means its own database, not your camera roll. [V] Welch Allyn US20200261016: medical records only. [V]
- "Learning to Reason over Long-Horizon Personal Visual Data", 9 Dec 2026 [V, main text read]: 167,286 images from 213 people. The best score on questions about a person's own library was about 6.1 out of 10. Text descriptions of photos lose small background details. https://arxiv.org/abs/2612.15482
- Camroll study [V]: 50 users, 31,476 images. The authors name "Am I losing weight in recent years?" as a question that current methods fail. https://arxiv.org/abs/2606.05275
- I found no research prototype that does what the candidate does.

---

## 3. Verdict

**Never done.** I am fairly sure for the app stores and for patents. I am less sure for the assistants inside phones, because I could not try them. Someone can already type "when did this first appear?" to Siri AI, Ask Photos or Gemini. Nothing I read says it works for a small spot, and one test shows it failing on something as large as a vacuum cleaner.

The two edges are closing. Assistants already take "first photo of" questions. Tiny apps already line up faces across a library.

---

## 4. Is the need real?

### 4a. The question is real

- **Doctors ask it.** The SkinLogs founder: "'When did you first notice it?' That was one of the first questions a doctor asked me." [V, one man's story, and he sells an app]
- **Change matters to doctors.** NICE guidance: on the 7-point checklist, a change in size scores 2, and a score of 3 or more means an urgent referral. [V] https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer
- **Patients cannot remember.** Hanrahan 1997, 93 people shown altered pictures of skin spots: they could see a change after a short gap and were poor at it after 29 and 60 days. The authors blame poor recall. [R, abstract only. Measured what people did in a test] https://pubmed.ncbi.nlm.nih.gov/9080890/
- **A baseline photo helps.** 2004 trial, 50 patients, moles changed or added with eyeliner: with baseline photos they caught 72% of changes, without 60%. [R, abstract only. Measured what people did. The photos were made for the purpose, not found] https://doi.org/10.1001/archderm.140.1.57
- **Pupils of different size** are common and usually harmless. A US family-doctor journal puts it at about 20% to 24% of people and says "reviewing old photos or driver's licenses" helps settle it. [V] https://www.aafp.org/pubs/afp/issues/2019/0201/p191.html
- **Hair.** The Hims UK advice page tells men to look for "changes from old photos to the present". [V] https://forhims.co.uk/blog/do-you-have-a-receding-hairline-4-ways-to-know

### 4b. People already do it by hand

- "It definitely was not there in 2019, but it definitely was there in 2021 ... the only one I could find was from a distance so I had to enlarge." [V, forum] https://cancerchat.cancerresearchuk.org/f/pre-diagnosis-signs-symptoms/124697/suspected-melanoma
- A woman of 24 found her mole "in the corner of the photo", put three photos side by side, and was seen at once. Early melanoma. [V, her own account] https://www.curecancer.com.au/blog/the-c-word-what-its-like-to-receive-a-cancer-diagnosis-in-your-20s
- A skin doctor saw a friend's grandfather on Instagram, "looked back at some older pictures and it was clear it was growing", and sent him for care. [V, news story] https://aol.com/lifestyle/2018-05-07-how-an-innocent-instagram-photo-led-to-a-terrifying-skin-cancer-diagnosis-23428926.html
- **And it often fails.** The SkinLogs founder again: "I scrolled back through months of camera roll hoping a stray photo would tell me what my memory couldn't. Nothing did." [V]

**My own small count.** Of about 45 mole and melanoma threads and stories opened by script, about 5 mention going back to old photos. Of 11 or more threads on house cracks and hair, none did, until I found one on a voided insurance policy (below). The sample came from searches, so it is weak. [I]

### 4c. Money: "it was already there"

This is the clearest evidence of what happens in real life, because these are rulings, not opinions. I opened 54 UK Financial Ombudsman decisions that my searches brought up. I read five in full and the key parts of six more. The sample is what the search returned, not a random one. The year is the year of the date by which the customer had to answer.

| Decision | Older pictures | What happened |
|---|---|---|
| DRN-5942106, Admiral, 2026 [V, full] | Insurer used the 2021 for-sale photos of the garage | Crack was there before. Claim refused, customer lost |
| DRN-5001620, Ageas, 2025 [V, full] | Insurer used images of 2021 and 2022. "Not the clearest images" | Customer lost |
| DRN-3751118, Admiral, 2022 [V, part] | Insurer used online images of the roof going back over ten years | Customer lost |
| DRN-6070944, Aviva, 2026 [V, part] | Insurer used online images of July 2024 | Claim lost. £450 for poor service |
| DRN-5991562, Lloyds, 2026 [V, full] | Insurer used street images of 2009, 2014 and 2019 | **Customer won.** One picture with "a faint line" was not enough |
| DRN-4373044, esure, 2023 [V, part] | The other driver showed a three-year-old photo of his own dent | Customer held at fault |
| **DRN-4934852, Admiral, 2024 [V, full]** | **The customer brought a friend's photo from about four months before** | **Lost. Taken from too far away, zoomed-in version "isn't particularly clear", details could not be supplied, and an expert said it was probably altered** |
| DRN-5302506, Watford, 2025 [V, part] | The customer brought a dated photo from a month before | Lost. The damage could have come in between |
| DRN-3856171, QIC, 2023 [V, part] | Insurer asked for "pre-loss" photos. There were none | Customer won for other reasons |

Address form: `https://www.financial-ombudsman.org.uk/decision/DRN-<number>.pdf`

What I take from it [I]:
- The question "was it already there?" decides real money.
- Old pictures mostly helped the other side: 5 of the 6 times they brought them.
- In the two cases where the customer brought an old picture, it failed. The faults were distance, a gap in time and trust. **The product would meet all three.**

Two US cases point the same way. A Chicago owner says State Farm refused her collapsed porch because of a 2022 Google picture. She went back to pictures from 2018 and 2019 herself. State Farm would not discuss details. [V, her account in a news story] https://www.fox32chicago.com/news/chicago-homeowner-claims-insurer-used-google-images-deny-porch-collapse-claim In Connecticut a man answered a 2022 aerial picture with his own photo from three months before the storm. The insurer looked at it and said it showed damage too. [V]

In a UK forum thread an insurer voided a policy over an old crack. The family found the old sale photo. "You can barely see the bricks and certainly not any cracks." [V] https://forums.overclockers.co.uk/threads/insurance-policy-voided.18965048

**Deposits.** In the UK the landlord must prove the damage, so a missing check-in report already helps the tenant. One UK scheme wants photos dated and with something for scale. [V] https://mydeposits.co.uk/wp-content/uploads/2024/08/Using-photos-and-video-as-evidence-updated.pdf One US guide says "background photos from social media posts" can show an old condition. [V] No figures found.

**Hire cars.** The photos that matter are the ones taken on purpose at pick-up. You have no older ones of a car that is not yours. In two recent stories the customer had clear pick-up photos and was still charged until a journalist stepped in. [V] So this use does not fit.

**Pets.** The PDSA tells owners to photograph and measure a known lump every week. [V] Lumps sit under fur, so old photos will seldom show them. [I] I found no story of anyone dating a lump from old photos.

### 4d. How many people, how often

**A few people, a few times in a life.** I found no data that says otherwise. In a trial of 238 people at raised risk of melanoma, 51 (21%) saw a family doctor about a skin change in a year. That is a high-risk group. [V, read in full] For everybody else it is rarer. This fails the bar "useful to the vast majority" as a regular tool. It passes only as something you have at hand when the question comes up. [I]

---

## 5. Do old photographs hold the answer?

### Studies read in full

**Sawhney, Hutchinson and Lambert 2009** (https://pmc.ncbi.nlm.nih.gov/articles/PMC2988491/). The nearest study to this candidate. [V]
- Sample: 11 children with a cataract in one eye. Parents sent 3 to 19 photos each, 93 in all. One family's photos had burned.
- Result: photos dated the start in 9 of 11. In 5 of those 9 the cataract showed 0.5 to 22 months before anyone noticed. Only 43 of 93 photos (46%) showed the eye's red reflex well enough.
- Measured: what was in the pictures. It did not change how well the children saw.

**Munson and others 2019, CRADLE** (https://par.nsf.gov/servlets/purl/10183391). [V, main text]
- Sample: 52,982 face photos of 20 sick and 20 healthy children. About 1,325 photos per child.
- Result: the sign showed before diagnosis in 16 of 20 children, on average 484 days before.
- But at age two or under it also flagged 80% of healthy children at least once (specificity 20%).
- Measured: what was in the pictures. Not whether a child was treated sooner.
- The average pupil was about 29 dots across. A pupil is about the size of a 4 to 6 mm mole. So a parent's photos of a child's **face** do show a 5 mm mark. [I]

**Mittal, Sloan and Rabinstein 2012, Mayo Clinic** (https://pmc.ncbi.nlm.nih.gov/articles/PMC4544917/). [V] One patient, and the best single story I found.
- A woman of 56 had a stroke and one drooping eyelid. She and her husband "were not sure if her facial features were different than usual". Her driving licence photo was not clear enough.
- The doctors looked through eight Facebook pictures and found a recent close-up with no droop. So it was new. That led them to ask about her neck, and to a torn neck artery.
- It is "since when?" done by hand, and it changed the diagnosis.

**Webster 2017, Mole Mapper** (https://pmc.ncbi.nlm.nih.gov/articles/PMC5308198/). [V, all but the last page]
- 11,056 downloads, 2,069 people sharing data, 2,868 moles measured. **Only 291 moles (10.1%) were ever measured a second time.** This is behaviour.
- The average mole was 3.95 mm across, the middle one 3.56 mm.
- It backs the candidate's main point: people do not keep a mole diary. It also makes the size problem worse than my 5 mm sums below.

**Walter 2020, trial of a skin-checking app** (https://pmc.ncbi.nlm.nih.gov/articles/PMC7137684/). [V]
- 238 people at raised risk, half given an app with monthly prompts, for 12 months.
- No difference in doctor visits (ratio 0.96, range 0.56 to 1.66), in skin checking or in worry. The authors do not recommend it.
- Measured: visits from doctors' records, which is behaviour. They do not know how much the app was used.

**Freeman 2020, BMJ review of skin cancer apps** (https://pmc.ncbi.nlm.nih.gov/articles/PMC7190019/). [V]
- Nine studies, six apps. "Cannot be relied on to detect all cases of melanoma."
- **Up to 45% of pictures could not be judged at all, even when taken on purpose, mostly by clinicians.** Accidental pictures will be worse. [I]

### Abstracts only [R]

- **Acromegaly within one person, 2026** (https://doi.org/10.1093/ejendo/lvag189). 582 people took part. **Only 110 gave usable front-on photos and 69 had two dates.** In 76% of the patients the face moved the expected way over time. It shows both that faces work and that usable pairs are scarce, even among people asked for them. The publisher blocked the full text.
- Kocaman 2025 on acromegaly (https://doi.org/10.1210/clinem/dgaf477): photos from about 7.5 years before diagnosis already told patients from others.
- According to PubMed, case reports: old photos settled that wide pupils were there from birth and spared a nerve work-up (https://doi.org/10.3109/01658107.2014.894089). They showed that eyelid changes from eye drops were new (https://doi.org/10.1097/IOP.0b013e31817d81df). They dated small pupils to 10 and 5 years back (https://doi.org/10.3109/01658108909019506). They may show a facial melanoma that has faded (https://doi.org/10.1155/2016/5393404).

**Nearly all of this is faces and eyes.** I found no study of moles on the body, walls or cars in ordinary photo libraries.

---

## 6. Can it be built?

### What works

- An iPhone app can ask for the whole library. Queryable and Life Reel do. [V]
- Speed is fine. Queryable reads about 2,000 photos a minute on an iPhone 12 mini and searches 35,000 in 2.8 seconds. [V] https://mazzzystar.com/2022/12/29/Run-CLIP-on-iPhone-to-Search-Photos/ So 30,000 photos take about 15 minutes for the coarse pass. [I]
- Lining up a face is solved well enough for tiny apps to ship it. [V]

### What stands in the way

1. **The spot is too small.** In one 2025 study the best method for finding a small object in a big picture was right about half the time when the object filled 0.5% of the picture. It falls from there. [V] https://arxiv.org/abs/2503.07038 A 5 mm mole at 1.5 m on a 12-megapixel phone is about 9 dots wide, or 0.0007% of the picture. That is about 700 times smaller. [I] So you cannot search for the mole. You must find the arm, line it up, and look where the mole should be.
2. **Even perfect scans miss.** With full 3D body scans of ten people taken in a studio, one method matched 88% of clear skin spots it had detected in both scans, and 71% once missed spots were counted. [V for the summary and results] https://arxiv.org/abs/2105.00374 Holiday photos will do far worse. [I]
3. **Bedroom ceilings are plain.** A stain on a white ceiling has no landmarks near it. A 1 mm crack at 3 m is less than one dot. A 20 cm stain at 3 m is about 180 dots, so large stains are possible. A 5 cm dent at 4 m is about 34 dots. [I]
4. **The photos on the phone may be small copies.** With iCloud Photos, "Optimize Storage" is on by default and full pictures sit in iCloud. [V] https://support.apple.com/en-us/105061 The app must download each likely picture before it can look closely. [I]
5. **Android access.** Google Play allows full photo access only when it is the core of the app, with a declaration. [V] https://support.google.com/googleplay/android-developer/answer/14115180 This app has a fair case. [I] Google closed its cloud photo library to outside apps on 31 March 2025. [R, from this round's inventor notes] Photos that exist only in that cloud cannot be reached. [I]
6. **Trust.** The maker of Queryable writes that people feared a full scan of their album. It reached the top of paid tools in many countries, then fell to single-digit downloads a day. [V] https://mazzzystar.com/2024/07/21/Two-Years-of-an-AI-Photo-Album-Search-App/

### How often does an ordinary library hold the spot?

**No data exists that I could find.** This is the most important unknown. My stand-in: 56,478 public photos of people with marked joints (the COCO set), scaled to 12 megapixels. I worked out how wide a 5 mm mark would be on each part. [I, my own sums. It ignores clothes and which side faces the camera, so the truth is worse]

| Body part | Middle width | Photos where it is 10 dots or more | 20 dots or more |
|---|---|---|---|
| Face | 8 | 21% | 8% |
| Upper arm | 5 | 14% | 2% |
| Forearm | 5 | 11% | 1% |
| Trunk | 6 | 11% | 1% |
| Thigh | 4 | 3% | 0% |
| Shin | 5 | 3% | 0% |

The average library holds about 2,800 photos. [R] https://dazzle.ai/camera-roll-smartphone-photo-statistics/ If a few hundred show your face, some tens show a 5 mm mark well enough. For a mark on the back, bare and facing the camera, expect none to a handful. [I]

### How to test it on ten real libraries

1. Ten volunteers of different ages. Each names ten real spots: one on the face, hairline, forearm, back or leg, a wall mark, a ceiling stain, a car dent, a piece of furniture, a pet, and one free choice.
2. **First by hand.** The person looks for each spot for up to 20 minutes. Write down how many photos show it at 10 dots and at 20 dots, and the earliest date.
3. Then run the software on the same libraries. Count found, missed, and false "it was there".
4. **Decide before starting.** Go on only if half the spots of one kind have at least two clear sightings, from before the change was noticed. My guess: face and hairline pass, everything else fails. [I]

Step 2 needs no software. It could be done in a week and could end the idea.

### How I would build it [I]

- On the phone only. Nothing leaves it.
- A fast first pass finds photos with the right person, room or car, using faces, place, date and whole-picture likeness.
- Then line up the face or body with known points and cut out where the spot should be. For rooms, match corners, sockets and furniture.
- Show a dated strip with three honest states: **seen**, **in view but not seen**, **cannot tell**. Always show the original photo.
- Never say "it is fine". Never say "no change".
- Export the untouched original with its date, because the disputes above were lost on trust.

---

## 7. What a person would do with it on an ordinary day [I]

You wash your face and see a brown mark by your ear. You ask "since when?". A minute later you see: March 2024, in view, not there. August 2025, your sister's wedding, there and faint. Last month, darker. You show the strip to the doctor, who asked exactly that.

On most days you would not open it. That is the honest answer.

---

## 8. Harm and rules

**The main harm.** It says "it was already there in 2021" about a mole. The person relaxes. But a mole that was there can still have changed, and a blurred picture cannot show that. The opposite error, "it is new", sends people to the doctor for nothing. A dark dot five pixels wide can also be a shadow, a crumb or a fault of the file. [I]

**United States.** [V]
- The FDA lists as regulated: software that analyses "an image of a skin lesion using mathematical algorithms" and gives the user "an assessment of the risk of the lesion".
- It lists as not devices: software "specifically marketed to help patients document, show, or communicate to health care professionals regarding potential medical conditions". https://www.fda.gov/media/80958/download
- A strip of your own dated photos looks closer to the second. The moment it says "changed" or "not changed" about a mole, it moves towards the first. [I] Ask a lawyer.
- The Federal Trade Commission fined two mole apps, MelApp and Mole Detective, for claims they could not back. [R, as told in the BMJ review]

**Europe.** [V, read in full] https://pmc.ncbi.nlm.nih.gov/articles/PMC9299790/
- Following a disease counts as a medical purpose. Software that only documents stays in the lowest class.
- Software that gives information towards a diagnosis moves to class IIa or higher. Certification usually takes two to three years.

**A hair, wall or car version carries almost none of this.** [I]

**Privacy.** A tool that proves a date can also prove it against you. In an Idaho case a claimant's own image dates sank his roof claim. [V] https://propertycasualty360.com/fcs/2020/07/16/digital-pictures-tell-the-truth

---

## 9. Why has nobody done it?

In order of weight [I]:
1. **A good reason not to.** Usually nothing usable is found. Teams that tried a library by hand would see it fast.
2. **Not ready until lately.** Phones could not index a whole library until about 2022-23.
3. **Health firms want a new record.** It brings people back and it is safer in law. One hair app's slogan: "Today's photo is the baseline you can't take later." [V]
4. **Rare use.** Hard to sell something wanted three times in ten years.
5. A missed idea? Partly. IBM patented the watching version in 2020 and let it lapse.

**What is different now?** Phone models can index a library in minutes, line up faces and bodies, and take a question in words. Most phone owners now have years of photos. **What is not different:** the size of a mole in a holiday photo, small copies on the phone, and how rarely people need it.

---

## 10. The best argument against it

It will usually answer "I cannot tell". A spot that worries you is small, covered or on a part nobody photographs. My sums say that outside the face a mole is about five dots wide. The one founder who tried it for himself found nothing and built a diary. In the two rulings where a customer brought an old photo, it was too far away or not trusted. So the first time people try it, it fails, and they do not come back. If it is made braver so that it answers more often, it will one day tell someone that a melanoma "was already there". And if the easy cases work, Apple and Google hold the library, the full-size pictures and the assistant. They can add it as one more question to Siri or Ask Photos.

---

## 11. If it is kept, how to sharpen it

**One candidate or two?** Two. People (line up a face or body) and things (line up a room) share a slogan but almost no software.

**The sharp version: "Since when has my face looked like this?"** Hairline, eyelid droop, uneven pupils, a mark on the face. It finds every clear photo of you, lines them up, and shows only that feature in a dated strip. It is useful the same day and needs no record kept. It is honest about gaps. I found no app that does this one narrow thing. The nearest, Life Reel, Lapse and Facelapse, have the hard part built and make films instead. Any of them could add it in weeks. [I]

**Second best:** "They say it was already there". Large marks at home, for a deposit or an insurance claim, with a proper evidence export. Real money, but the evidence above says old photos help the other side more.

Do not lead with moles.

---

## 12. Scores

| | 1 to 10 | Why |
|---|---|---|
| New | 7 | Nothing found in a wide search. But assistants are close and untested, and the face half is nearly built |
| People would use it | 3 | Real question, asked rarely. Doing it by hand is an old habit of few |
| Can be built | 4 | About 6 for the face only. About 2 for a mole on the body |

---

## 13. What I could not find or open

- **Any figure for how often an ordinary library shows a given spot.** Nobody seems to have measured it.
- Any count of how often people ask "has this always been there?".
- Siri AI, Ask Photos and Gemini could not be tried by hand on a small spot. **Someone should do this first.** It takes ten minutes.
- GitHub issues for Immich and PhotoPrism, Reddit and Product Hunt.
- Full text: acromegaly 2026 and 2025, Hanrahan 1997, the 2004 mole photo trial, the European skin doctors' statement on apps (doi 10.1111/jdv.19521), a 2026 review of photo aids for skin checks (doi 10.1177/10901981261479324).
- The FTC's own notice on MelApp and Mole Detective.
- Xiaomi's gallery pages. One Honor page number led to an empty Huawei page.
- The last pages of the Mole Mapper paper and the extra material of the CRADLE paper.

About 95 sources were opened and logged in `reading-log.md`.
