# Trying to prove that "What You Told Sam" already exists

Work of a fresh agent acting as prosecutor. 26 December 2026. Finished, with one gap: the shared web search allowance ran out after my 17th web search (see "What I could not check"). Labels: **[V]** verified (I opened the source and saw it), **[R]** reported (someone else says so, or I saw only a search listing), **[I]** inference (my own reasoning).

The candidate: you say what has gone wrong, and the app finds the time a friend was in the same trouble and shows you, word for word, what you wrote to them. Sharpest form: one chat only, the times you helped, and what the friend wrote back later.

## Verdict

**Stands only in a narrower form.** [I]

- I found no product, demo, feature or study that takes real messages you sent to a real friend, picks out the ones where you were helping, and shows them when you have the same trouble. [V for the search, not proof that none exists]
- But the experience a person would have is already on sale. Two tiny apps from this autumn do "tell it your trouble, and it shows you your own old words, word for word": **Echo** and **Offscript**. Offscript even asks later how it turned out. They work from a diary, not from messages to a friend. The first notes have neither. [V]
- The twist "advice you gave a friend, handed back to you as your own words" also exists, with an invented friend: **Dear Alex** (November 2026) and Take Your Own Advice (2022). The first notes missed Dear Alex. [V]
- Real words from an imported WhatsApp chat, with nothing invented, exists too: **Relive** (November 2026). [V]
- **What is left as new is only the source**: sentences really sent to a real friend, picked out as help, with the friend's later reply as the outcome. That is a filter on a known engine. Any of these makers could add it. [I]
- **How sure I am that this narrow form is new: 5 out of 10.** My search on Google Play, patents, the extension stores and the open web was thinner than it should have been. [I]
- **The pattern from this round holds.** Echo 0 and 1 ratings, Offscript 0 and 1, Relive 0, MiniiMe 1, Past Me 0, Worry Box 0. Own words handed back is a crowded shelf that nobody visits. [V for the counts, I for the reading]

## 1. Ways to name this thing

| Who | Wording |
|---|---|
| Ordinary person | "take my own advice", "what would I tell a friend", "the advice I gave Sam", "practise what I preach", "what I said to her when she broke up", "be your own best friend", "my own words back to me", "how did I get through it last time" |
| Developer | "search over own sent messages", "advice extractor from chat export", "self-coach from iMessage history", "ask your past self", "resurface past letter by mood" |
| Researcher | "Solomon's paradox intervention", "self-distancing with own past support messages", "re-exposure to self-authored support", "self-compassion through support given to others" |
| Patent lawyer | "presenting to a user content previously authored by the user and directed to a second user in response to a determined emotional state", "retrieving historical communication of the user similar to a current situation" |
| Chinese | 安慰别人的话 送给自己, 劝别人 劝自己, 开导自己, 自己说过的话, 过去的自己 对话, 问问过去的自己, 原话 日记, 聊天记录 AI 分析 |
| Japanese | 友達にかけた言葉 自分に, 過去の自分 アドバイス, 友達に言うように 自分に, トーク履歴 AI 分析, 前回 どう乗り越えた |
| Korean | 친구에게 해준 말 나에게, 내가 해준 조언, 과거의 나와 대화, 내 기록에 묻기, 내가 쓴 말 일기, 카톡 대화 분석 AI |
| German | eigener Rat an Freunde, Rat an mich selbst, früheres Ich, eigene Worte |
| French | mes propres conseils, conseil à un ami soi-même, moi du passé |
| Spanish / Portuguese | mis propios consejos, yo del pasado / meus próprios conselhos, eu do passado |
| Also tried | Russian, Italian, Turkish, Indonesian, Hindi |

## 2. Limited searches run

