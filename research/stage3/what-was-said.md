# Getting the most from a short conversation with a clinician or other professional: is the need already met?

Stage 3 notes, researched on 2026-12-25 (UTC). Every statement of evidence is tagged **verified** (I opened the source in this session and it states this), **reported** (a secondary source says so) or **inference** (my reasoning, or background knowledge I did not check). No fact in these notes came from stored memory.

A caution on "verified": the first 15 pages were read through the WebFetch tool, which returns a small model's answer about the page instead of the raw text. The rest were fetched with curl and read as extracted text, or came from PubMed records and from the Apple and Google store listings. Company figures are marked as such.

## The need

People need to say what they came to say in a short appointment, to understand and remember what was said and decided, and to know what to do next. The evidence is strongest for medical visits; the same holds for meetings with lawyers, advisers, officials and teachers.

I split the need into three jobs, because the tools that exist cover them unevenly:

- **A. Prepare**: arrive with the concerns and questions in order, and get them said.
- **B. Capture and understand**: have a faithful record of what was said and decided, in words the person can follow.
- **C. Act**: know the next steps and be able to share them with whoever helps at home.

## Search log (all on 2026-12-25)

**Places searched**: web search (US index); WebFetch for 15 pages until the shared hourly allowance ran out, then curl with bs4; PubMed (records and PMC full text); Apple iTunes lookup API (rating counts and release dates for 15 app ids); Google Play listings and Play search; Hacker News (Algolia API); GitHub repository search API; Reddit and Product Hunt (both refused, see "What I could not check").

**Searches by problem**

- percentage of patients who record doctor visits on smartphone, survey 2025 2026
- reddit: record doctor appointment app, transcribe, summarize, "what did the doctor say", forget everything
- site:reddit.com record doctor appointment, ChatGPT summarize, brain fog, forget what doctor said, app recommendation
- "after visit summary": how many patients read or look at it
- OpenNotes: how many patients read their visit notes, 2024 2025
- what share of older adults are accompanied to doctor visits by a family companion
- poll: percent of patients who write down questions before a doctor appointment
- survey 2025 or 2026: patients who recorded an appointment, AI notetaker
- hospital policy: patients recording appointments banned or prohibited, AMA ethics opinion
- patient-held paper records in low-income countries, patients keep their own notes
- India, Nigeria, Kenya: short consultation, app that explains the prescription after the visit, WhatsApp AI summary
- clients recording a meeting with a lawyer or financial adviser; parent-teacher conference notes app

**Searches by solution** (more than eight names): Abridge consumer app; Medcorder; Kin Health; Patiently, AlignCare, Visit Digest, DocNotes AI, Neatly, Shepard Health, AI Doctor Notes Recorder, MedMemoir, My Medical Records.ai (store lookups); AHRQ QuestionBuilder; Ask Me 3; question prompt lists (Cochrane); OpenNotes and OurNotes; MyChart after-visit summary; Epic Emmie; ambient AI scribes with patient summaries (Abridge, Epic AI Charting); ChatGPT Health and ChatGPT Record; Microsoft Copilot Health; Amazon Health AI; Ant Group AQ; Pixel Recorder, Apple Voice Memos and Notes, Samsung Voice Recorder; Plaud; Otter; HealthPAL (Dartmouth Open Recordings); Elwyn and Barr research on recording.

**PubMed searches**: accompaniment physician visits family companion older adults; after-visit summaries patient engagement ambulatory visits viewed (2025 on); patient recording clinical encounter smartphone prevalence survey (2020 on); ambient AI scribe patient-facing summary (2025 on); Elwyn patients recording clinical encounters; OurNotes pre-visit agenda (no hits); patient-held health records low-income middle-income countries systematic review; "Ask Me 3" patients questions; consultation recordings recall systematic review (no useful hit); OpenNotes after 7 years.

**Hacker News (Algolia)**: "record doctor visit app patients", "doctor appointment notes AI patients", "Abridge", "Medcorder".
**GitHub**: "doctor visit recorder", "medical appointment transcription", "patient visit notes ai", "appointment companion patient", and three longer variants.

## What exists

### 1. Kin (Kin Health Technologies), patient-side visit recorder

- **What it does for this need**: records the visit on the patient's phone and returns a plain-language summary and a to-do list; also visit preparation (write down questions for next time), reminders, and sharing with caregivers; English and Spanish. Covers A, B and C. (verified: App Store listing; TechCrunch 2026-05-18; AARP)
- **Adoption**: iOS 1,618 ratings, average 4.83, released 2026-04-23, last updated 2026-12-18 (verified: iTunes lookup API, 2026-12-25). Android "10K+" downloads, 177 reviews (verified: Google Play, 2026-12-25). Raised a $9M seed round led by Maveron in May 2026 (verified: TechCrunch). Recommended by AARP (verified).
- **Where it falls short**: adoption is in the tens of thousands of installs (inference from the store figures) against roughly a billion US office visits a year (inference, background figure not checked). It depends on the person remembering to start it and on asking the clinician; AARP's advice is to "ask for permission". It is free with no revenue yet: the company says it will "keep the app free of cost forever, and monetize via referrals to services such as specialists and labs" (verified: TechCrunch), which is an untested model. It is "not HIPAA-certified, as it is a patient-facing one" (verified: TechCrunch). It currently only shows notes from conversations it records; record import is planned (verified: TechCrunch).
- **Status**: active, eight months old. https://apps.apple.com/us/app/kin-record-doctor-visits/id6756894542

