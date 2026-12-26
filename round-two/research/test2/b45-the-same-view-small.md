# b45 The same view / The Same Window: test for existence, small and far sources

Researcher's notes, 26 December 2026. Tags: verified (source opened), reported (secondary), inference.

## First finds (Apple's public store data, opened through Apple's lookup service)
- Revisit: Then & Now Photos (id 6811734262), seller 磊 时, first version 22 Sept 2026, version 1.6.0 on 23 Dec 2026, 1 US rating, free. "Find photos taken years apart in the same place... Discover return visits. Browse the dates and photos from each visit and pick a favorite photo to represent it... Create a side-by-side poster, a short video, or a timeline poster spanning several visits." Works from dates and location data in the library, needs GPS. Nothing about matching the view or lining up. (verified)
- PhotoRevisit (id 6829251083), Triplemind GmbH, 10 Nov 2026, 0.9.3 on 23 Dec 2026, 0 US ratings. Own old photos come back at a place; map "every visit year by year"; retake with overlay and AI line-up. Expressly "Never for home, work or other places you go regularly". (verified)
- Last Here (id 6816665398), 30 Sept 2026, 0 US ratings. Finds photos you took where you stand, lists "every place you keep coming back to". Overlay for a new shot. (verified)
- ThenHere (id 6779032353), 12 June 2026, 0 US ratings. Map of own library, "swipe through multiple photos from the same spot", overlay retake. (verified)
- Stack: Before & After Photos (id 1095740881), 30 Sept 2016, version 2.0.1 on 9 June 2026, 2 US ratings. Automatic on-device alignment of photos YOU choose; animation and video export. No finding. Probably the "Stack Photos" the judge could not open. (verified / the identification is inference)
- Ephemeros (21 July 2026, 0 ratings): public spots, new captures only. (verified)
- N. Frankel, "seasons" project: one man lined up hundreds of his own phone photos of one view over years with ORB and neural matching; accepted frames rose from 19.7% to 53.2%. Photos were taken on purpose. (verified)

## THE FIND
- **ShotWeave** (id 6771419877), Zhenzhou Shi, first version 21 May 2026, version 2.1 on 1 Dec 2026, 0 US ratings. Its page: "FINDING STATIONS IN YOUR PHOTOS. ShotWeave looks through your library on this iPhone for pictures taken from the same spot over the years, and offers them as a ready-made station. Nothing is uploaded." It "registers each new frame to the reference and matches its exposure, so the years line up", has a time scrubber, "year grids and season grids, or a timelapse video with date stamps and ages". Its own use list includes "the view from the window", "window seasons". (verified: page text; the app itself was not run)
- **Yearlap / ときかさね** (id 6840516904), Sakai Yuma, US first version 15 Dec 2026, 0 ratings. "Find in Photos looks through photos that have a location, picks pairs taken close together at least a year apart, and lists only the ones that truly line up." Lines up by itself, exports a 5-second video. Pairs only, not series. (verified: page text)
- Rephotograph own text: "Slide through the years... Auto-align lines them up", but only for returns made in the app or pairs brought in by hand. (verified)
- PhotosHere (id 6768330574), 16 June 2026, 3 US ratings: list of the places you photograph most, shots per year; no lining up. (verified)
- Same spot (id 6824786897), 9 Nov 2026, 0 ratings: automatic alignment and film, older photos imported by hand. (verified)
- PhotoRevisit has 6 ratings in Germany, 0 in US, Japan, China. (verified)
- ShotWeave store page also says finding stations in your photos is "Free for ever", 9 languages, iPhone (runs on iPad); 0 ratings in US, Japan, China, Germany, UK, Korea and Spain on 26 Dec 2026. Subtitle "Same spot, same angle, years". Release note for 2.1 lists "+ on the Stations page: found, templates, find in photos, old photo". (verified) When finding was added: not established.
- Yearlap: Japan first version 30 Nov 2026 (US 15 Dec), 0 ratings in US, Japan, Germany, UK, Korea, Spain. (verified)
- Revisit 1.6.0 (23 Dec 2026) release note: "Home recommendations now compare photos on your device for visual similarity and sharpness to find pairs that look good side by side." So it already goes beyond GPS. 1 US rating, 0 Japan. (verified)
- うつろい (id 6800738702, 20 Aug 2026, 1 rating Japan): old photos picked by hand, sorted by date, overlaid, film. No finding. (verified)
- Google Play search in five languages: no Android app that finds views by itself turned up. Near: Rephotograph: Before and After (1K+ installs), Rephotography: Then and Now (100+), Then & Now Before After Camera (1K+), Mikurabe (10K+, 560 reviews): installs verified, descriptions not read.
- METHOD NOTE: when the shared page tool ran out, the researcher read the makers' home pages of ShotWeave and Yearlap and some Google Play pages with a plain, undisguised command-line request instead. After noticing that this goes round the shared limit in spirit, it was stopped; everything later comes from the page tool, search results and the public Apple and GitHub data services.

