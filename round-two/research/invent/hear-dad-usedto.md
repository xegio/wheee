# Second hearing: "Nine Seconds of Dad" and "You used to" (activities and places)

Written 26 December 2026 by the researcher. Tags: **verified** (I opened the source and it says so), **reported** (a secondary source says so), **inference** (my own reasoning).

## 1. Why each was dropped (from the earlier notes)

**Nine Seconds of Dad.** Hard search (95 sources): "never done, but only just", new 5, use 4, build 6. A fresh tester then dropped it for one product: Voice Excavation / 목소리 발굴 (Korea, open source, repository made 16 November 2026, so 40 days old; 1 star, 0 forks). It prints "Found 53.7 seconds in all, in 7 years" and plays them by year. Known flaws of that kill: the person must hand-pick files (web version at most 30 files and 30 minutes), the web service did not answer on two tries, its own notes say it is untested on real family recordings over years, and nobody ran it. The photo half was matched by Who's in Photos? (8 December 2026, 0 ratings) and Last Photo Together (July 2026, 0 ratings). Google Play was never searched. (verified in the earlier notes)

**You used to (activities and places).** Hard search (150 sources): new 5, use 4, build 7. A fresh tester dropped it for KISEKI (open source, created 9 August 2026, 139 days old, 0 or 1 star; typed commands on a computer) and Magnets (China, iPhone, 16 December 2026, 10 days old, 0 ratings; one page, places only). Also Foursquare's 2012 Explore page (check-ins, places only). The task calls the "main killer" a tiny recap app: that is 2025 Wrapped ("who fell off this year", 29 US ratings), which does people only and one year only, so it does not touch the activities-and-places half. (verified in the earlier notes)

## 2. Testing the kills

### Voice Excavation (kill of "Nine Seconds of Dad")
- Third and fourth tries at the web service, 26 December 2026, by plain request and in the installed browser: "Cloudflare Tunnel error 1033", status 530. It runs on the maker's home server. With the two earlier tries that is four failures. (verified)
- README read again: still a folder of files you supply; web uploads deleted after an hour; the interface is in Korean; the local version needs Python and a command line. 1 star, 0 open issues, last change December 2026. "Korean family recordings spanning several years have not been validated yet." (verified)
- Useful fact for building: on real meeting recordings from one distant microphone, one voice card found 62% of the person's speech, with 1.4% belonging to others (AMI, 12 people, 4.4 hours; the maker's own test). (verified in the README)
- So the kill does what the idea does, on a computer, for a technician. It does not reach a grieving person with a phone.

### The rest of the voice field today (ratings read from Apple's lookup, us gb jp kr cn de br)
- Last Photo Together 0; Who's in Photos? 0; Pasketti 0; Babbly 0 (version 1.1.0 of 9 December); Visora 1 US, 4 China. None finds a named adult's voice in the phone's own library. (verified; the last by absence in listings)
- New search: 34 further wordings in 9 stores, 828 apps, descriptions scanned by script. Some non-English searches came back empty, which looks like a fault of the interface, so they are weak. Nothing new that finds a voice. New neighbours only: Missed Voices (3 December 2026, 0 ratings), which makes an artificial copy from "10-30 seconds of their voice from an old video or voicemail" that the user must find; LiteTalk / 轻语 (July 2026, 2 ratings in China). (verified)
- Google's Ask Photos help page (stored copy, 19 December 2026) says nothing about sound, speech or who is speaking. (verified, by absence)

### KISEKI and Magnets (kill of "You used to")
- KISEKI: 0 stars, last change in September, still typed commands. Its README shows "go back: Umeda, every ~25d, 627 days since" and a `lifecycle` command that lists "new, returned, growing, dormant" interests. So it covers places and interests both. (verified)
- Magnets: 0 ratings in seven countries, version 1.0. Its own web page calls the feature "places revisited" and does not mention places left behind; it still asks people to write for a beta. (verified)
- 2025 Wrapped: 29 US ratings, unchanged, last update February 2026. People only. (verified)

## 3. Do people want it?

### The voice
- John, 40, whose father died of Covid in January 2021: "It was 3am and I was searching for videos of dad but I could only find two." A birthday cake and a funny speech. He was searching by picture. (verified, AOL UK, 18 August 2021, read through the page tool)
- r/widowers, "nearly 4 months and I already can't remember his voice": the post itself is about "a video where he's talking to our son in the background"; a reply tells of a video of the boys trying noodles "with her narrating". Both are voices of people who are NOT in the picture. Seven of the 12 comments mention videos or voice notes. Two say they cannot bring themselves to go through the old videos. (verified through the page tool, on a mirror of Reddit)
- HealthUnlocked bereavement thread: a husband's answering-machine message with the counter always set to 1; "the best bit is hearing him laugh"; and one who has a clip and "haven't had the courage to listen to it yet". (verified through the page tool)
- People pay: VoicemailSaver, $3.99, on sale since June 2016, 83 US ratings, last updated November 2022. Of the 14 reviews read, 6 are about a parent's voice, and 4 of those parents had died. "My biggest fear was never hearing her voice again ... Now, two or three times a year ..." (verified in Apple's review feed). It also shows the size of the paid market: small. And it shows the rhythm: a few times a year.
- A US Census page is titled "44.2% Had Lost at Least One Parent" (2021 data). I could not open it to check the age base. (reported)
- The Japanese carrier au runs repeated events where people bring dead phones to be restarted for their memories. I found the site and event pages but could not open them for numbers. (reported)
- Search results in German, Japanese and Chinese are full of advice on saving a dead relative's voice messages by hand. I read titles only. (reported)

