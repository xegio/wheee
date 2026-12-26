# "You used to" (activities and places only): an attempt to prove that it already exists

Written 26 December 2026 by a fresh research agent, acting as prosecutor.

Tags: **verified** = I opened the source and saw it. **reported** = someone else says so. **inference** = my own reasoning.

The candidate: from the photographs already on the phone, over all years, the app works out which activities and places dropped out of a life, and says so. No people. It speaks only when opened. It asks before showing the last picture. It offers one step.

## 1. Verdict

**The claim "never done" falls. The same thing exists, with almost no use.**

1. **KISEKI** (open source, August 2026, probably made in Japan) reads a whole photo library on the person's own machine and lists "places you used to revisit and have not lately" and "interests that went dormant", with one step each: "go back", "pick up", "day trip". It says nothing about people. It speaks only when run. It has 0 or 1 star. (verified)
2. **Magnets** (China, iPhone app, 16 December 2026) reads the whole library on the phone and has a page called "places you have not been to for a long time". 0 ratings. (verified in the listing)
3. **Foursquare** put "a heavy focus on the places you've been to, but haven't been back to in a while" on its Explore page in November 2012, for a service with 25 million people. It used check-ins, not photographs. (verified in TechCrunch)

What is still not found: a phone app that does **both** halves, places and activities. Also not found: one that names a yearly stay away from home ("a week at the lake every July"). KISEKI would count a yearly day out, but it leaves out places seen only on overnight trips, on purpose. The rest of the "sharpest form" is manners: ask before the picture, offer "I just don't take pictures", stay silent in hard times. Good manners do not make it a new product. (inference)

How sure that it exists: 9 of 10 for the open-source tool, because I read its source code. 8 of 10 for the "places" half on a phone, because I read the listing but could not run the app.

## 2. The wordings I used

| Who | What they would call it |
|---|---|
| Ordinary person, English | "things I used to do", "places I haven't been in years", "what did I stop doing", "hobbies I dropped", "when did I last go to..." |
| Ordinary person, Chinese | 好久没去的地方, 曾经常去, 多久没去, 故地重游, 重拾爱好 |
| Ordinary person, Japanese | 最近行ってない場所, 昔よく行った, しばらく行っていない, 久しぶり, 再訪 |
| Ordinary person, Korean | 오랫동안 안 간 곳, 예전에 자주 가던, 오랜만에 다시 갈 곳, 그만둔 취미 |
| German, French, Spanish, Portuguese, Russian, Hindi | lange nicht mehr; pas allé depuis longtemps; hace tiempo que no visitas; faz tempo que você não; давно не были; शौक जो छूट गए |
| Developer | lapsed / dormant / faded interest, last seen, overdue place, revisit cadence, camera-roll insights, "photo history", lifelog |
| Researcher | lifelog change detection, interest drift, routine change, abandoned practice, reminiscence, revisitation |
| Patent lawyer | "location not visited within a threshold period", "activity frequency decreased, based on a media collection", "suggest revisit" |

## 3. The limited searches I ran

About 65 web searches, most of them limited to one site or one language. The table says what each place gave.

| Place | How | What came out |
|---|---|---|
| Apple's search interface | 127 calls in 22 countries (us, gb, ca, au, in, cn, tw, hk, jp, kr, de, at, fr, es, mx, br, it, ru, tr, id, vn, th), 1,817 different apps. I scanned every description by script for "haven't been", "last visited", "lapsed", 好久没, 很久没, しばらく, 久しぶり, 오랜만, 마지막으로 and similar words in ten languages. 9 calls failed | **Magnets**, Revisit, Stayline, 커플맵로그, SkillShelf. Last Here came from a web search |
| GitHub | 34 wordings through the search interface, plus six web searches limited to github.com in English, Chinese and Japanese. I opened the README of 14 projects and searched the text of each for words on stopping | **KISEKI**. Also 拾光 LifeLog, LifeStream, TrailSnap, Life Memory |
| Hacker News | 11 wordings, stories and comments | Nothing close |
| Google Play | Five web searches limited to play.google.com (English, Chinese, Japanese) | Nothing close. Memory Gallery (100+ downloads) shows old photos only |
| Chrome Web Store | Two web searches | Nothing close |
| Firefox and Edge add-ons | One web search | Nothing close |
| Product Hunt | Two web searches limited to the site. The pages themselves refuse | Nothing close |
| Reddit and X | One web search each | Nothing close. Reddit pages would not open |
| Google Patents | 12 wordings. 7 were refused, 1 gave nothing. Four web searches | Nothing on a stopped activity or a place not visited. I read the claims of Google's US10296525B2: it finds interests from photos and suggests **new** places. Weak, because of the refusals |
| arXiv, CHI | Two web searches | Nothing on naming what stopped. Reveal (CHI 2019) speaks when you are near an old photo |
| Assistants and phone makers, last six months | Ten web searches (Apple, Google, Samsung, Xiaomi, Huawei, OPPO, Meta, OpenAI, Doubao, Dazzle, Hark) | Nothing that names what dropped out |

