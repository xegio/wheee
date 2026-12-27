# What became possible in music models, late 2024 to December 2026, and what to make of it

Researcher's notes, 27 December 2026. Tags: **V** verified (source opened, says so), **R** reported, **I** inference.

## 1. What the register was, and what was read

- Google's change log for its model interface: every entry from October 2024 to 15 December 2026 that names music or live sound (about 20 dated entries). **V**. The guide "Generate and edit music" was read in full. **V**
- The blog of Google's open music project (all titles; the posts of 4 June, 24 July and 8 December 2026 in full) and the model cards of its 2nd and 3rd live models. **V**
- ElevenLabs' change log, all entries that name music, singing, stems or voice change. **V**
- A public model library asked by its programming interface with 14 questions: 503 models created since October 2024 came back; the 170 best liked were read by name, date and licence; 11 model cards opened. **V**
- arXiv asked with 16 questions, October 2024 to 27 December 2026: 179 papers by title (about a third are noise), 13 abstracts read. **V** for title and date.
- Apple: pages of Music Understanding, ShazamKit and MusicKit. **V** (The rest of Apple's list is in the colleague's file able-apple-sound-camera.md.)
- Not opened: the licence cards of Stability's Stable Audio 3 and Meta's sound separator (401), Spotify's developer blog (404), the video networks' own pages of the radio game below (view counts), Suno, Udio and Klay's own pages (only news titles). Apple's store search answered about one time in three (403).
- 24 web searches used, no page opened with the shared page tool.

## 2. Rows: new abilities

Date | name | what a program can do now | where | limit

