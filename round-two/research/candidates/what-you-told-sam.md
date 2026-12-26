# What You Told Sam

Deep search on one candidate. Notes by a research agent (Claude), 26 December 2026. Finished.

**The idea.** You say what has gone wrong for you. The app finds the time a friend was in the same trouble and shows you, word for word, what you wrote to them. No machine advice, only your own. Sister idea, "It Was Fine": when you are sure something will go badly, it finds the other times you wrote that you were sure, and what you wrote a week later.

Tags: **[V]** verified, I opened the source and saw it. **[R]** reported, someone else says so or I saw only a search listing or abstract. **[I]** inference, my own reasoning.

---

## The short answer

- **Verdict: never done, but only in a narrow form.** I found nothing that takes the real messages you sent to a real friend, picks the ones where you were helping, matches them to your trouble today, and shows them word for word. [I, from the searches below]
- **Each part has been done by somebody.** Own advice handed back in your own words: a small web app from 2022, no sign of use. The same theory, "give people back the support they gave a friend": a university experiment with 180 people, but a machine wrote the words. Talking to your past self from your real old chats: two tiny apps in 2026. The missing thing is the join.
- **A general assistant could probably do it today if asked.** ChatGPT (on a Mac), Claude (on a Mac) and, since about 15 December 2026, Gemini (on some US Android phones) can read old texts. Nobody I found has asked them for this. They do not offer it.
- **The weak point is the content, not the technology.** I read real texts. Honest help with a trouble is roughly one message in several hundred, and much of it reads "don't worry so much, you won't fail so easily".
- **"It Was Fine" is not new.** Worry Box (30 September 2026, 0 ratings) does it with typed-in worries, almost word for word. ChatGPT did it unasked for one writer in 2024.
- Scores: new 6, people would use it 3, can be built 5.

## Existing things

### Closest in purpose: your own advice, handed back

- **[V] Take Your Own Advice** (Ryan Williams, October 2022, 0 stars on GitHub; the site still loads). On a good day it asks you to write advice "to someone who may be struggling" with the opposite feeling. On a bad day it looks for "any relevant advice the user themself has previously submitted" and feeds it back "in your own words". If there is none, it shows a stranger's. *Differs:* you must write the advice into the app, to nobody in particular; it is matched by emotion tags. It is not what you told a real friend. No sign of use. https://github.com/Ryan-Williams-Dev/TakeYourOwnAdvice
- **[V] Self-clone chatbots, University of British Columbia, 2025** (research, see the evidence section). People first helped an invented friend. The machine then used their way of helping on their own problem. *Differs:* invented friend, machine-written words, minutes old.
- **[V] Morning Wisdom** (Matei Pavel and Daria Cupareanu, June 2025). You type lessons you have learned; it shows them as cards each morning. https://aiblewmymind.substack.com/p/be-your-own-guru-how-we-built-an
- **[V] solodox** (GitHub, 18 October 2026, 0 stars): only the sentence "Reverse Solomon's Paradox yourself". Nothing built.
- **[V] Yorisoi Note** (Japan, 23 August 2026, 0 ratings): cards in your own words for anxious moments, written beforehand.
- **[V] ReMind, Message Diary** (David Parker, 27 May 2026, 4 US ratings): you save good messages by hand, mostly ones you received. https://apps.apple.com/us/app/id6769179581

### Closest in machinery: your past self from your real messages

