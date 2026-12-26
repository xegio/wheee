# Test: a radio station of real voices for one listener (the small and the far)

Researcher: the fresh researcher. Date: 26 December 2026. Tags: verified, reported, inference.

First searches: GitHub at once gave "WADM: a personal radio station made of podcasts" (created 1 November 2026) and "kbel-fm" (5 December 2026).

## Running finds (App Store pages opened 26 December 2026)

- The Cutdown (iPhone, US). verified: scans recent NBA, NFL, NHL and college sports podcasts, builds a daily playlist of segments about the teams you follow, length set from 5 minutes to everything, "actual show audio", free, no account. 23 US ratings; 1.0 on 2 September 2026, 1.1.1 on 23 November 2026. The same thing for one subject.
- podEssence (iPhone). verified: AI-cut podcast clips "in the original voice", business and technology only; 8 May to 18 October 2026; ratings US 0, UK 0, Germany 0, Japan 0, India 3.
- Hypermedia - Vibe Listening (iPhone). verified: channel opening with a 2 to 3 minute highlight reel, then related podcasts and news; "For You" feed; CarPlay; 5 US ratings; copyright 2025.
- Next Podcast (iPhone). verified: continuous personal stream, swipe to skip, learns, but whole episodes not pieces; 27 March to 14 September 2026; 1 US rating.
- Particle podcast clips. verified (TechCrunch 23 February 2026): cuts podcast moments with AI and attaches them to news stories.
- Headliner TL;DL. verified (Podnews, 19 May 2025): real clips joined by a machine host, 5 to 20 minutes, listener picks the episodes, free.
- GitHub WADM, kbel-fm, recallcast, flipod: only name, date and description seen (verified from the search interface). Reading single repositories was refused in this environment, so the README files were not read.
- The Cutdown ratings by country on 26 December 2026: US 23, UK 0, Japan 0, India 0 (verified, store record).
- Hark Audio (iPhone). verified: people-made playlists of podcast moments, "Hark Daily", "Your Weekly Hark - a Harklist of podcast moments curated just for you", CarPlay; 23 November 2020 to 12 November 2025; US 84, UK 10, India 1 ratings. Still in the store.
- Hypercast (iPhone): AI chapters and advert skipping, not a stream; US 10 ratings (verified).
- GitHub "dailydrive" by patdeg: 69 stars, 21 March 2026, "Recreate Spotify's killed Daily Drive" (verified, search record). At least five more copies of the same idea in 2026. Whole episodes and music, not cut pieces. Shows need after the closure.

## Leads from Spanish, German and Korean searches (search titles only so far: reported)

- Micropod (Spain, one developer, Fede Garcia): "la IA te crea clips con lo importante de tus podcasts pendientes" (Applesfera).
- iVoox "resumenes inteligentes": podcasts compressed to about 20% (iVoox blog).
- Bayerischer Rundfunk "Regional Remix" (BR Next, Medium).
- Naver Audio Clip (Korea) closed after nine years (Daum, 1 October 2025).
- Huxe, machine voices, shut down May 2026 (TechCrunch, 22 May 2026).

Limits met: the store search service refused after a few calls; the page reader's hourly budget, shared by all researchers, ran out several times.

## The closest find so far: Micropod "Smart Mix" (Spain, iPhone)

- verified (Applesfera interview, 7 July 2026): a daily mix of clips cut by AI from the shows you follow; "fragmentos originales de los programas", not a synthetic voice; the clips are made on the phone ("Son locales, o sea, no hay nada en servidor"), iPhone 15 Pro and later; you choose about 3, 6 or 10 minutes; a tap continues the full episode. This is the claimed change (cutting on the phone with no server) already used for the claimed purpose.
- verified (App Store record, 26 December 2026): Micropod 1.0 on 16 December 2025, 2.19.0 on 25 December 2026. "Smart Mix: daily 5 to 7 minute montage with the best of your downloaded episodes"; paid (Micropod Plus); CarPlay, Siri; also "themed sessions for a run, the commute or bedtime". Ratings: Spain 14, US 3, Mexico 2, UK 0, Germany 0, Japan 0, Argentina 0. An Android version is in Google Play (search result; installs not read).
- Firehose by Exalto. verified (Hacker News, 9 November 2025): "a single feed (think TikTok, but for ideas). You listen or skip, and the recommendation model (in theory) learns"; short original clips, one tap to the full episode. 1 point, 3 comments. The same thing, on the web, as an early test.
- Podtoc. verified (Hacker News records, 2 and 10 January 2026): 10 to 20 minute podcast clips chosen by a language model, scrolled "like TikTok". 2 points each time.
- Podtoc detail (verified): "Recommendation Engine: Suggests clips based on previous listening", "swipe to next", iPhone and web.
- PodZ by Quesoft (verified, store record): AI slices podcasts into "the most meaningful moments"; 18 July to 24 November 2025; ratings US 0, UK 1, Germany 0.
- Podyssey (verified): 15 second to 5 minute clips; 13 July to 19 November 2024; US 1, India 4.
- Clippz (verified): listeners' clips in a feed; July 2020 to August 2021; US 6.
- For scale, Snipd (verified): US 1,158, UK 183, Germany 187, India 72, Japan 28 ratings; it keeps and marks passages, it does not run a station.
- Patents (reported, titles in search results only): US 11,609,738 and US 12,086,503 "Audio segment recommendation"; US 11,874,124 "Duration-based customized media program"; US 11,036,466 "Social media custom audio program".
- Research (reported so far): "Rhapsody: A Dataset for Highlight Detection in Podcasts" (arXiv 2505.19429).
- Rhapsody (abstract only; verified): 13,000 podcast episodes, highlights judged by YouTube's "most replayed" marks. "Even state-of-the-art language models ... struggle with this task"; models trained for it do much better. COLM 2025. So choosing the best minutes is the weak part, not cutting.
- Overlap AI podcast app (verified, Product Hunt): daily clip playlists on topics you choose, or a playlist from a typed request, clips instead of episodes; launched 11 August 2024, 415 votes, fourth that day; a reviewer says the recommendations "learn quick".
- PodPal (verified, store record): "Pick a length from 1 to 60 minutes and get a version that fits, in the speakers' own words and in order"; transcript made on the phone, choice made by a paid-for outside model with the user's own key; 25 June to 24 December 2026; US 1 rating. One episode at a time.
- Voicy (verified): Japan 47,286 ratings; radiko: Japan 570,965. Neither store text mentions a stream of cut pieces.

