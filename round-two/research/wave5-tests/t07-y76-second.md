# T07 second test: Y76, the song that speaks your language

Second fresh researcher, 27 December 2026. Tags: verified = I opened the source and it says so; reported = a secondary source or a listing says so; inference = my own reasoning.

## Log of the search

- GitHub's programming interface refuses single repositories from this machine (403, "access to this repository is not enabled for this session"). I did not try to get round it. The public search over names and descriptions works. (verified)
- GitHub search, 27 December 2026, words: 空耳, soramimi, mondegreen, misheard lyrics, homophonic translation, 空耳 歌词 AI, 空耳 生成, 谐音 歌词, 몬더그린. New things the first tester did not name (all from listing lines only, so "reported"):
  - LeeRolling/KongEr, 13 October 2026, 0 stars: generator of English soramimi from Chinese, "funny mud go pee" style. Text only.
  - Puchiko1/SoraMimi, September 2025, 0 stars: Chinese into Japanese sound-alikes.
  - hy0713/neteasemusicfollowsinger, 7 October 2026, 0 stars: sing-along companion in five languages for Windows and Android, offline sounds, "novice sound-alikes", in step with NetEase Cloud Music.
  - NewChromantics/PopMondegreen, 2023 to 2025, 1 star: a library "using shazamkit to listen for things".
  - dylanolk/mondegreen-generator-backend and ladymonde.green, September 2024 to December 2026, 0 stars: a "mondegreen generator".
  - molly/misheardly, 2014, 13 stars: a bot that misheard song lyrics.
  - AlexPoone/various-shell-scripts, 2017, 1 star: turns Spanish and French texts into soramimi English.
  - selinaa2952-lab/soramimi-yoru, 24 December 2026: no description.
  - soramimic/soramimic-video, July 2026: parody singing and video from karaoke data files.
- Page-reading tool: refused by its hourly budget on five tries early on (github.com pages for john-zhujia, vJ39, hy0713). See below for later tries.
- Apple's store (27 December 2026; about half the requests refused). Found and read in full as store descriptions (all verified as descriptions, not run):
  - **粤语歌谐音歌词** (China, id 6783602826, first out 9 July 2026, 0 ratings). While Apple Music plays, it shows line by line, in time with the song, "original" Cantonese spelling and Chinese sound-alikes, for "more than a thousand" songs, prepared beforehand. Its purpose is learning to sing, "every character is annotated with its sound". It works from the music app, not the microphone. No claim that the lines mean anything or are funny.
  - **Huqqs** (US, id 6761159829, 10 June 2026, 11 ratings). "Identifies the song playing around you and shows its lyrics in time with the music, with translation into 20+ languages", by microphone, from a television or a record; even live singing. So the whole listening and timing half of Y76 is a shipping product. It shows the meaning, never the false line.
  - **Lyrical** (US, id 6759707037, 28 April 2026, 20 ratings): timed lyrics, song recognition in the room, spelling in Latin letters.
  - **SingSay** (Japan, id 6835024098, 16 November 2026, 1 rating): "sing it as it sounds", Korean and English lyrics to katakana by rules. No meaning, no timing.
  - 空耳放送局 (Japan, id 6837020617, 23 November 2026, 1 rating): 94 fixed quiz items, machine-spoken, no songs.

## Studies read in full by me (all verified)