1. 8 Dec 2026 | Magenta RealTime 3 | listens to live sound and plays along, foreseeing 320 ms, without a click track | Mac with Apple chip; volunteers' ports to Windows, Linux and the browser within two weeks | free for commerce (CC-BY 4.0), 2.3 billion parameters, mostly instrumental; no phone version by the maker | **V**
2. same | roles | ask for bass, drums or "other" to complete what it hears | same | same **V**
3. same | tempo followed inside the model | slows down and speeds up with the player | same **V**
4. 4 Jun 2026 | Magenta RealTime 2 | plays from keys, text or a sound sample with about 200 ms delay | any Mac with Apple chip (small size) | CC-BY **V**
5. Jul 2026 | port of the same to the iPhone by volunteers | live music made on a phone | iPhone | mentioned by the maker **V**, not tried
6. 20 Jun 2025 | Magenta RealTime 1 | the first open live model | large card **V**
7. May 2025, closed 15 Dec 2026 | Lyria RealTime | steerable endless music over the net | any | **shut down; "there is no drop-in real-time streaming replacement"** **V**
8. 15 Dec 2026 | Lyria 4 | songs of up to 5 minutes, altered turn by turn | any, over the net | $0.10 a call, paid tier **V**
9. same | arrange around an uploaded instrumental, locked to its timeline | a home recording of a piano gets a band | "raw uploaded audio must be purely instrumental with no detected singing, speech, humming" **V**
10. same | repaint a stretch, prepend, extend | **V**
11. same | take out, add or swap one instrument per call | only on songs it knows or uploads without voice **V**
12. same | rewrite or translate a line and keep the tune | own songs only **V**
13. 3 Sep 2026 | Lyria 3.5 | song from up to ten pictures | **V**
14. 25 Mar 2026 | Lyria 3 | 30-second clips with words **V**
15. all three | hidden watermark and origin label in every file | **V**
16. all three | "Describe a style, not an artist"; imitation and known lyrics may be blocked | the rule that decides most ideas **V**
17. 21 Dec 2026 | ElevenLabs Dubbing 2.5 | dubs sung passages with the melody, from the full mix | "a match [with licensed music] stops the dub" **V**
18. 14 Dec 2026 | ElevenLabs Voice Changer 2, singing mode | your singing in another voice, shifted by up to 24 half tones | uploads checked, a match fails **V**
19. 21 Dec 2026 | songs sung by a voice designed from words | paid **V**
20. 14 Sep 2026 | Music 2.5, plan line by line, music for a film | **V**
21. 14 Dec 2026 | strength of a fine-tuned style | **V**
22. 11 Dec 2026 | ACE Music 1 Flash | whole song at home, "first audio after 4.4 s" on a big card, 10.7 s on a new laptop, 30 languages | own licence **V**
23. same | writes melody and chords as text first, follows changes, covers a given song **V**
24. Jan 2026 | ACE-Step 1.5 | free song maker for home machines | MIT **V**
25. 9 Sep 2026 | YuE2 | song with an editable score | non-commercial **V**
26. 15 Sep 2026 | hum to song on YuE2 | hum 10 to 30 seconds, get a song that keeps the melody **and the way you hummed it** | non-commercial **V**
27. 7 Aug 2026 | MiniMax Music 3 | five-minute songs, open weights **V**
28. 14 Sep 2026 | MuLaCover | cover of a given song in another style or language | non-commercial **V**
29. 17 May 2026 | Stable Audio 3, small sizes for sound and for music | short sounds on small machines | own licence, card not opened **R**
30. 1 Dec 2026 | DeFormer | takes a recording apart into 12 families of instruments, 46 million parameters in the small size | non-commercial **V**
31. 28 Sep 2026 | paper on running ordinary separators live | delay down to 23 ms without retraining; "only HT-Demucs runs faster than real time on a GPU" **V**
32. 2025 to 2026 | AudioShake, LALAL.AI kits for developers | separation live on the device | paid **R** (titles)
33. Dec 2025 | music taken out of a live broadcast | **R** (titles)
34. 30 Jul 2026 | CrowdioSet | separation that holds up in noisy concert recordings; models and data open **V** (abstract)
35. 9 Jul 2026 | MuScriptor | notes of several instruments from real recordings, open weights **V** (abstract)
36. 23 Oct 2026 | JIT-MPE | which notes sound right now, within 50 ms, 86,000 parameters, one processor thread **V** (abstract)
37. 11 Oct 2026 | Sori | turns **non-musical** sound into notes, live, on an ordinary processor, with a dial from faithful to musical **V** (abstract)
38. 7 Dec 2026 | R2Sing | singing in a voice known only from a little speech **V** (abstract)
39. 30 Jul 2026 | MeanVC 2 | live voice change **V** (row only)
40. Apr 2026 | MOSS-Music | words, chords and description from a recording, Apache licence **V**
41. Jan 2026 | Music Flamingo | talks about a recording **V** (row only)
42. 12 Dec 2026 | Overtone | brings back the high tones of poor recordings, 19 million parameters **V**
43. 24 Sep 2026 | MuseTimbre | plays one recording with the sound of another instrument **V** (abstract)
44. 8 Dec 2026 | FoleyStream | live noises for running video **V** (abstract)
45. Aug 2026 | MazzikaAI | live Arabic maqam accompaniment; it steered row 7, which is now shut **V** (abstract)
46. Jun 2026 | StreamMUSE | live accompaniment over the net, in notes **V** (abstract)
47. May 2026 | Live Music Diffusion Models | live jam on a games laptop **V** (abstract)
48. 18 Oct 2026 | whistles and wrong lyrics | finding a song from a whistle is still weak: about 6 in 10 against a small collection **V** (abstract)
49. Jun 2026 | Apple Music Understanding | key, beats, bars, sections, active instruments, loudness of any own file | all of Apple's 2026 systems | files, not protected streams **V**
50. since 2021 | ShazamKit | names a recording, also "background music playing in a restaurant", and **the second within it** | iPhone, Android | not new **V**
51. since 2021 | MusicKit | start any catalogue song at any second inside your app | subscriber needed for whole songs (I) **V** for the playhead
52. 2026 | Apple's Media Device framework | one app receives and changes the sound of another | iPhone, by grant of Apple | **R** from this project's dev-app-sound.md
53. 21 May 2026 | Spotify and Universal agree on covers and remixes by listeners | inside Spotify only **R**
54. 2026 | Kobalt and Merlin join | same **R**
55. reported for the first quarter of 2027 | the tool itself, at 4 to 5 dollars a month | not out yet **R** (title)
56. 20 Nov 2025 | Klay signs all three large companies | closed service **R**
57. Oct and Nov 2025 | Udio settles with Universal, then Warner | closed service **R**
58. Oct 2026 | Karaoke separators by volunteers, lead and backing voice apart | **V** (rows only)
59. Sep 2025 | SongFormer | finds verse and chorus **V** (row only)
60. 6 Aug 2026 | Bander, "a bandmate who listens" | live partner for a guitar on the phone | 182 US ratings, 46 British, in under five months **V**. The nearest consumer product of row 1, before row 1 existed.
61. 9 Dec 2026 | Music-M.rs | row 1 in the browser by web graphics | volunteer's work, 1 star **V** (row only)
62. 21 Dec 2026 | fine-tuning kits for row 1 on one's own recordings | **V** (row only)