| Where | What | Result |
|---|---|---|
| Apple's search interface, by script | about 243 calls in 18 countries (US, UK, Canada, Australia, India, China, Taiwan, Japan, Korea, Germany, France, Spain, Mexico, Brazil, Russia, Italy, Turkey, Indonesia). 3,186 different apps. Descriptions scanned by script for own words, past self, advice you gave, word for word and the like in nine languages (no Spanish or Russian patterns). Long phrases outside the US mostly returned 0; short ones worked. | **Found Echo, Offscript, Relive, The Grey Mirror.** Nothing the same [V] |
| Google Play search pages, by script | 46 wordings in 12 languages, 988 different apps, descriptions scanned with English, Japanese, Korean and Chinese patterns only | Nothing the same. Only analysers and diaries [V] |
| GitHub search interface | about 50 wordings (English, Chinese, Japanese, Korean) | **Found Dear Alex, Past Me Asks** and several "ask your chats" tools [V] |
| Hacker News search | 15 wordings | Nothing [V] |
| Chrome Web Store | 1 web search limited to the store | WhatsApp summaries and reply writers [R] |
| Product Hunt | 1 web search limited to the site | Nothing new [R] |
| Reddit | 1 web search limited to the site | Returned other sites. Nothing [R] |
| Google Patents | 4 direct searches and 1 web search | Off-topic results. No claims close enough to read. **Thin** [V] |
| arXiv, OpenAlex, PubMed | 10, 8 and 3 searches | Only the self-clone papers already known. arXiv's interface returned nothing for several phrases it should know, so this is weak evidence [V] |
| Open web | 17 web searches in all, in English, Chinese, Japanese and Korean, then the allowance ran out | Nothing the same [V] |

## 3. Near matches

Closeness is my own judgement, 1 to 10. [I]

| Name | Maker, date | What it does | How it differs | Use | Close |
|---|---|---|---|---|---|
| **Echo - Ask Your Past Self** (回声) [V] | One developer, China. China store 29 Aug 2026, US store 25 Oct 2026 | "How did I get through it last time?" It "answers you, and it shows the entries it quoted, word for word. Tap one to see exactly what you said back then." | Reads what you wrote to yourself, not to a friend. The machine writes a reply around the quotes. | 0 US ratings, 1 in China | 7 |
| **Offscript** [V] | Arctura Technologies, 25 Sept 2026, updated 23 Dec 2026 | Under a new entry it shows a similar old line, "always exactly the words I wrote", found on the phone. Asks some days later "how did it turn out?". Answers questions only with your own words. After a run of hard moments it stops bringing old entries up. | A diary, not messages to a friend. The outcome is your own, not Sam's. | 0 ratings in Korea, 1 in Japan | 7 |
| **Dear Alex** [V] | buzludeniz, open source, last change about 10 Nov 2026 | "Coach a fictional friend through a hard moment, then discover the advice was for you." Your advice returns in "your own original sentences" as a letter, is kept, and an old letter can be opened later, chosen by kind of trouble and mood. Built on Solomon's paradox. | The friend is invented and you type the advice for the app. No old messages. | 0 stars | 6 |
| **Take Your Own Advice** [V] | Ryan Williams, 2022 | You write advice to someone who is struggling. On a bad day it comes back "in your own words". | Typed in, to nobody real | 0 stars | 6 |
| **Gemini Notebook (was NotebookLM) with an exported chat** [V for the feature, I for this use] | Google, free | You upload any text and ask. It uses "direct quotes" from your sources, and shows "the full quoted text" of each. A WhatsApp export is a text file. So: upload the chat with Sam, ask "what did I tell Sam about this, and what did Sam say later?" | You must think of it and do it. Not tried by hand. A published recipe does the same with journals: "Get advice from your own journals, in your own words" (15 Oct 2026). | Large, but no sign anyone does this with chats | 6 |
| **imessage-rag, yaad, whatsapp-rag, WhatsApp Chat RAG** [V] | Open source, June to Oct 2026 | Ask a question of your real chats and get an answer with the messages it came from | Examples are restaurants, trips, villas. No help, no own advice. For technical people. | 0 to 1 stars. The older MiMessage has 169 | 6 |
| **Past Me Asks** [V] | Two people, hackathon entry, 15 Nov 2026 | "Ask Past Me": a dated timeline of your exact quotes that answer the question | Your own notes and voice memos on a home server | 2 stars | 5 |
| **Relive: Chat Memories** [V] | One developer, 16 Nov 2026 | Import a WhatsApp or Telegram chat. "Their real words: Relive never invents replies or imitates anyone." Random day, or on this day | Not matched to your trouble | 0 ratings | 5 |
| **The Grey Mirror** [V] | Wentropy Labs, 20 Aug 2026 | Reads a whole iMessage conversation on the iPhone. "Every answer points to the messages behind it." | Judges the relationship | 19 US ratings | 5 |
| **MiniiMe** [V] | 20 Aug 2025 | "Replies come only from what you actually wrote back then" | A diary you keep | 1 US rating | 5 |
| **Voxlog** [V] | One developer, Taiwan store, 6 Nov 2026 | Records all day. "Ask your past self": searches every word you said over months, with the source | So it would hold spoken advice too. Not aimed at it. | 0 ratings | 5 |
| **Self-clone chatbots** [V] | University of British Columbia, 2025 | See section 5 | Machine words | 180 people | 5 |
| **Anomee** (アノミィ) [V] | Japan, 23 June 2026 | Talk to "me from back then", built from your diary. It speaks first now and then. | Machine words, diary | 1 rating | 4 |
| **CyberSelf** [V, parts read] | Shandong University and others, July 2026 | Talk to a double of yourself in virtual reality | Machine words | Research | 3 |
| **Solomon Chat** [V] | Open source, Sept 2026 | A chat page where you write both sides, you and a wiser you | No old words | 0 stars | 3 |
| **BRB - Texts From Past You** [V] | 9 Sept 2026 | A note to yourself comes back months later | Random, not matched | 0 ratings | 3 |

