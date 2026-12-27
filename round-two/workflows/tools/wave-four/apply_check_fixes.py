#!/usr/bin/env python3
"""Apply the corrections that followed the two checkers' remarks (wave-four-check)
to round-two/03-candidates_round-two.md.

Every replacement must match exactly once, or the script stops and writes nothing.
The time in the header is taken from the clock when the script runs.

Run from the repository root:  python3 round-two/workflows/tools/wave-four/apply_check_fixes.py
"""
import sys
from datetime import datetime, timedelta, timezone

PATH = 'round-two/03-candidates_round-two.md'
text = open(PATH, encoding='utf-8').read()
done = []


def rep(old, new):
    global text
    n = text.count(old)
    if n != 1:
        sys.exit(f'STOP: expected exactly one match, found {n}: {old[:90]!r}')
    text = text.replace(old, new)
    done.append(old[:60])


def span(start, end, new):
    """Replace everything from `start` to the first `end` after it, both included."""
    global text
    n = text.count(start)
    if n != 1:
        sys.exit(f'STOP: expected exactly one start, found {n}: {start[:90]!r}')
    a = text.index(start)
    b = text.find(end, a)
    if b < 0:
        sys.exit(f'STOP: end not found after start: {end[:90]!r}')
    text = text[:a] + new + text[b + len(end):]
    done.append(start[:60])


now = datetime.now(timezone.utc)
utc = now.strftime('%H:%M')
mst = (now - timedelta(hours=7)).strftime('%H:%M')

# ---------------------------------------------------------------- header
rep("and again at 20:39 MST (03:39 UTC on 27 December) after a fourth wave.** New in the evening update: the one-page summary, points 5 and 7 of Talk that melts, a note at the top of The room that dings, a line above each ranking and above the pick, additions to Parts 4, 6 and 7, and Part 10.",
    f"and again at 20:39 MST (03:39 UTC on 27 December) after a fourth wave. Corrected at {mst} MST ({utc} UTC on 27 December) after two fresh checkers had read the evening's text against the records. What they found is listed at the end.** New in the evening update: the one-page summary, points 5 and 7 of Talk that melts, a note at the top of The room that dings, a line above each ranking and above the pick, one reason in Part 3, additions to Parts 4, 6 and 7, Part 10 and the closing section.")
rep("Everything else stands as written in the morning. This replaces",
    "Everything else stands as written in the morning, apart from the corrections listed at the end. This replaces")
rep("None of the four candidates has been tried on real people.",
    "None of the four candidates has been tried on real people in the form described here.\n\n"
    "**Who the researchers and judges are.** \"Researchers\" and \"judges\" in this report are separate runs of an AI program, each working alone with its own instructions. They are not people. Judges of the same kind may share the same blind spots, so twelve of them are worth less than twelve independent people.")

# ---------------------------------------------------------------- one-page summary
rep("a fourth wave that looked only where real people had already tried things. It found",
    "a fourth wave that looked at what research teams had built and tried with people, at trial findings, and at patents that never shipped. It found")
rep("Four researchers in turn tried to prove that it exists, and none found it. All twelve judges of four panels put it first. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade.",
    "Three researchers in turn tried to prove that it exists, and none found it. A fourth read the studies behind it. All twelve judges of four panels put it first. Its weak point: nobody was found asking for it, and nobody has tested whether it beats a plain fade, where the sound just gets slowly quieter.")
rep("**Never done (ranked)**\n\n| # | Name",
    "**Never done (ranked)**\n\nThe numbers are my confidence, from 1 to 10, that it is new, that people would use it, and that it can be built.\n\n| # | Name")
rep("**Tried but failed (ranked)**\n\n| # | Name | What it is | Who tried | Different now | Use | Build |",
    "**Tried but failed (ranked)**\n\nHere the first number is my confidence that something has truly changed since the earlier attempts.\n\n| # | Name | What it is | Who tried | Changed | Use | Build |")
rep("\"The voice she can hear\" and \"the dog that is only a sound\". The fourth wave added none to this group.",
    "\"The voice she can hear\" and \"the dog that is only a sound\". The fourth wave added none to this group. One of its near misses, \"Where is that?\", would belong here by one judge's reading.")
