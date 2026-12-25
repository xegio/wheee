# Asia in its own languages: research notes

Strand of round two. Written on 25 December 2026 by one of the nine researchers. Status of each statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so, and I did not see the original), or **inference** (my own reasoning).

## What I did

I read the plan and the 122 needs already on the long list. Then I searched the web with queries written in Japanese, Chinese (simplified and traditional), Korean, Hindi, Indonesian, Vietnamese, Tagalog, Bengali and Urdu, and read the pages with `curl` and a small text extractor, because the page-fetch tool is shared. Every page I opened is in `reading-log.md`.

I looked for three things:

1. Things ordinary people in Asia struggle with every day that people everywhere also have, and that the first round's European and American sources did not show.
2. Services that people in Asia pay a human being to do, because that is a strong sign of a real need, and software may now be able to do that part.
3. Products that exist only in Asia and already meet a need that an English-language search would call unmet.

## How to read the list of needs

The needs are numbered A1 to A9. They are new unless I say they add to a need already on the long list (N001 to N122). I give my own guess of the group: never done, tried but failed, probably exists, or unknown.

One general finding sits over all of them. In 2026 a general chat assistant can already do anything that is only a conversation in text. The needs that are still open in Asia are the ones where software has to act for the person in the world (make a call, speak to an office, operate another company's app), or perceive the world at the moment of need (a kiosk, a station, a sign). The first kind is being blocked by the companies that own the apps and by law, and I found two fresh and important cases of that (the Doubao phone and the Japanese resignation agencies). Anyone who chooses a candidate of this kind must look at those two cases first.

## Searches I ran, by language

- **Japanese:** resignation agencies (退職代行) and why people use them; fear of the telephone at work; sense of direction and getting lost in stations; deciding the daily menu (献立); lending money to friends; self-checkout and touch-panel ordering; indoor positioning; the national consumer complaint statistics for fiscal 2025; AI that telephones for you; teaching an old parent to use a smartphone.
- **Chinese:** the Doubao phone assistant and the apps that blocked it; the "Are you dead?" check-in app for people living alone; teaching parents to use a phone; hospital indoor navigation; finding a parked car; "what shall I eat today" and Meituan's agent; paid stand-in services on Xianyu; AI glasses; AI that calls customer service for you; indoor navigation coverage.
- **Korean:** call phobia surveys; kiosks and older people; the one-stop inheritance service; the government's "national secretary" and benefit alerts; AI check-in calls to old people living alone; money not paid back by colleagues; group-chat summaries; wedding gift money; voice-phishing detection during a call; AI that places calls.
- **Hindi:** doctors' handwriting on prescriptions; trouble filling in online government forms.
- **Indonesian:** asking a friend to pay back a debt; being unable to say no ("tidak enakan").
- **Vietnamese:** young people afraid of phone calls. **Tagalog:** being too shy to ask for a debt back. **Bengali:** illegible prescriptions. **Urdu:** older people and smartphones.
- **English:** only to check two facts (Astrotalk's accounts, Google's 2022 prescription prototype).

## The needs

### A1. Have a hard thing said for me to a person who has power over me or whom I do not want to hurt

**The need.** People need to resign, refuse, ask for something or complain, and many cannot bring themselves to say it. In Asia a whole trade of human stand-ins has grown up to say it for them.

**Who and how many.**
- Japan: 16.6% of people who changed jobs in the year to mid-2024 used a paid resignation agency. Among people in their twenties it was 18.6%, and among sales staff 25.9%. The reasons given were "I was, or expected to be, pressed to stay" (40.7%), "I am not in a setting where I can say it myself" (32.4%), and "I expected trouble after saying it" (23.7%). 23.2% of companies had at least one person leave through an agency in the first half of 2024. This is the Mynavi survey, run 4 to 18 July 2024 among regular employees aged 20 to 59 who had changed jobs in the previous year, and among companies. I read the report page, not the full tables, and the page did not show the sample size. **Verified** (https://career-research.mynavi.jp/reserch/20241003_86953/).
- Japan: by May 2026 there were 56 companies, not counting law firms, that listed "resignation agency" as a line of business. All were under ten years old and 32 were founded in 2025. **Reported** by J-CAST, citing Tokyo Shoko Research (https://www.j-cast.com/2026/09/03517649.html?p=all).
- China: Xianyu, the second-hand marketplace, opened a "service stand-in" channel in December 2026 with more than 800 kinds of service. The platform says it has more than 19 million service providers and 40 million people a year who buy a service. The article's example is a paid hospital companion who acts as a "temporary family member" for 180 yuan a half day. **Reported** by Hunan Daily from platform figures (https://m.voc.com.cn/xhn/news/202612/34555228.html).
- Indonesia: money and lifestyle sites carry a steady run of articles on how to ask politely, because people feel "sungkan" (reluctant out of deference). **Verified** that the genre exists (https://www.medcom.id/ekonomi/bisnis/JKR2dG8K-bingung-nagih-utang-ini-contoh-kalimat-sopan-yang-tetap-efektif). I found no Indonesian survey with a number.
- **Inference:** the need is general. Japan shows its size because there the service has a name, a price (about 20,000 yen, which is from my memory and was not checked today) and a survey.

**What people do today.** They put it off, they stay in the job, they pay a human agency, or they ask a relative to make the call.

**What exists or was tried.**
- Human agencies in Japan (Momuri, started March 2022, is the best known). The former president of Momuri's operator and his wife were arrested in February 2026 and given suspended prison sentences on 28 August 2026 for referring 174 clients to lawyers for a fee, which is unlicensed legal business. After the arrest, 30.4% of companies surveyed said they would not deal with an agency that is not a lawyer or a union. Law firms have entered at 19,800 yen. **Reported** by J-CAST (same link).
- The legal limit matters for software. A non-lawyer agency may pass on the wish to resign. It may not negotiate unpaid overtime, leave or the leaving date. The article says this is exactly when clients most want help. **Reported** (same link).
- Software that calls companies about bills and refunds now exists in the United States: Pine AI (founded June 2024, 25 million dollars raised, "Pine Phone" in November 2026), Meta's Muse (call feature from November 2026, from 19.99 dollars a month), and Google's "Call for Me" on Pixel phones. **Reported** by Phoenix/GeekPark and IT Home (https://tech.ifeng.com/c/8yMWqoeZu0s, https://tech.ifeng.com/c/8y3R9ly8xnl).
- Software that speaks to a person in your own life for you (your manager, your landlord, the friend who owes you money): I found none. A Japanese search for an AI resignation agency returned only human agencies and one article that is openly labelled fiction ("AI虚報"), which describes an invented service called "Yameru AI". **Verified** that the article is a labelled invention (https://www.itmedia.co.jp/aiplus/articles/2504/21/news129.html). I ran one search in Japanese and one in Chinese for this, which is not enough to call it proven absent.

**Why unmet.** There is a real reason for caution. Speaking for someone in a dispute is regulated as legal work in Japan, and the largest provider was convicted. The other party may refuse to deal with an agent. And a machine that resigns for you makes it easy to do something you cannot undo.

**What changed.** Voice agents can now hold a telephone call well enough to book and to dispute a bill, and ship in consumer products (late 2026). **Verified** for Korea, see A2.

**Same day, no record?** Yes.

**My guess of group:** never done, as software for conversations with people in your own life. Tried, by humans, with large uptake and now a legal setback.

### A2. Make and take telephone calls without dread

**The need.** A phone call demands an answer at once, with no time to think. A large and growing share of working-age people in East Asia dread both making and receiving calls.

**Who and how many.**
- Japan: 64.4% of 1,000 workers in offices with a landline say they are uneasy with the telephone, up from 57.8% in 2023. People in their thirties are now highest (72.5%), above people in their twenties (70%). 56.1% find the ringing itself unpleasant, up from 44.8%. The number of calls each person takes a day fell from 7.4 to 3.87 over the same three years, so the dread grew while the calls fell. Internet survey, 17 to 19 June 2026, by Softsu, a company that sells an AI answering service, so it has an interest. **Verified** in the company's own release (https://prtimes.jp/main/html/rd/p/000000106.000028096.html).
- Korea: 40.8% of 765 Generation Z members surveyed by the job site Albacheonguk in 2024 said they had symptoms of "call phobia", up from 30.0% in 2022 and 35.7% in 2023. The main reason was having to respond at once without time to arrange one's thoughts. **Reported** by Asia Business Daily and Yonhap; I did not see the original survey (https://view.asiae.co.kr/en/article/2026061108561321682).
- Vietnam: the same topic fills Vietnamese news sites, but the one article I tried to open was blocked, and the others appeared to quote British and American surveys. **Not verified.**

**What exists.** This is being met right now.
- SK Telecom launched "A.ll" on 15 December 2026. The person approves who to call and why, the AI calls from the person's own number, and reports the result in the app. It is limited to matters that need no identity check, such as asking a restaurant about parking or asking a friend which day suits. If the AI needs a new decision in mid-call it asks the person. **Verified** (https://zdnet.co.kr/view?no=20261214115024).
- On the other end, LINE Yahoo began selling "LINE AI Reservation" to Japanese restaurants on 22 October 2026 from 10,000 yen a month: an AI answers the restaurant's phone. **Verified** (https://www.watch.impress.co.jp/docs/news/2150496.html). So calls where an AI rings an AI have begun.
- Shop staff sometimes hang up when they hear an AI voice, to guard against fraud or pranks. **Reported** by IT Home about Meta's Muse (https://tech.ifeng.com/c/8y3R9ly8xnl).

**Why I still list it.** The products make outgoing errands. They do not help with the call you must take yourself: the unknown number, the manager who rings, the call at work that you must pass on correctly (27.6% of the Japanese sample report mistakes when passing calls on, up from 17.3%). **Verified** in the Softsu release.

**My guess of group:** probably exists, as of the last three months.

### A3. Get through an unfamiliar machine or screen at the moment I am standing in front of it

**The need.** Ordering kiosks, table tablets, hospital check-in machines, self-checkouts and booking apps each work differently. People freeze, feel the queue behind them, and give up or ask a child to do it. The other half of the same need is the adult child who acts as the family's help desk.

**Who and how many.**
- Korea: the number of kiosks rose from 210,033 in 2021 to 536,602 in 2023. Only about 18% of older people can order or check in at a kiosk, and under 10% of those aged 75 and over. **Reported** by Kuki News from the National Information Society Agency and the 2023 national survey of older people (https://v.daum.net/v/20251202060313356).
- Korea: 96% of people aged 60 and over use a smartphone (Gallup Korea, 1,700 people, face-to-face, May to June 2026), yet they still ring a son or daughter to book a train ticket or a clinic. One woman went to a phone shop to ask the staff to operate her banking app. **Reported** by Financial News (https://www.fnnews.com/news/202607141416401654).
- Korea: a Seoul city survey found 70% of people in their seventies and over cannot use a kiosk without help. The same editor's letter says the young also panic when a queue forms, because every kiosk orders differently. **Reported** (https://bravo.etoday.co.kr/view/atc_view/17049).
- Japan: 39.3% of 1,200 people named "I can order without hurry" as a benefit of ordering from their own phone, and people in their twenties named it most (45.0%). So being rushed at the counter is not only an old person's problem. STORES survey, October 2024. **Reported** (https://netshop.impress.co.jp/node/13754).
- Japan: a man in his late sixties checks where the barcode is on every item before he queues, so that staff will not come over to help him, because being helped feels like being treated as senile. **Reported**, one interview (https://www.moneypost.jp/1060855).

**What exists.**
- Training: the Korean government runs kiosk classes. A teacher says the screens should be standardised because learning one does not carry over to the next. **Verified** (https://www.ytn.co.kr/_ln/0105_202609082256447974).
- Seoul AI Foundation released "Malhamyeon Cheokcheok" ("say it and it's done") on 13 August 2026: a voice agent for older and disabled people that operates nine apps for them, six public and three private (Kakao T taxi, Baedal Minjok food delivery, YouTube). **Verified** on the city's own site (https://mediahub.seoul.go.kr/archives/2019253).
- Google began rolling out "Simple Guide" in Gemini Live in Japan on 6 October 2026. The person shares the camera or the phone screen, and it talks them through operating an app, reads small print on a prescription, or explains a remote control. Google says it is meant to help people do the thing themselves, not to do it for them. **Verified** on Google Japan's blog (https://blog.google/intl/ja-jp/company-news/technology/simpleguide/).
- Doubao (ByteDance) has video calls and screen sharing in its assistant. **Verified** (https://news.sina.cn/sx/2026-07-20/detail-iniinfqa8278689.d.html).
- I found no product made for the kiosk moment itself (point the phone or glasses at the machine and be told which button to press). One Korean search. Simple Guide could in principle do it.

**The warning case.** The Doubao phone assistant, which operated other companies' apps by tapping the screen for the user, shut down its system-level agent on 14 December 2026, one year after launch. 155 apps, including WeChat, Taobao and Dianping, formally refused to be operated. In November 2026 the Chinese ministry ruled that an app must opt in before an agent may operate it. **Reported** in detail by Woshipm (https://www.woshipm.com/it/6510932.html). **Inference:** software that guides the person's own finger is safe from this. Software that presses the buttons itself is not.

**Why unmet.** Until 2025 no software could look at an arbitrary screen and explain it aloud in real time.

**Same day, no record?** Yes.

**My guess of group:** probably exists for phone screens (since October 2026). Unknown for public machines.

### A4. Get back money that a friend, relative or colleague owes me, without spoiling things between us

**The need.** Small sums fronted for meals, gifts and trips do not come back, and people would sooner lose the money than ask.

**Who and how many.**
- Korea: 75% of 1,376 office workers surveyed on the Blind app in 2017 had money a colleague had not paid back. Meals were the largest item (36.9%). 30.7% were owed 100,000 won or more. 56.1% said they simply wait. The survey was run with Kakao Pay to launch a feature, so it has an interest. **Verified** in Kakao's release (https://www.kakaocorp.com/page/detail/8331).
- Japan: of 500 people who had lent money, 47.4% had lent to a friend, and 28.6% had not been repaid in full (11.8% partly, 16.8% nothing). Survey by a loan-comparison site. **Reported** (https://financial-field.com/living/entry-111353).
- United States: Zelle's 2026 report says 76% of Generation Z respondents had fronted a group cost and not been repaid, and 33% find asking stressful. **Reported** by a Taiwanese paper quoting the New York Post; I did not see the report (https://udn.com/news/story/6812/9644242).
- Search results also showed surveys from Britain, Australia and the United States with about one adult in four owed money by a friend. I saw the headlines only. **Reported, not opened.**

**What exists.**
- Kakao Pay's "jjoreugi" ("pester") button, extended to one-to-one chats in June 2017: pick the amount and a cute picture card and the request goes into the chat. **Verified** (same link). Kakao Pay's "settle up" for split bills is in everyday use in Korea. **Inference** from general knowledge; I did not find a usage figure.
- Venmo and Zelle requests in the United States. The 2026 Zelle report shows the problem remains where such buttons have existed for years.

**Why unmet.** The button is not the hard part. The hard part is that the request comes from me. People in the Korean survey preferred ways that need no direct words, such as an indirect hint or setting it against club fees. **Verified** (same link).

**What changed.** The payment app already knows who paid for whom, so no record has to be kept. An agent could do the asking in a neutral voice, as the app's routine and not the lender's reproach. **Inference.**

**My guess of group:** probably exists, and has not solved it.

### A5. Find the way inside a large building, and find the parked car

**The need.** Stations, hospitals, malls and car parks are where maps stop working.

**Who and how many.**
- Japan: 51.4% of 615 readers of a transport news site had got lost in Shinjuku station. Among the 70.0% who do not think of themselves as people who get lost, 46.5% still had. Reader poll, December 2019, self-selected. **Verified** (https://trafficnews.jp/post/92317).
- China: a 2022 report opens with the common experience of not finding the shop or the car in a mall with 4,000 parking spaces. **Verified** (https://t.cj.sina.com.cn/articles/view/1784473157/6a5ce64502002ht9h).
- I found no national survey. **Not found.**

**What exists, and what was tried.**
- NTT Data wrote in 2017 that people spend about 90% of their time indoors yet no indoor navigation app exists, because Wi-Fi, beacons, dead reckoning and image matching each fail on accuracy, cost or special equipment. **Verified** (https://www.nttdata.com/jp/ja/trends/data-insight/2017/0706).
- China has gone furthest. Baidu Maps offered parking-space navigation, "reverse car finding" and indoor AR walking directions in malls from 2022. **Verified** (same Sina link). On 7 November 2026 Baidu Maps launched indoor navigation on Huawei phones in 22 cities and 106 malls, using Huawei's new positioning. Huawei says it covers 17,000 buildings, and its own map does shop-level navigation in more than 260 malls and adds about 200 a month. **Reported** by IT Home (https://ithome.com/1/023/790.htm).
- Shanghai First People's Hospital has an AI companion in its mini-program whose "in-hospital navigation" opens an AR route to the consulting room. Other big Shanghai hospitals do not. A reporter still saw a patient's relative who could not read the waiting-room screen and had to ask other patients. **Verified** (https://m.huxiu.com/article/4859981.html).

**Why unmet.** Each building has to be mapped and fitted out, so coverage is a patchwork that depends on the owner. 106 malls in a country of that size is small.

**What changed.** A camera and a vision model can read the signs that are already on the walls, which needs nothing from the building. **Inference.** Phone positioning indoors has also improved (Huawei, 2026).

**Same day, no record?** Yes.

**My guess of group:** tried but failed, outside a few hundred Chinese malls and hospitals.

### A6. Decide what to eat or cook today

**The need.** The choice comes round one to three times a day and wears people down more than the cooking does.

**Who and how many.**
- Japan: of 1,293 married working people who make their own meals, 58.8% feel they are poor at cooking, and the most stressful part of getting a meal ready is "thinking up the daily menu" (27.2%), ahead of clearing up (14.7%) and keeping to budget (9.8%). Internet survey, January 2024, by a meal-delivery guide, which has an interest. **Verified** in the release (https://zaikei.co.jp/releases/2342884/).
- China: a 2025 review of Meituan's agent says the sentence heard most when ordering is not about price but "what shall we eat today", and calls choosing an underrated need. **Reported**, opinion (https://t.cj.sina.com.cn/articles/view/5927375974/1614c946600101fsyw).

**What exists.** A crowd.
- Japan: me:new (by the frozen-food company Nichirei) writes a week's menu for a family and a shopping list from it. A 2023 review liked it and found the cooking instructions thin and the times too short. **Verified** (https://www.businessinsider.jp/post-280337).
- China: Meituan's "Xiaomei" agent went to public test in September 2025 and was rebuilt as a personal agent in December 2026. With the person's consent it reads their past orders, so it knows their taste, price range and habits from the first use, and it can order. A reviewer's milk tea came out right in brand, sweetness and temperature without being told. **Reported**, one reviewer (https://finance.sina.cn/stock/jdts/2026-12-21/detail-inkewuys8592638.d.html).

**Why I list it.** This is the clearest case I found where the record already exists and the person does not keep it. The delivery platform holds years of orders. The weakness of the menu apps is that they start from nothing and ask the person to tell them everything.

**My guess of group:** probably exists (China, for bought meals). For home cooking it is crowded and little changed.

### A7. Be noticed quickly if something happens to me when I live alone (adds to N047)

**What is new.**
- China: the app "Sileme" ("Are you dead?") spread across the Chinese internet and was first renamed Demumu in January 2026. It was a daily check-in that alerts a contact if you miss it. Its makers said it was for young people living alone in big cities. After argument and a removal from the store, by May 2026 had become "Zaime Zaime", a check-in platform for old people on trial in one district of Hangzhou, with a physical button and neighbourhood staff who visit. The report says the commercial path is hard because such services are seen as public goods and old people are thrifty. **Reported** by Red Star News (https://news.qq.com/rain/a/20260525A02AG100).
- Korea: Naver's CareCall, an AI that telephones old people living alone and asks after them, has run since 2021. About 170 local governments use it, and 70,000 people in total have received it. Japan's Izumo city adopted it in 2026 after an eight-month trial. **Reported** by Newsis from Naver Cloud (https://www.newsis.com/view/NISX20261222_0003918625).

**What this says.** The need is felt strongly enough to make a paid app go viral. Yet the paying customer turned out to be the local government, and after four years the Korean service has reached 70,000 people in a country with millions of old people living alone. By the plan's fourth lesson this is "exists, with little use".

**My guess of group:** tried but failed (as a product people pay for themselves).

### A8. Read what the doctor wrote (adds to N072 and N032)

**What is new.**
- India: in August 2025 the Punjab and Haryana High Court held that a legible prescription is part of the right to health, and called it shocking that doctors still write by hand in a way only some chemists can read. **Verified** in Hindi (https://lawtrend.in/?p=315051).
- Bangladesh: the High Court ordered legible prescriptions in January 2017. A 2025 report says the rule is widely ignored. One patient took his prescription from pharmacy to pharmacy before anyone could read the medicine's name. **Verified** in Bengali (https://www.risingbd.com/amp/news/627869).
- Google showed a research prototype in India in December 2022 that highlights the medicines in a photographed prescription. It said the tool would assist pharmacists and that no decision would rest on it alone. TechCrunch wrote that many firms had tried this "with little to no success". **Verified** (https://techcrunch.com/2022/12/18/google-can-now-decode-doctors-bad-handwriting). I did not find what became of it. **Not found.**
- Google's Simple Guide in Japan (October 2026) lists reading the small print on prescriptions aloud among its uses, with a note that it only reads text. **Verified** (Google Japan blog, link in A3).

**Why unmet.** A wrong reading of a drug name or dose can kill, so a company will not promise it.

**My guess of group:** tried but failed.

### A9. Needs from round one that a government or large company in Asia already meets

These matter for the screening, because an English search would call them unmet.

- **N107, N113, N116 (settling a dead person's affairs, knowing what exists).** Korea's "Safe Inheritance One-Stop Service" has run since June 2015. One application, at the local office or online within a year of the death, returns the dead person's bank and insurance accounts, debts, national and local taxes, pension, land and buildings, and since the end of 2024 any prepaid funeral plan. About 1.5 million people had used it by 2023. **Reported** by Bravo My Life from three ministries (https://bravo.etoday.co.kr/view/atc_view/15983). A related service finds land registered to a dead ancestor from a name and identity number. **Verified** (https://www.hankyung.com/article/202506182212i).
- **N028 and N030 (what am I entitled to, deadlines).** Korea's "Benefit Notifier" uses the state's own records to list the benefits a person, or a registered parent, can get. From 23 December 2026 the Government24 "AI National Secretary" answers "what benefits can I get?" in conversation, issues ten kinds of certificate on request, and works in six languages. **Verified** (https://khan.co.kr/article/202612221600001).
- **N023 (is this caller a fraud).** Samsung phones in Korea analyse a call from an unknown number on the device and warn during the call, on by default on phones with One UI 8 or later (first shipped July 2025). The three carriers do the same in their apps. KT says its app stopped about 3,000 frauds in 46.8 million calls in 2025. **Reported** by Byline from the ministry (https://byline.network/2026/02/12-535/).
- **N068 and N074 (which doctor, where to go in the hospital).** Japan's Ubie asks about twenty questions and names likely conditions and nearby clinics. The company said it passed 10 million users a month in May 2024. **Reported**, company interview (https://www.walkerplus.com/article/1201955/). Big Shanghai hospitals have AI helpers that say which department to book. **Verified** (Huxiu link in A5).
- **Being cut down by a flood of group messages.** KakaoTalk has summarised unread chat since December 2023 as an experiment and since July 2026 as a normal button in every chat room. **Verified** (https://biz.sbs.co.kr/amp/article/20000149110, https://www.kakaocorp.com/page/detail/12082?lang=KOR).

**My guess of group:** probably exists.

## Other things found, not put forward as needs

- **A definite answer about my own uncertain future, now, from someone who seems to know me.** India's Astrotalk, where people pay astrologers by the minute, had revenue of 1,823 crore rupees in the year to March 2026, 91% of it from consultations. The founder says most customers come about marriage and that over 82% of monthly revenue is from returning customers. **Reported** by Open magazine (https://openthemagazine.com/business/astrotalks-1823-crore-question-what-are-people-really-paying-for). **Inference:** this is the largest proof I saw that people will pay, per minute and repeatedly, for personal counsel about a decision. It is plainly served, so I do not list it.
- **What is the right amount to give?** 61.8% of 844 Korean office workers said the right wedding gift for a colleague is 100,000 won. Two years earlier the most common answer for a not-close colleague was 50,000 won. The norm moved with prices, so people cannot rely on what they remember. **Reported** (https://m.seoul.co.kr/news/2025/05/26/20250526500083). Served by news and by any chat assistant.
- **Tenants charged at move-out.** Japan's consumer centres took 1,006,000 complaints in fiscal 2025, up 90,000. Rented flats rose by about 8,000, mostly over charges for restoring the flat. People aged 70 and over were 25.6% of complainants. **Verified** (https://www.kokusen.go.jp/news/data/n-20260805_1.html). This adds to N035.
- **AI glasses in China.** Shipments are forecast at 2.95 million in China in 2026, but China's second-quarter shipments fell 8% on the year, the return rate is well above phones, and buyers say no function needs glasses. A maker says "buying a pair proves the marketing works, wearing it daily proves the product works". **Reported** by Beijing Daily and Xinhua (https://news.bjd.com.cn/2026/12/10/12062395.shtml). A candidate that needs glasses should not count on them being worn.
- **Online government forms in rural India.** A Hindi report from Rajasthan (2018) describes villagers shut out of schemes because the online system holds their house in one village and their name in another. **Verified** (https://www.patrika.com/hanumangarh-news/benefits-of-state-government-schemes-2871375/). Adds to N029; nothing new.

## What I could not find or open

- Blocked or broken pages: the Web担 report of the Softsu survey (I read the company's release instead), nhadautu.vn, news1.kr, 36kr.com, newsclick.in, ditoday.com, atsoho.com, one livedoor page that has been removed, and one korea.kr page that timed out.
- I did not try Reddit, Product Hunt or the GitHub API.
- The Urdu search returned only questionnaires and training guides. The Tagalog search returned English-language Philippine advice pages, which I did not open. The Hindi search engine results were mostly English-language Indian pages. So Pakistan, the Philippines and Vietnam are thin in these notes.
- I did not find national surveys for getting lost indoors, for the daily meal decision in China or Korea, or for money owed by friends in China or India.
- I did not check app-store reviews or download figures for any product.
- I did not read any academic study in full. The evidence here is surveys, company releases and news reports, and several of the surveys were run by a company with something to sell. I have said so each time.
- For A1 and for the kiosk half of A3, my search for an existing product was short (one or two queries in one or two languages). A dedicated search should be made before either is called "never done".