## The claimed change, checked

- verified (Apple developer documentation, SpeechAnalyzer; stored copy of 24 December 2026): from iOS 26, a class that analyses speech from files or live sound, with a module that turns speech into text, works with time codes, and needs a language file installed on the device. It handles one input sequence at a time per analyzer and the system limits how many run together. The page read does not say it chooses, ranks or cuts passages; nothing on it does. It does not itself state "on the device only", list languages, or say whether hours of audio can be processed in the background; those pages were not read.
- So the new ability is text with time codes. Choosing the good minutes needs a second model. inference: cutting has always been trivial once the times are known; the choosing is the hard part.
- verified (Rhapsody abstract, 2025): strong general language models "struggle" to find podcast highlights without special training.
- verified: Micropod has already shipped exactly this change (clips made on the phone, no server) since before 7 July 2026, and has 14 ratings in Spain and 3 in the US. The change exists; it has not brought listeners.
- Not true that it is needed: Overlap (2024), Podtoc and Firehose did the cutting on servers with no editors, at the size of one or two people.

## Verdict: "few users"

The same thing exists several times over and almost nobody uses any of them.

1. Micropod Smart Mix: real voices, daily, one press, chosen length, made on the phone. Missing: only from episodes of shows you already follow and have downloaded; short (3 to 10 minutes); no learning from skips found in what was read.
2. The Cutdown: real voices, daily playlist cut from many shows you do not follow, length from 5 minutes to everything. Missing: sport only.
3. Firehose and Podtoc: real voices, one stream, listen or skip, learns. Missing: trip length, news from broadcasters. State today not confirmed (Firehose's page could not be read on 26 December 2026).
4. Overlap (August 2024): daily clip playlists by topic, 415 votes at launch. Search result titles now describe the company as "Multimodal AI agents for video" and "from viral clips to enterprise SaaS" (reported): it left listeners for businesses.
5. Hark: the same with human editors, since 2020, 84 US ratings, last version 12 November 2025.
6. WADM: "a personal radio station made of podcasts", one person's open-source project, begun 1 November 2026, changed today, 0 stars. Details not read.

No product was found that puts all the parts together: news from broadcasters, interview pieces, a subject piece, one endless stream, learning from skips, and trip length. That is a difference of assembly, not a new thing.

## Where the researcher looked, and how sure

GitHub (about 35 searches), Hacker News launches since January 2025, App Store records in the US, UK, Germany, Japan, India, Spain, Mexico and Argentina, Product Hunt (one page and search results), patents (titles only), arXiv (one abstract). Languages: English, Chinese, Japanese, Korean, German, Spanish. 27 web searches.
Not done: browser add-on stores; installs on Google Play; the text of the patents; GitHub README files (refused in this environment); iVoox's 20 per cent summaries, Bayerischer Rundfunk's Regional Remix and Huxe's end (page reader's shared budget had run out). Chinese, Japanese and Korean searches found no such stream, but only titles were seen and Chinese app stores and in-app features are poorly covered: moderate confidence there. Voicy and radiko's store texts mention none.
Sure that the same thing exists with few users: high. Sure that no big Asian app does it: moderate to low.

## Strongest honest form (inference)

Not "never done" and not "newly possible". At best "tried but failed", under the claim that each earlier one stopped short: one subject, only shows you follow, a feed you must look at, or too short. The remaining opening is a hands-free endless stream that starts with fresh broadcaster news, draws from shows you do not know, fills a drive of 40 minutes and learns from the skip button in the car. That needs a shared list of cut points made on a server, because a phone cannot transcribe hundreds of shows a day to find ten good passages; so the "no server" claim works against the best version. The case against: Micropod (its mix is a paid extra; price not read) and The Cutdown (free) are current and updated often, and have 19 and 23 ratings in the stores checked; Hark had press praise and people choosing the clips, and has 95. The need for company while driving is real, but whole episodes and live radio already answer it for most people.
