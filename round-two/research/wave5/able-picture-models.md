# What picture, video and depth models made possible, late 2024 to December 2026 (wave five)

Notes by the researcher, 27 December 2026. Tags: verified (V: I opened the source and it says so), reported (R: second hand), inference (I: my own reasoning).

## 1. The register, and how much of it I saw

- Hugging Face, the open register of published models, asked by program on 27 December 2026: the most liked 60 depth models, 100 image-to-3D, 100 image-to-video, 100 image-to-image, 50 cut-out models, 60 reading models. 470 rows; about 370 of them created since September 2024. All names and dates read; the model cards of 50 opened, 7 of them closed behind a sign-in (V).
- Google's release notes for its model interface (ai.google.dev, changelog), December 2026 back to autumn 2025: about 100 dated entries, every line on pictures and video read (V). The change log of the other large interface (platform.openai.com, changelog): picture and video lines read (V).
- ML Kit release history: about 70 packages with dates; hardly any of the picture packages has changed since August 2024, except text recognition (26 October 2026), document scanner (29 September 2025) and the on-device prompt with a picture (8 December 2026) (V).
- Apple's "Updates" pages for Vision, RealityKit, ARKit, widgets, Spotlight and the on-device model (V). The photo library page is empty for these years. Image Playground, VisionKit and Core Image pages: 404. Sessions of 2025 and 2026 are in the sister notes `able-apple-sound-camera.md`.
- arXiv: 12 questions about personal pictures, home films, phones and light since October 2024; about 100 titles read, 6 abstracts (V).
- Not opened: cards of the cut-out model of November 2025 and March 2026, of the leading open video model of July 2026 and of the open edit model of October 2026 (sign-in). Their existence and dates are verified, their abilities are reported.

## 2. The rows

Form: date | name | what a program can now do | where, and the limit. V unless marked.

One picture to depth or space
1. 2025-12 | SHARP | one photograph to a scene of small blobs "in less than a second", metric, nearby views only | licence "apple-amlr" (V); that it forbids products is from memory, not read
2. 2026-01 | SHARP converted for Apple chips | the same on a computer or phone | same licence
3. 2026-11 | Depth Pro 2 | metric depth "from an ordinary camera: a single photo, a whole video, or a live feed", smallest 24M parameters, 97 MB | research licence
4. 2024-10 | Depth Pro | first sharp metric depth from one picture without camera data | research licence
5. 2025-11 | Depth Anything 3, small and base | depth and camera position from any number of pictures | Apache licence on the card of the small one (V), base from memory: free to build on
6. 2026-08 | Marigold V2 | depth, normals, light from picture generators | GPU
7. 2026-12 | MoGe 3 | metric geometry from one picture | non-commercial
8. 2024-11 | RollingDepth; 2024-09 DepthCrafter; 2025 FlashDepth | steady depth for whole films, the last live | GPU
9. 2025-06 | Spatial scene from a flat picture inside an app (RealityKit image presentation) | any app shows the user's flat photo with depth | headset only (V, symbol page), so not on a phone
10. 2026-12 | Google's picture model of 8 December | "pixel-aligned maps for dense instance segmentation, metric depth, and 3D surface normals" from one picture | paid interface
11. 2026-06 | Fast stereo at live speed | depth from two lenses | commercial use allowed
12. 2025-02 | StableVirtualCamera; 2026-04 Lyra 2.0; 2026-04 HY-World 2.0 | walkable place from one picture | GPU
13. 2026-11 | Genie 4 | live steerable world with sound, seeded by "a 16:9 reference image" | about 0.10 dollars a second

Many pictures or film to space
14. 2025-03 | VGGT; 2025-07 with commercial licence | cameras and points from a handful of pictures in seconds
15. 2025-09 | MapAnything (Apache form) | the same, metric
16. 2026-04, 2026-11 | LingBot-Map 1 and 2 | space built while filming with an ordinary camera
17. 2026-11 | Grog3D | "one or more unposed images into a complete, optionally textured, scene mesh", four pictures of a room are enough
18. 2026-09 | Fire3D | one picture or casual film to separate objects in a room, within a minute
19. 2026-09 | Mira-Scene | one picture to an editable scene, thing by thing
20. 2026-06 | room panorama model for house portals | plan from panoramas