### 2. Medcorder, patient-side visit recorder

- **What it does**: records the visit, transcribes it (up to two hours), gives AI summaries, and shares recording and transcript with family by phone number. Covers B and C. (verified: App Store listing)
- **Adoption**: iOS 999 ratings, average 4.56, released 2018-07-06, updated 2026-11-05, free with no ads (verified: iTunes lookup API and listing). Android "10K+" downloads, 219 reviews (verified: Google Play). The 2019 launch story on Hacker News got 1 point and no comments (verified: HN Algolia).
- **Where it falls short**: eight years on the market and about a thousand iOS ratings. This is the clearest sign that a free, competent app for this job does not spread by itself (inference from the verified figures). No revenue model is visible (inference).
- **Status**: active, small. https://apps.apple.com/us/app/medcorder/id1392651594

### 3. The long tail of new visit-recorder apps (2024 to 2026)

- **What they do**: the same record, transcribe, summarise pattern.
- **Adoption** (verified: iTunes lookup API, 2026-12-25; Android from Google Play): Patiently: Doctor Visit Notes, 4 ratings (released 2025-08); AI Doctor Notes Recorder, 4 (2026-04); Doctor Notes, 8 (2025-05); Visit Digest, 0 (2026-10); AlignCare: Doctor Visit Notes, 20 on iOS and "1K+" downloads on Android (2026-03); Shepard Health, 5 (2026-03); Neatly: Record Doctor Visits, 8 (2025-10); DocNotes AI, 13 (2024-10); MedMemoir, 0 (2026-01); My Medical Records.ai, 6 on iOS and "100+" on Android (2026-02).
- **Where they fall short**: at least ten builders saw the same gap in two years and none has reached three figures of ratings. Building the summariser is now easy; getting it used is the hard part (inference).
- **Status**: active but negligible.

### 4. Built-in phone recorders with transcripts and AI summaries

