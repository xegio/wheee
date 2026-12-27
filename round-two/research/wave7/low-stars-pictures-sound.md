# Wave 7: low-star reviews and old requests, apps for pictures and sound

The researcher's notes. Tags: [v] verified (opened the source, it says so), [r] reported, [i] inference.

## The source and how it opened

- 27 Dec 2026: Apple's public review feed (`itunes.apple.com/<country>/rss/customerreviews/.../sortby=mosthelpful/json`) answers from this machine, 50 rows a page, 10 pages at most per app, country and order. It is patchy: many country and app pairs return an empty feed. [v]
- Google Play's public app pages answer too and carry about twenty "featured" reviews each, with the number of people who marked the review helpful, the date and the stars. A different set comes for each language. Google's robots file forbids its inner review interface and its store search, so neither was used. [v]
- Refused or left alone: Apple's store search (403 for nearly every request on the day); GitHub repositories holding review collections (the session may not read them); archived pages of dead apps (Wayback Machine: 429, then no connection), so Google Play Music, Google Podcasts, Vine, Rdio and Songza could not be read; a 237 MB open review collection (over the size limit). The shared page reader was out of budget most of the time. [v]

## What was looked at

- Rows held by the source: unknown and very large (the biggest of these apps have tens of millions of ratings each). Rows collected: **8,445 distinct reviews** of about 95 apps, 27 December 2026: 6,723 from Google Play (English, German, French, Spanish, Portuguese, Italian, Japanese) and 1,722 from Apple (Britain, Germany, France, Japan). 3,895 have one or two stars, 1,127 have three. Dates run from November 2008 to December 2026, but 3,285 are from 2026. [v]
- How it was sieved: a script dropped short reviews and kept those with words of wishing, missing, asking or losing in each language. The researcher read about 1,900 of the kept rows in cut form (300 to 400 characters each), and searched all 8,445 by theme. The Portuguese, Italian, Spanish and Japanese rows were read mainly above 15 helpful votes. [v]
- What the counts mean: "+N" is the number of people who marked the whole review helpful. It is not a count of people who share the one wish quoted. The stores choose which reviews to show, and new ones are favoured. [v for the first part, i for the last]
- The main finding: most of the source is advertising, prices, faults, casting, and changed screens. New wishes are rare: perhaps one row in fifteen. [i]

## Rows that pass the sieve

Address of a Google row: `https://play.google.com/store/apps/details?id=<app>&hl=<language>`. Address of an Apple row: the feed above with the country and the number of the app. All rows [v] as reviews seen; the gist is the researcher's.

