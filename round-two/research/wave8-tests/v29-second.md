# V29, second test. The dub that steps aside

Tags: verified (source opened), reported (secondary source), inference (own reasoning).

## Leads left by the first researcher
- Dual-Listen (chiprgmj, Chrome and Firefox): README read in full (verified). It plays the English original in one ear and the Korean dub in the other at the same time. Modes: split, both, English only, Korean only. No choice of sentences. It picks the audio track through undocumented player functions, `getAvailableAudioTracks` and `setAudioTrack`, and says it "may break when YouTube updates". It is not in the Chrome store.
- Tiseer (anwer2222): README is only the untouched Next.js template (verified). It says nothing about mixing.
- asmr-dubber (EveningStudy): README read (verified). It dubs a whole file; "a sentence can keep its original voice" by hand, one sentence at a time, in an editor. No automatic choice by the listener's level.
- YT-Language-Loop (imkhan3): the GitHub page could not be read (page tool at its limit twice; programme interface closed to this repository). But the same thing stands in Firefox's add-on register as "youtube-language-loop", created 24 November 2026, 2 daily users, 0 ratings (verified). Whole description: "Configure subtitle block looping, audio dubbing, and speed ramping for language learning for YouTube." So it loops blocks of subtitles and changes the sound track by a setting the user makes; nothing says that it chooses sentences by difficulty (inference; the settings themselves were not seen).
- AcrossCast (Apple 6504446850, first version 25 February 2026, 1 US rating): "Switch between original / translated / dual modes. Use the view that works best" (verified). "View" suggests that dual concerns text; the listing does not say what is heard.
- Ries (Firefox 24 daily users, May 2025): does the reverse on pages and videos, puts English into content in your own language at your level (verified, its listing).
- Full live dubbing is now crowded: AutoDub 3,793 daily Firefox users, EarDub 688, Dubingo 400, Dublyme 382, and dozens with under 50, most of them made since August 2026 (verified, Firefox register, 29 December 2026). None of the summaries read offers dubbing of some sentences only.

## New products found by the second search (listings read, 29 December 2026; all verified unless tagged)
- PolyCast: the maker's post on V2EX of 23 December 2026 adds a fact the first test lacked: besides switching between Chinese and original at any time, it has a fixed alternating mode, one English sentence and then one Chinese sentence. Not chosen by difficulty.
- NativePod (Apple 6753113958, 9 October 2025, 1 rating in China): "two-language mix: original and translation play at the same time, the balance follows your setting", 36 languages. A slider, but of loudness for the whole programme.
- Transwise (China, 10 July 2026, 2 ratings): switch between original and Chinese sound, "first understand, then go back to the original".
- LemonCast (Japan, 20 July 2026, 0 ratings): both tracks, sentence-by-sentence steps, repeat "only the part you did not catch". The repeat is by hand.
- Voizen (Japan, 20 August 2026, 0 ratings): one-tap switch between original and translated voice; says it is for listening while cooking and doing housework.
- SquareCast (12 June 2025, 0 in China): dub in 59 languages, one key back to the original.
- VidLingo, CROON, Livdub: full dub with the original kept underneath; 0 ratings each.

## The nearest thing in research: a player that switches to the dub only when the viewer needs it
"Don't Wanna Miss a Thing: Gaze-Aware Implicit Interventions for Distraction Recovery in Foreign-Language Videos", Ahmed, Leung, Shimabukuro, Collins, 28 May 2026, doi 10.1145/3806029. The abstract (read through OpenAlex) says: a player in a foreign language that reacts to where the eyes are, with three aids, one of them "audio language switching (dubbing)"; 24 participants; "The benefit of dubbing was limited, resulting in additional cognitive load during the process" (verified, abstract). The publisher refused the full text (403).
The authors' own project page was read in full (verified, https://vialab.github.io/DontWannaMissAThing/). "Instead of halting playback, the audio invisibly cuts to an English text-to-speech dub when you look away". So: original voice by default, dub only for the stretch where the viewer would lose the thread, chosen by the machine. The trigger is the eyes leaving the subtitles, not the difficulty of the sentence. Findings: comprehension "not statistically improved over the standard video player" for any aid; pausing was "heavily favored"; dubbing was "intermediate"; the ordinary player with subtitles did worst on recovery. "Abrupt modality transitions (like audio dubbing) can overload working memory for non-fluent viewers managing dual-language processing". Limits stated: short videos, controlled room, viewers "non-fluent in Spanish/Italian but fluent in English", so not the half-knower of the idea. Source code is public; no sign of a product (inference: only this page and the abstract were seen, the 18-page paper was not).
Consequence: the sentence "nobody has tested whether a voice that keeps changing is pleasant" no longer holds. A near form was tested in 2026 with a lukewarm result.

