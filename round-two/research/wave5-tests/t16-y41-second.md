# T16, second test: Y41 / Y53, the podcast that slowly turns into another language

Researcher: the researcher (second fresh test). Date: 27 December 2026.
Tags: verified = I opened the source and it says so; reported = a secondary source says so; inference = my own reasoning.

## Running notes

- GitHub, "diglot weave": 16 repositories; the ones from the last six months (AnsonLai/diglot, BarksAndBytes/DiglotWeave, duzui300/diglota, grumby42) are all for text. verified (GitHub's interface and each README).
- Quilingo and LingoBlend: text only, words spoken on tap. verified (their pages).
- EarDrift and PolyPod (Apple pages): transcripts, tap to translate, counting of hours. They leave the sound alone. verified.
- VoxCPM2 model card opened: "No language tag needed; input text in any supported language directly" and "audio-continuation cloning" are on it, Apache-2.0. It does not mention mixing two languages in one sentence in the part read. verified.
- **Lead that matters.** github.com/anwer2222/tiseer, "dubbing for gradual learning", made 14 July 2026, last change 22 July 2026, 0 stars (verified, GitHub's search). Its README is a bare template plus one command that joins four sound tracks to one film: "Arabic", "English", "Arabic High" (file lang_ar_hi.wav) and "Arabic Simple" (lang_ar_lo.wav), with four subtitle files (verified, README). Reading of it: a film with graded dubs between English and Arabic (inference; the notes also hold a pattern for picking out Arabic letters, which fits mixed lines, but "High" and "Simple" could mean two levels of Arabic only). A note names an online voice remover, so the actors' voices are probably taken out, not copied (inference).
  GitHub's interface refused the repository itself to this session, so the code was not read.
- github.com/janthoXO/VocalisCast, 19 September 2026, 0 stars: writes a NEW podcast in your own language, spoken by copied voices, in which 5 to 10 foreign words are explained once and "then used several more times in place of the native-language phrase", and come back in later episodes. verified (README). It does not touch existing shows.
- ML Kit: speech recognition is at 1.0.0-beta1 (8 December 2026); that release "added support for writing ParcelFileDescriptor audio faster than real time in streaming mode". verified.
- VoxCPM2 card, Limitations: "Strictly forbidden to use for impersonation, fraud, or disinformation. AI-generated content should be clearly labeled." About 8 GB of graphics memory. verified.
- ML Kit, release of 26 October 2026: "updated the GenAI Speech Recognition API to 1.0.0-alpha2 with word timing support". The API page: "For streaming inputs, provides the exact start time of each recognized word"; it reads files (MP3, M4A and others); Advanced mode is "available on select devices"; the interface is in beta. So: a start time, no end time stated, and for streaming input only. verified. For cutting a word out one also needs its end (inference).
- Lee and others, EMNLP 2026, arXiv 2609.01016, read in full. 1,200 made-up sentences, 12 directions, English, German, French, Japanese, Korean; one voice per direction. With the ordinary model (OmniVoice, 600 languages) the foreign phrase was heard as its own language in 23.3 percent of cases, with their repair 51.8 percent; people judged overall quality 4.01 against 3.93 out of 5, so the repair costs a little naturalness. Phrases of about six words, not single words; no Spanish or Italian. verified.
- Nguyen and Tran 2021 (Vietnam), read in full: 24 students, 12 and 12; reading, not listening; scores 5.75 to 9.08 with mixed texts against 5.83 to 7.42 without. Tiny, and the tests used a paired comparison for two separate groups. verified.
- Refused: two theses from Brigham Young University on a diglot reader (1997, 2002) and the Iranian study of 2014 (all answered 403). Not read.
- **LeapFrog's application US20060019223A1**, filed 21 July 2005 (priority 22 July 2004), now "Abandoned", by Wood, Dariyanani, D'Angelo, Ross and Norstad: a story with a "saturation percentage"; "5% of the spoken or displayed native language words would be converted into the user's target language ... The mix of target and native language words may change over time". verified (Google Patents). So the dial, for spoken stories too, was written down in 2004. It is for the maker's own stories, not for existing shows.
- Alcatel Lucent US9304712B2, "Expired - Fee Related", names listening to an audio book as the everyday act in which words are replaced. verified.
- **Power-Glide (Provo, Utah; Robert W. Blair), sold from about 1995 on cassette and CD.** A reviewer who had bought the Spanish set: the CDs are filled with "stories in English that contain some recognizable Spanish words (that can be understood from the context)", played "in the car"; "very popular with homeschoolers"; "my own children enjoy the stories enough to request them over and over" (Love2Learn). A 1998 review gives six cassettes and 158 lessons at 89.95 dollars. verified (both reviews). So made-for-purpose mixed sound was a paid product for years. How it ended was not found.
- LingoWeave (lingoweave.ca): five narrated lessons free on YouTube, English to Spanish in six steps, "similar to the diglot weave method, but fully audio-narrated". Made for the purpose. verified. A different LingoWeave (lingoweave.uk, browser add-on for text) has 6 users. verified.
- LingoLina / NeuroFluent: each sentence first in English, then again in Spanish. No mixing inside a sentence. verified.
- Toucan: 200K users, 1.4K ratings, 3.5; last changed 15 July 2025 (Chrome's store page, opened 27 December 2026). verified. The company "wound down in 2023"; Babbel bought the technology only (reported, LingoBlend's blog citing TechCrunch, 19 September 2023).
- Tiseer's public page, tiseer.vercel.app, answers "The deployment is currently unavailable DEPLOYMENT_PAUSED"; no stored copy exists. verified, 27 December 2026. No maker's account of it was found, so it can carry no story of failure.
- Lee and others, more: on real Korean-English lines with ONE foreign word the unaided model was recognised as the right language 21.7 percent of the time, with the repair 36.3 percent, and the authors call this case "noisier" and the measure unreliable. A second model sold as able to mix reached 0.88 for Korean inside English but stayed "below 0.21 on the eight directions involving German or French". verified. All of this is whole sentences made anew; patching one word into a real recording was not tested by them.
- Weeve's British branch closed on 18 November 2025 (Companies House, verified). Its site had a stored copy of 15 February 2026 (archive's availability check, verified). No reason for the end was found.
- LeapFrog's patent leads and the two reviews show the idea in sound is about thirty years old as made-for-purpose material.

## Verdict of the second test: not found

I found no product, dead or alive, that takes a podcast somebody else made and changes some of its words into another language in the host's own voice. The nearest are (1) an unfinished July 2026 prototype that appears to do graded dubs of films, now switched off and not fully read; (2) a September 2026 command-line tool that writes new episodes with seasoning words; (3) mixed stories sold on tape and CD from about 1995. The claim is safe only in its narrow form: existing shows, the host's own voice.

New or different: 6. People would use it: 3.

Why nobody has done it (inference): mostly technology (a copied voice that says a short foreign phrase well inside another language is still unreliable in 2026, and differs greatly by language pair), partly a good reason not to (listeners did not ask, hosts have not agreed, copies must stay private). It is not a missing idea: LeapFrog wrote down the dial for "spoken or displayed" stories in 2004 and Alcatel Lucent named audio books in 2011.

Strongest honest form: a private player for one listener that keeps the original recording and replaces a few whole phrases per episode, chosen where the sentence explains them, for one tested pair of languages, with the original a tap away and the changed parts marked as made by a machine. A five-minute sample heard blind by twenty people should come first.

Best argument against: it helps only people who want another language, so it misses "the vast majority"; nobody was found asking for it in sound; the text form has one tool with 200,000 users that has not changed since July 2025 and many with almost none; no study shows beginners learn from it by ear; and the part the listener would notice most, one foreign word in a familiar voice, is what the voices do worst.

## Studies the idea rests on
- Lee and others 2026: read in full (above).
- Nguyen and Tran 2021: read in full (above).
- Blair and Morini 2022: closed, no open copy (OpenAlex, verified). Not read.
- Ji 1999 and Salig and others: read in full by the first tester, not read again here.

## Where I looked
Web searches in English, Spanish, German, Chinese, Japanese, Korean and Arabic: 21, one over the allowance of 20, by miscount. GitHub: about 43 wordings (long wordings mostly return nothing, so this is weak). Apple's store: 17 wordings, 8 of them refused, among them all those in Japan, Korea and Brazil. Google Play through web search and five pages. Hacker News: 9 wordings. OpenAlex 9, arXiv 3, four patents.

## Not opened
- The code of anwer2222/tiseer (GitHub's interface refused it to this session, and the page tool was at its limit twice). It is the one lead that could still change the reading.
- US7818164B2, "Method and system for teaching a foreign language" (page refused).
- Bilingin AI: its Google Play page answers "not found"; a stored copy of 26 August 2025 exists and was not opened.
- Theses at Brigham Young University (1997, 2002), Iranian study 2014, Open University page on NeuroFluent (all refused).
- LingoWeave's YouTube count of views; Fish Audio Drama 3 and Gemma 4 maker pages; how Power-Glide ended.
