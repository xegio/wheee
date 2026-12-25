# You used to: does it exist, was it tried, would people use it

Written 25 December 2026 by a research agent, for round two.

**The idea tested.** It reads the photo library already on your phone, on the phone itself. It tells you what quietly dropped out of your life: the thing you did every summer until 2021, the friend who was in forty photographs and then none, the place you kept going back to. It shows you the last picture and offers one step: go back, write to them, or let it go on purpose.

**The working guess was "never done". The guess is not right for the whole idea.** The friend part has been shipped. The part about activities and places I could not find in any product made for people. But a kit for app makers that finds "lapsed" activities in a photo library, on the phone, came out on 1 November 2026.

How to read the tags. **verified**: I opened the source and saw it. **reported**: someone else says so and I did not see the original. **inference**: my own reasoning.

Rating counts are from Apple's public lookup, US store unless said, in December 2026. They are a rough sign of use, not a count of users.

---

## 1. Short answer

1. **The friend part exists.** "2025 Wrapped" (December 2025) has a page called "WHO FELL OFF THIS YEAR. See who you used to photograph all the time but stopped." It works on the phone. It has 29 US ratings. (verified)
2. **The friend part was also tried at huge scale, and went badly.** On 23 October 2009 Facebook began to volunteer people you had stopped writing to. It suggested the dead, former partners and people seen every day. (verified in five accounts from the time)
3. **The activity part now exists as a building block, not as a product.** The Rollup kit for iPhone apps marks each activity in a photo library as "active", "emerging" or "lapsed", with the first date, the last date and the photos. It is sold to app makers so they can personalise a shop or a feed. I found no app that tells the person. (verified for the kit; that no app does it is what I failed to find)
4. **What I did not find in ten languages:** a product that goes through many years of photos, volunteers the activities and places that stopped, shows the last picture, and offers to go back or let go. (verified that I did not find it; that it does not exist is inference)
5. **The nearest dead relative is Memoir** (2013 to some time after 2014, $6.7M raised). It spoke up when you came back to a place or met a friend again after a long gap. It did not tell you that you had stopped going. (verified)
6. **No study I found shows that people take an activity up again after being told they stopped.** The best support is for people, not activities: one randomised trial where a message revived 33.5% of quiet ties against 20.4% without it. (verified)
7. **The strongest evidence against it is plain.** People mostly know what they gave up, and they say why: time, money, tiredness, no one to go with. A photo library also shows what was photographed, not what was done. (verified findings; the use of them here is inference)

**Verdict: exists with little use**, for the idea as it was described, because one of its three promises has shipped and is barely used. **For the narrow half, activities and places only, my finding is: no product found, past or present.** How sure: about 7 out of 10 for the narrow half, and the window is short, because the Rollup kit makes it a small job for anyone.

---

## 2. What I searched

- **About 55 web searches, about 100 store and site searches by script, and about 150 sources opened.** The sources are in `reading-log.md`.
- **Languages:** English, German, French, Spanish, Portuguese, Russian, Hindi, Japanese, Korean, Chinese (mainland and Taiwan). English was searched most deeply. The others got one to three web searches each, plus app store searches.
- **Places:** Apple App Store (US, UK, Canada, India, China, Japan, Korea, Germany, France and others), Google Play (eleven language settings), Google Patents, arXiv, OpenAlex, PubMed, Hacker News, TechCrunch, company newsrooms and help pages (Google, Meta, Apple, Samsung, Spotify, Strava), developer documentation (Apple, Android, Rollup).
- **Words tried,** among others: used to, stopped, fell off, faded, drifted, lapsed, dropped out, last time, haven't since, forgotten, no longer, gave up, and the same ideas in the other languages.

---

## 3. Everything found

### 3.1 The closest things