- **[V] Pratibmb** (Tapas Kar, April 2026, 3 stars, 0 comments on its launch post). Reads exports from WhatsApp, Facebook, Instagram, Gmail, iMessage, Telegram, X and Discord on your own computer. Finds messages by meaning. You pick a year and chat with "past you". *Differs:* the machine writes new sentences. It does not look for help you gave, and does not show the real message as the answer. https://dev.to/tapas_kar/i-built-an-app-that-lets-you-chat-with-your-past-self-using-your-real-messages-4bfl
- **[V] Past Me / Gecmisteki Ben** (Dogu Sahin, App Store 24 December 2026, two days old, 0 ratings). The same on iPhone, from exported WhatsApp chats, in a copy of your voice. Machine writes. https://apps.apple.com/tr/app/id6840213821
- **[V] ai-mikey** (Michael Romay, 2021, 1 star): GPT-2 trained on his own teenage AIM chats and LiveJournal. "Actually healing for me." https://github.com/mikeymasonic/ai-mikey
- **[V] Michelle Huang, 2022**: fed her childhood diaries to GPT-3 and talked to her younger self. Widely reported. An art experiment. https://uk.news.yahoo.com/woman-talks-past-self-trippy-084008072.html
- **[V] airic** (Show HN, 21 July 2023, 13 points): a model trained on 30,000 of his own texts. New sentences.
- **[V] Daymi** (Noah Yin, Y Combinator S25, 272 upvotes in August 2025): AI copy of you in iMessage. https://www.producthunt.com/posts/1005361
- **[V] COPYMIND** (June 2025, 1,273 US ratings): AI twin "from your real words"; machine writes. One of the few here with users.
- **[V] wechat-life-analyzer** (China, 20 June 2026, 2 stars), **wechat-digital-twin** (10 stars), **wechat-self-distill** (2 stars): turn your own WeChat into analysis or an imitation of you. Machine advice.
- **[V] Hue** (Rebecca Dai and a friend, posts in September and October 2025). Took in ten years of iMessages, journals, notes and WhatsApp, and brought up unasked "things you would not think to ask but actually care about", such as "A year ago on this day, you made a promise". Machine writes. No launched product found. https://www.lesswrong.com/posts/iuMmKEohp79hciXa3/building-a-different-kind-of-personal-intelligence

### Search in your messages

- **[V] ChatGPT's Apple Messages plugin** (20 August 2026, Mac only, needs Full Disk Access). You "must make a specific request"; it does not index everything. OpenAI's own suggestions are who you talk to most and what you forgot to answer. https://techcrunch.com/2026/08/20/chatgpt-can-now-send-texts-for-you-with-new-apple-messages-plugin/
- **[V] Gemini and Google Messages** (beta, week of 15 December 2026; US English; "unlocked Android 17+ flagship phone"). "Your message history becomes a corpus of information for Gemini to use." It promises "insights about you, your relationships, and people in your world". Examples are door codes, dinner dishes and addresses. First sync takes a few hours. https://9to5google.com/2026/12/18/gemini-integration-google-messages-android/
- **[V] Claude's "Read and Send iMessages" plugin** (Mac). Summaries. https://claude.com/connectors/read-and-send-imessages
- **[V] Siri AI, iOS 27** (MacStories review). Reads iMessage and mail to answer questions. "This is not meant to be proactive assistance (which Siri AI cannot do...)". The reviewer often found that a question with an answer in iMessage "couldn't be answered by Siri AI at all". https://www.macstories.net/stories/ios-and-ipados-27-review/6/
- **[V] WhatsApp Side Chat** (Meta, test with "a very small number of users", May 2026). Meta AI helps privately inside *one* open chat. https://wabetainfo.com/whatsapp-is-testing-a-private-side-chat-feature-with-meta-ai/ Status in December: not found.
- **[V] Meta's Muse in Instagram messages** (Black Friday 2026): sums up chats you missed, helps you buy. https://www.absolutegeeks.com/tech-news/metas-muse-ai-can-now-read-your-instagram-dms-for-you/
- **[V] LINE, "Talk/Album video"** (LY Corporation, Japan, prototype shown 28 August 2026, planned within the business year). Reads your chats for "what you worried about and how you supported each other" and makes a short keepsake video. **The only large company I found that says it will look for support inside old chats.** It makes a film for two people, not advice for you. https://www.lycorp.co.jp/ja/news/release/020773/
- **[V] WeChat** now lets you forward up to 100 messages at a time to Tencent's WorkBuddy AI. Examples: group digest, rumour check. https://www.woshipm.com/ai/6475726.html
- **[V] finereli/whatsapp-mcp** (18 October 2026, 431 stars), **lharries/whatsapp-mcp** (7,139 stars), 2,278 repositories for "whatsapp mcp", 271 for "imessage mcp", **pensieve** (1 star), **msgsearch** (0), **inbox-recall** (0): general search. Examples are a trip form, a link, a wifi password.
- **[V] Instinct** (Spear Street Technology, beta summer 2026, "millions of users" according to MacRumors): unasked help, but errands.
- **[R] Samsung Now Nudge / Now Brief**: only search listings seen, about plans and photos.
- **[V] Atlantic, November 2026**, "ChatGPT Analyzed 32,245 of My Text Messages": one friendship, judged by the machine. "There are moments where I think you are plainly the harder person to be friends with." Only the headline and lead opened (paywall). https://kottke.org/26/11/0050011-chatgpt-analyzed-32245-of-my-t
- **[V] S. Anand** exported his WhatsApp and asked Claude who deserved thanks. The reverse of this idea, and the kind of use people do find. https://www.s-anand.net/blog/people-skills-with-ai/

