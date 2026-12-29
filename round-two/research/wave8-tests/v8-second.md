# V8, second test: the weather told as one of your own days
By the researcher, 29 December 2026. Tags: verified, reported, inference.

## 1. The first test's decisive find, opened again
- Geuttae (그때 날씨; Weather Memories; あの日の天気; 那天的天氣), Apple id 6824156311, maker dongkyun kim. Verified at Apple's lookup: first version 5 Dec 2026 (Korea), 9 Dec elsewhere; 1.1.5 on 28 Dec 2026; 4 ratings in Korea (4.5), 0 in US, Japan, China, Taiwan, Germany, Britain, France.
- Its listing (verified, researcher's translation from Korean): "finds photos taken on days similar to today in my album. Tap a photo to see where it was taken that day and what the temperature was"; "If you allow photos, the iPhone matches the date and place of shooting against past weather records"; "decorate a home-screen widget with my photos and check the weather on the lock screen too". That is the idea, including the widget and no logging.
- Release note of 28 Dec (verified): when no similar-day picture of people or scenery exists, it now also finds indoor or food photos. So the maker met the exact weakness named in the idea's "argument against".

## 2. The first test's leads, opened (Apple lookup, verified)
- Climate Closet (14 May 2026, 3 US ratings): wardrobe of photographed items, no past days. Not the thing.
- Layers: Weather to Wear (11 Feb 2026, 6 US): generic advice. Not the thing.
- WeatherFrame (3 Jun 2026, 0): stamps weather onto a photo; the reverse.
- Clbak (2021, 352 Korean ratings): outfit judging. Listing not read beyond its title.
- Whenther 웬더 (id 6756817322, 29 Apr 2026, 0 ratings): the subtitle says "felt experience, what did I wear last week"; the present listing describes an ordinary weather app.

## 3. A second, independent copy the first test did not name
- outfit-rewind (github.com/Ch9loe-2/outfit-rewind), by Ch9loe-2, repository created 17 Oct 2026, 0 stars on 29 Dec 2026 (verified, GitHub search). Seven weeks before Geuttae. README read in full (verified, researcher's translation from Chinese): "What to wear today, and what you wore on the days when the weather was about the same." It reads today's weather and "finds, in the album on your own device, the days since 2015 whose felt temperature, wind and humidity are most like today". It parses time and GPS from each photo, fetches Open-Meteo history, ranks days on weighted weather measures, and shows "the three days most like today" on the first page. No photo is uploaded.
- It is live at ch9loe-2.github.io/outfit-rewind (verified: the page answers; its title and description say the same). It is an installable web page, so the data source and method are those of V8 and it is not tied to iPhone. Its limits in its own words: "a browser cannot read the whole album: on a desktop choose a folder, on iOS only pick in batches (the full library needs a native shell)".
- No use figure exists beyond 0 stars.

## 4. Others found
- PhotoCast (github.com/esaltzm/photocast): README read. Upload photos, fetches past weather by EXIF, sorts photos by a weather measure. Made for a hiker's memories; no matching with today's forecast (verified). Date not read (GitHub refused later requests); the demo video is numbered 772202365, so probably 2022 (inference).
- Weather Memory (Surging River Technology, Apple id 6698862497, 23 Sep 2024, last version 27 Sep 2024, 0 ratings in the US and Canada): "When you meet a rainy day, will you remember the peace under the roof of a certain house". Sky photos and moods are recorded by hand and shown under the matching weather (verified, listing). The same feeling, but logged; apparently left after four days (inference from the version dates). No maker's word on why.
- Yestoday: Weather & OOTD (Apple id 6755460234, 10 Dec 2025, 3 US ratings): logged outfits "to remember what to wear in similar weather" (verified).
- EverPic (Apple id 1553743444, 2021, version of 3 Nov 2026, 0 US ratings): weather of the day a photo was taken; the reverse (verified).
- Google Photos wardrobe: scans the photo library of the last 4 years for clothes (verified, Google help page; Brazil, India, US; "rolls out to Google AI Pro and Ultra subscribers, as well as other select users"). An outfit suggestion called "Build a fit" was found in unfinished code and was not live (reported, Android Authority, 18 Nov 2026); whether it will use weather is unknown.
- US patent 9386432 (Yahoo, filed 12 Aug 2013, listed as expired for unpaid fees): claim 1 read. Shows an image of a place that matches the current weather, from an image collection, widening the area if none is found (verified). Not the person's own days, but near.

## 5. The ability
- Google Play (verified): "Apps whose core functionality revolves around broad access to Photos and Videos may use the permissions above." Android (verified): an app that "needs to retrieve unredacted EXIF metadata from photos" must declare ACCESS_MEDIA_LOCATION and ask at run time, and "there is no guarantee that your" app always has it. So on Android the place of a photo needs a second permission.
- On iPhone the existing app shows that it can be done.

## 6. Need and history
- No study underlies the idea. Nothing found shows a person asking for the forecast as a remembered day. Every nearer product sells it as clothing help.
- No maker's account of a failure was found, and both exact copies are under three months old. "Tried but failed" cannot be shown.

## 7. Google Play and the origin, checked late
- The three Android leads were opened (verified): Dressday (100+ downloads), ClothesUp (10K+), Penderie (5+). All build a wardrobe from photographed items and suggest an outfit for the weather. None looks up past days in the photo library.
- Google Play's own search, four wordings (two English, one Korean, one Japanese), returned general weather apps and no copy by name (verified; listings not opened one by one). So no Android app in a store was found; outfit-rewind runs in an Android browser (inference from its README).
- "YesterWeather, 117 ratings in China": confirmed. Apple id 1560839449, sold in China as 昨天的天气, first version 7 Apr 2021, 117 ratings (verified). It compares today with yesterday and says nothing about photos in its title.

## 7b. Not checked
- Fast Company 1670137 (an iPhone app matching outfits to weather): page refused. Most Apple searches were refused (403). PhotoPrev, a 2015 paper on finding personal photos again by context (doi 10.1007/s11390-015-1536-z): title only.

## 8. Verdict
- "few users" (it exists twice, hardly used). Not never done; not a documented failure. New or different 1, people would use 4.
- Strongest honest form: none that is new. The remaining difference is a caption naming the day and the companion, plus an Android or watch version.
