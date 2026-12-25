# Quick check: Straight Answer

Written by a research agent (Claude), 2026-12-25. My job was to prove that this idea already exists. Marks: **verified** (I opened the source and saw it), **reported** (someone else says so, or I saw only a search result), **inference** (my own reasoning).

**The idea.** Before a talk with a doctor, garage, landlord or bank, you say the two or three things you need to know. Your phone listens and quietly tells you which one they did not actually answer, while you can still ask again.

## Verdict

**Close things exist but none is the same.** I did not find a product that an ordinary person can install which holds their own questions, listens to a talk in the room, and says which question the other person did not answer.

I found every part of it separately:

- The same mechanism, sold to lawyers since 2024 (Filevine Depo CoPilot).
- The same moment and the same user, with a manual tick instead of listening (AI Doctor Notes Recorder, 4 ratings).
- A live listener that tracks a list you gave it, on a wearable, but tracks whether *you* covered it (AgendaPilot 2.0 on Omi, 17 installs).
- Live coaches that suggest new questions in a doctor's visit (Hedy, VisitRecall, My Doctor Friend).

The gap that is left is narrow. It is one feature, not a new kind of product. **inference**

How sure: about 6.5 out of 10 that no consumer product states this feature today. Lower, perhaps 4 out of 10, that no general assistant will do it when asked (see "Large assistants").

## Near matches