### Diaries that answer from your own entries

- **[V] Recollekt** (November 2026, 135 upvotes on Peerlist): "Months later the same thing comes up, and whatever helped last time is buried in an entry you'll never scroll back to." Answers from your entries, with dates, and opens the entry. "The AI only responds when you ask." https://peerlist.io/hi_manoj/project/recollekt-journal--reflect
- **[V] MiniiMe** (August 2025, 1 US rating): "Replies come only from what you actually wrote back then." https://apps.apple.com/us/app/miniime/id6751153315
- **[V] MeSoul** (Product Hunt, about 2025), **Himotoku** (Japan, 13 September 2026, 0 ratings): answers from your own diary.
- **[V] Rosebud** (3,433 US ratings): "Hey, this reminds me of something!" It recalls old entries in its own words. https://help.rosebud.app/ai-analysis/long-term-memory
- **[V] Mindsera** (288), **Reflection** (1,173): patterns and questions. **Day One**: AI prompts and summaries; users have asked to talk with all their entries and were told the team is "exploring". https://dayoneapp.com/guides/labs/ai-features/
- **[V] Reflct** (2026, 110 upvotes): a "random past entry" is only on the wish list. https://www.producthunt.com/products/reflct
- *All differ in the same way:* a diary you must keep, not what you said to a friend.

### For "It Was Fine"

- **[V] Worry Box: Anxiety Journal** (House of Peace GmbH, 30 September 2026, 0 ratings in six countries). "When you write down a new worry, the box shows you how your past worries on the same topic turned out - and a line you wrote yourself back then." No AI. **This is the sister idea, typed in.** https://apps.apple.com/us/app/worry-box-anxiety-journal/id6815776943
- **[V] ChatGPT as a diary, October 2024** (Justine Moore, a16z). She feared someone was upset with her. "It reminded me that I had expressed the same concern several weeks before (with the same person), and they were just busy." **Unasked. Two years ago.** https://a16z.com/export-your-brain-with-ai/
- **[V] Worry Watch** (2013, 352 US ratings, not updated since August 2022): write a worry, look back at the outcome. **Park It** (May 2026, 1 rating). The quick check listed about a dozen more.
- *Not found:* the version that works from old messages with nothing typed in.

### The pattern of use

Dozens of tiny apps, most with 0 to 4 ratings. The ones with users make something to laugh at or share: The Cringe: Chat Wrapped (1,176 US ratings in seven months, from WhatsApp exports). **People do export a chat when the prize is a game.** I found no case where they did it for their own old advice.

## Studies

### The nearest experiment

- **[V, method, results and discussion read] Shirvani and others 2025, "Talking to an AI Mirror"** (University of British Columbia, 180 people with mild troubles, recruited online, average age 42). It is built on the same idea. Everyone first helped "A Friend in Need", an invented friend with self-doubt. The machine then copied how they gave support and used it on their own problem, "allowing them to apply their own wisdom to their personal challenges". Compared with a plain counsellor chatbot (which happens to be called Sam). **Taken as a whole there was no significant difference between the groups.** Only the 53% who found the copy believable were more engaged than the comparison group, and that split was made afterwards. Motivation and acceptance: no clear difference. **Measured: how engaged people said they felt. Not distress, not what they did.** Two remarks matter. "I do give the best advice after all!" And, on why it failed for others: "it's obviously not me". Real old messages would not have that second problem [I]. https://arxiv.org/html/2509.06393v1
- **[V, parts read] Shirvani and others 2026**: interviews with 16 mental health professionals and 6 users. They warn that a copy of you may repeat "unhelpful patterns" and blur reflection and brooding. One drawn concept "recalls a similar past situation that turned out well". https://arxiv.org/pdf/2601.15465

### Rereading your own words