### What dropped out of your life
- Articles about picking up an old hobby are plentiful (AARP, Psychology Today, Autostraddle, CTV; titles only). They tell people it is good for them. In none of the titles or in the earlier notes does somebody ask to be TOLD what they stopped. (reported; the reading is inference)
- One PubMed search for the clinical cousin (therapy that asks what a person used to enjoy, helped by personal photographs) gave two hits, neither opened. No support to be claimed. (verified that the search was that thin)

## 4. Nine Seconds of Dad: judged afresh

**Strongest honest form: "The voice behind the camera".** You play one clip and tap the person who is speaking. Overnight the phone listens through every video and Live Photo it already holds and gives back that person's voice, year by year, above all in the videos where they are NOT in the picture: the one filming, the one calling from the kitchen. Then it plays them in your earphones as one long listen, each with a tap back to the video. It works for a dead father, a living grandmother, or your own children at four. On Android a folder of chat voice messages can be added; on iPhone only exported ones (inference about what the systems allow; not checked in this session).

Why this form is better than the count: the face search in every photo app already finds the videos where Dad is seen. It cannot find the ones where he is only heard, and those are the ones nobody knows they have. "Nine seconds" is a cruel headline; "eleven clips you did not know he was in" is a gift. (inference)

**Defender.** The kill is a Korean-language home server that has been down on four tries, plus a command-line version, and it needs the person to pick the files, which is exactly the work the idea removes. No phone app was found that names an adult's voice in the phone's own library. Need: people search at 3 a.m., keep an answering machine at "1" for years, and pay to save voicemails. A chat window cannot hear a library of videos. One person, first night, no record to keep.

**Prosecutor.** The function exists on computers twice: Voice Excavation, and MediaFind, which names a voice once and follows it through a folder (from the earlier notes). So "never done" is true only of the phone and only of the hands-off scan. It is a month-old field with two parts already on the phone (Babbly for children's voices, Pasketti for children's clips) and any of them could add "any person" in one update. It is one evening, then two or three times a year. Some mourners cannot listen. Many will be told there is almost nothing: John had two videos. Off-camera voices are often a word or two, which is where voice matching is weakest: the best real-recording figure is 62% found, by the maker's own test on meetings. Videos stored off the phone must be fetched first. The paid neighbour has 83 ratings in ten years.

**Does an assistant do it when asked?** Google's Ask Photos help says nothing on sound. The iPhone's 2026 system was announced to caption personal videos by itself, on the phone, starting with English in the US and Canada; the report says nothing on telling speakers apart or on searching by spoken words (verified, MacRumors, 20 May 2026, through the page tool). So the phone maker is one step away (inference). No assistant was tried by hand.

**Verdict: stands, narrowly, as "never done"** (hands-off, on the phone, any chosen voice, heard but not seen). New 4, use 5, build 6. If the reader counts a computer tool as the same thing, it falls to "exists with little use", and it cannot be called "tried but failed", since the attempts are weeks old and have not had time to fail.

## 5. You used to (activities and places): judged afresh

**Strongest honest form: "Forgotten favourites".** What a music service does with songs you once played daily, done with your life: on a free afternoon you open it and it offers five things you plainly loved and no longer do, each with its best picture and nothing else.

**Defender.** KISEKI is a set of typed commands and Magnets is one page, places only, in Chinese. Neither has a user to speak of. No phone app does places and activities together.

**Prosecutor.** KISEKI does both halves and even the step ("go back", "pick up", "day trip"), so the idea itself has been had and built; only the packaging is left. The three small makers and Foursquare in 2012 show no pull. The route to "tried but failed" is closed too: the attempts are 10 and 139 days old, and nothing has changed since them. Above all, wanting is unproven: two researchers and this one found people who miss old hobbies and none who had not noticed. It is a mirror for one look. A photo assistant that can see the library can be asked the same thing in one sentence, and here there is no sensor, place or sound that a chat window lacks (inference: not tried by hand).

**A correction.** The kill was not a tiny recap app: 2025 Wrapped does people only and one year only. The kill was KISEKI, and it holds.

**Verdict: falls**, on wanting more than on newness. New 3, use 4, build 7.

## 6. Limits
- 20 web searches used. The page tool's hourly budget ran out, so these stayed closed: au's event page and press release, the Census page, and Android Authority on "Pixel audio memory". The last one should be opened: I do not know what it is.
- Google Play was reached by one web search only. An Android app could be hiding.
- App Store searches in Japanese, Chinese, French, Spanish, Portuguese and German often came back empty for no clear reason.
- No app was installed or run. The one web service that could be tried was down.