### Old prints and the photo library
1. PhotoScan (com.google.android.apps.photos.scanner), fr, Jun 2021, +2,077: a pity you cannot set the date the picture was taken instead of the date of the scan
2. PhotoScan, fr, Nov 2019, +1,657: no way to date the picture or add facts to it
3. PhotoScan, it, Sep 2020, +846: "a rather curious" wish: choose the date, since prints are often dated
4. PhotoScan, de, Jun 2020, +610: date and place cannot be entered before the pictures
5. PhotoScan, de, Jul 2021, +315: pictures many years old, and neither date nor place can be changed afterwards
6. PhotoScan, en, May 2020, +127: let the date be that of the original
7. PhotoScan, de, Apr 2019, +110: what use is a photo of 1984 that says 2016?
8. PhotoScan, gb (Apple), Oct 2018, +4: notes stand on the backs; let me flip the digital photo and write there
9. PhotoScan, gb (Apple), Feb 2021, +1: let me name the picture
10. PhotoScan, gb (Apple), Jun 2020, Apr 2023, Jul 2025: three people who scanned a dead parent's pictures and sent them round the family
11. PhotoScan, ja, May 2020, +1,202: good, but the colours come out brighter than what the eye sees
12. PhotoScan, en, Mar 2021, +769: magic at glare, but the result is too small
13. PhotoScan, de, Feb 2024, +278: the quality of its first year is gone
14. Google Photos (com.google.android.apps.photos), en, Feb 2025, +2,680: used to show people how it found "dog in a hat"; the new search finds nothing
15. Google Photos, en, Sep 2025, +2,166: the old search found it every time
16. Google Photos, en, Aug 2025, +7,363: the crop and straighten tools you could steer are gone
17. Google Photos, en, Aug 2025, +3,109: the heavy blur that made my flowers stand out is gone
18. Google Photos, en, Aug 2025, +1,351: the perspective crop, used by an artist for photographs of work, is gone
19. Google Photos, fr, Aug 2025, +1,236: perspective, portrait light and earlier versions gone
20. Google Photos, en, May 2025, +29,676: the photo on the home screen has become a thin strip
21. Google Photos, en, Sep 2025, +3,137: separate pictures for lock screen and home screen no longer possible
22. Google Photos, en, Apr 2026, +1,108: too many memories a day; I like the occasional one
23. Google Photos, en, Dec 2024, +3,309: I do not care about Memories; I want my folders
24. Google Photos, fr, Jul 2024, +434: show the copies of one picture side by side so that I can choose which to drop
25. Google Photos, fr, Jul 2026, +174: in a group of ten, no frame says which face is whose
26. Google Photos, de, Dec 2026, +3: pictures already put in an album should leave the main view
27. Google Photos, en, May 2025, +1,464: deleting in one place deletes in the other
28. Amazon Photos (621574163), gb, Aug 2020, +1: show every picture from this date in all years
29. Amazon Photos, gb, Dec 2021, +1: you used to be able to type "cat"
30. Amazon Photos (com.amazon.clouddrive.photos), en, Dec 2022, +25: mark somehow which pictures are already in an album
31. Flickr (com.flickr.android), en, Jul 2026, +20: nearly 100,000 pictures kept and no way to find the doubles
32. Flickr, de, Jul 2026, +12, +9, +8, +8, +8: five people who can no longer turn the phone to see a wide picture wide
33. Snapchat (com.snapchat.android), en, Aug 2025, +25,560: memories from seven years ago that the app cannot scroll back to
34. Snapchat, fr, Apr 2019, +111: the daily "a year ago today" stopped coming
35. Snapchat, fr, Jul 2021, +894: let me move all memories out at once

### The camera
36. Google Camera (com.google.android.GoogleCamera), en, Jan 2025, +234: Photo Sphere removed. "WHY!? IT WORKED!"
37. Google Camera, en, Jan 2020, +5: the nine-picture square panorama is what I always wanted my pictures to capture
38. Google Camera, en, Jan 2021, +6: lens blur is dead
39. Google Camera, en, Dec 2020, +19: double tap to enlarge is gone; with poor eyes I used the camera as a magnifying glass
40. Google Camera, en, Nov 2021, +41 and de, Dec 2026, +160: stop turning evening into day
41. Google Camera, fr, Aug 2026, +140: the same subject a year apart: the old picture is much better
42. Google Camera, en, Dec 2026, +21: every picture now looks worked over
43. Google Camera, en, Oct 2023, +3: take the picture when I say "cheese"
44. Google Camera, fr, Dec 2026, +4: I thought I was filming and was not: put a red frame round the screen
45. Google Camera, de, Nov 2019, +1: 3:2 pictures, as on film
46. Snapseed (com.niksoftware.snapseed), en, 2026, +688, +95, +73, +44, +41, +27: loved for ten years because it was simple; the new face is not
47. Snapseed, en, Dec 2026, +5: I mostly used it for speech bubbles
48. B612 (com.linecorp.b612.android), fr, Dec 2021, +362: a filter I loved has gone
49. B612, fr, Dec 2019, +800: film with a song of my own choice
50. Retouching app (com.bigwinepot.nwdn.international), en, Nov 2026, +69: I changed my daughters' hair by hand; now a machine does it and gets it wrong
51. PicsArt (com.picsart.studio), en, 2019 to 2021, +24, +21, +13: things bought once have gone
52. CapCut (com.lemon.lvoverseas), en, Aug 2025, +15,853: I tidied my pictures and the finished film lost them
53. TikTok (com.zhiliaoapp.musically), fr, Dec 2026, +288 and +277: making a small film out of one still picture, with falling petals and stars, is gone

