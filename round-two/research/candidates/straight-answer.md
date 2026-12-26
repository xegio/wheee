# Straight Answer: deep search

Written by a research agent (Claude), 25 and 26 December 2026. The first part (Hedy, ChatGPT, Abridge) comes from a run that was stopped on 25 December; the rest is from the full run on 26 December. Finished 26 December.

Marks: **verified** (I opened the source and saw it), **reported** (someone else says so, or I saw only a search result), **inference** (my own reasoning).

**The idea.** Before a talk with a doctor, garage, landlord or bank, you say the two or three things you need to know. Your phone listens and quietly tells you which one they did not actually answer, while you can still ask again.

**Sharpest form (from the quick check).** A phone app for one ordinary person, used in the room. The app judges by itself whether the other person's reply answered each question, and shows privately "not answered: the total price".

I did not repeat the quick check's searches (round-two/research/quick-checks/straight-answer.md). This file adds to it.

## In short

- The guess was "never done". It is wrong for the mechanism. Contio (July 2026) and Stand (Japan, November 2026) sell it to people at work. Cluinn (October 2026) speaks up when a question goes unanswered. Microsoft ships a shared version in Teams. Google has drawn the patient version.
- The exact form for an ordinary person in any talk was not found on sale. That is a gap in who it is sold to.
- The need is weaker than it sounds. On tape, doctors left 3 per cent of questions unanswered. The larger gap is questions never asked.
- Verdict: **exists with little use**. Scores: new 2, people would use it 3, can be built 6.

## The products found

### Hedy (nearest rival) read more closely

