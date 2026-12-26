# Inventor's notes: everything that became possible for outside developers in 2025 and 2026

Written by the researcher, 26 December 2026. Tags: **verified** (source opened), **reported** (a secondary source or a search excerpt says so), **inference** (own reasoning).

## 1. Table of new abilities

| Ability | Where | Tag and source |
|---|---|---|
| MusicUnderstanding: an app can get rhythm, pace, loudness, key and instrument activity of a recording, on the device | iOS, iPadOS, macOS 27 family (June 2026) | verified, Apple "Updates" page, https://developer.apple.com/documentation/updates.md |
| Foundation Models takes pictures as well as text; one interface to the model on the device, Apple's private cloud model and outside models | 27 releases | verified, same page |
| Core AI: bring your own model, tuned for Apple chips | 27 releases | verified, same page |
| Now Playing sessions, playback on Lock Screen, watch and car from a single framework | 27 releases | verified, same page |
| Media Device extension: any app can stream to other makers' devices from the system button | 27 releases | verified, same page |
| Media Intents: "play ..." by voice arrives in any player app as a typed request | 27 releases | verified, same page |
| Tap to Share between two iPhones (Proximity Reader) | iOS 27 | verified, same page |
| PencilKit reads handwriting and gives strokes one by one for animation | 27 releases | verified, same page |
| Workout zones for heart rate and cycling power readable | 27 releases | verified, same page |
| iPhone quick switch: one person, two iPhones in turn | iOS 27 | verified, same page |
| Handoff: start on one Android device, go on at another, any app | Android 17 (June 2026) | verified, https://developer.android.com/about/versions/17/features |
| UWB downlink positioning: a phone finds its place among fixed anchors | Android 17 | verified, same page |
| Exact alarm with a callback, so that a sleeping phone can wake an app to the second | Android 17 | verified, same page |
| Contacts picker, limited to the people chosen; assistant sound has its own volume; coloured live updates | Android 17 | verified, same page |

The Android list is thin for pleasures: mostly privacy, repair and plumbing (inference from the page).

## 2. Ideas, first round (inference: none was searched when written down)

1. **Accidental old master.** Overnight the phone goes through your whole photo library, on the device, and finds the ordinary snaps that by accident are composed, lit or posed like a real painting. In the morning you get one pair, side by side.
2. **The pen comes back.** Photograph an old letter, a recipe card, a signature: the pen writes it again, stroke after stroke, at the speed of a hand.
3. **The timer you can hear.** Ask for nine minutes and get nine minutes of music made for exactly that length: calm, middle, a last-minute climb, and the final chord at zero. You know how long is left without looking.
4. **The tune in what she said.** One sentence of a loved person's voice from your own videos, and a piano finds the melody that was in the speaking and plays under it.
5. **The song that lands at seven.** The alarm starts quietly before your time so that the best bar of the song falls on the minute.
6. **Creature in the cloud.** Point at a cloud, a stain or bark: the phone draws the animal it sees there, in three lines.
7. **Fireworks for your song.** Any song you own becomes a firework show on the television.
8. **What are they saying?** Lips read in silent home films.
9. **Commentator for the chores.** A phone on the shelf calls your washing-up like a cup final.
10. **I spy for one.** The phone plays I spy with what is really in front of you in the queue.
11. **Guess where, guess when, from your own photos.** One of your own old pictures a day.
12. **Break the page.** Smash, flood or burn any web page as if it were made of real stuff.
13. **Awake in another town.** The alarm is the live sound of a place where it is now getting light.
14. **Your sentence, first said in 1843.** You write a feeling; it finds a real diary line by somebody who felt it before.
15. **The photo that rhymes.** Two of your own pictures, years apart, same gesture, same light.
16. **Everything restyled.** Any film or game seen as watercolour or 1940s black and white, live.
17. **The song's landscape.** Verses, chorus and solo as hills ahead on the lock screen, so that you see the good bit coming.
18. **The diary that answers in ink.** Write on the tablet, the ink sinks in, an answer writes itself.

## 3. The hard search (four ideas)