### Pictures and film that move, start or talk by themselves
54. Instagram (com.instagram.android), en, Jun 2025, +17,803: "The constant motion makes me queasy, and I'm mainly there for the photos anyway"
55. Instagram, gb (Apple), Aug 2018, +168; Mar 2018, +125: give back the order of time
56. Instagram, gb (Apple), Jul 2022, +48: no way to silence it without silencing my own music
57. Instagram, gb (Apple), Aug 2024, +90: let me remove the short films
58. YouTube (com.google.android.youtube), en, Aug 2026, +3,200 and de, Aug 2026, +300: it opens on a short film that is already talking
59. YouTube, ja, Apr 2025, +2,127: the sound starts the moment I open it, wherever I am
60. YouTube, es, Aug 2025, +4,722: the automatic dubbing is robotic and cannot be turned off for good
61. YouTube, es, Sep 2026, +3,241: the dubbing switches itself on for videos already in my language
62. YouTube, fr, Sep 2026, +1,678: take away the automatic translations and dubbing
63. YouTube, it, Oct 2025, +69: the dubbing is often ridiculous
64. YouTube, en, Sep 2026, +76,647: "it sucks that they got rid of the clip button. I really liked clipping my favorite scenes in videos"
65. YouTube, en, Aug 2026, +511: watch two of a kind and everything becomes that kind
66. YouTube, ja, Jun 2026, +189: when a video vanishes from my list, tell me its name
67. YouTube Kids (com.google.android.apps.youtube.kids), en, Dec 2026, +515: let the screen be blank at the end, so that the child does not beg for the next
68. YouTube Kids, en, Nov 2026, +3,301: search only inside what I have allowed
69. TikTok, en, Mar 2025, +47,101: let me block a sound for good; "If I hear Anxiety by Doechii again … I'm gonna crash out"
70. Snapchat, en, Mar 2026, +6,788: you could once pull a finger along your own film to trim it

### Films and series
71. Netflix (com.netflix.mediaclient), en, Apr 2026, +1,047: I watched on the exercise bicycle, walked to the kitchen and threw it on the television; gone
72. Netflix, en, Sep 2026, +182 and +55: the same, in a house of lost remotes and children
73. Netflix, en, Feb 2025, +432: so dark that nothing can be seen
74. Netflix, en, Dec 2026, +166: a small green tick on what I have seen
75. Netflix (363590051), gb, Jul 2018, +279; Jun 2019; fr (Google), Dec 2018, +32: let me take a thing off "continue watching"
76. Netflix, gb, Feb 2019, +14: I cannot tell from the name or the cover whether I have seen it
77. Netflix, gb, Jun 2022, +57: "What am I supposed to watch with my pasta now?"
78. Netflix, gb, Oct 2024, +3: somebody heartbroken when a film was taken away
79. Netflix, gb, Nov 2020, +7: let me watch the film without its music, so that I hear the faint sounds
80. Netflix, gb, Oct 2019, +14: several watch lists by mood
81. Netflix, gb, Feb 2021 and Sep 2022: I fall asleep to it and it plays on for hours, then does not know where I was
82. Netflix, gb, May 2023: say what the film is about, not that it was nominated
83. Netflix, fr, May 2021, +21: we spend more time looking for something than looking at it
84. Prime Video (com.amazon.avod.thirdpartyclient), en, May 2025, +2,049: missed a word after the advert; going back costs two more minutes of adverts
85. Prime Video, en, Apr 2025, +1,938: fell asleep, and could not find the place without the adverts
86. Prime Video, en, Dec 2024, +420: the best thing is to pause and see who is in the scene
87. Prime Video (545519333), de, Aug 2022, +4; Aug 2021, +2; Jan 2020; May 2021; fr (Google), Dec 2021, +41; es, Dec 2026, +16: the film in its own language
88. Prime Video, de, Nov 2023: a queue for the night; people fall asleep to series and wake to a dark screen
89. Disney+ (com.disney.disneyplus), en, Apr 2025, +352: the adverts are louder than the film and hurt
90. Disney+, fr, Oct 2026, +5: fell asleep over an episode and could not go back
91. MX Player (com.mxtech.videoplayer.ad), en, Aug 2026, +931 and Sep 2026, +168: finding subtitles from inside the player is gone
92. Google TV app (com.google.android.videos), en, Dec 2026, +18: let the rent count towards buying it if I like the film

