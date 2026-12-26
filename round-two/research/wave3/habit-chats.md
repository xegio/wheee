# Inside the daily habit of messaging

Notes of the researcher, 26 December 2026. Tags: **verified** (opened, the source says so), **reported** (a secondary source or a search title says so), **inference** (own reasoning).

## 1. The habit

- Germany, 1,005 people by phone, weeks 4 to 7 of 2024: 56% of smartphone users like getting voice messages, 41% like sending them. 75% find long ones annoying. 45% want one minute at most, the average wish is 1.5 minutes. **44% usually answer a voice message later than a text. 35% sometimes find it hard to remember everything in one.** 30% would like a summary in points. **verified** https://www.bitkom.org/Presse/Presseinformation/Mehrheit-erhaelt-gerne-Sprachnachrichten
- 7 billion WhatsApp voice messages a day (2022). **reported**, headline: https://techcrunch.com/2022/03/30/people-are-sending-7-billion-voice-messages-on-whatsapp-every-day
- Germany: one in five often feels swamped by messenger chats; five group chats on average. **reported**, Bitkom titles: https://www.bitkom.org/Presse/Presseinformation/Nachrichtenflut-Jede-und-jeder-Fuenfte-ist-haeufig-von-Messengerchats-ueberfordert , https://www.bitkom.org/Presse/Presseinformation/Deutsche-durchschnittlich-fuenf-Gruppenchats

## 2. What outside software can touch, late 2026

- **New, iPhone: a notification from any chosen app can start a Shortcuts automation (iOS 27).** It can be filtered by title, subtitle or message; the body text is handed on as a variable. **verified** https://www.macstories.net/stories/ios-and-ipados-27-review/13/ and https://www.macrumors.com/guide/ios-27-shortcuts/ . It ran on a locked phone in the first beta, where text filters were still broken. **verified** https://www.derekseaman.com/2026/06/home-assistant-notifications-that-run-apple-shortcuts-yes-really.html . No page names WhatsApp, a region limit, or pictures being handed on. The owner must set up one automation per app by hand. This corrects the project's earlier line that notifications opened only in the EU.
- iPhone, share route: hold a voice message in WhatsApp, Forward, share sign, choose the app. **verified** in store texts of AlGrano and Voxenti (0 ratings each, DE). So a voice message can be handed out, one at a time, in four taps. The app may give a sound file back to the share sheet; it arrives as a file, perhaps not as a voice bubble (**inference**).
- iPhone in the EU: notifications forwarded to other makers' wearables, iOS 26.5, with privacy rules. **reported** https://macrumors.com/2026/05/11/ios-26-5-eu-third-party-wearable-changes
- Android 17: codes in SMS held back three hours from most apps; sound played from the background fails silently unless the app has a proper foreground service. Notification listeners are not named among the changes for all apps. **verified** https://developer.android.com/about/versions/17/behavior-changes-all
- WhatsApp does transcripts (Nov 2024) and summaries of unread messages (June 2025) itself. **reported** https://www.macrumors.com/2024/11/21/whatsapp-voice-message-transcripts/ , https://www.macrumors.com/2025/06/26/whatsapp-now-summarizes-unread-messages-ai/

## 1b. More of the grain

- By hand, today: Iris Meines, who dislikes long voice notes, "usually takes notes as the recording plays, so she doesn't forget what points to respond to"; past a minute "I get distracted and stop taking it in". Brittany Marshall: "Then I have to remember everything so I can address it in my response." **verified**, Irish Times, 4 March 2024 (reported there; one article, a few people).
- Loved: Marshall on one close friend: "The familiar voice is comforting." So text summaries take away what is loved. **verified** quote; the conclusion is **inference**.
- Pings against music: about 30 comments in one Spotify thread; "When a notification happens, the music pauses for the notification sound." A wish for an option to stop ducking. More than ten thread copies of the same complaint in one search. **verified** for the thread, counted by the page tool.
- The wish to be sent pictures on the home screen: Locket has 607,584 US ratings (26 December 2026). It needs both people to join. **verified**, Apple lookup.
- Voice walkie-talkies that want everyone to join: Voxer 1,943 US ratings after sixteen years, Carbon Voice 15 after three. **verified**, Apple lookup.
- Voice message condensers on Apple's stores, 0 ratings each in the store looked up: AlGrano (DE), TLDRify, TrimTalk, TrimVocal (US); ZapVox 9 (US). Crowded and unused. **verified**, Apple lookup and search.
- 2023 focus group on six messengers names four things to improve in voice messages; the first is finding information in them, the second control over recording. **verified**, abstract, https://doi.org/10.1145/3603555.3608562

## 3a. The two finds that decided the ideas

- **TalkBack** (Lakshmipathy, Schmandt, Marmasse, MIT Media Lab, UIST 2003): an answering machine in a picture frame that stops after each part of a message, records your reply, and sends the replies back between short snippets of the original. A telephone version let you break in at any time with a key. Eight test users, two for the telephone version. Six of eight felt "almost in a conversation"; six of eight said they would like it on a mobile phone; with the telephone version 3 of 32 questions were missed, with voicemail 11. The authors call that data "extremely small". Troubles they name: hard to know when the listener has finished talking (a long wait makes it lag, the timeout was "annoying"), too many false stops, snippets "too little and too fast". The paper names no product. **verified** (stored copy, page tool) https://www.media.mit.edu/speech/papers/2003/lakshmipathy_UIST03_talkback.pdf . 17 citations (OpenAlex).
- **MARingBA** (Carnegie Mellon, CHI 2024): ringtones matched to the beat, key and colour of the song playing. "end users prefer music-adaptive audio notifications over conventional delivery methods, such as volume fading". **verified**, abstract https://doi.org/10.1145/3613904.3642376 . No release named on the university's page. **verified** https://cs.cmu.edu/news/2024/music-adaptive-ringtones . Sister work: Towards Music-Aware Virtual Assistants, UIST 2024 (**reported**, title).