- **[V, read] Zhang and others 2014.** Four studies, 106, 48, 130 and 64 people who finished. People wrote down a recent conversation. A month later 58% **chose** to reread it over a two-minute video; only 28% had predicted they would. They remembered 42% of it, and had expected 73%. **That is behaviour, a choice.** So people do like meeting their own old words, and forget more than they think. It does not show that it helps with a trouble. (One author, F. Gino, has had other papers withdrawn; the page on this paper is at manycoauthors.org/gino/74.) https://dash.harvard.edu/server/api/core/bitstreams/95db6c00-d0bb-4994-80c3-96a58735203c/content
- **[V, comparison study read] Isaacs and others 2013, Echo.** 33 people, 28 days. Half wrote notes, half also reread old ones. Well-being scores rose in both. **Rereading added nothing measurable** (p = .48). Self-report. https://typeset.io/pdf/echoes-from-the-past-how-technology-mediated-reflection-162o2eqjut.pdf
- **[R, summary read] Trouche and others 2015.** People turned down close to 60% of their own earlier arguments when told a stranger wrote them. So we go easy on our own words when we know they are ours. That cuts both ways: old advice may land more softly, and be checked less. https://www.discovermagazine.com/the-selective-laziness-of-reasoning-9195
- **No study found of people rereading advice they once gave to a friend.** That is the exact claim, and it is untested.

### Wiser about others, and giving advice

- **[V, read in full] Grossmann and Kross 2014.** Three experiments. 104 students, 120 students, 469 US adults recruited online. People imagined that their own partner, or a friend's partner, had cheated (experiments 1 and 2) or a betrayal by a friend or relative (experiment 3). They then answered questions such as "How important is it for you to try to search for compromise?" on a 1 to 7 scale, and listed possible outcomes. Difference between self and friend: eta squared .25, .12, .05. **Measured: answers about an imagined case. Not what anyone did, and not whether the "wiser" answers helped.** Nobody wrote advice and nobody was shown their own. Thinking of yourself by name closed most or all of the gap in both later experiments, with no app.
- **[V, read in full] Lin, Zheng and Wang 2023, meta-analysis of the same effect.** Six papers, 20 samples. Average effect d = 0.317 (95% 0.209 to 0.424 in the results section; the abstract prints a wrong range). Working adults 0.209, students 0.432. Large samples 0.222, small samples 0.475. The self-rated scale gives 0.225. Publication bias not tested. **Measured: answers and self-ratings.** So for ordinary adults the "wiser about others" effect is small.
- **[V, read in full] Eskreis-Winkler, Fishbach and Duckworth 2018.** 2,274 people. Experiment 1: 318 pupils aged about 11 to 14. Those who wrote advice to a younger child once a week for three weeks spent 26.6 minutes a week on a voluntary vocabulary program over the next four weeks, against 23.3 for those who read a teacher's advice (d = 0.32). **That is behaviour.** Experiments 2 to 4: online adults said which activity left them feeling more motivated. **That is self-report.** The authors say giving advice helps with lack of motivation, not lack of information. **Nobody reread their advice.** They leave open whether a plain "reflection prompt could have had the same effect".
- **[V, read in full] Eskreis-Winkler, Milkman, Gromet and Duckworth 2019.** 1,982 pupils in seven US high schools. Eight minutes of giving advice raised school grades by about one point in 100 in that quarter (d = 0.12 and 0.10). In the next quarter the effect was no longer clear (p = .069 and .187). **Measured: grades from school records.** Again the act of *giving*. Nobody was shown old advice.
- **[V, read in full] Slater and others 2019, the nearest test of hearing your own advice back.** 58 healthy volunteers aged 18 to 32 in Barcelona. 29 explained a real problem of their own, swapped into the body of a virtual Sigmund Freud, answered themselves, swapped back and heard their own answer in a disguised voice. 29 talked to a Freud with fixed lines. One week later 86% against 48% said they were doing, feeling or thinking differently. **Discomfort from the problem fell in both groups, with no clear difference** (interval for the difference: -0.5 to 0.32). **Measured: what people said about themselves.** The advice was minutes old and made for the problem. It was not old advice written to somebody else.
- **[V, read in full] LaFreniere and Newman 2020 (for "It Was Fine").** 29 students who met the questionnaire criteria for generalised anxiety disorder, 26 of them women. For ten days they wrote down worries when a text message asked them (four times a day), reviewed all of them online **every night**, and marked outcomes over 30 days. They had been told to write only worries that could be tested within the month. Two raters counted. 91.4% did not come true. For 7 of 29 people none did. Of those that did come true, 30% turned out better than expected and 26% worse. People with more untrue worries had fewer symptoms at the end (a link inside one group, d about -0.3; the simple correlations were not significant at the usual level). **Measured: the person's own mark of what happened, and symptom questionnaires.** The authors say that if more worries come true, "treatment may be less powerful or even harmful". They also quote an older unpublished count of 67.9%, not 91%, when there was no prompting or nightly review. **A record was kept on purpose.** Old messages would be a different, biased sample.
- **[V, read; end of the discussion skimmed] Dore, Morris and others 2017 (Panoply).** 84 people on a site where strangers help each other rethink troubles, 82 on a writing site, three weeks. Those who helped others more reported more rethinking and less depression. A link inside one group, self-report. Nobody was shown their own old replies. https://scan.psych.columbia.edu/papers/Dore_et_al_2017_PersSoc.pdf
- **[R, abstract] Cheng and others 2026**, 1,168 people: the gap between self and others is clearer in Americans than in Chinese. https://doi.org/10.1002/pchj.70129
- **[R, abstract] arXiv 2512.08937**: 210 experts ranked advice from a language model above the top Reddit advice. A machine's fresh advice is a strong rival to your old text.