**Why the first researcher missed them.** GitHub was closed to them, and KISEKI lives there. The Chinese search was one to three web searches, and Magnets had been out for nine days. Nobody had searched for places from check-ins, so Foursquare was missed. (first two verified in their notes; the last is inference)

## 4. The near matches, closest first

### KISEKI (closeness 9)
- <https://github.com/Nananananana/kiseki>. The name and the sample places are Japanese, so the maker is probably in Japan (inference). I read the README, the command reference, three decision notes (ADR-0050, ADR-0055, ADR-0060), the release notes for v0.6.0 and the source file `suggesting.py`. I did not run it. (verified)
- Its own line: "it turns your photo history into evidence-backed insights about your journeys, your interests, and how they change over time."
- `kiseki suggest` "offers, deterministically: **places you used to revisit and have not lately** ... (go back), and **interests that went dormant after several readings (pick up)**".
- Sample in the README: "go back  Umeda (JP)  every ~25d, 627 days since". "day trip  Kyoto (JP)  35 km out, last seen 766 days ago". "The most overdue first."
- The code asks for at least three visits, spread over at least a month, and an absence of more than twice the usual gap. So it also catches a lapse **as it begins** ("every ~4d, 77 days since"). The first researcher called that version the lasting one and wrote "I found nothing that does it". This does it, for frequent places.
- `kiseki correct` lets the person reject a finding. `kiseki limits` says what it cannot know. No account, no upload.
- **How it differs.** Typed commands on a computer, not a phone app. The person must export the photographs. Interests need a local image model, and "dormant" is judged between readings kept over weeks, not from the first run. No last picture beside the suggestion. No answer "I still do it, I just don't take pictures". No rule for "many things stopped at once". Places seen only on overnight trips are left out, so a week at the lake every July would not be named.
- **Use.** 0 stars (shields.io, today), 1 star (ecosyste.ms, 7 September 2026), 0 forks, 261 changes. Created 9 August 2026. Release v0.11.0 in September 2026. Not on PyPI. I found nobody writing about it.

### Magnets (closeness 7; about 9 for the places half)
- App Store 6840152303, seller 黎佳鑫, studio Chumu (樗木). <https://apps.apple.com/cn/app/id6840152303>, <https://chumu.app/magnets/>. (verified)
- First released 16 December 2026. Free. 0 ratings. In Simplified Chinese only.
- "相册里躺着几万张照片，你大概很久没翻过了。Magnets 把它们读一遍，然后告诉你" ("Magnets reads them through, then tells you").
- Under "Memories": "那年今日、故地重游、**好久没去的地方**、拍照日历" ("on this day, old places again, **places you have not been to for a long time**, photo calendar"). All on the phone.
- **How it differs.** Places only. One small page among badges, postcards and films. The listing does not say what counts as "a long time", or whether it offers a step. The maker's own web page does not mention this page.