**What the agreements decide (I):** an outside developer may play, stop, name and place a famous song, but may not take it apart or change it in a service. Three rows of December 2026 (9, 17, 18) refuse famous music by machine check. So an idea about songs people love has to work with the switch, the playhead and the name, or on the person's own files on the person's own machine.

## 3. Ideas

Row 1 to 3 (a band that listens)
1. Drum with your fingers on the table and bass and piano fall in; fingers cannot be out of tune.
2. The three chords you still know from school are enough for an evening.
3. A child bangs on pots; the kitchen has a band.
4. Read aloud, and the music follows your voice.
5. The neighbour's thump comes through the wall; your earphones add the rest of the band in time.
6. The snorer beside you becomes the slow drummer of a night piece.
7. The dishwasher's programme as a one-hour concert.
8. Your laughter gets a brass answer.
9. The train is the drummer.
10. Whistle on the stairs; the staircase whistles the second voice.
Row 4, 5 (playing without knowing how)
11. Any key you press fits (judged before: B78).
12. The home film's silent parts get music while it runs.
Row 8 to 12
13. The melody you made up at twelve, from a cassette, with the orchestra you heard in your head.
14. Your own recording made longer by exactly the minute you need.
Row 17, 28 (songs in your language)
15. The song you have loved for twenty years, understood at last: same voice, your language.
16. Your national anthem in the languages of your guests.
Row 18, 38 (voices)
17. Hear yourself at full voice while you murmur (judged: B48).
18. The song in your voice before you try it (exists).
Row 26
19. The tune that has been in your head all day, taken out through a hum, so that it leaves you alone.
Row 30 to 34 (taking apart)
20. Music out of the documentary so that you can hear the speaker.
21. Only the person beside you at the concert video, singing.
22. The singer goes and the choir of the audience stays.
23. The voices behind the music in an old party video.
Row 35, 36
24. The note your kettle, door and fridge sing, and which song they begin.
25. What chord is this street?
Row 37 (non-musical sound into notes)
26. A conversation at supper as a piano piece (near B87).
27. A day of your street as a music box.
Row 42
28. Your old low-quality files made whole again.
Row 44
29. Silent films of your childhood with their noises.
Row 49
30. Two songs of yours that fit together play as one (listed by a colleague).
31. The song that gets to its chorus as you reach the door (judged: B44).
Rows 50 and 51 (name, second, playhead)
32. **It was playing: the song in the background of your own old video comes forward and goes on as the real record.**
33. A list of every song that was playing in your life by accident, with the film it comes from.
34. The song of the summer: which one turns up in most of your clips.
35. Where in the world you heard the same song twice.
36. The café whose radio you liked, by what it played in your clips.
Row 51 and 52 (the switch)
37. **The tunnel: the song you are singing to goes silent and comes back, and you find out whether you are still in it.**
38. The singer hands you the line and takes it back.
39. The last second before the chorus is held a moment longer.
40. The song plays on in your head: silence that gets longer every week.
41. Guess where the song is now: it has been running silently since breakfast.
42. The doorbell waits for the end of the bar.
43. One word of the song is missing; which?
44. Wipers and indicator fall on the beat of the song (near X21).

