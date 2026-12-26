# Korea: services and apps that ended (서비스 종료)

Written by the researcher, 26 December 2026. The rows are in korea-ledger.md.
Tags: (verified) = the researcher opened the source and it says so. (reported) = a secondary source says so. (inference) = the researcher's own reasoning.

## What was obtained, and from where

1. **The main register: the full text of Namuwiki**, the large Korean wiki, as a public dump of 867,024 pages (huggingface.co/datasets/wseo/namuwiki, 17 files, 4.6 GB). All of it was downloaded and searched. The live site and its mirror refused. The dump's newest entries are from spring 2021.
   - 5,898 pages say somewhere that a service ended. Most are games, comics, railways or phone models.
   - 391 of them carry a category such as software, app, web site, Naver, Daum, Kakao or messenger. The opening line and the closing line of all 391 were read. Many turned out to be living things that only mention a closure, and those are not in the ledger.
   - A second pass took 457 more pages in the same categories that say "development stopped" or "taken down" but not "service ended". Only names and opening lines were read. Most were companies, phone systems or illegal comic sites.
   - The lists of closed services inside the pages for Naver, Daum and Kakao were read in full. Each has its own section of ended services.
2. **News for 2021 to 2026**, because the dump stops there: Naver, Kakao, the three phone companies, Samsung and start-ups. This part is a sample, not a full list. No complete yearly list was found.

Ledger: 359 lines. A few lines hold several small services of one kind. Codes: L 182, P 72, G 34, U 21, N 16, A 13, B 13, K 5, T 3. The five K lines make three candidates, because three of them tell one story.

How rows were chosen: everything in the 391 pages and the three official lists that was a product and had ended. Games were left out except on children's portals.
Limit: codes come from what the register says, with no search per row. Some closing years after 2021, and a few before, come from general knowledge and were not checked one by one. Treat a year in the ledger as reported, not verified.

What the register shows (inference): half of the dead Korean services died because a larger service did the same job. The next largest group needed other people. Very few died while a lone user still loved them.

## Candidate 1. The moving van for your own life (tried but failed)

**What it is.** You name the services you have used, and it goes and fetches every photo, post, message and note you ever left there. It lays them out by date on your own phone or computer, where no closing company can delete them.

