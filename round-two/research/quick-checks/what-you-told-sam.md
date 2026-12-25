# Quick check: "What You Told Sam" (does it already exist?)

Written by a research agent (Claude), 2026-12-25. My job was to prove that the idea exists. I did not study the need.

Each statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so, or I saw only a search result) or **inference** (my own reasoning).

**The idea.** You say what has gone wrong. The app finds the time a friend was in the same trouble and shows you, word for word, what you wrote to them. No machine advice. Sister idea "It Was Fine": it finds the times you wrote that you were sure it would go badly, and what you wrote a week later.

## The answer in short

- **I did not find the same thing.** No product, add-on, open-source project, patent or research prototype that I could open is built to hand a person their own past advice to friends. (**verified** for what I opened; **inference** that none exists.)
- **Close things exist, in three groups.** None has real use that I could see.
  1. General assistants that can now read your messages and would do it if you thought to ask: ChatGPT's Apple Messages plugin (Mac, August 2026), Siri AI (iOS 27.3), Gemini's Google Messages connector (22 December 2026).
  2. Small apps and open-source tools that let you ask questions of your own exported chats: Chatrix, Chat Explorer, knowledge-base, EgoVault, LifeOS, Selfie, TelegramRAG. Ratings: 0 or 1.
  3. "Talk to your past self" tools: Pratibmb, Geçmişteki Ben, MiniiMe. They write new sentences in your voice, or answer from a diary. Ratings: 0 or 1.
- **The sister idea "It Was Fine" is closer to taken.** At least five tiny apps do the typed-in version (Level Mind, DidntHappen, Worrycast, Pragma, Aftersky), with 0 to 2 ratings each. Level Mind's listing even says: "You've spiraled about texts 20 times. It was fine 19 times." None reads old messages. This is the pattern from lesson 4: several tiny apps, no users.
- **One research prototype is related.** In a 2019 VR study a person gave advice to a copy of themselves and then heard their own words played back. It is not from old messages.
- **How sure I am that the framed idea is not built:** about 7 or 8 in 10. The weak spots are patents (Google Patents refused me), the extension stores (pages refused), Chinese mini-programs, and that I could not try the assistants by hand.

## The nearest things, one by one

Closeness is from 1 to 10. 10 means the same thing.