Links: Echo https://apps.apple.com/us/app/echo-ask-your-past-self/id6805437358 | Offscript https://apps.apple.com/kr/app/id6791363943 | Dear Alex https://github.com/buzludeniz/dear-alex | Take Your Own Advice https://github.com/Ryan-Williams-Dev/TakeYourOwnAdvice | Gemini Notebook https://support.google.com/gemininotebook/answer/16179559 | recipe https://thesolocreators.com/prompts/get-advice-from-your-own-journals/ | imessage-rag https://github.com/sapochat/imessage-rag | yaad https://github.com/kiran-gajjela/yaad | MiMessage https://github.com/jonluca/mimessage | Past Me Asks https://github.com/merttoprak1/Past-Me-Ask-Skill-Ugreen-Hackathon | Relive https://apps.apple.com/us/app/relive-chat-memories/id6821738274 | Grey Mirror https://thegreymirror.com | MiniiMe https://apps.apple.com/us/app/id6751153315 | Voxlog https://apps.apple.com/tw/app/id6831190726 | Anomee https://apps.apple.com/jp/app/id6778260894 | CyberSelf https://arxiv.org/abs/2608.07521 | Solomon Chat https://github.com/WestB-DEV/Solomon-Chat | BRB https://apps.apple.com/us/app/id6806824683

## 4. Large companies, last six months

- **Kakao, Kanana Space** (shown 13 Oct 2026, closed test from December, inside a messenger with about 50 million users). It searches your chats. The demo reorders bottled water. [V] https://www.koreajoongangdaily.com/business/kakaos-new-ai-assistant-can-reorder-your-groceries-manage-schedules-from-chats/12917067
- **LINE, talk and album video** (prototype, 28 Aug 2026). I re-opened the release. The first notes quote it correctly: it reads "what you worried about and how you supported each other" to make a short film for the people in the chat. Planned within the business year. Still a prototype in what I read. [V]
- **Gemini and Google Messages** (Dec 2026), **ChatGPT and Apple Messages** (Aug 2026). I re-opened both articles. The first notes are right: they read old texts, and only when asked in ChatGPT's case. Nothing about own advice. [V]
- **WhatsApp**: a German site marked "written by AI" says in May 2026 that Meta AI can pull details out of old chats. I give it little weight. [R] https://borncity.com/news/whatsapp-wird-zur-suchmaschine-meta-baut-chat-archiv-mit-ki-aus/
- **Not checked by me**: Samsung, Microsoft, Amazon, ByteDance, Xiaomi, Huawei, Tencent. The web search allowance was gone.

## 5. Sources re-opened

