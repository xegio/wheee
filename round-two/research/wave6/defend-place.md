# Wave six, defence of three near misses: Y74, X26, W23

The researcher, 27 December 2026. Tags: verified (source opened), reported (secondary source or search extract), inference.

## 1. What the testers found and what the judges said was missing

**Y74 The way in one breath.** First test: died. LandmarkNavi (Japan, 2016) chose memorable routes in three cities as a public web demo; FromToMap (Sweden, 2010) gave fewest-turn routes; no cause of the end in any source. Second test: falls. Loci (October 2026) hides the map after a memorised loop; the remaining gap is a combination of parts. Judges (all three near miss, 4/4/6, 4/3/6, 4/4/6): nobody knows why the earlier ones stopped, so nothing can be said to be different; in strange places 70% prefer step-by-step guidance; a map maker could add a switch. **Missing: a named cause of failure, and proof that people used such a thing by choice.**

**X26 Where is that?** One test: falls. No product found; MIT prototype 2009 with 5 people in the final test; its makers do not say why it stopped; Google patent US 12,442,653 (October 2025) covers the core; photographs do not show what a person noticed in passing. Judges (all near miss, 5/3/5, 5/3/6, 5/3/5): need arises a few times a month, nobody asks for it, a dot on a map is enough, Google holds data, patent and assistant. **Missing: anybody asking, a daily occasion, a form outside the patent, a record larger than five people.**

**W23 Half an ear.** Two tests: not found; stands as never done (5, 3). Judges (all near miss, 5/3/5, 5/3/4, 6/3/5): only sports followers; nobody asked; a radio turned low plus goal alerts does most of it; the best sound-only model marks 2.87 times too many moments. **Missing: evidence of wanting, breadth, a trigger that does not over-fire.**

## 2. The search, as it went

