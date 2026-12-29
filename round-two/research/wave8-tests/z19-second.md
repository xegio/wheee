# Z19, second test: The next picture was already in this one
Researcher: the researcher (second, fresh). Date: 2026-12-29. Tags: verified / reported / inference.

## Log as it goes
### New store finds, not named by the first test (Apple lookup, 2026-12-29)
- verified: **Shapecut: Match Cut Maker** (Selin Ersev), first released 2026-12-02, 0 US ratings. "One shape stays on screen. Everything behind it changes." Names "the moon across a whole month"; choose a circle, or tap an object and use its outline; "Pin an object once and Shapecut finds it in your other clips"; reorder or shuffle. The person brings in the photos. Not a library search, not an idle screen. https://apps.apple.com/us/app/shapecut-match-cut-maker/id6840869738
- verified: **MatchCut: Match Cut Maker** (Nahit Heper), first released 2026-12-09, 0 US ratings. "Object morph: one thing becomes another, cut after cut"; "an apple that turns into an orange"; an automatic wand lines up the subject in every photo; circle shape or an object's outline. The person brings in the photos. https://apps.apple.com/us/app/matchcut-match-cut-maker/id6844608932
- verified: ReelAlign (2026-08-15), 0 US ratings: same limits. ReelMagic: AI Photo Morph (2026-05-26), 0 ratings: two to six chosen photos, uploaded, each "melts into the next" by generated morph.
- inference: the lining-up half, across different subjects, is now sold by at least three tiny apps under five months old. What none states is the finding: searching the whole library unasked and making the order from the matches.

### Study 1 read in full (all but the video-segmentation mathematics, skimmed): Wang et al., Stylized ambient displays, Computers & Graphics 35(1), 2011
- verified: always-on frame for "personal digital media collections"; items ordered by shared tags at the top levels and by general visual likeness below, along shortest paths, so neighbours are the same theme. "a clip or image of the family in the garden, and follow this with ... a park". That is the dull chain the idea wants to leave behind.
- verified: at each change, colour regions of one picture are paired with regions of the next and morph into one another. Weights 0.5 colour, 0.4 area, 0.1 shape (compactness only). The pair of pictures is NOT chosen for its region match, and the pictures are painted over (cartoon or painterly), not shown as photographs.
- verified: ten people aged 20-40 at their workplaces, 600 tagged Flickr pictures of 18 London landmarks, transitions switched off. Share of pictures that drew a turned head: 9.1% random, 14.2% ordered (p = 0.0007), 16.5% ordered and reacting (p = 0.018 against ordered). One of ten (user 4) looked less at the ordered show. 60% would show their own collection in that style.
- What it does not show: nothing about own photos, matched shapes, matched transitions, homes, or wear-off over days.
- verified: Tinghuai Wang's 2012 thesis file at Surrey gave an empty file (0 bytes); not read.

### Study 2 read in full (body and supplement; tables read as text): Chen et al., Match Cutting, arXiv 2210.05766, Netflix, 2022
- verified: 100 films, 19,305 pairs judged by six professional video editors (three per type). "can take days" is about editors and films. System "has been successfully utilized by editors in creating promotional media assets".
- verified, and it corrects the first test's reading: the 8.7% is a mixture. Of the 5,000 pairs chosen only by "same number of faces" 1.4% were accepted; of the 5,000 chosen by overlap of the people's outlines **16.2%** were accepted (808 of 5,000). Outline overlap alone, the crude version of this idea, gave about 8 accepted pairs a film out of its 50 best, from about 750 different shots a film.
- verified: "Shots should not be too similar" and "Matches should be between characters, not objects" were rules given to the judges, so the study has nothing at all on table-to-moon matches. "Non-human objects and shapes can also make for very interesting matches" is all it says.
- verified: best average precision 0.373 (metric learning) against a chance level of 0.087 to 0.094.
- What it does not show: home photos; matches between different things; whether a viewer notices or likes one; still pictures.
- inference: scarcity is less of a worry for PEOPLE'S outlines (a head and shoulders lands on another head and shoulders) than the first test says; for objects the rate is unknown, and people-on-people is also the case that already looks like an ordinary slideshow or Face Movie.

### New and older than Adobe: Hewlett-Packard, US 7,302,113 B2, "Displaying digital images" (GB filing 31 July 2001; granted 27 Nov 2007). Pages 1 and 7 to 10 read as pictures of the page
- verified: Pilu, Grosvenor and Dickson, HP Bristol. The aim is a slide show in which the next picture's part is "selected at least partly based on a determined extent of similarity" with a part of the picture on screen. "The viewpoint is adjusted so that the position and dimensions of an object in the second image part match ... the object in the first image part." Three or more parts "are displayed in an order based at least in part on maximising the extent of similarity".
- verified: it is about shape as well as subject. "The term 'objects' is used in its widest sense. For instance it may include a mountain scene, a tree or even an arbitrary object such as a shape"; the worked example goes from "first object 52 (a circle)" to "second object 54 (an oval)". It cites shape-indexing papers "to generate candidates", calls the trick "match-dissolving", and lets a threshold be set below which no such transition happens. "Embodiments ... can, therefore, be used to produce slide shows from a plurality of static digital images."
- inference: this is the mechanism of Z19 nearly whole, 25 years ago, seven years before Adobe: find the part that resembles, choose the next picture by it, line it up, zoom out. Not said: a whole home library, an idle screen, or a PREFERENCE for two different subjects.
- inference: filed in the US on 26 July 2002 with 560 days added, so it should have run out about February 2024; not checked in a register.
- verified: a Kodak patent (US 8,692,940, filed 17 Dec 2010) describes the HP one as prior work and itself blends one face into another, by pose likeness.
- verified (short passages through a page reader only): Adobe US 8,811,771 names "match cuts", "basic shapes such as circles, rectangles, triangles", "screensavers, computer photo albums, and digital photo frames", and says the method is "more practical for smaller (e.g., private) collections of images".