### Music
93. Shazam (com.shazam.android), en, Jul 2026, +68: tell me when I have asked for this song before
94. Shazam, fr, Dec 2024, +680: find the song from a line of its words
95. Shazam, en, Dec 2026, +7: name the first singer, not whoever sang it again
96. Shazam, en, Jun 2022, +26; fr, Feb 2026, +271: it used to know quiet and instrumental music
97. SoundCloud (com.soundcloud.android), en, Jun 2019, +256: a song vanishes from a list of hundreds and I cannot find out which
98. YouTube Music (com.google.android.apps.youtube.music), fr, Mar 2023, +34: songs I love are removed without a word
99. YouTube Music, en, May 2026, +1,132: the radio used to be a good mix of known and new; now it is all one or all the other
100. YouTube Music, en, Jan 2025, +8,736: two plays of the same song come at two loudnesses
101. YouTube Music, fr, Oct 2021, +12: karaoke in the living room, with the words on the screen
102. Spotify (com.spotify.music), en, Jan 2025, +2,177: I can no longer find small artists
103. Spotify, en, Jul 2026, +139: the shuffle gives the same songs in the same order
104. Spotify, ja, Nov 2018, +103: do not play me the same song again
105. Spotify, gb (Apple), Nov 2023, +2: the shuffle is always the same, so most of the list is never heard
106. Apple Music (com.apple.android.music), en, Jul 2026, +584; fr, Dec 2026, +149: "play last" is gone; I write down on paper what I want to hear next
107. Apple Music, es, Dec 2026, +41: loved for showing how to pronounce Korean songs
108. Amazon Music (510855668), jp, Nov 2022, +12: the calm song I played before sleep can no longer be chosen
109. Amazon Music (com.amazon.mp3), ja, Jun 2026, +146: play what I bought; I do not care what is popular
110. Pandora (com.pandora.android), en, Sep 2024, +68: "Absolutely amazing how they find music that I have never heard but cherish"
111. iHeart (com.clearchannel.iheartradio.controller), en, Sep 2019, +11: sometimes I want one song again and again
112. SoundHound (com.melodis.midomiMusicIdentifier.freemium), en, Sep 2023, +7: humming a tune found obscure songs
113. Moises (ai.moises), en, Oct 2026, +3: it takes apart songs of the 1950s that are in one channel
114. Smule (com.smule.singandroid), en, Jan 2019, +25; Apr 2019, +40; fr, Sep 2019, +55: we would rather watch an advert for one song than pay by the week
115. Samsung Music (com.sec.android.app.music), en, Mar 2019, +25: the light round the edge of the phone in time with the song is gone