### Y74: a product nobody in this project had found, LineDrive (2000 to 2005)
- verified (Agrawala and Stolte, SIGGRAPH 2001, results, feedback and conclusions read, https://graphics.stanford.edu/papers/routemaps/rtmaps.pdf): LineDrive, at Stanford, drew a whole route as one small sketch, like a map drawn by hand on a napkin: short streets drawn longer, long roads shorter, every turn visible at once. Public beta October 2000 to March 2001, "over 150,000 maps". 2,242 people filled in a form: 55.6% would use it instead of the standard directions, 43.5% along with them, 0.9% would stay with the standard. In March 2001 it became the DEFAULT driving directions of mapblast.com, which had 7,727 route requests on one test day. The authors say the respondents were self-selected. It is a form filled in by users, not a measure of repeated use.
- verified (same paper): the limit they name: off the route it gives nothing ("If the navigator accidently strays from the route, it can be difficult to find a way back onto it"); so nearly half wanted it beside an ordinary map. Made for trips under 100 miles in a region the driver knows.
- verified (Daniel Huffman, cartographer, 8 March 2011, https://somethingaboutmaps.wordpress.com/2011/03/08/remembering-linedrive/): "Microsoft bought MapBlast in 2002 and closed them down. They took the LineDrive technology and kept it going on their own map service, MSN Maps & Directions, until 2005", later services did not offer it; taken offline by October 2011. He says himself "I have never understood why it did not catch on", and guesses that people follow the words and use the map only for planning. He has drawn such a sketch by hand before every long trip since.
- verified: comments there and elsewhere: "I loved LineDrive. I miss it too" (August 2012); "I so miss these directions. Surely they're available again, as the patents have run out? ... M$ bought and killed the technology" (October 2020); "acquired and then buried by Microsoft" (J. Harrison, August 2011, https://edwardtufte.com/?p=505); "my favorite printable option" (Hacker News, February 2026). Against, at the same places: miss a turn and it is useless (two commenters).
- W23: verified (Garmin manual, 2020, updated August 2025): SiriusXM SportsFlash "alerts you to key plays from your favorite teams during a live game... you can tune to the broadcast and hear the play. When the SportsFlash alert ends, you can choose to return to the previous channel". Neither tester found this.
- X26: verified (Kim, Hullman, Agrawala, CHI 2016, study and limits read): a reading tool that explains distances and areas in an article by places near the reader. 40 paid workers, 400 trials: helpfulness 4.31 of 7 against 2.41 without and 3.63 with New York places. Self-reported, one sitting.
- verified (Google Patents page, stored copy, through the page tool): US 6,424,933 (Agrawala, Stolte; "non-uniform scaled mapping") went from Beeline LLC to Vicinity (2001) to Microsoft (2003 merger), priority 17 March 2000, shown as expired; the follow-up US 6,952,661 ("abstracting and visualizing a route map") shown as "Expired - Fee Related". Five continuations of the same family (US 7,076,409; 7,330,787; 7,437,279; 7,496,484; 7,542,882) are named there without status. inference: all lean on filings of March and November 2000, so the twenty years ended about 2020, plus any extension; not checked one by one.
- reported (search titles, AppleInsider and MacRumors, 11 August 2011): Apple applied for a patent on "schematic maps" in 2011, a later filing US 2013/0253829. Granted or not, and in force or not: NOT KNOWN; the page tool refused twice. This is a real open risk.
- verified (Galvao, Krukar, Schwering, 2021, open text, method, results, limits and conclusion read, https://pmc.ncbi.nlm.nih.gov/articles/PMC8437094): 54 people, driving simulator and a reading task, phone-size map. Schematic route map against the same map undistorted: 58% fewer zooms and 69% less panning while driving (70% and 43% in the reading task); no difference in wrong turns; weak signs of better memory of places. Limits: no traffic, car must stop to see the map, no comparison with spoken guidance, no use by choice.
- verified (StripeMaps, MobileHCI 2015, both studies read): the route straightened into one stripe on a watch. 16 students inside a building: 0.13 wrong turns a route with stripe and direction mark against 0.75 with step-by-step text (significant), and faster (180 against 197 seconds). 8 tourists liked it. Limits: indoor, students, text steps and not voice, nobody used it by choice.
- verified (Gigazine, 11 December 2007): ALPSLAB in Japan had a web tool that made a simple sketch map when you clicked along the way by hand and let you download it. Not automatic.
- Searches for a living copy: GitHub 8 wordings, web in English, Japanese and German, one search limited to the app stores and the code host: none draws an ordinary route as a scaled-by-turn sketch. Near: Guide-Map-Creator (GitHub, 2 October 2026, 0 stars, linear route maps for guide books), roadbooks for rallies, RouteDraw (1 US rating; you draw the route yourself).

### More on LineDrive and on today's need
- verified: Ask Slashdot, 20 October 2003, "Best Online Mapping Site?": the person asking says "I particularly like MapBlast's 'Line Drive' direction style"; one answer: "My vote is for Line Drive". verified (lawnext.com, July 2003): MapBlast was merged into MSN Maps after Microsoft bought Vicinity. reported (search title): Microsoft tried a second napkin-style map, "Destination Maps", in Bing in 2010; it needed Silverlight, a plug-in since abandoned. Why it ended was not found in Microsoft's words.
- verified (9to5Google, 25 February 2025): for a little over a week an update of Google Maps on car screens stopped showing the whole route before setting off; "quite a few CarPlay users have noted on Reddit" and Google repaired it. It shows that the glance at the whole route is missed when gone. No count.
- verified (Straight Dope forum, January 2024): "I still write down driving directions, although taken from Google usually... writing down directions help embed them in my brain"; another writes down the main points; another likes "being able to look at a map to get an overview of the route rather than rely on turn-by-turn GPS directions and the tiny map on my phone screen", and the same person disliked AAA's strip maps for locking him into one route.
- From wave five's test (not repeated here): 44% of 222 American users of walking navigation prefer looking at the whole route to step-by-step guidance (76% in places they know, 30% in strange ones).
- The researcher's own small count (verified as run; free OSRM service, 27 December 2026): 60 random car routes, 15 each in Bristol, Cologne, Denver and Osaka, median 13.7 km and 10 turns, fitted whole into a map area of 360 by 560 points as on a phone. Turns closer than 60 m counted as one. In 58 of 60 routes at least one stretch between two turns was under 10 points long, that is, invisible; 29% of all stretches were. So the overview that phones show today cannot be read as directions. What it does not show: that anybody minds, or that a sketch would be used. A first count without joining close turns gave 59 of 60 and 37%.

## 3. Changed forms tried

**Y74**
1. The whole way as one small sketch, redrawn from where you are (LineDrive's idea on a phone). Escapes both objections: a real public product with counted use, a named end, and things that are different now. PUT FORWARD.
2. A watch stripe. Same family as 1, one laboratory study; kept as a surface of 1, not a separate idea.
3. Memorable way for walks you will repeat, told once (the testers' own strongest form). Nothing new found; objection holds.

**X26**
1. The place in the news told from your own places. Not new to this project: the CHI 2016 paper is row 190 of wave four's reading and was ranked there. It was tried on 40 paid people, never released as far as found, no cause of the end known, and an assistant that knows your town answers the same question when asked. Not put forward.
2. Tapping ten known places once, one sentence per address. Nobody found asking. Google's patent and data stand. Not put forward.
3. Reversed: a sentence telling a visitor how to find YOU. Needs a second person's habits; landmark descriptions for addresses are already a Google service for developers. Not put forward.
Nothing handed back. The objection (a few times a month, nobody asks, a dot is enough) holds.

**W23**
1. Your own music until something happens, then the real commentary from just before it. SiriusXM's SportsFlash does nearly this, as an alert you accept: it was in Garmin, Kenwood, JVC and Acura manuals from about 2015 on (Garmin verified, the others reported). Use not found. This makes the idea weaker, not stronger: "step back to the start of the play" is an existing product feature. Whether SportsFlash still runs was not checked.
2. Match data as the trigger, to cure the over-firing. Sound reasoning, but it turns the idea into 1.
3. Beyond sport (rolling news, streams). Already on file as W10, "The traffic button, for anything", ranked below; no new fact.
Nothing handed back. The objection (sports followers only, nobody asks, a low radio does most of it) holds, and there is one more near copy.

## 4. The one idea put forward: "The whole way on a napkin" (Y74, changed form). Tried but failed.

What it is: before you set off you get one small drawing of your whole way, like a friend's sketch on a napkin: every turn large enough to read, the long dull stretch squeezed short. It stays on the lock screen or the car screen and is redrawn from where you are if you leave the way.

Who tried, when, what happened: Stanford (Agrawala, Stolte) and their firm Beeline, sold to Vicinity in 2001; default on MapBlast from March 2001; Microsoft bought Vicinity (2002 to 2003), kept it on MSN Maps to 2005, then no longer offered it; old page offline in 2011.
Why it ended: its only seller was bought and the buyer, who held the patents, did not carry it into its next map (cartographer's account and patent record). The maker's own words name its weak point: off the route it was no help. No Microsoft statement was found. inference: spoken navigation also took the job away from printed maps in the same years, and that is a rival explanation which cannot be ruled out.
What is different: (1) the patents of March 2000 are shown as expired; (2) free map data and routing let an outsider draw it, which needed a map company in 2001; (3) a phone knows where you are and can redraw, which answers the makers' own weak point; (4) phones show the whole route so small that about three in ten stretches vanish (own count above), so the gap is larger than on the paper of 2001.

Best argument against: free spoken guidance won, and it asks nothing of you. 99% liking LineDrive in a form filled in by volunteers in 2001 says nothing about people who now have a voice in the car. The cartographer who loved it "never understood why it did not catch on". Anyone who wants the overview has a poor but free one already. Patents have been dead since about 2020 and nobody rebuilt it, which suggests little pull. A map maker could add it as a switch. Exciting: only mildly. Apple's 2011 filing on schematic maps is unresolved.

Scores: different 6, people would use 4, can be built 7.

How to test cheaply: draw the sketch for the next ten trips of ten people, send it as a picture beside their usual map, and count how many ask for the eleventh.

## 5. Not done, could not open
Apple's schematic map patent (status unknown); Chabot's interviews of 2010 (refused); MetaFilter thread, AppleInsider and World Economic Forum pages (refused); Apple's store refused 8 of 12 wordings; Google Play only through one limited web search; what an assistant draws when asked for a sketch of a real route was not tested. Stanford thesis of 2001 not read. Web searches used: 21. Pages by the page tool: 4 tried, 2 read.
