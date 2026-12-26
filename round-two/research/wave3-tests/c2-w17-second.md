# Second test: W17 "Answer as you listen"

Written by the researcher, 26 December 2026. Tags: [verified] opened and it says so; [reported] a secondary source says so; [inference] own reasoning.

## Log as found
- Gibberin's own page "What is Gibberin", read through the page tool's stored copy: the product lets you "interrupt message playback and record responses to specific topics within the larger message"; responses are linked to messages in a conversation tree. [verified, in a stored copy; the live page now answers 404]
- PR Newswire, 13 June 2013: Gibberin Web Access for the PC joins the Gibberin iPhone app; messages can go to an email address or a text message; "one touch" reply; free for groups of 5 or fewer. [verified]
- gibberin.com today redirects to SpokenLoop, "Introducing spoken messaging": tap any moment of a received voice message and the reply is pinned there. [verified, 26 December 2026]
- GeekWire 19 October 2011: five people, founder Dave Ferguson, self-funded then friends and family; no user count; no detail on replying. [verified]
- PRWeb 3 October 2014: an update of the Gibberin iOS app from Kirkland; no user count. So the product was alive at least 2011 to October 2014. [verified]
- Patent US9065925: the listener pauses playback with a button and records a reply linked to that point; the device may then resume the original; replies are separate linked files, not joined; no speech detection to stop playback. [verified through the page tool's reading of the first 100,000 of 115,346 characters]
- TalkBack paper read in full. It already did three of the idea's four steps: stop (at pauses, or by touch / any phone key at any time), record, go on by itself when silence is heard, and join the answers into one reply for the caller. Its telephone version was built and tried by four people. Missing: stopping because the listener starts to talk. [verified]
- TalkBack's successors: the project page names none; the 16 papers listed by OpenAlex as citing it are about skin input, bone conduction, typing and voicemail menus, none by title a follow-up. [verified for the list; judged from titles]
- Google Play: nine searches in English, German, Portuguese, Spanish, Hindi, Japanese and Korean, by script. Names only. Nothing by name does this. The script then showed that the store's rules file asks programs not to use its search address, so the researcher stopped. [verified]
- VOQL, 2026, "coming soon" for iPhone: listen while a friend is still recording, search, "reply to the exact moment". Closed network; not released on 26 December 2026. [verified, own site]
- VocalRep 2026: turns a voice message into text and writes replies as text. Not this. MicDrop (Google Play, 1+ downloads, updated 2 December 2026): dictating text with a floating button. Not this. [verified]
- Telegram suggestion board: "pause the audio message and continue recording", 58 votes, marked fixed. A wish for pausing one's own recording; nobody there asks to answer during playback. [verified]
- Searches in English, German, Chinese, Japanese and Spanish for the whole behaviour: no product. Results are pages about WhatsApp pause and resume.
- SynVoice (Fujimura and Rekimoto, MobileHCI 2025, September 2025): a voice messaging app that "records the receiver's reactions while playing the sender's message and layers these reactions onto the sender's original message"; preliminary study, 12 people, "promising improvements in empathy, understanding, and interpersonal closeness". Abstract only (closed paper; page tool out of budget). It does not stop the message and gives back an overlay, not a joined reply. [verified, abstract]
- Bitkom 2024, re-read: 44% answer voice messages later than texts, 75% annoyed by long ones, 35% sometimes find it hard to remember everything, 30% would like a written summary. These shares are of 773 smartphone users, not of the 1,005 people called. Telephone survey, weeks 4 to 7 of 2024, Germany. [verified; the proposal's base number is wrong]
- Irish Times 2024, re-read: one woman "usually takes notes as the recording plays, so she doesn't forget what points to respond to"; she dislikes voice notes. [verified] One person.
- Patent, rest read: filed 14 June 2011, provisional 24 September 2010, listed "Active", 4th-year and 8th-year fees paid, assigned by David Dwight Carter Ferguson to Gibberin, Inc. Claims 9 and 10: linked replies are announced by a sound at the point where they belong. [verified, page tool's reading]
- Voxer Walkie Talkie Mode (2013) and Zinc hands-free mode: messages play by themselves and you answer hands-free; neither page says that talking stops the message or that answers are joined. [verified]
- ReplyLingo (first release 13 August 2026, 2 US ratings): share a voice message in, hear it translated, record one reply, share it back. Not this, but it shows that the share-in, share-out round trip is being shipped. [verified, Apple lookup]

## What had to be settled

**What did Gibberin do?** It is the closest product found. Its own page said a listener could "interrupt message playback and record responses to specific topics within the larger message". [verified, stored copy] By the patent this was a button, the device may resume afterwards, and each reply is a separate file pinned to its point. [verified, patent] Whether the shipped app resumed by itself is not known. It was a messaging service of its own, but messages could also go to an email address or by text message. [verified, 2013 release] Alive from October 2011 to at least October 2014. [verified] No user count found. Its old pages now answer 404 and its address leads to SpokenLoop, which has the same central idea (a reply pinned to a moment, shown as a picture of the conversation). [verified] That the same maker relaunched it is an inference from the redirect and the shared idea; the SpokenLoop page names nobody and does not mention Gibberin. No account by the makers of why it faded was found.

**Did anything follow from TalkBack?** Nothing at the lab was found. The same need came back in a different form in Tokyo in 2025 (SynVoice). TalkBack's telephone version already let a person interrupt at any time with any key and join the answers. [verified]

**Which group?** Neither, by the person's own words.
- Not "never done": the heart of it, stopping a friend's voice message to answer that point, was a product feature by 2011-2014, is on offer today in SpokenLoop, and is announced by VOQL. The joined single reply was built and tested in 2003. No product was found with all four parts: stops when you speak, goes on by itself, one joined reply, and nothing needed on the other side.
- Not "tried but failed": the cause of Gibberin's fading is unknown, so nothing can be said to have changed about it. The idea of attacking the closed network is only an inference.

**Why has nobody shipped exactly this?** [inference] Not technology: the 2003 paper did it by key and by silence. More likely a mix of a small missing idea (one joined reply for people outside the app) and good reasons not to: listeners wanted to hear the whole message before answering, and said they might then not need to interrupt (paper, verified); a joined reply without the questions is hard to follow, which is why TalkBack put snippets of the original between the answers (verified); and messengers own both ends.

**A flaw in the design as written.** The proposal sends only the listener's own voice. The TalkBack authors say the person who receives the reply "needs some context", and one tester "actually wanted more" of the original. [verified] Five answers glued together without the questions ("Yes. No, Tuesday. Oh no, poor her.") may puzzle the sister. [inference]

## Verdict
Part only. New or different 3, people would use 3. Confidence that a complete copy does not exist: moderate.

Strongest honest form: a feature or small tool, not a headline idea. Share a long voice message in; hear it through or see its points; tap or speak to answer each one; the tool puts a very short cue before each answer ("about Saturday:") and gives one voice message back. To be offered as "an old idea that never reached the messengers people use", not as never done.

## Holes
- github.com/xyzsanatadk-a11y/overtalk: page tool rate-limited twice, public interface closed to this session. Still unread; it may be a very recent copy.
- Web archive copies of Gibberin's "How it works" page exist (availability check, copy of 18 April 2026) but the archive is blocked from here.
- SynVoice paper only as abstract. EP2255520B1, US7738637, US7610202 and US7995711 seen by title only.
- Apple's store: two of nine searches answered (US, Japan), the rest refused. Google Play: nine searches in seven languages, names only, before the rules file was read; it asks programs not to use the search address, so that should not be repeated.
- SpokenLoop: only its front page was read. Whether playback goes on by itself after a reply is not known; first release date not known (page file dated 28 October 2026).
- 28 web searches used.
