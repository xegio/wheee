# Round two strand: needs people have stopped noticing

Written by a research agent (Claude), 2026-12-25. Every statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so, or I saw only a headline or search snippet) or **inference** (my own reasoning).

## The question

Which needs do people no longer voice because they assume nothing can be done? Three ways in:

- (a) what rich or powerful people pay other humans to do for them that everyone needs;
- (b) what disabled people need that everyone needs in a weaker form;
- (c) the workarounds and rules of thumb people have used for generations because the real thing was impossible.

## How I worked

I first wrote down the roles one person plays for another, from the history of household service, from what staff do for the powerful, and from accessibility practice. Examples: the nomenclator (the Roman slave who whispered the names of people approaching), the secretary who writes the memo of what was said, the steward who checks the accounts and the tradesmen, the advance man who goes ahead and reports what you will find, the agent or second who bargains for you, the fool who tells the king the truth, the spouse who kicks you under the table, the escort who walks you home, the night watchman, the relay operator who makes a call for a deaf person, the support worker who prepares an autistic person for an unfamiliar place, the describer, the reader, the captioner. For each role I asked what an ordinary person does instead (the workaround), and then searched for whether software has taken the role and how it fared.

All of this is **inference** until a source is attached. The list of roles came from my own background knowledge. I did not find or read a history-of-service or anthropology source in the time available, and I say so under "What I could not find or open".

Searches were in English, with single searches in German and French (payslip checkers), Chinese (the "Sileme" check-in app) and Japanese (name recall by voice). I did not search in Spanish, Portuguese, Arabic, Hindi or Korean.

## The main finding: most of the roles were filled in 2026

I expected to find several roles empty. I found almost none. Between September and December 2026 the largest companies shipped products for roles that had been empty for decades, and for nearly every remaining role there is at least one very small app released in the last twelve months. This matters for the whole project: a need from this strand can only be called "never done" in the sense of "never done well or at scale".