**Shirvani and others 2025, "Talking to an AI Mirror"** (method and main results read, not every appendix) [V]
- The notes say: 180 people, one session, no overall difference from a plain counsellor chatbot, and a difference only among the 53% who believed the copy.
- The source says the same. 60 people per group. Engagement scores: 23.35 for the plain chatbot against 25.03 and 25.34 for believers. Without the split, "no significant differences". Motivation p = .261 and acceptance p = .060, even with the split.
- **What the notes leave out.** The copy was introduced as the person's **future self**, who had already got through the trouble. So part of the "it's obviously not me" problem comes from that story, and not only from machine words. And one thing people *did* was measured: time spent and words written were similar in all three groups.
- **Measured:** mostly what people said (engagement scales). It is not a test of seeing your own real old words.

**Zhang and others 2014, "The unexpected value of rediscovery"** (studies 3 and 4 read in full, the rest skimmed) [V]
- The notes say: people "**chose** to reread it over a two-minute video", 58%, and "people do like meeting their own old words".
- The source says 37 of 64 chose the old account. **That is not clearly more than half** (my own sum: p = 0.26). The paper only shows that 58% is more than the 28% who had predicted it. The same page says people "expressed **more** interest in the videos than in their conversations", and more curiosity too. The notes do not mention this.
- The 42% remembered is what people *said* they had remembered after reading it. It was not tested.
- What they reread was an account they wrote for the study. It was not a real message, and not advice.
- **Measured:** one real choice, and ratings. It supports "people underrate their old words". It does not support "people prefer their old words to a video". The notes' line "People do choose their old words over a video" should be softened.

**Slater and others 2019, own advice heard back in virtual reality** (method and results read in part) [V] According to PubMed, https://doi.org/10.1038/s41598-019-46877-3
- The notes say 58 people, 86% against 48% reported a change, discomfort fell in both groups. The source says the same. **Measured:** what people said.

## 6. A fact in the first notes that is out of date

The first notes say "no iPhone app may read iMessages" and "Nothing has changed for an ordinary iPhone app". **In practice that is no longer right.**
- iOS 26 (2025) gave Apple's Shortcuts app the actions "Find Message" and "Find Conversation" [V, Apple's own list, https://support.apple.com/en-gb/125148].
- Unbubble (2 Nov 2026, free, open source, **122 US ratings**) uses a shortcut that the person approves once to save one whole conversation on the iPhone, with no computer. The Grey Mirror reads a conversation the same way. [V for their pages; I did not try it on a phone]
- So the sharpest form, "one chat only, the friend you help most", can be built for iMessage on an iPhone. That makes the "can be built" score a little better than 5. It also makes it easy for others. [I]
- People do export chats: TextPort has 2,288 US ratings and MsgKeep 210. Their stated uses are court, backup and keeping. Not advice. [V for the counts and descriptions]

## 7. What an honest one-line claim would be

"Apps already hand you back your own old words when the same trouble returns, and almost nobody uses them. We found none that takes the words from what you told a friend, or shows what the friend said afterwards." [I]

## 8. Where the first search was thin

- App Store: it searched for "own advice" and "past self", and missed "word for word", "ask your past self" and "how did I get through it last time". That is where Echo and Offscript were. Echo came from China, Offscript showed in the Korean store.
- GitHub: it searched "Solomon's paradox" and found the empty *solodox*, but not Dear Alex, which says "self-distancing".
- It took the iPhone barrier as fixed.

## 9. What I could not check

- **Web search stopped after 17 searches** ("web search budget is used up", shared by all agents). I did not work around it. So these are thin: patents in every language, Espacenet and WIPO (not opened), Firefox and Edge add-ons (not searched), X, Xiaohongshu, WeChat mini-programs, the Huawei and Xiaomi stores, and web searches in German, French, Spanish, Portuguese, Hindi and Russian.
- I did not run any app. All descriptions are the makers' own words.
- I did not test ChatGPT, Gemini, Gemini Notebook or Siri on a real chat. That is still the first thing to try.
- GitHub gave no star counts when I asked for the two repositories by name. The counts are from its search results.