Things and bodies
21. 2024-12, 2025-12 | TRELLIS and TRELLIS.2 | one picture of a thing to a 3D thing
22. 2026-10 | Idol | the same "in under 2 seconds" on a home computer
23. 2026-12 | FLiTo | the same in 3.2 s on a laptop | licence not read
24. 2026-03 | AniGen | one picture to a 3D thing that can be moved, bones included
25. 2026-01, 2026-12 | ActionMesh 1 and 2 | a 3D thing copies the motion of a film
26. 2026-04 | InstantHMR | the full body in 3D from one picture in 4.6 ms on a phone of 2023 | non-commercial
27. 2025-07 | PartCrafter | things split into their parts
28. 2026-01 | ShapeR | true-size shape of each thing from a film
29. 2025-09, 2026-01 | clothes tried on from one picture (several) | also on the phone (2026-03 paper)

Cutting out and following
30. 2024-09 | SAM 2.1; 2024-10 for Apple chips | touch a thing, it is followed through the film
31. 2025-11 | SAM 3 | say a word and every such thing is cut out and followed (R) | also in the browser through Transformers.js
32. 2026-03 | SAM 3.1 | faster (R)
33. 2025-09 | EdgeTAM | following at live speed on a phone (R)
34. 2026-02 | Falcon Perception | small model, masks from a sentence
35. 2025-07 | SeC | follows a thing through scene changes
36. 2026-06 | tap to cut out any object, Apple | see sister notes, row 53
37. 2026-02 | CorridorKey | hair-fine cut-out from green cloth
38. 2026-12-08 | the same picture model, "Split an image into 3 to 6 full-canvas raster PNG layers in one call" | a photo becomes a stack of glass plates
39. 2026-12-08 | "Constrain edits to white regions of a binary PNG mask while keeping unmasked pixels unchanged" | one spot changed, the rest is truly your photo

Changing a picture
40. 2025-05 | FLUX Kontext | first open edit by sentence
41. 2025-08 to 2025-12 | Qwen Image Edit 1 to 2511 | the same, several pictures at once
42. 2026-01 | FLUX.2 klein 4B, 9B | edit in about a second on a home computer (R)
43. 2026-10 | FLUX.3 klein | newer (sign-in)
44. 2026-04-21 | the picture model of the other large interface; later versions with "markup-guided editing" and animated GIF
45. 2026-06 | Sun direction adapter | move the sun "to a specific elevation and rotation angle" | outdoors only
46. 2025-11 | light removed from a picture; 2025-10, 2025-12 light carried over from another
47. 2026-09 | HELIOS | light "based on GPS-derived solar angles", midnight to noon, continuous | streets, paper
48. 2025-10 onwards | the same scene from another angle (several adapters)
49. 2025-10 | two pictures fused with matching light
50. 2026-04, 2026-11 | PiD, Kandinsky SR 2.0 | enlarging to 4 times; Google's up to 8K
51. 2026-03 | ColorFLUX | colour for old photographs (paper)
52. 2026-05 | AlbumFill | missing part of your photo filled from your own album, not invented (paper)
53. 2024-12 | dark pictures cleaned with help of your own other photos (paper)
54. 2026-12 | a chosen frame of a live photo brought to cover quality (paper)

Film
55. 2025-02 | Wan 2.1; 2025-07 Wan 2.2 | open picture-to-film
56. 2026-01, 2026-07 | LTX-2, 2.5 | film with sound, open
57. 2026-08-27 | Google's film model | "Seamlessly extend existing videos", film "transitioning between two images"; 1.2 of 5 November up to 30 s
58. 2026-12 | Vidu S3 | "transforms a live camera feed or recorded video in real time", 1080p
59. 2025-12, 2026-05 | live portrait from one picture
60. 2026-08, 2026-12 | world steered by keys from a first frame (H3-World and others)
61. 2026-09-01 | agentic video understanding | long films searched with "up to 88% fewer tokens"
62. 2026-12-18 | long films sent through automatically | one hour of home film for cents (I)

Reading
63. 2025-06 | document reading with structure, Apple
64. 2026-10-26 | ML Kit text recognition renewed
65. 2026-10 | Indra | "reads 80+ languages, handwriting, and pages at any angle" on an ordinary processor, "not for photos"
66. 2026-11 | OCRia-nano | 32M parameters, on a processor
67. 2026-01 | GLM-OCR | formulas, tables
68. 2026-10 | LEGATO 2 | sheet music from a picture (sign-in; from the name and an earlier paper, R)
69. 2026-12 | Waraqa | old Arabic books in 24 MB, offline
70. 2025-06 | dirty lens noticed

Questions and live sight
71. 2026-06 | Apple's on-device model takes pictures, offline, free
72. 2026-12-08 | ML Kit prompt with picture 1.0; on-device yes-or-no decisions, embeddings (alpha)
73. 2026-12-16 | live talk while seeing the camera "1 FPS"
74. 2026-12-02 | "Proactive Video": speaks up by itself when it sees something
75. 2026-06 | physical things tracked in ordinary world tracking on the phone (Apple), a mug, a toy