**Need**
- Cyworld held about 17 billion photos, 100 million or more videos and the data of 32 million members (reported: segye.com 2026-08-18, from the buyer's press release).
- When Cyworld let people see only the *number* of their old photos in August 2021, the site had more than 4 million visits in a day, and 2.18 million people proved their identity to look (verified: Asia Business Daily; the figures are the company's).
- People said: "I found out I uploaded over 1,000 photos... I had completely forgotten" (same source). One woman found photos there of her dog that had died ten years before, and cried (verified: weekly.khan.co.kr, July 2020).
- Too late: "I logged in to back up my Freechal memories and it ended yesterday" (verified: weekly.khan.co.kr, February 2013).
- It goes on. The couple app Between lost years of members' photos in 2025. News reports speak of hundreds of thousands of users (reported: insight.co.kr). Samsung Cloud deleted its stored photos in September 2021 (verified: v.daum.net). Kakao TV closed on 30 June 2026 (verified: segye.com). TV Time, with 26.4 million installs over its life, closed in July 2026 (verified: TechCrunch).

**Who tried, and what happened**
- **Cubbying (커빙), by Naeilbi, Korea, August 2013.** It gathered photos and posts from Cyworld, Facebook and Twitter in a few clicks. The press called it a "moving service" for digital things. It hoped that 1 user in 100 would pay (verified: bizwatch.co.kr, December 2013). It gave 0.3 GB free. The researcher found no later news of it and no notice of closure. Its address, cubbying.com, now holds a page that ranks gambling sites (verified, 26 December 2026), so it is dead. When and why it closed is not known.
- **CyBackup, Korea.** One developer's free program saved a person's Cyworld photos to the computer. The developer stopped it after Cyworld asked him to (reported: jab-guyver.co.kr, a personal blog).
- **SocialSafe, later digi.me, United Kingdom.** It saved posts from social networks to your own computer, then widened to money and health data (verified: IAPP). A search result says that World Data Exchange took it over. That page did not open.
- **Backupify, United States.** It had 170,000 users. In May 2013 it ended the free personal product and dropped Facebook profiles, Blogger, Picasa and Flickr. The founder said that businesses were over 90% of its income (verified: TechCrunch).
- **Memolane, United States, 2010 to 2013.** It showed all your posts on one line of time. It had raised 2.5 million dollars and closed with one day's notice (verified: TechCrunch).

**Why they died.** For Cubbying the reason is not known. Across the group there are three causes. Each network could change or shut the door through which the data came. Few people pay for a backup. And for Cubbying, Backupify and Memolane the storage was on the maker's servers, so every user cost money (the first two reported, the third inference).

**What exists today**
- Google Takeout and each network's own "download your data". They give folders of files that few people can read (inference), one company at a time.
- Timelinize, free and open source. It puts many exports on one line of time on your own computer. It won 630 points on Hacker News in October 2025 (verified). Its makers called it "not yet complete", at version 0.0.24 (verified: Gigazine). You must still ask for each export yourself and import it.
- An assistant asked to "save everything I ever posted" can explain the steps. The researcher did not test whether an agent that uses the browser can finish the job.

**What is different now**
1. **The door must now be opened by law.** From 20 February 2027, every private company in Korea with sales above 180 billion won and data on a million people must hand over your data when you ask. What you can see on its site or app is covered as a rule. Public bodies have had to since 20 August 2026 (verified: ZDNet Korea, 8 and 10 December 2026). A company may not refuse because it has not built an interface (verified: same).
2. In the European Union, large platforms must let a person, or an app with the person's permission, move data out directly and continuously (verified: European Commission page on the Digital Markets Act).
3. Models that run on the device can now sort, label and search the pile without sending it anywhere (inference, from general knowledge, not checked here).
4. Storage is the user's own phone or disk, so no maker's bill per user (inference).

**An ordinary day.** You press one button. An hour later you are looking at your 2009 summer, from four services you had forgotten, and you send one picture to your sister.

**Against it.** This is the strongest objection: the services that die are mostly the small ones, and the Korean law covers only the large. Cyworld in 2020 would probably have been exempt (inference). Data that harms another person's rights may be held back, and shared chats and photos fall near that line. Scraping by an agent on your behalf needs an agreement with each company first (verified). People also act only when a closure is announced, and Timelinize shows that the careful ones are few. It may be a wonderful hour, once, and then nothing for years.

Scores: people would use it 5, need is real 8, can be built 5, different now 8.

## Candidate 2. Lay any paper book down and it is read to you (tried but failed)

**What it is.** Stand your phone over an open book. It reads the page aloud in a warm voice, waits, and goes on by itself when you turn the page.

**Need**
- Naver's Clova Lamp (October 2020) did this for any Korean or English book, and played the publisher's own recording for about 2,000 books (verified: Naver press release). Its first batch of about 5,000 sold out in two weeks (verified: newspim.com, which reports the company's figure).
- It won the gold prize at IDEA 2021 and the main prizes at Red Dot, iF and Good Design (verified: Naver).
- In the United Kingdom, 45.9% of parents of children under six read with them daily in 2025, down from 66.1% in 2019 (reported: voxbooster.com, citing the National Literacy Trust).
- One reviewer found that it suited adults better than children in many ways, because many adults want to read but their eyes tire. The lamp cost 149,000 won. Its faults: glare lost words, it read straight across pages set in columns, and it stumbled over mixed Korean, English and numbers (verified: newdaily.co.kr, October 2021). Newer vision models handle page layout far better (general knowledge, not checked).

**Who tried, and what happened**
- **Naver, 2020 to 2026.** Naver ended repairs for the Clova clock speaker in August 2025, and then for the lamp, by April 2026. The Clova speakers are no longer sold. The report gives the reasons: weak assistants, the arrival of generative AI, and a move of effort to AI and global business (verified: news.mtn.co.kr, 20 April 2026). No source says that parents stopped wanting the lamp. No total sales figure was found.
- **Luka, by Ling Technology, China, from 2017.** An owl robot that watches the page and reads when you turn it (verified: english.rednet.cn). It still lives. Its companion app was updated in November 2026, with 42 ratings and 2.3 stars in the American store (verified).

**What exists today.** Phone apps that read a photographed page: Pagee (25 ratings), Live Read (11), SnapRead (0), ReadBeam (0), VDScan (580, 14.99 dollars) in the American App Store (verified, 26 December 2026). Those the researcher looked at want a photo or a tap for each page. Google Lens and the phones' own reading tools can also read a page aloud (general knowledge, not checked).

**What is different now.** The lamp needed its own device and Naver's servers. A new phone reads text from the camera and speaks in natural voices with no server and no cost per page, and an old phone can stand where the lamp stood (inference). So a maker's change of plan can no longer switch it off.

**An ordinary day.** You are cooking. Your child opens a library book under the phone, and it is read to her, page after page. Later it reads you a chapter while you fold the washing.

**Against it.** The benefit is mostly for homes with small children, and parents say that reading together is the point. Several small apps already come close and have no users, which may be the market's answer. Voices reading a whole book in copyright may upset publishers. Glare, curved pages and picture-book lettering still cause errors. Five thousand lamps are not millions.

Scores: people would use it 5, need is real 6, can be built 8, different now 6.

## Candidate 3. Say how your phone should look (tried but failed)

**What it is.** You say "my home screen like a rainy night in Kyoto, only six apps, big clock". The whole screen changes at once: picture, icons, widgets and layout.

**Need**
- Buzz Launcher (버즈런처) let anyone put another person's complete home screen on their own phone in one tap. It opened in June 2013 and passed 10 million downloads by September 2014 and 15 million by December 2014 (verified: Kakao press releases).
- People downloaded over 100 million finished home screens, about nine each (verified: same).
- Its Japanese edition was first among all apps on Google Play in Japan (verified: same).

**Who tried, and what happened.** Buzzpia made it. Daum bought Buzzpia in September 2013, and Daum became Kakao (verified: Kakao). The app ended on 26 February 2019 and its theme server on 26 April. The register says it still had many users when the end was announced. It earned too little, and the cost of storing everybody's themes kept growing (reported: Namuwiki). A blog of the time gives another cause: phone makers had built in their own themes, and there was "little need" for it any more (verified: androidkenya.com). Two other Korean home screens of the time, Dodol Launcher and Kakao Home, are also gone or no longer kept up (reported for Dodol for T; not checked for the others).

**What exists today.** Pixel phones can redraw icons in set styles: five in March 2026, ten more in November (verified: 9to5Google, Digital Trends). You cannot ask for your own style in words (verified: 9to5Google, March 2026). Google's "Create My Widget" makes one widget from a sentence, on Pixel and Galaxy phones, since 24 September 2026 (verified: basic-tutorials.com). Nobody was found who does the whole screen from a sentence. That search was short.

**What is different now.** The cost that killed it was the store of a million home screens made by others. A model can now draw the look on demand, so there is nothing to store and no community to wait for (inference).

**An ordinary day.** On Friday evening you tell the phone to look like the holiday you leave for tomorrow.

**Against it.** The systems are closing the gap fast. Google did icons in March and widgets in September, and the whole screen may be next. iPhones do not allow another home screen. Phones look good already, and the blog above says that the itch passed. In a poll of 2,300 readers of an Android site, 84% said something good about AI icons, but such readers are keen by nature (verified: Android Authority). It pleases, but it does not help.

Scores: people would use it 5, need is real 4, can be built 6, different now 6.

## Near misses

- **Live search ranking (실시간 검색어), Naver to 2021 and Daum to 2020.** Killed by fear of rigging while in daily use. Daum brought it back in March 2026, and Nate and Toss have it too (verified: newsis.com, zdnet.co.kr). So it is done.
- **Pudding face finder (푸딩얼굴인식), KTH.** Which star do you look like? 10.5 million downloads by December 2011, and later about 15 million users (verified: zdnet.co.kr, lawtimes.co.kr). Sixty stars sued over their pictures and won, after it had closed in April 2013. The court record says that its appeal had faded. A novelty.
- **Musicshake (뮤직쉐이크).** Anyone could make a song from parts. It died with Flash in 2020 (reported: Namuwiki). Song makers that work from a sentence now have huge use.
- **TextAt (텍스트앳) and Science of Love (연애의 과학).** They judged from your chat log whether the other person likes you. People can now paste the chat into any assistant.
- **AlPass (알패스).** A password store that closed after a leak in 2017. Users asked for it back (reported: Namuwiki). Browsers and phones do this now.
- **My PeoplE (마이피플).** 2.4 million people a month when it closed in 2015, and warm goodbyes (verified: clien.net). A messenger needs other people.
- **Naver desktop search (네이버 내PC검색).** Files, mail and web history in one box, to 2009. The systems have it now, in part.
- **Children's word processor (어린이 훈민정음), Samsung.** Fondly remembered. Canva and others do it.

## Never-done leads

- A phone that, when a service announces its closing, sees the notice in your mail and rescues your things before the last day without being asked.
- A home screen that changes by itself to suit the day it has read in your diary. No product was looked for.

## Could not open

- namu.wiki: refused with a check page (403). thewiki.kr, a mirror: blocked (403). Both were left alone. The public dump was used instead.
- ko.wikipedia.org interface: "too many requests" (429) three times, and its search was too busy. Not used.
- web.archive.org: no answer.
- i-boss.co.kr, damoang.net, dezeen.com, news1.kr, alternativeto.net, wikidocs.net: 403. brunch.co.kr: redirect with no text. ditoday.com: empty page. GitHub's page for Timelinize: 403.
- Apple store pages for TextAt and Science of Love: 404, so no ratings.
- Google Play page for Buzz Launcher: 404.
- worlddataexchange.umso.co (the digi.me takeover): 404.

About 36 web searches were used, one more than the allowance.
