# Round two, strand: the two ends of life

Written by Claude, 2026-12-25. This strand looked at children under 12, teenagers and people over 80: what they want to do or understand and cannot, and what software might now do about it.

Every statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so and I did not see the original) or **inference** (my own reasoning).

## How I worked

I searched the web in English, Japanese and Korean, and read the pages with `curl`, `bs4` and `pdftotext`. Studies were read through Europe PMC's full-text service where it had them. I read about 42 sources, all of them logged in `reading-log.md`.

Searches, by topic:

- Hearing in company: bluffing by hard-of-hearing people, use of hearing aids after 80, captioning glasses and how they have fared, research on captions and summaries.
- Knowing who people are: face recognition for low vision and for memory loss, OrCam, Meta's plans, the Longitude Prize on Dementia.
- Machines and forms: Korean surveys of kiosk use by older people (in Korean), Japanese smartphone classes (in Japanese), products that talk an older person through a screen.
- Being heard: prevalence of voice disorders in old age, Whispp, Voiceitt, Project Relate.
- Speed of speech: the "slow voice" feature of Japanese phones for older people (in Japanese), and whether anything like it exists elsewhere.
- Dementia: repeated questions, and products that answer them.
- Getting about: toilets, benches and walking routes for older people.
- Children: what children ask and of whom, voice assistants and children, toys with chatbots and the laws against them, night-time fears, what 8- to 12-year-olds say they want, the Tin Can telephone, Childline.
- Teenagers and young adults: fear of telephone calls.
- Babies: whether the cause of a cry can be read from its sound.
- Grandparents and grandchildren at a distance: Amazon Glow, Caribu.

## What I could not find or open

