# T08, second test of Y65: The story before the song
Tags: [verified] source opened and says so; [reported] secondary source; [inference] own reasoning.
Started 27 Dec 2026.

## Leads of the first test, opened now
- [verified] MIDNIGHT FM, maker's README, prompts/music.md and the 32-page design PDF. Station FM 104.1: "放之前先翻热评，挑一两条有东西的念原话：「有人在评论区写……」。查不到就不提，绝不编。" (before playing, look through the hot comments, read one or two with substance word for word: "someone wrote in the comments..."; if none is found, say nothing, never invent). The rules add: choose comments "with a concrete person and event", never read the user name, not every song, comments about the dead read lightly. This is the idea's core act, in detail, including its taste rules. It needs the user's own server and assistant ("它离开原来的家跑不起来"). Built in three days for one woman who asked for a radio. Songs are chosen by the host or requested, not taken from her own playlist unaltered. Seven-day no-repeat for songs; nothing about a new comment for a returning song.
- [verified] V2EX 1233137 is the post on 电台情歌 (= Song2Radio): spoken artist and album facts, no listeners' words. 11 replies. V2EX 1130306 is a tech news podcast: irrelevant.
- [verified] Song2Radio's V2EX thread: title distracted readers; one said "功能还是蛮有意思的" (quite interesting). No one asked for comments.

## Study read in full (Chen et al., arXiv 2308.04022)
- [verified] 102 valid questionnaire answers, recruited by social media posts, 78 aged 16-28; four interviews; later lab test with 20 students (mean 22.6 y). Rating question was "don't want to see it at all" to "very much want to see it" for 13 kinds of comment. 77 comment readers: Background 4.25, Professional evaluation 4.16, Similar feeling 3.92 ... Personal story 2.49 (SD 1.23). "75% of this group expressed a lack of interest in comments that convey emotions", but "this trend is not absolute", e.g. simulated lost love.
- [verified] The 25 who do not read comments: 18 blame unsorted mass, 10 no content of interest, 6 "affects listening". The paper's "nearly 66.7%" does not match 18/25 = 72%; the paper does not explain.
- [verified] It is about reading a map or tags on a screen. It tests no sound, no spoken comment, no repeated use, no loved songs. Lab result (map 4.4 to 4.5 against 1.6 to 2.2) is a one-session win for ORDERING comments.
- [inference] The study gives no support to the idea and some against; it cannot refute it since hearing one chosen story differs from wanting to see that kind in a list.

## A new fact not in the first test
- [verified, techcrunch 30 Jul 2026] Spotify "User Notes": listeners add a written memory to a song in a playlist; visible to anyone who can see the playlist, author's name linked; free and premium, aged 16+, select markets. Not said to be read aloud. So the largest service now gathers memories under songs and also has a spoken DJ. [inference] joining the two is a small step for Spotify, and Spotify owns the permission problem.

## FOUND, not in the first test: YouTube Radio Jockey (RJ Mode)
- [verified, README] https://github.com/rayanfer32/youtube-radio-jockey , an open Chrome extension. "listens along to your YouTube playlists and acts as your live radio host—introducing upcoming songs, commenting on lyrics and artist trivia, reading out top YouTube comments, and smoothly ducking music volume". "Live YouTube Comments: Scrapes and mentions real viewer comments from the page for authentic broadcast banter." Persona "CHILL: Laid-back, smooth late-night FM vibe". Works on youtube.com and music.youtube.com playlists.
- [verified, GitHub search record] created 5 Aug 2025, last push 30 Oct 2026, 3 stars, 0 forks, 0 issues. Version 1.0.8. Installed by hand from a ZIP; no store listing named in the README.
- Works beside the listener's OWN playlist, which MIDNIGHT FM does not.