| Name | Kind | What it does | Closeness | How it differs | Use |
|---|---|---|---|---|---|
| ChatGPT Apple Messages plugin | feature of a large product | Reads, searches and summarises iMessage, SMS and RCS on a Mac when asked. | 5 | You must think to ask for your own advice. The machine writes the answer. Mac desktop app only. | Not known |
| Siri AI personal context (iOS 27.3) | feature of a large product | Answers questions from your messages, mail and photographs. | 4 | Same: only when asked, and it answers one question. Not offered on iPhone in the EU. Signal is invisible to it (reported in the inventor's notes). | Not known |
| Gemini Google Messages connector | feature of a large product | Searches and summarises your texts. Beta, US English, flagship Android 17 phones. | 4 | Same. Google's own examples are door codes and party food. | Beta, 3 days old |
| Chatrix | product | Imports exports from LINE, WhatsApp, Telegram, KakaoTalk and others. "Ask Chatrix" answers questions about your chats with links to the messages. | 4 | A general archive. Nothing about advice or trouble. | 0 ratings (Japan store), released 16 Nov 2026 |
| Chat Explorer | product | Search old chats by meaning. | 4 | You must know what to look for. | 1 rating, released 15 May 2026 |
| knowledge-base (gabrielkagan) | open source | Command line: `kb ask "what did I say about quitting my job in 2023"` over iMessage, WhatsApp and mail. | 4 | A tool for programmers. The model writes the answer and cites dates. | 0 stars, created 3 May 2026 |
| Level Mind | product (sister idea) | You log each spiral by hand. It then says "You've spiraled about texts 20 times. It was fine 19 times." | 5 for "It Was Fine", 2 for "What You Told Sam" | Needs the worry typed in first. Does not read messages. | 0 ratings, released 17 Jan 2026 |
| Pratibmb | open source | Imports eight kinds of chat history. You talk to "yourself in 2015". | 3 | It writes new sentences in your voice. For looking back, not for a moment of need. | Not known |
| Geçmişteki Ben ("Past Me") | product | Same idea as an iPhone app, from WhatsApp exports, with your cloned voice. | 3 | New sentences, not your real words. | 0 ratings, released 24 Dec 2026 |
| MiniiMe: Talk to Past You | product | A journal. "Replies come only from what you actually wrote back then, in your own voice." | 3 | Works on what you wrote in the app, not on messages to friends. | 1 rating, released 20 Aug 2025 |
| Message Diary - ReMind | product | You save by hand the messages that helped you. | 3 | By hand, and mostly other people's words to you. | 4 ratings, released 27 May 2026 |
| VR self-conversation (Slater and others, 2019) | research prototype | You explain your trouble, swap into another body, hear yourself, advise yourself, swap back and hear the advice. | 3 | The advice is made in the session. Not from old messages to friends. Needs a VR lab. | 58 people in the study |
| Solodox | open source | README says only "Reverse Solomon's Paradox yourself." | not known | I could not see the code. | 0 stars, created 18 Oct 2026 |
| MindTailor | research prototype | Writes emotional support from a person's own Reddit post history. | 2 | Machine advice, the opposite of this idea. | 798 posts in the data set |
| WeChat "Xiaowei" and WorkBuddy | feature of a large product | Summarises recent chat when asked. | 2 | Reads recent messages only. WeChat lets you pass on 100 messages at a time. | Small test |

### Notes on each, with marks

- **verified** ChatGPT Apple Messages plugin. Proton's article says OpenAI launched it in August 2026. It "lets ChatGPT read, search, summarize, draft, and send messages from a Mac". It is in ChatGPT Work and Codex in the desktop app on Apple silicon Macs. OpenAI's own page: not opened. ([Proton](https://proton.me/blog/chatgpt-apple-messages)) **inference** A person with this could type "find advice I gave friends in a mess like mine and quote it word for word" and probably get it. I found nobody who wrote that they did.
- **verified** Siri AI. Apple says it "draws on personal context understanding to help users find what they need in the moment across their messages, emails, photos, and more". None of Apple's ten examples is about advice. ([Apple](https://www.apple.com/newsroom/2026/12/things-to-try-with-siri-ai/))
- **verified** Gemini connector. It can "search and summarize your conversations". Example prompts: party food, a door code, a vet appointment, an address. ([9to5Google](https://9to5google.com/2026/12/22/gemini-integration-google-mes))
- **verified** WhatsApp Side Chat. Meta AI answers about one conversation, the one you are in. It is with "a very small number of users". ([WABetaInfo](https://wabetainfo.com/whatsapp-is-testing-a-private-side-chat-feature-with-meta-ai/)) Not a search across all your chats.
- **verified** WeChat. A WeChat employee said the assistant Xiaowei reads "the most recent chat messages" from the phone only when you ask in a chat, and keeps nothing. It is in a small test. ([Cailianshe, 15 Sep 2026](https://m.cls.cn/detail/2483522)) **verified** A writer says WeChat's new "forward to other apps" door passes at most 100 messages at a time, and that open-source WeChat exporters were taken down early in 2026 after Tencent complained (the take-down is **reported**). ([woshipm, 10 Oct 2026](https://www.woshipm.com/ai/6475726.html)) **inference** In China the idea is blocked at the first step: getting years of chat out.
- **verified** Chatrix, Chat Explorer, ReMind, MiniiMe, Geçmişteki Ben, Level Mind, DidntHappen, Worrycast, Pragma, Aftersky: I read each App Store description through Apple's search and lookup interface. Rating counts and dates are from there.
- **verified** Other chat-history apps I read that are further away: Talk Tsucho (Japan, shows what was said on this day in past years, 0 ratings), Shiyan (China, turns pasted chat into a diary, 1 rating), Re:vive (talk to a copy of someone else, 0 ratings), Dialogue (2021, 0 ratings, last updated August 2021), Ama, ChatMemories.
- **verified** Open source: EgoVault, LifeOS, Selfie (Vana), MiMessage, TelegramRAG, Fanad, knowledge-base, Pratibmb. I read each README or launch post. None mentions advice you gave. Star counts: not seen, because GitHub refused the repository pages. Search results gave 0 stars for knowledge-base and Solodox.
- **verified, abstract and parts of methods and results read, not the whole paper** Slater and others 2019 (Scientific Reports). 58 people, 29 who swapped bodies and talked with themselves and 29 who talked to a scripted Freud. The self-conversation group reported more change and help, one week later. It measured **what people said about themselves**, not what they did. ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6662659)) **inference** This is the nearest test I found of "hearing your own advice back". The next researcher should read it in full. The inventor wrote that no such study was found.
- **verified, abstract only** CyberSelf (arXiv 2608.07521): a VR copy of you with your voice, driven by a language model. Machine words, not your own. MindTailor (arXiv 2606.21930) and InnerPond (arXiv 2603.27563): abstracts only.
- **verified** One person's write-up of 1.2 million of his own messages (Drobinin, May 2026) is about how he treats friends. It never looks for his advice. The Atlantic piece "ChatGPT Analyzed 32,245 of My Text Messages" (November 2026) I saw only as a link post on Kottke: **reported**.

## The limited searches I ran

**Apple's search interface: 42 searches in 9 countries (US, GB, DE, FR, JP, KR, CN, BR, IN). 424 different listings came back.** I searched every description for phrases such as "advice you gave", "your own advice", "you told a friend", "your own messages", and the same in Japanese, Chinese, Korean, German and French. No description matched the idea.

- US: "your own advice", "advice you gave friends", "what would you tell a friend", "chat with past self messages", "search my old messages AI", "my own words advice", "past self advice", "reread old messages", "chat history search semantic", "advice from your past self", "your texts wisdom", "chat export AI memories advice", "whatsapp chat AI search memories", "imessage AI search", "talk to your past self", "ask your chats AI whatsapp telegram import", "own words back". Found: advice chatbots (Second Opinion 48,076 ratings, Daimon 109,028), MiniiMe, journals. Nothing that reads messages for advice.
- GB: "advice you gave a friend", "own advice messages". Advice chatbots only.
- DE: "eigener Rat Freund Nachrichten", "Chatverlauf durchsuchen KI", "was würdest du einem Freund raten", "WhatsApp Chat Analyse KI Erinnerungen". Party games or nothing. One more ("vergangenes Ich Chat") failed.
- FR: "mes propres conseils" (0), "analyse conversation WhatsApp IA souvenirs", "conseil à un ami". Chatbots and dream diaries.
- JP: "過去の自分 アドバイス" (0), "トーク履歴 検索 AI", "友達に言った言葉 自分", "LINE トーク 分析 思い出". About 20 apps that judge a couple's chemistry from a LINE export; Chatrix; Talk Tsucho.
- KR: "카톡 대화 분석 AI", "과거의 나 조언" (0), "내가 한 말 찾기", "대화 내보내기 추억 AI". About 20 KakaoTalk analysers, all about romance or statistics.
- CN: "聊天记录 分析 AI", "过去的自己 建议" (0), "微信聊天记录 搜索 回忆". Romance reply keyboards, diaries, Shiyan.
- BR: "meus próprios conselhos" (0), "conversas antigas WhatsApp IA" (found Geçmişteki Ben).
- IN: "apni salah dost" (0), "chat history AI search advice", "whatsapp chat memories AI". Chatbots and chat-to-poster apps.

**Google Play: 8 searches on the store's own search page, 82 listings read, plus 2 web searches with site:play.google.com.** Wordings: "your own advice from old messages", "chat with past self whatsapp", "search old chats AI advice friend", "whatsapp chat export AI ask questions memories", "talk to your past self AI from messages", "advice I gave my friends", "semantic search SMS messages AI", "chat history analyzer ask AI your chats". Found chat statistics apps, export viewers, AI friends. Nothing close.

**GitHub: 19 searches through the search interface, plus 1 web search with site:github.com.** Wordings included "own advice messages friend", "past self chat history advice", "whatsapp export my own advice", "imessage rag advice I gave", "solomon paradox", "chat with past self messages", "take your own advice", and the phrases "advice you gave", "your own advice", "advice I gave" inside READMEs. Found Solodox, knowledge-base, WhatsApp-Chat-RAG, and through the web search EgoVault, LifeOS, Selfie, MiMessage, TelegramRAG, Fanad. The README phrase "advice you gave" turned up only in tools about AI coding assistants (Mora, Lethe).

**Hacker News: 16 searches.** All posts: "own advice old messages", "advice I gave friends messages", "chat with past self messages", "solomon's paradox app", "my own advice app", "imessage history LLM advice", "whatsapp export past self", "20 years of messages AI", "search my texts what I told". Show HN since January 2025: "past self messages", "my own advice", "chat with yourself whatsapp", "imessage search", "whatsapp export AI", "advice friends messages", "your own words". Nothing close. One person asked in November 2026 how to make his own archive bring back old conversations that match by pattern and not by words; that is a private set-up, not a product.

**Chrome Web Store and Firefox add-ons: 2 web searches limited to the two stores.** Results were only add-ons that search your ChatGPT, Claude and Gemini history (ChatEngram, ChatAtlas, Searchable ChatGPT), and Chatfossil and Dabir, whose pages would not open. I did not find an add-on that reads WhatsApp Web or Messenger for your own advice.

**Product Hunt: 2 web searches with site:producthunt.com.** Results: MiniiMe, "dear past me", StillMe, Me.bot, Unsaid, Chat Insights, ChatBump. I opened none of the Product Hunt pages; I read MiniiMe on the App Store.

**Patents: 5 web searches.** Results were patents on suggested replies and on judging mood. None about showing a person their own earlier advice. Google Patents refused my direct request ("automated queries"). One hit, US 11,768,879 "Advice presentation system", I could not read: the PDF is a scan.

**Research: 3 web searches (arXiv, CHI wording, "Solomon's paradox" with chatbot).** Found the 2019 VR study, CyberSelf, MindTailor, InnerPond. None retrieves a person's own past advice from messages.

**Ordinary web searches in other languages: Japanese, Chinese (2), Korean, German, Russian, Spanish.** Chat analysers for couples, mood diaries, and news about assistants reading chats. Nothing close.

**Large assistants: 7 web searches, 5 pages read** (Apple, 9to5Google, Proton, WABetaInfo, Cailianshe).

In all: about 40 web searches, about 85 searches inside stores and sites (42 App Store, 8 Google Play, 19 GitHub, 16 Hacker News), and about 45 sources opened and logged.

## What I could not check

- I could not try ChatGPT, Siri AI or Gemini by hand, so "it would work if you asked" is inference.
- Google Patents refused. Patents are the weakest part of this check.
- Chrome Web Store and Firefox add-on pages would not open. I saw search results only.
- Product Hunt pages: not opened. Reddit: not tried, because it is known to refuse.
- GitHub refused individual repository pages, so I have no star counts except from search results. Solodox's code: not seen. The Python package chatself: its page refused.
- Boing Boing, Devpost ("Past Me"), 36Kr and Springer refused or failed.
- Chinese mini-programs and anything inside WeChat cannot be searched from outside.
- Samsung, Xiaomi, Huawei, Doubao, Alexa and Copilot: one search, nothing relevant came up, no pages opened.
- OpenAI's own page on the Apple Messages plugin: not opened. I rely on Proton's description.

## What this means for the candidate

- **inference** As framed, it looks not built. What makes it different from everything above: (a) the person does not have to know that the advice exists; (b) it matches a present trouble to a friend's past trouble, in other words; (c) it shows the person's own words and adds none.
- **inference** But the wall is thin. Since August 2026 a Mac user with ChatGPT can get nearly this with one sentence. Siri AI and Gemini are a step behind. A large assistant could add it as a prompt suggestion. A small maker would be selling a prompt plus a kind rule ("never add advice").
- **inference, from the rating counts** Every neighbour that asks people to bring in old chats has 0 to 4 ratings, except the couple-chemistry apps in Japan that the inventor found. By lesson 4 that is a sign of weak demand for "look into your old messages", not proof.
- **inference** The sister idea "It Was Fine" should be treated as "typed-in version exists five times with no users; the reading-old-messages version not found".
- For the next researcher: read Slater and others 2019 in full. It is the nearest evidence on hearing your own advice, and it measured self-report after one week in 58 people.
