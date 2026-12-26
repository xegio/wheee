# The adverts turn to rain: the rules, the makers' own words, and the ruling

Notes by the researcher, 26 December 2026. Tags: **verified** = opened the source and it says so; **reported** = a secondary source or a search result says so; **inference** = own reasoning.
Read first: the two b20 notes and `invent/hear-adverts-eye.md`. The job is to settle their disagreement.

## Log of findings

- Apple's entitlement page (stored copy, 1 December 2026) opened. Its only sentence of substance in that copy: "An array of media sharing protocol identifiers that an extension supports." Nothing seen there on who may have it, how to ask, or what is forbidden; the full text needs another copy of the page. **verified**
- **The full text of the same page (Markdown copy, 21 December 2026) opened. New, and neither earlier note had it.** It is for adding "a third-party media sharing protocol into the system route picker". "An app that holds this entitlement can't hold any other managed entitlements." "**The container app's sole purpose must be the delivery and installation of the media device extension.**" So the app may be nothing but the wrapper of the sound device: it could not also be a radio player or a podcast library. It does not say that hardware is needed, and says nothing on changing sound or on adverts. It gives no way to apply. **verified**
- Apple Developer Forums thread 832161 opened (iOS 27 beta time, stored copy without a date): a developer with an identifier "media-device-protocol.myradio" finds his extension "missing required entitlement, dropping!" and asks what else is needed and "how is it obtained?". In the copy read, nobody has answered, Apple included. So there is no public ruling from Apple there. **verified**
- **Auddia, annual report for 2024 (SEC), first 100,000 characters read, not the financial discussion.** faidr "is in the beginning phases of rolling out subscription products to users"; "a strong 30-day retention rate of above 20%"; net loss 8,722,039 dollars in 2024 and 8,807,496 in 2023; cash 2.7 million at the end of 2024, "substantial doubt about our ability to continue as a going concern". No faidr user or subscriber count in the part read. The 1.6 million monthly users in it belong to the older platform of 2014 to 2020 (one app for each radio station), whose limit the company does name: "the number of consumers willing to download an individual radio station app is small." It gives no reason in that part for few faidr users. It warns that station owners "may object" to listeners controlling the adverts, and copyright owners to the buffering. **verified**
- **Adblock Radio's own page opened: the maker's farewell exists, and it names the cause.** "From 2015 to 2019, Adblock Radio has offered a live radio player that was able to skip ads." "The player is not available anymore and the author has moved on to other topics." "The venture has fallen in a Bermuda triangle (!) between: what listeners were willing to pay for," and, in the page tool's summary of the rest of that sentence, what the author was able to build, and what the media companies' lawyers had not blocked or would not have blocked. The detection code is published. **verified** (first item quoted word for word; the other two paraphrased by the page tool)
  So the cause of death is KNOWN, in the maker's words, and there are three: pay, buildability, and lawyers. The second earlier note ("cause not known") is overturned on this point. "It needed its own player" is not among the reasons he gives.
- **Auddia, quarterly report to 30 September 2023 (SEC), financial statements read.** Revenue: 0 dollars in the nine months of 2023 and 0 in the nine months of 2022, two years after faidr's launch. Sales and marketing 765,176 dollars in nine months of 2023, down from 1,396,010. "There is no revenue recognized for unpaid trial subscriptions." **verified**
- Rest of that quarterly report: marketing fell because of "reduced staffing, consulting expense, and marketing and promotions costs"; the company would "look to generate revenue through customer acquisition, retention, and subscription conversion". No number of faidr users, no reason for few. **verified** for the parts read
- Adblock Radio, post of 6 February 2019: 79 stations in 13 countries, ten newly added, each needing upkeep; asks listeners to report errors and maintainers to help; installing the filter alone "still tricky"; wanted it inside other people's devices and apps as a building block. So the maker himself saw his own player as a limit in 2019 (last sentence **inference**). **verified** as summarised by the page tool
- **App Review Guidelines opened (copy of 26 December 2026), rules up to 5.1.4 seen.** 2.5.1: "Apps should use APIs and frameworks for their intended purposes and indicate that integration in their app description." 2.5.9 bars apps that alter "native user interface elements or behaviors". 4.4: extensions "may not include marketing, advertising, or in-app purchases". No rule in that part names apps that quiet or cover adverts in other apps, or the Media Device extension. So there is no ban by name and no permission by name; 2.5.1 is the rule a reviewer could use. **verified** (what a reviewer would do: **inference**)
- Same guidelines, last part: 5.2.2, "If your app uses, accesses, monetizes access to, or displays content from a third-party service, ensure that you are specifically permitted to do so under the service's terms of use. Authorization must be provided upon request." 5.2.3 bars saving, converting or downloading other services' media without their leave. No rule read names adverts in other apps or sound routing. If a radio company complained, 5.2.2 is the text it would point to (last sentence **inference**). **verified**
- **EffectDeck's maker, talk (Japanese, copy of 16 October 2026), opened.** The fault in the forum thread was a technical one: the entitlement had to be an array with one element in the extension, and the first upload failed (ITMS-91183, "Missing entitlement", 16 September) until the host app carried it as well. App Store review and appearance in the store: 17 September 2026. He describes no special request to Apple and no refusal. Whether Apple's reviewers understood that the "device" is the phone itself: not stated. **verified** as his statements, through the page tool's summary
- **Five small makers' sound apps on this route (four sold under one person's name; the seller of Sound Relay was not noted) are in the US App Store now** (Apple's public store lookup, 26 December 2026, **verified**; US ratings). All free, all need iOS 27, all equalizers or effects:

| App | First version | US ratings | Average |
|---|---|---|---|
| AurisPEQ | 11 Nov 2026 | 39 | 4.87 |
| EffectDeck | 17 Sept 2026 | 23 | 4.83 |
| Sound Relay Equalizer | 11 Nov 2026 | 20 | not noted |
| RippleFX | 5 Nov 2026 | 14 | 5.0 |
| Audiomaxxer | 12 Dec 2026 | 6 | 4.33 |

  Their store texts say openly what they do. EffectDeck: the sound "is handed over, processed, and played back on the same device". AurisPEQ: "It shows up in Control Center as an audio output, like a speaker." So Apple's reviewers were told, and let them through, several times over three months. None mentions adverts in the text read.
  Known limits in the same texts: the app must stay in the background, and be chosen again after it is closed; Spotify with Canvas on, or a YouTube video, can break the connection; AurisPEQ does not work through CarPlay; Sound Relay does not play on AirPlay speakers, Audiomaxxer says it does.

## Answers to the four questions

**1. Can an app with no hardware get it, take another app's sound and play it back changed on the same phone? Yes.** Five have (verified). The written purpose is a "third-party media sharing protocol", and the app may be nothing else than the wrapper of that sound device (verified), so this is tolerated use, not promised use; Apple could end it under 2.5.1 (inference). **For adverts: not known.** No rule read names it, no such app was found, and 5.2.2 (permission under the other service's terms) gives a radio company something to point at (inference).