span("No second passes. From the fourth wave the nearest are",
     "(it tells you where an address is from a place you already know).",
     "No second passes. From the fourth wave three ideas are a near miss for all three judges of the last panel. \"Your own life between the songs\" plays ten seconds of sound from your own old videos, now and then between two songs. \"The message that joins the song\" lets a notice arrive as a short phrase in the key of the song you are playing. \"Where is that?\" tells you where an address is from a place you already know.")
span("- **How firmly each one stands.**",
     "I count only what most of the judges let pass.",
     "- **How firmly each one stands.** Four panels of three judges have now read these candidates, twelve judges in all. Each judge was asked of each idea whether it honestly meets your brief. All twelve said yes to Talk that melts and to the pictures you are not in, eleven to Since when? and nine to The room that dings. A yes with a reservation counts as a yes. I count only what most of the judges let pass.")
span("- **The fourth wave looked where real people had already tried things.**",
     "so the cause of a failure can almost never be named.",
     "- **The fourth wave looked at what others had already tried.** Thirty-five researchers wrote down 6,042 research prototypes, trial findings and patents that never shipped, and brought back 49 ideas. The nineteen best were tested by fresh researchers, who went back to the original studies and patents. All nineteen fell. About two thirds already exist in some form. Hardly any research team says why its work stopped, so the cause of a failure can almost never be named.")
span("- **The simple form of Talk that melts needs nobody's permission.**",
     "I would build and test the simple form first.",
     "- **The simple form of Talk that melts does not depend on any other app.** Ordinary podcasts can be fetched by any player, so the app can play the programme itself. That the words can be melted well while the voices stay is my expectation and has not been tried. On an iPhone, Apple still checks every app before it enters the store. Reaching into other apps, such as television and video apps, depends on the phone's maker and on each app, and may not be possible. I would build and test the simple form first.")
span("- **The first step, if you choose Talk that melts,**",
     "All four panels named this test.",
     "- **The first step, if you choose Talk that melts,** is a listening test before any building. Twelve to twenty people who already fall asleep to talk listen at home to their own programme. Some nights the words dissolve, other nights the sound just gets slowly quieter, and at the end each person chooses. All four panels named a test of this kind.")
span("**How the search was done.**",
     "None knew anything about you.",
     "**How the search was done.** The first wave listed 35,886 dead products and unmet wishes. The second and third brought 116 new ideas. The fourth wrote down 6,042 research prototypes, trial findings and patents, and drew 49 more ideas from them. About 260 researchers and judges worked on all this. They are separate runs of an AI program and not people, and none was told anything about you. Of these, 109 tried to prove that the best ideas already exist, or read their history and their studies.")

# ---------------------------------------------------------------- Part 1
rep("**4. What exists or was tried, and where we looked.** Four researchers in turn tried to prove that it exists. None found it.",
    "**4. What exists or was tried, and where we looked.** Three researchers in turn tried to prove that it exists. None found it. A fourth read the studies behind it and did not search again.")
span("- *Its own player.*",
     "which should let the melt keep the voice (inference, untested).",
     "- *Its own player.* The app plays the programme itself and melts what it plays. Ordinary podcasts are published as open feeds that any player may fetch, and files you own can be opened, so this form does not depend on any other app or on a special route through the phone. On an iPhone, Apple still checks every app before it enters the store, as it does for any player. Whether the makers of a programme would mind a melted version has not been looked into. This form does not reach television, YouTube or books locked to one shop. As far as I can judge, a rough version could have been built years ago. What is newer is that speech tools on the phone can now find where words and syllables begin, which should let the melt keep the voice (inference, untested). So \"why now\" is weak for this idea: it seems to have been missed and not blocked.")
rep("**7. My confidence.** New 5. Use 3. Build 5, for the face only. The final judges gave 6, 4 and 5.",
    "**7. My confidence.** New 5. Use 3. Build 5, for the face only. The final judges gave 6, 4 and 5. Why only 5 for new: the parts exist. What I could not find is the use shaped as a question, with its honest \"cannot tell\".")