## 3b. Every idea written down

1. **Answer as you listen**: talk back while a long voice message plays; it stops, records, goes on, and makes one reply. KEPT, first.
2. **The ping that joins the song**: a message arriving while music plays sounds as a few notes in the song's key and on its beat. KEPT, second.
3. The short version in her own voice: four minutes cut to fifty seconds, still her speaking. Dropped: condensing is crowded and unused (0 ratings on four apps); cutting speech this way is known from TalkLess (2025, for makers); no copy that returns sound was found, but WhatsApp summarises and plays fast, and cutting a friend feels rude.
4. The last family picture on the home screen, from the group you already have, nobody to persuade. Dropped: any album widget pointed at the WhatsApp album seems to do it (inference from many widget titles), and Locket's charm is that a picture was sent on purpose to you.
5. Messages read aloud in the sender's own voice. Dropped: uses a friend's voice without asking; earphones already read messages aloud.
6. The group chat acted as a radio play while you wash up. Dropped: assistants turn a pasted text into spoken audio; one evening's fun.
7. Every voice message one person ever sent you, found by the voice in the Android folder. Dropped: close to B4 of wave two; needs the computer or Android; mostly a wish of the bereaved.
8. One old voice message from someone you love, unasked, on a dull evening. Dropped: needs 7; may hurt.
9. While you record, the phone shows the three things they asked and strikes them off as you say them. Folded into 1.
10. Each chat is a house in a street on the wallpaper; a light goes on when a message waits. Dropped: pretty, nobody asks for it, Android only in the live form.
11. Every message a bird, the busy group a flock. Dropped: custom sounds exist; most phones are silent (inference).
12. The ring that tells a question from a "haha". Dropped: rule tools (BuzzKill) and the makers' own sorting do it.
13. The door code from the chat comes back at the door. Dropped: a few times a year; assistants search messages.
14. One word in each chat swapped for the language you are learning. Dropped: a known idea for web pages; it spoils a friend's words.
15. Good-morning pictures melted into one slow mosaic. Dropped: regional, one look.
16. The day's laugh: what the group laughed at most, on a widget. Dropped: needs exports kept up; near earlier archive ideas.
17. Class group cut to what touches your child. Dropped: this is the "assistant does it when asked" kind; summaries built in.
18. Read without being "seen". Dropped: exists many times over, with many users (inference from general knowledge, not searched).
19. Guess who wrote it, a game for one. Dropped: exists in several forms (inference, not searched); one evening.
20. The chat with yourself that hands things back at the right moment. Dropped: a reminder in disguise.
21. The room behind the voice taken out: no chewing, no wind, in messages you receive. Dropped: an extra four taps for each message; the cleaning exists for makers.
22. A message that waits till morning and shows itself to you first. Dropped: B32 of wave two.

## 4. The two that were tested

### Answer as you listen
Looked in: web in English, German, Spanish, Portuguese and Japanese; GitHub; Hacker News; Apple's store with five queries that really answered (US two, Germany two, Brazil one); research papers. **Not** looked in: Google Play itself, Telegram's wish list (titles unreadable), patents 8,320,533 and 7,577,455 (titles suggest replying to left messages and three-turn voice messaging: a possible rights question), the Product Hunt page "Reply Voice AI" (refused three times). Many store queries were refused, and some were malformed because another researcher's script replaced the one in the shared scratch folder. So "not found" is weak.
Nearest: TalkBack, 2003, a laboratory prototype. AlGrano (August 2026) drafts written answers; Carbon Voice and Voxer want everyone to join.
Asking an assistant: it can list the questions in a recording. It does not stop when you speak and hand back your own voice, cut and ordered. **inference**
Against it: answers got longer in the 2003 test (two people, 315% and 182% longer by the page tool's account) and 75% of Germans already dislike long messages, so one person's relief is the other's burden. Four taps to hand a message over, perhaps more to send it back, may lose to pressing pause. People listen where they cannot talk. WhatsApp could add it in one release.

### The ping that joins the song
Looked in: web in English, GitHub, Hacker News. Found only the laboratory work of 2024. Google Play's "Tunedify" could not be opened; the store search was refused. Not searched in other languages.
Reach: iPhone, iOS 27: the sound extension hears and changes the music of another app (earlier project notes), and a notification can start an automation (above). Nobody was found joining the two, and Apple's rule that such an app may have no other purpose could forbid it. Android: a listener sees the message; the song's key must come from its title or the microphone, since players may refuse capture (**inference**, not checked in 2026 pages).
Against it: the complainers want silence, not nicer pings. The phone's own ducking may still happen. A gentle note is easy to miss.

## 5. Could not open
MARingBA project page; Google Play Tunedify; Product Hunt "Reply Voice AI" (page allowance used up).