### Reassurance (for the worry form)

- **[V, read] Halldorsson and Salkovskis 2023, review.** Reassurance brings relief that "tends to be short-lived"; it is "at best only a temporary solution (and typically counter-productive)" because it stops people finding out for themselves. They also say the field is "under-researched" and rests mostly on theory and small studies. An early definition of reassurance is "repetitive provision of old information", which is close to what this app would do. https://doi.org/10.1016/j.jocrd.2023.100783
- **[V, abstract, method and discussion] Halldorsson and Salkovskis 2017.** 20 patients interviewed. All with OCD felt better after reassurance; half of those with health anxiety did not. https://pmc.ncbi.nlm.nih.gov/articles/PMC5504131

### Is there a need?

- **[V] CBS / Vanity Fair poll, November 2016:** Americans say "by more than a 2-to-1 margin" that they give more advice than they receive. Self-report. https://www.cbsnews.com/news/60-minutes-vanity-fair-poll-advice/
- **[R, abstract] Fingerman and others 2016:** 191 adults aged about 56, asked every day for a week. 87% gave advice to a grown child that week, 61% to a parent. So the stock is family as well as friends. Much of it is spoken. https://doi.org/10.1093/geront/gnv035
- **[V] A person on a health forum:** "how do you listen (or trick yourself into listening) to your own advice you give to others?" https://www.alike.health/posts/listen-to-own-advice-by-declan
- **What I did not find:** anyone asking for a tool like this, or anyone who went back to their old messages for their own advice and wrote about it. Searched in English in several wordings.

## Can the messages be read?