rep("**4. What exists or was tried, and where we looked.** Three researchers. None found the whole thing.",
    "**4. What exists or was tried, and where we looked.** Two researchers searched for it, and neither found the whole thing. A third read the studies and did not search again.")
rep("because Google Play could not be searched as a sto…",
    "because Google Play could not be searched as a store.")
rep("**4. What exists or was tried, and where we looked.** Four researchers. None found it.",
    "**4. What exists or was tried, and where we looked.** Three researchers searched for it, and none found it. A fourth read the studies and did not search again.")
rep("seen only through web results with no install…",
    "seen only through web results with no installs counted. No assistant was tested directly. About 6 in 10 sure that nothing exists.")
rep("One search each for browser add-ons, patents, and dem…",
    "One search each for browser add-ons, patents, and dementia or reminiscence tools. PubMed. Bilibili and Douyin only as they surfaced in web search. Asian Android stores and YouTube were not searched directly, so a tiny or very new app there could have been missed.")
MORNING = "*Written in the morning, when this list was longer. The nearest today are named in the one-page summary.*\n\n"
rep("### Nearest to a fifth place, not counted: the dog that is only a sound\n\n",
    "### Nearest to a fifth place, not counted: the dog that is only a sound\n\n" + MORNING)

# ---------------------------------------------------------------- Part 2
rep("You send two. On Sunday your sister sends eleven.",
    "You send two. On Sunday your sister sends eleven. (A made-up example.)")
rep("You skip one, and tomorrow there is less of that.",
    "You skip one, and tomorrow there is less of that. (A made-up example.)")
rep("and the presenter's voice comes back with the next caller.",
    "and the presenter's voice comes back with the next caller. (A made-up example.)")
rep("- *Where the researchers looked:* three researchers; their records are in `research/tests-outcome.md`.",
    "- *Where the researchers looked:* three researchers.\n"
    "  - *The first (large products):* 36 web searches in English, German, Japanese, Korean, Portuguese, French and Chinese, by problem and by solution. The searches gave titles and addresses only. No store page could be opened, so this researcher has no counts of ratings or installs. Sure that no large product does the whole job: 7 of 10. That no small app does: 5 of 10.\n"
    "  - *The second (small and far):* about 30 wordings on GitHub and 7 on Hacker News, 32 web searches in English, Japanese, Korean, Chinese, German and Spanish, and Apple's store in seven countries, with about half the searches refused. Google Play, Product Hunt, browser add-on stores and patents were seen only through web search. About 7 in 10 sure that no product joins finding the days to asking the right people.\n"
    "  - *The third (the history):* Facebook's launch post, press from 2014 to 2026, Google's blog and help pages, Apple's store in four countries, one parents' forum and one study. Not done: patents, Google Play directly, and the user reviews of Moments, which could not be opened.\n"
    "  - Their full records are in `research/tests-outcome.md`.")
rep("Both earlier products died because other people had to join, so the difference touches the cause.",
    "PicSee died, by the reported reasons, because one user got nothing alone and whole groups of friends had to join. I believe the same held for Facebook Moments, which is inference: its owner said only that people were not using it. So the difference touches a cause that is reported for one of the two and inferred for the other.")
rep("### Nearest to a fourth and fifth place, not counted\n\n",
    "### Nearest to a fourth and fifth place, not counted\n\n" + MORNING)

# ---------------------------------------------------------------- Part 3
span("Each says that the choice is by margin and not by strength,",
     "then a free choice.",
     "One of them says that the choice is by margin and not by strength, and all three name the same weakness: nothing shows that real people want it. Each named nearly the same listening test as the one described below. Their versions have twelve, fifteen and twenty people and last three or four weeks.")
rep("which needs nobody's permission, and on the iPhone possibly",
    "which depends on no other app, and on the iPhone possibly")