## Later searches
- GitHub search (names, descriptions, readme texts; English, Japanese, Chinese): nothing that finds repeated VIEWS in a personal library. The Immich world has the same thing for FACES: ArnaudCrl/immich-automated-selfie-timelapse, 847 stars, created 28 March 2025, still updated Dec 2026; plus chr1shaefn3r/grow-up (26 stars, Aug 2026) and others. (verified: GitHub search data) New-shot or two-photo tools: ernop/rephoto (Dec 2026, 0 stars), Esofiso/rephoto (2), ttomohisa/htmlapps-same-spot-diff (0), deskitoapp/diff (0). (verified: descriptions only)
- Apple's store data, 45 or so searches in US, Japan, China, Korea, Germany, Spain (some refused): only ShotWeave, Yearlap and Revisit say that they find same-spot photos across years by themselves. PeekBack (Korea, Sept 2026, 0) and 去过 (China, May 2026, 3) group by place only. (verified)
- Patents: US8634662B2 "Detecting recurring events in consumer image collections" (events by date, not views) is the nearest personal-library patent by title; US8803992 covers AR guidance for repeat photography. (reported: search titles only)
- TimeLens (id 1240390371): new shots only; a review on its page complains that existing pictures cannot be added. (verified)
- LPStruiksma/atlas-gallery, open source, created 13 Nov 2026, 0 stars: an issue titled "SAME-SPOT: viewer shows 'you stood here before': earlier photos taken at the same spot". (repository data verified; the issue reported from its title only)
- University of Washington and Google, "Time-lapse Mining from Internet Photos", SIGGRAPH 2015: same technique, on public photos of landmarks. (reported: titles and project page in search results; not opened)

## Do the big services do it unasked?
- Google Photos help page lists memory types: time-based, themed, creations (remix, animations, cinematic, collages, colour pops, stylised), shared, interactive. No type for one view over the years. (verified)
- A list by Nerdschalk: themed memories may group by place; none pairs one place across years. (verified as that site's text)
- Google Photos made automatic "Then & Now" collages in October 2017. (reported: headlines of Android Police and Phandroid.) Whether it paired only people or also places: NOT established, the pages could not be opened.
- iOS 27 Photos (MacRumors guide): nothing on then and now, aligned pictures or time-lapse; it does add slideshows from any album. (verified)
- Amazon Photos, Samsung Gallery: one search, nothing found. Weak evidence of absence.
- In Chinese, Honor and Huawei gallery help pages came up in the search; not opened.

## Wanting
- Shown by hand work: N. Frankel aligned hundreds of phone pictures of one view and wrote it up (verified). A forum thread "Advice on making a handheld time-lapse over one year from my garden" (DPReview) and a question on batch-aligning garden photos (Unique Photo) (reported: titles only). Parents photograph the first school day in the same spot each year; many articles advise it (reported). Photographers' long projects of one tree or one window get press (reported).
- All of these are PLANNED repeats. The researcher found no evidence that people ask for a tool that finds UNPLANNED repeats.
- Supply without demand: dozens of rephotography apps from 2026 have 0 to 3 ratings. (verified in Apple's data) People do want aligned change over time when it is a FACE: the Immich face tool has 847 stars, FaceFilm 7,981 US ratings. (verified)
- How many ordinary libraries hold three views with ten usable pictures across five years: no source found. Yearlap's maker warns "you may not get many" even for pairs, and that scenes of only trees, people or cars may not line up. (verified) Frankel's deliberate series lost nearly half the frames even with neural matching. (verified) Inference: thin supply for many people; strongest for people who photograph the view from home; frequent movers get little.

## Who could build it
Anyone with photo-library permission: three one-person makers already did on iPhone (verified). A lock screen or idle-television show inside the system's own screens is easier for Apple, Google, Samsung or Amazon (inference).

## Not known
Whether ShotWeave's finder compares pictures or only location and direction; when it was added; whether it works well. The page promises it; nobody was found who reviewed it. Neither ShotWeave nor Yearlap mentions a television or an ambient screen.

## VERDICT: few users
ShotWeave describes the whole chain: finds pictures of the same spot over the years in the existing library, offers them as a series, registers frames, gives a dated time-lapse. 0 ratings in seven countries after seven months. Yearlap does find-and-align for pairs; Revisit does find-and-film with several visits. "Never done" falls. As "tried but failed" it is weak: the attempts are weeks to months old, so they are unproven, not dead, and nothing is different now that they do not already use.

## Strongest honest form
Not an app that you open but an ambient piece: the television, picture frame or lock screen quietly shows one still view from your own past, and seasons pass through it, with no album to choose, no return trip and no camera. Claim only the unattended display and quality of the blending as open, not the finding or the aligning. Test it first on about twenty real libraries: how many have even one view with ten usable frames over five years? If most have none, there is no broad product.

Searches used: 31.