| The human role | Who had it | The ordinary person's workaround | State at 25 December 2026 |
|---|---|---|---|
| Replay: "what did he just say?" | An aide who was listening | Ask again, or pretend to have heard | **Taken.** Apple Watch "Live Rewind" shows the last 15 seconds of speech as text (announced 9 September 2026, beta, English, not in the EU or China). **verified** ([Apple Support](https://support.apple.com/en-ie/148354), [Android Authority](https://www.androidauthority.com/apple-watch-live-rewind-feature-3709558/)) |
| The secretary's memo of a conversation | Secretary, clerk | Try to remember | **Taken.** Apple "Siri Recap", Amazon Bee, Plaud, Limitless. **verified** ([Apple Support](https://support.apple.com/en-ie/148354), [TechCrunch, 25 Oct 2026](https://techcrunch.com/2026/10/25/the-hottest-ai-wearables-and-gadgets-you-should-know-about)) |
| The nomenclator: who is this and what did we last talk about? | Politicians, royalty | Bluff ("hello, you!") | **Nearly taken.** Ambi "People" recognises a voice and brings up earlier conversations (update of 1 December 2026). Meta's "NameTag" face recognition is in the glasses app but not switched on. **verified** ([The Next Web](https://thenextweb.com/news/ambi-ai-conversation-memory-speaker-recognition), [The News, 6 Jun 2026](https://www.thenews.com.pk/latest/1404948-meta-quietly-adds-facial-recognition-nametag-to-smart-glasses-raising-privacy-concerns)) |
| The agent who bargains for you | Stars, executives | Pay the asking price | **Taken for cars, spreading.** CarEdge's agent reports 137,000 negotiation sessions; Meta Muse offers to "negotiate on their behalf". **verified** as the trade press reports it ([Canadian Auto Dealer](https://canadianautodealer.ca/?p=77874)); Muse from round one's notes |
| The advance man: what will I find when I get there? | Heads of state | Arrive early, look lost | **Mostly taken.** Google Maps "know before you go" tips (November 2025) and "Ask Maps" (March 2026, US and India). **verified** ([Google](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/), [Android Authority](https://www.androidauthority.com/know-before-you-go-3620311/)) |
| The relay operator: make the call for me | Deaf people; anyone with a secretary | Put the call off | **Taken.** Gemini "Call for Me", Meta Muse calling (round one's notes, [dealings-with-organisations.md](../../research/stage3/dealings-with-organisations.md)) |
| The truth-teller: how do I come across? | Executives with coaches | Never find out | **Tried and failed once (Amazon Halo Tone, 2020 to 2023); being tried again (Nirva).** See need 1 |
| The kick under the table | Anyone with a loyal spouse or aide | Resolve to do better next time | **One tiny app.** See need 2 |
| The escort who walks you home | The wealthy; in the past, chaperones | Fake a phone call | **Tried, small.** See need 3 |
| The steward who checks every bill and payslip | Households with staff, firms with accountants | Trust it is right | **Tried, tiny.** See need 4 |
| The witness who writes down what was agreed | Anyone with a lawyer or secretary | "Get it in writing" (and then not doing it) | **Tried, tiny.** See need 5 |
| The watchman who notices something is wrong | Households with staff; telecare for frail people | Hope a neighbour notices | **Proven demand in China in 2026, by daily check-in.** See need 6 |

## What ordinary people asked for when they were given a human assistant

This is the closest thing to direct evidence on (a). In 2015 Facebook gave a small group of users "M", an assistant staffed by people and software.

- **verified** The top request was restaurant suggestions and reservations, the second was finding a local business or service, the third was buying something. Then: ordering flowers, getting food, arranging travel, weather, reminders of appointments. Examples Facebook gave: negotiating with a cable company to cancel or get a refund, getting a rental-car toll fine waived, getting a car towed and a hotel booked after lost keys, arranging wedding suppliers. ([TechCrunch, 19 Oct 2015](https://techcrunch.com/2015/10/19/facebook-m-assistants-top-requests-include-restaurant-suggestions-and-shopping-help))
- **verified** Fin, a similar paid service from a co-founder of Venmo and a former Facebook vice-president, raised $30.75 million in 2016 and left the consumer business by late 2018. TechCrunch's account: it "requires a whole lot more human power than one might think. Capital-intensive and hard-to-scale". ([TechCrunch, 2 Jul 2019](https://techcrunch.com/2019/07/02/sam-lessin-and-andrew-kortina-on-their-voice-assistants-workplace-pivot))
- **inference** People given an assistant ask first for errands and for someone to deal with companies. Those are exactly what the 2026 agents (Muse, ChatGPT dots, Gemini calling) now do. The roles in the table that the assistants of 2015 were never asked for, because nobody thinks to ask, are the ones about the person themself: the truth-teller, the kick under the table, the escort, the watchman.

## The needs

### Need 1. To find out how you actually come across to other people

**The need.** Other people know things about how you speak and behave that you do not: that you interrupt, talk too long, sound curt when you are tired, or never ask a question back. They almost never tell you. Executives pay coaches to watch them and say it. Everyone else never finds out.

**Evidence.**
- **verified (press release, not the full paper)** Abi-Esber, Gino and colleagues, Journal of Personality and Social Psychology, 2022. In a pilot, only 2.6% of participants told a survey-taker about a visible smudge on the survey-taker's face. Five experiments with 1,984 participants then measured how much people in a position to give feedback thought the other person wanted it, against how much receivers said they wanted it. Givers underestimated every time, and the gap was larger the more consequential the feedback. What was measured is stated desire and willingness in hypothetical, recalled and one paired speech-practice situation. It is not a measure of how often feedback is withheld in daily life. ([APA release via EurekAlert](https://www.eurekalert.org/news-releases/946947))
- **verified** Anonymous "tell me what you think of me" apps have repeatedly reached the top of the charts, which shows the appetite, and have repeatedly ended badly. Sarahah (Arabic for frankness, built for honest feedback to bosses) reached number 1 on the US App Store within weeks in 2017 and claimed over 300 million accounts. Apple and Google removed it in February 2018 after a petition about bullying, and the messaging service closed in 2021. ([Wikipedia: Sarahah](https://en.wikipedia.org/wiki/Sarahah)) Gas, which allowed only compliments, was the most downloaded iPhone app in October 2022, was bought by Discord in January 2023 and is now defunct. Its predecessor tbh was bought by Facebook in 2017 and closed in 2018 "owing to low usage". ([Wikipedia: Gas](https://en.wikipedia.org/wiki/Gas_(app)))
- **inference** The crowd version fails because the people giving the feedback are anonymous and some are cruel. A version in which software is the observer has no such problem and helps one person alone.

**What exists or was tried.**
- **Amazon Halo "Tone" (2020 to 2023).** A wristband microphone listened to the wearer through the day and reported "how they sound to others": positivity and energy, with words such as "calm, delighted, and warm". Amazon's own example was a father using it "to gut check that I am not taking any stress out on my family". **verified** ([About Amazon, 27 Aug 2020](https://www.aboutamazon.com/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing)) The second Halo band dropped the microphone in 2021. Amazon said "Many Halo Band members shared that Tone is one of their favorite features, informing how they interact with colleagues in the workplace, their children, and even their significant other." **verified** ([Android Central](https://www.androidcentral.com/halo-view-amazon-privacy-tone)) Amazon shut the whole Halo line on 31 July 2023 during company-wide cuts. **verified** ([Voicebot, 1 May 2023](https://voicebot.ai/2023/05/01/amazon-halo-no-more/)) I found no usage figures for Tone.
- **Poised and Yoodli.** Both coach speaking on video calls. Yoodli has moved to selling role-play training to companies. **reported** (search results only: [GeekWire 2026](https://geekwire.com/2026/yoodlis-next-act-ai-that-can-teach-workers-almost-any-job-skill/)). Neither hears conversations away from the computer. **inference**
- **Apple deliberately leaves this out.** Siri Recap condenses a conversation before summarising and "Content suggestive of conversation tone, non-essential language, filler words and redundancies is removed". It does not say who spoke. **verified** ([Apple Support](https://support.apple.com/en-ie/148354))
- **Nirva (new).** A pendant from two former Meta Reality Labs staff that "only focuses on listening to your own speech", filters out other voices, keeps no audio, and shows "insights around their emotions, communication style, and ways they can improve". It raised $33 million in total, was to take orders in November 2026 and ship to early users by the end of the year at $249. **verified** ([TechCrunch, 22 Oct 2026](https://techcrunch.com/2026/10/22/nirva-raises-33m-for-a-pendant-that-only-listens-to-you/)) I found no reviews from users yet.

**Why unmet.** The technology was not ready: Halo could judge only pitch and tempo, not what was said, and experts doubted the labels (**reported**, headline of [South China Morning Post](https://www.scmp.com/lifestyle/gadgets/article/3099589/can-amazon-halo-can-tell-your-emotions-your-tone-voice-experts)). There is also a good reason for caution: listening to other people, and telling a person things they may not want to hear.

**What changed.** Software can now separate the wearer's voice from others on the device, understand the words and the turn-taking, and say something specific ("you asked no questions in forty minutes") in place of a mood score. **inference**, supported by the Nirva and Apple descriptions above.

**Group guess.** Tried but failed. **Best argument against:** a funded start-up is shipping exactly this as I write, and the largest company to try it gave up.

### Need 2. To be caught in the act, privately, at the moment you start doing the thing you resolved not to do

**The need.** A person decides not to shout at the children, not to interrupt, not to talk over a quiet colleague. In the moment they do not notice they are doing it. The human answer is a spouse's kick under the table or an aide's cough. In disability practice it is a cue: people with Parkinson's disease and autistic children are given loudness meters (**inference**, background knowledge; not searched).

**Evidence.**
- **verified** Amazon presented Tone's value in exactly these terms: not taking stress out on one's family, and "it takes a burden off my wife, as she doesn't have to be the one to tell me". ([About Amazon](https://www.aboutamazon.com/devices/a-new-tool-to-help-you-understand-and-improve-your-social-wellbeing))
- **verified** A US App Store app, "I'm Not Yelling You're Yelling", released 1 April 2026, "gently lets you know when your voice begins to rise". It has 3 ratings. A second, "CalmParent Coach: Stop Yelling" (December 2025), has no ratings and is a button the parent must press, not a detector. (Apple iTunes lookup, 25 December 2026)
- I did not find, in the time available, a survey of how many people want this. That is a gap.

**What exists or was tried.** Halo Tone had a live mode (**verified** that Amazon mentions "Live Mode for Tone in the Halo app", [Android Central](https://www.androidcentral.com/halo-view-amazon-privacy-tone)). Poised gives live cues on video calls only (**reported**). The one in-person app above is eight months old with almost no use.

**Why unmet.** It needs a microphone that is always listening to the wearer and a signal nobody else notices (a tap on the wrist). Both are now ordinary on watches. **inference**

**Group guess.** Tried but failed, on thin evidence. **Best argument against:** I have no number for demand; a watch that buzzes when you raise your voice may simply be annoying, and volume is a crude proxy for what matters.

### Need 3. To have someone on the line while walking or riding home alone

**The need.** Women, and many men, feel unsafe travelling alone at night. The workaround, used for generations in its older form (a chaperone, walking in pairs) and now by phone, is to call someone or pretend to.

**Evidence.**
- **verified** In a Pollfish survey of 1,000 US women who use ride-hailing (April 2026, paid for by a group that recruits plaintiffs for lawsuits against ride-hailing firms, so read with care), 72.3% "use fake phone calls or deceptive texting as a safety tactic when riding alone at night", and 43.6% of Gen Z women said they do it on every ride. The report's own line: "The company provides the app. The woman provides the workaround." ([Stacker, 26 May 2026](https://stacker.com/stories/social-issues/survey-finds-3-5-women-have-felt-unsafe-rideshare-most-using-fake-phone-calls))
- **verified** In a 2025 US survey paid for by a maker of safety devices, 67% of women named walking alone at night as their main safety fear, 70% text or call friends or family to say where they are, and 38% take precautions every day. Sample size not given in the article. ([Security Today, 19 Aug 2025](https://securitytoday.com/Articles/2025/08/19/Walking-Alone-at-Night-is-the-Greatest-Safety-Fear-of-Women-Nationwide.aspx))
- Round one already holds the world figure: women and girls in 22 countries are more likely to feel unsafe walking alone at night (N003).

**What exists or was tried.**
- bSafe (on the App Store since September 2011): a personal safety app whose listing says "millions of downloads". 208 ratings on the US App Store after fifteen years, last updated January 2025. **verified** (iTunes lookup) That it offers a fake call and a follow-me feature is **reported** (search results and background knowledge).
- Companion (University of Michigan students, in the news in 2015 and 2016): a friend watches your walk on a map. **reported** (search results: [Google Cloud blog, 2016](https://cloud.googleblog.com/2016/04/never-walk-home-alone-again-with-Companion-app-and-Google-Maps.html)); I could not establish how it ended.
- New small apps that place an artificial "boyfriend call": Comforto (October 2025, 1 rating), Safe-Talk (March 2025, none). SafelyHome (2023) has none. **verified** (iTunes lookup)
- Apple Check In and location sharing tell someone if you do not arrive. They do not talk. **inference** (background knowledge)

**Why unmet.** Until about 2025 a synthetic voice could not hold a natural, interruptible conversation, so the fake call was a recording that fooled nobody. **inference** There is also a reason for caution: a voice does not stop an attacker, and a product that implies safety carries liability.

**What changed.** Real-time voice models that converse naturally, know where the phone is, and could raise an alarm on a code word or on silence. **inference**

**Group guess.** Tried but failed (small for fifteen years). **Best argument against:** bSafe's fifteen years of low use is the "exists with little use" warning from round one; the free workaround (a real friend, or pretending) may be good enough; both surveys were paid for by interested parties.

### Need 4. To have what you are paid and what you are charged checked for mistakes, without checking it yourself

**The need.** A household with a steward had every bill and wage checked. Everyone else assumes the payslip, the till receipt and the tradesman's invoice are right.

**Evidence.**
- **verified** Remote's survey of 1,006 UK workers (2024): 40% had a payroll mistake in the past 12 months. ([Startups.co.uk, 4 Sep 2024](https://startups.co.uk/news/pay-day-errors/))
- **verified** Reckon's survey of 1,000 Australians (April 2026): 26% check their payslip regularly; among casual workers 19%. 48.1% do not check because they trust the employer, 25.2% because they have never noticed a problem. Of those who found a mistake, 47% found a wrong pay amount and 31.1% missing overtime or penalty rates. Australia's Fair Work Ombudsman recovered over A$353 million in 2024-25. Reckon sells payroll software. ([Reckon](https://www.reckon.com/au/blog/payslip-error-report-reveals-millions-of-lost-wages-and-super/), [HRD Australia](https://www.hcamag.com/au/specialisation/payroll/most-australians-are-not-checking-their-payslips-report-finds/572809))
- **verified (summary page, not the PDF)** Citizens Advice, July 2026: 28% of people in Britain who hired a trader for work on their home in the last 18 months had a problem. ([Citizens Advice](https://www.citizensadvice.org.uk/wales/policy/publications/built-to-fail-how-the-home-repairs-market-is-failing-consumers/))
- **reported** Consumer Reports found more than 150 expired or misleading sale tags in 26 Kroger shops in 14 US states (2025; headline only, [Yahoo](https://www.yahoo.com/news/consumer-reports-visited-26-krogers-104700792.html)).

**What exists or was tried.** Payslip checkers exist and are almost unused. Check My Pay (US, 2020): 36 ratings. WageWatch (2025): 5. ResolvePay (2025), PayForge (2026), Salarix (2026), Check your PayCheck (2019): none. **verified** (iTunes lookup, 25 December 2026) PayslipIQ reads a photo of a UK or Irish payslip and explains each line (**verified**, [PayslipIQ](https://payslipiq.co.uk/ie/check)); fiche-paie.fr does the same in France (**verified** that the page exists; I could read little of it). Any general chatbot will read a payslip if asked. OpenAI's own example for its always-on "dots" is checking a shop's price-match policy and asking for the refund (round one's notes).

**Why unmet.** A payslip can only be checked against the hours actually worked and the contract, which is a record the worker would have to keep. That is the round-one trap again. Bills and receipts need no such record, only access to them. **inference**

**What changed.** Agents that already have a person's email and bank feed could check every bill as it arrives without being asked. **inference**

**Group guess.** Tried but failed. **Best argument against:** seven years of payslip checkers with next to no use, people's stated reason for not checking is trust, and the big agents are the natural owners of this.

### Need 5. To have what was agreed out loud written down and confirmed before the two of you part

**The need.** "Get it in writing" is the oldest advice in dealing with builders, landlords, employers and friends who borrow money. People rarely do it, because writing it up on the spot is awkward and slow.

**Evidence.** Thin. The Citizens Advice figure in need 4 (28% with a problem) is the nearest. I did not find a survey of how many agreements are verbal only.

**What exists or was tried.** Lexigogo "proofs & agreements" (Belgium, on the App Store since 2018): 2 ratings. Handy Contracts (2025): 13. Trusta "Deal Receipts" (2026): none. **verified** (iTunes lookup) Siri Recap and Bee now produce a summary of any conversation, which could be sent to the other person. **inference**

**Group guess.** Tried but failed, and I would not stand behind it strongly: eight years of a dedicated app with two ratings is a sign of weak demand, and the 2026 recap features cover most of it.

### Need 6 (new evidence on N047). To be noticed quickly if something happens to you when you live alone

**New since round one.**
- **verified** A Chinese app, "死了么" (Sileme, "Are you dead?"), did one thing: a daily check-in, and an email to an emergency contact after two days of silence. In mid-January 2026 it topped Apple's paid chart in China for several days and its users grew 800-fold. It was taken off the store on 15 January without explanation, and returned in May 2026 renamed "在么在么" with large type for old people, a wristband, a physical button, about 10 million yuan of funding and a pilot with a district of Hangzhou. The report gives 125 million people living alone in China. ([UDN/CNA, 26 May 2026](https://udn.com/news/story/7333/9526912))
- **verified** At least eight copies appeared on the US App Store between January and April 2026 ("I'm Alive", "Still OK", "Corlo", "Alive", and others). The most used has 17 ratings. (iTunes lookup)
- **inference** The demand is proven and the young as well as the old have it. Every version found still needs a daily check-in, which is a small record the person must keep. A phone already knows whether it was picked up today. A version with no check-in at all is the obvious next step; I did not find one, but I searched only once and briefly (English and Japanese), so this is not a "never done" claim.

**Group guess.** Probably exists.

### Need 7 (new evidence on N089). To be told who this person is and what you last talked about

- **verified** Ambi (Mistlabs, Apple devices since October 2026) added "People" on 1 December 2026: it builds a profile of each person from conversations you authorise, and "If Ambi recognizes the person's voice during the conversation, it can surface relevant details then, too." ([The Next Web](https://thenextweb.com/news/ambi-ai-conversation-memory-speaker-recognition))
- **verified** JVCKenwood showed a camera earphone at CEATEC in October 2025 that whispers the name and company of a person you have met before when you say a trigger phrase such as "long time no see". A demonstration, not a product. ([Gizmodo Japan](https://www.gizmodo.jp/2025/10/jvckenwood_earphone_ceatec.html))
- **verified** Meta's "NameTag" face recognition is built into the Meta AI app and not switched on; Meta says "Nothing has shipped to consumers". EssilorLuxottica sold over seven million Meta glasses in 2025. ([The News, 6 Jun 2026](https://www.thenews.com.pk/latest/1404948-meta-quietly-adds-facial-recognition-nametag-to-smart-glasses-raising-privacy-concerns), [MacRumors, 13 Feb 2026](https://www.macrumors.com/2026/02/13/meta-facial-recognition-smart-glasses/))
- **verified** Apple chose the opposite: Siri Recap and Live Rewind "don't identify and attribute speakers". ([Apple Support](https://support.apple.com/en-ie/148354))

**Group guess.** Probably exists. N089's "names" half should not go forward as never done.

### Need 8. To have someone else do the bargaining

- **verified (university release, not the full paper)** Hunsaker, Zhang and Lee, Negotiation and Conflict Management Research: "Across five studies, we found that 95% of individuals choose not to negotiate up to 51% of the time"; participants needed savings of 21% to 36% of the price before negotiating seemed worth it; "Businesses can raise prices by 5% to 11%, and more than half of consumers will pay it." These are experiments on stated choices and willingness to pay, with Americans. ([EurekAlert](https://www.eurekalert.org/news-releases/1110732)) The trade press puts the car figure at about $1,100 paid to avoid haggling (**reported**, [Canadian Auto Dealer](https://canadianautodealer.ca/?p=77874)).
- **verified** as trade-press report: CarEdge's negotiating agent (launched July 2025) claims over 137,000 sessions and about $40 million saved, unaudited; 32% of its approaches got no reply from the dealer. ([Canadian Auto Dealer, 9 Sep 2026](https://canadianautodealer.ca/?p=77874))
- **verified** Dealers report buyers photographing the deal sheet and asking a chatbot in the showroom. ([AutoSuccess, 19 Jun 2026](https://www.autosuccessonline.com/ai-is-reshaping-automotive-negotiations/)) A widely shared story has a buyer saying he must "ask his ChatGPT" before signing (**reported**, headline of [Motor1](https://www.motor1.com/news/793756/volkswagen-customer-has-to-ask-chatgpt/)). **inference:** this is the old "I'll have to ask my wife" move with a new partner.

**Group guess.** Probably exists.

### Need 9. To catch what was just said without asking again

- **verified** In 48.5 hours of informal conversation among family and friends in 12 languages from 8 language families, someone asked for a repair ("huh?", "who?", "you mean X?") about once every 1.4 minutes. This measures how often people ask; it does not measure how often they wanted to and did not. (Dingemanse and others, PLOS ONE 2015, read through the page-fetch tool's stored copy: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759))
- **verified** Apple's Live Rewind (above) is this product. Earlier attempts: the Kapture wristband (2013) and the "Heard" iPhone app (2013), which kept the last minutes of audio (**reported**, search results only).

**Group guess.** Probably exists.

## Considered and not carried forward

- **The advance man.** Google Maps now does most of it (table above). I found no evidence on how many people avoid unfamiliar places for lack of it.
- **A coach for starting an overwhelming chore such as a messy room.** Small apps appeared in 2026 ("Clean Your Room: ADHD Cleaning", January 2026, 182 ratings; "Declutter: Home Organization", 67). **verified** (iTunes lookup) This belongs with N086.
- **Naming the noise a car or appliance makes.** Small apps exist (DriveVerse, 7 ratings; Car Fault Sound Guide, 7). **verified** (iTunes lookup) No evidence on need gathered. It may belong to the strand on work done with the hands.
- **Stopping yourself sending a message you will regret.** "Text Regret" (2025) has 7 ratings. **verified** Not researched further.
- **Finding the way inside hospitals and other large buildings.** Searched once; not read. Left for the graveyard strand.
- **Hearing speech in noise; captions for real life; a describer; a reader.** All shipped by the phone makers. Not researched further.

## What I could not find or open

- No history-of-service or anthropology source was read. The list of roles is my own.
- No survey of how many people want feedback on how they come across, or a private cue in the moment.
- Usage figures for Amazon Halo Tone, for Nirva, for Ambi and for Apple's Live Rewind.
- How the Companion walk-home app ended.
- Whether a check-in app with no check-in (using phone activity alone) exists.
- Pages that returned nothing or a robot check: the APA's own press release (I used the EurekAlert copy), Motor1 (twice), Android Authority's article on Meta's face-recognition code, The Ladders (forgetting names), the journal page for the Hunsaker paper, the New Statesman piece on Companion.
- The full text of Abi-Esber and others (2022) and of Hunsaker and others. I read the releases only.
- Reddit and Product Hunt were not tried. Google Play pages were not opened, so Android use is not counted.
- App Store rating counts are for the US store only and are a rough guide to use, not a measure of it.

## Search log

Web searches (English unless marked): what users asked Facebook M, Fin, Magic, Operator; Fin's shutdown; other-initiated repair in conversation; earbud or wearable replay of the last seconds; DoNotPay courtroom earpiece and live conversation coaching; Cluely 2026; Halo X glasses; Meta NameTag 2026; Poised and Yoodli; payslip errors and who checks; payslip checker apps; payslip checkers (German and French, one query); supermarket overcharging; Ayres and Siegelman car-price discrimination; buyers using AI in the showroom; preparatory information and anxiety; social stories and venue previews; Google Maps "know before you go"; first-visit anxiety; Amazon Halo Tone; wearables that give feedback on conversations; people withholding feedback; verbal agreements; Nirva and Above; AI voice for walking home; car-noise diagnosis apps; declutter coach apps; verbal-agreement apps; watch app that vibrates when you raise your voice; women faking phone calls; Sileme (Chinese); hospital wayfinding; negotiation avoidance; regretted messages and Mail Goggles; passive check-in apps (English and Japanese); recognising people by voice (English); name recall by voice (Japanese); forgetting names.

Apple iTunes lookup API: about 45 app ids, for rating counts and release dates.

Sources read are in [reading-log.md](../../reading-log.md).