span("**The test that would decide it** costs almost nothing",
     "or several say the dissolving words kept them awake, drop it.",
     "**The test that would decide it** costs almost nothing and needs no product. Melted versions of people's own shows are made by hand. Twelve to twenty people who already fall asleep to talk listen at home for two weeks, with the melt on some nights and a plain fade on the others, and in the third week they choose freely. If fewer than half choose the melt, or several say the dissolving words kept them awake, drop it. This is the one description of the test, and the other parts of the report refer to it. (In the morning it said twenty people. The judges' versions have twelve to twenty.)")

# ---------------------------------------------------------------- Part 6
span("- **What I could see without looking for it**",
     "and it kept its place on their reading alone.",
     "- **What I could see without looking for it** is what the first report lists: your account details, a list of installed add-ons, a list of connected services, and the project chat. Since then I have also heard what you said on calls in this thread: your instructions about the search and about usage, the rule on camera glasses, your opinion of one candidate, and passing remarks about your own life. The instructions I followed. The opinion is quoted under \"Since when?\" and did not change its rank. The remarks I left out of this file and did not use.\n"
     "- **Does any candidate resemble any of that?** Yes, some do, in a general way. Which ones, and how, is in the thread and not here, because this repository is public. All of them came from researchers who were told nothing about you, and my reasons for ranking them are written above. You should still weigh that I may be biased without knowing it.\n"
     "- **The fourth wave.** Its 62 researchers and judges and its one writer were told nothing about you, like all the others. The registers of prototypes were chosen by where records of real people exist, and the patent registers by maker. The five on trials were divided by subject: mood, memory, closeness between people, sleep and the senses. One phrase in the instructions for the researcher who read sleep trials goes back to you: \"a slow steady beat that is felt or heard\", which follows the heartbeat ending you had suggested. That researcher was also told to leave Talk that melts alone. Nothing that came back from it passed.\n"
     "- **What you said after the pick was made.** On the evening of 26 December you reminded me that candidates must not be weighted towards you. I do not believe they were, and this is the trail. By the record, three researchers of the second wave wrote down much the same idea, and two of them handed it in. None of the three was told anything about you. Three judges who knew nothing about you put it first of 88 ideas, and twelve judges in four panels have let it pass. I did not raise it because of anything I know about you, and I have not lowered it since. The fourth panel judged it again by the same standard as the new ideas, and it kept its place on their reading alone. What I knew, and when I learnt it, is in the thread and not here.")

# ---------------------------------------------------------------- Part 7 and Part 9
rep("the simple form of Talk that melts covers it and needs nobody's permission.",
    "the simple form of Talk that melts covers it without depending on another app.")
rep("In all 51 researchers and judges worked on the wave, and none knew anything about you.",
    "In all 49 researchers and judges worked on the wave, and two more wrote the outcome files, which makes 51. None was told anything about you.")

# ---------------------------------------------------------------- Part 10
rep("So the fourth wave looked only in places where real people had already used the thing: what research teams built and tried with people and never offered to the public, what trials found, and what makers patented and never shipped.",
    "So the fourth wave looked at three kinds of record: what research teams built and tried with people and never offered to the public, what trials found, and what makers patented and never shipped. Only the first two are records of real people.")
rep("Thirty-five researchers each read one register, row by row.",
    "Thirty-five researchers each read one long source list, row by row. I call such a list a register.")
span("- Twenty-seven read research prototypes.",
     "design schools; and juried showcases.",
     "- Twenty-seven read research prototypes: the papers and demonstrations of about a dozen research conferences on how people use computers, from 2000 to 2026; the same kind of work published in Japanese, Korean and Chinese; the Media Lab of the Massachusetts Institute of Technology (MIT); company laboratories; pilots that broadcasters, newspapers and museums ran with their real audience; university studios that put things into homes for months; design schools; and juried showcases. The full list is in `05-plan_wave-four.md`.")
span("Three judges read all 49 and ranked nineteen.",
     "In all 63 researchers and judges worked on the wave, and none knew anything about you.",
     "Three judges read all 49 and ranked 25 of them. These are nineteen different ideas, because some were handed in by two or three researchers. Fresh researchers then tested all nineteen, two of them twice, which makes 21 tests. Each tester had two jobs: to prove that the thing already exists, and to go back to the original study or patent and say whether it shows what was claimed. Most of these were read in full, and some only in part or as an abstract, as each record says. A panel of three judges then judged the nineteen together with the four candidates of this report. In all 62 researchers and judges worked on the wave, and one more wrote the outcome file, which makes 63. None was told anything about you.")

