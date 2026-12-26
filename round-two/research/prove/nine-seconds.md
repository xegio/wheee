# "Nine Seconds of Dad": an attempt to prove that it already exists

Written 26 December 2026 by a fresh research agent, acting as prosecutor.

Tags: **verified** = I opened the source and saw it. **reported** = someone else says so. **inference** = my own reasoning.

The candidate: you name a person. The app goes through every photo and video on the phone. It says how many seconds of that person's voice you have, plays them, says what is missing, and names one thing to get. Its sharpest form: "How much of their voice do you have?" One person, one honest number, then every second in order.

## 1. Verdict

**The claim "never done" falls. The same thing exists, with almost no use.**

1. **목소리 발굴 / Voice Excavation** (Korea, November 2026, 1 star on GitHub). You give it family videos, phone calls and voice memos. It finds one person's voice, whether or not they are seen. Its result page is headed "Father's voice, year by year" and says "**Found 53.7 seconds in all, in 7 years**". Then it plays every second, year by year. Clips it is not sure of are held back and it asks "is this the same person?". It is meant for "a parent who has died or is too ill to record again", and it shows only what was found. That is the sharpest form of the candidate, almost line for line. (verified in its screenshots and source code)
2. **Who's in Photos? Family Count** (Japan, 8 December 2026, 0 ratings) does the other half for photographs, on the phone: a count per person, a count for "just the two of you", who is "missing out", who is always behind the camera, and whom to photograph next. (verified in the listing)
3. **Last Photo Together** (July 2026, 0 ratings) gives the days since the last photograph with each person. The first researcher had this one. (verified in the listing)

**What I did not find:** one product that does both halves. A phone app that reads the whole library by itself and prints the seconds of a named adult's voice. Any product that says "you lack a video of him talking; get that next". Voice Excavation makes you choose the files yourself, and it says nothing about what is missing.

**Why I still call it "falls".** The first researcher's case rests on one sentence: "I found nothing that gives this number for anyone." That sentence is wrong. What is left is the phone's own scan, plus one line of advice. That is an improvement on something that exists, not a new thing. (inference)

If the project counts only the full phone version, the fair label is "stands only in a narrower form": *the phone counts it by itself, with no files to choose, and names the one gap.*

How sure: 9 of 10 that Voice Excavation prints the total and plays it, because I saw the screenshots and read the line of code that writes it. I could not use the live service: it did not answer on two tries (Cloudflare error 1033).

## 2. The wordings I used

| Who | What they would call it |
|---|---|
| Ordinary person, English | "do I have a video of my dad talking", "find mum's voice in my videos", "how many photos do I have with my dad", "what will my kids have of me", "mum is never in the photos" |
| Chinese | 找出视频里爸爸的声音, 和父母的合照, 合影 统计, 多久没和爸妈拍照, 留住声音, 声纹 相册 |
| Japanese | 父の声, 動画 声 探す, 声 何秒 残っている, 家族写真 偏り, ママが写っていない, ツーショット 枚数 |
| Korean | 목소리 발굴, 부모님 목소리, 가족 목소리 동영상 찾기, 부모님과 사진 몇 장, 엄마 사진에 없는 엄마 |
| German, French, Spanish, Portuguese, Russian, others | Stimme Papa Videos; retrouver la voix d'un proche; voz de mi papá videos; quantas fotos tenho com minha mãe; голос родителей видео; papa ki awaaz; suara ayah ibu video; babamın sesi video |
| Developer | speaker diarization of family videos, voice print + photo library, voiceSeconds per person, photos per person, last time you saw them, voice message duration per user |
| Researcher | speaker recognition across recordings, target speaker extraction, audio-visual diarisation of home video |
| Patent lawyer | aggregate duration of speech attributed to a known person; deficiency in a media collection with respect to a person |

## 3. The limited searches I ran

| Place | How | What came out |
|---|---|---|
| Apple's search interface | About 180 calls in 19 countries (us, gb, de, fr, es, mx, it, br, ru, tr, id, vn, nl, in, jp, kr, cn, tw, hk). 1,852 different apps. I ran a script over every description for about 30 phrases in ten languages, and read the first lines of recent apps by eye. About 20 calls failed | **Who's in Photos?**, **パスケッティ**, **Laughify**, こえのあしあと, Photo Search, Hitokoma, Saudade |
| GitHub, repositories | About 90 wordings in English, Chinese, Japanese and Korean | HomeTrove, HomeVideoSearcher, Houseframe, family-archive-weaver, Voice Journal Studio, WeFlow, chat tools |
| GitHub, text inside files | About 35 wordings. The first researcher did not say they used this | **Voice Excavation**, Ente's "last time you saw them", Shadow's voice seconds |
| Hacker News | 10 wordings | Nothing close |
| Web search | 10 searches, then stopped (see below) | Glimpse, VIDIO, Whally and other chat analysers |
| PubMed | 2 searches | Nothing |