### Talk, books and radio
116. Bible app (com.sirma.mobile.bible.android), en, Aug 2025, +1,519: "I absolutely love the guy's voice", but it forgets my place every night
117. Bible app, en, Sep 2026, +2,544: likes the narrator reading while drawing; chose the passionate one out of several
118. Audible (com.audible.application), en, Aug 2025, +320: "I wish the previews actually previewed a bit of the actual book rather than opening credits … Some authors voices can be annoying"
119. Audible, en, May 2025, +285: favourite reader voices; hear a sample first, so that you know you can listen to it
120. Audible, fr, Oct 2024, +58: against sleeplessness; "la voix du lecteur est primordiale"
121. Audible, fr, Sep 2025, +119: does not want machine voices; real ones make it far richer
122. Audible, ja, Aug 2026, +45: some readers turn a book into a cartoon; the shouting is unpleasant
123. Calm (com.calm.android), en, Dec 2020, +8: "Only wish I knew which voice I would hear before choosing"
124. Calm, en, Jun 2020, +4: not enough different voices
125. Pocket Casts (au.com.shiftyjelly.pocketcasts), en, Nov 2024, +47: the adverts are far louder than the talk
126. Overcast (888422857), gb, Feb 2023: I listen in bed, fall asleep and want back the part I missed
127. Audible, de, Oct 2018, +38: the sleep timer cuts off in the middle of a word
128. BBC Sounds (com.bbc.sounds), en, Oct 2026, +2: search is no help if you do not know what is there; I met plays by chance on the old channel
129. BBC Sounds, en, Nov 2026, +3: one list of mixed things for a three-hour drive
130. TuneIn (tunein.player), en, Sep 2019, +76; Jul 2020, +3; Nov 2020, +4: pausing live radio and catching up is gone
131. TuneIn, en, Mar 2023, +1: I could once record the radio
132. Radio Garden (com.jonathanpuckey.radiogarden), en, Mar 2023, +48; Apr 2024, +13: closed to foreign stations in Britain; "basically the whole point"
133. Radio Garden, ja, Nov 2021, +42: brought back a childhood of short-wave radio full of noise
134. Radio Garden, fr, Sep 2025, +65: a radio alarm that rises slowly "serait le Graal"
135. Radio Garden, es, Dec 2026, +8: company at night when pain keeps me awake
136. Radiko (jp.radiko.Player), ja, Jan 2019, +30: the morning radio should have its own loudness, not last night's
137. Voice recorder of Google (com.google.android.apps.recorder), en, Oct 2026, +2: add five forgotten seconds to a finished recording
138. Voice recorder of Google, en, Dec 2026 and fr, Oct 2023, +13: leave out the silences

## Second look: what became of the best rows

- **Old prints with their true date** (rows 1 to 8, seven reviews in four languages, 5,742 helpful votes, 2019 to 2021, still not given as far as the reviews show). [v for the count] Exists: QromaScan took the date, the place and the names by voice as you scanned (2015, reported by a photography news site); MyHeritage estimates the date of an old photo (August 2023, large service). [r, titles of the pages seen, not opened] Dropped: done twice, once by a large service; and it is one weekend's work and not a habit.
- **The clip button** (row 64). YouTube removed viewers' clips in April 2026. [r, titles of nine reports] Its reason was not read. More than ten small browser add-ons keep and replay moments (Clip Playlist, SegShuffle, Klipptik, Vydeo Clips and others); Vibby did it in 2016. [r, titles only; how many people use them was not found] Dropped: exists many times, small.
- **Never this song again** (row 69). NotMySong and Denied skip songs on a list in the listener's own player. [r, store titles] Inside another firm's feed an outside maker cannot do it. [i] Dropped.
- **Stop the dubbing** (rows 60 to 63, 9,710 votes). A thing for YouTube to switch; outside the browser nobody else can. [i] Dropped.
- **The picture feed that stands still** (row 54). Same: only the maker, or a browser add-on. [i] Dropped.
- **The film without its music** (row 79). One person asked. Dropped.
- **You have asked for this song before** (row 93). A small missing line in one app. Dropped.
- **Fell asleep and lost the place** (rows 81, 85, 88, 90, 126). Judged already in two earlier waves. The rows are fresh evidence that people really do fall asleep to series and talk, in four languages. They are evidence for "talk that melts into a murmur", and row 127 (the timer cuts off in the middle of a word) is the nearest thing to somebody asking for it. [i]
- **A voice you like** (rows 116 to 124). Kept. See below.

## The one candidate: choose talk by the voice

**What it is.** You hear seven seconds of somebody talking, with no title and no picture, then somebody else, until a voice makes you stop. It is a real podcast, book or radio talk, it opens in the player you already use, and one button asks for more voices like this one, in any language.