## The Polish survey, read in full (Flis and Szarkowska 2024)
1,291 valid answers, online, mean age 27.6, 77.4% women, 85% under 36. 79.6% like subtitles best, 12.8% voice-over, 7.6% dubbing (verified). Housework: quoted from open comments, "If a film is a background for another activity (e.g., housework...) then [I prefer] voice-over"; the conclusion adds knitting, laundry and tiredness. The number who said so is not given. People switch mode by occasion; no one is reported as wanting a mix inside one film, and the questionnaire did not ask. Part of the PDF has a damaged text layer and was read by substituting letters.

- DubSound (Chrome, 25 users, 9 March 2026): full dub with two loudness sliders. No choice of sentences (verified).

## May an outside developer do it? (YouTube's own pages, opened)
- Developer Policies: products must not "separate, isolate, or modify the audio or video components of any YouTube audiovisual content made available as part of, or in connection with, YouTube API Services. For example, you must not apply alternate audio tracks to videos" (verified). They also forbid playing from "a background player, meaning a player that is not displayed in the page, tab, or screen that the user is viewing" (verified).
- The embedded-player reference has no mention of "audio track" (verified, whole text searched).
- Dual-Listen does switch tracks, by undocumented functions, and warns that it may break (verified, its README). So it is possible on a computer, but not with permission. An add-on that does not use YouTube's programme interface may stand outside these policies; that was not settled (inference).
- An own podcast player that holds both files avoids all this (inference).

## Other evidence
- The maker of EarDub (sspai, 16 December 2026) is the person the idea describes: he "can understand part" of the English, lessons last one or two hours, subtitles tire him and take his eyes off the code. He built a full Chinese dub with the original turned down, not a mix (verified). The need for ears instead of eyes is real; his answer to it was the full dub.
- Lee and Levine, "The effects of instructor language choice on second language vocabulary learning and listening comprehension" (2018, doi 10.1177/1362168818770910): only the abstract was read. A teacher briefly switching to the learners' own language for vocabulary helped intermediate learners most. It favours short help in one's own language, but it concerns a teacher in a class, words and not whole sentences, and no voice laid over a speaker. Nothing rests on it.
- US11783836B2 (filed 2020): detects that a person has trouble understanding a speaker in a meeting and gives captions or audio help to that person only. Claim 1 rests on the user asking for help. Same thought for meetings, not a dub of a show, no product found (verified for the claim).

## Where it was looked
18 web searches (English, Chinese, Japanese, Korean, German with Spanish, one aimed at Google Play); Firefox add-on register, 10 queries; GitHub repository search, 25 queries (names and descriptions); Apple search in the US, Japan, South Korea, China, Brazil (about half the queries refused; Germany, Spain and Taiwan refused outright) and about 25 listings by number; Hacker News, 7 queries; OpenAlex, 11 queries; arXiv, 6 (one refused).
Not opened: the GitHub page of YT-Language-Loop (limit of the page tool, three tries); the full text of the gaze study (publisher refused); the full text of Lee and Levine (repository gave no file); Google Play's own search (only through web search); patents US10984667 and family, "dual mode presentation of content in a target language" (title only, Jiveworld, file unreadable); Alunea and Steeping for Chrome.

## Verdict
Not found as a product. New or different 6, people would use 3.
- No product speaks only the sentences that this listener would lose. Found instead: every sentence twice (Bayt, PolyCast, Glisten), both voices at once (NativePod, Dual-Listen), a switch worked by hand (Transwise, Voizen, LemonCast, SquareCast), or loops (YT-Language-Loop).
- The idea itself is not untouched: a laboratory player of May 2026 keeps the original and cuts to the dub on its own when the viewer loses the thread, with a different trigger. "Never done" is true of products only.
- Why nobody sells it: partly a missing idea, partly a good reason not to. The one trial of a voice that cuts in found little benefit and more mental load; YouTube's rules forbid the natural form; half-knowers seen in the evidence choose subtitles, or the full dub.
- The defence offered for this changed form (the real speaker's voice stays) answers the objection that the foreign words were artificial. It does not answer that nobody asked for a mix.

Strongest honest form: an own podcast player, not a YouTube add-on, for listening with busy hands. It plays the original. One tap on the earbud pauses the speaker, says the last sentence in your language, and goes on. Pausing matters, since pausing was the aid that people in the trial favoured most. Only later, from your taps, does it offer to help before you ask. That is a good feature for people who half know a language, and existing podcast translators, which already hold both tracks cut by sentence, could add it soon.