- **verified** Hedy's help page "Managing Custom Contexts" has a section "Notes: Context for One Conversation". Its worked example tells the user to write, before the meeting, "What I know", "What I want to discuss" and "**Open questions:** When will the photos be ready? Who will approve the final pages? ...". It then says: "Hedy reads your notes alongside the transcript, so they shape the automatic suggestions you get during the session". It adds: "the example does not guarantee a particular suggestion". ([page](https://www.hedy.ai/help/managing-custom-contexts/))
- **verified** So Hedy already holds your own open questions before a talk and uses them for live suggestions. It does not promise a list of "answered / not answered".
- **verified** Hedy's medical quick prompts have a goal called "Ask Questions": "You want to make sure you've asked all the important questions before your appointment ends." The prompts (follow-up care, treatment alternatives, prognosis) generate new questions. None checks your own list. ([page](https://www.hedy.ai/help/quick-prompts-medical-consultation/))
- **verified** Hedy Pro lets a user describe a "custom session type" in a sentence or two. Automatic suggestions then follow a built-in type. ([page](https://www.hedy.ai/help/custom-session-types/))
- **verified** Hedy's "Automatic Suggestions" page: suggestions appear when Hedy "identifies an opportunity for you to ask a strategic question". Free accounts get 30 minutes of them per session, Pro 120. ([page](https://hedy.ai/help/automatic-suggestions/))
- **inference** A Hedy user who types three questions into the session notes will probably get a nudge when one is left open. Hedy does not say so and I could not test it.

### ChatGPT in live voice mode

- **verified** OpenAI's help page for ChatGPT Voice (updated 24 December 2026) says: "Live is designed primarily for one-on-one conversation. It can handle background noise, but it is not yet optimized for conversations with multiple speakers. It may respond when people are speaking to one another instead of to ChatGPT." ([page](https://help.openai.com/en/articles/20001274-chatgpt-voice-mode-faq))
- **verified** Same page: "you can ask Live to wait until you are ready for a response, for example, 'Wait until I ask you to respond.' Long pauses, background speech, or other sounds may still cause Live to respond."
- **verified** Same page: a "Background conversations" setting keeps Voice going while the phone is locked.
- **inference** So the largest assistant can be told to listen, but its maker says it is not built for two other people talking and may speak out loud at the wrong moment. In a doctor's room that is a real fault.

### Abridge's app for patients

- **verified** Apple's lookup service returns nothing for the Abridge patient app (id 1446432189) in the US, UK, Canada or Australia on 25 December 2026. The app is gone from the store.
- **reported** Kin's guide quotes Abridge: it retired the patient app "so we can focus our energy on supporting clinicians". The app stopped on 18 August 2025; data was to be deleted on 30 January 2026. ([Kin's guide](https://www.meetkin.com/guides/doctor-visits/abridge-for-patients-alternatives); Kin is a competitor.)
- **verified** In August 2022 MedCity News wrote "About 20,000 patients use the app", launched 2020. ([article](https://medcitynews.com/2022/08/abridge-scores-12-5m-launches-ai-powered-medical-notetaking-tool-for-doctors/))
- It recorded and highlighted. It did not track questions.

### VisitRecall is closing: the nearest live helper for patients died in its first year

- **verified** VisitRecall's own site is headed "VisitRecall is closing". "The app will stop recording on September 30, 2026." Records can be fetched until 31 December 2026. "We're sorry we can't continue to support you." No reason given. ([site](https://visitrecall.com/)) The quick check had listed it as live. It was the app whose main promise was live questions "right now, while you still can". It had 3 ratings.
- **verified** By contrast Kin, which only takes notes and gives next steps, went from 1,228 US ratings (11 November 2026, its own guide) to 1,620 (26 December 2026, Apple). Kin builds a question agenda before the visit. Its listing and guide do not say it tracks the questions live. ([listing](https://apps.apple.com/us/app/id6756894542))

### Contio "Questions to Answer" (22 July 2026): the same mechanism, on sale

This is the first important find. The quick check missed it.

- **verified** Contio (a meeting app for Mac, Windows, iPhone and Android) launched a feature called "Questions to Answer" on 22 July 2026. You load your questions before the meeting. "Then, during the meeting, Contio listens and marks the questions it hears answers for, so you can see at a glance what's still open. Five minutes left and three still unanswered? You ask them, before you leave the room, not the next day." "The person across the table doesn't see the checklist." ([maker's post](https://contio.ai/blog/introducing-questions-to-answer))
- **verified** The help page gives four states: unanswered, "possibly answered" (set by Contio), "answered" (confirmed by you), skipped. "Contio flags what it's confident it heard and may not catch everything." No bot, no audio kept. ([help page](https://helpcenter.contio.ai/en/articles/16044873-questions-to-answer))
- **verified** It needs the Elite plan: 29 dollars per user a month, paid yearly. A new free account gets 21 days of Elite. ([pricing](https://contio.ai/pricing))
- **verified** The iPhone app (first released 17 August 2026, updated 24 December 2026) captures in-person talks. It has 2 US ratings. It says new accounts cannot be made in the app and it is "for members of an existing Contio workspace". Its listing does not mention Questions to Answer. ([listing](https://apps.apple.com/us/app/contio/id6761561035))
- **How it differs.** It is sold to financial advisers, benefits brokers and sales teams. The words on the page are "marks each question it hears you cover", so it does not claim to spot a dodge. It shows what is still open and does not speak up. But it is the candidate's core: your questions, live listening, automatic answered-or-not, private, before you leave the room.
- **inference** So the sharpest form in the quick check ("the app judges by itself whether each question was answered and shows it privately while you are still there") is no longer uncovered. Only "for an ordinary person, on a phone, with a doctor or a garage" and "says so when they dodge" are left.

### Google Research: a patient-held prototype that tracks your own questions during the visit (October 2026)

This is the second most important find. It takes the doctor half of the idea.

- **verified, read in full** "Beyond the Scribe" (Beth Israel Deaconess Medical Center with Google, medRxiv, October 2026, paid for by Google). It shows mock-up screens of a phone app held by the patient, the "AI Personal Health Assistant". Before the visit you tell it your questions. During the visit it records. I looked at Figure 2 myself: the screen is headed "Question tracking and quick answers", shows "My questions" as a list with tick boxes while "Recording...", and in the second screen two of the questions are ticked and dimmed while others stay open, with two questions added by the app. The text says it could "record the conversation, track information and questions". A patient in the study said: "the app can help check things off your list". ([paper](https://doi.org/10.64898/2026.10.15.26365669))
- **What it measured:** opinions, not use. 33 patients and 10 clinicians in four online groups (January 2026) saw mock-ups and a scripted visit and voted on what mattered. Using the tool during the visit came fourth of seven uses. Records over time came first, follow-up after the visit second.
- **verified, read in full (main text)** The sister study is a real trial of the first half: "A prospective randomized study of patient-centered AI for clinical visit preparation" (Google Research, arXiv, 30 October 2026). 802 US adults in the Google Health app, 866 conversations. The agent builds "a prioritized list of questions for their clinician". 73.8% against 57.0% said they felt prepared; 81.4% against 67.1% said they knew what to ask (self-report, 460 answered). In the follow-up after 14 days only 59 people had seen a clinician: 71.7% against 69.2% said they raised their topics. That is no real difference. ([paper](https://arxiv.org/abs/2610.41437))
- **inference** Google has tested the "say your questions" half with 802 people and has drawn the "track them while the doctor talks" half. It has not released the second half as far as I can find.

### Triangle Health: a consumer app that asks the doctor what is still unclear, before you leave (on sale now)

The third important find. The quick check missed it. It came out of an App Store search in India.

- **verified** Triangle Health (Triangle Health, Inc.; iPhone; first released 4 March 2026; updated 25 December 2026). Its listing says: "AT THE DOCTOR'S: Visit writes down your appointment as you and your doctor talk, with short notes as it goes. **Before you leave, tap "Talk to doctor" and Triangle asks your doctor up to three short questions about anything still unclear.**" "No audio is kept." A free plan includes a few recorded visits; 9 dollars a month after that. English, French, German, Italian, Spanish. 3 US ratings. ([listing](https://apps.apple.com/us/app/triangle-health/id6753730788))
- **How it differs.** The listing does not say that you load your own questions first. It works at the end, when you tap, and it speaks the questions itself. It is only for doctors.
- **inference** For the doctor's room this is the same job done another way: an ordinary person's phone listens, works out what was left open, and it gets asked while you are still there.

### A programmer specified the same thing three days ago and dropped it

- **verified by a fetch** GitHub issue 426 in the project "shaft", opened and closed on 23 December 2026: "Live meeting assistance: privately track unanswered agenda questions". It asks for a private checklist with "unanswered, partial, and answered states and timestamped evidence", tested with "seven questions and six answers". Closed as "not planned" because the owner prefers to work after the meeting ends. ([issue](https://github.com/dgrassi1984/shaft/issues/426))

### InterviewAssist, for the person asking the questions (updated November 2026)

- **verified** Its page for interviewers sells "Follow-up prompts: when an answer skips the metric, the owner, or the trade-off, the probing question is ready" and a "Coverage tracker: see which competencies have evidence and which still need a question before time runs out". The sample screen shows "Ownership (tick), Problem solving (tick), Stakeholders still open". ([page](https://interviewassist.ai/for-interviewers))
- **How it differs.** For recruiters on a computer. But this is "they did not really answer, ask again", live, on sale.

### Colibri (2022) and Balto: the older versions for sellers

- **verified** Colibri for Sales: "When a rep mentions an item from your checklist, Colibri hears it and automatically checks it off." It tracks what the seller says. ([page](https://colibri.ai/colibri-for-sales))
- **verified by a fetch** Colibri's Meeting Agendas of April 2022 were ticked by hand. ([post](https://medium.com/colibri-ai/new-in-colibri-meeting-agendas-8cc4327660ca))

### Hedy users have asked for it

- **verified** On Hedy's own feedback board, a user wrote on 28 September 2026 that he wants a coach that nudges him to "circle back to any unanswered questions". The post it sits under has 34 votes; the comment has 2 likes. So Hedy did not clearly do it then. ([post](https://feedback.hedy.bot/feature-requests/p/meeting-effectiveness-coach))
- **verified** Hedy 3.20 (17 December 2026) shows suggestions in Even G2 glasses and "checks whether a suggestion is still needed right now before showing it". ([changelog](https://feedback.hedy.bot/changelog))

### Other new neighbours

- **verified** Xaia Advocate (developed at Cedars-Sinai Medical Center): records the visit, and "cards appear during the visit with medical terms in plain language, key points to remember, and questions worth asking". It does not say it holds your own questions. ([page](https://xaia.health/advocate))
- **verified** My Health Companion (waiting list only): "surfaces smart questions as your doctor speaks". ([page](https://www.myhealthcompanion.health/))
- **verified** Linecheck (open source, macOS): a teleprompter for a talk that tells you afterwards "exactly which lines you delivered and which you skipped". Built for pharmacists. It tracks what you said. ([README](https://github.com/silverstein/linecheck))

## The need: what the studies measured

### Do doctors dodge the questions patients ask? Almost never (this measurement exists, and it hurts the idea)

The earlier notes said that no measure of this was found. There is one.

- **verified, read in full** Kravitz, Bell, Franz and others, "Characterizing patient requests and physician responses in office practice", Health Services Research, 2002. According to PubMed; [DOI](https://doi.org/10.1111/1475-6773.00088). Audio recordings of 131 real visits in Northern California (71 to internists in 1994, 60 to cardiologists in 1998). Two trained people listened to each tape and scored the answer to every question. A score of 0 meant "the patient's question dodged or ignored".
- **Result:** "Physicians fulfilled almost all patient requests for information." **3 per cent of the questions were not answered**, in both groups. About a third got a "terse" answer of one fact, a third a medium one, a third a full one. Patients asked 4.2 questions a visit on average.
- **What it measured:** behaviour, heard on tape. Agreement between the two coders on the answer score was only moderate (kappa 0.55).
- **inference** 4.2 questions times 3 per cent is about one dodged question in eight visits. An app that watches for dodges in a doctor's room would have nothing true to say in most visits.
- **verified, same study** For things patients asked the doctor to *do*, 8 per cent were passed over, "usually by the physician ignoring the request or changing the subject".
- **Limits:** 11 to 14 doctors, one region, 1994 and 1998, doctors knew they were recorded. A question counted as answered if it got one fact, so a poor answer could still score.

### The real gap is the question that is never asked

- **verified, read in full** Brown and others, Patient Education and Counseling, 2012 (30 cancer patients, 6 oncologists, audio recorded; 25 used the list). According to PubMed; [DOI](https://doi.org/10.1016/j.pec.2012.02.009). Patients circled the questions they wanted to ask on a paper list that they then carried into the room. For 15 of 33 questions, 60 per cent or more of those who wanted to ask did not ask. The doctor had seldom covered the matter unasked. Money and burden questions were the ones most often left. So the list was in their hand and they still did not ask. The authors think embarrassment and hope play a part (their guess).
- **verified (abstract)** Bell and others, Archives of Internal Medicine, 2001: 909 patients, 45 doctors: about 9 per cent left with at least one wish they had not voiced. [DOI](https://doi.org/10.1001/archinte.161.16.1977). Self-report after the visit.
- **verified (abstract)** Bell and others, JGIM, 2002: 11.6 per cent of 909 reported an unmet expectation. [DOI](https://doi.org/10.1046/j.1525-1497.2002.10319.x). Self-report.
- **verified (abstract)** Kravitz and others, Medical Care, 2002: four fifths of patients who made a request said all were met in full. [DOI](https://doi.org/10.1097/00005650-200201000-00006). Self-report.

- **verified, read in full** Heritage and others, JGIM, 2007 (20 US family doctors, 224 patients, visits filmed). Patients wrote down their concerns first. **None of the 105 patients with one concern left with it unmet. In ordinary visits, 37 per cent of patients with two or more concerns left with at least one never raised or dealt with.** When the doctor asked "Is there something else you want to address?", that fell to 9 per cent. "Anything else?" did not clearly work. Behaviour, seen on film. This is the best evidence for the need. It is also a fix that takes the doctor one sentence and no app. According to PubMed; [DOI](https://doi.org/10.1007/s11606-007-0279-0).
- **verified, read in full** Singh Ospina and others, JGIM, 2019: 112 recorded US visits. The doctor asked for the patient's concerns in 36 per cent of them, and in 67 per cent of those cut in after a median of 11 seconds. Behaviour, on tape. Uninterrupted patients took a median of 6 seconds, partly because many had nothing to add. It measures cutting in on the opening statement, not failing to answer questions. According to PubMed; [DOI](https://doi.org/10.1007/s11606-018-4540-5).
- **verified (abstract only; full text is behind a wall)** Marvel and others, JAMA, 1999: 264 visits, 29 doctors. Concerns asked for in 75 per cent, cut off after a mean of 23 seconds. Also about the opening statement. [DOI](https://doi.org/10.1001/jama.281.3.283).
- **verified, read in full** Kessels, 2003, is a short review, not a study. "40-80% of medical information provided by healthcare practitioners is forgotten immediately" rests on older sources it cites. It supports recorders and summaries, not this idea. According to PubMed; [DOI](https://doi.org/10.1258/jrsm.96.5.219).

## Can a machine tell, live, that a question was not answered?

### ATLAS (10 December 2026): a research prototype for exactly this, in the clinic

- **verified, main text read in full** Jang, Kim and others (Hongik University and KETI, South Korea; a workshop paper at NeurIPS 2026): "ATLAS: Agenda Tracking and Linking through Adaptive Selection for Streaming Clinical Dialogues". It follows a doctor's visit line by line, opens each concern and question, links it to the exact answer or says there is none, and marks each concern "unaddressed", "addressed" or "fully addressed". It grew from a 2025 feasibility study with people at the University of Pennsylvania. ([paper](https://arxiv.org/abs/2612.16521))
- It is meant for the clinician's side ("a documentation-support aid"), but says "an agenda tracker is most useful for protecting the patient's side".
- **Its results are sobering.** Data: 207 role-played visits, 11,478 utterances. Fed perfect inputs, it linked 78 per cent of patient questions to the right answer. Run from start to end it found only 193 of 403 concerns. "Reliable end-to-end agenda tracking is not yet established."
- **False alarms:** of 14 patient questions marked unanswered after four turns, **10 were answered later in the visit**. "A live system would alert on delayed answers as well as missed ones. The foreseeable harms are alert fatigue and over-reliance."
- **Missed dodges:** GPT-5.5 and Claude Opus 4.8 found the answer 97 per cent of the time when it was there. When the answer was cut out, they still picked some other line as the answer in 16 to 19 per cent of cases (doctors' questions).
- **How often are patients' questions left open?** In these role-plays, 14 of 197 (7 per cent) within four turns, about 4 of 197 (2 per cent) at the end (my subtraction). That agrees with the 3 per cent heard on real tapes by Kravitz.

### Evasive answers in general

- **verified, main text read in full** SemEval-2026 Task 6 (CLARITY): 41 teams on the leaderboard, 237 test questions from presidential interviews, typed text. Best score 0.89 (macro-F1) at sorting clear reply, ambivalent and clear non-reply; 0.68 at naming the kind of dodge. Plain prompting without examples was among the weakest methods. A guess counted as right if it matched *any* of the human labels, which flatters the scores. People agreed almost perfectly on clear reply against clear non-reply (0.97) but less when "ambivalent" was involved (0.65 to 0.71). ([paper](https://arxiv.org/abs/2603.14027))
- **reported (cited there from Bull 2003)** Politicians answer 39 to 46 per cent of interview questions directly. People who are not politicians answer 70 to 89 per cent.
- **inference: the arithmetic of rare events.** Suppose 3 in 100 questions are dodged, the app catches 80 per cent of them, and it wrongly flags 10 per cent of the answered ones. Then of every 12 alarms about 2.4 are true and 9.7 are false. In a doctor's room, four alarms in five would be wrong. Politicians dodge half the time, so the same machine would look good on television.

### In-ear prompting

- **verified, main text read** LlamaPIE (University of Washington, May 2025): a prototype that listens to a talk on a laptop and whispers one to three words. 15 people, set-piece talks. Right answers rose from 37 to 87 per cent. It was rated much less disruptive (2.4 of 5) than asking GPT-4o (4.7 of 5). It feeds you answers; it does not check whether the other person answered. ([paper](https://arxiv.org/abs/2505.04066))
- **inference** So quiet, well-timed prompting in a live talk works in a lab, on a small sample.

## More found on 26 December: products that do the core now

### Stand (numoment, Japan, 26 November 2026): it even tells "touched on" from "answered"

- **verified** Stand is a sales helper for Mac and Windows that works in online *and face-to-face* talks. You list what you need to find out. For each item you set what counts as done. The maker's example: if the customer says "around spring, maybe", the item stays "checking". Only "the end of March" turns it to "confirmed". A second AI checks the words it relied on, "to prevent wrong ticks". It also lists, during the talk, points "not yet fully answered". It says a patent is applied for (2026-264281). ([press release](https://prtimes.jp/main/html/rd/p/000000005.000124753.html), [Mac Fan](https://macfan.book.mynavi.jp/business/article/118531/))
- **How it differs.** Sold to whole companies on yearly contracts. On a computer. For the seller. No consumer version. No numbers of users found.
- **verified** The same company put a patient app in the Japanese App Store in August 2023: ミミカルテ (Mimikarte), which records a doctor's visit and explains the medical words. Its last update was 17 August 2023, four days after release. 9 ratings in Japan, average 3.6. ([listing](https://apps.apple.com/jp/app/id6451367877))
- **inference** The one company that has built both sides stopped updating the patient app and now sells the question check to sales teams. The page gives no reason.

### Cluinn (Toronto, on sale since about October 2026): speaks up when a question goes unanswered

- **verified** A Mac app for calls. "When a question goes unanswered, a Smart Card flags it and says how long ago it was asked." Pro plan 10 dollars a month paid yearly. ([home page](https://cluinn.com), [pricing](https://cluinn.com/pricing)) On Product Hunt: 97 votes, one review; the maker says it "flags a question nobody answered, while you can still answer it". ([page](https://www.producthunt.com/posts/cluinn))
- **verified** Its own help page lists the card types and none of the four usual ones is plainly "unanswered question". So the help page and the sales page do not quite match. ([help](https://www.cluinn.com/support/calls/smart-cards))
- **How it differs.** Calls on a Mac only. It watches all questions, not the three you came with. But an ordinary person can buy it.

### Microsoft Teams Facilitator: a large company ships the work version

- **verified** Facilitator reads the meeting agenda, "marks topics with checkmarks" as they are discussed, lists "open questions" live, and sends "proactive reminders in the meeting chat at the halfway point and before the meeting wraps up to recap decisions made and open questions". It can take notes of in-person meetings on a phone. It "does not require recording at all". It needs a paid Copilot licence. ([support page](https://support.microsoft.com/en-us/office/facilitator-in-microsoft-teams-meetings-37657f91-39b5-40eb-9421-45141e3ce9f6), [Microsoft post](https://techcommunity.microsoft.com/blog/microsoft365insiderblog/keep-meetings-focused-and-productive-with-facilitator-in-teams/4456029))
- **How it differs.** Shared with everyone in the meeting, not private. For workplaces. I did not see it said that the open-question reminder works for in-person notes on a phone.

### School meetings: ordinary people already buy live help here

US parents of disabled children face a team of school staff in a yearly "IEP" meeting. It is the one place outside medicine where I found live listeners for an ordinary person.

- **verified** SENTINEL-IEP (Sentinel Education Systems, South Dakota, 2026; laptop): listens to the meeting, writes it down, and flags "within seconds" a statement that may clash with federal law, "with the citation and a suggested question to ask". Audio stays on the laptop. It asks you to confirm your state's recording law before each session. It does not say it tracks your own questions. ([site](https://sentineliep.pages.dev/))
- **verified** Ready Binder (iPhone, June 2026, 0 US ratings): makes your question list from the school's draft, then "mark each question answered, agreed, declined, unclear, or needs follow-up" **by hand**, while it can also record the meeting. ([listing](https://apps.apple.com/us/app/id6768317296)) This is the candidate with the machine's judgement left out.
- **verified** My search turned up at least twelve more apps for these parents, nearly all from 2026, with 0 to 4 ratings each (IEP Hub 0, IEPProof 0, IEP Ally 0, IEPDesk 0, IEP Field Manual 0, The Jay Way 0, IEP Compass 4 and so on). Many makers, almost no users.

### Others checked

- **verified** MeetingGap AI: a waiting-list page from 2025. "Listens to your in-person meetings" and "spots unanswered questions ... in real-time". Never seen to launch. ([page](https://meetinggap.vercel.app))
- **verified** Asq (asqpro.ai, a Chrome add-on for calls): the maker "kept leaving important calls feeling like I failed myself". It suggests new questions; it does not check yours. ([site](https://asqpro.ai))
- **verified** Even Realities Conversate (glasses): you can load "notes and briefing materials"; it gives cues. It does not say it tracks your questions. ([page](https://evenrealities.com/conversate))
- **verified** Fireflies Live Assist, Meeting Intelligence (4 ratings), OLVA (2), TalkPilot (3), Shoulder Surf (2), XSpeak (2), QuietHint, Cuesay: live suggestions for work calls. None says it checks your own questions.
- **verified** Google "Conversation Capture" for the Pixel 11 was found in app code in August 2026 for "meetings and appointments". Notes and suggested actions afterwards. Google's launch page and its November 2026 update page do not mention it under that name. ([Android Authority](https://androidauthority.com/google-conversation-capture-3696029))
- **verified** Google Meet takes notes of in-person meetings since 13 August 2026: notes, not questions. ([Google](https://workspaceupdates.googleblog.com/2026/08/take-notes-with-me-for-in-person-meetings-is-now-available.html))
- **verified** Amazon's Bee Frontier and Bee Eclipse (October 2026): summaries and to-dos; audio is deleted after processing. No question check stated. ([Amazon](https://www.aboutamazon.com/news/devices/amazon-personal-ai-bee-frontier-bee-eclipse))
- **verified** VisitRecall is no longer in Apple's US store (lookup on 26 December returned nothing).

### How crowded and how empty

- I now hold 1,039 App Store descriptions from this search. Of about 28 apps for patients or these parents that record or organise a talk, about 21 have fewer than 10 ratings. Kin (1,620) and Medcorder (999) are the exceptions. Both take notes. **inference** People who want this buy the notes afterwards, not the nudge during.

## Would a general assistant do it when asked?

- **verified** OpenAI, on GPT-Live (July 2026): "If you ask it to stay quiet and listen, it will." ([OpenAI](https://openai.com/index/introducing-gpt-live)) A 9to5Mac writer asked it to break in after the tenth letter while he said the alphabet, "and it worked flawlessly".
- **verified** GPT-Live-1.2 (December 2026) is said to be better at following instructions on "when and how the model should come into the conversation", at telling who is talking, "and whether anyone is actually talking to ChatGPT". It is in ChatGPT for paying users; free users get a smaller version. ([9to5Mac](https://9to5mac.com/2026/12/18/chatgpt-voice-iphone-gpt-live-video/), [OpenAI, Swedish page](https://openai.com/sv-SE/index/introducing-gpt-live-1-2/))
- **verified** Against that, OpenAI's own help page of 24 December still says Live is "not yet optimized for conversations with multiple speakers" (above).
- **verified** Gemini Live's help page has nothing on listening to other people's talk. ([Google](https://support.google.com/gemini/answer/15274899?hl=en))
- **inference** Today: "Here are my three questions. Stay quiet. When I say thanks, tell me which was not answered." That one sentence, typed into ChatGPT, is most of the product. It may speak at a bad moment. I did not test it. Each release closes the gap.

## Need outside medicine

- **verified, read in full** Minson, VanEpps, Yip and Schweitzer, Organizational Behavior and Human Decision Processes, 2018. In study 3, 219 people sold a used iPod that had crashed twice, for real bonus money. Asked "What can you tell me about it?", **8 per cent** told the buyer about the crashes. Asked "It doesn't have any problems, does it?", **61 per cent**. Asked "What problems does it have?", **89 per cent**. Study 2 (101 people, face to face) found the same: 12, 39 and 100 per cent. Behaviour, in a lab, typed or face to face. ([paper](https://faculty.wharton.upenn.edu/wp-content/uploads/2018/04/Minson-VanEpps-Yip-Schweitzer.pdf))
  - **inference** This cuts two ways. Sellers do hold back. But the cure is how you put the question, before the talk. And 11 to 39 per cent of the people asked straight out did not mention the problem. Some of them will have denied it. An app that checks "was it answered?" would tick a lie as answered.
- **verified, read through a page reader** Rogers and Norton, "The Artful Dodger", Journal of Experimental Psychology: Applied, 2011: four experiments, 1,139 people watching a staged debate. When the speaker answered a similar but different question, only 39 per cent could later pick the question that had been asked. With the question on screen, 88 per cent could. A wholly different answer was noticed (70 per cent). A multiple-choice memory test. Watchers, not the person asking. The authors say so and add that dodges in real relationships may be noticed differently. ([paper](https://toddrogers.scholars.harvard.edu/resource/rogersnortonartfuldodgerpdf))
  - **inference** The best support for the idea. But the help that worked was simply seeing the question. A card in your hand does that.
- **verified (abstract)** Bitterly and Schweitzer, 2020, eight experiments: people who answer a question with a question are liked and trusted more than those who refuse to answer. So dodging pays. According to PubMed; [DOI](https://doi.org/10.1037/pspi0000200).
- **verified (CBS News; the regulator's page did not open)** In 2023 US officials rang more than 250 funeral homes and asked prices. On 38 calls the home "refused to answer questions about price or provided inconsistent pricing". That is about 15 per cent. ([CBS](https://www.cbsnews.com/news/ftc-funeral-rule-warning-undercover-phone-sweep))
- **verified (abstract, results)** Callers asked 45 US children's hospitals the price of a tonsil operation. All 9 with a price line gave one; of the 36 others, 21 (58 per cent) did. According to PubMed Central; [paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC6345274).
  - **inference** In both, the caller knew at once that no price had been given. Nobody needed a machine to notice.
- I found **no** study that counts how often a garage, landlord, bank or office leaves a straight question unanswered without the asker noticing. The heart of the idea outside medicine is unmeasured.

## Does a list or a nudge change anything?

- **verified, read in full** Galliher and others, "Ask Me 3", Annals of Family Medicine, 2010: a trial in 20 US practices, 834 patients, 763 usable recordings. Patients given three questions to ask asked no more than the others: 92 per cent of both groups asked something, 6.9 against 6.4 questions. No gain in taking medicines. The authors think people were asking enough already. Behaviour, on tape. ([paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC2834722/))
- **verified (abstract)** Shepherd and others, 2011: actors posing as patients made 36 visits. Asking three set questions got more information from the doctor (score 21.4 against 16.6). Behaviour, on tape. So asking works, and doctors do answer. According to PubMed; [DOI](https://doi.org/10.1016/j.pec.2011.07.022).
- **verified (abstract, introduction)** Shepherd and others, 2016: after a four-minute film, 69 per cent asked at least one of the three questions and 29 per cent all three; 49 per cent recalled them two weeks later. No comparison group. ([paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC5152736/))
- **verified, text read (tables skimmed)** Han and others, 2025: 14 trials of question lists in cancer care. Mostly more questions asked. Mostly no change in anxiety, satisfaction or length of visit. According to PubMed; [DOI](https://doi.org/10.1016/j.apjon.2025.100765).
- **verified (abstract)** Wang and others, 2024: 7 trials, 1,059 people: more questions; no gain in anxiety or quality of life. According to PubMed; [DOI](https://doi.org/10.1007/s00520-024-08432-3).
- **verified, main results read** Laws and others, 2018: 189 visits, US. A week later people recalled 49 per cent of decisions freely, 36 per cent with a prompt, and got 15 per cent wrong or not at all. That is a need for notes afterwards. According to PubMed Central; [paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC5794108/).
- **Nobody has tested** the thing itself: a live "that one was not answered" for the asker, with a count of what happened next.

## Law and manners of listening

I am not a lawyer. This is what the texts say.

- **California.** **verified** Section 632 punishes anyone who, without the consent of all parties to a confidential talk, "uses an electronic amplifying or recording device to eavesdrop upon or record" it, also face to face. ([text](https://california.public.law/codes/penal_code_section_632))
- **Massachusetts.** **verified** "Interception" means "to secretly hear, secretly record" by a device without all parties' authority. So *hearing* counts, not only keeping. The word that matters is "secretly". ([text](https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section99))
- **verified** Bloomberg Law (January 2026) lists as all-party states California, Florida, Illinois, Maryland, Massachusetts, Montana, New Hampshire, Pennsylvania and Washington. It says a case against Otter.ai is testing whether an AI note-taker is an eavesdropper. Whether the maker can use the data matters. The safe course is to tell everyone and get a yes. ([article](https://news.bloomberglaw.com/safety/ai-notetaking-poses-wiretapping-discovery-and-ethical-pitfalls))
- **Germany.** **verified** Section 201 punishes recording private speech "on a sound carrier" and, separately, listening with a listening device to words "not meant for his knowledge". ([text](https://www.gesetze-im-internet.de/stgb/__201.html)) On 16 November 2026 a Nuremberg court held that an ordinary phone hidden in a pocket with an open line can be such a device, though nothing was recorded. ([report](https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/smartphone-abhoergeraet-polizei-befragung-beschlagnahme-2026-11-18)) A German data-protection body says that even the brief buffering needed to transcribe counts as processing personal data. ([paper](https://www.gdd.de/wp-content/uploads/2026/01/GDD-Kurzpapier-4-Gespraechstranskription.pdf))
  - **inference** Words said *to you* are meant for you, so an app that works only on your phone and keeps nothing may be outside the second offence. No court has said so. If it sends sound to a server, the risk rises.
- **France.** **reported** Article 226-1 covers whoever "captures, records or transmits" private words without consent. There is no general exception for people in the talk. ([recordinglaw.com](https://www.recordinglaw.com/fr/france/recording-laws/recording-conversations/); the official text did not open.) So "captures" may cover listening without keeping.
- **India.** **reported** A person in the talk may record it without telling the others. ([recordinglaw.com](https://www.recordinglaw.com/world-laws/world-recording-laws/india-recording-laws/))
- **Japan.** **reported** Secret recordings by a person in the talk are often accepted in civil cases, but not always. ([Bengo4](https://www.bengo4.com/c_5/n_4698/))
- **Does on-device listening without keeping sound change anything?** **inference** It helps with trust and data law. It does not settle the matter in California, Massachusetts or France, where hearing or capturing is itself named. Telling people settles it, and then it is no longer quiet.
- **How the other side feels.** **verified (abstract)** Barr and others, 2018, US survey: 28 per cent of 456 clinicians had recorded a visit for a patient. Of those who had not, 49.5 per cent would. 19 per cent of 524 members of the public had recorded, 2.7 per cent without permission. Self-report. According to PubMed; [DOI](https://doi.org/10.2196/11308).
  - **inference** So about half of the doctors who have not done it would say no or not sure. No such figure was found for garages, landlords or banks. A phone on the table that openly checks answers would change the talk; perhaps for the better, as people answer more carefully. Nobody has measured it.

## Verdict

**Exists with little use.** I am sure that the working guess "never done" is wrong for the mechanism. I am fairly sure that nobody sells the exact version for an ordinary person in any talk.

| Part of the idea | Who does it now |
|---|---|
| You bring your own questions, it listens and marks each answered or not, privately, before you leave | Contio (July 2026) |
| It tells "touched on" from "really answered" | Stand (November 2026), InterviewAssist |
| It works face to face | Stand; Contio's iPhone app captures talks in the room (I did not see the question list named there) |
| It speaks up when a question is left open | Cluinn (October 2026) |
| It is made for an ordinary person | Triangle Health (doctors), SENTINEL-IEP (school meetings), Ready Binder (ticks by hand) |
| A large company ships it | Microsoft Teams Facilitator (work meetings); Google has drawn the patient version and tested its first half |
| A lab has built and measured it | ATLAS (December 2026) |
| **All of these at once, for anyone, in any talk** | **not found** |

**Why "little use" and not "failed".** The closest products are one to five months old. The signs are weak but early: Contio's iPhone app has 2 ratings, Triangle 3, Ready Binder 0, Cluinn 97 votes. The older neighbours for patients did fail: Abridge dropped its patient app, VisitRecall closed within a year, Mimikarte was left after four days.

## Why nobody has done the consumer version

1. **It was not possible before about 2024 to 2025.** Live transcription of two people on a phone, plus a model that can judge an answer, is new. The first products are from 2026.
2. **The money is in work.** A seller has the same talk every day and an employer who pays. A person has an important talk a few times a year. (**inference**)
3. **The people who tried the patient side left it.** (above)
4. **There is a good reason not to.** Doctors leave 3 per cent of questions unanswered. Other people who refuse are noticed at once. The false alarms would outnumber the true ones.
5. **Consent.** A quiet listener is unlawful or doubtful in several large places. An open one is awkward.

**What is different now.** The machine part works well enough to sell. Assistants can be told to stay quiet and listen. Apple and Google phones transcribe without sending sound away. That makes it buildable. It does not make the need larger, and it lets the big assistants do it with one instruction.

## An ordinary day with it

A person parks at the garage. She tells her phone: "What is the total price? When is it ready? What happens if you find something else?" She lays it on the counter and says, "I use this to help me remember, is that all right?" The man talks for four minutes. As she says thanks, her watch taps: "Not answered: what if you find something else." She asks. He tells her he will ring first. She leaves. The phone kept nothing.

On most days it would tap nothing, or tap wrongly. She would use it perhaps five or ten times a year. She would have to remember it exists at the moment she is most rushed. (**inference** throughout)

## How it could be built now

(My own reasoning and general knowledge, so **inference**, except where a study is named.)

- Phone app plus watch. Speech to text on the phone. A model checks each question against the words so far. On-device models may do; a cloud model does it better.
- Judge only near the end of the talk, not after each reply. ATLAS found 10 of 14 early flags were wrong because the answer came later.
- Three states, as Contio and Stand have: answered (with the words quoted), touched on, not heard. Never say "they dodged".
- Show what was heard, so the person can judge. This is the best defence against false flags.
- Ask consent aloud by default.
- **What stands in the way:** noise in garages and at counters; telling two voices apart from one phone; false alarms on rare events; a second glance at a screen in a tense talk; law on listening; other apps cannot listen to a phone call on an iPhone, so banks by phone are out; apps that listen in the background show a light and drain the battery.

## The best argument against it, not softened

You already know. The person who came with three questions is the one person in the room who notices when one is not answered. The studies where people miss a dodge are about watchers of a debate, not about someone who needs to know the price. On tape, doctors left 3 in 100 questions unanswered. When a funeral home will not give a price, the caller hears it at once. What people really fail to do is ask at all. In one small study, for nearly half the questions on a list, most of those who wanted to ask did not, with the list in their hand. A louder reminder may not cure that, because the cause is shame, hurry and respect, not forgetting. When someone does want to fool you, they lie, and this app would tick the lie as answered. The free old way (three lines on the back of an envelope, looked at before you leave) gives the same help, needs no consent, never gives a false alarm, and is what the best experiment in fact tested: seeing the question. A better phrased question does far more (8 against 89 per cent). And anyone who still wants the machine can tell ChatGPT to stay quiet and check the three questions, at no extra cost.

## Is there a sharper version that is new?

- "For anyone, any talk, on a phone, by voice, with touched-on against answered, and one tap at the goodbye" is not on sale as far as I can find. It is a consumer edition of Contio and Stand. That is a gap in who it is sold to, not a new idea.
- Moving the help to before the talk ("ask it this way so they cannot slide past") has the best evidence (Minson). A general assistant does that today when asked.
- **One candidate or two?** One. The part "tell me what I never asked" is the bigger need but is the same product, and it is already covered by lists and by Hedy, Xaia and Triangle.

**Recommendation:** drop it from "never done". It does not fit "tried but failed" cleanly either, since the direct attempts are too new. The nearest true failure is "a live helper for the patient in the doctor's room" (Abridge for patients, VisitRecall, Mimikarte).

## Scores

- That it is new: **2 of 10.**
- That people would use it: **3 of 10.**
- That it can be built: **6 of 10** (7 for a version that shows words heard; 4 for one that reliably calls out a dodge).

## Where I looked

- **Apple's search service:** about 100 word sets in 16 countries (US about 65; UK, Germany, Japan, China, South Korea, France, Spain, Brazil, India, Canada, Australia, Italy, Netherlands, Russia, Taiwan fewer). 1,039 descriptions kept and scanned for words such as "unanswered", "still open", "before you leave" in eight languages. The service gives at most 30 per search, so small apps can be missed.
- **Google Play:** only through web search (3 searches). Weak cover.
- **Product Hunt:** 3 searches, about 9 pages. **Hacker News:** 12 searches. **GitHub:** 3 web searches, some read-me files; its own search was closed to me. **Chrome store:** 1 search. **Firefox add-ons:** not searched.
- **Google Patents:** 4 searches worked, then blocked. Closest: CN121031541A (Hangzhou Weican, 2025), US12725215B2 (Querious, 2024). Stand's patent application is not yet public.
- **Web searches:** about 75, in English, German, French, Spanish, Portuguese, Japanese, Korean, Chinese, Russian, and one in Hindi.
- **PubMed, arXiv, medRxiv** for the studies.

## What I could not open or find

- Marvel 1999 and Bitterly 2020 in full. The official French law text. The US regulator's own page on funeral homes (I used CBS News). Canada's bank mystery-shopping report did not load.
- The full pull request that built a "question tracker window" in one GitHub project.
- User numbers for Contio, Stand, Cluinn, Triangle and SENTINEL-IEP. None are published that I found.
- I did not install or test any product. All product claims are the makers' own words.
- I found no study outside medicine of questions left unanswered without the asker noticing.