**Where the wanting shows.**
- Rows 116 to 124: nine reviews of three apps in three languages. The voice is the reason to stay, or the reason not to buy. [v]
- Audible told the Frankfurt Book Fair in October 2026 that 65% of listeners look for more books by a narrator they like. [r, trade news page read 27 December 2026; the survey itself was not seen; the seller's own figure]
- McGettigan and others, preprint of November 2025; the researcher read the abstract, the results of its second experiment and its limits, not the whole. 80 people heard the same passages in two machine-made voices, one judged pleasanter (84.5 against 60.0 out of 100). They enjoyed the passages a little more in the pleasanter voice (5.53 against 5.36 out of 9), **but the voice made no measurable difference to whether they chose to wait and hear more** (odds ratio 1.41, 0.77 to 2.56, p = .246), nor to how much they understood. That counts against the idea: a nicer voice pleased people without keeping them. The study says nothing about whether people would search by voice. [v]
- Martikainen, Karlgren and Truong, Interspeech 2022 (Twente and Spotify): nine people aged 20 to 29 were asked what they liked and disliked in podcasts; speaking style and voice were among the main things they named. Grouping 911 episodes by sound gave tighter groups than show or category. The authors write that it "remains to be seen … how listeners actually make use of this information once speaking style information is accessible in search". [v]
- By hand: people ask one another for it. Titles seen, pages not opened: "I need help finding podcasts with soft female voices" (Straight Dope), "Vocal fry on podcasts, anyone immediately put off by a voice?" (Mumsnet), "Who has the best voice in podcasts?" (Goodreads), "Podcasts with soothing voices" (a studio's list). [r]
- What this does not show: nobody in 8,445 reviews asked to search by the sound of a voice. They asked to hear the voice before choosing.

**What exists.**
- Audible: search by the narrator's name; since 16 November 2026, in the United States, a machine voice describes a suggested book and a "Preview" plays the narrator's sample. No choice or matching by voice is described. [r]
- Hoopla, 26 June 2026: an article in which you pick a style ("Soothing & Calm") and get named narrators; it plays nothing. [v]
- Libby: a quiz "Who is your audiobook narrator match?" [r, not opened]
- Fine Voices (Germany, 2021): a publisher's own audiobooks "with the best voices"; 0 ratings in the United States, last changed March 2023. [v]
- Podz (2021, named by several reports together with Spotify), Moonbeam (2021), Firehose Podcasts: feeds of short pieces from podcasts, chosen by content. [r, titles]
- Voice libraries of speech makers let you pick a machine voice to read any text. This is the strongest rival. [r]
- Searches: web in English (seven wordings), German, French and Japanese; GitHub in four wordings (nothing); Hacker News in four wordings (nothing). Apple's and Google's store searches could not be asked. **So "not found" is weak here.**

**Why nobody, and why now.** Podcasts and books are filed by subject, because that is what the text around them says. The sound of a voice had no name to search by. Open programs now turn a voice into numbers in a second, and podcast feeds are open to all. [i] Spotify's own people wrote in 2022 that grouping by sound is promising; no product was found. [v, then i]

**How an outside maker reaches what is needed.** Podcast feeds are public files; LibriVox answers programs (tested) and is free of rights. Audiobook samples in Apple's search were not reached (403). [v] Seven-second pieces of podcasts need care with rights, or can be played from the maker's own file. [i]

**The second week.** You finish the series, or want a new voice for the night, and the subject does not matter then. It is strongest for people who fall asleep to talk, wash up to talk or are alone. [i]

**The best argument against it.** People choose talk by subject and by friends, and a voice they like comes with a person they then follow for years, so the search is needed twice a year. A swipe through strangers' voices is a pleasant evening. If a pleasant voice is all you want, a machine voice will soon read you anything. And Spotify or Audible could add it in a month.

Scores: new 5, used 3, buildable 8.

## Honest summary

The source is poor for new ideas and good for one thing: it shows, with numbers, what people mourn. They mourn controls they could steer by hand (cropping, blur, ordering, casting), and they object to things that start, move or talk by themselves. Most such wishes can be granted only by the maker of the app.

A correction to the reading log: the line "US 12,306,864 B2, Official Gazette entry" was logged by mistake. The page answered "not found" and nothing was read there.