76. 2026-05 | picture made from a film | hand over a film, get one still or poster that sums it up | paid interface
77. 2026-03 | film model of the other large interface: reusable characters, extension, 20 seconds | 0.70 dollars a second at 1080p
78. 2025-10 | Google's earlier film model: first and last picture given, up to three pictures as reference | paid

78 rows. Names of picture models are kept because they are the register; nothing here says which tool wrote these notes.

## 3. Ideas written before sieving

From 1 to 9, 38 (flat photo to depth or glass plates)
1. **Where I stood**: your photo hangs in the air in splinters, each at its true distance; move until they close up, and you are standing where the photographer stood.
2. Your holiday picture as a paper theatre with wings, moved by tilting.
3. Magic-eye pictures of the 1990s made from your own photos.
4. A ruler for pictures you already have: how wide is the gap in my kitchen, asked in the shop.
5. Fog rolls through an old photo and hides what is far away; blow it off.
6. The photo in which only one distance is lit, and your finger moves the distance.
From 12, 13, 14 to 20 (places)
7. Walk round the corner of your own street picture.
8. Four pictures of your old bedroom become the room.
9. What was behind you: the photo's own compass turned round, answered with real street pictures.
10. The set of your favourite series, rebuilt from the episodes, to walk through.
11. Your flat as a doll's house on the kitchen table.
12. Hide and seek with a mouse in your own scanned room.
From 21 to 29 (things and bodies)
13. Every toy your child ever held in a photo, back on a shelf in 3D.
14. Your cat, from one photo, walks along the edge of your computer screen.
15. **One run, eighteen years**: your child runs, each step from another year, cut where the poses match.
16. You stand like your father: the same pose found in two generations.
17. The growth line on the door frame, read from old photos nobody measured.
18. The dance of one wedding guest given to the teapot.
19. A snow globe with your garden in it.
From 30 to 37 (cutting out and following)
20. **The cat in your photo**: somewhere in one of your own old pictures sits your own cat, where it never was. Find it.
21. The life of the blue mug: first and last time it stood in the background.
22. Pairs: point at the heap of socks, or the drawer of boxes and lids, and what belongs together lights up in one colour.
23. School concert, but the frame follows only yours.
24. Everything red you ever photographed, as one wall.
25. The strangers who are in two of your photos.
26. One detail of an old photo each morning; the whole in the evening.
From 38 to 54 (changing)
27. **The picture that keeps your hours**: one photo of your own, dark at night, lit in the morning, wet when it rains.
28. The people in your wallpaper go to sleep at eleven.
29. The sun in an old photo moved to the hour at which your mother remembers it.
30. One thing in your own photo is wrong today.
31. Your photo aged as if it had been taken by your great-grandfather.
32. The missing corner filled from your own album.
33. Your room with everything put away, as a picture to work towards (near the standing cleaning game).
34. Snow in your street on the first of December.
35. The lights go on in the windows of your holiday village as evening falls where you are.
From 55 to 62 (film)
36. Your own ten seconds of sea, made endless for the television.
37. The sock puppet: what you hold up to the phone is an animal on the television and moves with your hand.
38. The mirror of 2004: you in the mirror, but as in your own old photos.
39. The shadow of your hand on the wall becomes a real dog.
40. The view from your window, live, in another century.
41. Every door you ever filmed opening, one after the other.
42. The hour of film nobody watched, searched for its one good minute.
From 63 to 70 (reading)
43. Point at the notes on the piano at your aunt's and hear them.
44. Every shopping list you ever photographed, read as a diary.
45. What the shop signs behind you say in your holiday pictures.
46. The crossword on paper that only tells you "so far right".
From 71 to 75 (live sight)
47. The mug that yawns when you look at it through the phone.
48. The clouds as the animal you say.
49. I spy, played by the room you are sitting in.
50. The train window with invisible riders jumping over the hedges.

50 ideas.

## 4. The sieve

- Judged before, or a near twin: 7, 8, 10 (home videos joined; walks), 21 (everything you own), 26 (B82), 30 (B64, and Puzzaic below), 32, 33 (cleaning game), 36 (B68), 40 (X12), 42 (X1, X37), 16 (B83).
- A large product or an assistant does it: 4, 9 (partly), 31, 34, 43, 45, 48; 23 by the cropping of film editors (from memory).
- One evening: 2, 3, 5, 6, 11, 13, 17, 18, 19, 24, 29, 35, 38, 39, 41, 44, 47.
- Glasses or a wall-sized screen needed to be good: 12, 50.
- Left: 1, 15, 20, 22, 27 with 28.

