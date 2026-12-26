# Accidental old master: existence check, the small and the far

The researcher's own notes, 2026-12-26. Tags: (verified) opened the source; (reported) secondary; (inference) own reasoning.

## Log
- GitHub repository search and Apple's public search address used directly. GitHub signed-in search was not available.
- Art Like This (Apple 6761338912; first 2026-06-05, latest 1.1.1 2026-11-23): 3 US ratings, 0 GB, 0 DE, 0 JP. Description: "Choose any photo or file from your world", has a results widget, albums, Apple TV. Nothing about choosing photos from the library by itself. (verified, Apple store data 2026-12-26)
- Photos Like This (6801647763; 2026-09-09, latest 2026-11-23): 1 US, 0 GB/DE/JP. It already searches the whole personal library for photos "like" a selected image, including "the classic photos and art starting points we've built into the app". So: start from a painting, get the owner's own photos like it. One tap and one painting at a time. This is the reverse direction, very near. (verified)
- Cullour (6753363343; 2025-10-28, never updated after 2025-10-29): 2 US ratings, 0 GB/DE/JP. Scans the whole library on the phone and scores light and composition. No art. (verified)
- GitHub: accidental-renaissance-thesis (2026-03 to 2026-06, 0 stars): 1,661 images of r/AccidentalRenaissance against about 6,900 paintings; a study, not a product. (verified, README)
- GitHub: Art-Doppelganger-AWS / Art Twin (2026-10, 0 stars): one selfie, face only, Met portraits. You-are (2026-12-12, 0 stars): one upload. AIC-Photo-Match (2020): one upload, dominant colour. mood_mirror (2018): emotion, dead by its own README. (verified, READMEs)
- Art Around You (Monash University, NeurIPS 2018 workshop): phone camera live at 15 frames a second, matching the surroundings to 72,000 archive photographs, search under 50 ms on an iPhone X. "Driving the desire to try the application in different environments and point the camera outwards." So matching what is in front of you, continuously, on a phone, was working in 2018; it matched to photographs, and showed the nearest always, without judging when to speak. No users reported. (verified, paper read in full)
- Lumea (6831430018; 2026-12-03): 44,000 open works from 7 museums, a painting a day on the lock screen; 0 US ratings. No own photos. gaze (2026-08-20), artscan (1,329 US ratings), Art Scan (128 US): identify a real artwork, not lookalikes. (verified, Apple store data)
- The shared page-opening tool refused (budget used up) several times. Pages not opened are listed at the end.
- Apple searches in Korean, German and Spanish gave nothing; Chinese gave nothing relevant; two Japanese searches were refused. GitHub searches in Chinese, Japanese, Korean, German, Spanish: 0 repositories. GitHub's search reads only name, description and topics, so this is weak evidence. (verified)
- ArtButSports (github.com/ArjunSahlot/ArtButSports, created 2026-05-20, 0 stars; working notes run to late August 2026 or later): a tested machine for pairing one sports photograph with public-domain artwork, named after the well-known hand-made account. "Not an app or server." Search by picture likeness and by a written brief, then a tournament judged by a large online model. Blind human ratings: across waves, about 0.9 to 1.5 of the first three offered works are rated good; the works offered are ten. Pose extraction is no longer used in serving; a much wider list "cost more and did not improve the human result". Research cost so far $15.39 of a $25.50 ceiling. (verified, README and AGENTS.md)
  Consequence: the matcher that the idea needs has been built, but it needed a costly online judge, for sports photos that are dramatic to begin with. It is evidence against "several hundred thousand works alone make the match startling". (inference)
- Ashland News, 2026-10-12: "A user selects a photograph", then Photos Like This "searches the user's photo library for visually similar images". Both apps free, announced 2026-10-05, no user numbers. This answers the judges' question for Art Like This: the person chooses the photo. (verified)
- Google Arts & Culture (Apple 1050970557; 2015-12-01 to 2026-12-14): ratings US 133,480, GB 6,258, DE 3,221, JP 3,523, FR 6,772. Its store text today: "Art Selfie - Discover portraits that look like you"; "Color Palette - Find art by using the colors of your photo"; "Art Transfer - Take a photo and transform it with classic artworks". Nothing about looking through a library. Pet Portraits is not named in the Apple text. (verified, Apple store data)

