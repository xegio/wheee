# Inventor notes: the last six months

Written by one of four round-two inventors, 2026-12-25. The lens: abilities that reached developers or ordinary devices since about June 2026.

Tags: **[verified]** I opened the source and saw it. **[reported]** someone else says so. **[inference]** my own reasoning. App Store facts come from Apple's public lookup, US store unless noted, read on 25 December 2026.

## The answer first

1. The camera-and-voice assistant is no longer an open field. ChatGPT got live video that speaks first on 18 December 2026. That kills most ideas of the form "the phone watches and tells you".
2. Three of my first ideas had been shipped within the last month: silent dictation by lip reading (2 December), a mosquito spotter (14 December) and whisper-to-voice calls (press release 2 December).
3. I hand back one idea that I would defend as never done: **Since when?**, which finds when something first appeared by searching the photographs a person already has. IBM patented a close cousin and let the patent lapse. I found no product.
4. I hand back three weaker ones, marked as weaker: "Only what is new to you" (tried but failed), "Every time they spoke" (a computer program does part of it), and "Where is that noise?" (tried but failed).
5. I did not reach four good never-done ideas. I would rather say so than pad.

## Part 1. What became possible since June 2026

| Ability | What I saw | Tag |
|---|---|---|
| Live video that speaks first, in a consumer app | GPT-Live-1.2, 18 December 2026. ChatGPT listens, talks and sees at once, and comments "on its own initiative". Named uses: furniture assembly, flat tyre, recipes, yoga posture, sharing the phone screen while filling in an insurance form. Paid plans, iOS and Android. In the API too. | [verified] [OpenAI, Swedish page](https://openai.com/sv-SE/index/introducing-gpt-live-1-2/) |
| What it still does badly | OpenAI says it can miss fast movements, misread small text, and claim you did a step you skipped. The camera is on only during a live session. | [verified] same page |
| Cheap live audio and video for developers | Gemini 4 Live: about $0.005 a minute in, $0.018 a minute out. Proactive video is off by default and in preview. Translation in 70+ languages in a copy of the speaker's voice, about $0.037 a minute. | [verified] in a [third-party summary](https://www.oflight.co.jp/en/columns/gemini-4-live-translate-pricing-api-2026); Google's own page not opened |
| Finding things with the camera | Guided Vision in Gemini Live, 1 October 2026, Android. Google's own example is "finding a dropped earbud on the floor". Reported to be reaching iPhone. | [verified] [Google](https://blog.google/innovation-and-ai/products/gemini-app/guided-vision-gemini-live/); iPhone part [reported] from a headline |
| Any model on the iPhone itself | iOS 27: Core AI runs a developer's own models on the device at no token cost. The built-in model takes images. Small developers get Apple's larger model on Apple's private servers "at no cloud API cost". A framework analyses music on the device. | [verified] [Apple](https://developer.apple.com/wwdc26/guides/ios/) |
| A model inside the browser | Chrome's Prompt API is stable from Chrome 148, takes several kinds of input, costs nothing per use. | [verified] [Chrome](https://developer.chrome.com/blog/chrome-at-io26) |
| Android 17 | The public feature list I read (first 12,000 characters) shows contacts picker, handoff between devices, an assistant volume channel. No new sensor that opens a need. | [verified] for the part read, [Android](https://developer.android.com/about/versions/17/features) |
| Reasoning over years of personal photographs | Two research benchmarks in 2026 with thousands of real personal photographs. | [verified] [2606.05275](https://arxiv.org/pdf/2606.05275), [2612.15482](https://arxiv.org/abs/2612.15482) |
| Google closed its photo library to others | Since 31 March 2025 no outside app can read a person's existing Google Photos library. Google gave its own Gemini that access in April 2026. | [verified] in [a vendor's article](https://www.usecarly.com/blog/chatgpt-google-photos-integration/); Google's notice not opened |

**What this means [inference].** A general assistant now covers "look at this and tell me". What it does not do: search years of private material exhaustively, work at the level of tiny details, run unattended, or change the page or video you are looking at. I looked for ideas in those gaps. The richest is material people already have by accident: photographs, videos, messages. It meets the rule "no record kept first", because the record exists already.

## Part 2. Every idea I considered

| Idea | Why dropped or kept |
|---|---|
| **Since when?** Find the first time a thing appears in your own photographs | **Kept, first.** |
| **Only what is new to you.** Dim what you already know in articles, skip it in videos | **Kept as tried but failed.** Text version exists with 8 users |
| **Every time they spoke.** Every clip on your phone where one person's voice is heard | **Kept, weak.** MediaFind does part of it on a computer |
| **Where is that noise?** Walk about, an arrow leads to the beep, rattle or drip | **Kept as tried but failed.** Several tiny attempts |
| Spot the tiny thing you dropped (earring back, screw, pill) | Dead. Google's Guided Vision names it as a use. ChatGPT helped a Tom's Guide writer find a contact lens (I could open only the start of that article) |
| Spot the mosquito on the wall | Dead. "蚊さがし" (Mosquito Finder) came out on 14 December 2026, with its own on-device model, working to about 3 m on a white wall; 0 ratings [verified] |
| Mouth the words silently, the phone types them | Dead. "Voiceless", 2 December 2026, 14 ratings, reads lips on the iPhone itself [verified]. Also $350 to $499 gadgets, and Apple bought the silent-speech firm Q.ai in January 2026 [reported] |
| Whisper into a call, be heard in your normal voice | Dead. Whispp has done it since 2024 and announced a kit for phone makers on 2 December 2026 [verified] |
| Every kind word anyone ever wrote to you, gathered from your messages | Dropped. LINE showed a prototype on 28 August 2026 that finds shared happy moments in chats and makes a short film, due within the fiscal year [verified, Business Insider Japan]. A dozen small chat analysers exist. iPhone messages cannot be read by other apps [inference]. I found no study of re-reading received kindness; the one I read in full measured sending thanks |
| Walk through a lost childhood home rebuilt from old photographs | Dropped. World Labs' "Memory House", an app called Core Memory and an MIT project turned up under this search [reported, titles only]. One-off use |
| "Control-F for the real world" for books and papers | Dead. At least five apps since 2016; the four I looked up have 0 to 2 ratings [verified] |
| Tell me when they call my number while I wear headphones | Dropped. Apple has name recognition; ChatGPT's live voice could be asked to do it [inference]. No dedicated app found |
| "What was that noise?" at three in the morning, from a rolling recording | Dropped. Many sleep recorders name and replay noises in the morning. The instant version looked open, but the need is small |
| A friend who tells you there is spinach in your teeth | Dropped. A live-video assistant does it when asked |
| Your home seen through a stranger's eyes (hazards, smells you no longer notice) | Dropped for the same reason. A phone cannot smell |
| A phone that plays the missing players at your own board game | Dropped. Not a need of most people. Not searched |
| Your size in any shop, from what you kept and returned | Dropped. Close to the receipts idea in hand, and Gemini can read the same mail. Not searched |
| Has Mum changed? Compare years of voice messages for signs of decline | Dropped. A wrong alarm does real harm, it is a medical device in all but name, and it judges someone who has not agreed. Not searched |
| When did I start to feel tired? Same idea across steps, calendar and messages | Dropped. Assistants connected to health data can be asked. A chance link would be shown as a cause |
| Television in each person's own language in their own ear | Dead. Live translation in any headphones |
| A mediator on the table during an argument | Dropped. Needs two people |

## Part 3. The ideas I kept

### 1. Since when?

**In two sentences.** You point your phone at something (a mole, a crack in the wall, a thinning patch, a dent) and ask "since when?". It goes through all the photographs already on your phone, finds every earlier shot where that same spot happens to be in view, and lays them out by date.

**Needs.** N069 (a silent condition), N074 and N075 (the short visit, where "how long have you had this?" is a standard question), N035 (put a wrong charge right), N004 (home in repair), N088.

**Evidence that accidental photographs hold the answer.**
- [verified, read in full except supplements] [Munson and others, Science Advances 2019](https://par.nsf.gov/servlets/purl/10183391). 52,982 everyday photographs, taken by parents before the study, of 20 children with an eye disorder and 20 without. A phone app looked for a white pupil. For 16 of 20 sick children it found one before diagnosis, on average 484 days before (95% interval 138 to 829). **What was measured:** what was in the pictures, looking backwards. Not whether any child was treated sooner. **The bad half:** by age two, 16 of 20 healthy children were flagged too (specificity 20%). It caught about 30% of single photographs that showed the sign.
- [verified, abstract only] According to PubMed, [Kocaman and others](https://doi.org/10.1210/clinem/dgaf477) used 489 photographs of 92 people with acromegaly and 254 of 88 others. The model did best on pictures from before diagnosis, on average 7.47 years before (AUC 0.982). A rare disease and a picked sample.
- [verified, abstract only] Two [case reports](https://pubmed.ncbi.nlm.nih.gov/19067502/) (acromegaly, overactive thyroid) where old photographs in the record helped the diagnosis.
- [verified] A doctor's published [tip](https://patientcareonline.com/view/may-i-see-your-drivers-license-please): ask to see the driving licence, because its photograph is years old.
- [reported, search result only] A person asking about a mole online writes that they "can see it from pics in 2009". So people do this by hand.
- **Not found:** how often people need this, or how often an ordinary library contains the spot. This is the biggest hole in the idea.

**Closest things.**
- [IBM patent US10755415](https://patents.google.com/patent/US10755415B2/en), filed 2019, granted 2020: watch a person's stored and social-media photographs for gradual health changes and raise an alert. Google Patents lists it as "Expired - Fee Related". [verified] I found no product. The difference: IBM's watches and alarms. Mine answers one question about one spot, and works for walls and cars.
- CRADLE White Eye Detector (2014): scans the photo library for one sign in children. 42 ratings, 2.95 stars, last updated 2019. [verified]
- Nitamono (2020): give it a photograph, it finds similar ones in your library. "Did I have this kind of beverage before?" 0 ratings, last updated 2021. [verified] It matches whole scenes, not a spot.
- Queryable: search your library by words or by an example photograph, on the device. 100 ratings at $4.99. [verified]
- Ask Photos and Gemini: search by person, place, date or description. Google's help pages show no tracing of one spot through time. [verified for the pages; I could not test the products]
- Mole and hair apps (Naevo, mendiSKIN, MoleTrail, HOKUTORU, MyHair AI and many more): all start from the photograph you take today, which is the record-keeping that round one ruled out. mendiSKIN lets you add an older photograph by hand. [verified]
- The camera-roll benchmark paper names "Am I losing weight in recent years?" as a question current methods fail at. [verified]

**What an assistant cannot do.** ChatGPT cannot open a Google Photos library at all. Gemini and Ask Photos search by description and hand back whole pictures. None is documented as finding a 5 mm mark on the left forearm across 20,000 pictures taken for other reasons, lining the crops up, or saying "it is absent here, in good light, in June 2023", which is the useful answer. [inference from the documents, not tested]

**How it could be built [inference].** Apps can already read the whole library on the phone (Queryable does). Step one: find the body part, room or object. Step two: match fine detail and line up the crops. Step three: show a dated strip with "seen", "not seen though visible" and "cannot tell". Everything stays on the phone. The hard part is step two: [ILIAS](https://arxiv.org/abs/2502.11748) says matching one particular object is "far from saturated" (abstract only). Test it on ten real libraries before anything else.

**Why nobody did it [inference].** Phones could not run such models over a whole library until lately. Health firms want you to start a new record, because it brings you back. Google and Apple avoid anything that looks like diagnosis. The framing was "alarm me", which brings false alarms, and not "answer my question".

**Window [inference].** One to two years. Google has the library, the model and the access. The medical edge will slow it.

**Best argument against.** Most libraries may not show the spot: people photograph faces, food and views, not forearms and skirting boards. People need it a few times a year, so it may be loved and not opened. A false "it was already there" about a mole could delay a visit. It must say that a new or changing mark needs a doctor whatever the photographs show.

### 2. Only what is new to you

**In two sentences.** As you read or watch, it remembers on your own device what you have already taken in. In the next article it fades the parts you know, and in the next video it jumps to the part you do not.

**Needs.** N091, N014, N065.

**Evidence.** 39% across markets feel worn out by the amount of news, and 39% sometimes or often avoid it (Digital News Report 2024). [verified in [Press Gazette](https://pressgazette.co.uk/media-audience-and-business-data/news-avoidance-at-record-levels-as-four-in-ten-worn-out-by-news/), report not opened; self-report] It does not say how much is because of repetition. One reader quoted there complains of channels "reporting on the same things".

**Who tried.**
- [Newsjunkie](https://archives.iw3c2.org/www2004/proceedings/docs/1p482.pdf), Microsoft Research, 2004: ranks articles by how much is new given what you have read. Twelve topics; people judged which sets were most novel, so a judgement and not behaviour. I read the abstract, method, conclusion and results summary, not every page, and did not find the number of judges. Patented. I found no product.
- [read smart](https://chromewebstore.google.com/detail/read-smart/olnlgaelfmochoclgedpdijpillcjcmj), July 2025: rewrites pages to skip what you know. **8 users**, no ratings. [verified]
- [Nunus](https://chromewebstore.google.com/detail/nunus/dbjppdcjgddaocdlfggnimpbalfmafng): greys headlines already seen. **5 users**. [verified]
- Video: SkipTube AI (16 users) skips adverts and intros by category, not by what you know. [verified] I found nothing that skips by knowledge.

**What is different now.** The model in Chrome is free and private since version 148, so every page can be compared at no cost. The untried half is video.

**Best argument against.** Lesson 4 applies in full. The text version is free, does what it says and has 8 users. It also gets only a little better on day one. A June 2026 [study](https://arxiv.org/abs/2606.10398) (abstract) found that personal history did not improve the choice of sentences to highlight. That is a neighbouring question, but it is a bad sign.

### 3. Every time they spoke

**In two sentences.** Choose a person, and it finds every moment on your phone where you can hear their voice, also when they are behind the camera or in the background. It plays them in order, from ten years ago to last week.

**Needs.** N109, N106, N120.

**Evidence.** 47% of 6,090 American adults regret not recording a conversation with someone who has died; 33% have recorded one. [verified, [YouGov 2022](https://yougov.com/en-us/articles/42718-regret-not-preserving-memories-death-loved-ones); self-report] It says people wish they had recordings. It does not say they own recordings they cannot find.

**Closest things.**
- [MediaFind](https://mediafind-site.pages.dev/), a computer program: voice prints, and search limited to "only when this speaker was talking". Free for up to 10 files; Pro $89.99 a month billed yearly as its page states it. [verified] This is the idea, sold to video editors. Its page speaks of labels like SPEAKER_00; I could not tell if one voice is followed across all files.
- iPhone Photos finds "laughter" or "speech" in videos, not whose. [verified, [iDownloadBlog](https://www.idownloadblog.com/?p=963216)] Apple Photos and Immich group videos by face, which misses the person holding the camera. [verified, [TWiT](https://twit.tv/posts/tech/how-organize-videos-facial-recognition)]
- KinVoice (2 ratings, 1 star) and many others copy a voice so it says new things. Memory of Voice (0 ratings) starts a new record. [verified] These are different: mine makes nothing up.
- A 2003 patent application, US20030182118, on indexing videos by speaker. [reported, title only]
- Research shows speaker search works on old, noisy BBC archives. [verified, [abstract](https://arxiv.org/abs/2504.18950)]

**Window [inference].** Under a year. Apple and Google need only add voice to the face groups they have.

**Best argument against.** Part of it exists. For most people it is one deep evening and then nothing. On an iPhone, voice messages in chat apps are closed to it. A voice print of someone else is sensitive data in several countries. [inference]

### 4. Where is that noise?

**In two sentences.** Something in the house is beeping, dripping or rattling and you cannot tell where. You walk about with the phone, it learns the sound, and a marker on the camera picture closes in on the place and says what it probably is.

**Needs.** N004, N067.

**Evidence, thin.** Almost half of those who had heard a low-battery chirp said it came in the middle of the night. [verified in [News Tribune, 2012](https://www.newstribune.com/news/2012/nov/24/survey-low-battery-chirp-may-be-smoke-alarm-safety/); maker's survey, sample not given] A [forum thread](https://thriftyfun.com/Locating-a-Consecutive-Beeping-Sound-in-My-House.html) of 2019 to 2022 has people hunting beeps for days that turned out to be a speaker, a dishwasher, a socket. [verified]

**Who tried.**
- FindThatCricket (March 2026) promises "directional sound tracking". 6 ratings, average 1. The five reviews I read say it demands a phone number and cannot be opened. [verified]
- BeepDetect (April 2026) tells you a chirp happened, not where. 1 rating. Rattlewise (June 2026): spectrum and checklist. 0 ratings. [verified]
- SoundCam Go: 72 microphones that clip to a phone, from 749 euros on Kickstarter. [verified, [New Atlas](https://newatlas.com/photography/soundcam-go-smartphone-acoustic-camera)]
- Simon Willison used a coding agent and several old devices as ears to find a dying carbon monoxide alarm in a box. [verified, [Hackaday, November 2026](https://hackaday.com/2026/11/18/tracking-down-a-mystery-beep-by-giving-a-coding-agent-a-few-ears/)]
- [HyperEar](https://www.winlab.rutgers.edu/~yychen/papers/HyperEar%20Indoor%20Remote%20Object%20Finding%20with%20a%20Single%20Phone.pdf), 2019: one ordinary phone, slid through the air, found a speaker 7 m away to about 15 cm. [verified, first pages only] Its target sent a known signal again and again. A real chirp comes once a minute.

**What is different now.** Little. Phones track their own position well, and models name sounds. No attempt I found joined the two and could be opened.

**Best argument against.** Rare: perhaps once a year for each home. One phone and one chirp a minute may simply not be enough. A thing used once a year is not exciting.

## Part 4. What I would tell the main run

- **Any camera idea must now beat ChatGPT's live video.** The coach note in `candidates/` already says so. The same holds for "help me with this machine or form" (N176, N173), because ChatGPT now watches a shared phone screen.
- **The pattern of tiny apps holds again.** Finders, lip readers, mole trackers, chat analysers and sleep recorders each have many apps with 0 to 20 ratings.
- **A direction worth more thought:** things people already hold by accident. It passes the fifth lesson by design.

## What I could not do

- Reddit, Product Hunt, Fast Company, TechPowerUp, Mozilla's add-on store and PubMed's own web pages refused me. I used Apple's lookup, the Chrome store and the PubMed tool instead.
- I did not search Google Play in any systematic way. I tested no product with my own hands.
- Search results came back as titles only. Where I name something from a title, it is marked reported.
- Apple's app search failed for some queries. An empty result there proves nothing.
- For "Since when?" I searched in English, German, Chinese, Japanese and Korean, by problem and by solution, plus the App Store (US, Japan), patents, GitHub, arXiv and PubMed. I did not search French, Spanish, Portuguese, Hindi or Russian.
- For the other three I searched fewer languages: German, Japanese and Chinese for the voice idea; Japanese and Chinese for reading; Japanese for noise.
- No study was found on how often ordinary people look back through photographs to date something.
- According to PubMed, [Regan and others 2022](https://doi.org/10.1007/s42761-022-00150-5) (916 students, read in full) found small self-reported gains from sending thanks. I did not use it, because it does not test re-reading.

## Searches, by idea

- Abilities: Gemini 4 Live, iOS 27, Android 17, Chrome built-in models, OpenAI voice and video.
- Since when?: old photographs and moles; family album tomography; face timeline apps; patents on personal photographs; research on camera rolls; rental damage from old photographs; same-object search on GitHub; Ask Photos over time; Gemini over time; German, Chinese (twice), Japanese (app store), Korean; white-eye app; four PubMed searches.
- Only what is new: extension search; news readers; YouTube skipping; Japanese; Chinese; Newsjunkie; news avoidance; research on personal highlighting.
- Every time they spoke: app search; Google and Apple Photos; Japanese; German; Chinese; GitHub; patents; bereavement surveys; desktop media search.
- Where is that noise?: app search; Japanese; phone localisation research; arrow and hidden beeper; surveys on chirps; three app store searches.
- Dropped ideas: dropped objects (English, Japanese, research), mosquito (English, Chinese, Japanese store), silent speech (English, Chinese, Japanese store, GitHub, Apple), whisper calls, childhood home, kind words (English, German, Japanese, Chinese), control-F, night noises (English, Japanese), announcements.
