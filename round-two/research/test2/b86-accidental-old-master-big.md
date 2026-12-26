# B86 Accidental old master: attempt to prove that it exists (large products and app stores)

Notes by the researcher, 26 December 2026. Tags: [verified] = opened the source and it says so; [reported] = a secondary source says so; [inference] = own reasoning.
Counts and dates of iPhone apps come from Apple's public search and lookup service, asked on 26 December 2026.

## Running notes

- 名画MITAI (Shuji Ono, iPhone, first version 3 December 2026, version 1.3 on 20 December 2026). Point at a view or choose a photo; it names the nearest of 1,009 paintings by 39 painters by composition and colour, wholly on the phone, with a side-by-side picture to export. 0 ratings in Japan, US, UK, Germany, Korea, Brazil. You must take or choose the picture; nothing in the store text says it searches the library by itself. [verified, store text read in full]
- Art Like This (Art Authority LLC, 5 June 2026, version 1.1.1 of 23 November 2026). "Choose any photo or file from your world". 3 ratings US; 0 in UK, Germany, Japan, Korea, Brazil. Has a widget showing results. You choose the photo. [verified, store text read in full]
- Photos Like This (same maker, 9 September 2026). Choose a photo or one of the built-in "classic photos and art starting points"; it shows the most similar photos from your own library. This is the question already turned round, one artwork at a time and by hand. 1 rating US, 0 elsewhere. [verified, store text read in full]
- 北斎レンズ (Hiroaki Tajima, iPhone, 20 November 2026, version 1.0.1 of 5 December 2026). Lays one of 46 Hokusai views over the camera, with a meter for closeness of composition. 0 ratings in Japan. The user chooses the print and re-creates it. Near, not the same. [verified, store text read in full]
- Google Arts & Culture, version 11.18.2 of 14 December 2026: 133,479 ratings US, 6,258 UK, 3,221 Germany, 3,194 Korea, 6,595 Brazil. Its store text lists "Art Selfie: discover portraits that look like you" and "Color Palette: find art by using the colors of your photo"; nothing about going through a library. [verified, store text]
- Google Photos holiday 2026 page: five features (highlight album, remix templates, shared album filter, Collections tab, print store); none about art likeness. [verified, page opened through the page tool's stored copy]
- Generic photo-library apps looked at and not the same: Pino (5 US ratings), Styart (2), Snapsift (2), Chromory (2,465, groups the library by colour and surfaces unexpected photos). None compares with art in the part of the store text read (first 1,000 characters). [verified for that part]
- Apple Photos in iOS 27: MacRumors guide lists editing, search, albums, ratings, slideshows; nothing compares photos with art. [verified for the guide, which is itself a secondary source]
- Precedent found: "Recognition" (Fabrica, Tate IK Prize 2016) paired incoming Reuters news photographs with Tate artworks by machine. The inventor did not list it. [reported so far, from search results]
- GitHub search service, six queries: nothing that does this. ZubikLena/accidental-renaissance-thesis (18 March 2026, 0 stars, no description) could not be opened. [verified for the search result only]
- Hacker News story search, six queries: no product of this kind. [verified]
- "Recognition", from its own site: AI programme that compared Tate artworks with Reuters news photographs, website and display at Tate Britain, 2 September to 27 November 2016, 7,271 matches. Four measures: objects, faces, composition (shapes, layout, colours) and context (titles, tags). [verified, page opened through the page tool's stored copy]

## Verdict: part only

The exact thing, software that goes through a person's whole photo library by itself and picks the snaps that look like paintings, was **not found**. Around it:

1. **Many users, part of the job.** Google Arts & Culture finds art from one photo you supply: portraits like your face (Art Selfie) and art by the colours of your photo (Color Palette). [verified, store text of 14 December 2026] Missing: it does not go through the library, does not choose the photo, and names no match by pose or light. Art Selfie 2 (January 2024) makes new pictures in art styles, which is a different thing. [reported, headlines only] Pet Portraits is not in the current store text [verified]; a January 2026 Boing Boing headline still recommends it, so it probably still works [reported and inference].
2. **Almost no users, nearer to the job.** 名画MITAI, 23 days old, is the nearest: any view or photo, matched on the phone, by composition and colour, pair picture to share. Art Like This does it by general likeness. Both wait for you to hand over a picture. Photos Like This runs the other way, from an artwork you pick to your own photos. Used one artwork at a time it already gives the hand-made form of this idea. [verified, store texts; the last sentence is inference]
3. **Done before with other people's photos.** Recognition (2016) let a machine sift a stream of photographs and choose the pairs, partly by composition. So "nobody turned the question round" holds only for private libraries. [verified for Recognition; inference for the conclusion]

### Answers to the judges
- Does Art Like This or any other app choose the photographs by itself from the whole library? Art Like This: its store text says you choose. No other app was found that says it does. The apps were not installed or run, so an unadvertised feature could be missed.
- Are pairs striking by pose and light and not by subject? Not shown by anyone. 名画MITAI says composition and colour; no app found claims pose. Quality was not tested here.
- The glasses form: no product found that speaks up unasked about a painting. 名画MITAI does the asked-for form on a phone. Meta's release notes could not be opened, so what glasses may do unasked is unchecked.

### The claimed change
- On-device matching of a photo against museum pictures: shown to be possible by one independent developer, for 1,009 works. [verified, store text]
- "Several hundred thousand works" on a phone, and "the best thirty are startling": no evidence found either way. [inference]
- Overnight running: Apple has a background processing facility for apps, but its page could not be opened; developer forum titles complain of delayed and slow background work. Treat a promised pair every morning as unproven. [reported, titles only]

### Evidence of wanting
- People do collect such pictures by hand: the subreddit r/AccidentalRenaissance, a Guardian piece on accidental Renaissance photographs (August 2014), and list articles still appearing (Domus, 21 January 2026; many from Bored Panda). [reported, search results; member count not found]
- Google Arts & Culture's selfie matching topped the app stores in January 2018. [reported, headline]
- DailyArt, one artwork a day: 37,914 US ratings, so a daily art habit exists. [verified]
- Against: the three apps nearest to the idea have 4 ratings between them in six countries. Nobody was found paying for, or asking for, a search of their own library for paintings.

### Could an outsider build it?
Phone form: yes. An independent developer already ships the matching, and library cleaners from small makers already read whole libraries. [verified for both, inference for the sum] Glasses form that speaks unasked: depends on the maker allowing constant camera use; not checked.

### Strongest honest form
A phone app that sweeps the whole library once, privately, and hands over a small album of the thirty best accidental paintings, then adds a pair when a new photo earns it. Not "never done": say that one-photo matching exists and is barely used, and that a museum did the machine sifting in 2016. The one new step is that the software picks the photo. It stands or falls on whether the thirty are startling, which can be tested on one real library before anything is built.

### Argument against
It is one feature away for the makers of 名画MITAI, Art Like This, or Google. It is a one-evening delight: after the best thirty, the pairs get worse each morning. The proven pull was faces, and this is not about faces. The near relatives have almost no users, though they are young and unadvertised.

### Where the researcher looked
- Apple store search, about 35 queries in English, Japanese, Korean, Chinese, German, French, Spanish and Portuguese, in the US, UK, German, Japanese, Korean, Chinese, French, Spanish and Brazilian stores. Several were refused, chiefly Korean and Chinese, so those two are thinly covered. Ratings were looked up in the US, UK, Germany, Japan, Korea and Brazil.
- 31 web searches in English, Japanese, Korean and Chinese; GitHub and Hacker News search services.
- Large makers: Google Photos and Apple Photos pages opened; Samsung, Meta by search results only. Microsoft, Amazon, Spotify and the large assistants were not searched separately.
- **Google Play was not covered**: its search page was refused, and web searches for Android apps gave only Google's own. This is the largest gap.
- Refused because the shared page allowance was used up: Google Ask Photos tips, Domus, Meta release notes, vr.org on Meta apps, Fast Company and two Tate pages on Recognition, PetaPixel on Pet Portraits, Apple's background processing page, a 2022 Carnegie Mellon student paper (anna.pdf) that a search for an accidental Renaissance classifier returned and that may bear on this.

Confidence that no product of any size does the library sweep: 6 of 10. Confidence that nothing with many users does it: 8 of 10.
