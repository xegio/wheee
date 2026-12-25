# Straight Answer: deep search

Written by a research agent (Claude), 25 December 2026. Work in progress: this file is updated as the search goes on.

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

(more below as the search goes on)
