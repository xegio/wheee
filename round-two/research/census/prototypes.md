# Notes: research prototypes that worked and never became products

Written by the researcher, 26 December 2026. Marks: **verified** = I opened the source and it says so. **reported** = a second-hand source says so. **inference** = my own reasoning.

## Short answer

One candidate comes back, "tried but failed": **photograph any map on a sign or leaflet and see yourself move on it.** It is useful a few times a year, not every day. Everything else that I kept fell when I looked for what exists today.

## What I got

- OpenAlex answered. It holds 18,909 papers from CHI, UIST, UbiComp, IMWUT, DIS and MobileHCI for 2000 to 2022, and I fetched all of them. I added the 1,000 most cited of Personal and Ubiquitous Computing and the 1,000 most cited CHI extended abstracts: 20,909 in all, 19,105 of them with an abstract (**verified**, my own count).
- Not complete. OpenAlex files some papers elsewhere: SenseCam (UbiComp 2006, 908 citations) sits under a book series and so is not in my list (**verified**).
- OpenAlex refuses its "cursor" method without a key. Its own message says that plain page numbers work without one, so I used page numbers.
- Citations stand in for votes. They measure what other researchers built on, not what people want.

## How I chose rows

1. The abstract says that something was built and tried with people: 5,928 papers.
2. Titles about input methods, developers' tools, hospitals, classrooms and the like were taken out by a word filter: 1,898 left.
3. I read the titles of the 990 most cited of these, about 100 further down that mention daily life most, and about 330 that the filters had missed.
4. Every thing I could judge got a line in the ledger. Papers that only study people got none. The ledger shows the counts.
5. I read abstracts only for the rows I kept. The other codes rest on the title and general knowledge.

Weak point: most codes were given fast, in bulk. A good idea behind a dull title will have been missed. I did not open lists of best papers.

## The candidate

### Photograph the map on the sign, and it becomes a live map with you on it (tried but failed)

**What it is.** At the zoo, the park, the campus or the trailhead you take one picture of the map board. The phone reads the names on it, finds those places on an open world map, and shows your own dot moving on that very picture.

**An ordinary day.** A family photographs the zoo map at the gate. An hour later they open the picture. It shows where they are standing, and the picture's own toilets, cafe and closed paths. No download of the zoo's own app.

**Who needs it.**
- The makers of PhotoMap wrote in 2009 that public maps "often show local landmarks and sights that are not shown on standard digital maps" (**verified**, abstract). 59 citations.
- Google's open source blog described the same wish in 2011: "Do you sometimes wish you could take one of those 'You are here' maps with you" (**verified**).
- Custom Maps, the Android app that does it by hand, shows "100K+ Downloads", 1.49K reviews and 3.8 stars (**verified**, Google Play). Its users' group has 258 conversations, the newest from December 2026 (**verified**).
- US national parks alone counted more than 323 million visits in 2025 (**verified**, National Park Service). That is how often such boards are met, not how many people want this.
- The missing evidence: I found no count of people who photograph map boards, and no large thread of people asking for this. Three searches of Hacker News found next to nothing.

**Who tried, and what happened.** All of these make the user do the matching by hand. All listings **verified**; the ratings are from Apple's US store on 26 December 2026.

| Who | When | How you line it up | Use |
| --- | --- | --- | --- |
| PhotoMap, university prototype | 2009 | GPS position of the photograph; I read the abstract only | Paper |
| Custom Maps, Marko Teittinen of Google | open source 2011, alive | match two points with Google Maps | 100K+ downloads in about 15 years |
| Mapcha | 2015, last changed 2017 | match two points | 1 rating |
| You Are Here, Simon Booth | 2016, never changed | walk to two places and mark each | 1 rating |
| Map Stretch | 2017, last changed 2022 | stretch the picture by hand | 10 ratings |
| TrailMap, Custom Map Overlays | 2017, last changed 2019 | place the picture by hand | 9 ratings, 3.3 stars |
| GPS Trail Map | 2020, last changed 2023 | drop pins as you walk; paid tokens | 2 ratings |
| You are here, GPS for any map | January 2021, never changed | mark two points | 0 ratings |
| Map Map | April 2024, never changed | turn and scale the picture by hand | 2 ratings |
| youAreHere, GitHub | November 2026 | tap two pairs of points; automatic only for PDFs that already hold coordinates | 0 stars |

Avenza Maps (128,882 US ratings, **verified**) shows you on PDF maps that carry coordinates, or maps from its shop. Its listing speaks of PDF, GeoPDF and GeoTIFF, and does not offer to line up a photograph by itself. MapNero (2026, 0 ratings) is the same kind.

**Why it failed.** Nobody has published a reason. **Inference:** the work comes at the wrong moment. A person at a gate must find the same two points on two maps, or walk to two places first, before getting anything back. The people with the patience are hobbyists, and hobbyists are who write in the Custom Maps group. A second reason is that small makers launched it with no name anyone would search for.

**What is different now.** The matching can be done by machine: a picture reader takes the names off the board, and the open map holds many of those places. I tried it on two real maps. I read the names and their positions off the picture by eye, standing in for the picture reader. The rest was done by a script: look up each name near the place, fit, throw out names that do not fit.

| Map | Names found | Names that agreed | Error when each point is guessed from the others |
| --- | --- | --- | --- |
| Bronx Zoo visitor map, winter 2025, a drawn picture with north to the right | 22 of 25 | 21; one false match was thrown out by itself | middle value 15 m, worst 56 m |
| Muir Woods trail map, few names, much of it lines | 11 of 12 | 6 | middle value 168 m, worst 463 m |