- **[V] WhatsApp, European rules.** Meta's own compliance report for 2026 says the tool it offers WhatsApp users under Article 6(9) (data portability) is "Request Account Information" and "Request Channel Report": account information, settings, and channel activity. It can now repeat automatically. **It does not offer the messages.** For Facebook and Instagram the export tool can send data straight to a third party. (Meta DMA Compliance Report 2026, points 112 to 117, https://ppc.land/content/files/2026/03/Non-confidential-Public-Summary-of-Meta-s-DMA-Compliance-Report--2026.pdf)
- **[V] The June 2026 order of the European Commission** makes Meta let rival assistants *be written to* on WhatsApp. It does not open old chats. (https://www.lawsociety.ie/gazette/top-stories/2026/june/metas-ai-rivals-must-have-whatsapp-access/)
- **[V] WhatsApp without export.** Since October 2026 a free hosted service (whatsapp.finereli.com, open source, 431 stars) links as a second device by QR code and lets Claude, ChatGPT or Grok search personal and group chats, and can turn voice notes into text. Limits the maker states: it uses an unofficial library that WhatsApp's terms discourage, an account could be restricted, "you get what WhatsApp sends" of old history, search is by exact words only. Commenters on Hacker News report bans with such tools. (https://github.com/finereli/whatsapp-mcp, https://news.ycombinator.com/item?id=50145715)
- **[V] Android text messages.** Google Play lets an app read SMS only if it is the default SMS, phone or assistant app, or fits a short list of exceptions (backup, spam blocking, syncing devices). "Search my old messages for my advice" is not on the list. (https://support.google.com/googleplay/android-developer/answer/10208820?hl=en)
- **[V] iMessage.** Only on a Mac, by reading its message file with Full Disk Access (ChatGPT's plugin, pensieve, msgsearch and many others do it).
- **[V] Android, new this month:** Gemini can read Google Messages (see above). Other apps still cannot, because of the Play rule.
- **[R] WhatsApp** lets the other person block chat export (Advanced Chat Privacy, April 2025).
- **Does it still help the same day if an export is needed?** Only if the export was done before. On a bad evening nobody will export chats [I]. So it has to be set up on a good day, which is one more reason people will not have it when they need it. One friend's chat takes a few taps and is the most that is reasonable to ask.
- **Consent.** The friend's trouble is in there too. Commenters on Hacker News object to such tools for this reason. If the app shows only your own sentences and stays on the device, most of the objection goes [I].

## How often would it find something?

**From published counts.** Rosenfeld and others 2016, 4.36 million WhatsApp messages of 92 people: under 4% have more than 20 words; men send about 33 a day, women about 50. That gives at most 490 to 730 long sent messages a year. [V for the counts, I for the sum] https://u.cs.biu.ac.il/~krauss/data/articles/whatsapp-16-3.pdf

**From reading real texts.** I took the public NUS corpus, 55,835 English texts up to 2015, mostly from Singapore, given by volunteers (so probably without the most private ones).
- 12% have more than 20 words. I drew 150 of these at random and read them. **About 3 or 4 were help or comfort for somebody's trouble**, so 2 to 3%.
- A search for advice wording ("you should", "don't worry", "don't stress" and so on, 12 words or more) hit 585 messages, 1.0%. I read 60. Between 4 and 10 were real help.
- Both ways it comes to **about 1 to 3 messages in every thousand**. [V for the counts; the reading is one person's judgement]
- With 12,000 to 18,000 sent messages a year, that is **roughly 12 to 50 a year**, or 60 to 250 in five years, spread over many troubles. [I]
- The quality is thin. "aiyo, dun worry so much lar! wont b so easy 2 fail wat. jus sleep well n concentrate on next paper lar..." The good ones exist: "But you should tell her some time. You cant possibly live this way always."

**So** a heavy texter who is the one friends turn to would often get a hit. An ordinary person would often get nothing, or one kind line. People who help by phone, in voice notes or face to face would get least. [I]

**How to test it on ten people, in a week, without building an app.** Ask ten people of different ages to export the one chat where they help most. Run it on their own computer. Each writes down three real troubles from the past year before seeing anything. For each trouble the search returns up to three of their own messages. Mix in, unlabelled, one random message of theirs and one fresh machine answer. Ask: does this fit, would you want it on the day, did you already know it. **Stop if fewer than 5 of 10 people get at least one fitting message, or if people prefer the machine answer more often than their own.** A week later ask what they still remember and whether they did anything.

## An ordinary day

(An invented example.)

It is a bad evening. Your sister has not answered for a week. You open the app and say so. It shows one card: 14 March 2024, to Sam. "She's not angry, she's ashamed. Send something small that doesn't need an answer." Below it, what Sam wrote nine days later: "she called." You read it twice. You close the app.

On most days you do not open it. Real troubles come a few times a month, not daily. On many of the bad days it would say: nothing here.

## How it could be built

1. **Where it can work now.** A Mac app that reads iMessage with permission; a phone app that takes a WhatsApp, Telegram or LINE export through the share button. Readers for eight kinds of export already exist as open source (Pratibmb, AGPL licence).
2. **Two searches, not one.** First, once, find the messages where you were helping, and name the trouble. Then match today's trouble against those names. Plain "similar text" search is weak here: in a 2026 study on counselling talks, it put the useful past case first only 17% of the time, and 50% after special training. https://aclanthology.org/2026.sigdial-1.20.pdf
3. **Show the real message, the date, and the friend's next words.** Never a summary. If nothing fits, say so.
4. **On the device.** Small models are enough (Pratibmb runs in 8 GB of memory).
5. **Do not show it** when the person writes about self-harm. Show help from people instead.

**What stands in the way:** no iPhone app may read iMessages; Google forbids it for others on Android; WhatsApp needs an export per chat or an unofficial link that can get the account closed; the first use costs effort before any reward; thin content.

## Why nobody has done it, and what is different now

Why not before: [I]
- Search by meaning over your own messages on your own computer became easy only about 2023 to 2025.
- The phone makers hold the messages and think of errands: codes, flights, dinners.
- People who build for feelings make a machine that talks. A tool that only hands back an old line looks too small to sell.
- It cannot be sold as a daily habit.

What is different now: ChatGPT on Mac (August 2026), Gemini on some Android phones (December 2026), and free WhatsApp links for Claude and ChatGPT (October 2026) made old chats readable to a machine. **The same change lets the big assistants do it the day they care to.** LINE's prototype shows that at least one company is already looking for "how you supported each other".

## The best argument against it

You already know what you would say. The whole value of the idea rests on the claim that seeing it written helps more than thinking it, and nobody has tested that. The nearest test, 180 people who got their own style of support back, found no overall gain. In another, rereading old notes added nothing to writing them. The "wiser about others" effect is small in working adults (d about 0.21) and goes away if you simply think of yourself by name. Therapists have used the free version for decades: "What would you say to a friend?" It takes no app, no export and no luck, and it answers *this* trouble, not one from 2024. Against that, the app offers a line such as "don't worry so much, it will be fine", when it finds anything. Anyone who wants the richer thing can ask ChatGPT on a Mac in one sentence, and will soon be able to on the phone. And old advice can be wrong, or sting: you told Sam to leave, Sam left, and Sam regrets it.

**What is left standing.** Being told by a machine is not the same as being caught by your own handwriting. The study's failures came from the copy not being believed; a real message cannot have that problem. People do choose their old words over a video, and forget more than half of them. That is a good reason to test it, not a reason to believe it.

## One candidate or two?

**One, and it is Sam.** The worry form exists (Worry Box), has been done unasked by ChatGPT, and has a real safety problem: a person who worries a lot would come back for relief again and again, which is the pattern the reassurance studies warn about. The one good study of worry outcomes worked because people kept a planned record of every worry and reviewed all of them, the ones that came true as well. Picking out only the ones that ended well would mislead. If it is built at all, it should show all endings and not be there on demand.

**The best part of the worry idea should move into Sam:** show what happened to the friend afterwards.

## The sharpest form nobody has

*One chat, the friend you help most. It finds the times you helped, word for word, and what your friend wrote back later. You see your own line and whether it worked.*

That adds the one thing you do not already know: how it turned out. I found no product, demo or study that does this. [I, from the searches]

## Where I looked

About 85 web searches (English, German, French, Spanish, Portuguese, Italian, Russian, Turkish, Hindi, Chinese, Japanese, Korean), about 90 sources opened.

Limited searches, each with several wordings:
- **Apple App Store search service:** about 75 searches in the US, UK, India, Germany, France, Spain, Italy, Brazil, Russia, Turkey, Japan, Korea and China; 971 apps collected and their descriptions searched for "own advice", "past self", "your messages" and similar. Some searches outside the US returned 0 or failed. That may be a limit of the service.
- **Google Play:** 3 web searches limited to play.google.com.
- **Chrome Web Store and Firefox add-ons:** 2 searches. WhatsApp summaries and reply writers; nothing on own advice.
- **Product Hunt:** 3 searches; 9 pages read (FromPast, Daymi, MeSoul, Myselves, Mirror, OLO, StillMe, Thyself, Reflct).
- **GitHub:** about 34 searches. **Hacker News:** about 19 searches.
- **Google Patents:** 7 direct searches (2 failed) and 5 web searches. Suggested replies, counselling bots, SoftBank's many filings on past messages; nothing on giving a person their own past advice.
- **PubMed, arXiv, OpenAlex.**

## Could not find or open

- The Atlantic article (paywall), devpost page for Memora, one Penn State file, the ANZCTR trial page, an Indie Hackers post ("I built an AI that doesn't give advice").
- The full text of Trouche 2015, Fingerman 2016 and Cheng 2026.
- Whether WhatsApp Side Chat is now open to everyone.
- I could not try ChatGPT, Gemini or Siri on real messages. That they would do it well if asked is a guess. It should be the first thing to try.
- No user reports for Take Your Own Advice, Pratibmb, Past Me or Worry Box.