- PubMed and PubMed Central pages returned a browser check. I read those papers through Europe PMC instead, or read only the abstract. Each case is marked below.
- Globes (the first report of OrCam's closure), the Alzheimer's Society page on CrossSense and Product Hunt (KindredMind) refused automated reading. I used Ctech and Nesta for the first two. I did not read anything about KindredMind or MentiaCompanion beyond their names in search results.
- The pages of Tom's Guide and AARP on new products for older people returned only menus.
- I did not open the Japanese Cabinet Office white paper on older people's daily difficulties, or the survey of Chinese oldest-old (CLHLS). The old-age end rests on US, UK, Korean, Japanese and Australian sources.
- I did not try Reddit.
- I found no survey that asks people over 80 directly what they miss most. The nearest was a qualitative study of 21 people with macular degeneration.
- For the need about the speed of speech I did not manage to read a study of how much slowing helps older listeners. That claim is marked as reported.
- The studies of children's night-time fears and of children's questions were read as abstracts only.

## The main finding

At the old end, large companies moved in during 2026. Google launched "Simple Guide" in Gemini Live in Japan on 6 October 2026: an older person shares the camera or the screen and a voice tells them how to work the phone, the remote control or the form, and reads small print (verified, [Google Japan](https://blog.google/intl/ja-jp/company-news/technology/simpleguide/)). Six makers sell glasses that caption speech (verified, [HearingTracker](https://www.hearingtracker.com/resources/hear-with-your-eyes-five-ar-live-captioning-glasses)). So "read it to me", "tell me which button" and "show me what they said" are now served, at least on paper. What is left is narrower and stranger: the gist of a conversation, the name of a face, the pace of speech, a voice that carries, an answer to a repeated question, and a seat and a toilet on the way.

At the young end, the law is moving against the obvious product. New York has banned toys with built-in chatbots for five years from 22 February 2027, and California has a bill for a four-year ban (verified for New York, [Malwarebytes](https://www.malwarebytes.com/blog/ai/2026/11/why-new-york-is-banning-ai-chatbot-toys); reported for California from search results). The most striking evidence of an unmet need in children was not software at all: a $100 telephone with no screen.

## Needs I would stand behind

### 1. Pick up the thread of a group conversation after losing it

**The need.** A person who hears badly loses the thread when several people talk, and then nods along. They need to know quietly what the talk is about now, so that they can come back in.

**Who and how many.** In a nationally representative US sample of 2,803 people aged 71 and over, with hearing measured by audiometry, 65.3% had hearing loss; 76.7% at 80 to 84, 91.0% at 85 to 89 and 96.2% at 90 and over. Only 29.2% of those with hearing loss had used a hearing aid in the last month, and 36.9% of those aged 85 and over (verified, [Reed et al. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10383002/), read in full text through Europe PMC).

**What they do today.** They bluff. A writer with hearing loss says nearly everyone with hearing loss pretends to understand, most of all with more than two people in the conversation (reported, one person's account, [Hannan 2019](https://hearinghealthmatters.org/better-hearing-consumer/2019/hearing-loss-secret/)).

**What exists.** Captioning glasses from XRAI, Xander, LEION, AirCaps, Captify and Meta, at $499 to $5,000 (verified, HearingTracker, updated June 2026). XRAI was founded after its founder watched his 96-year-old grandfather fail to follow talk at the family dinner table (verified, same source). Its app has 36 ratings on the US App Store after about four years (verified, [App Store](https://apps.apple.com/us/app/xrai-glass/id6447922836)), which I read as very little use. The app lists "summarize conversations" as an assistant feature. Researchers note that captions pull the eyes away from the speaker (verified, [Jain et al. 2018](https://soundability.eecs.umich.edu/img/portfolio/Jain_DHHMobileContexts_ASSETS18.pdf)).

**Why unmet.** Everything built gives every word. A person of 88 at a dinner table cannot read a stream of text and watch faces at once (inference). I found no product and no study that gives only the topic, or a one-line catch-up on request. Two searches; I may have missed one.

**What changed.** Speech recognition that separates speakers in noise, and models that can summarise the last minute in a second or two.

**Group.** Never done, with low confidence. It is a small step from what XRAI already has.

### 2. Know who is in front of you

**The need.** To be told the name of the person approaching, and how you know them.

**Who and how many.** People whose sight no longer shows faces, and people whose memory no longer supplies names. In interviews with 21 people with macular degeneration, mean age 83.5, patients described repeated failures to recognise who someone was and how they felt, fear of offending people by seeming to ignore them, and withdrawal from social life; this appeared even with mild vision loss (verified, [Lane et al. 2018](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6312296/), abstract and methods read). It is a small qualitative study and gives no prevalence. This adds to N089 in the long list.

**What exists or was tried.** OrCam MyEye, a camera on a glasses frame that recognised enrolled faces. OrCam closed its glasses department in July 2024, in its third round of lay-offs that year, saying language models had made its low-vision products largely redundant (verified, [Ctech](https://www.calcalistech.com/ctechnews/article/hy0rv6qya)). Meta is reported to be planning "Name Tag" for its glasses as soon as 2026, at first intended for a conference for blind people, and limited to people the wearer knows through Meta or who have public accounts (reported by MacRumors from the New York Times, [MacRumors](https://www.macrumors.com/2026/02/13/meta-facial-recognition-smart-glasses/)). CrossSense won the £1 million Longitude Prize on Dementia in March 2026 for an assistant on smart glasses that identifies objects and guides daily tasks, to be available to the public in early 2027 (verified, [Nesta](https://www.nesta.org.uk/blog/ai-smart-glasses-companion-winner-of-longitude-prize-on-dementia/)). The Nesta page does not say it recognises people.

**Why unmet.** Cost and stigma of a special device, and a real objection: recognising faces in public is a privacy and legal risk, which is why Meta held back before.

**What changed.** More than seven million Meta glasses were sold in 2025 (reported, same MacRumors article). Recognition of a closed set of faces that the family enrols can run on the device.

**Group.** Tried but failed.

### 3. Hear speech at your own pace

**The need.** To have fast speech slowed and made clear: on the telephone, on television, in a voicemail or an announcement.

**What exists.** In Japan this has been a feature of phones for older people since 2006. Fujitsu's Raku-Raku phones have "Yukkuri Voice", which slows the other person's speech during a call, "Hakkiri Voice", which sharpens it in noise, and "Awaseru Voice", which tunes it to the user's age (verified on Fujitsu's page for the F-03K, [fmworld.net](https://www.fmworld.net/product/phone/f-03k/telephone.html); verified for the earlier Raku-Raku Phone Basic, [TechRadar](https://www.techradar.com/news/world-of-tech/future-tech/phone-and-communications/mobile-phones/japan-s-phone-for-the-aged-slows-down-voices-154699)). A search in English for the same thing outside Japan found only patents.

**Who.** Older listeners are said to lose more than younger ones when speech is fast (reported; I did not manage to read a study).

**Why unmet elsewhere.** Nobody carried it over (inference). In a live conversation, slowing makes the sound fall behind the lips, which limits it to calls and broadcasts.

**What changed.** Speech can now be re-spoken, not only stretched. SoftBank sells a system that changes the tone of an angry caller's voice while keeping the words (verified, [SoftBank](https://www.softbank.jp/en/sbnews/entry/20260219_01)). The same technique could re-speak a mumbled or rushed voice clearly.

**Group.** Probably exists (in Japan). Outside Japan I found nothing.

### 4. Be understood when your voice has grown weak, hoarse or slurred

**Who and how many.** A meta-analysis of 13 studies puts voice disorders at 18.8% of older adults, and 33.0% in institutions (verified, abstract only, [PubMed 37285381](https://pubmed.ncbi.nlm.nih.gov/37285381/)). Among 134 Japanese adults of 65 and over, those who reported both a voice problem and a hearing problem went out about one day a week less after a year (verified, abstract only, [PMC12981953](https://pmc.ncbi.nlm.nih.gov/articles/PMC12981953/)).

**What was tried.** Whispp, a Dutch app that turns whispered or damaged speech into a clear voice during calls. In July 2026 it raised €5 million to move from assistive technology to licensing its software to device makers, and said its assistive mission was "waiting for the right foundation" (verified, [Tech Funding News](https://techfundingnews.com/whispp-raises-5m-pivot-device-licensing/)). I did not check Voiceitt or Google's Project Relate.

**Why unmet.** Sold as an app to people with a diagnosis, the market was too small to carry a company (inference from the pivot). Nobody has offered it to the far larger number whose voice is merely old.

**Group.** Tried but failed.

### 5. Get a calm, true answer to the question you keep asking

**Who and how many.** People with dementia. Among 1,707 people with dementia whose carers used an online symptom tracker, repeating was the most common of 60 symptoms chosen for tracking (47.3%), was more common in mild dementia (57.2%), and was a matter of repeated questions in 90.5% of cases; 34.1% ranked it the most important symptom (verified, [Reeve et al. 2017](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5426314/), abstract and results read). These are carers who chose to use a tracker, not a sample of the population.

**What exists.** New in 2025 and 2026: DementiaBuddy from Cyprus, whose voice "MERI" uses familiar voices, photographs and memories and brings in a person when needed (verified that it is described so, [Cyprus Mail](https://cyprus-mail.com/2026/12/06/a-kinder-voice-the-cyprus-team-using-ai-to-support-those-with-dementia)); SPASCA, a research avatar in Singapore built because the same questions wear carers down (verified, [A*STAR](https://research.a-star.edu.sg/articles/highlights/a-tireless-friend-in-dementia-care/)). KindredMind and MentiaCompanion appeared in search results; I did not read about them.

**The best argument against.** Clinicians who write about repeated questions say that giving the same answer again is not enough, because the question usually stands for a worry (verified, abstracts only, [Hamdy et al. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5813854/)).

**Group.** Probably exists. It is new and unproven, and I found no figures on use.

### 6. Go out knowing there is a seat and a toilet on the way

**Who and how many.** One in five people in the UK are said not to leave home as much as they would like for fear of not finding a toilet, and 43% of those with a condition that needs frequent visits; of almost 600 older Londoners surveyed in 2022, nine in ten consider toilets before leaving home; public toilets in the UK are down 19% since 2016 (verified that Age UK London says so, [Age UK London](https://ageuk.org.uk/london/projects-campaigns/out-and-about/london-loos); the one-in-five figure comes from elsewhere and I did not see the original).

**What exists.** A scoping review finds that benches, transit stops and everyday amenities are one of three things that decide the routes older people walk, and that the evidence is mostly qualitative and so is not built into routing software (verified, parts read, [scoping review](https://dutpartnership.eu/sites/default/files/2025-10/Route%20choice%20to%20inform%20navigation%20system%20design%20and%20accessibility%20analysis%20for%20older%20pedestrians-%20a%20scoping%20review.pdf)). A research project, Silver Ways, is building such a router in Mannheim, Uppsala and Kayseri (verified, [HeiGIT](https://heigit.org/?p=40855)). Toilet-map apps exist; I did not check their use.

**Why unmet.** The data was missing: nobody had mapped benches, steps and open toilets street by street. Street-level pictures read by software could now fill it in (inference).

**Group.** Unknown. I found research and no consumer product.

### 7. Get through a frightening night as a child

**Who and how many.** Of 176 Dutch schoolchildren aged 4 to 12, 73.3% reported night-time fears, and parents greatly underestimated them (verified, abstract only, [Muris et al. 2001](https://pubmed.ncbi.nlm.nih.gov/11125721/)). An Australian study is reported to have found 64% of 8- to 16-year-olds with such fears, a third of whom had told no one (reported, [Parenting Science](https://parentingscience.com/nighttime-fears/)). A review of 29 treatment studies found fears usually fell quickly after a few sessions of simple techniques such as imagery and self-talk (verified, abstract only, [Gordon et al. 2007](https://pubmed.ncbi.nlm.nih.gov/16935400/)).

**What exists.** Night lights and audio players. My search for something that responds to the child turned up only patents for night lights. This search was thin.

**The best argument against.** A frightened child should have a parent, and the law is turning against machines that talk to children: New York's ban covers talking toys.

**Group.** Unknown.

### 8. Arrange to see a friend without an adult doing it for you

**Who and how many.** Of 522 US children aged 8 to 12 surveyed in March 2025, 61% had never made plans with friends without adults helping, 87% wished for more time with friends in person outside school, and 72% would rather spend most of their time together in person without screens (verified, [Harris Poll](https://theharrispoll.com/briefs/what-children-are-saying-about-phones-freedom-and-friendship/)).

**What exists.** Tin Can, a telephone with no screen that calls over Wi-Fi, launched in April 2025 at $100. "Hundreds of thousands" are reported sold by the end of 2025, and the company raised $12 million in December 2025 (reported, [Wikipedia](https://en.wikipedia.org/wiki/Tin_Can_(phone)) citing Bloomberg and GeekWire).

**Group.** Probably exists. It is a device, it needs the friend to have one, and it is sold only in the US and Canada.

### 9. Make a telephone call you dread

**Who and how many.** 23% of UK 18- to 34-year-olds say they never answer calls, and 61% prefer a message to a call (verified, [Uswitch 2024](https://www.uswitch.com/media-centre/2024/04/Call-me-maybe-quarter-young-people-never-answer-phone/); a comparison site's survey, and of adults, not teenagers). A UK college runs classes in which students practise calling shops, and a travel firm says its young agents take fewer than half the calls of older ones (reported, [Fortune](https://fortune.com/2025/02/19/gen-z-is-afraid-of-talking-on-the-phone-college-launched-class-overcome-telephobia/)).

**Group.** Unknown. General voice assistants can rehearse a call and some can place one. I did not find or check a product made for this. This is the weakest of the ten.

### 10. Something new about N039: be talked through a machine or a screen

In Seoul's 2023 survey of 5,500 adults, 59.6% of older people who had used a kiosk had had difficulty, and the reason given most often was not the machine but "being conscious of the person behind" (53.6%); only 19.1% of those aged 75 and over had ever used one (verified, [ZDNet Korea](https://zdnet.co.kr/view/?no=20240613094051)). NTT Docomo's free smartphone classes, begun in 2018 mainly for older people, passed 20 million attendances in July 2025 (verified, [Docomo](https://www.docomo.ne.jp/binary/pdf/info/news_release/topics_250904_x0.pdf)). Google's Simple Guide (above) now does this by voice. **Group.** Probably exists, since October 2026. The part it leaves open is the queue: help that lets the person finish before reaching the machine.

## Looked at and left out

- **Knowing why a baby is crying.** Tried many times. A study of almost 40,000 cries from 24 babies found that neither a trained algorithm nor 146 adult listeners could tell the cause from the sound better than chance; parents were right about three quarters of the time because they knew when the baby had last been fed (reported, [BPS digest](https://bps.org.uk/research-digest/babies-cries-alone-dont-convey-what-they-want) of Lockhart-Bouron et al. 2023). The information is not in the signal.
- **Answering a small child's questions when no adult is free.** About six in ten parents of 2- to 8-year-olds say their child talks to a voice assistant, half of them daily (reported, [Brookings](https://www.brookings.edu/articles/generation-ai-starts-early-a-guide-to-technologies-already-shaping-young-childrens-lives)). In an older study of 18 families, children of 5 and 6 asked about 51 questions each over two weeks, mostly in the first week, and the assistants often failed on follow-ups (verified, [Lovato et al. 2019](https://www.csee.umbc.edu/courses/graduate/691/spring23/pdf/3311927.3323150.pdf)). Served by large companies, and contested by law in toy form.
- **Grandparents and grandchildren playing at a distance.** Amazon Glow was withdrawn after a year in 2022 (verified, [GeekWire](https://www.geekwire.com/2022/goodbye-glow-amazon-nixes-video-calling-device-for-kids-a-year-after-launch/)). Caribu, now Mattel's, is alive with 8,800 App Store ratings (verified). It needs two people.
- **Reading small print, and captions of speech.** Served.
