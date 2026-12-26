# Wave 3: what died because "it needed a device nobody wanted to buy, charge or wear"

Kept by the researcher, 26 December 2026. Tags: **verified** (source opened and says so), **reported** (a secondary source or a result title says so), **inference** (own reasoning).

## 1. The change, as fact

- iPhone, Mac, Apple Watch: an outside app can read head movement from AirPods-type earphones (`CMHeadphoneMotionManager`, iOS 14 and later, macOS 14, watchOS 7) and, since iOS 18, whether the wearer walks, runs or is still (`CMHeadphoneActivityManager`). It must ask permission. **verified**: https://developer.apple.com/documentation/coremotion/cmheadphonemotionmanager.md , https://developer.apple.com/documentation/coremotion/cmheadphoneactivitymanager.md , https://developer.apple.com/documentation/coremotion/getting-motion-activity-data-from-headphones.md ("AirPods Pro 2 or AirPods 4")
- AirPods sleep detection (iOS 26): there is NO public interface. A meditation-app maker reports that sessions stop after 15 to 20 minutes, that the app only sees "a standard pause command", and cannot tell why; same on the iOS 27 beta; no answer from Apple on the stored copy. **verified** as his statement: https://developer.apple.com/forums/thread/842375 . So the change is smaller than the brief says, though a pause nobody pressed is itself a hint of sleep (**inference**).
- Apple Watch at night: an Apple engineer (May 2026) says there is no sanctioned way, outside a workout, for an app to know within minutes that the wearer fell asleep, and that a workout session for sleep tracking is "most likely not appropriate". Recorded movement data came back empty for the hours the watch itself judged as sleep (developer's test). **verified**: https://developer.apple.com/forums/thread/827920

## Working notes (written as found)

- JINS MEME (Japan, 2015 and 2021 models, glasses that sensed blinks and posture): consumer sales ended 27 March 2024, app support to end August 2025. Stated reason: to concentrate on new eyewear research, not that nobody wore it. **verified**: https://www.fashionsnap.com/article/2024-03-13/jins-meme-close/
- Here One (Doppler Labs, 2017): about 25,000 sold against several hundred thousand planned, battery at most half of rivals'; founders say they could not raise money for another complex hardware product. **verified** (as reported by) https://www.trendingtopics.eu/hardware-is-too-hard-wenn-gadget-startups-trotz-millionen-investments-scheitern/ ; the chief executive names no single cause. **verified**: https://www.wareable.com/hearables/why-doppler-labs-shut-down-interview-932 ; a firmware engineer blames strategic decisions and a rushed schedule. **verified**: https://mattsills.github.io/2018/09/10/lessons
- Wrist eating detector (lsusr, about 2015 to 2021, never sold): six years without pay, "startups are hard". Not a hardware cause. **verified**: https://www.lesswrong.com/posts/PrSWKSFxEtFBZ7Xbj/the-machine-that-broke-my-heart
- Snoring nudged on the wrist (Hupnos, ZEEQ, SnoreCircle): falls. Sleep Cycle added it to the watch in 2018 (**reported**, 9to5mac title); Koala Nap has 348 US, 84 GB ratings; Acquiesco 2; SnoreBuzzer 0 US (26 Dec 2026, **verified**, Apple lookup).
- Sound made by your own breath (2breathe, Israel, belt, 2016): no stated reason for its end found; app gone from six stores' lookup (**verified**). Living copies need no belt: VaYou 684 DE, 96 US, 46 GB ratings; Breathscape 198 US; Breath Player 49 US. Falls as new.

## 1b. The change, continued

- iPhone, iPad, Mac since version 26: an outside app can turn speech into text on the device, and can ask for a time code on the words (`audioTimeRange`). **verified**: https://developer.apple.com/documentation/speech/speechtranscriber.md , https://developer.apple.com/documentation/speech/speechtranscriber/resultattributeoption.md . It works only on devices and languages that Apple lists.
- Same systems: a photographed page can be read as words, lines and paragraphs with their places (`RecognizeDocumentsRequest`). **verified**: https://developer.apple.com/documentation/vision/recognizedocumentsrequest.md . The page does not promise good reading of handwriting; that must be tested.
- Not checked for lack of page openings: Android earphone sensors, movement sensing by home routers and lamps, satellite messaging, ranging radios, live heart rate from earphones. Titles of developer threads suggest that outside apps meet limits on the last (**reported**, title only: https://developer.apple.com/forums/thread/855185).
- **Verdict on the brief.** The change is smaller than described. Head movement is open and has been since 2020 (not new). Sleep onset, the most wanted signal, is closed on the earphones and closed on the watch.

## 2. The dead, and what killed them

Target was twenty with a stated cause of this kind. **Not reached.** Eighteen are listed; for only a few does a source say that the object itself was the cause. That is a finding: makers blame money, rivals or their own decisions, and "wrong hardware" is mostly what onlookers say.

| Product | Years | What it did | Stated cause, and by whom | Does the change remove it? |
|---|---|---|---|---|
| Livescribe pens | 2007 on; new line since 2025 | tap a handwritten word, hear what was said then | Former employee: "undone by a combination of bad internal decisions combined with a market that changed from underneath them" (**verified**, https://news.ycombinator.com/item?id=42711827). Owners: "requires special paper", "kinda bulky in the hand" (**verified**, items 3227175, 19557297) | the pen and the paper, yes; the move to tablets, no |
| Here One | 2017 | choose which sounds you hear | no money for "ein weiteres, komplexes Hardware-Produkt"; about 25,000 sold (**verified**, Trending Topics) | no: outside apps cannot get into the earphones' sound path (judged before) |
| Celluon Magic Cube | about 2011 | laser keyboard on any table | reviewer: "The concept works, but the reality does not"; no feedback, wrong keys (**verified**, https://www.neowin.net/reviews/review-celluon-magic-cube-laser-keyboard/) | no: a bare table still gives no feedback |
| Samsung SelfieType | shown 2020 | table typing seen by the front camera | never sold as far as found; reason not known | unknown |
| Wii Fit, Wii Fit U | 2007 to 2010s | balance play on a board | 43.8 million, then about 860,000; "unreasonable number of peripherals" (Polygon), "Don't I already own this?" (**verified** as quoted, https://www.inverse.com/gaming/wii-fit-u-10-year-anniversary) | the board, yes; the boredom, no |
| Leap Motion | 2013 to 2019 sale | hand control by a small box | about 500,000 sold, far below plan (**verified**, Wikipedia); onlookers: never worked out what it was for | no |
| Kinect | 2010 to 2017 | body play | onlooker: "no killer app" (**verified** as a comment, item 8311337) | phone cameras do it, and used apps exist |
| JINS MEME | 2015 to 2024 | glasses that sense blinks and posture | maker: to concentrate on other eyewear (**verified**) | not the cause |
| Recon Jet | to 2017 | sports glasses | Intel closed it (**verified**, Wikipedia); reason not given | not known |
| Amazon Dash button | 2015 to 2019 | one press to reorder | maker: made unnecessary by automatic reordering (**verified**, Wikipedia) | not this cause |
| Bose AR | 2018 to 2020 | sound that knows where you face | "didn't become what we envisioned" (earlier notes) | not a cause |
| Ossic X | 2016 to 2018 | sound fixed in the room | company ran out before delivery (**reported**, titles) | built into earphones now |
| Bragi Dash | 2014 to 2019 | earphones that coach and take nods | hardware business sold, moved to licences (**reported**, title) | nods can be read; no wish found |
| Zeo | 2009 to 2013 | headband for sleep | company closed; owners kept repairing theirs (**verified** as comments, 6843925, 6111265); cause not found | watches do it |
| Dreem | about 2017 to 2023 | headband for deeper sleep | cause not found; one owner sent it back over accuracy (**verified** as a comment, 37260413) | brain waves are not readable from ordinary earphones |
| 2breathe | 2016 on | belt that turned breath into guiding sound | cause not found; app gone from six stores | yes, and used copies exist |
| Eating detector by lsusr | about 2015 to 2021 | wrist band that knew you were eating | "startups are hard"; six years unpaid (**verified**) | not this cause |
| Snoring gadgets | 2016 to 2020 | nudge the snorer | cause not found | Sleep Cycle and Koala Nap do it |

HabitAware's Keen bracelet is not dead: its app was updated in January 2026 (9 US ratings). **verified**, Apple lookup.

## 3. The ones tested

### Kept: The page that plays back

**What.** You write on any paper with any pen while the phone lies there recording. Afterwards you photograph the page, touch a line, and hear the moment you wrote about.

**Who tried.** Livescribe, from 2007: 400,000 pens by July 2010 (**verified** by the earlier census, https://en.wikipedia.org/wiki/Livescribe). It needed a special pen and dotted paper. On 26 Dec 2026 its two older apps, Livescribe+ and LivePen, are absent from the US, GB, JP and DE stores (**verified**, Apple lookup), though the maker's page says LivePen keeps working while new features stop by 31 August 2025 (**verified**, https://us.livescribe.com/pages/faq-about-inq-for-livepen-customers). The new pen's app, inq, has 23 ratings US (3.4), 10 GB, 2 DE, 0 JP. So it is stalled, not dead.

**What people said.** "probably the best feature was you could point at your writing and it would fast-fwd/rewind the audio to the moment in time that you wrote that word" (2019, **verified**, item 19557297). "it has saved me on many occasions" (2014, item 7963372). "incredibly useful" (2012, item 4432781). At Maynooth, Ireland, 74 pens were lent to students with disabilities over four years; most of the 38 studied kept using them. Complaints: "Bulkiness of pen", "A noticeable support", "Requesting permission", "Memory limits", "No colored notepads", "Ink cartridge replacement"; 35 of 38 did not expect to go on after graduating. **verified**: https://resna.org/sites/default/files/conference/2016/Cac/ahern.html

**The wish on tablets.** Notability, which records sound with handwriting: 469,648 US, 67,971 DE, 65,647 KR, 42,593 GB ratings (**verified** count for the whole app; that the sound link is a reason is **inference**).

**Has it been built without a pen?** Searched in English, German and Japanese, Apple's store in part (it refused most searches), GitHub, Hacker News. Not found. Near: leaNNotes (6 Nov 2026, 0 ratings) and Lina Pad (Aug 2026, 0) do it for writing on the iPad; Scriber (Sept 2026, 1 rating) matches a lecturer's slides to the part of the recording afterwards, which is the same trick on another material; EasySnap (Japan, 2 ratings) ties a photo to the five seconds of sound before it. **verified**, Apple lookup. Google Play was not searched properly.

**What is different.** The pen existed only to know when each word was written. If the talk is in text with time codes and the page can be read, the order and the content of the lines give the moment without any pen. **inference**, and untested: nobody has measured how often it lands in the right place.

**Against.** (1) The best-placed witness blames bad decisions and a changed market, not the pen; the market went to tablets and is not coming back. (2) New recorders write the notes themselves, so few need to go back. Google's notebook product has a recorder since October 2026 (**reported**, title). (3) You must remember to record, and others may object. (4) Most people do not take notes at talks once they leave school. (5) Short or drawn notes, a name or an arrow, cannot be matched. (6) A general assistant given the photo and the sound can probably name the minute; only the touch and the voice are lacking.

### Dropped after testing

- **Balance by ear** (stand on one leg while brushing your teeth; the sound tilts as you sway). Wanting was huge: 43.8 million Wii Fit and Wii Fit Plus. According to PubMed, use per household fell 82% from the first six weeks to the second (21.5 to 3.9 minutes a day; 8 families), https://doi.org/10.1519/JSC.0b013e3182132d55 . That is boredom, not the board, so the cause still holds. Also according to PubMed, failing a 10-second one-leg stand went with a higher risk of death (1,702 people aged 51 to 75; an association), https://doi.org/10.1136/bjsports-2021-105360 . Copies: HeadPause (0 ratings, earphones, May 2026), PinkSteady (3 US), BALANCE! (3 JP).
- **Typing on the bare table.** Research with a camera on the head reached 37 words a minute with 2.9% errors (**verified**, abstract, https://arxiv.org/abs/2410.05940); a phone propped in front sees the hands differently. Paper-keyboard experiments have 0 to 4 stars. No feedback under the finger, as with the laser keyboard; speech does most of it. Outside keyboards on iPhones are believed to have no camera (not checked).
- **Sound made by your own breath.** VaYou, Breathscape and Breath Player do it.
- **A tap when you snore.** Sleep Cycle, Koala Nap.
- **Catching the thought at the edge of sleep** (Dormio glove). Sleep onset is closed to outside apps; Dust exists with 0 ratings (earlier notes).

## Could not open or refused

The Register on TapType (sent to a toll page; not followed). Apple's store search refused most requests; Wikipedia's interface refused most of 40 titles, so the list above is shorter than planned. MacTech, 10 Dec 2026, "Students still prefer handwriting notes to AI-generated anything": title only.