# the table
rep("The obstacle said to be gone was named by a later team and not by its makers, who found instead that a sound means little to someone who took no part in recording it.",
    "The obstacle said to be gone, sorting the recordings by hand, was named by a later team and not by its makers. The makers found instead that a sound seems to lose its value as a memory for someone who took no part in recording it.")
rep("Apple patented the idea in 2010. And the maker sold Facetones about 16 months before the change at Facebook that was said to have ended it.",
    "Apple applied for a patent on the idea in 2010 and was granted it in 2012. And the maker sold Facetones about 16 months before the change at Facebook that was said to have ended it. The press gave the reason for the sale: to concentrate on patent suits.")
rep("The same app was free in the store, was kept up after the iPhone system of 2023 that was said to make the difference, and was then withdrawn without a stated reason.",
    "The same app was free in the store. The change said to make the difference came in 2023, when the small panels on an iPhone's home screen were allowed to carry buttons. The app was still being updated after that, and was then withdrawn without a stated reason.")
rep("The computing problem was solved before that trial.",
    "The obstacle said to be gone is the cost of working out the travel time from one place to everywhere else. The makers had that working live before their trial.")
rep("Listening trials in Sweden (2016, 90 students) and Finland (2024, 290 people online).",
    "Listening trials in Sweden (2016, 90 students) and Finland (2024, 290 people online). Both gave one sound two different names. Neither turned live traffic into waves.")
rep("In the one read in full, 11 students for one week.",
    "In the one home trial read in full, 11 students woke by themselves for one week and were woken for another.")
rep("A public success that faded. About 58 per cent of all use fell in the first six or seven weeks, nobody published how many people came back, and the cost that closed it could have been avoided even in 2017.",
    "A public success that came in bursts. About 58 per cent of all use fell in the first six or seven weeks, and a second burst came just before it closed. Nobody published how many people came back. The museum gave two reasons for closing: the text number was expensive, and bringing people to the art itself came first. Only the cost could have been avoided, and it could have been avoided even in 2017.")
rep("Studies in London and Madrid, 2015 to 2026, with 22 to 84 people, for minutes at a time.",
    "Studies in London, Madrid and Paris, 2015 to 2026, with 12 to 84 people, for minutes at a time.")
rep("Against a person's own ordinary steps the lighter feeling is small or absent in the makers' own studies, and no independent group has repeated it.",
    "Against a person's own ordinary steps the lighter feeling is small in the makers' own studies and was not shown outdoors, and no independent group has repeated it.")
rep("The obstacle its makers named had gone by 2021 and nobody built it.",
    "The obstacle said to be gone is reading the key and the beat of a song as it plays. A program that does this was on sale in 2021, and nobody built the idea.")
rep("A designer's own home in London, from 2005, for more than three years.",
    "A designer's own home in London, from about 2004, for more than three years. A second team put live screens of the outdoors into seven inside offices for 16 weeks.")
rep("BrightBeat, MIT, 2016 to 2019: 32 people, one session.",
    "BrightBeat, MIT, 2016 and 2017: 32 people, one session. A music study of 2019: 19 people, one session.")

# the three walls
rep("The researcher who proposed each one had searched and found nothing, and a second researcher found it. That has happened in every wave.",
    "For about half of these the researcher who proposed the idea had searched and not found it, and a second researcher did. For the others the first researcher had already named the older version. That a second researcher finds what the first did not has happened in every wave.")
rep("The makers of the family radio found that a sound means little to someone who took no part in recording it.",
    "The makers of the family radio found that a sound seems to lose its value as a memory for someone who took no part in recording it.")