### Sieve
- 4: Novel Effect does it for known picture books (from memory, I; not opened). 5, 9 and 44: near X21 and RjDj; no wish shown. 6 and 7: near X47, which fell. 8, 10, 24, 25, 27: one evening. 11, 17, 26, 31: judged.
- 15 and 16: the best wish among them, and closed by rows 16, 17 and 18; one maker sells it (heartmula.com, **V** as a link on its card).
- 13, 19: any song maker does it when asked.
- 20: strong old complaint; kits for broadcasters exist (row 33), browser add-ons too (I).
- 1, 2, 3: Bander does it for guitar; at least eight free wrappers of row 1 appeared in nineteen days (**V**, GitHub, 0 to 13 stars), one says "You play or sing into the browser". Tapping on wood is untested. It is also B67 again. Too close and computers only.
- One birthday song through the years: found by a colleague first (life-turning-points.md, H).
- Left: 37 and 32.

## 4. The two that are left

### A. The tunnel (idea 37)
**What.** You sing along to your own music. At a moment you do not know, the sound goes out, as in a tunnel. The song runs on unheard. You keep singing. Ten seconds later it is back, and you hear at once whether you are still together.

**People do it already, by hand, in public.**
- New Zealand, The Edge Breakfast, the segment "Hit the Spot": "Clint then drops the music out, and Dan has to keep singing in time ... Clint then cranks the music back up at the peak of the song, and we all find out if he hit the beat". "Is it the simplest radio game ever? Probably." 15 July 2025. https://www.rova.nz/articles/a-dutch-radio-station-has-picked-up-the-edge-breakfasts-hit-the-spot-game **V**
- Netherlands, Qmusic took it over after seeing it online. Same page **V** (the station's own page not found).
- South Africa, HOT 102.7: "keep singing when the music disappears… and hope you're still in the right place when it comes back." 4 June 2026. https://hot1027.co.za/?p=29625 **V**
- Still running: a round with Harry Styles' Watermelon Sugar is among the station group's best moments of 2026. https://www.rova.nz/articles/rova-wrapped-the-wildest-most-heartwarming-radio-moments-of-2026 **V**
- Two small videos of the last three days ask viewers to do it: "Can you keep singing when the sound cuts out?" (25 views) and "Keep The Beat! The Music Stops... Can You Stay On It?" (162 views). **V**, titles on the video site's search page, 27 December 2026.
- A close cousin: singing karaoke without the words, a hashtag with "over 12.5 million views"; people in it could not "get in lockstep with the recording". https://news.yahoo.com/tiktokers-trying-failing-karaoke-without-184803038.html **V**
- Not shown: no view count of the segment itself; that anyone asked for an app; that people like to play and not only to watch somebody fail; that people do it alone in the car (likely, I, no count found).

**Why it should be possible to do, and not trivial.** According to PubMed, 46 people sang two pop songs from memory and 72% of the takes were within 8% of the true tempo (Levitin and Cook 1996, https://doi.org/10.3758/bf03205494, abstract only **V**). At 8% off, ten seconds of silence put you 0.8 s out, which anyone hears (I). A brain-scan study describes "unprompted auditory imagery", hearing with no sound there (Kraemer and others 2005, https://doi.org/10.1038/434158a, abstract only **V**; that it used gaps cut into known songs is from memory, I).

**Building it.**
- Android: any player at all. The system lets an app mute the music stream while the player runs on: "ADJUST_MUTE" with adjustStreamVolume (developer.android.com/reference/android/media/AudioManager **V**). No delay problem, because the song itself never stops (I).
- Any browser: the video site's player for web pages has "player.mute()" and "player.unMute()" (developers.google.com/youtube/iframe_api_reference **V**).
- iPhone: own files are simple. Streamed songs: MusicKit has no volume, only pause and playhead (**V** for the playhead), so the return may be a fraction late (I). The new framework of 2026 (row 52) would do it exactly, by grant of Apple.
- The microphone is needed only for a number ("0.3 seconds early"). In the gap only you are heard, so nothing has to be separated (I).

**Search for copies.** Google Play, 9 questions in English, Japanese, German, Spanish and Dutch; Apple's store by web search and look-up (its own search refused nearly every question); GitHub 4; web searches in English 5, Japanese 1, German 1. Nothing does it. Nearest: Beat Battle (April 2024, 3 US ratings) stops your playlist at random for musical chairs, and the song waits; Singsong (August 2025, 6 ratings) lowers the singer under your voice; metronomes for musicians that fall silent for some bars (from memory, I); television's "Don't Forget the Lyrics", where the music stops and the words are the test (I). Most likely hole: a small web toy, or a mode inside a karaoke or rhythm game, that no search word reaches.

**Why nobody did it.** The game was lying in cars for decades and got a name only on breakfast radio, about 2025 (I). App makers think of songs as something to play, score or name, not to switch off (I).

**Against it, hard.** A friend with a thumb on the volume button does it for nothing. The radio segment is fun because a presenter fails before an audience; alone it may be amusing for a week. It asks for people who sing, and who know the song by heart. A driver must not touch it. On the iPhone the clean way hangs on Apple's grant. And nothing from the last two years is needed for it: it is a missing idea, not a new power.

**Second week.** It sits on something people do anyway, every song is a new test, and the silence grows with you: five seconds, ten, a whole verse.

### B. It was playing (idea 32)
**What.** The phone goes through your own old videos and finds music that happened to be on: the café, the taxi, a wedding, the kitchen radio. You press play: the clip runs as it was, tinny and full of talk, and at the very same second the real recording rises out of it and carries on while your pictures go by.

**Building it.** ShazamKit: matches can occur "even when the captured audio is noisy, such as with a partial recording of background music playing in a restaurant"; "matchOffset: The timecode in the reference recording that matches the start of the query" (**V**, developer.apple.com/documentation/shazamkit). MusicKit: changing playbackTime "moves the playhead" (**V**). Separation on the device (rows 30 to 34) could lift the music from under the talk before asking; that is the part of the last two years. Whole songs need a subscription (I).

**Wanting.** 31 people kept a diary for 7 days: music brought back a piece of their own life "on average, once per day", often "during routine tasks such as traveling and housework" (Jakubowski and Ghosh, online 2019, https://doi.org/10.1177/0305735619888803, abstract only **V**). An online sample of 657, set up to mirror British adults, found music memories more relived and more personal than television memories (https://doi.org/10.1525/mp.2021.38.5.435, abstract only **V**). Not shown: that anybody wants the songs of their own clips; how many clips hold a song that can be recognised. That second number decides everything and was not found.

**Copies.** Songcavator (July 2022, last changed September 2022): you choose one video, it names the song, opens Apple Music and keeps a list; **0 ratings in the US, Britain and Japan V**. Music Identifier (2021; 7,917 US ratings), SaveSound (April 2026; 2) and TuneTrace (May 2025; 6) name the song of one chosen video **V**. None is found that goes through the whole library by itself or lets the clip open into the record. Near relatives judged: B50, X1, X36.

**Against it.** A one-at-a-time version has had no rating in four years, which may mean that nobody cares. Many people have few clips with music, and then it shows nothing. X1 and X36, sound out of one's own videos, were near misses three times. After the first evening only new clips feed it, though the list itself is worth playing again (I).

## 5. Facts for others
- The only steerable music stream over the net was closed on 15 December 2026. Anything built on it, among them the project's Lyria Camera note, is dead; live music now means a computer in the house. **V**
- Row 1 answers part of what stood against B67, the band that falls in: a band that keeps to your tempo now exists and is free. It does not answer the other part, a microphone always open, and it is not on a phone. **V** for the first, I for the rest.
- Bander has 182 US ratings in under five months for a partner who listens to a guitar: the only sign of buying found in this field. **V**

## 6. Added after a last search
- Audio-Nomad (GitHub, June 2025, 2 stars): "A local Python + Flask app that scans your audio/video files (MP3, MKV, MP4), identifies songs via the Shazam API, saves them to a..." list. **V**, description line only. So going through a folder of films and naming the songs exists, as a home-made program with no visible use. Idea B keeps as its own only the clip that opens into the record at the same second; the list of songs is not new.
- For idea A, ten further GitHub questions gave nothing; Apple's own store search answered one more question, in the Netherlands, with an empty list. **V**
