# The listening guide for any song: attempt to prove that it exists

Kept by the researcher, 26 December 2026. Tags: verified (source opened), reported (secondary source), inference (own reasoning).

## Found so far
- **Popup Video Music** (Steve Rioux, App Store id6749782458, US): "turns every song into a discovery"; recognises any song by microphone (ShazamKit) and shows "dozens of pop-ups" timed to the song, among them "Technical Analysis". First version 12 Aug 2025, last 3.0 18 Aug 2025. No ratings in US, GB, DE, JP, KR, BR. (verified, store page)
- **Opus: Classical Music Guide** (Cyberic, id6758754835): "Follow what's playing and understand the music in real time", works on top of Apple Music, Apple Music Classical, Spotify. Classical only. First version 30 Mar 2026, last 21 Dec 2026. 1 rating US, none in GB, DE, JP, KR, BR. (verified)
- **Wolfgang** (Fabrique / Johan Idema, id992867441): "Subtitles for Symphonies", short well-timed sentences on what to listen for at that moment; concerts, and since March 2025 "Wolfgang Anytime" for selected streamed works. First 24 May 2015, last 14 May 2025. 1 rating US, 3 DE, 0 GB, JP, KR, BR. (verified)
- **SpectroArt** (id6550889563): real-time artist commentary synced with a 3D spectrogram. First 27 Feb 2025, last 19 Mar 2025. No ratings in six countries. (verified)
- **SongMap** (id6762045630): any audio file -> labelled sections and AI feedback; for songwriters. 19 May 2026 to 24 Dec 2026, no ratings in six countries. (verified)
- Apple's Music Understanding framework exists, systems 27.0: rhythm, key, loudness, pace, structure, instrument activity; input is an AVAsset or a stream of PCM buffers. (verified, developer.apple.com)

## Apple's framework, exactly (all verified on developer.apple.com, 26 Dec 2026)
- Instruments are FOUR categories only: vocal, drum, bass, other. It cannot say "strings" or "piano" or "guitar".
- Structure gives plain time ranges for sections, segments and phrases (`[CMTimeRange]`): no labels, so nothing in the result says "this is the chorus".
- Key is given over time ranges, so a key change can be derived. Pace, loudness, beats, bars too.
- Nothing about melody, chords, or which part carries the tune. "That is the bass carrying the tune" is not in the results.
- There is an error `hasProtectedContent`: an asset protected by DRM "cannot be decoded for analysis". So Apple Music subscription tracks and other protected streams are out; "any recording you like" is not what the framework gives. A stream of PCM buffers is accepted, so a microphone route is possible in principle (inference), but section and key results come back from a whole analysis; only loudness is documented as delivered along the way.

## The large products
- **Apple Music Classical, time-synced listening guides**, 25 Mar 2025, version 2.2: "Listening guides provide details about classical music in real time, with descriptions appearing on the screen as you listen"; 100+ / 150+ works; EN, FR, DE, JA, KO, ZH. (verified, MacRumors quoting release notes). Store page today: "moment-by-moment expert notes". App ratings US 29,308, GB 4,150, DE 5,637, JP 9,299, KR 4,712, BR 1,533 (verified). Ratings are for the whole app, not the feature. This is the idea exactly, but classical only and hand-written.
- **Spotify, About the Song** (beta 6 Feb 2026; Spanish 25 June 2026): swipeable story cards summarised from third-party sources. Not timed to the music, not about sound. (verified, Spotify newsroom)
- **Spotify, Ask DJ** (Apr 2026): talk with DJ about what is playing. **SongDNA** (Mar 2026): samples, credits, covers. (verified)
- iOS 27 Apple Music: AutoMix, Now Playing, Siri; no listening guide for popular music listed. (verified, 9to5Mac 8 June 2026)
- **YouTube Music**: AI hosts test (US, Labs, 26 Sept 2025): "relevant stories, fan trivia, and commentary"; Ask Music (23 Sept 2026, "coming soon" to subscribers worldwide): asks such as who played bass on a song. Talk about songs, not timed notes on the sound. (verified, TechCrunch)
- **QQ Music** (China): assistant answers "what instruments is this song arranged for", "BPM", "how does its key differ"; "AI listen together" companion comments on the playing song; user can solo eight separated tracks. No moment-by-moment notes described. (reported, woshipm.com review)
- **Chord ai**: chords, beats, lyrics, live by microphone for any song. US 5,949, GB 580, DE 602, JP 3,626, KR 275, BR 559 ratings; last version 22 Dec 2026. (verified) **Moises**: stems, chords, sections. US 28,764, GB 2,700, DE 2,623, JP 5,281, KR 1,084, BR 9,015; last 22 Dec 2026. (verified) For players; data on a timeline, not a sentence for a listener.
- **lacuna.fm Song Analyzer** (web): upload any file up to 10 minutes; AI listening model gives "Intro, verse, chorus, bridge and the rest, each with start and end times and a note on what changes there"; "Play any section straight from the report". Very near the idea; a report, for makers and students. No user numbers. (verified, own page)
- **Songle** (AIST, Japan, public 29 Aug 2012): free web service for "active music listening"; any song on the web -> sections, beats, melody line, chords shown in time. Colour bars, not sentences. (verified, docs.songle.jp)