- **What they do**: Google's Recorder on Pixel transcribes and, since the Pixel 8, summarises on the device with Gemini Nano; Samsung's Voice Recorder transcribes and summarises with Galaxy AI; the iPhone's Voice Memos transcribes, and a summary is available by sharing the recording to Notes. All three also transcribe and summarise phone calls. Covers B in a generic way. (verified: Tom's Guide comparison on an iPhone 15 Pro, Pixel 9 and Galaxy S25 Plus; Android Developers Blog 2024-08-27)
- **Adoption**: the capability is on the phone already at no cost. Samsung Voice Recorder shows "1B+" downloads and 298K reviews on Google Play (verified; it is preinstalled, so this measures reach and not use). Google says Recorder users use summaries "2 to 5 times daily" and saved recordings rose 24% after the feature (verified, company figure, 2024). I found no figure for how many people use these for appointments.
- **Where they fall short**: the only population figures I found on recording visits are old: in a 2018 US survey of more than 500 adults, 16% had recorded a clinic visit with permission and 3% secretly, while 63% were interested in doing so (verified: Dartmouth Institute news page reporting the JMIR study). In a self-selected UK sample in 2015 (130 completions), 15% had recorded secretly and 69% wanted to record (verified: PubMed abstract, [doi:10.1136/bmjopen-2015-008566](https://doi.org/10.1136/bmjopen-2015-008566)). So the tool is nearly universal and the practice is a minority one. The summaries are generic: three bullet points on Pixel and Samsung, no action list, no medical vocabulary help; the iPhone warned that its summariser was not designed for a two-speaker exchange and produced a muddled result in the test (verified: Tom's Guide). AI summaries need recent flagship phones (inference). Clinics push back: patients "are told they are 'not allowed' to record", and about 11 US states require all-party consent (verified as stated in a KevinMD commentary, June 2026; it is an opinion piece).
- **Status**: active, improving every year.

### 5. General recording products: Plaud and Otter

- **What they do**: record any conversation and return a transcript and summary.
- **Adoption**: Plaud says it has sold more than 2 million devices and passed $100M annualised subscription revenue (reported: TechCrunch 2026-06-16, company figures). Otter shows "5M+" downloads and 51.3K reviews on Google Play (verified).
- **Where they fall short**: both are sold to "professionals who take a lot of meetings" (verified: TechCrunch on Plaud). Plaud costs about $179 for the device plus a subscription beyond 300 free minutes (verified: TechCrunch). I found no evidence on use by patients or clients. A different job for a different buyer (inference).
- **Status**: active.

### 6. General AI assistants and their 2026 health modes

- **What they do**: ChatGPT Health (announced 2026-01-07; opened to all US adults on web and iOS on 2026-07-23) connects medical records (through b.well; Epic and Oracle Health systems) and Apple Health, and is described as helping people "understand recent test results, prepare for appointments with your doctor"; OpenAI says its current model "can help explain a visit note in plain language ... or prepare questions for a follow-up appointment" (verified: OpenAI post; Fierce Healthcare 2026-07-24). Microsoft Copilot Health (2026-03-12) reviews records from "more than 50,000" US provider organisations and helps "prepare for doctor appointments"; it launched behind a waitlist (verified: Fierce Healthcare). Amazon expanded its Health AI assistant (reported: Fierce Healthcare, HLTH). Covers A and the understanding half of B, and C when the visit note or summary is available.
- **Adoption**: KFF poll, 2026-02-24 to 03-02, 1,343 US adults: 32% used AI chatbots for health information or advice in the past year; 19% of all adults used AI to get explanations of medical tests, lab results or diagnoses; among AI health users, 41% said wanting to look up information before seeing a provider was a major reason; 13% of all adults have uploaded personal medical information "like test results or doctor's notes"; 58% of those who used AI for physical health later followed up with a doctor (verified: KFF). OpenAI says more than 300 million people a week ask ChatGPT health questions, up from 230 million in January 2026 (verified as a company figure: Fierce Healthcare; OpenAI). Microsoft says it handles more than 50 million health questions a day (verified as a company figure).
- **Where they fall short**: they do not hear the visit. ChatGPT's Record feature exists only in the ChatGPT Classic app for macOS on paid plans, with a two-hour limit (verified: OpenAI Help Center, page marked as updated six hours before I read it). So the assistant explains whatever the clinician wrote down, which is not the same as what was said, and only if the person has the note. Record connections are US-only and ChatGPT Health is not offered in the EEA, Switzerland or the UK (verified: OpenAI). 77% of US adults are concerned about the privacy of medical information given to AI tools (verified: KFF). In January 2026 OpenAI bought Torch, a startup that unified "lab results, medications and recordings from doctor visits" (reported: Fierce Healthcare), which suggests capture may come to ChatGPT (inference).
- **Status**: active and moving fast; this is the part of the landscape that changed most in 2026.

### 7. Patient portals, open notes and the after-visit summary (MyChart and others)

- **What they do**: give the patient the clinician's written summary and instructions, and since the 2021 Cures Act rule the full visit note. Covers B and C from the clinician's side.
- **Adoption**: in 2024, 77% of US individuals were offered online access to their records and 65% were offered and accessed it at least once in the year; 57% of those used an app; among portal users whose provider encouraged them (89% of those offered), 92% viewed test results and 82% viewed clinical notes, against 78% and 57% of those not encouraged (verified: ASTP/ONC Data Brief 77, HINTS 2024, self-report). KFF, September 2025, 1,334 adults: about three in four used a health care app or website in the past year, most often to access records or lab results (71%) (verified through the WebFetch summary; I did not check the base for the 71%). Among 22,947 note readers surveyed at three US systems, 65.8% rated note reading very important for remembering the plan of care and 37.7% had shared a note with someone (verified: PubMed abstract, [doi:10.2196/13876](https://doi.org/10.2196/13876); response rate 21.7%, so self-selected).
- **Where they fall short**: behaviour measured from logs is much lower than self-report. In 6,262,623 ambulatory visits at a large academic system (UCSF authors), the digital after-visit summary was opened for 20.8% of visits in 2018 and 37.6% in 2023, so it went unviewed in 62.4% of encounters; engagement was 15 percentage points lower for non-English speakers, and lower for men and for Medicare and publicly insured patients (verified: PubMed abstract, JAMA Network Open 2026, [doi:10.1001/jamanetworkopen.2026.15020](https://doi.org/10.1001/jamanetworkopen.2026.15020)). At Erie County Medical Center in Buffalo, 13.1% of portal registrants viewed any outpatient note over 14 months, in line with earlier studies at 13.7% and 16.2% (verified: PMC full text, [doi:10.2196/55982](https://doi.org/10.2196/55982)). Only 7% of individuals used an app to combine records from several portals, though 59% have more than one portal (verified: ASTP brief). The summary records what the clinician chose to write, much of it templated (surgeons 63.6% templated text in the JAMA Network Open study, verified), and it does nothing for job A. All of this is a United States picture.
- **Status**: active, near-universal supply in the US, minority use per visit.

### 8. Epic's Emmie in MyChart

- **What it does**: an AI assistant inside MyChart that lets patients "ask questions about their health records and receive immediate, personalized responses grounded by information in their chart"; announced in August 2025 "to help patients schedule medical visits and then prepare for them"; expanded in 2026 to billing questions and text message (verified: Epic newsroom 2026-08-31; Fierce Healthcare 2026-02-05).
- **Adoption**: Epic says 85% of its customers are live with generative AI "across Art, Emmie and Penny" (verified as a company figure that lumps three products together); Epic holds about 42% of the US hospital market (reported: Fierce Healthcare). I found no patient usage figure for Emmie.
- **Where it falls short**: the published results are about billing and scheduling messages, not about visit preparation or recall (verified: Fierce). It sits behind the portal, so it inherits the portal's reach and its gaps (inference).
- **Status**: rolling out health system by health system. https://www.epic.com/software/emmie (refused my request; read through Epic's newsroom post instead)

### 9. Ambient AI scribes that also draft a patient summary

- **What they do**: the clinician's software records the visit and drafts the note and a plain-language patient summary for the clinician to review and send. At Sutter Health the Abridge tool "generates a summary in less medical speak but patient-friendly language" that "can be shared directly with the patient" after review (verified: AMA Update, 2025-07-21). Abridge writes the summary at an 8th-grade reading level (reported: eMarketer 2024-11-07). Covers B and C if the summary is sent and read.
- **Adoption**: Abridge says it is live at more than 300 health systems and supports more than 100 million conversations a year (verified as a company figure: Abridge press release 2026-06-11). Epic released its own built-in AI Charting in February 2026 (verified: Fierce Healthcare). In a UC Davis survey of about 1,900 patients, 48% thought an AI scribe a good solution, 33% were neutral and 19% had concerns (verified: UC Davis Health, December 2025).
- **Where it falls short**: I found no figure for how many patients are sent these summaries or read them, and no study showing better recall. They travel through the same after-visit summary and portal channel that goes unopened for most visits (inference from item 7). The recording itself is not given to the patient; at UC Davis it "disappears within 10 days" (verified). The buyer is the health system and the product is built to save clinician time (verified: Abridge release). Nothing here helps with job A.
- **Status**: growing fast; likely the default in US health systems within a few years. Paul Barr's group wrote that they "fully expect clinic visit recordings to become routine in the next five years" (verified: Geisel News Q&A, January 2025).

### 10. Question prompt lists, AHRQ QuestionBuilder and "Ask Me 3"

- **What they do**: help the patient decide and write down what to ask. Covers A.
- **Adoption**: AHRQ Question Builder on Google Play: "5K+" downloads, 10 reviews, updated 2026-08-26; on iOS, 8 ratings since its release on 2019-03-11 (verified: Google Play; iTunes lookup API). I found no usage figure for Ask Me 3, a pamphlet and poster campaign.
- **Where they fall short**: a Cochrane review of 33 trials with 8,244 patients found "small increases in question asking and patient satisfaction" and concluded the interventions "do not have other clear benefits" (verified: Cochrane plain-language summary). The Ask Me 3 studies I could open are small and show little change (verified: PubMed abstracts, [doi:10.1331/JAPhA.2008.07073](https://doi.org/10.1331/JAPhA.2008.07073)). A free government app for this job has reached a few thousand phones in seven years (verified figures above).
- **Status**: active, marginal. https://www.ahrq.gov/questions/question-builder/index.html

### 11. Ant Group's AQ (China)

- **What it does**: an AI health app for doctor recommendations, hospital appointment booking and online consultations, now adding daily health tracking (reported: TechRepublic 2026-09-14).
- **Adoption**: 150 million users and nearly 20 million health enquiries a day (reported, company figures, September 2026).
- **Where it falls short**: the description I could read is about finding care and health coaching, not about preparing for or recalling an in-person visit (reported). I could not open Ant's own releases, so I cannot say whether it explains visit records.
- **Status**: active, very large; an adjacent product.

### 12. Research platforms: HealthPAL and the Open Recordings group (Dartmouth)

- **What they do**: clinic-provided recordings with AI highlighting of key visit information and links to trusted resources (verified: Geisel News Q&A).
- **Adoption**: research use only. In a three-site feasibility trial with 91 older adults, 85% of those given recordings accessed them and retention was 98%; mental health scores were better at three months, and "a larger trial is needed to determine the impact" on health outcomes (verified: PubMed abstract, [doi:10.1016/j.pec.2024.108574](https://doi.org/10.1016/j.pec.2024.108574)).
- **Where it falls short**: not a product anyone can get (inference).
- **Status**: active research; two larger trials under way (verified: Geisel News).

### 13. Professional-side AI notetakers in law, financial advice and consulting

- **What they do**: record the client meeting for the professional's file.
- **Where they fall short for this need**: every result I found was sold to the professional (lawyer, adviser, consultant); I found no client-side or parent-side product and no adoption data for one (verified as a search result pattern, not as a market fact). A different job.

## What people do without software

- **Bring someone.** According to a meta-analysis indexed in PubMed, the weighted mean rate of accompaniment to routine adult medical visits was 37.6% across 13 studies; accompanied visits were longer and clinicians gave more biomedical information; of five studies with patient outcomes, two favoured accompaniment, three were inconclusive and none was unfavourable (verified: [doi:10.1016/j.socscimed.2011.01.015](https://doi.org/10.1016/j.socscimed.2011.01.015)). Among US community-dwelling adults aged 65 and over in 2006, 18.6% were accompanied only and 12.7% were accompanied and received task help; three-quarters were still accompanied a year later, nearly always by the same person (verified: [doi:10.1111/j.1532-5415.2011.03770.x](https://doi.org/10.1111/j.1532-5415.2011.03770.x)). A patient on a multiple sclerosis forum: "If it weren't for my hubby going to neurology appointments with me, I wouldn't 'remember' much" (verified: HealthUnlocked). This is common, free and probably the best workaround, but it is unavailable to people who live alone or whose relatives work, and the data are old.
- **Write a list.** Patients who bring a written list are older, more often retired, have more chronic disease and more visits, and perceive more memory loss; "the list serves as a memory aid to make the most of the visit" (verified: J Fam Pract 2014, 54 list users, Israel). In a study of 106 well elderly people in Iowa, 55.2% said they made or planned to make a list of concerns for their pharmacist and 27.9% brought a friend or relative (verified: PubMed abstract, same Ask Me 3 study as above). I found no national figure for how many patients bring a list. Quality: prompt lists raise question-asking a little (Cochrane, above).
- **Take notes or keep the printout.** The printed after-visit summary is standard in US practice (inference); printing it was associated with lower digital engagement, 31.6% against 38.8% (verified: JAMA Network Open abstract). No evidence found on how often paper summaries are read.
- **Patient-held paper records in low- and middle-income countries.** A systematic review found six observational studies in four countries; "most patients carry PHRs to healthcare visits", but in the one study that checked, only 41% (161 of 395) of the booklets were complete for diagnosis, treatment and follow-up, and no study reported health outcomes (verified: PubMed abstract, [doi:10.1136/bmjopen-2020-046965](https://doi.org/10.1136/bmjopen-2020-046965)). So where visits are shortest, the common tool is a booklet the clinician fills in, often incompletely.
- **Record on the phone without an app made for it**, sometimes without asking. In south-west China, 90.2% of 306 emergency physicians had met patient-initiated recording in the past year, mostly covert, and saw it as defensive evidence-gathering more than as an aid to understanding (verified: PubMed abstract, [doi:10.1186/s12910-026-01430-6](https://doi.org/10.1186/s12910-026-01430-6)).
- **How good is all this?** The headline failures in the need statement (most information forgotten, misunderstanding rarely noticed) were measured in settings where companions, lists and printouts already existed (inference). A second problem is that people do not feel the gap: in a 2017 German survey of 6,105 adults, over 90% said they had understood their doctor's explanations (verified: PubMed abstract, [doi:10.2147/PPA.S202748](https://doi.org/10.2147/PPA.S202748)), and as one forum member put it, "how do you know what you've forgotten?" (verified: HealthUnlocked). Low felt need is consistent with low uptake of every tool above (inference).

## Abandoned attempts and why they died

- **Abridge's consumer app (2018 to 2025).** Abridge's own page says "The app will no longer be available after August 18, 2025", with export requests accepted until 2025-12-31 and all data deleted by 2026-01-30; "The clinician app is not affected" (verified: abridge.com/patients). The app id no longer resolves in Apple's lookup API (verified). Why: Sacra's analysis says the company's go-to-market "evolved from an initial focus on gathering data through a free consumer-facing app to an enterprise sales motion targeting large health systems", with an estimated $100M annual recurring revenue by May 2025 (reported: Sacra). Health systems pay to save clinician time; patients did not pay (inference). One forum user believed the app cost "$250 a month" (verified as her statement; almost certainly a confusion with clinician pricing, inference).
- **Torch.** A startup unifying lab results, medications and recordings from doctor visits, bought by OpenAI in January 2026 (reported: Fierce Healthcare). Absorbed, not failed.
- **AHRQ QuestionBuilder.** Alive but with negligible reach (figures above). An Inspector General audit in December 2024 found the agency had not followed all its own vetting rules before release; the app's security controls were "generally effective" (verified: HHS OIG). Not the cause of low use; low use looks like a distribution problem (inference).
- **Medcorder** has survived eight years at very small scale (above). Not dead, but it is the control case: free, working, well rated, unused.
- **Open-source**: nothing. The most-starred relevant GitHub repositories I found have one or two stars (verified: GitHub search API).
- I could not find a founder's post-mortem for any patient-side visit recorder.

## Signs of demand

- 63% of US adults were interested in recording a future visit (2018; verified, Dartmouth news page). 69% in a self-selected UK sample (2015; verified, PubMed abstract).
- When a clinic hands older adults the recording, 85% open it (verified: Barr trial abstract).
- 37.7% of note readers shared a note with someone else, and two-thirds said notes were very important for remembering the plan (verified: OpenNotes survey abstract).
- 41% of US adults who use AI for health say looking things up before seeing a provider was a major reason; 13% of all adults have uploaded test results or doctor's notes to a chatbot despite privacy worries (verified: KFF, March 2026).
- OpenAI's health product lead: "Chat has been really helpful for people in preparing for those doctor appointments" (verified as a company statement: Fierce Healthcare).
- Kin reached 1,618 iOS ratings in eight months and raised $9M; at least ten other teams shipped the same idea in 2024 to 2026 (verified store data; TechCrunch).
- AARP ran a how-to article on recording visits with a phone (verified).
- Weak or absent signals: no Hacker News thread with traction; Reddit could not be read; no evidence of anyone paying for a patient-side product.

## The strongest case that the need is already met

In the United States, a patient in late 2026 can get all three jobs done at no cost with things they already have. Before the visit, a free chatbot will turn a muddle of worries into an ordered list of questions, and a third of adults already use chatbots for health, many of them specifically before seeing a provider. During the visit, the phone in their pocket will record and transcribe, and a free app with a 4.8 rating will turn that into a plain summary and a to-do list in two minutes. After the visit, three-quarters of people are offered a portal and two-thirds use one; it holds an after-visit summary and the full note, increasingly drafted by an AI scribe in patient-friendly language, and an assistant inside the portal or in ChatGPT will explain it. Two-thirds of people who read their notes say it helps them remember the plan. Add the oldest tool, a relative in the room, which more than a third of adult visits already have. On this view nothing is missing but the habit, and no new product fixes a habit.

## The strongest case that it is not

Supply is not use. The record of the visit that most patients are given went unopened for 62% of visits in the largest study I found (one academic system), with engagement 15 points lower among people who do not speak English. The dedicated apps that do the whole job have a few tens of thousands of installs after as long as eight years, and the best-known one left the consumer market in 2025. The widely used tools each do a different part: portals and summaries show what the clinician wrote, not what was said; chatbots explain documents but were not in the room; phone recorders capture but give a generic summary and are used by a minority, partly because asking to record is awkward and sometimes refused. Nothing widely used covers the moment itself: getting the concerns said in a five-minute visit, and catching a misunderstanding the person does not know they have. Outside the US and a few rich systems there is no portal, no summary and no scribe, and the shortest visits in the world are backed by a paper booklet that is complete less than half the time. For lawyers, advisers, officials and teachers I found nothing on the client's side at all.

## Verdict

**Partly met by widely used tools.**

The understanding and next-steps part of the need is partly met in the United States by tools with real reach: portals and after-visit summaries (opened for about 38% of visits at one large academic system in 2023), open notes, and general AI chatbots (19% of adults use them to explain results or diagnoses). Preparation is partly met by chatbots, lists and companions. The capture part, a faithful record of what was said that the person keeps, exists as free and good software (Kin, Medcorder, built-in recorders) but with little adoption, and is being taken over from the clinician's side by ambient scribes. So the honest reading is not "a gap nobody has seen". Many have seen it; the tools exist and are free; what fails is uptake at the moment of the visit, and a business model for the patient side. The remaining open ground is (1) the trigger and permission problem during the visit, (2) people with no portal: most of the world, and (3) non-medical appointments. The window is also closing from above: OpenAI, Microsoft, Epic and Abridge all shipped patient-facing pieces in 2026.

**What a new attempt would have to do differently**: summarising is solved and free, so it would have to win on presence at the moment (no remembering, no awkward ask, clinician acceptance) or serve the people the incumbents do not reach (cheap phones, other languages, no portal, non-medical meetings), and it would need a way to pay for itself that no patient-side product has yet shown.

## What I could not check

- Reddit (HTTP 403) and Product Hunt (HTTP 403), so the "is there an app for" threads are represented only by one HealthUnlocked thread.
- The University of Michigan National Poll on Healthy Aging report on health care companions (HTTP 403), so companion figures rest on 2006 to 2011 data.
- Epic's Emmie product page and a TechTarget feature on it (403); MDLinx on patients recording visits (403); Business Wire releases from Ant Group (403); an Epocrates summary of the after-visit summary study (500); a 2026 JMIR Medical Informatics paper and a JABFM paper returned no text; STAT's 2020 article on Abridge is paywalled; Apple's review feed returned no reviews.
- Any survey newer than 2018 of how many patients record visits, with or without AI.
- How many patients are sent, and read, the patient summaries drafted by ambient scribes; whether those summaries improve recall.
- Usage of ChatGPT Health, Copilot Health, Amazon Health AI and Emmie specifically for visit preparation or recall; I have only company statements.
- Google Gemini, Claude, Apple Health, Samsung Health, WhatsApp, WeChat and Alipay hospital mini-programs: not opened this session. Whether AQ explains visit records.
- DAX, Nabla and Heidi patient-summary features; OurNotes status; teach-back uptake by clinicians.
- The UK, Europe, India and Africa beyond the single systematic review; whether anything like an after-visit summary is routine there.
- Non-medical settings: I found only professional-side tools and no data on what clients do.
- The WebFetch allowance (shared across agents) ran out after 15 pages; pages read by curl may be missing content that loads by script.
- The figure "about a billion US office visits a year" and "AI summaries need recent flagship phones" are background knowledge, not checked.

## Sources

Opened and read in this session (PubMed records are cited with their DOIs):

1. Abridge, patient app discontinuation notice: https://www.abridge.com/patients
2. Medcorder, App Store: https://apps.apple.com/us/app/medcorder/id1392651594
3. Kin, App Store: https://apps.apple.com/us/app/kin-record-doctor-visits/id6756894542
4. Apple iTunes lookup API (15 app ids): https://itunes.apple.com/lookup?id=1392651594,6756894542,6748413070,6760372415,6743381914,6760957812,6755509152,6758175240,6753769011,6670340785,6755522007,6757810301,1455119729,1446432189,1580370720&country=us
5. Google Play: Medcorder https://play.google.com/store/apps/details?id=co.medcorder.app ; Kin https://play.google.com/store/apps/details?id=com.meetkin.android ; AlignCare https://play.google.com/store/apps/details?id=com.aligncareai.aligncare ; Samsung Voice Recorder https://play.google.com/store/apps/details?id=com.sec.android.app.voicenote ; Otter https://play.google.com/store/apps/details?id=com.aisense.otter ; AHRQ Question Builder https://play.google.com/store/apps/details?id=gov.ahrq.qata
6. TechCrunch, Kin Health raises $9M (2026-05-18): https://techcrunch.com/2026/05/18/kin-health-raises-9m-to-build-an-ai-notetaker-for-patients/
7. AARP, Forgot What the Doctor Said? Your Phone Can Help: https://www.aarp.org/personal-technology/tech-guru-record-doctor-visit/
8. OpenAI, Introducing ChatGPT Health: https://openai.com/index/introducing-chatgpt-health/
9. Fierce Healthcare, OpenAI makes Health in ChatGPT widely available (2026-07-24): https://www.fiercehealthcare.com/ai-and-machine-learning/openai-makes-health-chatgpt-widely-available-moving-deeper-consumer-health
10. OpenAI Help Center, ChatGPT Record: https://help.openai.com/en/articles/11487532-chatgpt-record
11. Fierce Healthcare, Microsoft unveils Copilot Health (2026-03-12): https://www.fiercehealthcare.com/ai-and-machine-learning/microsoft-unveils-copilot-health-ai-health-companion-consumers
12. HLTH, The Patient-Facing Health Copilot Race (2026-05-12): https://hlth.com/insights/articles/the-patient-facing-health-copilot-race
13. KFF, Use of AI for Health Information and Advice (2026-03-25): https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-ai-for-health-information-and-advice/
14. KFF, Public Use and Trust in Health Care Apps and Websites (2025-10-24): https://www.kff.org/public-opinion/poll-finding/kff-health-tracking-poll-public-use-and-trust-in-health-care-apps-and-websites/
15. ASTP/ONC Data Brief 77, Individuals' Access and Use of Patient Portals and Smartphone Health Apps, 2024: https://www.healthit.gov/sites/default/files/2025-06/2024-HINTS-Patient-Access-DB77_508.pdf
16. Halvorson et al., Patient Digital Engagement With After Visit Summary in Ambulatory Care, JAMA Netw Open 2026 (PubMed): https://doi.org/10.1001/jamanetworkopen.2026.15020
17. JUCM summary of the same study (2026-06-01): https://www.jucm.com/do-patients-read-after-visit-summaries-urgent-care-shows-best-engagement/
18. Insights and Trends in Open Note Access, JMIR 2024 (PubMed, PMC full text): https://doi.org/10.2196/55982
19. Walker et al., OpenNotes After 7 Years, JMIR 2019 (PubMed): https://doi.org/10.2196/13876
20. Open Notes Labs: https://opennoteslabs.org/
21. eMarketer, OpenNotes and Abridge partner on AI visit summaries (2024-11-07): https://www.emarketer.com/content/researcher-opennotes--abridge-partner-enhance-ai-generated-patient-visit-summaries
22. AMA Update, How EHR AI is changing medical summaries (2025-07-21): https://www.ama-assn.org/practice-management/digital-health/how-electronic-health-record-ai-changing-medical-summaries
23. Abridge press release (2026-06-11): https://www.abridge.com/press-release/patient-centered-clinician-intelligence-platform-keynote
24. Sacra, Abridge: https://sacra.com/c/abridge/
25. Contrary Research, Abridge: https://research.contrary.com/company/abridge
26. Fierce Healthcare, Epic's AI scribe goes live (2026-02-05): https://www.fiercehealthcare.com/ai-and-machine-learning/epic-rolls-out-ai-charting-and-more-built-automation-clinicians-and
27. Epic newsroom, Community Health Network adopts Emmie (2026-08-31): https://www.epic.com/epic/post/community-health-network-adopts-emmie-an-ai-assistant-in-mychart-to-enhance-patient-experience/
28. UC Davis Health, Exploring how patients feel about AI transcription (December 2025): https://health.ucdavis.edu/medical-school-research/news/headlines/exploring-how-patients-feel-about-ai-transcription/2025/12
29. Dartmouth Institute, public and physician attitudes on recording clinical visits (2018): https://healthsciences.dartmouth.edu/news-events/dartmouth-institute-study-reveals-public-physician-attitudes-on-recording-clinical-visits
30. Elwyn, Barr, Grande, Patients recording clinical encounters, BMJ Open 2015 (PubMed): https://doi.org/10.1136/bmjopen-2015-008566
31. Barr et al., feasibility of sharing audio-recordings of clinic visits with older adults, Patient Educ Couns 2025 (PubMed): https://doi.org/10.1016/j.pec.2024.108574
32. Geisel News, Q&A with Paul Barr (2025-01-28): https://geiselmed.dartmouth.edu/news/2025/amplifying-the-voice-of-patients-and-the-opportunities-with-ai-powered-visit-recording-q-a-with-paul-barr-phd-msc/
33. Jin et al., patient-initiated recording in emergency departments, south-west China, BMC Med Ethics 2026 (PubMed): https://doi.org/10.1186/s12910-026-01430-6
34. KevinMD, Recording medical visits is your legal right (June 2026): https://kevinmd.com/2026/06/recording-medical-visits-is-your-legal-right.html
35. Tom's Guide, AI transcription tools on iPhone, Galaxy and Pixel: https://www.tomsguide.com/phones/i-tested-the-ai-transcription-tools-for-iphone-vs-samsung-galaxy-vs-google-pixel-heres-the-winner
36. Android Developers Blog, Recorder and Gemini Nano (2024-08-27): https://android-developers.googleblog.com/2024/08/recorder-app-on-pixel-sees-boost-in-engagement-with-gemini-nano.html
37. TechCrunch, Plaud tops $100M ARR after shipping over 2M notetakers (2026-06-16): https://techcrunch.com/2026/06/16/plaud-says-its-software-business-topped-100m-in-arr-after-shipping-over-2m-ai-notetakers/
38. Cochrane, Interventions before consultations for helping patients get the information they require: https://www.cochrane.org/evidence/CD004565_interventions-healthcare-consultations-helping-patients-get-information-they-require
39. HHS OIG report on the AHRQ Question Builder app (December 2024): https://oig.hhs.gov/reports/all/2024/some-hhs-requirements-for-vetting-mobile-apps-were-not-followed-prior-to-the-release-of-the-ahrq-question-builder-app/
40. Miller et al., the Ask Me 3 program, JAPhA 2008 (PubMed): https://doi.org/10.1331/JAPhA.2008.07073
41. Tille et al., Patients' understanding of health information in Germany, 2019 (PubMed): https://doi.org/10.2147/PPA.S202748
42. Wolff and Roter, Family presence in routine medical visits: a meta-analytical review, Soc Sci Med 2011 (PubMed): https://doi.org/10.1016/j.socscimed.2011.01.015
43. Wolff et al., Going it together, J Am Geriatr Soc 2012 (PubMed): https://doi.org/10.1111/j.1532-5415.2011.03770.x
44. Naimer et al., patients who bring a list to their office visit, J Fam Pract 2014: https://www.mdedge.com/content/what-you-should-know-about-patients-who-bring-list-their-office-visit
45. Joseph et al., patient-held health records in low- and middle-income countries, BMJ Open 2021 (PubMed): https://doi.org/10.1136/bmjopen-2020-046965
46. HealthUnlocked, My MSAA Community, Medical Appointment Recording Apps: https://healthunlocked.com/mymsaa/posts/151083989/medical-appointment-recording-apps
47. TechRepublic, Ant Group's AQ reaches 150M users (2026-09-14): https://www.techrepublic.com/article/news-ant-group-aq-150-million-users-ai-health-china-apac/
48. Hacker News search (Algolia): https://hn.algolia.com/api/v1/search?query=Medcorder&tags=story
49. GitHub repository search: https://api.github.com/search/repositories?q=patient+visit+notes+ai&sort=stars&order=desc
50. Michalopoulou et al., Implementing Ask Me 3, J Cult Divers 2010 (PubMed record, no DOI listed; PMID 20586368)