**The sleep effect for any app's sound: yes, a small maker can build it today.** It is the same kind of thing the five apps do: a slow muffling and fading of the sound. It touches nobody's adverts, so the special risk above does not arise (inference). EffectDeck already lets the owner load a script or plug-in that could do it by hand (its text: "write it as a JSFX script"; that this covers sleep is inference). Limits: the app must stay in the background, sound from video may drop out, and the app may do nothing else than this. Not tested by hand.

**2. Why did Adblock Radio stop? Known, in its maker's words:** the space between what listeners would pay for, what he could build, and what media companies' lawyers would let through. It ran from 2015 to 2019. (verified)

**3. faidr.** Alive, so not a death, but a commercial failure on paper: revenue 0 in the first nine months of 2022 and of 2023, losses of about 8.8 and 8.7 million dollars in 2023 and 2024, doubt about survival, and in August 2025 the paid features made free (the last from the earlier notes). The parts of the reports read give no count of faidr users and no reason. The company's stated reason, few people will download an app for a single station, is about its older product. **Why few came to faidr: NOT KNOWN.** Not read: the financial discussion for 2024, the annual report for 2025, and the other quarterly reports.

**4. Does it meet the person's words?**

| The person asks | Answer |
|---|---|
| Who tried, when, what happened | Adblock Radio, France, 2015 to 2019, own live player for 79 stations in 13 countries, closed |
| Why it failed, with evidence | Known: pay, buildability, lawyers (maker's page) |
| What is different now | Since September 2026 an app can sit behind any player on an iPhone. The maker need not fetch, buffer or pass on a station's stream, keep a player or run servers |
| Does that touch the cause? | *Buildability*: half. The sound path and the player are solved; telling adverts from programme is not. He had to keep a model for each station; the one maker found doing it on playback sound (kalistom) trained on a single programme. *Lawyers*: partly. No stream is copied or passed on, but the complaint can now go to Apple. *Pay*: no. It only stops mattering if the maker wants no income. (all inference) |

## The two sides

**Strongest honest form.** Live radio only, on the iPhone, in the radio app you already use: the break goes to rain and the show comes back. It should name the stations it was measured on. Podcasts should be left out: skipping is better there and Overcast now sells it (earlier notes).

**Best argument against.** Two of the three things that killed it are still partly alive and the third is untouched: nobody has shown a detector that works on a station it was not trained on, a complaint to Apple could remove it in a day, and listeners would not pay. faidr did the same job for 13,000 US stations, free since 2025, and has 752 US ratings. The five new sound apps have 6 to 39 each. It needs iOS 27, live radio with adverts, listened to on an iPhone, and a choice made by hand: that is a small part of humanity, not the vast majority.

## Verdict

**Stands as tried but failed, in the narrow form only (live radio on the iPhone). Confidence 6 of 10.** The second earlier note said "falls" because every cause of failure was guessed. For Adblock Radio that is now wrong: the cause is in the maker's own words, and the change since September 2026 touches two of the three causes. The form first claimed, "any app's sound", for podcasts and music as well, should not be listed.
New or different: 5. People would use it: 4. It passes the history rule; it is weak on "valuable to the vast majority", which is a separate question for the judge.
**What would settle the rest, before any building:** (a) one hour each of ten stations the detector never heard, counting advert seconds covered and programme seconds wrongly covered; (b) one small advert-covering app sent to Apple for review.

## Studies
None relied on; none read. The case rests on makers' statements, company reports and Apple's rules, not on a measured effect in people's lives.

## Where I looked, and what could not be opened
23 web searches (English, one French, one Japanese); eight documents opened, some in two parts; one set of store lookups for the US only. The page allowance ran out repeatedly. Not opened: Auddia's annual report for 2025 and its 2025 and 2026 quarterly reports; the financial part of the 2024 report (the copy stops before it); Adblock Radio's design article; the Developer Program licence; the 2015 and 2017 cases of advert blockers removed by Apple; the Music Assistant issue. The forum copy was undated, so a later answer may exist.
