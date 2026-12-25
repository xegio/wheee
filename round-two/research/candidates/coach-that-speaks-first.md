# The coach that speaks first: deep search

Written on 25 December 2026 by one of the round-two searchers.

Tags:

- **verified**: I opened the source and saw it.
- **reported**: someone else says so and I did not see the original.
- **inference**: my own reasoning. It is not a finding.

The candidate: "You prop your phone where its camera can see your hands and tell it what you are making or fixing. It follows along at your pace, answers when asked, and above all speaks up by itself the moment you are about to go wrong, before the thing is baked, glued or closed up." The working guess was "never done".

## 1. The answer

**The guess is false. This is being shipped by large companies now.** Three facts settle it. All are verified.

1. ByteDance put it into the Doubao app in China on 5 August 2026. It is free. The company's own demo is a person at a coffee machine who pours whole beans into the holder. Without being asked, Doubao says the beans must be ground first. ([ByteDance, 5 Aug 2026](https://seed.bytedance.com/en/blog/seedrealtime-audio-visual-full-duplex-llm-released-toward-omni-modal-natural-interaction))
2. OpenAI put it into ChatGPT on iPhone and Android on 18 December 2026, for paying users. The launch post offers live updates while you assemble furniture, change a tyre or learn a recipe, and says it will "proactively chime in when it makes sense". ([OpenAI, 18 Dec 2026](https://openai.com/index/introducing-gpt-live-1-2/))
3. Tiny apps already do the exact narrow version, on an ordinary propped-up phone. Pan AI says "Prop up your phone, point the camera at the pan", "Pan speaks first" and "Speaks up when something looks off". ([App Store](https://apps.apple.com/us/app/pan-ai-whats-for-dinner/id6837909287)) BuildMog says it "watches you build, and speaks up before a board goes on backwards". ([buildmog.com](https://buildmog.com)) Ohmlet does it for electronics kits.

**What to do with it (inference):** drop it from NEVER DONE. Do not move it to TRIED BUT FAILED either. The small apps are weeks old, so they have not had time to fail. The big companies are racing in, not leaving.

**What is still missing is not the product but the reliability.** The best published tests say that current models are poor at the one thing the idea promises. See section 5.

## 2. Where I looked

- **Languages searched:** English, Chinese, Japanese, Korean, German, French, Spanish, Portuguese, Turkish, Russian, Hindi. Russian, Hindi, Portuguese and Turkish got only one or two searches each.
- **App Store lookups:** US, UK, Japan, China, Germany, Korea, Brazil, Turkey, with rating counts. Google Play pages for named apps.
- **Other places:** company blogs, launch news, Hacker News, Product Hunt and launch lists, Devpost hackathon entries, arXiv, ACL and UIST papers, PubMed, Google Patents, Kickstarter trackers, The Spoon (kitchen trade press), Chinese forums for blind users, Chinese review sites.
- **Size of the search:** about 150 pages and papers opened and logged, 77 web searches. The opened sources are in `reading-log.md`.

## 3. What exists

### 3a. Large companies

| Who | What it does | Speaks first? | State on 25 Dec 2026 |
|---|---|---|---|
| **Doubao** (ByteDance, model SeedRealtime) | Video call with the assistant on an ordinary phone. | Yes. Coffee-machine demo corrects a wrong step unasked. | Live and free in China since 5 Aug 2026. **verified** ([blog](https://seed.bytedance.com/en/blog/seedrealtime-audio-visual-full-duplex-llm-released-toward-omni-modal-natural-interaction)) |
| **ChatGPT** (OpenAI, model GPT-Live-1.2) | Live video inside a voice chat on iPhone and Android. | Yes. | Live since 18 Dec 2026 for Plus, Pro, Business, Enterprise. Not Free or Go. Rolling out in Europe. **verified** ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/), [Le Café du Geek](https://lecafedugeek.fr/chatgpt-peut-desormais-vous-regarder-bricoler-et-corriger-vos-erreurs-en-direct/)) |
| **Google Gemini Live Duplex 1 and Gemini 4 Live** | Models for developers with "proactive video". | Yes, for developers. | Released 2 and 16 Dec 2026. The Gemini app itself still answers when asked. **reported** by several launch articles; I read no Google statement about when the app will get it. |
| **Robam AI cooking glasses** | Glasses that tell you when to salt or flip. | Claimed. | Shown March 2026. Needs Robam appliances. No sales figures found. **verified** ([Sohu](https://m.sohu.com/a/1003524708_549351), [Xinhua](https://www.news.cn/tech/20260313/3344c83279484eab9c32fc218fce109e/c.html)) |
| **Meta glasses with NYT Cooking** | Reads recipe steps aloud and shows cards. | No sign that it checks what you do. | Announced September 2026 for autumn. **reported** ([Remio](https://www.remio.ai/es/post/nyt-cooking-on-meta-glasses-turns-a-failed-demo-into-a-real-kitchen-test-es)) |
| **Apple Siri AI** | Camera mode answers questions about what is in front of you. | No. | Live September 2026. **verified** ([Apple](https://www.apple.com/uk/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)) |
| **Amazon Echo Show 16, Echo Studio with camera** | Recognise things you show them. | Not found for cooking. | On sale. **verified** ([About Amazon](https://aboutamazon.com/news/devices/echo-show-16-setup-features)) |
| **Miele CulinaryCoach, Bosch Cook AI** | Guide by text, voice or photo. | No. | Shown in 2026. **verified** ([Dr. Web](https://www.drweb.de/ki-kochassistent-miele-cloud/), [ChannelNews](https://www.channelnews.com.au/ces-2026-bosch-brings-agentic-ai-to-the-kitchen/)) |
| **Rinnai (Japan)** | Camera in the hood above the hob. Warns of danger, sets the heat. | Yes, for danger. | Research only, by its own words. October 2026. **verified** ([MONOist](https://monoist.itmedia.co.jp/mn/spv/2610/20/news053.html)) |
| **iFixit FixBot** | Repair help by chat, photo or voice. | No live video. | Voice is paid and "experimental". **verified** ([iFixit](https://www.ifixit.com/Info/FixBot_Pro)) |
| **BILT** | 3D assembly guides. Says 13 million users. | No. It does not watch you. | Live. **verified** ([BILT](https://biltapp.com/ai-platform/)) |

Notes on the two that matter most:

- **Doubao is widely used.** It had 382 million monthly users in June 2026. **reported** by [DoNews](https://www.donews.com/news/detail/4/6664503.html), citing QuestMobile. That is the whole app. I found no figure for how many use the video call, or use it for tasks.
- **Doubao opened it to all developers on 19 November 2026.** The service is called SeedRealtime 1.0. The same coffee demo is used. **verified** ([ifeng, from ITHome](https://tech.ifeng.com/c/8yBFqL4cEQv)). I could not find its price.
- **OpenAI states three weaknesses itself:** "missing quick movements, misreading small text, or claiming you completed a step you actually skipped." **verified**. Its [safety document](https://deploymentsafety.openai.com/gpt-live-1-2) says users should not rely on it to keep watch or to alert them to an emergency. **verified**.
- **Nobody independent has tested ChatGPT's version on a real task yet**, as far as I could find. [iGeeksBlog](https://www.igeeksblog.com/chatgpt-voice-gpt-live-1-2-live-video/) says the same. **verified** that it says so.
- **Early users of Doubao's older test version were mixed.** On a Chinese forum for blind users one person got a green-light alert with a one to two second delay. Another said that outdoors it was "inaccurate, talks nonsense" with too much delay, and that it said "press OK" wherever the finger was. That was the version of autumn 2025, before SeedRealtime. **verified** (tatans.cn, topics 99482, 99485, 100750).

### 3b. Small apps that do exactly this

This is the pattern from lesson 4: several tiny apps, almost no users. All rating counts were read on 25 December 2026. **verified** unless marked.

| App | What it says it does | Out since | Use |
|---|---|---|---|
| **Pan AI: What's for Dinner?** | Propped phone, watches the pan, speaks first when something looks off. $4.99 a week or $39.99 a year. | 23 Nov 2026 | 4 US ratings, average 3.25 |
| **BuildMog** | Tied to the maker's own manual in 3D. Watches you build. "Warns before, not after." Runs on Google's live service. Refuses gas, wiring and airbags. 5 minutes free, then $9.99 a month for 100 minutes. | 9 Nov 2026 | 0 ratings; 50+ downloads on Google Play |
| **Ohmlet** | "Prop your iPhone over the breadboard." Points out a part in the wrong row. Six guided builds. | 9 Dec 2026 | 0 ratings |
| **Mr. Handy: AI Home Repair** | Nine repairs. Live session. Checks each step before moving on. | 29 May 2026 | 0 ratings |
| **FixMode** | Live camera and voice. Warns before risky steps. | 4 Mar 2026 | 0 ratings |
| **EyeGuide** | Live mode for tasks. | 13 Aug 2026 | 1 rating |
| **FabLens** | Live video make-up coach. | 2026 | 14 ratings |
| **EverTutor How-Two** | Checks your photos and "catches mistakes". | 2026 | 2 votes on Product Hunt |
| **Cook Along** | Looks at the pan only when asked. | 30 Sep 2026 | 0 ratings |
| **CPRSaveTheBeat** | Camera watches you practise CPR on a cushion and gives live feedback. | 18 Feb 2026 | 1 rating |

There are also hackathon demos: SousChef Live, Unburnt, Remy, ApronAI, Bob, Fixit, CircuitSense. **verified** on Devpost. Ohmlet itself grew out of one.

Most of these are under two months old. So their low numbers do not yet prove that nobody wants them. FixMode and Mr. Handy have had seven to nine months and still have no ratings. That is a weak sign of weak demand (inference).

### 3c. Hardware that tried to coach cooks and stopped

- **Gambit Robotics "AI sous chef".** Camera and heat sensor above the hob. Kickstarter early 2026: $34,403 from 93 backers. By August 2026 it had refunded everyone and turned to commercial robots. **verified** ([The Spoon](https://thespoon.tech), 1 Dec 2026, and PledgeBox).
- **Hestan Cue.** Smart pan with guided recipes. The app was switched off on 21 July 2025. All guided recipes stopped working. **verified** ([Hestan Cue support](https://support.hestancue.com/en/support/solutions/articles/19000166287-will-i-still-be-able-to-use-my-hestan-cue-cooktop-and-cookware-after-the-app-is-sunset-)).
- **June Oven.** Camera oven. Weber turned off its cloud, app and camera on 22 September 2026. **verified** ([Yanko Design](https://www.yankodesign.com/2026/08/16/weber-is-shutting-off-the-june-ovens-ai-camera-and-a-90-air-fryer-already-does-the-same-thing/amp/)).
- **SmartyPans.** Weighing and heat-sensing pan. Backers waited about four years. **verified** in [The Spoon](https://thespoon.tech/tag/smartypans). Its state today: not found.
- **Cooksy, Cube o1.** Cameras above the hob, crowdfunded. Whether they were delivered: not found.
- The Spoon says guided cooking "eventually faded as many of those products failed". **verified** that it says so.

None of these watched your hands and spoke when a step went wrong. They measured heat or weight. Their lesson is about demand, not about this exact idea (inference).

### 3d. Factories

This has been done in factories for years.

- **Retrocausal Pathfinder** (Seattle, since 2019). A camera above the bench. It sounds a tone if a step is done wrong. It learns one process in under a day. The company claims 83 percent fewer mistakes. **verified** that it claims this ([Built In Seattle](https://www.builtinseattle.com/articles/retrocausal-secures-3m-ai-software)). It is a company claim, not a study.
- **Invisible AI.** Same idea. You install a camera, show it a few correct examples and label them. **verified** ([TechCrunch](https://techcrunch.com/?p=1982837)).
- **Drishti.** Raised $35 million. Listed as acquired. **verified** on [CB Insights](https://www.cbinsights.com/company/drishti-technologies). Buyer not confirmed.
- **Vuforia Step Check** (PTC, May 2023). Compares the part with its 3D design file. PTC sold the Vuforia business on 1 December 2026. **verified** ([Digital Engineering](https://www.digitalengineering247.com/article/ptc-boosts-vuforias-visual-inspection-capability-ai), [VR.org](https://vr.org/articles/vuforia-engine-sale-completed-frontline-io-llstudio-ptc-2026)).
- **Microsoft Dynamics 365 Guides.** Step instructions in a headset. It ends on 31 December 2026 with no replacement. **verified** ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/mixed-reality/guides/overview)).
- **LightGuide.** Searched, page not opened.

**Why it did not reach homes (inference from the above):** each factory system is taught one fixed job, with a fixed camera, from examples or a design file. A home has a different task every time, no fixed camera and nobody to do the teaching.

### 3e. Patents

The idea is at least 18 years old.

- IBM filed two patents on 15 April 2008 for a device that watches recipe preparation, compares gestures with the recipe step, and gives an alert as feedback. ([US8419433B2](https://patents.google.com/patent/US8419433B2/en), listed as active until 2032; [US8992225B2](https://patents.google.com/patent/US8992225B2/en), listed as lapsed.) **verified**.
- IBM filed another in 2018 for watching food preparation by camera and telling the cook of an event. ([US11069045B2](https://patents.google.com/patent/US11069045), listed as lapsed.) **verified**.
- Google Patents warns that its legal status is an assumption, not advice. A builder would need a lawyer to look at US8419433B2.

## 4. If it was tried and failed, who and why; what is different now

It was tried in laboratories from 2008 onwards and in kitchen hardware from about 2015. It did not work well enough, and the hardware was dear.

What is different now, exactly (**verified** unless marked):

- Models that take in sound and picture all the time and decide for themselves when to speak. Before 2026 they waited for the user to finish. ByteDance released one on 5 August 2026, OpenAI and Google in December 2026. As late as May 2026 Thinking Machines wrote that it knew of no commercial service that could speak because of something it saw. ([Interaction models](https://thinkingmachines.ai/blog/interaction-models/))
- Any developer can rent three of them. Price: OpenAI $0.07 a minute with video plus the cost of the reasoning model behind it (**verified**). Google about $0.105 a minute with one picture a second (**reported**).
- They run on the phone people own. No pan, no headset, no hood camera.

What is **not** different: whether the machine really notices the mistake. See the next section.

## 5. How well does it work? The tests

I read these papers in full or in all the parts that bear on this question. This is the most important section.

| Study | What it measured | Result |
|---|---|---|
| **LiveCPR**, 7 Dec 2026 ([arXiv 2612.10144](https://arxiv.org/abs/2612.10144)) | 380 recordings, 18.1 hours, 871 real mistakes. 22 systems. A reminder counts only while the mistake is visible and can still be fixed. | Twelve general models: at most **4.9 percent** of their reminders were right. Random reminders scored 4.3 percent. Ten "speak by themselves" models caught at most **11 percent** of mistakes. With a rule-checker built on the written standard, the share of right reminders rose to 9.8 to 15.4 percent. Seven in ten critical mistakes were still missed. |
| **Speak When You See It**, 23 Nov 2026 ([arXiv 2611.30895](https://arxiv.org/abs/2611.30895)) | Two cooking tests, twelve general models on one of them. | On Ego-MC-Bench, a **timer that never looks at the video** beat every published result at flagging mistakes (0.373 against at most 0.27, where 1 is perfect). Qwen3.8-Max, a large general model, lost 53 percent of correct steps to false alarms. The authors' own trained model does use what it sees and beats the timers overall, but still catches only 18 percent of mistakes. |
| **Streaming Interventions (Ego-MC-Bench)**, 2026 ([arXiv 2606.09547](https://arxiv.org/abs/2606.09547)) | 40 cooking sessions, 7 people, 395 corrections by a human coach. About half could be given before the mistake. Mistakes were partly coached. | Google's Gemini 3 Flash: 19 percent of its warnings were right, and it caught 30 percent of mistakes. In a whole recipe: 5 percent right. |
| **Qualcomm Interactive Cooking**, NeurIPS 2025 ([arXiv 2511.21998](https://arxiv.org/abs/2511.21998)) | Cooking videos with mistakes. | The authors' own trained model: 17 percent of warnings right, 10 percent of mistakes caught. |
| **PROVIA**, Sept 2026 ([arXiv 2609.20638](https://arxiv.org/abs/2609.20638)) | Four test sets, at a limit of one false alarm in ten minutes. | Caught 15 percent of cooking mistakes, 3 percent on general tasks. |
| **Online Mistake Detection**, Nov 2026 ([arXiv 2611.25567](https://arxiv.org/abs/2611.25567)), abstract and introduction read | A model trained on a small fixed set of recipes. | Score of 84 out of 100 for finding mistakes. **So a small known set of tasks can work.** |

Points to hold on to:

- **None of these papers tested Doubao's or ChatGPT's new models.** OpenAI's own figure is 52.3 out of 100 on a general "speak at the right moment" test. That test is not about mistakes. **verified**, company's own number.
- Models see **which step** you are on fairly well. They see **how well** you do it hardly better than chance (LiveCPR). **verified**.
- Most of these tests use a camera on the head. A propped phone sees less (inference).
- The Vid2Coach authors say that quick acts, such as adding a cup of flour, "may be missed" because the system looks only at some frames. **verified** that they say so.
- LiveCPR is about CPR training. Carrying its result over to cooking or repair is **inference**. The cooking tests point the same way, with somewhat better numbers.

**Older prototypes:**

- **PrISM-Observer** (Carnegie Mellon, 2024, [arXiv 2407.16785](https://arxiv.org/abs/2407.16785)). A watch, not a camera. Ten people cooked an egg and a sausage. 22 of 25 "did you forget?" decisions were right. **But people were asked to skip some steps on purpose.** The study measured timing and opinions. It did not measure whether the food or the task came out better. **verified**, read in full except appendices.
- **Watch, Talk and Guide** (2023, [arXiv 2311.00738](https://arxiv.org/abs/2311.00738)). Models could follow steps but "struggled with mistake detection" and talked more than human teachers. **verified**, results read.
- **HoloAssist** (2023, [arXiv 2309.17024](https://arxiv.org/abs/2309.17024)). 166 hours, 350 pairs of teacher and learner. Human teachers often step in before the mistake. Models found mistakes with about 10 to 13 percent precision. **verified**, results read.
- **ProAssist** (Meta and Michigan, 2025, [arXiv 2506.05904](https://arxiv.org/abs/2506.05904)). Its best score for saying the right thing at the right time was about 36 out of 100. **verified**, results read.
- **JoyAI-VL-Interaction** (JD, June 2026). Open model that decides each second whether to speak. Its own human raters liked it more than Doubao's old version. **verified**, company's own test.

## 6. Does being told at the moment improve the result?

Short answer: people do the steps better. Proof that the end result is better is thin and mixed.

| Study | People | Measured | Result |
|---|---|---|---|
| **Vid2Coach** (UIST 2025, [arXiv 2506.00717](https://arxiv.org/abs/2506.00717)). Read in full. | 8 blind or low-vision people, own kitchens, each did both ways. Glasses, not a phone. | **What they did.** Errors counted from video. | 4.4 errors against 11.0, or 58.5 percent fewer. 5 of 8 finished the dish against 1 of 8. It also gave better instructions, so the gain cannot be credited to speaking first. It "often missed user mistakes or provided incorrect feedback". |
| **Aroma** (UIST 2025, [arXiv 2507.10963](https://arxiv.org/abs/2507.10963)). Relevant parts read. | 8 blind or low-vision people. | Mostly opinion. | Two people valued a warning about a missed step. People were **frustrated** when it spoke up about things they had changed on purpose, and when it came late. |
| **COACH** (2008, [doi](https://doi.org/10.1186/1471-2318-8-28)). Read in full. | 6 people with dementia, washing hands. | **What they did.** | Among the five with moderate dementia: 11 percent more steps done alone, 66 percent fewer carer prompts. But the machine spoke up wrongly in 26 percent of correct steps, and people ignored 253 of its 299 prompts. The authors say the sample is too small for firm conclusions. |
| **CPR feedback, Hostler** (BMJ 2011, [doi](https://doi.org/10.1136/bmj.d512)). Read in full. | 1,586 cardiac arrests, trained crews, randomised by group. | **Outcome.** | Crews pressed closer to the guideline. **Survival did not change** (12 against 11 percent). Crews muted the voice in 14 percent of cases. |
| **CPR feedback, Goharani** (2019, [doi](https://doi.org/10.1186/s40560-019-0357-5)). Read in full. | 900 patients in Iran, randomised. | **Outcome.** | Survival 54 against 28 percent. Treat with care: registered after the fact, 496 people removed after randomising, and compression quality was not recorded. The device is a clicker, not a voice. |
| **CPR review, Wang** (2020, [doi](https://doi.org/10.1016/j.resuscitation.2020.07.024)). Abstract only. | 11 studies, 4,851 patients. | **Outcome.** | "Did not confirm the effectiveness." Studies disagree strongly. |
| **Smart inhaler** (2026, [doi](https://doi.org/10.1016/j.acap.2026.103387)). Abstract only. | 28 teenagers, 8 weeks, randomised. | **What they did**, plus lung tests. | Technique scored better by observers (1.5 points). No difference in lung function or in the device's own measure. |

The medical facts in sections 6 and 7 come from articles found through PubMed.

## 7. How often do people go wrong when following instructions?

**What people were seen to do (strong evidence):**

- **Medicine for children.** Yin 2016, 2,110 parents, nine measured doses each. 84.4 percent made at least one error of more than 20 percent. ([doi](https://doi.org/10.1542/peds.2016-0357)) **verified**, read in full. **Careful:** that is "at least once in nine tries". Per try the figure is 25.3 percent. It was a test in a clinic, and the authors say it "might not reflect how parents actually dose at home". A syringe instead of a cup cut errors about 4.6 times. A better tool is cheaper than a coach.
- **Inhalers.** Sanchis 2016, 144 studies, 54,354 people watched. 31 percent used them correctly. No better in 40 years. ([doi](https://doi.org/10.1016/j.chest.2016.03.041)) **verified**, abstract only. The main errors are breathing too fast, bad timing and not holding the breath. One picture a second would miss much of that (inference).
- **Furniture.** Heiser and others at Stanford, 2004. With the maker's paper instructions, people made **0.6 errors** on average building a TV stand. With better drawings, 0.5. With hand-drawn ones, 1.6. ([paper](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/esforautomatedgenerationofassemblyinstructions.pdf)) **verified**, results read. A small, simple piece. It suggests that errors are few and that better instructions fix many.

**What people say (weak evidence, polls paid for by sellers):**

- **Home repair.** Angi, 2026 page: 70 percent had some problem, 25 percent had to hire someone to fix or finish. ([Angi](https://www.angi.com/press/diy-dreams-vs-reality)) **verified**. Angi sells tradespeople. The most common problem was the wrong tools (26 percent), not a wrong step. Wrong measurements: 17 percent.
- **Home repair, money.** Hippo, 2024, 1,700 owners: 58 percent spent more than planned because of errors. ([Hippo](https://landing.hippo.com/blog/hippo-DIY-projects-and-costly-mistakes)) **verified**. Hippo sells insurance.
- **Cooking.** OnePoll for a potato brand: 56 percent "often botch" easy dishes. ([StudyFinds](https://studyfinds.com/bad-cooking-easy-meals-pancakes-pasta/)) OnePoll for a pan brand: 70 percent say a first try at a new dish usually **goes well**. ([Yahoo](https://uk.news.yahoo.com/1-3-americans-claim-almost-180300258.html)) Both **verified**. They point in opposite directions.
- **Do people even want to follow the recipe?** NEFF poll, 1,500 Britons, 2016: only 7 percent think it is important to. ([VICE](https://www.vice.com/en/article/a-new-study-says-that-no-one-actually-follows-recipes)) **verified**. That matters. A coach that corrects each departure would annoy most of them (inference).

I found **no study that watched ordinary people follow a recipe at home and counted mistakes.** The large recipe data sets are staged: people were asked to make errors.

The project's earlier notes quote a Pew 2018 figure of 87 percent. It is about how important YouTube users say how-to videos are. It says nothing about failure. (**reported**; I did not open it in this search.)

## 8. An ordinary day with it

Tuesday, six o'clock. You want a dish you have never made. You lean the phone on the flour jar and say what you are making. It reads you the first step. You cut and stir. You ask, "Is that thin enough?" and it looks and says yes. You reach for the baking soda instead of the baking powder. "Stop. That's soda. You want the other tin." You swap it. On Saturday you do the same with a flat-pack shelf, and it tells you the back panel is the wrong way round before you nail it.

That is a real pleasure when it works. But most people cook the same few dishes, and build a shelf perhaps twice a year (inference). It is a tool for the odd new thing, not for each day.

## 9. How it could be built now

- **Parts.** A web page or a phone app opens a live link to one of three services: OpenAI GPT-Live-1.2, Google Gemini 4 Live or Live Duplex 1, or ByteDance SeedRealtime 1.0. OpenAI's works inside a web page. A first version is weeks of work, as hackathon teams have shown (inference).
- **What makes a better one.** Load the recipe or manual first. Mark the few steps that cannot be undone. Give each its own check, written down. Let the model look, and let fixed rules decide when to speak. In LiveCPR that tripled the share of warnings that were right (from 4.1 to 12.1 percent in the middle case). It was still low.
- **Cost.** 45 minutes of cooking: about $3.15 with OpenAI and $4.70 with Google, before the reasoning model. Once a day that is $95 to $140 a month. BuildMog sells 100 minutes for $9.99, which leaves almost nothing (sums are mine, from listed prices).
- **Limits.** Google looks at one picture a second. OpenAI samples and shrinks the pictures and does not keep them in its long memory. Google's free tier allows one session at a time. Google's terms, as reported, say it is not for always-on use.
- **The phone.** It must be propped, lit and pointed. Hands hide the work. Steam and grease settle on the lens. An hour of live video uses a lot of battery and heats the phone. I found no measured figure.
- **Privacy.** The kitchen, the children and the post on the table go to a company's servers.
- **Danger.** Gas, mains wiring, lifting a car, medicine. OpenAI's document tells people not to rely on it as a lookout. BuildMog refuses gas, wiring and airbags.

## 10. The best argument against it

It has been done, by the companies that own the app people already have. Doubao does it free for a user base of hundreds of millions. ChatGPT does it for its paying users, from last week. A small maker pays those same companies by the minute to compete with them. The dedicated apps that got there first have between 0 and 4 ratings.

And the promise is the weakest part. In the newest strict test, on CPR training, fewer than one in twenty warnings from general models were right. In one cooking test, a timer that never looked at the video did better at flagging mistakes than every published result. The newest phone models were in neither test, so they may do better. Nobody has shown that they do. The maker of the leading product says it may tell you a step is done when you skipped it. A coach that says nothing leaves you careful. A coach that says "all good" when it is not makes you careless.

Then there is want. Most people do not care about following a recipe exactly. They get a TV stand together with about half an error. In the one large trial with a true outcome, being corrected live changed how trained crews worked but saved no more lives. The voice was muted in one case in seven.

## 11. Is there a sharper version?

I found none that I can vouch for as never done.

The most promising shape (inference): **a check at the point of no return.** It does not watch all the time. It knows the three to six moments in this recipe or manual that cannot be undone. At each it says, "Before you glue that, show me." You hold the work up. It takes sharp still pictures, compares them with the written source and answers yes, no, or "I can't tell from here". This avoids the two weak points in the tests: fast movement and choosing when to speak. It also costs cents, not dollars.

But it is a design choice inside a busy field, not a new kind of thing. Mr. Handy already checks each step before it moves on. How-Two checks photos. BuildMog says it warns before the step. If the project wants it, it needs its own search first.

Care tasks (inhalers, injections, dressings, feeding tubes) have the best evidence that people go wrong. They also have the hardest rules, since a tool that corrects treatment may count as a medical device (inference; I did not read the rules). Sensors for inhalers exist (Aflo, and MIT's radio system of 2021). I did not find a phone-only coach for injections or dressings, but I ran only two searches on it.

## 12. One candidate or two?

Cooking, repair and care are different products with different risks. The general one is taken. Only the care one might hold something new, and it is a separate candidate.

## 13. Scores

- **New: 1 out of 10.** It is on sale.
- **People would use it: 4 out of 10.** Many will try it inside ChatGPT or Doubao. A separate product has no sign of demand.
- **Can be built: 6 out of 10.** A demo is easy. One you can trust before the glue goes on is not shown to be possible yet.

## 14. What I could not find or open

- No independent test of Doubao or ChatGPT on spotting mistakes in a whole recipe or build.
- No figure for how many people use the video call in either app for tasks.
- No price for SeedRealtime 1.0. No confirmation that Dola, ByteDance's app outside China, has it.
- No measured battery or heat figures for long live-video sessions.
- No observed study of mistakes by ordinary home cooks.
- The full text of Sanchis 2016, Wang 2020 and the 2026 smart inhaler trial. I read the abstracts.
- Tests of the newest phone models on LiveCPR or Ego-MC-Bench. None found.
- Two 2026 papers in the Journal of Medical Internet Research that looked relevant (e109180, e113397) came back empty.
- Pages that blocked me: Devpost and Product Hunt (partly), Justia, uspto.report, theresanaiforthat, Angi's "Oops report", ConsumerAffairs, Food Network, some zhihu pages.
- GitHub's search gave no results, so open-source projects were not properly checked.
- The state of Cooksy, Cube o1, Drop, Pantelligent and Innit today.
- LightGuide's own site.
