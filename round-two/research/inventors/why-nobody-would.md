# Inventor notes: "Why nobody would"

Written by a research agent (Claude), 2026-12-25. Each statement is marked **verified** (I opened the source and saw it), **reported** (someone else says so, or I saw only a search result) or **inference** (my own reasoning).

I started from the reasons a useful thing stays unbuilt: no money in it, it works against the company best placed to build it, liability or embarrassment, ignored people, several walled gardens at once, nobody framed it that way.

## The short answer

- Five ideas survive in some form. Only the first two would I defend. None is a certain "never done".
- My first group of ideas used the phone as a measuring instrument, because a chatbot cannot measure. I expected those to be empty. They were not. Tiny apps for nearly all of them appeared between March and December 2026, most with zero ratings.
- What was still open was not a new ability. It was a new question to ask: did they answer me, what is this page not telling me, what was that outside.

## Idea 1. Straight Answer

**What it is.** You say or type the two or three things you need to know before a talk. The phone listens and shows quietly which ones have been answered. When the other person answers a different question, it says "They did not answer: the total price", while you can still ask again.

**Reason it stayed unbuilt.** Every live conversation tool is sold to the person doing the selling, recruiting or presenting (inference, from the products below). It embarrasses the people who dodge, and nobody pays for that.

**Evidence**
- **verified (press release and abstract; I could NOT read the paper itself, the author's site refused the download)** Rogers and Norton, Journal of Experimental Psychology: Applied, 2011. Four experiments, 1,139 people, average age 44, watching or hearing a mock political debate. When a speaker answered a similar but different question, 39% noticed. When the text of the question stayed on the screen, 88% noticed. This is a measured detection test in an online survey, not real life. According to PubMed, the abstract confirms that keeping the question visible raised detection ([DOI](https://doi.org/10.1037/a0023439); [release](https://www.eurekalert.org/news-releases/678314)).
- **verified** The authors name the gap: "it's not practical to carry around a poster of your questions when going about everyday life" (same release, as the release words it).
- **verified (abstract only)** According to PubMed, a review of 16 articles found that lists of prepared questions raise how much cancer patients ask, with some evidence for anxiety and recall ([DOI](https://doi.org/10.1002/pon.3637)). A 2022 Cochrane review of end-of-life talks, also abstract only, found little or no effect and low certainty ([DOI](https://doi.org/10.1002/14651858.CD013116.pub2)). The evidence for lists alone is mixed.
- **verified** Eptica (a software seller) tested 100 UK companies in 2015 with 10 routine questions on the web: 48% were answered ([CX Network](https://www.cxnetwork.com/cx-digital/articles/news-uk-companies-fail-at-answering-customer-questions)). Old, and from a vendor.
- **Gap:** I found no measure of how often doctors, sellers or officials leave a direct question unanswered. Three PubMed searches returned nothing useful.

**Can software do it?** **verified** SemEval-2026 Task 6: 124 teams classified presidential interview replies. The best reached 0.89 (macro-F1) at telling clear reply, ambivalent and clear non-reply apart, and 0.68 at naming the kind of evasion ([arXiv](https://arxiv.org/pdf/2603.14027); I read the abstract and introduction). Everyday talk with a poor microphone will be worse (inference).

**Closest found**
- **Hedy**: live coach with a patient mode. Its own example: "Your doctor has outlined the benefits of each treatment but hasn't discussed recovery timelines." You can write your questions before. Neither its help page nor its patient page says that it tracks whether they were answered. **verified**. This is the nearest rival, one feature away.
- **InTruth**: Chrome extension that checks claims in live political video. 10,000 users, 69 ratings, 3.9. It checks truth, not whether the question was answered. **verified**. It shows that people will install a live checker.
- **ThreadClear**: extension that lists unanswered questions in an email thread you highlight. No ratings. **verified**
- **US patent 11,322,139** (filed in a family from 2018): during a call, show which of a set of questions have been *asked*. Written for clinicians asking patients. **verified**. A patent lawyer should look at the family.
- **TalkPilot** (3 ratings), **Hinty** (0), **Listen-in** (0), **Fireflies Live Assist**, **Echory**: say what to say next. None says it watches for a dodge. **verified** on their pages.
- **LessWrong, September 2024**: a proposal to judge "was the question answered?" live in debates. A proposal only. **verified**
- **Kin** (records doctor visits, April 2026): 1,618 ratings. **verified**. It builds an agenda and a summary. It does not say it marks what was left unanswered.

**What a general assistant cannot do.** It can read a transcript afterwards and tell you. It does not sit in the room holding your questions and speak first.

**Searches (15):** English x 9 (app, live conversation, consumer earpiece, doctor checklist, email replies, TV debates, GitHub, meeting assistants, Cluely-style), Japanese, Spanish, German, Chinese, patents x 2, plus App Store look-ups.

**Best argument against.** Hedy or Kin could add it in a week. Recording someone needs their consent in many places, and a phone on the table changes the talk. iPhone apps cannot hear phone calls (TalkPilot's listing says so, **verified**). People may see the dodge and still be too polite to ask again.

**Verdict:** never done as far as I can find. Odds it is new: 6 of 10.

## Idea 2. What Was That?

**What it is.** Something bangs, a helicopter circles, sirens pass, the lights blink. You press one button and it says the likeliest cause and how sure it is, from live public records: aircraft positions, power cuts, earthquakes, lightning, fire calls, planned blasting, rocket launches, fireworks.

**Reason it stayed unbuilt.** The answer is spread over a dozen sources that do not talk to each other, coverage differs by country, no one pays for reassurance, and a wrong "it was only a transformer" is a liability.

**Evidence**
- **verified** The maker of bots that post circling aircraft: "The most common reply the Advisory Circular bots get from people on twitter is literally one word: 'Why?'" He sends people to Citizen, and otherwise tells them to look up the tail number by hand ([FAQ](https://skycircles-site.obliscence.com/faq/)).
- **verified** A Karrot neighbourhood thread in Seoul: someone woken by a bang wrote that they were too frightened to sleep. 3,288 views, 21 comments. The answer came from a neighbour: a crow had blown a transformer ([thread](https://www.daangn.com/kr/community/%EC%84%9C%EC%9A%B8%EB%8C%80%EC%9E%85%EA%B5%AC-%EA%B5%89%EC%9D%8C-nb242ync62hb/)). One case.
- **verified** San Antonio, July 2026: people on Nextdoor trying to find the source of repeated booms ([KSAT](https://ksat.com/news/local/2026/07/28/mysterious-explosions-felt-across-san-antonio-have-left-some-neighbors-rattled)).
- **verified** Citizen has 531,923 ratings on the US App Store, 4.7 stars. This is the strongest demand signal I found for any idea.
- **verified** OpenAI says ChatGPT gets about 1 million local-news prompts a week, with crime and emergency response among the main topics ([newsletter, 3 Feb 2026](https://openaiglobalaffairs.substack.com/p/a-different-path-on-local-news)).
- **Gap:** no survey of how often people hear something and want to know.

**Closest found**
- **Citizen** (US): staff and software turn emergency radio into incident notes. Its listing says "Find out why police helicopters or fire trucks are in your area". This already fills the police and fire part, in the places it covers, in the US. **verified**
- **LAIT911** (Los Angeles, 67 ratings), **AirAssist Radar** (6): one city, or one source. **verified**
- **AnomalyTracker**: compares reports of booms with earthquake data, for research. Showed 0 reports in 30 days. **verified**
- **Boom.API** (4 ratings): predicts rocket sonic booms. **verified**
- **WhyChopper**, **copterbot** on GitHub: seen in results only, pages would not open. **reported**
- Sound-recognition apps name the kind of sound, not the event. **verified** for NoiseRadar and Hearscape.

I found nothing, in any language, that starts from "I just heard this" and gives one answer from several sources.

**What a general assistant cannot do.** It answers from web pages, which do not exist yet five minutes after a bang. Inference: I did not test this, and an assistant given live aircraft and power-cut feeds could do it.

**Searches (11):** English x 6 (one for GitHub and Hacker News), Japanese, German, Korean, Spanish, one on what assistants answer, plus App Store look-ups in four countries. Not done: a separate patent search.

**Best argument against.** Coverage. Many helicopters do not broadcast ([GIGA](https://www.giga.de/tech/50-000-empfaenger-weltweit-und-trotzdem-bleibt-ein-hubschrauber-ueber-eurem-dach-unsichtbar--01KJZ1BSJXRAGV46BMG9T9ZWTZ), **verified**), and live fire calls are public in few countries (inference). "I cannot tell" may be the commonest answer. Need is occasional. Citizen could widen.

**Verdict:** unsure. The joined-up form looks new; the largest part exists in the US. Odds: 5 of 10.

## Idea 3. What It Leaves Out

**What it is.** On any listing, advert or offer, it shows what similar pages tell you and this one does not: no photo of the bathroom, no total price, no word on noise or returns. It turns each gap into a question you can send with one tap.

**Reason it stayed unbuilt.** Sellers and the sites that live on their fees do not want it. People do not ask for it because the lack is the thing they do not notice.

**Evidence (I read this paper in full)**
- **verified** Mantel and others, Frontiers in Psychology, 2022. Four experiments, 476 people by the paper's count (three with US undergraduates: 39, then 113 of whom 93 finished, then 132; one with 192 online workers). In experiment 2, people in an ordinary mood rated a product with important facts missing 5.0 out of 7 for likelihood of buying. People first asked about the missing facts rated it 3.6. In experiment 3 it was 5.9 against 4.7. In experiment 4, ordinary-mood readers rated a restaurant with 5 facts as highly (5.5) as one with 13 (5.2).
- What it measured: stated intention to buy made-up products. Nobody bought anything. The paper is about mood; the prompt was its control condition. The samples are small.

**Can software do it?** **verified (abstract and introduction)** AbsenceBench (2025): good language models found deliberately removed lines with an F1 of only 69.6%, even with the original to compare. So asking a chatbot is weaker than it looks, and a build needs a checklist of what each kind of page normally states (inference). Models have improved since 2025; I did not find a newer score.

**Closest found**
- **PostingLens** (job adverts, June 2026, no ratings): reports "missing hiring details" and "questions worth asking before you apply". **verified**. This is the idea, for one kind of page.
- **FlagCheck** (no ratings): interview questions "based on what the JD is hiding". **verified**
- **Sift** (13 users), **BS Inspector** (4 users): check claims, not gaps. **verified**
- **Property Wizard for Rightmove** (274 users), **Hauscope** (150): fill gaps with outside data. **verified**

**Searches (8):** English x 4, Japanese, German, French, Chinese. The arXiv search was one of the English ones and also returned patents, which correct a seller's own advert. The two Firefox pages I tried refused to load.

**Best argument against.** It exists for job adverts with no users. A chatbot gives a fair answer to "what is missing here?". The people who most need it will not install a browser extension.

**Verdict:** new as a general tool, already here in slices. Odds: 4 of 10.

## Idea 4. Just Ask

**What it is.** At a hotel desk, a bank, a clinic or a shop, it tells you the one thing worth asking for there that is not advertised, how often people get it, and the sentence to say.

**Reason it stayed unbuilt.** The company that knows the answer gains by silence. Asking feels embarrassing.

**Evidence**
- **verified** LendingTree survey, 2024: 76% of cardholders who asked for a lower rate got it, but only 20% asked. 89% of those who asked had a late fee waived. 90% got an annual fee waived or cut ([LendingTree](https://www.lendingtree.com/credit-cards/study/issuer-requests/)). Self-report, US only, from a company that sells card leads. Those who ask may be those with good chances. I did not find the 2025 or 2026 figures.
- **verified (university summary, not the paper; the open copy would not download)** Flynn and Lake, 2008: people overestimated by 50% how many strangers they would have to ask to get a yes. The first studies compared a prediction with what then happened. They were favours between people, not companies.

**Closest found.** Dozens of articles ("17 hotel perks you can ask for"). I found no app. Bargaining and refund agents are near it.

**Searches (3 web, 4 App Store, two of which failed).** English only. This is below the bar of eight. Treat "I found none" as weak.

**Best argument against.** This is content, and a language model writes it for free. That is the pattern the project has seen fail again and again. Any assistant answers it when asked. If everyone asks, the answer becomes no.

**Verdict:** unsure. Odds: 4 of 10.

## Idea 5. Can They Hear Us?

**What it is.** Leave the phone in the hall or by the shared wall, go back and talk as you normally do. It plays back and writes out the words that got through.

**Reason it stayed unbuilt.** Used a few times, no income, and embarrassing to advertise.

**Evidence.** None gathered on how many people want this. The need is my inference from shared walls.

**Closest found**
- **QuietScore** (June 2026, 0 ratings): plays test tones through a speaker and scores a door from 0 to 50, with bands such as "conversation carries through" and "normal speech is muffled". Its listing names "whether calls can be heard next door". **verified**. It answers the same question with a number and needs a second speaker.
- **Hear Through Walls** (87 ratings since July 2026): streams the phone's microphone to earphones. **verified**

**Searches (2 web, 1 App Store; a second App Store search failed).** English only. Below the bar.

**Best argument against.** A voice recorder does it now. Few uses.

**Verdict:** a pleasant small tool, not a candidate. Odds: 5 of 10 that the word-by-word form is new.

## Thought of and killed

| Idea | What killed it |
|---|---|
| Find the beep: walk round and the phone leads you to the chirping alarm | ChirpHound (1 rating), FindThatCricket (6), NoiseRadar (0), Hearscape (0), Decibel Radar (0), all 2026. **verified** |
| Tap the gas bottle and hear how full it is | Tapane, released 13 December 2026, 0 ratings. LPG Sense and GasOK need a sensor. **verified** |
| Which reading glasses do I need, measured by the front camera | EyeQue MyReaderNumber (2022, 183 ratings, last update July 2023); a Japanese copy in October 2026 (0 US ratings). Nothing is different now. **verified** |
| This packet shrank | Shrunk (September 2026, 0 ratings), Dwindl (waiting list). **verified** |
| You already own one of these | "Stop Before You Buy" for games (15 users). Assistants with mail and photos can answer when asked (inference). |
| Point at the spot on your back and the phone photographs it | Miiskin has hands-free skin photos (**reported**). The finger-pointing part looks new, but I searched only twice. |
| Can I still undo it? | URLert lists recovery steps after a scam (**verified**). Order-cancel tools belong to shops. Assistants answer the rest. |
| Live help against a pushy salesman | TalkPilot and others would do it; it became idea 1. |
| Last look before the door (teeth, label, stain) | Any assistant with a camera does it when asked (inference). Not searched beyond the App Store. |
| How long will this queue take, from the camera | Small benefit; no product found in one App Store search. |
| What was that noise in my bedroom at 3am | Night sound recorders such as Sleep Talk Recorder exist (2,728 ratings). **verified** |
| Speaks first when you are stuck on a screen | Blocked on iPhone; the strand notes cover the Android rules. Not searched again. |
| Is this price only for me? | Needs other people's prices. Not one person alone. |
| Am I normal? answers from real surveys | Any assistant answers it (inference). Not searched. |
| Silent dictation by lip reading | Being worked on by large companies (**reported**, from memory). Not searched. |
| Who is right, me or the last person who said "it is the law" | Assistants answer when asked (inference). |

## A pattern worth reporting

- The "tiny app with no users" pattern now covers measuring apps as well as text apps. Between March and December 2026 at least ten appeared for the ideas above. **verified** for the ones named.
- Three products nearby do have users: Citizen (531,923 ratings), InTruth (10,000 users) and Kin (1,618 ratings in eight months). **verified**. All three work on something happening right now. **inference:** this is a better sign than novelty.

## What I could not do

- Read in full: Rogers and Norton (2011) and Flynn and Lake (2008).
- Open: Trustpilot's page on EyeQue, the GitHub pages for WhyChopper and copterbot, Firefox add-on pages, one customer-email survey page.
- Google Play was not checked, so Android use is not counted. Reddit and Product Hunt were not tried.
- About a third of my App Store searches returned an error, probably a rate limit. I say above where that matters.
- I tested no assistant or rival app by hand.