## What could not be opened
The shared page tool refused nearly all requests; only the Ashland News page came through. Not opened: Tate press release and the Smithsonian and Museums Association pieces on Recognition (2016); Google's post on its new Arts & Culture app; TechCrunch on Google's assistant managing a photo library (2026-09-04); Apple's 2026 developer session on image understanding; Wikipedia on ArtButMakeItSports. The maker's own press page (artauthority.museum) failed at its site. Apple store data, GitHub READMEs, Hacker News search and the Monash paper were fetched directly from their public addresses, not through that tool.

## Known only from search results (titles, not text)
- Recognition, Tate Britain, IK Prize 2016: Smithsonian's headline is "New Project Pairs Modern News Photos with Old Masters"; Vice and Fast Company covered it as a neural net that "curates". It is a machine that paired a stream of photographs with paintings by itself, ten years ago, with news photos and not private ones. How it matched, and visitor numbers: not checked. (reported, headlines)
- Glasses: two headlines from 2026 say that apps made with Meta's glasses toolkit still cannot be published to the public (vr.org; mixed-news.com). If so, only the maker can ship the glasses form widely today. (reported, headlines only)
- China: Alipay had a "world-famous painting face" match (SocialBeta), and a "painting match" went round in 2018. Face from one selfie. Baidu's photo cloud added "famous painting filters". (reported, headlines)
- Japan: one writer's experiment on Qiita finds famous paintings like one's own drawing across four museums. One picture at a time. (reported, headline)

## Evidence of wanting
- r/AccidentalRenaissance exists and a 2026 thesis collected 1,661 images from it (verified, README); listicles of these pictures keep appearing (reported, headlines). Member count: searched, not found.
- ArtButMakeItSports pairs sports photos with paintings by hand and is covered by Sports Illustrated, the Philadelphia Inquirer and others (reported, headlines). Follower count not opened.
- In 2020 the Getty and others asked people to recreate paintings at home, widely covered (reported, headlines).
- Google Arts & Culture's selfie match went viral in January 2018 (reported, NPR headline).
- All of this is watching others' best pairs, or posing on purpose, or one's own face once. I found nobody asking for their own library to be searched, and nobody paying. Art Like This is free and has 3 US ratings after six months. (inference from verified counts)

## Verdict: part only
No product, prototype or repository found that goes through a private library by itself and picks the photos that look like paintings. Google Arts & Culture has many users and does part: one face, or the colours of one photo. Missing: choosing the photo, the whole library, pose and light as the test, and the morning pair. The nearest real threat is Photos Like This with Art Like This (same maker, 2026): both searches exist, on both sides of the pair, with widgets; the only missing piece is a loop that runs one over the other and keeps the best. The maker could add it in an update. (inference)
Glasses form: Art Around You (2018) showed continuous live matching from a phone camera; nobody found who speaks unasked.
Sureness that the exact thing is unknown: 7 of 10. Weak spots: Google Play, Product Hunt and Chinese mini-programs could be reached only through general search; several Apple searches were refused.

## The size claim
The best test found is ArtButSports: ten works offered per photo, and only about 0.9 to 1.5 of the first three rated good, with a costly online judge and dramatic sports photos (verified). Its author reports that a wider list did not improve the human result (verified). But that measures every photo; the idea may keep the best thirty of 10,000, which nobody found has measured. (inference)

## Strongest honest form
A one-time event, not a daily habit: "the thirty paintings hidden in your camera roll", found on the phone, each pair shown side by side, ready to send to the person in it. A morning pair for a month, then a new one only when a new photo earns it. It should be sold as delight, not as use. It stands only if a trial on a few real libraries shows that the best thirty make strangers laugh or gasp, by pose and light and not by subject. The glasses form should be dropped or kept as a later extra.