- **Beck, Kardatzki, Ethofer 2014** (PLoS ONE, doi 10.1371/journal.pone.0084667). 23 German speakers, 41 English and 20 German clips "broadcasted by radio stations because of their potential". The line was on the screen while the clip played in run 2; the rating was given in run 3 without the line. So 33.5% is what remains after one showing, and 66.0% of foreign clips gave nothing at all. Strong effect: 11.0%. New lines 30.0%, known lines 74.0%. By clip from 4.4% to 82.6%. Wit against strength r = .58, only for clips already misheard, so it does not show that wit causes the effect. "Cannot unhear it" is only "reports of many of our study participants", not measured. Nothing on machine-made lines, and nothing on hearing while the line is on the screen.
- **Giraldi and others 2026** (doi 10.1162/IMAG.a.1178, read through PubMed Central). 21 Italian students. 20 illusory trials each, clips of 1 to 4 seconds "selected from a large number of files available on the internet, particularly on YouTube", all "piloted and screened". About 40 of about 420 illusory trials had no reported illusion. The rating of the false Italian line was not significantly below the rating of the true English line (adjusted p = 0.12; the paper's own sentence calls this "significantly differed", which its number contradicts). People were told to judge sound only. Humour is named as future work. So with hand-picked short clips the trick works very well right away; it says nothing about an arbitrary song.
- **Fredriksson 2024**, master's thesis, Helsinki, "Phonetically Constrained Natural Language Generation: Mondegreens in Poetry" (hdl 10138/589278). English to English, a small language model with a sound constraint. "Nearly all of the resulting output poems are unusable in their given state." Reason given: "The space of valid results is small after applying the constraint"; fluency and sound fit pull against each other. No listeners were asked. It is one small model with a hard constraint; it does not show that a newer model with sifting would fail.
- **Omomo 2021**, master's thesis, Tsukuba. Correction to the idea's text: the recogniser did not listen to the song. "The author speaks out the lyrics and input the voice into Speech Recognition", sung or read, in pieces cut at the breaths. **Six** listeners (students; none a native English speaker) picked the best of three lines and then rated that one: 5.17 of 7. So the figure is a best-of-three score from six people. The raw lines are in the appendix: "Only You Yazoo", "CEO of SeaWorld", "Kumon on Rainey", "cut the weather", "I do Coke" for "arukou". A participant: "the lyrics were not make sense. But it was enjoyable." The author: "This study did not consider the meaning of the soramimi lyrics at all". The other two listening experiments had five and four people.

## Origin: the ability

- Apple's page, read by me: "The updated timecode in the reference recording that matches the current playback position of the query audio, in seconds." iOS 15 and later, macOS 12, tvOS 15, watchOS 8, visionOS 1. (verified) Not new: 2021. And a shipping outside product, Huqqs, says it does exactly this step with room sound. (verified as its claim)

## The generator half, new find

- **則音翻訳機 / Phonetic Translator** (Japan). A custom chat assistant by numa5h0, described 13 December 2024, updated 23 December 2025: https://zenn.dev/numa5h0/articles/a7a6ad42f4f196 . Type a phrase, get words in another language that keep the sound and change the meaning. By its maker's account: works for Japanese to ancient Hebrew, not for Japanese to English; weak on long text; sometimes meaningless made-up words. "What time is it now?" becomes the old joke 掘った芋いじるな. No longer available on 23 December 2025. No song, no sound, no timing. (verified through the page reader's summary) It shows that the core trick was offered as a small public tool two years ago, and what stopped it from being good.
- **Scherling and others 2022** (Frontiers in Communication, doi 10.3389/fcomm.2022.780279), limits and method read by me: 60 best lines of the Japanese television corner. The authors say writing and pictures "might also play an important role" and that the share of each was never tested; "we cannot assume that our findings are generalizable". (verified)

## What I could not open

- john-zhujia/japanese-lyrics-player-ai, vJ39/soramimi, hy0713/neteasemusicfollowsinger, ladymonde.green, producthunt.com/products/metafoni: every try ended in the shared page budget or in the page service's own limit for github.com, never in a refusal by the site. So the two leads that could break the claim are still unread after two testers.
- jojo5211-bit/sorae, subarin6128/soramimi-maker, YikaiDong-git/soramimi_god, justlivehuang/misheard-lyrics-video, LeeRolling/KongEr, Mliviusz/ThesisProject: only their listing lines were seen.
- "Soramimi: Boosting Stealthy ASR Attacks via Agent-Enabled Cross-Lingual Confusion" (Zenodo, December 2026): title only; the record gives no text and no file. By its title a program that makes cross-language sound-alikes to fool speech recognition, not for people.
- Apple's store refused about half the requests; no Dutch, German, Spanish, Korean, Taiwanese or Brazilian result is reliable. Google's store was seen only through one web search (it gave one item: 空耳英語クイズ, a Japanese quiz from 2022 by its package name).
- Handa and others 2024 and Hajika and others 2016 and 2018: not read by me. No patent on the subject turned up in one search.

## Verdict: not found

- The parts now all ship, separately (verified by store descriptions unless marked):
  - listening in the room and timed words: Huqqs, Lyrical;
  - timed sound-alike lines made for songs: 粤语歌谐音歌词 (for singing, July 2026, 0 ratings);
  - machine-made sound-alike lines for songs in a player: john-zhujia, August 2026 (reported from its one-line listing: "powered by DeepSeek AI for Chinese Konger & Romaji lyrics generation with Netease Cloud Music");
  - meaning-changing sound translation of a phrase: Phonetic Translator, 2024, gone by December 2025.
- What I found nowhere: lines made to be a joke, for whatever song is in the room, landing at the second. (inference from the search, with the gaps above)
- The gap is now thin. If the john-zhujia player gives whole Chinese phrases in time with any song, then "never done" rests only on the microphone and on the wish to be funny. In Chinese the word 空耳 covers both sing-along spelling and the joke, so the listing does not settle it. (inference)
- Why nobody has done it: not a missing idea (Japanese researchers have tried since 2009) and not the listening part (open since 2021). The hard part is the line. The Helsinki thesis found the space of valid lines small and nearly all output unusable. The Tsukuba lines are mostly nonsense. The 2024 tool failed at Japanese to English. Nobody has shown that a newer machine with sifting does better, and nobody has shown that it does not. (verified for the three; inference for the rest)
- Demand: no request found in about 20 searches; Hacker News has no maker or asker; every related app or project I saw has 0 to 2 ratings or stars, except older ones by hand. Beck 2014: two in three clips gave a new listener nothing, with lines chosen by radio stations. (verified figures; inference on demand)
- Scores: new or different 5, people would use 4.
- Strongest honest form: a small collection, not a machine for every song. For the few hundred foreign songs playing now, a machine proposes many lines, people's ears keep the few that work, the phone recognises the song, waits, lands one line, and says when it has none. Call it "not found as a product", never "nobody has done it", until the two unread pages are read.