## Browser stores (verified, Chrome Web Store, 26 Dec 2026)
- **Music Summary**: "real-time AI chat overlay with character commentary synchronized to your music playback" on YouTube and YouTube Music; works from song metadata, not the sound (own page). 7 users, updated 6 Sept 2026.
- **YouTube Audio Analyst**: Gemini listens to any YouTube audio, "detailed timeline breakdown"; for producers. 61 users, updated 29 Dec 2025.
- **TuneSage**: track insights beside Spotify, 10 users.

## History
- Voyager, Beethoven's Ninth CD companion, 1989, Robert Winter; commentary with the recording; Winter's Stravinsky and Dvorak followed. (verified, Institute for the Future of the Book and Wikipedia). The "half a million copies" figure was NOT found on the pages opened.
- **Concert Companion** (Kansas City Symphony, Roland Valliere, 2003-2005): handheld with explanatory text in real time in the hall; tested by six orchestras or festivals, funded by four foundations; no product followed that I found. (verified for the tests, Wikipedia; ending is inference)
- **Spotify with Genius, Behind the Lyrics** (Jan 2016): time-synced pop-up annotations on hit songs, inside an app then with 75 million users (verified, TechCrunch). Spotify's community staff: "removed to make way for Lyrics" (verified, Spotify Community thread, 2021). Words and backstory more than sound, but the same form for popular music. Killed by the owner's choice of plain lyrics, after unmeasured use.

## Research
- MusTBench (arXiv 2605.29300, May 2026; abstract only): "existing LALMs face challenges in precise temporal grounding", naming "instrument entries and rhythmic transitions" as the events in question. So a line that arrives at the wrong moment is the known weak point.

