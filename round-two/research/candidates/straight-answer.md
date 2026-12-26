# Straight Answer: deep search

Written by a research agent (Claude), 25 and 26 December 2026. The first part (Hedy, ChatGPT, Abridge) comes from a run that was stopped on 25 December; the rest is from the full run on 26 December. Work in progress: this file is updated as the search goes on.

Marks: **verified** (I opened the source and saw it), **reported** (someone else says so, or I saw only a search result), **inference** (my own reasoning).

**The idea.** Before a talk with a doctor, garage, landlord or bank, you say the two or three things you need to know. Your phone listens and quietly tells you which one they did not actually answer, while you can still ask again.

**Sharpest form (from the quick check).** A phone app for one ordinary person, used in the room. The app judges by itself whether the other person's reply answered each question, and shows privately "not answered: the total price".

I did not repeat the quick check's searches (round-two/research/quick-checks/straight-answer.md). This file adds to it.

## Findings so far (early notes)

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

### Contio "Questions to Answer" (22 July 2026): the same mechanism, on sale

This is the most important find so far. The quick check missed it.

- **verified** Contio (a meeting app for Mac, Windows, iPhone and Android) launched a feature called "Questions to Answer" on 22 July 2026. You load your questions before the meeting. "Then, during the meeting, Contio listens and marks the questions it hears answers for, so you can see at a glance what's still open. Five minutes left and three still unanswered? You ask them, before you leave the room, not the next day." "The person across the table doesn't see the checklist." ([maker's post](https://contio.ai/blog/introducing-questions-to-answer))
- **verified** The help page gives four states: unanswered, "possibly answered" (set by Contio), "answered" (confirmed by you), skipped. "Contio flags what it's confident it heard and may not catch everything." No bot, no audio kept. ([help page](https://helpcenter.contio.ai/en/articles/16044873-questions-to-answer))
- **verified** It needs the Elite plan: 29 dollars per user a month, paid yearly. A new free account gets 21 days of Elite. ([pricing](https://contio.ai/pricing))
- **verified** The iPhone app (first released 17 August 2026, updated 24 December 2026) captures in-person talks. It has 2 US ratings. It says new accounts cannot be made in the app and it is "for members of an existing Contio workspace". Its listing does not mention Questions to Answer. ([listing](https://apps.apple.com/us/app/contio/id6761561035))
- **How it differs.** It is sold to financial advisers, benefits brokers and sales teams. The words on the page are "marks each question it hears you cover", so it does not claim to spot a dodge. It shows what is still open and does not speak up. But it is the candidate's core: your questions, live listening, automatic answered-or-not, private, before you leave the room.
- **inference** So the sharpest form in the quick check ("the app judges by itself whether each question was answered and shows it privately while you are still there") is no longer uncovered. Only "for an ordinary person, on a phone, with a doctor or a garage" and "says so when they dodge" are left.

### Other new neighbours

- **verified** Xaia Advocate (developed at Cedars-Sinai Medical Center): records the visit, and "cards appear during the visit with medical terms in plain language, key points to remember, and questions worth asking". It does not say it holds your own questions. ([page](https://xaia.health/advocate))
- **verified** My Health Companion (waiting list only): "surfaces smart questions as your doctor speaks". ([page](https://www.myhealthcompanion.health/))
- **verified** Linecheck (open source, macOS): a teleprompter for a talk that tells you afterwards "exactly which lines you delivered and which you skipped". Built for pharmacists. It tracks what you said. ([README](https://github.com/silverstein/linecheck))

(more below as the search goes on)