## Also opened
- [verified] qwe605052330/claduio (20 May 2026, 4 stars): the pre-song announcement gets a card of facts holding one NetEase hot comment ("一条热评"), one angle among several. The comment feeds the host's text, not promised to be read word for word.
- [verified] ljb0967/sleep-dj (Korean, 5 Nov 2026, 0 stars): introduces each song like a request show with listeners' stories that are invented for mood ("사연은 분위기를 위해 지어낸 것입니다").
- [verified] skytins3-png/maru-music-live-v3 (Korean, 30 Jul 2026, 0 stars): reads one consented listener story between songs, entered by hand by the broadcaster.
- [verified, Mozilla's add-on interface] AI Radio for YouTube Music (13 Jan 2026): 8 daily users, one rating of 1.0. DJ Weirdo (2 Feb 2026, Apple Music and Spotify in the browser): 2 daily users, 0 ratings. Neither says it reads listeners' words. Talk-between-my-songs add-ons on Firefox have almost no users.
- [verified, Apple lookup] Vibes: AI DJ (US, first version 18 Nov 2026, 0 ratings), talk between own songs, facts. Melory (20 Feb 2026, 8 US ratings), written stories behind songs. mySongDiary (11 Jun 2026, 0).
- Could not: GitHub's repository interface answered that access to that repository is not enabled for this session; details above come from its search record and public raw files.

## YouTube Radio Jockey: what the source code shows (weaker than its README)
- [verified, src/content.ts and dist/content.js] `includeComments` is off by default. `getComments()` returns an empty list on YouTube Music and reads only comments loaded on the ordinary YouTube page. They are the comments of the song NOW ENDING; the talk is played when 30 seconds remain. The prompt passes them as "Viewer comments" and asks for "commentary text"; nothing asks for one story, for the exact words, or for a new one next time.
- [inference] So it uses strangers' comments in a spoken voice over the listener's own playlist, but after the song and as banter. It fills the "own playlist" half; MIDNIGHT FM fills the "exact words, before the song" half. No single found thing does both, nor the "different story each time the song returns" part. That last part is a small rule, not a new product.

## The human form is alive in China
- [verified, Apple podcast record and feed] 音乐记事本|一首歌一个故事 ("Music notebook: one song, one story"), 柠檬香香FM on Ximalaya, 1,312 episodes to 8 Apr 2025, episodes named after songs, about 3.5 minutes. "每一首歌里，都有一个故事，关于你，关于我，或者关于Ta". Play counts not opened, and whether the stories are listeners' own is not stated.

## Do words before music help? (evidence the first test did not use)
- [verified, abstract only] Margulis 2010, Psychology of Music: 16 untrained listeners, Beethoven quartet excerpts: a description before the excerpt lowered enjoyment significantly; second experiment with 11 people, same direction, not significant. Full text not open. Descriptions of the music, not a stranger's memory; unfamiliar music.
- [verified, read in full] Parrott & Simmons 2016: 269 non-music students, three choral pieces, a recorded male voice READ the notes before each piece. Enjoyment on 1 to 20: no difference between no notes, text, text plus notes, F(2,536)=1.82, p=.163. For the simple, accessible song the ratings were all but identical (13.72, 13.83, 13.86). Unfamiliar music, one hearing.
- [verified, abstract only] Vuoskoski & Eerola (online 2013, print 2015): two groups of 30; a sad story before a sad piece appeared to deepen the sadness; 80% thought of images from the story. So a story changes the feeling; it is not shown to raise liking in the abstract.
- [inference] No study found tests a stranger's memory before a song the listener already loves, let alone on many days. Best reading: a story can colour a song; no reliable gain in enjoyment.

## Origin and permission
- [verified, stored copy of 26 Dec 2026, read through the page tool as a paraphrase] YouTube developer policies: no rule specific to comments, consent of commenters or speech. Non-authorized data: limited amounts, at most 30 days. No new or derived data from API data (III.E.2.b). No player that is not displayed (III.I.9). No altering of user-provided values such as truncating text without consent (III.C.3). [inference] a sorted bank of comments kept for months, played behind a locked phone, does not fit.
- [verified] Comment count article: 1.3% personal stories, near 3% of upvotes, top 1,000 comments of 500 songs, sorted by a language model, no human check described. A reader there doubts that the sad stories are real. So "one true memory" cannot be promised; only "someone wrote".

## Why not done well
[inference] Not a missing idea and not missing technology: hobbyists did it once hosts became cheap. What stops a finished product is a good reason: comments belong to platforms and writers, are thick only under hits, and the wish is thin.

## Verdict: "few users". Confidence that it is new or different 3, that people would use it 3.
The act (a stranger's real words, read softly before the song) exists in MIDNIGHT FM, found by the first test and confirmed here from the maker's own rules. The other half (a radio voice drawing on real comments over the listener's own playlist) exists in YouTube Radio Jockey since Aug 2025. Three and thirteen stars. Not "never done". Not "tried but failed": both are recent hobby projects, neither declared dead, no cause of failure can be named.

### Strongest honest form
One switch in a music service that already holds both the songs and the memories (Spotify User Notes, NetEase comments), off by default, for a few loved songs a day: a short memory whose writer ticked "may be read aloud", word for word, never the same twice. An outsider cannot supply the songs, the stories or the right to read them. As an outsider's product there is no strong form; the best is a small open add-on.

### Not opened
80aj.com and pingwest articles on NetEase's hosts, thepaper.cn count of 440,000 hot comments, V2EX 1266610 was irrelevant; page tool refused for most of the session. Google Play seen only through web search. Apple's store refused about half the queries, all Indonesian ones. No patent search. Margulis 2010 and Vuoskoski & Eerola full texts closed.
Budget: 20 web searches.
