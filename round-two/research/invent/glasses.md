# Seed: glasses with a camera, microphones, speakers and sometimes a small display

Researcher's notes, 26 December 2026. Every idea here is **glasses_only** unless a weaker form is named.
Tags: verified (I opened the source), reported (secondary source), inference (my reasoning).

## 1. The facts

- Meta's Device Access Toolkit 1.0 is a stable release, rolling out from 30 September 2026. It is for iPhone and Android apps and covers Ray-Ban Meta 1 and 2, Oakley Meta and Ray-Ban Display. New in 1.0: start an app by voice ("Hey Meta"), speech recognition, head movement and direction, wristband swipes, better photos. (verified, [Meta recap](https://developers.meta.com/blog/meta-connect-recap-ai-glasses/), [FAQ](https://developers.meta.com/wearables/faq/))
- Camera stream to the phone: at most 720x1280, 2 to 30 frames a second, dropping over Bluetooth. Still photos during a stream. Microphone 8 kHz mono, tuned to the wearer's own voice. Speakers take ordinary stereo sound. One session at a time; taking the glasses off or folding them stops it. (verified, [developer text](https://wearables.developer.meta.com/llms.txt?full=true), stored copy of 19 October 2026)
- Display: 600x600, on Ray-Ban Display only; it dims after 20 seconds and sleeps at 25. (verified, same)
- Web apps on the display model: position, direction, wrist movement. Camera and microphone for web apps are only now rolling out, and not for apps added by address. (verified, [VR.org, 21 December 2026](https://vr.org/articles/meta-ai-glasses-app-submissions-developer-verification-camera-2026))
- Until this month nothing could be published. Meta opened submissions on 10 December 2026, with identity checks from 9 December. The curated "Explore" list on the display model is for adults in six countries. Meta handles no payments. (verified, same)
- Android glasses: Google's Jetpack Projected lets a phone app use the glasses' camera, microphone, speakers and display; head tracking and place too. Announced as a developer preview, December 2025. (verified, [Android developers blog](https://developer.android.com/blog/posts/build-for-ai-glasses-with-the-android-xr-sdk-developer-preview-3-and-unlock-new-features-for-immersive-experiences.md)). First Samsung and Google glasses on sale 10 December 2026 (reported, newly-possible.md). I did not establish the present status of that kit.
- Owners: over 3 million camera or assistant glasses shipped in the third quarter of 2026, up 20%; Meta about 82% (reported, [Android Headlines](https://www.androidheadlines.com/2026/12/ai-smart-glasses-q3-2026-shipments-meta-share.html)). Meta and EssilorLuxottica sold 7 million in 2025 (reported, title of [UploadVR](https://uploadvr.com/meta-essilorluxottica-sold-7-million-smart-glasses-in-2025/)). So somewhere in the low tens of millions exist (inference): well under 1% of people.
- What developers have made: one index lists 693 code repositories for the display model by 9 November 2026. I read about 440 descriptions. They are assistants, video players, ports of old games, sport and travel panels, posture and step counters. (verified, [index](https://github.com/Javamomma/awesome-meta-ray-ban-display-apps))

What this means (inference): the camera cannot run all day for an outside app, but it can run for a sitting of perhaps half an hour. So good ideas are *sittings* (a chapter, a drawing, a game, a walk), not all-day watching. Fine sound (birds, instruments) cannot come through an 8 kHz microphone. Anything needing instant sound (a piano on the table) is ruled out by the delay over Bluetooth.

## 2. Ideas written down (from the ability)

1. **The paper book with a score.** You read any paper book; the glasses see which page you are on and play quiet sound and music that fits it.
2. **Eye and paper.** You draw what is in front of you; the glasses see both the thing and your paper, and say the one line that is off.
3. **You are standing in a painting.** On a walk it tells you, unasked, when the view matches a real painting, and which one.
4. **A fourth at the table.** The glasses see your own board game and play the missing players aloud.
5. **The walk that asks you names.** It asks you the name of a tree, bird or building you met last week, as you pass one again.
6. **Turn round.** One word when something is worth seeing behind or above you: rainbow, moonrise, space station.
7. **Riddles of your own street.** A riddle whose answer is something you pass daily; solved by looking at it.
8. **The film of your walk.** Music that follows what you see and how you move.
9. **Paintings you can hear.** Look at any painting, hear the scene.
10. **Did I already?** Ask whether you put the salt in.
11. **Counting hands.** It counts your knitting rows and notices the dropped stitch.
12. **Any pen is a smart pen.** What you write on any paper is kept as text.
13. **The secret assistant.** The glasses help you do a magic trick.
14. **Table piano.** Play on the table, hear a piano.
15. **I spy.** A voice plays I Spy with what you really see.
16. **What I looked at.** Five things you looked at longest today.
17. **Then and here.** The old photograph of this place, laid over it.
18. **The jigsaw eye.** It finds the piece.
19. **Slow looking.** Ten minutes with one thing, led by a voice that knows where you have not looked yet.

## 3. Searches on the best four

### The paper book with a score

- **It exists as an experiment.** The National Library Board of Singapore, with Snap, showed "Augmented Reading" in May 2025: Spectacles read the page of a printed book as it is turned, and play mood sounds, music and pictures. It was a beta, with public trials planned for later in 2025. (reported, [TrendWatching](https://www.trendwatching.com/innovations/national-library-of-singapore-pilots-enhanced-reading-with-snaps-spectacles)). I found no public release or numbers.
- **It exists for a publisher's own books.** Radioposter's "Paper-fi" (February and March 2026) follows your place in a printed book through a phone or smart glasses. Two titles, which it publishes itself. The piece is a paid one, so these are the company's claims. (reported, [Colossal](https://www.thisiscolossal.com/2026/03/radioposter-paper-fi-analog-books-synchronized-soundtracks/)). It holds a patent, US 12,561,111, "synchronizing audio content with printed media", which I could not open. (The owner is my inference from the same subject.)
- **The phone form is crowded and unused.** US ratings on 26 December 2026: BookScape 24 (January 2026), Moodreads 7 (April 2026), Bibliobeats 5, Aufera 2 (31 October 2026), BookSoul 1 (June 2026); Germany: Novelody 0 (28 October 2026). (verified, App Store.) None sees the page. They follow a chapter you tap, or guess from your reading speed.
- **The old form.** Booktrack (New Zealand, 2011, Peter Thiel among the investors) guessed your place in an e-book from your reading speed. It now sells audiobooks with music. (verified, [its site](https://www.booktrack.com/booktrack-ebook-shutdown), [Wikipedia](https://en.wikipedia.org/wiki/Booktrack)). The page address contains "ebook-shutdown", though its text does not mention an ending; that the e-book line was closed is my inference.
- **The proof that following the page matters.** Novel Effect listens to a grown-up reading a children's book aloud and adds sound at the right word: 10,018 US ratings since 2016 (verified, App Store). It works because it knows the exact word. Silent readers give no sound to follow.
- GitHub: "smart glasses book soundtrack", "book soundtrack page camera": nothing (verified). The index of 693 display projects: sheet music and e-readers, no paper book with sound (verified, from descriptions). Japanese and German searches found nothing on glasses.

### Eye and paper

- Wanting: Simply Draw, pencil lessons on real paper, has 879,129 US ratings since November 2022. (verified, App Store)
- Nearest on glasses: Simply shows a "Simply Draw Prototype for AI Glasses" that records a time-lapse of your drawing. No feedback is described. Its singing, piano and guitar lessons are offered on the glasses. (verified, [Simply](https://hellosimply.com/ai-glasses-from-meta))
- Nearest on phones: Sketchwise (Japan listing, 9 June 2026, 0 ratings) turns your photo of a subject into steps and guides corrections on paper; Graphite (6 November 2026, 0 ratings) marks photographed drawings; Grifoli (January 2026, 3 US ratings) gives feedback on uploads. (verified, App Store). All need a photo between strokes, and none watches a live subject.
- GitHub "smart glasses drawing coach": nothing. German web search: nothing.

### You are standing in a painting

- Phone, on request: ArtLens AI: Share Your View (Cleveland Museum of Art, September 2020) matches any uploaded photo to about 30,000 open works. No user figure. (verified, [museum](https://www.clevelandart.org/articles/artlens-ai-share-your-view)). Google's selfie-to-painting match of January 2018 was a craze (reported, [NPR](https://www.npr.org/sections/thetwo-way/2018/01/15/578151195/google-app-goes-viral-making-an-art-out-of-matching-faces-to-paintings), title only).
- Unasked, while walking, on glasses: nothing found in English, French or GitHub; the Japanese and French store searches failed.

### A fourth at the table

- Chess is done many times on glasses (ChessLens, chess coaches, an Othello adviser). A general player for any boxed game: Board Game Bot AI (February 2025, 0 US ratings) by its listing is a catalogue; Board Game Copilot (2023, 0 ratings) answers rules questions. (verified, App Store and GitHub)
- "The missing player" was already judged: falls.

### The walk that asks you names

- BloomEDU (September 2025, 3 US ratings) does it for wild flowers, by phone photo and later quiz. (verified, App Store). Lingo Specs does it for words on Snap's glasses (0 ratings). AiGet (2025, research) speaks unasked facts about what you see.

### Evidence on reading with music (it cuts both ways)

According to PubMed, a German study (PLOS ONE, [doi 10.1371/journal.pone.0280019](https://doi.org/10.1371/journal.pone.0280019)) found that people liked a story more, and felt deeper in it, when the mood of the music fitted the mood of the text. But 33 of its readers said they (rather) do not like music while reading, and only 7 were used to it. It also cites work showing that music can lower understanding. (verified, full text read by script, not every page). So the match matters, and most readers may still prefer quiet.

## 4. What survived, best first (all glasses_only)

1. **Eye and paper.** Never done, as far as I could find, in the live form. New 5, use 5, build 5.
   Against: a photograph sent to an assistant, or Sketchwise, gives most of the lesson; Simply has 879,129 ratings, a prototype on the glasses already, and could add this in a season. Many people who draw for calm do not want to be corrected.
   Weaker form: a phone on a stand sees the paper but not the subject from your eye. It works from a photo, not from life.
2. **You are standing in a painting.** Never done unasked; exists on request (ArtLens AI, 2020). New 6, use 4, build 7.
   Against: a trick that delights five times. Loose matches ("a tree, so Constable") would kill it, and good ones are rare on an ordinary street.
   Weaker form: a phone, run once over the photos you already have ("which of my pictures is nearly a painting?"). It loses the moment but needs no glasses, and it may be the better product.
3. **The paper book with a score.** Tried but failed. New 5, use 4, build 6.
   Against: most readers in the one study I read prefer silence, a playlist is free, and wearing a camera to read a novel is a lot of machinery.
   Weaker form: a phone on the table, a tap for each chapter. That is what the six unused apps are.

## 5. Dropped, with one line each

- A fourth at the table: chess is done; for other games the rules are the hard part, and "the missing player" was already judged to fall.
- The walk that asks you names: BloomEDU and Lingo Specs do the learning; glasses only save taking the phone out, and the camera cannot run all day.
- Turn round: needs no camera. Place, time and head direction are enough, so it belongs to earphones or a phone; star, satellite and Starlink pointers already exist on glasses.
- Riddles of your own street: charming, but it needs days of watching your street first, or a photo check that a phone does as well.
- The film of your walk: close to "music made by your own movement", already closed (0 to 5 ratings each).
- Paintings you can hear: a phone does it as well, and it needs a museum. Not searched.
- Did I already?: needs the camera on all day, which outside apps cannot have; the makers of glasses are after it themselves.
- Counting hands: only for people who knit; not searched.
- Any pen is a smart pen: a photograph of the finished page is good enough.
- The secret assistant for magic: few people, and it is one step from cheating.
- Table piano: the delay over Bluetooth ruins it (inference).
- I spy: a grown-up plays it twice; the glasses are not for small children.
- What I looked at: a record of your day with other people in it; earlier recorders of the day died.
- Then and here: old photographs laid over places exist many times on phones (from memory, not searched).
- The jigsaw eye: spoils the very pleasure.
- Slow looking: a recorded voice does nearly the same; knowing where the head points adds little.

## 6. Limits

- 25 web searches used. The search tool gave titles and addresses, not text. The shared page tool then refused every page, on four tries. Not opened: the library board's own release, Radioposter's release, its patent, the AiGet study (arXiv 2501.16240), YouTube's page on ambient music, the Goodreads poll on music while reading. The patent matters most: it may cover following a printed book by camera.
- Two store searches (Japan and France, for the painting idea) returned errors. Google Play was not searched. No app was run and no glasses were tried.
- That the camera cannot run all day for an outside app, and that the sound delay rules out a table piano, are my inferences.