| Name, maker | Dates | What it does | How it differs from the idea | Use | State today |
|---|---|---|---|---|---|
| **2025 Wrapped: Year Recap**, Collins Chukwuma, Canada. [iPhone](https://apps.apple.com/us/app/2025-wrapped-year-recap/id6756099706), [Android](https://play.google.com/store/apps/details?id=com.cchukwuma.wrapped&hl=en) | 5 Dec 2025 | "WHO FELL OFF THIS YEAR. See who you used to photograph all the time but stopped. The drama is real." On the phone | People only. One year only. Made for laughs and sharing. No activities, no places, no last picture, no step | 29 US ratings (4.38). Google Play 1K+ downloads, 3.8 stars. AppGoblin [guesses](https://appgoblin.info/apps/6756099706) 111 monthly users on iPhone and 70 on Android (an estimate). Reviewers complain about paying and the long wait | Live. Last iPhone update 8 Feb 2026 |
| **Rollup SDK**, Kint AI (J Yim, Nora Xiao), US. [Site](https://www.tryrollup.com/), [the "Interest" page](https://docs.tryrollup.com/reference/interest) | First release 14 Oct 2026. Interests and people added [1 Nov 2026](https://docs.tryrollup.com/changelog) | A kit for iPhone apps. Reads the library on the phone. Each activity gets `status`: "active, emerging or lapsed", plus `firstSeen`, `lastSeen`, `daysLastYear` and up to ten photos. Each face group gets first and last dates too | For app makers, not people. Used to fit a shop or feed to a new user. The default window is three months of photos. It tells the person nothing | Makers claim "six figures in contracted ARR" nine days after the change of plan ([interview page](https://fondo.com/blog/start-j-yim-nora-xiao)). reported | Live, iPhone with iOS 26 or later, updated 30 Nov 2026 |
| **Rollup Passport**, same makers. [App](https://apps.apple.com/us/app/rollup-passport/id6826647171) | 13 Nov 2026 | "A short page of who you are lately, with the photos behind every line", for ChatGPT, Claude and others to read. Also "The faces that kept showing up" and "What you keep going back to" | About now and about what stays. Nothing in the listing about what stopped. Same makers, same engine, so it is one release away (inference) | 0 ratings | Live |
| **Facebook Reconnect** | Began 23 Oct 2009 | Volunteered friends you had not dealt with on Facebook: "Say hello", "Write on her wall" | People only. Facebook activity, not photos | Shown across Facebook. No figure found on how many saw it or acted | Gone. End date not found |
| **Memoir**, Lee Hoffman and Angela Kim, New York. [2013](https://techcrunch.com/2013/09/18/memoir-for-ios-a-google-now-for-photo-memories-helps-you-remember-the-past/), [2014](https://techcrunch.com/2014/11/21/photo-sharing-app-memoir-snags-5-5-million-to-help-you-recall-the-past/), [MIT Technology Review](https://www.technologyreview.com/2013/12/06/175213/an-app-led-walk-down-memory-lane/amp/) | 18 Sept 2013 | "If you visit a favorite restaurant you haven't been to in a while, it can alert you." When you meet an old friend, it reminds you of the last time | Speaks when you return, not when you stopped. Photos kept on its servers | Maker said over 35% of sign-ups were active. Would not give downloads. Called it "more challenging to explain" | Not on the store. End date not found |
| **Yicun Guangyin (一寸光阴)**, China. [App](https://apps.apple.com/cn/app/id6503426098) | Feb 2025, updated Sept 2026 | For each place: number of visits, first visit, last visit, from your photos | You must look the place up. It does not say "you stopped" | 9 ratings in China | Live |
| **Dazzle**, Marissa Mayer. [TechCrunch](https://techcrunch.com/2026/09/29/with-dazzle-marissa-mayer-bets-your-camera-roll-has-more-info-on-your-life-than-your-inbox), [app](https://apps.apple.com/us/app/dazzle-personal-ai-assistant/id6755011841) | Sept 2026, by invitation. $8M raised | Learns hobbies, people and places from your camera roll and suggests what to do next | Looks forward. Nothing on what stopped | 132 ratings, 4.93. A tester found it had missed that a child could roller skate. A reviewer said it "tried to sell me 34 experiences out of a stereotype drawer" | Live. Being pushed |
| **Google Gemini with Google Photos** ("Personal Intelligence", [Jan 2026](https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/)); [Daily Brief](https://support.google.com/gemini/answer/17077455?hl=en-IN), free in the US since [Sept 2026](https://9to5google.com/2026/09/08/gemini-daily-brief-free/) | 2026 | Answers questions using your photos and mail. The brief volunteers tasks and "next steps" for long-term goals | The brief draws mostly on mail, calendar and chats. I saw nothing about what stopped. A person could ask Gemini directly | Large product. No figure for this use | Live |
| **camroll**, University of Wisconsin and Adobe. [arXiv 2606.05275](https://arxiv.org/abs/2606.05275) | June 2026 | A research assistant for a camera roll. In a demo it says "you haven't had cornbread and white beans since that day!" | Only when asked. A demo | 50 people's libraries | Paper and data |
| **YouTube Music "Forgotten favorites"** ([2022](https://9to5google.com/2022/06/10/youtube-music-forgotten-favorites/)); [SpotifyStats Forgotten Favourites](https://spotifystats.com/forgotten-favourites) | 2022; live | A shelf of songs you used to play a lot and stopped | Music only. This is the one place where telling people what they dropped is a normal, liked feature (inference for "liked") | Not published | Whether YouTube's shelf is still live is not confirmed |

All rows verified unless marked.

### 3.2 Photo apps that say what happened, not what stopped

All verified in store listings or on the makers' pages. None of them names an absence.

- **Large products.** Google Photos Recap 2026 (7 December 2026; your most photographed person, selfie count, a career guess; you can keep people out) ([Digital Trends](https://www.digitaltrends.com/phones/google-photos-recap-is-back-and-gemini-can-guess-a-career-from-your-camera-roll/)). Apple Photos on iOS 27. Apple [Journaling Suggestions](https://www.apple.com/legal/privacy/data/en/journaling-suggestions), which offers "moments to remember" and knows how often you go to a place, but offers recent moments. Samsung Now Brief. Facebook [camera roll suggestions](https://about.fb.com/news/2026/04/now-rolling-out-facebooks-opt-in-camera-roll-suggestions-in-the-eu-and-uk/), which suggests edits and collages. [Strava's 2026 year review](https://9to5mac.com/2026/12/11/strava-revamps-its-annual-fitness-recap-with-new-insights-collectible-cards-more/), which compares years but was not described as naming what you dropped. Spotify Wrapped 2026, whose "Time Machine" shows taste by year.
- **"On this day" apps.** Timehop (188,666 ratings), Memories: Relive Your Photos (785), Photo Flashback (257).
- **Recap apps.** Chromory (2,466), Beam (209), Sundrop (70), Bunlumi (46), inPhotos (14 US, 110 China), PhotoEcho (11), HiMoments (9), 2026 Wrapped (6), Shameify (5), Rollup: Camera Roll Stories (4; not the kit), PicSeek (2), Styart (2), Recap 2026 (1), and with 0: Recapped, Felix, WrappedMe, Rephoto, PhotoHeat, Memory Atlas, EverPic, Roll Recap, Rollcount, ShutterDNA, deja, Glance, and a Japanese "camera roll white paper". On the web: Roll35, Roamia (beta).
- **Dead or quiet photo-memory apps.** Everpix (closed 2013), Heyday (2013, $2M; a reviewer wrote that it "Reminds Me That I'm Kind Of Boring" and left her "vaguely guilty", [TechCrunch](https://techcrunch.com/2013/12/08/heyday-first-impressions/)), [Cardwheel](https://techcrunch.com/2015/08/18/cardwheel-is-a-memories-app-that-recalls-photos-based-on-context-not-time) (2015; not found on the US store now), [Zyl](https://techcrunch.com/2018/10/12/zyl-is-now-a-nostalgia-powered-photo-app) (France, 2018; not found on the US store now), Forevery (2015).

### 3.3 "Last time" apps you must fill in yourself

**[Pastimes](https://apps.apple.com/us/app/pastimes-recall-what-you-did/id6776313637)** (July 2026, 4 ratings): "When did you last call your best friend?" It can log some things by location. Also Loglast, Last Time and Activity Jot. verified for Pastimes; the others from titles and short listings.

### 3.4 The keep-in-touch flood

This is the pattern the project asked me to report. It is very strong here.

- **More than 30 small apps** tell you that you have not been in touch with someone. Almost all came out in 2025 and 2026. Almost all have 0 to 5 ratings. Examples: Friend Reminder (0), Keep (0), Stay In Touch (0), LTNS (0), Warmthly (1, "It's been 47 days since you called Mom"), I Just Forget (0), Friend Check (0), Orbit (0), Moons (0), Callnest (0), TieLoop (0), Remero (0), KeepContact (1), Hilo (2), Intently (3), In The Loop (4), Keep AI (5). (verified, Apple lookup)
- **[Nearer](https://apps.apple.com/us/app/nearer-keep-in-touch/id6841568941)** (3 December 2026, 1 rating) is the nearest in words: "Friendships rarely end. They drift. Nearer shows you which friends are drifting away." You add the people and tap each contact yourself. (verified)
- **The older ones that lasted are for work contacts.** Cloze (2,907 ratings), Covve (627), Dex (272), and [Mesh](https://apps.apple.com/us/app/mesh-contacts-crm/id1463073824), once called Clay (774). About 70% of Mesh users use it for business ([TechCrunch](https://techcrunch.com/2026/08/12/mesh-automattics-crm-for-everyone-comes-to-android/)). None reads photos. (verified)
- **Chat recaps** (Bubble Wrapped, The Cringe, NARYA, ChatRecap AI) count who you wrote to most. I saw none that names who faded. (verified in the listings I read)

### 3.5 Patents

- Kodak, [US20100106573A1](https://patents.google.com/patent/US20100106573A1/en) (filed 2008): works out relationships from a photo collection and suggests an action, including a "hobby related activity". Nothing on stopping. verified
- Fujifilm, [US11068717B2](https://patents.google.com/patent/US11068717B2/en) (granted 2021): reads a photo set, finds a tendency, and sets the person objectives and unfinished items. Looks forward. This is the one to have a lawyer read (inference). verified
- Dropbox, [US11410195B2](https://patents.google.com/patent/US11410195B2/en): brings back users of the photo service with chosen photos. verified
- US8275221B2, "Evaluating subject interests from digital image records": title only. A Chinese filing, CN103875007A, on contacts not reached for months: search snippet only. reported
- I found no patent on spotting a stopped activity in photos. Google Patents refused many of my searches, so this is weak.

### 3.6 Is the activity-and-place half new and the friend half not?

**Yes. They are two candidates, not one.** (inference, from the findings above)

- The friend half is taken three times over: by a small recap app, by Facebook in 2009, and by a flood of keep-in-touch apps nobody uses. It also carries almost all the harm.
- The activity-and-place half has no product I could find. It is less painful, and the step is easier ("the lake is 40 minutes away"). But it has weaker evidence that people act.

---

## 4. Why it has not been done, and why the relatives failed

1. **Until this year it was hard to do on a phone.** Rollup's own account of the work lists a first pass that must survive being killed, rationed background time, about 165 MB of models, and answers with evidence. "Analyzing one photo on an iPhone is a solved problem"; a whole library is not ([build notes](https://www.tryrollup.com/blog/camera-roll-intelligence-build-vs-buy)). (verified as the maker's words)
2. **Those who read photo libraries want to sell something or keep you smiling.** Dazzle and Rollup look for what you want next. Recaps want to be shared, and nobody shares "I stopped painting". (inference)
3. **Large companies got burned.** Facebook's Reconnect and Year in Review both hurt people. Google now lists "Missing major life changes", such as a divorce or a death, as a known fault of its own assistant ([paper](https://ai.google/static/documents/building_personal_intelligence.pdf)). A feature that points at an absence walks straight into that. (verified facts; the link is inference)
4. **Memoir failed for other reasons too.** It needed your photos on its servers, and it was "more challenging to explain". It had to wait for you to go back somewhere before it said anything. (verified words; the last is inference)
5. **It may be missing because few people want it.** I found no crowd asking for it. I found one essay on the feeling (Michigan Daily, below) and no forum threads asking for a tool. Several forums were closed to me. (inference)

**What is different now.**
- The phone can do the reading. Apple's on-device model takes images from iOS 27. Android has an [image description model](https://developers.google.com/ml-kit/genai/image-description/android) on some phones (beta). Rollup sells the whole engine with "lapsed" built in. (verified)
- Libraries are now long enough. Many people have ten years or more on one account. (inference)
- People have learned to look at yearly summaries of themselves. (inference)
- The same things are true for everyone else, so the head start is small. (inference)

---

## 5. Is the need real, and would this help

### 5.1 Is there a need

| Claim | Source | What it measured | Tag |
|---|---|---|---|
| Losing touch is nearly universal. 90.9% of 441 students had an old friend they had lost touch with | According to PubMed, [Aknin and Sandstrom 2024](https://doi.org/10.1038/s44271-024-00075-8), seven studies. Read in full | Self-report | verified |
| But people did not say they forgot. The top reasons not to write were that the friend may not want to hear from them (5.2 of 7) and that it would be awkward (4.9). Forgetting was not on the list | Same | Self-report | verified |
| People drop hobbies they love for lack of time, tiredness, other duties, no tools, no one to do it with. One person said "I do get time for it (painting), but I rarely do. It just does not cross my mind." Another: "This year, I haven't painted at all. But before, I finished at least one painting every two to three months." | [Abedeen and others, Dec 2026](https://arxiv.org/abs/2612.06897). 43 people, students aged 20 to 26 in Bangladesh, 24 interviews and three groups. Findings and discussion read | Attitudes. They rated a mock-up only | verified |
| 69% of UK adults had given up a passion and 78% want to go back. Barriers: fear 84%, no one to join 38%, family 28%. "Forgot" is not listed | [Express, Feb 2026](https://www.express.co.uk/news/uk/2167672/nearly-eight-10-brits-want-revive-old-hobbies-surprise-winner-tops-comeback-list), survey paid for by a ski holiday firm. Weak evidence | Self-report, advertiser-funded | verified |
| Only 10% often regret time spent on hobbies | [Verasight, Sept 2026](https://gcn.com/hobbies-top-new-survey-americans-rank/24084/), 1,057 Americans | Self-report | verified |
| Looking back over a life, people regretted what they did not do more than what they did (Study 1, about 75%) | [Gilovich and Medvec 1994](https://gwern.net/doc/psychology/1994-gilovich.pdf), read in full | Self-report. Mostly about never starting, not about stopping | verified |
| That finding came out much weaker when repeated: 51% action, 49% inaction, among 2,600 museum visitors | According to PubMed, [Richardson and Gilovich 2023](https://doi.org/10.1098/rsos.221574), read in full | Self-report | verified |

**Reading.** The need is real for "I miss it". It is weak for "I had not noticed". Only one voice in one small study says the thing simply does not cross her mind. The product rests on the second need, not the first. (inference)

### 5.2 Does telling people work

| Claim | Source | What it measured | Tag |
|---|---|---|---|
| A message about a friend gone quiet revived 66 of 197 ties (33.5%), against 40 of 196 with no message (20.4%), p = .0044. A different message did nothing (39 of 190). About half of the revived ties in the group that worked were back to their old level two months later | [Lim and others 2013](https://ojs.aaai.org/index.php/ICWSM/article/view/14390), randomised trial on a social network. Read in full | **Behaviour, logged.** The strongest evidence here. But the gap was only one to two months, the users were very active, and the message carried fresh news | verified |
| Asked to write to an old friend, with the message ready, 27.8% (n = 453) and 36.8% (n = 604) did. Encouragement did not help. Practising on current friends first raised it from 31% to 53% (n = 194) | According to PubMed, [Aknin and Sandstrom 2024](https://doi.org/10.1038/s44271-024-00075-8) | Behaviour, but self-reported. Replies were not measured | verified |
| Writing about a nostalgic event raised people's stated drive towards their most important goal | [Sedikides and others 2018](https://www.southampton.ac.uk/~crsi/Sedikides%20et%20al.%202018%20EJSP.pdf), 60 and 91 people. Read in full | **Intention only.** The authors ask for studies of behaviour | verified |
| Nostalgia raises the wish to connect with friends | According to PubMed, [Abeyta and others 2015](https://doi.org/10.1037/pspi0000036). Abstract only | Intention | verified (abstract) |
| Nostalgia raised step counts for two weeks in one study | According to PubMed, [Kersten and others 2016](https://doi.org/10.1080/08870446.2016.1185524). Abstract only | Behaviour (Fitbit) | verified (abstract) |
| **In daily life nostalgia goes with worse mood, loneliness and regret, and slightly lower well-being the next day** | According to PubMed, [Newman and others 2020](https://doi.org/10.1037/pspp0000236). Diary of 232 students, and moments in the day of 70 people. Studies 3 to 5 and discussion read | Self-report, many times a day. The authors say laboratory gains come from asking people for their best memory | verified |
| Looking back on recorded events added nothing over recording them. Pictures made no difference. Many dropped out | [Konrad, Isaacs, Whittaker 2016](https://www.artiekonrad.com/wp-content/uploads/2016/06/Konrad-et-al.-2016.-Technology-Mediated-Memory-Is-Technology-Altering-Our-Memories-And-Interfering-With-Well-Being.pdf), 64 people. Read in full. The earlier [Echo study](https://www.artiekonrad.com/wp-content/uploads/2012/12/Isaacs-Echo-CHI2013.pdf) was more hopeful | Self-reported well-being | verified |
| People underrate how much they will enjoy finding ordinary past days again. 27% chose to write now; 58% chose to read a month later (64 people in that study) | [Zhang and others 2014](https://doi.org/10.1177/0956797614542274), four studies, read in full in the author's thesis | Prediction against later rating, and a choice after 1 to 7 months. No later action | verified |
| Being able to let a goal go is linked to better life quality, but only just (r = 0.08). Finding a new goal is linked more (r = 0.19). In people at risk of depression, letting go went with more low mood, not less | According to PubMed, [Barlow and others 2020](https://doi.org/10.1111/jopy.12492), 31 samples. Abstract only | Self-reported traits, mostly at one point in time | verified (abstract) |

**What I could not find: any study that measured people going back to an activity after being shown they had stopped.** That is the central claim of the product and it is untested. (verified that I did not find it)

**On "let it go on purpose".** The evidence is thin. If this option stays, it should sit beside "something new in its place", which has a little more support. (inference)

---

## 6. Harm

### 6.1 What went wrong before

- **Year in Review, December 2014.** Facebook put a picture of Eric Meyer's daughter, who had died that year, in a cheerful frame. He asked for three things: do not fill in the picture before asking, ask first, and take "never again" as an answer ([24 Dec](https://meyerweb.com/eric/thoughts/2014/12/24/inadvertent-algorithmic-cruelty/), [27 Dec](https://meyerweb.com/eric/thoughts/2014/12/27/well-that-escalated-quickly/)). verified
- **Facebook Reconnect, 2009.** This is the closest precedent of all, because it pointed at an absence. It suggested murdered and dead friends and a room-mate's former partner ([Daily Bruin](https://dailybruin.com/2009/11/01/idear-facebook-please-get-out-my-facei/)), people "creeped out" ([HuffPost](https://www.huffpost.com/entry/facebook-wants-you-to-rec_b_334844/amp)), a dead friend again and again ([New York Times, reprinted](https://connectingdirectors.com/as-facebook-users-die-ghosts-reach-out/)), and, just as telling, people seen every day ([Nancy Baym](https://onlinefandom.com/archives/algorithm-fetishism-or-what-facebook-gets-wrong/index.html)): one friend was urged to reconnect with her own boyfriend. Facebook took no contact on Facebook to mean no contact. A photo library invites the same mistake. verified; last sentence inference
- **One good word.** The woman in the New York Times piece also said the suggestion "made me start talking about him and thinking about him, so that was good". verified
- **China.** A photo service sent wedding anniversary wishes after a wedding that was called off ([Guokr](https://m.guokr.com/article/463754)). A writer was shown pictures of a dead relative, and an ex on Valentine's Day ([少数派](https://sspai.com/post/68911)). verified
- **What people want.** In 20 interviews most people wanted hard memories kept and sometimes shown, but not former partners. Mornings and work hours were bad. A cheerful tone hurt. None knew they could block a person or a date ([Lustig, Konrad, Brubaker 2022](https://www.artiekonrad.com/wp-content/uploads/2022/09/Designing-for-the-Bittersweet.pdf), read in full). verified, self-report

### 6.2 How it should behave (inference, from the above)

1. **Never volunteer a person.** Leave people out. If they come in at all, the user picks the face.
2. **It speaks only when opened.** No push. Never in the morning.
3. **It asks before it shows the picture.** First the words: "There is something you did every summer until 2021. Do you want to see it?"
4. **It says what it knows.** "Your photos of climbing stop in August 2021", never "you stopped climbing". The first answer offered is "I still do it, I just don't take pictures".
5. **It does not guess why.** The runner who fell ill taps "not one for now" or "never again" and it is gone for good, with no question.
6. **It holds back around hard times.** If many things stop at the same moment, that is a sign of illness, a death, a move or a birth. It should then say nothing about any of them unless asked. This is the most useful safety rule, and it can be read from dates alone.
7. **No health, no children, no worship, no politics.** Rollup [refuses these](https://docs.tryrollup.com/guides/profile). Copy that.
8. **One thing at a time, plain tone, no music.**
9. **"Let it go" is a real choice** and not a failure.

---

## 7. An ordinary day

It is a Sunday evening in April. Nadia, 41, opens it because the clocks have changed and she has an hour. It has been reading her library while the phone charged this week. It says: "I looked at 11 years. I found four things that used to come back every year and then stopped. Shall I show you one?"

She taps yes. "Every July from 2014 to 2020 there are photos at the same lake. The last one is from 19 July 2020. Do you want to see it?" She sees her own wet feet on a jetty. She had not decided to stop. The first year was the pandemic, and then it was just not what they did.

Under the picture: "Go again", "I still go, I don't take pictures", "Let it go", "Never show this". She taps "Go again". It shows the way there, 48 minutes, and offers one weekend in July that is free in her calendar. She sends the picture to her sister with one line. That is all. It does not ask for more, and it does not come back tomorrow.

What would go wrong on another day: it tells her that she stopped baking in 2022. She bakes every week. She just stopped taking pictures of it.

(inference throughout)

---

## 8. How it could be built now

**On iPhone.**
- **Dates and places first.** Every photo has a date and often a location, and these can be read without opening the image. A first pass over all years should take minutes, not hours. It can already find "every July at the same lake until 2020". (verified that the fields exist; the time is inference)
- **Pictures second, and only samples.** Look at a few photos from each cluster to name the activity. Vision works on any recent iPhone. Apple's language model takes images from iOS 27 and needs a phone with Apple Intelligence. (verified)
- **Or buy the engine.** Rollup returns "lapsed" activities with first and last dates. The limits: iPhone with iOS 26 or later, no price published, and with places switched on it sends the 1 km squares where photos were taken to its server. The list of interests is worked out on the phone. (verified, maker's docs)
- **Time.** Rollup's own test, on an iPhone 16 Pro Max: 14 seconds to first results and 4 minutes for three months of photos ([Carly](https://www.usecarly.com/blog/rollup-sdk/), quoting Rollup; reported). At that rate ten years is up to about 2 hours 40 minutes on screen, and "several times slower" off screen. Older years usually hold fewer photos, so it may be less. (inference)
- **Background rules.** iOS gives background time when it chooses, often overnight. A long job started by the user can go on with a progress bar from iOS 26, but opening the camera ends it. (verified)
- **iCloud.** Full pictures may not be on the phone. Small previews are enough for this. (verified for the first; second is inference, and Rollup also works from small previews)

**On Android.**
- An app may read the whole library only if that is its main purpose, and Google Play must agree ([policy](https://support.google.com/googleplay/android-developer/answer/14115180?hl=en)). This product should pass, but it is a review risk. (verified policy; the rest inference)
- The built-in image model is in beta and only on some phones. Others need a model shipped in the app. (verified for beta)

**Faces are a legal trap.** Other apps cannot read Apple's own face groups, so an app would have to make its own (verified). A class of about 6.5 million Illinois residents is suing Apple over face groups in Photos, including groups made on the phone. The claim could reach $32.5 billion, and in July 2026 an appeals court let the class stand ([TechRepublic](https://www.techrepublic.com/article/news-apple-photos-bipa-class-action-appeal/), [PetaPixel](https://petapixel.com/2026/08/04/apple-faces-32-5-billion-lawsuit-over-facial-recognition-in-iphone-photos-app/)). It is not decided. This alone is a reason to leave faces out. (verified; the advice is inference)

**How wrong would it be?**
- **Naming what is in the pictures:** in the camroll study the best system got 70.5% of multiple-choice questions right with a large cloud model, and a small open model did far worse. Given the right photos it reached 86.4%. (verified)
- **Location is often missing:** only 37% of the images in that study had it. (verified)
- **People can be tracked, roughly:** an older system found over 80% of celebrity break-ups within nine months from photographs alone, but it also called 8 to 12% of ordinary pairs couples ([2015](https://petsymposium.org/popets/2015/popets-2015-0004.pdf)). (verified)
- **The big error is not technical.** A gap in photos is not a gap in life. A student's own room-mate of two years barely appears in her camera roll: "The people with whom I actually spend the most time were absent" ([Michigan Daily](https://www.michigandaily.com/statement/missing-moments-missing-people-a-reflection-on-a-camera-roll/)). Google gives the opposite error: hundreds of golf course photos that mean you love your son, not golf. (verified)
- **My guess at the rate:** for things tied to a place and a season (a lake, a ski week, a festival), most claims would be right. For daily things (baking, running, reading), perhaps half would be wrong. This is a guess and must be tested on real libraries first. (inference)

---

## 9. A mirror you look into once, or something that lasts?

**Mostly once.** (inference) A library of ten years may hold three to ten true findings. After an evening they are used up. New ones come at the speed of life, perhaps one or two a year. The recaps show the same shape: a week in December and then silence.

There is one version that lasts. It would catch a lapse as it begins, and not five years later: "You have been at the lake every July for six years. It is 10 July and there is nothing yet." That is timely, the step is still open, and I found nothing that does it. But it means speaking first, which brings back every risk in section 6, and it is close to being a reminder.

---

## 10. The best argument against

You already know. Nobody forgets that they used to paint, or that they once had a best friend. They stopped because of a job, a child, a knee, money, a divorce. Every list of reasons I read says so, and "I forgot" is hardly ever on it. So the product tells you something you know, at a moment you did not choose, with a picture that makes it hurt, and then offers a button that does not fix the job, the child or the knee.

When it is not something you know, it is often wrong, because you only stopped taking pictures of it.

The one trial that worked used fresh news about a friend gone quiet for a month or two, not a photo from 2019. In daily life, nostalgia that turns up by itself goes with a worse mood. The friend half was tried by the largest social network in the world and the accounts I found are nearly all complaints, and tiny apps have it now and nobody uses them. The other half has not been built, and the plainest reason may be that nobody asked for it. If people did want it, the makers of Rollup, Google or Apple could add it in one release.

---

## 11. Scores and what would change them

| | Score | Why |
|---|---|---|
| New | **5** as described, **7** for activities and places only | The friend part has shipped. The engine for the rest is on sale. No product for people found |
| People would use it | **4** | Strong first look, weak second look. No behaviour evidence for activities. Neighbours have almost no users |
| Can be built | **7** | The reading works on the phone today. Being right about absence is the hard part |

**The sharper version, if it goes on.** Activities and places only. All years. No faces. Opens when you open it. Says "your photos stop", asks "did you stop, or only stop taking pictures?", shows the last picture only after a yes, and offers one step that can be done this season.

**The cheapest test.** Take ten people, run dates and places over their own libraries, and show each of them the top five "you used to" lines. Count three things: how many are true, how many they had not noticed, and how many they do something about within a month. If fewer than one in five is both true and unnoticed, drop it. (inference; the one-in-five line is my own choice)

---

## 12. What I could not find or open

- **Not found:** when Facebook ended Reconnect; when Memoir, Cardwheel and Zyl closed; how many people ever acted on Reconnect; any study of people going back to an activity after being shown they had stopped; any published error rate for "lapsed" activities, including Rollup's.
- **Would not open or refused:** archive.org, Reddit, Product Hunt, GitHub pages (including Rollup's repository), the New York Times original, NPR, Zhihu, note.com search, dl.acm.org, eprints.soton.ac.uk, many Google Patents searches, a law firm's note on the Apple ruling, and the5krunner.com. Web search was rate-limited for long stretches.
- **Read only as an abstract:** Abeyta 2015, Kersten 2016, Barlow 2020. **Read in part:** Newman 2020, Sedikides and Wildschut 2020, the camroll paper, Abedeen 2026.
- **Known but not read:** Levin and others 2011 on dormant ties; Epstein and others 2016 on lapses in self-tracking; the Yeung and Feldman 2022 repeat of the regret study.
- **Not tested:** I did not install any app. What I say an app does comes from its listing, its documents or its reviews.
- **Search in other languages was thinner than in English.** A small app in Chinese, Japanese or Korean could have been missed.