The place search failed at random for a few names in later runs. The zoo was run again with fewer names answered (19 at the least I looked at in full) and gave a middle value of 15 to 16 m. One Muir Woods name was never answered and is not counted.

So it works on a zoo and fails on a sparse trail map (**verified**, my own small test: two maps, clean files and not photographs, positions read by eye). A trail map would need its lines matched too.
A 2025 study of machines that read maps in order to place old written finds reports about 1 km average error (**verified**, abstract). That is a different and harder task, but it warns against trusting the machine without a check.
I searched in English, German, Spanish and Japanese, and in GitHub, and found nobody who does the lining up automatically for a photographed sign. The store search was partly refused (see below), so this is not proof.

**Best argument against it.**
- The most successful try reached 100,000 downloads in 15 years, and the eight others that anyone could use reached almost nobody. Easier lining up may not be what was missing.
- For most outings the ordinary map application is enough. Large theme parks and many zoos have their own application with a live map (**inference**, not checked).
- It works best exactly where the open map already knows every place, which is where it is needed least. Where the board knows more than the open map, there are fewer names to hold on to. The Muir Woods test shows this.
- A general assistant given the photograph and the location may say "you are near the reptile house". I did not test this. It would not give a moving dot.
- A wrong dot on a mountain is dangerous. It must show how sure it is, and refuse.
- It is a small pleasure a few times a year.

**Scores (1 to 10, mine).** People would use it 5. Need is real 5. Different now 7. Can be built 7.

Sources: https://doi.org/10.1145/1613858.1613876 , https://opensource.googleblog.com/2011/09/custom-maps-lets-you-take-posted-maps.html , https://play.google.com/store/apps/details?id=com.custommapsapp.android , https://groups.google.com/g/custom-maps-users , https://github.com/RyanFunk021/youAreHere , https://apps.apple.com/us/app/id1540707573

## Near misses

1. **"Where did I stop listening?"** (Now where was I?, CHI 2011, 17 citations.) A sensor on the skin noticed interruptions and marked the place in the audiobook, right 84% of the time (**verified**, abstract).
   - Need: listening led to more mind wandering than reading aloud or silently in a 2013 study (**verified**, abstract). Hacker News has comments such as "wearing down the skip back button, skipping back a minute every two minutes" (**verified**).
   - Tried: Book Mower (2014, last changed 2018, 55 US ratings) marks interruptions such as calls by itself. Audiobookshelf lists every stop and jump. Resonance (February 2026, 3 ratings) draws your route with markers for each pause (all **verified**). Spotify offers recaps of audiobooks (**reported**).
   - Why not: nothing new makes it work now. Earbuds that notice sleep pause the sound (**reported**), but I found no sign that other makers may use that signal. And tapping the last remembered line in a transcript does much of it (**inference**).
2. **Browse decades of your own e-mail for memories** (MUSE, UIST 2011, 63 citations). msgvault, begun in January 2026, archives and questions a lifetime of mail on your own machine and has 2,268 stars (**verified**, GitHub). It is alive and growing, though made for technical people. I could not read what became of MUSE itself.
3. **A box that prints a few of your old photographs at moments you do not expect** (Photobox, DIS 2012 and CHI 2014, 278 citations for the second). Google ran a trial of automatic monthly prints and ended it on 30 June 2020 (**verified**, 9to5Google), then brought it back (**reported**, TechCrunch headline). Its help page still describes 10 chosen photographs a month, US only (**verified**). A large company offers the main part; surprise and old pictures are what is missing.
4. **A glove that teaches a piano tune while you do something else** (Mobile Music Touch, CHI 2010, 116 citations). Better than hearing alone in a test with 16 people (**verified**, abstract). Needs a glove with a motor on each finger, and I found nobody selling one. Nothing is different: phones and watches cannot buzz each finger (**inference**).
5. **An exercise video that slows down and waits for you** (Reactive Video, UIST 2020, 38 citations). Works with existing videos (**verified**, abstract). Not dug: earlier work in this project covers help that keeps pace with your hands. The one GitHub search found nothing.
6. **Ask your phone something privately while on a call** (Blindsight, CHI 2008, 119 citations). The keypad is gone and speaker mode does it. Not dug.
7. **Numbers in the news put into terms you can grasp** (CHI 2016, 45 citations; more than 3,200 people, clear gain, **verified**, abstract). An assistant does it when asked. Not dug.
8. **What woke me in the night** (Lullaby, UbiComp 2012, 261 citations). One store search found only alarm clocks. Not dug: it needs several nights and a device by the bed.

Kept rows not dug at all: a radio that drifts through your own years of listening (OLO Radio), the drunkenness test on the phone, the screen edge that breathes slowly and the page that notices your mind has left. The last two were already examined by an earlier hunter in this project. So was finding your way by sound, which I therefore did not reopen.

## What I could not open

- Semantic Scholar: 429, too many requests without a key. DBLP: a page that checks for robots. Neither pursued.
- OpenAlex by cursor: needs a key. Page numbers used, as its message advises.
- Apple's store search: worked for part of the queries, then 403. Lookups of single apps worked. The German query and several English ones were never answered.
- Wikimedia Commons: 429. Geograph and npmaps.com: refused. So the test used clean maps from the zoo and the park service and not photographs of signs.
- PhoneArena, APKPure, Product Hunt, the bushwalking forum (which has a thread on this very wish): 403. A Reddit mirror: no connection. PubMed Central: a robot check.
- Stanford's archive of the MUSE papers and thesis: the files did not arrive.

## Counts

26 web searches of 35. About 55 tool calls. Languages: English, German, Spanish, Japanese.
