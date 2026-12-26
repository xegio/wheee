# Wave three: what died because every use cost the maker money

Written 26 December 2026 by the researcher. Tags: **verified** (source opened and says so), **reported** (a secondary source or a search result says so), **inference** (own reasoning).

## 1. The change, as fact

- **Apple.** (verified, developer.apple.com Foundation Models updates) June 2026: iOS 27 / macOS 27 bring a newer on-device model; an image can go into the prompt, with ready tools for reading text and bar codes; a larger model on Apple's own servers can be called through the same framework; any open model can be plugged in through MLX or Core AI.
- **Its limits.** (verified, Apple engineer, developer forum thread 833642) "The on-device model has a 4K context window." "On iOS, we might limit access to the model on background tasks." No pinning of a model version. So a book or a year of mail must be read in slices, and work with the screen off is not promised.
- **Google.** (verified, developers.google.com/ml-kit/genai) Speech recognition, translation, text to speech, image description, summary, embeddings and free prompts run on Gemini Nano 2, 3 and 4 phones: Pixel 9 to 11, Galaxy S25 and S26, some OPPO, vivo, Xiaomi. "No additional server cost incurred for each API call."
- **Its limits.** (verified, same page) A battery quota for each app; background use blocked except for embeddings; a narrower list of phones for the ready-made image and text tasks.
- **Smaller than the description given.** (inference) The cost per use is gone for short jobs in the foreground on recent, dearer phones, and for almost any job on a recent laptop. It is not gone for all-night jobs on a phone, nor for people with cheap phones.

## 2. The dead

How many people own such a phone (all reported, headlines of Counterpoint and of press articles, not opened): over 450 million iPhones able to run Apple's models had been shipped; phones able to run generative models were put at 45% of world shipments in 2026; about one active phone in four is an iPhone. So the share of phones *in use* that can do this is well under half (inference).

**The target of twenty dead products with a sourced cost cause was not met.** Search results gave titles only, the page limit of twelve was used up, and Wikipedia, Apple's store search and later GitHub's interface refused the requests (429 and 403). What follows separates what was read from what was only seen in a headline.

### Cost is the cause, or part of it, with a source