**A limit I hit.** After 10 web searches the shared budget (1,000 calls for all agents together) was used up. I was told not to get round it by asking search engines another way, and I did not. So these were **not searched by me**: Google Play, Product Hunt, Chrome Web Store, Firefox and Edge add-ons, Reddit, X, Google Patents, Google Scholar, arXiv, WeChat mini-programs, Xiaohongshu, the Huawei and Xiaomi stores, and news about the large assistants and phone makers. The first researcher ran a few searches in most of these. They remain thin.

**Why the first researcher missed them.** (inference) "Who's in Photos?" is 17 days old and is about balance in a family, not about loss. パスケッティ is 6 days old. Voice Excavation is described in English and Korean as a speaker-recognition project, so searches for "dad", "loved one" or "seconds of voice" do not reach it. I reached it by searching inside README files for "speaker diarization" with "family videos".

## 4. The near matches, closest first

### Voice Excavation / 목소리 발굴 (closeness 8; against the sharpest form, 9)
- <https://github.com/Im-HyeonBin/voice-memoir>, web service <https://voice.lab-it.net>. Repository made 16 November 2026, last change 25 December 2026. 1 star, 0 forks. (verified)
- "A service that finds one person's voice in scattered recordings (family videos, phone calls, voice memos) and collects it year by year. It targets the case of recovering the voice of a parent who has died or is too ill to record again, from recordings that already exist." (verified, README)
- The number. In `web/static/app.js` the title is "[person]의 목소리, 해마다" and the line under it is "N개 해, 녹음 N개에서 모두 [time]를 찾았어요": "found [time] in all, in N recordings from N years". The two screenshots show 20.5 seconds and 53.7 seconds. Each year has its own count. (verified)
- Playback: the clearest 30 seconds of each year, all of that year, or clip by clip. Download as one zip. (verified)
- Honesty: five levels of strictness, a list of unsure clips to confirm, "Yes" and "No" feed the next search. (verified)
- How it differs: you choose the files or folder. The web version takes 30 files and 30 minutes at most and deletes them after an hour. The local version runs on a computer and has no such limit stated. No photographs. No word on Live Photos. It does not say what is missing or what to get. (verified; the last by absence)
- Use: 1 star. No user numbers. Its own notes say it has not been tested on real Korean family recordings over several years. (verified)
- What it teaches about building the candidate: on real Korean videos from YouTube it found about 80% of the target's speech, and 7 to 8% of what it included was someone else. In loud restaurants it found 75 to 82%. These are the maker's own tests on 27 people. (verified in the README; not checked by anyone else that I know of)

### Who's in Photos? Family Count / 誰が多く写ってる？家族写真の偏りチェック (closeness 5; the photo half, 8)
- <https://apps.apple.com/us/app/whos-in-photos-family-count/id6844037027>, help page <https://nekotatamao.github.io/utsutteru-app/>. Susumu Yamanaka, 8 December 2026, version 1.0. (verified)
- "Whoever holds the camera may not be in a single picture this month." Counts per person per month. "See how many photos show Dad with his daughter, just the two of you, or the whole family together." "WHO'S MISSING FROM EACH EVENT." "'TAKE A PHOTO OF THEM' IDEAS: the app spots who hasn't been in photos lately and suggests taking one of them next." All on the phone. Free with advertisements. (verified)
- How it differs: no voice, no video. It adds a score, goals and notices, which the candidate wants to avoid. It counts by month, not for a life.
- It also answers the "turn" the first researcher left open, "what your children would have of you", for photographs: it tells the one behind the camera "You're in 0 photos this month".
- Use: 0 ratings in 13 countries.

### Last Photo Together (closeness 5)
- Re-opened. The listing says what the first notes say. I did not see the lifetime price myself. 0 ratings, never updated. (verified)

### MediaFind (closeness 6)
- The first notes call it "a computer, not the phone". That is mostly right, but they missed its page for exactly this use: <https://mediafind-site.pages.dev/use-cases/family-archives>. "The people who remember the stories behind the footage won't always be there to ask." It "labels who is speaking, and lets you name each voice once so it is recognized in other recordings." Its guide adds: for someone "mostly heard, not seen ... use their voice instead". (verified)
- It shows each speaker's share of talk time for one file or meeting. I found no total for one person over the whole library. (verified in the changelog, by absence)
- There is an Android companion in beta that searches the computer's library over Wi-Fi. (verified)
- Price: $89.99 **a month** when paid yearly ($1,079.88 a year), not $89.99 once. Naming and searching voices is free, up to 10 files. (verified) No sign of use found.