**1. Accidental old master.**
- Google Arts and Culture's selfie match (January 2018) topped the app stores; it matched one selfie to a portrait. Reported (NPR, TechSpot titles).
- ArtLens AI, Cleveland Museum of Art, September 2020: one uploaded photo, nearest of about 30,000 open works. No user figures. Verified, https://www.clevelandart.org/articles/artlens-ai-share-your-view
- **Closest: Art Like This** (June 2026; US 3 ratings, UK, Germany, Japan 0) and **Photos Like This** (September 2026; US 1, others 0), both by the Art Authority Museum, both updated 23 November 2026. You choose one photo; it shows art like it. Has a widget, Apple TV, albums. Verified, store records of 26 December 2026. Neither description says that it goes through the library by itself and picks which of your photos look like art. (inference from the full text of both)
- Chinese search: only the Google selfie match and art catalogues. GitHub "accidental renaissance": 3 repositories, 0 stars. App Store search in Japanese and German gave nothing, then the store refused further searches: those two are weak checks.
- Not found: the reversal, where the machine looks through everything and hands you the few that hit.

**2. The pen comes back.**
- The ability exists: InkSight (Google research, code released October 2024, 1,033 stars) turns a photo of handwriting into pen strokes; 87% of the outputs of the largest model rated good or with small errors. Verified, https://research.google/blog/a-return-to-hand-written-notes-by-learning-to-read-write/ The page names no product.
- Near: Longhand (November 2025, 1 US rating) replays NEW handwriting that you draw. DrawTextPath and many video editors write out typed fonts. ScriptMotion on Product Hunt could not be opened. Searches in English and Japanese found no app that takes an old paper letter and writes it again.
- Wanting: jewellery, tattoos and embroidery made from a dead relative's handwriting is an established trade. Reported (Scripps News, What's Your Grief, Etsy shops in search results). No number found.

**3. The timer you can hear.** Exists.
- **Lickety Split** (since August 2011, still updated 2 November 2026, 30 US ratings): "classical music, which plays for as long as the task should take and speeds up as time runs out". For children. Verified, store record.
- Music Timer: Perfect Song Time (May 2026, 1 US rating) picks songs that fit the time. IntervalBeats 3 ratings, TickTune 104. Mubert offers tracks of an exact length (reported).
- Fifteen years, a good app and 30 ratings: this is weak wanting, not a missing ability. Alarms of iOS 26 for outside apps make it reliable but do not change the wanting.

**4. The tune in what she said.**
- Songify (Smule, July 2011) reached number 1 of the free apps on Apple's store. It bends the voice to fit a ready-made backing track. Verified, https://techcrunch.com/2012/05/15/smule-finally-makes-their-android-debut-with-the-auto-tuning-songify-app/
- People watch musicians do it by hand: Charles Cornell, The Kiffness, MonoNeon. Reported (Classic FM, HuffPost, WFMT, Know Your Meme titles).
- Research and hobby tools: Musical Speech (2020 demonstration, Dalhousie), talking piano (Devpost). Reported. Life Melody (June 2024) 0 ratings, verified. Suno and others add a backing to an uploaded voice (reported); whether they follow the tune of plain speech was not found.

### Later additions to the search
- Google Arts and Culture was the number 1 free app for days in January 2018 because of the portrait match. Verified, https://www.npr.org/sections/thetwo-way/2018/01/15/578151195/google-app-goes-viral-making-an-art-out-of-matching-faces-to-paintings Google also did it for pets in 2020 (reported, My Modern Met title).
- DailyArt, one painting a day: 37,914 US ratings, 4.8. Verified, store record. One picture a day is a habit people keep.
- Accidental Renaissance on Reddit: picture lists from it have been printed since at least 2020 and Domus wrote in January 2026 that it is spreading again. Verified that Domus gives no member number; I found none elsewhere.
- Third search, "scans your library, which of your photos look like paintings": nothing. A last App Store search for "accidental renaissance" returned zero apps.
- ScriptMotion animates typed text, not photographed writing. Verified, https://www.producthunt.com/p/scriptmotion/scriptmotion
- Speech and piano by hand: a Cardi B arrangement by Charles Cornell got about 158,300 likes and 17,900 shares in a day on TikTok; "Pepe Silvia with drums" 1.9 million views in two years. The page names no app that does it. Verified, https://knowyourmeme.com/memes/musical-parodies-of-speech
- **Bad news for idea 4:** Suno's release notes: "Upload a video and score it directly in Studio" (21 December 2026), shared voice memos on the iPhone (4 June 2026), a speech with its own soundtrack (1 October 2026). Verified, https://suno.com/release-notes No note says that the music follows the tune in the speaking.