| Product | What it did | Cause as sourced | Does the change remove it? |
|---|---|---|---|
| ABC iview audio description trial (Australia, 2015 to 2016; an earlier trial on television in 2012) | Spoken description of the picture for blind viewers | (verified, ABC final report, paraphrase) The main cost was commissioning and buying descriptions, the second was extra staff. 158,277 plays, 0.58% of plays of the programmes that had it. The report does **not** say it ended because of cost | Partly: a machine can now write descriptions, less well |
| Everpix (2011 to 2013) | Sorted all your photos in the cloud | (reported, VentureBeat headline) "shuts down as bills pile up". **But** a commenter in 2013 said the server bill was "not close to the #1 hurdle", against staff and income per user (verified comment, author's standing unknown), and a founder defended the bill in 2014 (verified) | No: the storage story is mostly legend, and Apple and Google do the rest |
| Sora app (2025 to 2026) | Made short videos from a sentence | (reported, several headlines) about 1 million dollars a day | No: phones cannot do this |
| Moxie (robot, closed December 2024) | Talking companion for children | (reported, headlines) firm bankrupt, robot dependent on cloud services | Partly, but it is a toy for a few |
| GoButler (Germany and US, 2015 to 2016) | Human assistants by text message | (reported, headlines in German and English) left Germany January 2016, "pivots to fully-automated service" March 2016; the exact reason was not read | General assistants do it |

### Looked at, and the cause is something else or was not found

- Circa (2012 to 2015): (verified, Nieman Lab) "unable to close a significant investment prior to becoming resource constrained"; its audience was "modest". Money, not cost per use.
- Google Answers: (verified comment by someone who says he was a paid researcher) blames changes of rules, not cost.
- Umano, articles read by people: (reported) bought and closed by Dropbox in 2015. Two people still miss it in comments of 2017 and 2018 (verified). Machine voices now do this in many apps.
- Abridged audiobooks: (verified, Book Riot) 39% of the market in 2004, about 3% in 2016. They were *cheaper* to make. They died because downloads removed the limit of length and because listeners did not want them: "The most returned audiobooks on Libro.fm are abridged editions that our members purchase by mistake."
- Listen Out (iPhone beta, 26 November to 1 December 2026): (verified, AppleVis) plays existing descriptions in step with a film. Withdrawn by its maker as "a big job which requires a lot of testing and time".
- Seen only by name or headline, cause not established: ChaCha, Facebook M, Yahoo News Digest, Picturelife, Photosynth (one commenter: "for unknown reasons"), VizWiz, SpinVox, Jott, LucyPhone, Jibo, Huxe (May 2026), Dot (2025), Ollie (October 2026), Sixtyone (Germany), Pecotter and Zubora-tabi (Japan), Moonbiseo (Korea), Jam (France).

**Finding.** (inference) "Every use cost the maker money" is told far more often than it is documented. Where a source was read, the stated reason was usually no more funding, too few users or a sale. And where the cost was real, a free assistant or a large photo library already gives most of the service.

## 3. Candidates

### A. The television you can follow without looking (tried but failed, weak on cause)

- What: lean the phone where it sees the television; while you cook or iron, a quiet voice says in the pauses what you just missed ("she hides the letter").
- Wanting: (verified, RNIB, 7 September 2026; Ipsos, 1,202 UK adults aged 18 to 65, March 2026) 73% agree audio entertainment is a good way to entertain themselves when they cannot look at a screen; 72% enjoy it while doing something else (audio in general, not television); 34% have tried audio description. (verified, 3Play Media, 2017) sighted people use Netflix descriptions for exercise, driving and work; no numbers there.
- Exists: "enjoyable-lite" (GitHub, live description of any YouTube video in the pauses, uses a paid cloud model, 0 stars, October 2026, verified in search listing); HomerScribe (local files on Windows, own machine, 9 stars, December 2026, verified likewise); FYEO and Sonarpad (reported, for blind users, use unknown). None found that is meant for sighted people or that watches the television through the camera.
- Against: Netflix added 13,000 hours of real descriptions in 2025 (reported, headline), and those are better. People half-watch because they do not mind missing things. A phone filming a television for an hour gets hot, and the makers limit battery use. Whether the on-device model can name characters and speak in time was not tested.

### B. The news article with what you already know greyed out (never done in this form)

- What: open any article; sentences that repeat what you have read before, in any paper, fade to grey, and the new ones stay black.
- Wanting: (verified comment, 2019) "every little update has to repeat all the background information under the assumption that people didn't read the previous articles". One voice only. Circa was built round following a story (recall, not opened).
- Exists: Nunus greys *headlines* already seen on five news sites (0 daily users on Firefox, created April 2026, verified); Already Seen greys text seen on an earlier visit to the same page (3 users, verified); Fresh News and Seen It All, 0 users (verified). Not found: comparing the *meaning* of sentences across papers. A browser extension by Marshall Kirkpatrick for comparing articles was seen in results and not opened: check it first.
- Against: the nearest relatives have no users at all. Nothing happens on the first day until a few articles are read. Phones make extensions awkward, and most news is read inside apps. A wrong grey hides the one changed fact.

## 4. Dropped

Abridging your own audiobooks (listeners return abridged editions); a photo cleaner in Everpix's manner (built into phones); articles read aloud (many apps); an assistant by text message (assistants); a commentator for the cat (one evening); a talking companion robot (few).

## 5. Limits of this work

26 to 28 searches, 12 page openings (two pages opened twice, one without use), in English, Japanese, German, French, Korean and Spanish. No App Store ratings: the store search refused after the first query. Not opened and worth opening: TechCrunch's running list of dead products of 14 November 2026.