## Second sweep: small and far
- **Popup Music help page** (verified): "Works with any audio source"; "typically 20-40 pop-ups spread across the song duration"; "Only song metadata is sent to our servers for content generation". So it writes from the title, not from the sound. It cannot know when the drums drop out; its timing is even spacing, not musical moments (inference). Free with ads.
- **Music AI Bubble** (reported, Trend Hunter): floating overlay on Spotify, Apple Music, TIDAL with trivia about the current track, "in real time". Trivia, not moments. No install count found.
- **olivia130830/musiccompanion** (GitHub, created 16 June 2026, last push 21 Oct 2026, 5 stars): "A web prototype that provides timeline-based companion comments while users listen to music" (verified, repository description). README names a Qwen realtime service. Closest by form for any genre. Code listing was refused, so whether the comments come from the sound is unknown.
- **yoimikyoko-ship-it/netease-together-music-ear** (GitHub, 12 Oct 2026, 3 stars, Chinese): an assistant sits in a NetEase "listen together" room with real acoustic analysis of the track, including section changes and playback position; it chats, and by its own words does not normally announce BPM, key or spectrum. (verified, README)
- **BeatLens** (id6783422819, 27 Oct 2026 to 1 Dec 2026): any audio file -> key and key changes, beats, sections, phrases, vocals/drums/bass activity "on iOS 27". Playback with sections. No ratings in six countries. Its page: "Copy-protected (DRM) tracks from streaming services can't be analyzed." (verified). It has nearly all the raw data the idea needs, and nobody rated it.
- Apple's own sample app, **Music Understanding Lab**, plays a file while tiles for rhythm and structure update. (verified, WWDC26 session 253)
- **Habanera** (id6790565534, 15 Aug to 28 Sept 2026): "Classical music explained live", cards explaining the moment; fixed library; no ratings. (verified)
- **David-Fignolet and tamersalama / annotated-listening** (GitHub, Dec 2026; Show HN 15 Dec 2026, 7 points): score-synced guides for orchestral pieces. (verified, listings)
- **Hidden Player**, **Otoha**, **MusicSmart** (US 274), **NowPlaying** (US 198): stems, subtitles, credits, facts. Not this. (verified, store pages)
- **Track Notes** (id6748657065): people write their own timed notes on Apple Music tracks. US 3, JP 7, KR 1. (verified)
- **Songle** front page: 2,920,235 registered songs; last news item 2019. Still up. (verified)
- **Amazon Music** X-Ray trivia, and Alexa+ in the app: facts and talk, not moments. (reported / verified on Amazon's page)
- **Google Play**: Moises 446K reviews, 50M+; Chord ai 62.2K, 1M+; Apple Music Classical 5.6K, 500K+. (verified; Play shows the same totals in US, GB, JP)
- Can an assistant do it? A secondary page read on 26 Dec 2026 (counterparts.ai, 8 Dec 2026) says the Gemini app takes song files and Google's audio guide names music; ChatGPT takes audio files on paid plans but its help does not mention music. That gives a written report on request, not lines during play. (reported)

## Is the machine right often enough?
- MusTBench (abstract, above): timing is the weak point.
- Digital Trends on a micro1 test of 17 Dec 2026: street recordings, ten human experts; the best model 80.4%, two others below 60% ; invented instruments. Live street sound, not studio recordings, so harsher than the idea needs. (reported)

## Is the need real? For and against
- For: test audience for the Concert Companion, New York Philharmonic, 27 May 2004: "Everybody, absolutely everybody, said that it made them listen harder" (verified, Greg Sandow, who wrote the texts, so an interested witness). Same writer: "about the hardest writing I've ever done" ; people "will only have time to read one short sentence".
- For: Spotify users asked for Behind the Lyrics back after it went (verified, community thread). Apple put the form into Classical in 2025.
- Against: Margulis, Psychology of Music, 2010: non-musicians enjoyed Beethoven quartet excerpts MORE without a description read just before (University of Arkansas release, read; paper not opened).
- Against: PHENICX, 15 Oct 2014, 20 users in the hall with timed texts on the phone: "the expected level of intrusion is very high"; most said it distracted them from listening (verified, project page).

## Verdict: PART ONLY (falls as "never done")
Apple Music Classical does precisely this, moment by moment, for 150+ classical works, in an app with 29,308 US ratings. Missing: every other kind of music, and any recording the editors have not written up. For any song, the form exists (Popup Music, Behind the Lyrics until about 2021) but writes about the song, not the sound; the sound analysis exists (Moises, Chord ai, BeatLens, lacuna.fm) but as charts or a report, not lines at the moment. I found no product that joins the two for popular music. Confidence that none with real use exists: fairly high for US stores, GitHub, Hacker News; lower for Android in Asia and for WeChat mini-programs, which I could not search.

"What is different now" is weaker than claimed. Apple's framework returns four instrument groups, unlabelled sections and no melody, and refuses protected streams. Two of the three sample lines work (drums drop out; key moved up); "the bass carrying the tune" does not. And "any recording you like" becomes "files you own", or a microphone.

Strongest honest form: Apple Music Classical's listening guide for popular songs, at most five or six lines a song, on a second listen by choice, starting with songs prepared and checked in advance, with an audio-analysis pass to find the moments and place them.

## Where I looked
35-odd searches in English, Chinese, Japanese, Korean, German, Spanish, Portuguese. App Store pages in US, GB, DE, JP, KR, BR; Google Play in US, GB, JP; Chrome Web Store; GitHub search; Hacker News 2025-26; Apple developer pages; Spotify, Amazon, TechCrunch, MacRumors. Patents: one search, synchronised scores and video only, nothing on commentary. Blocked: iTunes search service (403), sfcv.org, Product Hunt pages, skillsmp.com, one GitHub listing. The 1990s sales figure (half a million) not confirmed anywhere I opened.