### More new abilities
| Ability | Where | Tag and source |
|---|---|---|
| A language model that runs inside the browser is in the stable version for pages; page elements can be drawn inside 3D scenes | Chrome, 2026 | verified, https://developer.chrome.com/blog/chrome-at-io26.md |
| Video while parked, new interface parts and Siri changes in CarPlay | iOS 27 | reported (MacRumors, 9to5Mac titles); see dev-car.md |
| Alarms that outside apps can ring through silent mode | iOS 26 (AlarmKit) | recalled, not opened by me |

Not opened because the shared page allowance ran out: Apple's WWDC26 guides for iOS and watchOS, the forum answer on whether MusicUnderstanding may read streamed songs, the Android 17 blog post, tvOS, Wear OS, Windows and macOS notes. The table is therefore incomplete.

## 4. What I learned
The 2026 releases contain few new senses. What is new for an ordinary person is that heavy looking and listening is now free, private and possible for a whole library at once. The older products all asked the person to choose one photo. With one photo the best match among 30,000 works is usually ordinary. With 10,000 photos against several hundred thousand works there are billions of pairs, and the best thirty of those can be startling. (inference; not tested)

## 5. Handed back
1. **Accidental old master** (never done in this form; the one-photo form exists, almost unused). New 6, use 6, build 8.
   Against: Art Like This needs one update to do it. Matches by subject are dull (a dog beside a dog); striking matches of pose and light are the hard part. It may be one wonderful evening and then nothing, as with the selfie match. A photo service with every picture already in it could ship it in a season.
2. **The tune in what she said** (tried but failed: Songify). New 5, use 5, build 6.
   Against: Suno can score a video since 21 December 2026 and is one step away. Noisy home clips have poor pitch. Charm fades after five clips. With a dead person's voice it can feel wrong.
3. **The pen comes back** (never done as a product; research code exists). New 6, use 4, build 6.
   Against: few people have many handwritten papers, and once seen it is seen. Stroke order is guessed, so it is not truly how she wrote. It is one feature of a keepsake shop rather than an app one opens weekly.

## 6. Every other idea, and why it was dropped
- 3 Timer you can hear: exists since 2011 (Lickety Split), 30 ratings; nothing real is different.
- 5 Song that lands at seven: tiny gain, half asleep nobody notices; streamed songs may not be open to analysis (not checked).
- 6 Creature in the cloud: an assistant that edits pictures does it when asked (inference).
- 7 Fireworks for your song: music visualisers are an old crowded field; the television gets no access to other apps' sound (inference).
- 8 Lips read in silent films: needs old film, which few hold; from memory a lip-reading site already exists.
- 9 Commentator for the chores: a joke that is funny once.
- 10 I spy for one: any assistant with a camera plays it when asked.
- 11 Guess where and when from your own photos: from memory several small copies exist; not searched.
- 12 Break the page: old toy, still a toy; the browser ability is new but not the wish.
- 13 Awake in another town: live-sound maps and radio alarms exist (Locus Sonus, Radio Garden, from memory).
- 14 First said in 1843: an assistant does it when asked, though it may invent the quotation.
- 15 The photo that rhymes: Photos Like This does it from a chosen photo; best kept as a second page of idea 1.
- 16 Everything restyled: shipped by video model companies in 2025 (from memory).
- 17 The song's landscape: part of the listening guide already judged.
- 18 Diary that answers in ink: made several times for tablets as a fan toy (from memory).