| Name | What it does | Use | Closeness (10 = same) | How it differs |
|---|---|---|---|---|
| **Filevine Depo CoPilot** (2024, law firms) | The lawyer sets goals for a deposition. The software listens live and, every few minutes, marks each goal "accomplished" or "at risk", with the transcript lines as evidence. The press release says it can "detect evasive answers". **verified** ([product page](https://www.filevine.com/depo-copilot/), [press release](https://www.filevine.com/news/filevine-revolutionizes-depositions-with-depo-copilot-an-ai-powered-second-chair-for-litigation-attorneys), [LawNext](https://www.lawnext.com/?p=47692)) | Not found. Sold inside Filevine's legal software. | 7 | Same mechanism. Different person: a lawyer at a laptop in a deposition, paid for by a firm. Not something a patient or tenant can install. |
| **Hedy** (2024, version 3.20.0 of 17 Dec 2026) | Live coach with a medical session type. You can give it your goals as "session context". It shows suggestions such as questions to ask and "blind spots". **verified** ([listing](https://apps.apple.com/us/app/hedy-ai-meeting-coach-notes/id6502325255), [patient page](https://www.hedy.ai/patient-ai-tool/), [help](https://www.hedy.ai/help/automatic-suggestions/)) | 206 US ratings. Its listing claims 50,000+ users (its own claim). | 7 | Nowhere does it say it tracks whether your own questions were answered. Its example blind spot is about what *you* have not said. With your questions typed into the context it may well do this in practice; I could not test it. **inference** |
| **AgendaPilot 2.0** (app for the Omi wearable) | "Send your agenda before a call, and AgendaPilot tracks each item sequentially", nudges you live, then lists "what was covered, missed, and needs follow-up". **verified** on the [Omi marketplace listing](https://h.omi.me/apps/category/conversation-analysis) | 17 installs | 6 | Tracks whether you raised each item, not whether the other person answered. Needs an Omi pendant. For work calls. |
| **AI Doctor Notes Recorder** (Dreamlab Solutions, April 2026) | "Your open questions are on screen. Tick them off as the doctor answers." Also records the visit. **verified** ([listing](https://apps.apple.com/us/app/ai-doctor-notes-recorder/id6760372415)) | 4 ratings | 5 | You tick by hand. It does not listen for the answer. This is the "poster of your questions" from the Rogers and Norton study, on a phone. |
| **VisitRecall** (Upper Upland Ventures) | "As your doctor speaks, VisitRecall suggests the questions you should ask — right now, while you still can." **verified** by a fetch of its [listing](https://apps.apple.com/us/app/visitrecall/id6756154069) (a stored copy; the store's lookup service returned nothing for it in the US or UK, so it may have been withdrawn) | 3 ratings | 5 | Suggests new questions. Does not hold yours or judge answers. |
| **My Doctor Friend**, Visit Companion (January 2026) | "As your doctor talks, it suggests questions to ask in real time." **verified** ([listing](https://apps.apple.com/us/app/my-doctor-friend/id6751862897)) | 39 ratings | 5 | Same as VisitRecall. |
| **Meeting Intelligence: AI Notes** (February 2026) | During a recording you can type a question. "If it came up, you see the transcript's own lines... If it can't find it in what's been transcribed so far, it says so." Also shows "the question worth asking" on the lock screen. **verified** ([listing](https://apps.apple.com/us/app/meeting-intelligence-ai-notes/id6758681642)) | 4 ratings | 5 | You must ask each time. Built for work meetings. |
| **Hearo Care** (Denmark, Android) | Records a talk with the doctor, hospital or council. The summary includes "what is not settled yet" and short check questions "you can ask your doctor before you leave". **verified** ([Play listing](https://play.google.com/store/apps/details?id=dk.hearo.app)) | "0+" downloads shown | 4 | Works from the summary, not from your own questions. Not clearly live. |
| **Convinco**, and sales copilots in general | Listens to a sales call and prompts the seller with the qualifying question not yet covered. **verified** for Convinco from its maker's [article](https://dev.to/anatolii_lavryk_463472d03/how-convinco-helps-you-hit-every-meddpicc-qualifying-question-live-3jkm). A macOS sales coach on Hacker News (October 2026) keeps "unanswered questions" in its call memory. **verified** ([comment](https://news.ycombinator.com/item?id=49993614)) | Not found | 5 | Built for the seller. The inventor's point stands: these tools are sold to the side doing the selling. |
| **TalkPilot AI** (version 2.12, 21 Dec 2026) | One short line after the other person stops: what to say or ask. **verified** ([listing](https://apps.apple.com/us/app/id6763953639)) | 3 ratings | 4 | No list of your questions. No answered or not. |
| **Cue - Live Coach** (July 2026) | "Set your goal and talking points", live cues, tone meter. **verified** ([listing](https://apps.apple.com/us/app/cue-live-coach/id6777465080)) | 2 ratings | 4 | Talking points are things for you to say. |
| **Microsoft Copilot in Teams meetings** | Answers typed questions about the meeting live, for example "How did [a participant] respond to this proposal?" **verified** ([Microsoft Support](https://support.microsoft.com/en-us/office/use-copilot-in-microsoft-teams-meetings-0bf9dd3c-96f7-44e2-8bb8-790bedf066b1)) | Large | 4 | Online work meetings inside one organisation. On request only. |
| **Unanswered Question Finder** (Firefox add-on) | "Finds questions on a page that are never answered." **verified** from the add-on store's search answer (summary only) | 0 users | 2 | Text on a web page, not speech. Same as ThreadClear, which the inventor found. |
| GitHub: five small "did-they-answer" projects (August to December 2026) | Judge whether written replies by ministers and governments answer the question asked. **verified** from GitHub's search answer (descriptions only; I did not open the repositories) | 0 stars each | 2 | Written public replies, after the fact. |

Also read and not close: OLVA (2 ratings), Cluely (602), Proactor (241), Patient Talker (9), Patiently (4), Visit Digest (0), Medcorder (999 ratings since 2018), Kin (1,618), Asq (Chrome, no ratings), PrimeMe, AiCopal and Rootwise (Google Play, tiny), two Japanese visit recorders (9 and 19 ratings, last updated 2023) and one Korean one (10 ratings). All **verified** on their store listings. They record, summarise or suggest. None says it tracks whether your question was answered.

## The pattern from lesson 4

- The wider thing, "a live coach that listens to your talk", exists dozens of times for ordinary people, and use is small: TalkPilot 3 ratings, Cue 2, OLVA 2, VisitRecall 3, AI Doctor Notes 4, My Doctor Friend 39, Hedy 206. **verified** (rating counts from Apple's US store on 25 December 2026).
- The apps with real use only record and summarise after the talk: Kin 1,618 ratings, Medcorder 999, Echo 3,960. **verified**
- **inference:** Straight Answer would be one more feature in the small-use group. Its own feature was not found, but the group it belongs to has shown weak demand for two years. That is a warning even if the feature is new.

## Large assistants and phone makers

- **ChatGPT.** Since July 2026 its voice model lets users "ask ChatGPT to stay quiet and listen". **verified** in [Android Authority](https://www.androidauthority.com/openai-gpt-live-voice-model-3685616/). Since 18 December it also speaks first (from the project's own earlier notes; not re-checked by me). **inference:** a person could say "listen to my talk with the mechanic, I need to know A, B and C, tell me what was not answered". I found no page where OpenAI or a user describes doing this, and I could not test it. A feature request on OpenAI's forum for an "information intake" voice mode suggests it is not a built-in mode (**reported**, title seen in search results only).
- **Gemini Live.** Google's announcement of its largest upgrade is about doing tasks in your apps while you talk and after you hang up. **verified** ([Google blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/)). Nothing about listening to a talk between you and someone else.
- **Siri, Meta AI, Alexa, Copilot (consumer), Doubao, Samsung, Xiaomi, Huawei:** one English and one Chinese web search found no such feature announced. Pixel and Galaxy results were about the assistant making phone calls for you (**reported**, titles only). This check is thin.
- **Even Realities glasses:** "Conversate" with Prep Notes shows prompts, suggested answers and facts from documents you upload. **verified** in [T3](https://www.t3.com/tech/vr/even-realities-conversation-coaching-smart-glasses-update-0326); the maker's own page refused to load. Hedy now sends its suggestions to these glasses (**verified**, Hedy release notes).

## Limited searches I ran

**(a) Apple's search interface.** About 55 searches in 10 countries; 4 failed and 9 returned nothing. 930 different app descriptions were saved and scanned by keyword in English, German, French, Spanish, Portuguese, Japanese, Chinese and Korean (unanswered, did not answer, dodge, evasive, tick off, agenda, goal, and so on). I then read about 35 listings in full or in the matching part.
- US (27): did they answer my question; unanswered question conversation; conversation coach doctor questions; dodge detector; question dodge; real time conversation coach; live conversation copilot; doctor visit AI listen questions; doctor appointment recorder questions; negotiation live assistant; car repair mechanic AI advisor listen; questions to ask doctor AI; live meeting question tracker; evasion detector; AI listens conversation tells you what to ask; conversation agenda live checklist AI; patient advocate AI listen appointment; live call coach whisper; smart glasses conversation assistant; appointment companion AI listens; ask again unanswered; landlord conversation recorder AI; and failed ones.
- UK (3), Germany (4, German words), France (3, French), Japan (4, Japanese), Korea (3, Korean), China (5, Chinese, including 答非所问), India (2), Brazil (2, Portuguese), Spain (2, Spanish).
- Found: AI Doctor Notes Recorder, My Doctor Friend, Cue, OLVA, Meeting Intelligence and the rest of the table. The non-English stores returned few results (0 to 3 for most searches), so they are weak evidence.

**(b) Google Play.** One web search limited to play.google.com. Four listings opened (PrimeMe, Rootwise, AiCopal, Hearo Care). Weak: Play has no search interface I could call.

**(c) GitHub.** 16 searches through GitHub's own interface (unanswered questions live transcript; question evasion detection; dodge detector; non-answer detector; question dodging; did they answer; evasion realtime transcript; unanswered questions meeting; doctor appointment copilot; live interview evasion; answer tracker live transcription; and others) and one web search limited to github.com. Found: evasion classifiers for political interviews and earnings calls, the "did-they-answer" projects, several live call copilots. None for a live talk with your own questions.

**(d) Extension stores.** Two web searches limited to the Chrome Web Store and Firefox add-ons. Six searches through the Firefox add-on store's own interface (evasive; dodge question; unanswered questions; did they answer; conversation coach; debate fact check live). Found: Asq, Unanswered Question Finder, Checkwise (live debate fact check, 0 users), several interview copilots. Firefox listing pages refused to load.

**(e) Hacker News.** 16 searches (8 over everything, 8 over stories since July 2024) and one comment read. Found sales and interview copilots only.

**(f) Product Hunt.** One web search limited to producthunt.com. It returned live-answer tools (Cuesay, SubcueAI, QuietHint, Sayble, Cluinn). I did not open them; Product Hunt usually refuses.

**(g) Patents.** One search on Google Patents itself returned nothing, then Google blocked me. Two web searches for patents. One patent opened (IBM, US 7,818,179, 2004: alerts a speaker to their own speech habits; not relevant, **verified**). US 11,322,139 and 10,360,912 appeared again; the inventor has already described them. **The patent check is weak.**

**Ordinary web searches:** about 30, in English, German, French and Spanish (one combined), Japanese, Korean and Chinese.

## Could not check

- Whether ChatGPT, Gemini or Hedy does this when you simply tell it your questions first. I tested nothing by hand. This is the largest gap.
- Google Patents (blocked after one search), so no proper patent search. US 12,295,696 ("Passive assistive alerts using artificial intelligence assistants") and US 10,714,079 appeared in results and would not open.
- Product Hunt and Reddit pages. Firefox add-on pages. Even Realities' own page. Filevine's support article.
- Chinese mini-programs, Doubao's own features, and Korean and Japanese app stores beyond Apple's search.
- Research prototypes: I saw LlamaPIE (an in-ear proactive assistant, 2025), a survey of "overhearing" agents (2025), "Jarvis" (a proactive speech agent, October 2026) and an MIT Media Lab project on a wearable for critical thinking in search results only. I did not open them. **reported**
- Whether VisitRecall is still on sale.
- Recruiting tools (Evidenced, Metaview and others) that detect interview questions live: seen in results only. **reported**

## The sharpest form still uncovered

A phone app for one ordinary person, used in the room. You say two or three questions before the talk. The app judges by itself whether the other person's reply answered each one, and shows privately, while you are still there, "not answered: the total price". No product I found states this. What is covered already: the manual tick (AI Doctor Notes), the automatic judgement for lawyers (Depo CoPilot), agenda tracking on a wearable (AgendaPilot), and suggested questions (Hedy and others).

## My advice

It survived a quick attempt, so a hard search is fair. But go in knowing three things. The gap is one feature wide, and Hedy, Kin or AI Doctor Notes could close it in a release. A general assistant told to "stay quiet and listen" may already do it. And the group of apps it would join has almost no users.
