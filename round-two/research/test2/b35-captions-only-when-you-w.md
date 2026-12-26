# b35 Captions only when you would miss it: does it exist?

Notes by the researcher, 26 December 2026. Tags: verified (source opened), reported (a secondary source or a search summary says so), inference (own reasoning).

## Running log
- US 9,967,631, "Automated audio-based display indicia activation based on viewer preferences". Verified (claims and description read through a page summary): watches dialogue level and dialogue frequency against a preference profile made automatically from the viewer's past actions; turns captions on when the criteria are met and off when they no longer are; other triggers include ambient noise and the ratio of dialogue to music. This is the idea, in a granted patent.
- The page-opening tool was over its hourly limit for much of this run; addresses seen only in search results are tagged reported.
- Patent family found by search, titles only so far (reported): US 10,321,204 "Intelligent closed captioning" (published first as US20160014476A1); US 11,290,786 / 11,671,674 / 12,022,164 "Systems and methods for controlling closed captioning"; US 12,003,825 "Enhanced control of video subtitles"; US 10,965,888 "Subtitle presentation based on volume control"; US 10,743,079 "Systems and methods for providing subtitles based on language proficiency"; CN112684967A "A method and electronic device for subtitle display"; US 7,443,449 / 8,212,922 "Information display apparatus" ; US 7,467,088 / 7,925,509 "Closed caption control apparatus".
- Searches in Japanese, Korean, German, Chinese, Spanish for "subtitles only when the line cannot be heard": no product; results were Netflix dialogue-only subtitles, Live Caption, dual-subtitle add-ons, and Apple's captions after a skip back (reported).
- US 10,321,204, Lenovo (Singapore), filed 11 July 2014, granted 11 June 2019. Verified (page summary): captions stay off unless reduced audibility is detected; signals listed include the speech recogniser's confidence in the line falling below a threshold, very low volume, repeated rewinds, noise in the room, and phrases such as "I can't hear it"; a history of viewer feedback may refine it; actors who are hard to understand can be flagged. This is the inventor's exact "does a recogniser agree" measure, twelve years earlier. Granted claim 1 itself is narrower (room sound, trigger expression).
- US 9,967,631: application US20170134821A1, so filed 2015 to 2016 (inference from the number); owner not yet read.
- Bournemouth/BBC "Adaptive Subtitles" (CHI 2021) and "Why Do People Turn on Subtitles?" (IMX 2026) found by search; the ACM page refused.
- GitHub: repository search tool worked at first (only unrelated "adaptive subtitles" projects), then returned nothing even for common words, so its empty answers are not evidence. Web searches of GitHub found clausagerskov/Subtitle-Transcript-Refiner (reported: checks official subtitles against a recogniser with voice separation, a building block, not this use) and a request to the plezy player, issue 3319, "Auto-enable subtitles on short rewind / skip back" (reported).
- US 12,003,825, Amazon Technologies, one inventor, filed 21 September 2022, granted 4 June 2024. Verified (page summary of the description; claims not reached): a model takes text, sound, picture and viewer data and predicts the moments to turn subtitles on and off within a title; it can learn that explosions, crying, low voices and background noise make speech hard to follow; it learns from when viewers switch subtitles on or off. Whispering and rewinds are not mentioned. Amazon therefore has the idea, the data and the player. No sign found that it shipped.
- Studies found by search, not opened: Montero Perez and others, "Is less more?" (ReCALL); Mirzaei and others, partial and synchronized captioning (ReCALL 2017); "Useful but Distracting" (keyword highlights in captions); "Efficacy of different presentation modes" (full versus partial).
- Wanting, reported: NPR 17 April 2025 on a Preply survey, headline "More than half of Americans use subtitles because audio is 'muddled'"; an AP poll reported 27 September 2025.
- Montero Perez and others, ReCALL 2014. Verified (abstract only): 226 Flemish students of French; no captions 70, full captions 81, keyword captions 75. Full captions beat both others on global questions; keyword captions did no better than none and were rated highly distracting. Limits: foreign-language learners, single words rather than whole lines, chosen by meaning rather than by how hard they are to hear.

## Verdict: part only
No product, past or present, was found that picks out the hard lines and shows only those (inference from 30 web searches in English, Japanese, Korean, German, Chinese and Spanish). But the idea is not new:
- Lenovo wrote it down in 2014, including recogniser confidence as the measure of a hard line (verified).
- US 9,967,631 claims captions that go on and off by dialogue level against a profile learned from the viewer's past actions (verified).
- Amazon filed a version in 2022 that predicts on and off moments and learns from viewers (verified).
So "never done" holds only for a shipped product, and "it looks like a missing idea" is wrong. At least three separate filings had it; nothing found says why none shipped.

What well-used devices do: Apple TV shows captions after a skip back, and Roku has captions "on replay" and "on mute" (reported, from help-page and forum search results; neither page opened). That covers "I missed that". Missing: showing the line before you miss it, choosing by how hard the line is, and learning the viewer's ear.

The claimed change: a recogniser checking a line against the official text is plausible today, but the measure is a 2014 idea, and nothing found shows it matches what people actually miss. A good recogniser may follow lines that people do not (inference).

Do viewers prefer now-and-then lines? No study of native viewers was found that tests it. The nearest evidence points against: keyword captions were called highly distracting. Two directly relevant papers could not be opened: "Adaptive Subtitles" (CHI 2021) and "Why Do People Turn on Subtitles?" (IMX 2026). They should be read before this idea is chosen.

Wanting: many people turn subtitles on because speech is muddled (reported, Preply through NPR). A plezy player user asked for captions on skip back (reported). No evidence was found of people making partial subtitle files by hand, paying, or asking in numbers for this exact thing. The Straight Dope thread did not come up in search and was not read.

Could an outsider build it? Inference: yes for a home film server, by preparing a thinned subtitle file ahead of time; probably in a laptop browser where subtitles are drawn as text, though protected sound may block live listening; no inside streaming apps on a television, where only the maker of the service or device can.

Strongest honest form: a tool for people with their own film files that reads the film once, keeps only the lines most people would miss, and writes an extra subtitle track named "hard lines only" that any player can show, with one key to ask for more or fewer. Say openly that the idea is patented and unshipped, and test first whether viewers like it better than full captions or a skip back.

## Not done
- No store counts by country: no store listing does this job, and Apple's and Roku's features have no ratings of their own.
- Refused or out of budget: ACM page for the IMX 2026 paper, the CHI 2021 paper, Roku help page, US 12,022,164 family, CN112684967A, plezy issue 3319, a Substack piece titled "Closed captions: streamers now turn", the owner of US 9,967,631. Whether any patent is in force was not checked.
- Searches used: 30.