## 5. Trying to prove that the best exist

24 web searches (English, Japanese, German, Spanish), Apple's store search in the United States and Japan (refused about one request in three), store lookups by number in six countries, GitHub, arXiv. Google Play only through web searches.

**A. The picture that keeps your hours (27): falls.** Samsung's Weather wallpaper, called Photo ambient on older phones, does it with "your own photo from the Gallery app": "four time types (Morning, Noon, Evening, Night) combined with four weather types (Sunny, Rainy, Snowy, Fog)" (V through the page tool, Samsung UK support). It comes with the phone. Google's Pixel phones have weather effects on wallpapers too (R, 9to5Google, 20 May 2025, title and address). On the Mac, Equinox and Dynaper make such wallpapers from several pictures of your own, 0 US ratings each (V).
   The twist 28 falls too: My Little Den (22 December 2026, 0 ratings): "It sleeps at night, rests during the day"; "Choose three photos and AI can create your pet for the room" (V).

**B. The cat in your photo (20): the form was tried; the self-hiding form with your own cat was not found.**
- Hide N Find (6waves, iPhone, February 2013): you photographed something, marked and named the things in it yourself, and Facebook friends looked for them (V through the page tool, AOL/Games.com, 18 February 2013). The review two days later, "Creating our own hidden object scenes isn't as fun as it could have been", complains that the forced Facebook login "locks you into that with no freedom outside of your friends list", that many have few friends with iPhones, and of server errors, slow loading and crashes (V through the page tool). It is not found in Apple's store search today (V, one search). When and why it was closed: not found.
- Hidden Picture Game Maker (Android, Kenya, updated 12 September 2026, "50+" downloads): you place 44 stock objects by hand in your own photo to make a puzzle for others; a paid "Auto scatter" places changes by itself (V through the page tool). The nearest thing alive. No cat of yours, no light, no hiding behind things named.
- Puzzaic (June 2026, 0 ratings in US, UK, Germany, Japan; version of 26 December 2026): "Picture Detective": study your photo, then "a pet might turn purple, grow bigger, or suddenly appear twice" (V). A memory game with visible changes, all inside the same photo.
- VEO - I Spy Party Game (February 2026, 3 US ratings): a person marks the object, others look (V).
- WhichPic? (2019, 18 US ratings): find your photo among stock photos (V). Mein Wimmelbild (2019, 0 US ratings): stock figures (V). Spotted (2026, 30 or 42 votes): makes I-spy questions about what is in your photo (V through the page tool). Magic Hour: draws you into a new cartoon crowd, no play (V through the page tool).
- Would an assistant do it when asked? It would put the cat in if you hand it both pictures (I, not tried). It would not choose the picture without telling you, wait for your finger, or be there tomorrow. You would have ordered the surprise yourself.

**C. Where I stood (1): not found, on four searches, three store searches and one on GitHub.**
- Polysphere (2018): turn the splinters until the picture comes together. Ratings on 27 December 2026: US 607,010, UK 60,029, Japan 46,688, Germany 21,099 (V). Only its own drawings; no word of own photos in its text (V). Older kin: POLY ART 24,107, Poly4u 2,704, Love Poly 682 (US, V).
- Depthio (19 November 2026, 6 US ratings): your own photo "split into floating layers you can turn with your finger", with Depth Anything 3, "about 6 seconds per photo on iPhone 15 Pro" (V). The whole technique, without the game. So it can be built by one person on a phone, and somebody is one step away.
- Splat Frame (March 2026, 0): head-steered view of 3D scenes and own photos on a box (V).

**D. Pairs (22): little found, dropped.** Sock Finder (2014, 3 ratings) is a joke by its own words; Do These Match? (2017, 10) compares two colours (V). The chore is weekly but small, and black socks look alike to a camera as they do to you (I).

**E. One run, eighteen years (15): not found in one search, dropped.** Through The Ages (2024, 7 ratings) melts photos into one another (V). Needs many years of film of one person walking, and is watched once.

## 6. Evidence of wanting

