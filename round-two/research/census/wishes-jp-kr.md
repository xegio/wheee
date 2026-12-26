# Japanese and Korean question sites and app-request boards: notes

Status: finished, December 2026. Tags: (verified) the researcher opened the source and it says so; (reported) a secondary source says so; (inference) the researcher's own reasoning.

**In short.** Yahoo!知恵袋 and Naver 지식iN could not be taken as a list. Two Japanese app-request boards could, and they are closer to the question. Reading them was mostly a disappointment: the people who ask there want settings and file tools, not new kinds of thing. Two wishes about sound in the home came out of the question sites and are handed back. Neither is a clean "never done".

## What was obtained

| Source | What | How complete |
|---|---|---|
| 5ch Android board, "Casually: I am looking for an Android app like this" (気軽に「こんなAndroidアプリ探してます」) | 23 threads, October 2018 to December 2026 | Every thread reachable by following the "previous thread" links. Older ones returned 404. |
| 5ch software board, "Casually: is there software like this?" (気軽に「こんなソフトありませんか？」), parts 198 to 204 | 7 threads, late 2023 to December 2026 | The last 7 of 204 parts. The chain then jumped to the next board. |
| 5ch software board, "Please make software like this" (こんなソフトウェアつくってください), parts 18 and 19 | 2 threads, 2013 to 2023 | Part 17 returned 404. |
| All of the above | 28,497 posts; 3,801 look like requests; 195 of those drew an answer matching "there is none" or "impossible" | (verified) counted from the pages |
| Naver 지식iN, public dataset on Hugging Face (kozistr) | 580,383 rows, about 336,000 different questions | Undated by its owner; the contents look like about 2012 to 2018. 477 rows ask whether an app, program, site, service or machine exists. Nearly all mean a shop, a school or a repair centre. Weak for wishes. |
| CrowdWorks job 5885448, "Would it not be nice if there were a service like this" | 121 ideas, November 2020; one page with 100 | People were paid to have ideas, so this is weak proof of need. |
| Yahoo!知恵袋 | Titles only, through a search engine: about 90 questions | A small sample chosen by the search words. No views and no answers were seen. |

**How rows were chosen.** First, every request that somebody answered with "none" or "impossible", all read and coded by hand. Then the 100 ideas. Then wishes that returned several times in the 知恵袋 results. Then the other board requests with two or more replies, coded by a keyword rule. About 1,000 shortened requests were read through; the rest were seen only by the filter. 5ch has no votes or views, so replies are the only measure, and replies often mean an argument rather than agreement.

**What the boards say as a whole** (inference). When the answer is "none", the usual reason is that Android forbids it: call forwarding, two sounds at once, switching mobile data, another app's cache. These are not missing ideas. Real-world wishes are rare there: 14 of 3,801 posts mention an elderly relative, 22 driving, 9 falling asleep.

## Candidate 1: Which way is that noise? (tried but failed)

**What it is.** You put your phone and one or two old ones against different walls and the floor. After a few thumps or beeps they work out where it comes from: above, diagonally above, next door, a pipe, or the box in your own cupboard.