rep("The clearest case is the museum's text message service, which closed over the cost of each message, and that cost could have been avoided even then.",
    "The clearest case is the museum's text message service. It closed, in the museum's own words, because the text number was expensive and because bringing people to the art itself came first. The cost could have been avoided even then. The other stated case is the caller pictures: the press reported that the company sold them to concentrate on patent suits, and nothing today changes that.")
span("The longest records are two to eight weeks",
     "where it then needs a named cause of death that has since gone.",
     "Most of the longer trials ran two to eight weeks with eight to twenty people, some of them paid. Longer still were one in seven offices for 16 weeks and one designer's own household for more than three years. Two ideas had a large public. The museum's service had a burst at the start, then much thinner use, then a second burst just before it closed. For the caller pictures nobody published how many people kept using them. A record of real people shows that a thing was built and that some people liked it for a while. By my reading of your brief, a prototype tried with people belongs in \"tried but failed\", and then it needs a named cause of death that has since gone.")
rep("All three chose Talk that melts as the best of everything and named the same test, which is in Part 3.",
    "All three chose Talk that melts as the best of everything and named nearly the same test, which is in Part 3.")
rep("and it needs nobody's permission. Reaching into other apps is an uncertain extra",
    "and it does not depend on any other app. Reaching into other apps is an uncertain extra")
span("**What it cost.** More than I told you.",
     "the weekly figure of the thread's own model.",
     "**What it cost.** Nearly three times what I had told you beforehand. Researchers who read whole papers and long lists cost about two and a half times as much as those of the third wave, and I tested nineteen ideas where I had planned twelve. I told you when I first saw it, and I spread the tests over two periods so that the work stayed well below your limits. The figures are in the thread.")
rep("The patent readers could not open Google Patents, Justia or Espacenet from this machine. They worked from the American patent office's own search and from an open copy of about one patent in six.",
    "The patent readers were mostly refused by Google Patents, Justia and Espacenet. The reader of Apple's patents worked from news sites, a second from the American patent office's own search, and the third from an open copy of about one patent in six.")
rep("116 invented ideas and 6,042 things that were tried with real people.",
    "116 new ideas and 6,042 research prototypes, trial findings and patents.")

# ---------------------------------------------------------------- closing section and the note on the check
rep("## Where the notes are\n\n",
    "## The choice is now yours\n\n"
    "You can take one of the four, or none. I have designed and built nothing, and I will start nothing, not even the listening test, until you say so.\n\n"
    "## Where the notes are\n\n"
    "The check of the evening's text: two fresh checkers read it before I called this report finished. One compared every number, and every row of the table in Part 10, with the records. The other read the whole report as you would: for plain language, for what you asked for, and for anything about you that does not belong in a public file. They made 55 remarks. I looked up in the records each remark that changes a fact, and all of those held. What I corrected:\n\n"
    "- Three researchers searched for Talk that melts, not four, and two for The room that dings, not three. In each case one more read the studies and did not search again.\n"
    "- The 6,042 rows include patents and trial findings, so the fourth wave did not look \"only where real people had already tried things\".\n"
    "- Only one of the three last judges said that the pick is \"by margin, not by strength\".\n"
    "- For about half of the ideas that already exist, the first researcher had named the older version itself.\n"
    "- \"Needs nobody's permission\" was too strong for the simple form of the pick.\n"
    "- The museum's service closed for two stated reasons and not one, and ten smaller details of the table in Part 10 were made exact.\n"
    "- The 25 ranked entries are nineteen ideas, and the wave had 62 researchers and judges and one writer.\n"
    "- The summary named the wrong near misses in the \"tried but failed\" group.\n"
    "- The one-page summary now says that researchers and judges are runs of an AI program, and explains its numbers.\n"
    "- Part 6 and the paragraph on cost were shortened, and both now point to the thread.\n"
    "- A closing section says that the choice is yours.\n\n"
    "Their remarks are in `research/wave4-check-results.json` and their notes in `research/wave4-check/`. A few remarks that quoted wording about you are shortened there. Their instructions are in `workflows/wave-four-check.js`.\n\n")

open(PATH, 'w', encoding='utf-8').write(text)
print(f'{len(done)} replacements written at {mst} MST ({utc} UTC); the file now has {len(text)} characters')