### パスケッティ / Pasketti: Family Memories (closeness 5)
- <https://apps.apple.com/jp/app/id6836099820>, <https://pasketti.toyoshi.chatgpt.site/ja/>. Ryuichiro Toyoshi, 19 December 2026. (verified)
- "The voices of your children back then, buried in Live Photos. Found automatically, joined into a film." Goes through the whole library on the phone, starting from a face you choose. $5.99 a year. (verified)
- How it differs: for children. Its own guide says a chosen face "does not identify the person speaking". No count. (verified)
- Use: 0 ratings in 11 countries.

### Babbly (closeness 5)
- Re-opened. As the first notes say. "Babbly recognises children's voices in general, not one particular child." 0 ratings. (verified)

### Laughify (closeness 4)
- <https://apps.apple.com/us/app/laughify/id6768401506>. CognitiveForest LLC, 5 June 2026. "Find the laughs hiding in your camera roll." Goes through all videos and Live Photos on the phone. Not by person. 8 US ratings. (verified)

### Ente Photos: "last time you saw them" (closeness 3)
- Its code has a memory of the type `lastTimeYouSawThem`. When a named person has not been in any photograph for 365 days, it shows the last day you have with them, under a "throwback with [name]" title. (verified in `people_memory.dart`, and for the 365 days in a copy of the code kept by another developer)
- It shows the pictures. It does not say "nothing since". The app has 308 US ratings and says it keeps over 900 million memories, so this is the only near match in an app with real users. (verified)

### Chat tools that add up one person's voice messages (closeness 3)
- telegram-voice-message-duration-reporter (1 star): total voice-message time for each person for each day. Made for language teachers. Shadow, a Telegram client, keeps `voiceSeconds` for each person in a chat. (verified)
- WeFlow (17,197 stars, China) counts each person's WeChat voice messages by number, not by time. (verified in the source)
- These matter because much of a parent's voice is in chats, and the candidate cannot see it there. (inference)

### Also opened, not close
HomeTrove, HomeVideoSearcher, Houseframe (names faces and voices in home cameras), family-archive-weaver, family-archive-curator, Voice Journal Studio, Yaadein, Keepsake, Glimpse (talk to a copy of a dead person), こえのあしあと, Baby Journal: Little Echoes, Photo Search: Ask Your Photos, Saudade, Hitokoma, PhotoCTL, apple-photos-mcp (lists people with photo counts), Daglo voice matching. (verified)

## 5. The sources the case rests on, re-opened

| Source | What the notes claim | What it says | What it measured |
|---|---|---|---|
| Last Photo Together, App Store | The photo half, same pitch, 0 ratings | The same. True in the 11 countries I could open | A listing |
| YouGov, 6,090 US adults, 31 May to 1 June 2022. Read in full | 47% regret not recording a conversation; 33% have, 59% have not | True. One thing left out: among those who **had** recorded someone, 77% also have the regret | What people said. Nothing on voices, and nothing on what they do when told |
| New York Times readers, by way of the NZ Herald, 2023 | A widow "had never thought about capturing his voice"; she found one video and wept. "The best single support for the idea" | True. But the video was made by the YMCA for a fundraising campaign, and she had "no recordings" of her own. The app would have found nothing. It would have helped her only **before** he died | One person's story |

## 6. Statements in the first notes that need correcting

- "I found nothing that gives this number for anyone." Not so: Voice Excavation does.
- MediaFind is $89.99 a month, not once, and it has a page for family videos and an Android companion.
- "Apple does not let outside apps read its people albums, so the app must group faces itself." Partly out of date. Pasketti says that on iOS 27 it uses "native Apple person matching" for faces the user picks. I could not confirm this in Apple's own documents. If true, the photo half is now even easier to copy. (reported)

## 7. The pattern again

At least nine small products now sit around this idea: Laughify (June), Last Photo Together (July), Babbly, Visora and Voice Excavation (November), Who's in Photos?, こえのあしあと and パスケッティ (December), and MediaFind. None has more than 8 ratings in the US. Three of them came out in the last three weeks. This is the round's usual pattern: when a thing becomes easy, many people make it at once and nobody comes. (count verified; the reading is inference)

## 8. What I could not check

- Everything that needs web search (see section 3). Google Play is the largest gap.
- The large assistants and phone makers. I opened only Google's help page for Ask Photos. The part I read says nothing about voices or about counting seconds. I could not look for news from Apple, Samsung, Microsoft, Meta, OpenAI, Amazon, ByteDance, Xiaomi or Huawei.
- Patents. Google Patents refused CN122269099A and US10497382B2 on two tries. I did not read their claims.
- The live Voice Excavation service (down), and when it first opened.
- Any app itself. I read listings, screenshots and code, and used none of them.
- Product Hunt pages (refused).
