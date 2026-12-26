# The scroll: inventing inside short videos and feeds

Notes of the researcher, 26 December 2026. Tags: **verified** (I opened the source and it says so), **reported** (a secondary source says so), **inference** (my own reasoning).

## 1. The habit

- Regret: in a poll of 1,000 Americans by Verasight for the journalist Derek Thompson, the highest shares of regret were for Instagram, TikTok and Facebook, mainly their vertical video feeds; YouTube came "significantly further down the list". The shares themselves are in a picture I could not read. (verified for the page, [Social Media Today, 13 December 2026](https://www.socialmediatoday.com/news/algorithmic-feeds-fuel-regret-among-us-social-media-users/877173/))

## 2. What an outside developer can touch

- iPhone: another app's sound can be reached only through the Media Device extension of iOS 27, as one mixed stream, by special permission, for an app with no other purpose. Taken from the notes of waves one and two. (reported)

## 3. Ideas written down (first list, before testing)

1. Tell me how it ended: share an unfinished story from any feed; one note when the ending is posted.
2. An evening from your 2012: a channel that plays what you watched on YouTube on this date years ago.
3. The good last one: the session closes with a video you loved long ago.
4. Whole songs for the snippets you heard while scrolling, next morning.
5. The top comments spoken in small voices while the video plays.
6. Face down: turn the phone over and the feed goes on by itself as radio.
7. What did you see? At the end of a scroll, five pictures; which were in it?
8. Your scroll on a globe: where each video was filmed.
9. Your own life as a feed: your camera roll's videos cut and swiped like Reels.
10. The feed gets sleepy: over half an hour sound, colour and pace soften.
11. Skip the robot voice: a video that opens with a voice you cannot stand is passed over by itself.
12. A feed as long as the queue: saved videos that end when the bus comes.
13. Saved video returns at the place it is about.
14. Even loudness from one video to the next.
15. The post that vanished when the app refreshed.
16. Sick of that sound: a worn-out song replaced by another.
17. Your feed's portrait of you, from the export.
18. One sentence left on the lock screen after a scroll.
19. The feed in the language you are learning.
20. A tap when it is your turn or your stop while you are lost in the feed.

### Findings added, 26 December 2026

- China: 1.099 billion users of online video and sound (December 2025), over 200 minutes a day each; the short-drama audience spends 129 minutes a day. (verified, Chinese page, [Sina, 15 April 2026](https://finance.sina.com.cn/tech/digi/2026-04-15/doc-inhuqnax8374541.shtml))
- Britain: 77% of those who have seen television or film clips on social media say they went on to watch the whole programme; 87% of people of 16 to 24 have started a whole film or show after clips; 69% of them have watched clips in place of the whole. 2,035 adults of 16 and over, 20 to 27 October 2025. (verified, [YouGov](https://yougov.com/en-gb/articles/54298-how-short-form-video-on-social-media-is-impacting-tv-viewership-in-2026))
- Podcasts: 61% of listeners discover favourite shows through YouTube and social media. (reported, title of a press release by [Sounds Profitable](https://soundsprofitable.com/press-release/61-of-podcast-listeners-discover-their-favorite-shows-through-youtube-and-social-media-new-sounds-profitable-research-finds/), not opened)
- Ending: after 15 minutes of unbroken scrolling, a plain pop-up stopped people in a median 7 seconds, growing vibration in 28, spots growing over the picture in 56. 104 Android users, United States and Britain, 7 days. About 13.7% of sessions began again within 5 minutes. Of 792 people who registered 524 never installed the app. (verified, [arXiv 2607.15818](https://arxiv.org/pdf/2607.15818))
- 59% of a surveyed developer community in China felt frustration or wasted time after staying with recommended things that turned out dull. (verified, [arXiv 2412.09950](https://arxiv.org/html/2412.09950v2); narrow sample)
- What piles up: small apps for saved short videos came out all through 2026. Japan: Stash 105 ratings; Clipry 1; Monti, Pinclip and another 0. Germany: Munvi 0, Retenu 0, the latter opening with "you save Reels and never look at them again". Stash already brings one saved post back a day. (verified, Apple's store search, 26 December 2026)

### What can be touched, continued

- Android: an accessibility service can read each feed app's view tree and know when somebody is scrolling, as the study above did on TikTok, Instagram, Facebook and YouTube Shorts. (verified, same paper)
- Google's Data Portability interface has a scope named myactivity.youtube; an app must be approved by Google first, and countries are limited. (verified, [Google](https://developers.google.com/data-portability/user-guide/introduction)) That it holds the whole watch history was not confirmed.

### Tests so far

- Idea 2, old YouTube evenings: **memory-lane** on GitHub (November 2026, 1 star) says "See what you watched and said on YouTube, years ago. Import your Google Takeout". (verified from the search result; description only, GitHub then refused the full text.) YouTube's own Recap of 2 December 2026 looks back up to six years. (verified, [NewsBytes](https://www.newsbytesapp.com/news/science/youtube-recap-2026-brings-six-years-of-viewing-history/story))
- Films from a clip: **Clypse** (5 US ratings, September 2025) already gives title, episode, "the timestamp of the scene" and where to watch; **ClipFix** (24 US ratings, May 2024) gives the title. (verified, Apple's lookup)
- A shuffled feed of one's saved reels: **reelshuffle** on GitHub (November 2026, 0 stars). (verified, search result)

### More findings and tests

- Asking for the next part is common enough that a magazine piece on viral television clips is headed "Next Part, Pls" (title only, [Bustle](https://www.bustle.com/entertainment/tiktok-viral-tv-clips-changing-show-recommendations)) and a Spanish site explains how to find the second part of a TikTok (title only, [Androidphoria](https://androidphoria.com/aplicaciones/encontrar-segunda-parte-de-un-video-tiktok)). Reddit has a bot, UpdateMeBot, that people call to be told of an author's next post; its page gives no number of users. (existence verified; no figure found)
- Instagram has let makers link their own Reels as a series since 21 August 2025. (reported, title and address, [TechCrunch](https://techcrunch.com/2025/08/21/instagram-now-lets-creators-link-multiple-reels-in-a-series/)) It helps only when the maker does it. (inference)
- **NextPart** (Peerlist, week 50 of 2026, 11 upvotes on the launch list): a page of parts in order that the *maker* of a series sets up; viewers can ask for mail about new parts. For TikTok and Instagram the maker pastes links by hand. Not a tool the viewer can use on any video. (verified, [Peerlist](https://peerlist.io/arsalandev/project/nextpart))
- **Invenio: Search By Transcript** (May 2024, last updated August 2024, 4 US ratings): type words you remember from a clip and it looks for the full YouTube video. No statement by its maker found, so the cause of its small use is not known. (verified, Apple's lookup)
- **ClipSleuth** and several "reverse video search" sites (reversevideosearch.app 1 point on Hacker News, August 2025; reversevideosearch.co 3 points, December 2026; Spotter 24 points, 2017) look for a clip's source. One works by comparing pictures with a search engine. (verified for the Hacker News entries.) ClipSleuth's page could not be opened, so what it does exactly is **unknown** and it may be the same thing as idea 21.
- **Firehose** (November 2025, 1 point) goes from its own clips to "that exact moment in the full episode", but only for clips it cut itself. (verified, Hacker News)

## 4. Every idea, and what became of it

Only ideas 1, 2 and 21 were searched for by name of function in several places. The other reasons are judgements from the search results already seen or from general knowledge, and are marked (inference).

1. Tell me how it ended. **Handed back second.** No viewer-side product found; reaching strangers' later posts on TikTok and Instagram is the weak point.
2. An evening from your 2012. Dropped: memory-lane does the core of it, 1 star; no cause of failure can be named; Recap is moving the same way.
3. The good last one. Dropped: no evidence found that people want it. Not searched for in the stores.
4. Whole songs for the snippets. Dropped: song recognisers that listen all day already make the list (inference).
5. Top comments spoken. Dropped: talking over the video spoils it (inference).
6. Face down radio. Dropped: automatic scrolling exists and most short videos need the picture (inference).
7. What did you see? Dropped: a delight for one evening, and faintly scolding (inference).
8. Your scroll on a globe. Dropped: most videos carry no place (inference).
9. Your own life as a feed. Dropped: close to what photo libraries and photo cleaners do (inference). The store refused the query.
10. The feed gets sleepy. Dropped: the 2026 study of growing spots and vibration is the same mechanism, slower than a pop-up; close to a blocker.
11. Skip the robot voice. Dropped: Android only, and close to the judged idea B40.
12. A feed as long as the queue. Dropped: a timer in another coat.
13. Saved video returns at its place. Dropped: a reminder; many saved-post apps with 0 to 105 ratings.
14. Even loudness. Dropped: useful and dull; phones and apps partly do it (inference).
15. The post that vanished. Dropped: the platforms have added histories (inference).
16. Sick of that sound. Dropped: needs a hold on other apps' sound that the iPhone gives only by special permission.
17. Your feed's portrait. Dropped: "wrapped" pages for TikTok exist (one seen on Hacker News, July 2026); one evening's fun.
18. One sentence on the lock screen. Dropped: nobody found wanting it.
19. The feed in the language you learn. Dropped: crowded field (inference).
20. A tap when it is your turn. Dropped: stop alarms exist; it is a reminder.
21. The rest of it (added after reading the YouGov figures): share a clip of people talking, and the whole conversation waits in your own podcast app, beginning just before the clip. **Handed back first**, weakly.

### Hard words against the two handed back

- The rest of it: a general assistant can probably name the episode when asked; only the delivery to the exact minute, in the app one already uses, is added. The YouGov figures are about television and film, not talk. Many clip accounts give no source, and private podcast feeds may not be able to set a starting minute (not checked).
- Tell me how it ended: the platforms own the later posts, and I found no permitted route to a stranger's new posts on TikTok or Instagram, nor did I read their developer pages. Many stories are invented or never end, so most promises would go unkept.

## 5. What was not done

- Fewer than the ten to fourteen findings asked for, and no first-hand accounts from forums were read.
- Developer pages of TikTok, Instagram and Android were not opened. Apple's page was taken from earlier notes.
- Apple's store search refused about half of the queries (error 403), Google's store was not searched, GitHub refused the full texts, and the page budget ran out several times. "Not found" above is therefore weak.
- **Correction to the reading log:** I logged memory-lane, reelshuffle and sidedoor on GitHub as read before noticing that GitHub had refused all three. I saw only their one-line descriptions in search results. Those three entries should be struck from reading-log.md, and from the count.
- 27 web searches used; 10 pages opened.