### Can an outside developer do it? (makers' own pages, opened 2026-12-29)
- verified: Google Photos, the likeliest home of the pictures, is closed to it as described. "You can now only list, search, and retrieve albums and media items that were created by your app" (since 31 March 2025). https://developers.google.com/photos/support/updates
- verified: the Ambient API gives a screen only what the person picked: the app gets "the media items selected by the user", chosen as sources such as albums. An app can fetch those pictures. The policy page forbids using the data for a model "beyond that specific user's personalized model for the appropriate use case or user-facing feature"; the pages read do not say whether matching outlines on them is allowed. https://developers.google.com/photos/ambient/guides/get-started ; https://developers.google.com/photos/support/api-policy
- verified: Apple lets an app ask for the photo library (PHPhotoLibrary, also tvOS 10 and later) and offers outline requests on the device: "generates an instance mask of noticeable objects" and "detects the contours of the edges of an image" (Vision, iOS 18, tvOS 18). Android lets an app be a screensaver: "Dreams are interactive screensavers".
- not checked: whether Apple TV lets an outside app be the idle screen. "Nobody has to open it" is shown for Android only.
- inference: "you choose nothing" holds for a phone or tablet library, not for a Google Photos library on a television.

### Origin, checked
- verified: Netflix paper as above. The wording "can take days" is there, for film editors.
- not checked: the follower, view and download counts. They are not evidence for this in any case.
- The researcher's "why never" (programs measured only likeness of subject; the missing idea was same shape, other subject) does not hold: HP's 2001 text goes from circle to oval and cites shape indexes. What is true is that no text read states a preference for DIFFERENT subjects. Adobe's application, by a page reader, even drops very unlike pictures as "outliers" and does not describe a match between unlike things.

### Where the second search went
- 19 web searches (15 in English, two of them aimed at Google Play; one each in Chinese, Japanese, Korean and German); GitHub about 27 wordings; Apple search about 27 questions, of which 5 gave results (US twice, Korea, China, Germany); Hacker News 11; OpenAlex 13. Google Play was only seen through web search.
- Not opened: github.com/tarang1512/screenhop (interface closed to this session, page refused twice at the shared limit). Its own one-line description (verified, GitHub search): "Photo-chain videos with beat-synced zoom match-cuts: each photo sits inside a window found in the previous one, then the camera dives into it." 1 star, created 2026-12-20. By that line it finds a window-like area in each picture; it makes videos, and it is not said to search a library or to match two subjects' shapes.
- Not opened: the Surrey thesis (empty file), home-gallery issue 131, MIT "Infinite Images" 2010, Meandering Photo Lines (abstract only: lines by place, time and topic, not shape). MIT Photorythms opened: sketches from face landmarks, not a chain of matched pictures.
- PhotoMapAI, Nitamono (similar-photo finder, 1 rating in Japan), Kiano (1 rating in Japan): likeness, no lining up.

### Verdict: not found, with low worth
- No product, living or dead, was found that searches a person's own library for unlike things of one outline and plays the lined-up chain. That part is still open.
- But it cannot be offered as an idea nobody had. HP wrote down the mechanism in 2001 and Adobe in 2008; whether either shipped it is not known. Both halves are now nearby: lining up unlike things (Shapecut and MatchCut, December 2026, 0 US ratings) and a home frame that chains pictures by likeness (Surrey and HP Labs, 2010, ten people).
- Why not done (inference): not a missing idea. The outlines were too hard to read well until lately, and, more likely to matter, nobody asks for it: no request was found in any language, and the four small match-cut and morph apps looked at have no US ratings.
- New or different 4. People would use 3.

### Strongest honest form
A screensaver for a tablet's own library that shows ordinary pictures and now and then one truly good match between unlike things, saying nothing when it has none. The first step is a count, not an app: on five willing people's libraries, how many matches out of the best 50 does a stranger notice unprompted? Netflix's crude outline overlap passed 16% with people only; the figure for tables and moons is unknown. If fewer than about one in five passes, drop it (the bar is the researcher's own).

### Against
A nicer slideshow. Nobody asked. The best-founded gain from ordering (9.1% to 14.2% of pictures looked at) came from ordering by THEME, the chain this idea calls dull, with no matched transitions. Google can do it on the pictures it holds; an outsider cannot reach them all.

### Correction for the reading log
The line "screenhop: photo-chain videos (GitHub)" was put in reading-log.md before the page was fetched, and the page never opened. It should be taken out by whoever keeps the log; this file may not edit it.