**Who needs it.**
- Korea's official neighbour-noise centre took 102,124 first-stage telephone consultations in 2023 to 2025. Of 148 requests for formal mediation, 13 were settled. (verified, [MTN, September 2026](https://news.mtn.co.kr/news-detail/2026092814575528854))
- Blaming the wrong home is a known pattern. A column in the Dong-A Ilbo describes people who fought the flat above for over half a year when it was the flat above that one, and says such cases are often seen at advice centres. (verified, [November 2023](https://v.daum.net/v/20231109120009938))
- One Japanese search returned six different questions that ask just this, such as "I do not know where the sound comes from. Is there a way to check?" ([1](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q12256914752), [2](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q12306858837), [3](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q1331411993)). (titles seen in search results, pages not opened)
- A second search, on a beep somewhere in the house, returned ten questions out of ten ([for example](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q12318917052)). (titles only)

**Who tried.**
- Kang, Park and Kim, Yeungnam University, June 2020: a system using smartphone sensors to locate noise between floors. Average error 1.7 m, best 0.4 m, worst 3.2 m. The database shows no citations. (verified, [abstract only](https://m.earticle.net/Article/A377229)) No product from it was found.
- 소음·진동 측정기, Korea, February 2025, 180 ratings: a noise and vibration meter that has added a "360° sound radar" using one phone's two microphones. (verified, App Store data) It points in a direction inside a room. It does not claim to say which home a thump came through. How many use the radar is unknown.
- FindThatCricket, 6 ratings, average 1.0. (verified, [App Store](https://apps.apple.com/us/app/id6759961402)) The reviews seen complain that it demands a phone number.
- One programmer used several old devices and a web page to find a dying alarm in a box. (reported, [Hackaday, November 2026](https://hackaday.com/2026/11/18/tracking-down-a-mystery-beep-by-giving-a-coding-agent-a-few-ears/))
- Korean apps called 층간소음 record and make reports for a complaint. The four newest have 0 to 8 ratings. (verified, App Store search)

**Why it failed** (inference). The study stayed a study. The apps use one phone, and one phone hears loudness and a rough direction in air. A footstep travels through concrete and comes out of every wall.

**What is different now.** Little, and it should be said. Spare phones as listening posts that join by scanning a code were shown to work for a beep last month. That is a hobby build in one room. Nobody has shown it for footsteps through concrete outside the 2020 study.

**On an ordinary day.** Someone awake at one in the morning sets out two phones, waits for five thumps, and learns whether it is worth knocking upstairs.

**Best argument against it.** It may be wrong, and a wrong answer sends a tired and angry person to an innocent door. The physics is hard: the study's worst error is a whole room. It needs two or three phones, and people in houses do not need the main use. Most would use it for a week. This project already met "Where is that noise?" and scored it low; the new parts are the Korean study, the numbers and the several-phone version.

Scores: people would use it 4, new or different now 4, can be built 4, need is real 8.

## Candidate 2: The phone that shouts when you go out without it (tried but failed)

**What it is.** The phone lies on the kitchen table and hears your front door open. It knows that nobody has picked it up, so it rings loudly while you are still in the doorway. No watch, no tag.

**Who needs it.** One Japanese search returned seven different questions from people who leave their phone behind. Titles include "I often forget my phone at home and go to work" ([1](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q10292705565)), "good ideas to stop leaving my phone at home, please" ([2](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q10236008895)) and "I leave it in the upstairs living room" ([3](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13306819428)). (titles only) No figure was found for how often it happens.

**Who tried.**
- Chaperone, University of Waterloo, 2020, an Android research app. It sent out inaudible sound and listened for its owner walking away. In tests 93% of its alerts were right and it caught 96% of departures. 13 of 17 people were satisfied. It was built to stay off at home or in a trusted place. (verified, [university page](https://uwaterloo.ca/computer-science/news/chaperone-smartphone-locking-and-loss-prevention-system)) No released product was found.
- Phone Buddy, 2019, 104 ratings in Japan and 55 in Korea; Don't Forget Your Phone, 2021, 25 ratings; five more in Japan from 2026 with 0 to 23. All tell an Apple Watch that the phone is out of range. (verified, App Store data)
- Don't Forget Me!!, 2016, 0 ratings: rings when the phone has not moved for a while. (verified)
- No app was found that listens for the door. Searched in Japanese, Korean and English, on the web and the App Store. Google Play was seen only through web results.

**Why it failed** (inference). The research left out the home, which is where these people leave it. The apps need a watch that the asker does not have, and they warn when the radio link breaks, which may be down the street.

**What is different now.** An iPhone can now be taught one particular alarm, appliance or doorbell in the home by its sound, and it does the listening itself. (verified, [Apple's guide](https://support.apple.com/guide/iphone/use-sound-recognition-iphf2dc33312/ios)) So recognising a taught household sound is an everyday phone feature. Whether it works for a door from another room was not tested. Nor was it checked whether an outside app may use that feature.

**On an ordinary day.** Nothing, most days. About once a month (a guess) it calls you back before the door shuts.

**Best argument against it.** In a home with other people, somebody else goes out and the phone shouts for nothing. After three false calls it is deleted. It must listen all the time, which costs battery and trust. A patient owner could already teach the iPhone the door as a "doorbell". Earbuds and watches already cover many people. And it is a warning, close to the reminders the person said no to.

Scores: people would use it 4, new or different now 5, can be built 6, need is real 6.

## Near misses

- **Turn the adverts down.** Six 知恵袋 questions in one search. Many televisions level the sound already, and phones have mostly lost the infrared sender. (inference)
- **Find the mosquito in the room.** Wanted by nearly everyone. Bzigo sells a laser device; MosquitoRadar Plus (2026) has too few ratings to show and says itself that it guarantees no detection. (verified, [App Store](https://apps.apple.com/th/app/id6760962634)) The project dropped this once already.
- **How much pollen is right here, now.** One idea in the CrowdWorks list. A phone has no sensor for it.
- **Tell me when I dropped off while the video was playing.** One 5ch request. One voice.
- **Count each time I say a certain word.** One 5ch request. No reply.
- **Add up the price labels as I shop.** One idea, and one 5ch user wanted a replacement for an app that did it. A camera assistant can do it when asked.
- **Name the buildings on the skyline.** One 5ch request in 2026, two replies. Narrow.
- **Say the seconds aloud until the earthquake arrives.** One request, three replies. A reply says the forecasts are not exact enough.

## What could not be opened

- **Yahoo!知恵袋.** Its robots file closes search and sorted lists to all automated readers and bars several named ones, so no list was taken. One search page was fetched before that file was read; it was used only to see how the site is laid out. Single questions were tried later with the reading tool, whose shared hourly allowance was used up. Views and answers are therefore unknown.
- **Naver 지식iN.** Its robots file forbids automated readers of this kind. One search page was fetched before it was read. The public dataset was used instead. The search engine also refused searches limited to this site, twice.
- **教えて!goo.** No answer from the server.
- **OKWAVE.** Refused (403). A sample dataset on Hugging Face was seen but not opened; its preview fails to load.
- **5ch.** Threads before October 2018 (Android) are gone (404). 2ch.sc refused.
- **Clien, Ppomppu, 82cook, Damoang.** Refused (403). **Nate Pann, DC Inside:** closed to automated readers by their robots files.
- **CrowdWorks** served the one page used. Its robots file bars some named automated readers, so no more pages were taken.
- **Lancers** idea list 608603: a test for humans.
- **Koreascience** papers on locating floor noise: a test for humans. **AMiner**, an English record that looks like the same Korean study: too many requests.
- **GitHub** page of beep-locator: refused, so its use could not be counted.
- **Apple's store search** failed for three queries, among them the Japanese one for locating noise.

31 web searches were used, two of them refused.