For B:
- Find The Cat (29 July 2024): US 265,792 ratings at 4.94, Japan 72,894, UK 29,337, Brazil 22,081, Germany 9,088. Find The Cat 2 (10 February 2026): US 84,436, UK 7,334, Japan 6,525. Bright Objects (2021): US 115,828 (V, store lookups, 27 December 2026). Looking for a hidden cat is one of the most played small games of these two years. Shows the game, not the wish for one's own pictures. Ratings are prompted and the games are advertised (I).
- I read by program 1,500 US reviews, the 500 "most helpful" of each of these three games: about one in seven speaks of relaxing, calm or stress (72, 80, 58), 79 of playing daily or nightly. **Not one asks for their own photos or their own cat** (V for the word search; a wish in other words would be missed).
- "Over 1 million copies sold: Where Are You?" (Wonderbly's page): a book in which a child looks for a drawing of itself (V for the claim, seller's own; how the child is drawn R). At least three other sellers have personalised search-and-find books, one titled "from your photo" (R, search titles). People pay to be the one who is hidden.
- By hand: Find Momo, a man who photographs his dog hiding, at least four books, marked "Best Seller" by the publisher, who says the dog "created an internet sensation by playing hide-and-seek" (V through the page tool; no number).
- A photo of a hidden cat, 7 June 2020: "over 230k likes and 53k retweets" (V through the page tool, Upworthy). Fox and CBS carried similar photos (R).
Against B, and heavy:
- Games made of one's own photos exist and hardly anyone rates them: Photo Jigsaw (May 2026, a free puzzle every day from this date in your past, 7 US ratings), Puzzaic (0), WhereWas (2025, 2), Another Match Game (2025, 1), Puzzle From Photo (2016, 147) (V). They are new, unadvertised or both, but the direction is plain.

For C: the ratings of Polysphere; the same weight of own-photo games against it. Nobody was found asking for it.

## 7. Can an outside developer do it

- Cutting out your own cat from any photo: Apple's `GenerateForegroundInstanceMaskRequest`, "generates an instance mask of noticeable objects to separate from the background", phone 18 and later, also Mac, television, watch 27 (V, symbol page).
- Where can a cat sit, how big, and what hides it: depth from Depth Anything 3 small, Apache licence (V); it runs on a phone in seconds (V, Depthio's text).
- Making it belong: "Hard mask-based editing restricts edits to the white region of a binary PNG mask while keeping unmasked black pixels preserved" (V, Google's image guide). So the rest stays truly your photo. "0.0336 per image" at 1K, 0.0504 at 2K, in dollars, half by batch overnight (V, price page). Limits: paid tier only, preview address, and "All generated images include a SynthID watermark" (V).
- That a cat hidden so is hard but fair to find, and never horrible to see, was NOT tried by the researcher. It is the first thing to test.
- Photo library: with the user's permission; the phone offers a choice of selected photos (from memory).

## 8. The candidates

**1. The cat in your photo (tried but failed).** Each day one of your own old pictures opens, a kitchen, a beach, a wedding table, and your own cat, or dog, or child, or your grandfather in his hat, is hidden in it, half behind the chair, in the right light and at the right size. You look until you find it, and so you look at your own picture longer than you ever have.
   Best argument against: the big hidden-cat games win by being endless, pretty and loud with advertising, and every game made of people's own photos so far has a handful of players. And for some a dead dog in a new picture is a shock, not a game.
   Scores: something real is different 6, use 4, build 8.

**2. Where I stood (never done).** Your photo is broken into splinters that hang at their true distances. You drift through them until, from one single spot, they close into the picture, and that spot is where the photographer stood. You do not know which picture it is until it closes.
   Best argument against: a pretty effect with one trick; Polysphere's drawings are made to be solved and an ordinary snapshot of three people on a sofa is flat; Depthio could add it in a week.
   Scores: new 6, use 3, build 7.

Both are small daily pleasures, not needs. Neither has been asked for by anybody I could find.

## 9. Better ideas dropped

The picture that keeps your hours (Samsung has it); the wallpaper people who sleep at night (My Little Den, five days old); one run, eighteen years (watched once); pairs of socks and lids (small chore, unreliable); what was behind you (one evening); the sock puppet live on television (one evening, costs money by the second); your own sea made endless (B68, loop makers); the ruler for old pictures (about right is not good enough for a gap, I); the growth line from old photos (parents only); strangers in two of your photos (almost never happens, I).

## 10. New facts for others

- Genie 4 is open to developers since 19 November 2026: a walkable place from one picture, about 0.10 dollars a second (V). "Step into your photo" is now a matter of price, not of invention.
- A program can now change one spot of a real photo and leave every other pixel alone (8 December 2026, V). Any idea that failed because "the whole picture gets repainted" may be looked at again.
- Samsung's wallpaper of your own photo with the hour and the weather (A above) also closes most wallpaper ideas of the earlier waves.

## 11. Not opened or not done

AOL's second address of the review (first try failed, second worked); Apple's store search in Germany; Google Play's own search; the reviews of Polysphere; the pages of seven closed model cards; whether Hide N Find had players; no picture was made and no person asked.