### Foursquare Explore, 2012 (closeness 5)
- [TechCrunch, 5 November 2012](https://techcrunch.com/2012/11/05/foursquares-adds-some-magic-to-its-explore-functionality-in-ios-and-its-a-completely-fresh-approach/): "a heavy focus on the places you've been to, but haven't been back to in a while". It showed the reason beside each place. A second site, Geoawesome, repeats the same text. (verified)
- From check-ins, places only, mixed with other tips. The City Guide app closed on 15 December 2024 and the web version on 28 April 2025 (verified in Wikipedia). I found no figure for how many people used this part, and no sign that it was why the app closed.

### Last Here: Photo Memories (closeness 5)
- [App Store 6816665398](https://apps.apple.com/us/app/id6816665398), 30 September 2026. 0 ratings in ten countries, 1 in China. (verified)
- "Your Places: every place you've returned to, remembered automatically." "See every place you keep coming back to, and when you were there last." It mostly speaks when you stand on the spot ("842 days ago").

### Others (verified in listings or on makers' pages)
| Name | What it does | Closeness | Use |
|---|---|---|---|
| Rollup kit for app makers | Marks each activity in a photo library "active, emerging or lapsed", with first and last dates. Not for people | 6 | Rollup Passport, same makers: 0 ratings |
| 2025 Wrapped | "Who fell off this year". People only | 4 | 29 US ratings |
| Stayline (Japan, Nov 2026) | Rebuilds past visits from photos. Shows visits and last visit. Can tell you one month after the last visit to a place you chose | 4 | 0 ratings |
| Revisit: Favorite Places Log (July 2026) | "It has been 6 months since your last visit". "A Due tab for the places you've left too long". You enter the places yourself | 4 | 0 ratings |
| last-visit (Japan) | Shops on a map turn green when you have not been for a while. You enter the visits yourself | 3 | Not known |
| 커플맵로그 (Korea, May 2026) | Districts a couple has not visited for long fade on the map, "so you see where to go again". Entered by hand | 3 | 0 ratings |
| Yicun Guangyin (China) | First and last visit for each place, from photos. You look it up. I reopened the listing: for each place it shows the number of visits, the first visit and the last visit, and it says nothing about places left behind | 4 | 9 ratings |
| 拾光 LifeLog (China, GitHub) | A local model writes a ten-year life review from the library. I saw nothing in it on what stopped | 4 | 5 stars |
| SkillShelf (Oct 2025) | Hobbies "you haven't practiced in the longest rise to the top", with colours for how long it has been. You enter them yourself | 3 | 2 US ratings |
| Where Was I?, Where I Went | Answer "when was I last at...?" when asked | 3 | 20 and 0 ratings |

**The pattern the project asked for.** It holds here too. Magnets, Last Here, Stayline, Revisit and 커플맵로그 all came out between May and December 2026. They have 0 or 1 ratings each in the stores I checked. (verified counts; the reading is inference)

## 5. The large assistants and phone makers

- **Google.** Photos Recap 2026 covers one year. It names a playful career and your most photographed person, not what stopped (verified). Since 22 October 2026 Gemini can use Maps searches and saved places if you allow it (verified in The Playbook newsletter). A person can probably ask Gemini "what have I stopped doing, going by my photos?". I could not try it. (inference)
- **OpenAI.** The help page says a dot "can also review connected information proactively and form memories from it" (verified). I saw nothing about lapsed activities.
- **Samsung, Xiaomi, Huawei, OPPO, Meta, Apple, Dazzle, Hark.** No announcement found that names what dropped out. Search results and a few articles only.

## 6. The sources the case rests on, opened again

1. **Rollup documentation, "Interest" page.** The notes say it marks activities "active, emerging or lapsed" with first and last dates. **Correct.** One detail to add: lapsed ones are returned only when the app maker asks for the `lifetime` view. The home page now says the kit gives "activities, interests, routines, places, and how they change over time". It is a product page, not a study.
2. **Lim and others 2013, "Reviving Dormant Ties".** Read in full. The notes say 66 of 197 quiet ties revived (33.5%) against 40 of 196 (20.4%), p = .0044. **Correct.** It measured what people **did**, from logs. But "revived" means **at least one message in three weeks**, and "dormant" means one month without two-way chat. All were very active users of a chat network. It is about people, not activities. It gives almost no support to the half that is left.
3. **Abedeen and others, December 2026, "Why We Stop, Though We Love".** I read the parts on forgetting, reminders and the design, by searching the text. The notes say only one voice speaks of not thinking of it. The authors go a little further: people "reported frequent neglect due to forgetfulness, fatigue, and habitual social media use". But that is forgetting to do a hobby in a free hour. It is not failing to notice that it has gone from your life. 24 interviews and three focus groups, students and graduates aged about 21 to 26, in Bangladesh. It measured what they **said**. Their mock-up is a planner in which you enter hobbies. It reads no photos.
4. **2025 Wrapped listing.** Correct as quoted. 29 US ratings, unchanged.

## 7. What could be left

A phone app that names both places and activities, counts a yearly holiday place, and shows the last picture after a yes. I found no product with all of that. But the core promise is built twice over, once in open source and once in a shop, and neither is used. I would not present the rest as "never done". (inference)

It does not move to "tried but failed" either. KISEKI is four months old and Magnets ten days old. They have not failed, they are unnoticed. Foursquare's version is 14 years old, and I have no evidence of why it went. (inference)

## 8. What I could not check

- I did not run KISEKI or Magnets, so I do not know how well either works.
- The GitHub page of KISEKI would not load (visit limit, and the interface is closed to this session). I read its files directly and took the star counts from two other services.
- Reddit, Product Hunt, Zhihu, Fast Company and Medium pages refused.
- Google Patents refused 7 of 12 searches. Espacenet and WIPO were not tried.
- WeChat mini-programs, Xiaohongshu and the Huawei and Xiaomi stores were searched only by ordinary web search. Nothing came out, which means little.
- I could not test Gemini, Ask Photos, Siri AI or ChatGPT by hand.
- The Magnets listing gives one phrase. I do not know what that page shows.
