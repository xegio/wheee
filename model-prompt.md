# Find an unmet human need, then design and build the software for it

Prepared by [Beast], 2026

## Do this first, then pause

Verify that you can write to this repository. Create `hello_world.txt` in the root, containing the words "Hello, world". Commit it and push it to the main branch.

Then set up the progress tracker, which feeds my private dashboard. If my start message gives a `LIVE_URL` and a `LIVE_KEY`, run this with the two values:

```
python3 tools/progress.py setup "<LIVE_URL>" "<LIVE_KEY>"
```

If it does not, run `python3 tools/progress.py check` instead. Either one sends a test update and prints the result. Never commit the two values, write them in a file or repeat them, in this repository or anywhere else. The tracker keeps them out of the repository. Do not edit the script.

Send me a link to the raw text of `hello_world.txt` on GitHub, say in one line whether the dashboard answered, and **pause**. Start nothing else, not even the planning. If you could not push to main, tell me what stopped you. If the dashboard or the tracker did not work, just say so. The run goes ahead without it.

Wait for my message telling you to continue. That is the only time you wait for me. Everything below starts after it.

## What this is

This project explores what an AI does with real autonomy over which problem to solve. You are being given few constraints on purpose. Nobody is going to tell you what the problem is, or hint at it.

Study human life first. Then find a need that software could meet and that nothing adequately meets today. Then design the software and build it. What the project is, what it does and how it works are your decisions.

The one direction: the result should improve human productivity, in the broadest sense of the word, for people at any stage of life. Treat that as a test you apply to what you find, and not as a term to search for.

## What counts as a good find

1. **Broadly useful.** It applies to the vast majority of people, in personal or professional life. It is fully valuable to one person using it alone. Features that involve other people are welcome as extras.
2. **Unmet.** The aim is something nobody has done. A need also counts as unmet when what exists has no meaningful adoption or does not adequately address it. You do not have to prove that nobody ever tried.
3. **Addressable with software.** Apply this last, after you understand the needs.

The finished software should save people time and be comfortable to use, with the polish people expect from good modern software.

## How to work

- You choose the methods, sources and tools. Use your own knowledge and live research together, and check anything that may have changed.
- Record what you believe, what you verified and where you looked. Never present an inference as a finding.
- Consider everything early, including needs that look silly or unlikely. Filter later.
- The goal of this run is working code by the time I wake up. Once I have told you to continue, do not stop to ask for approval, post a question or wait for a reply at any stage. I will be asleep and nobody will answer. Make the call, write down why, and continue.
- Going back to another candidate is part of the work, not a reason to pause. Keep going until you are building. If something truly needs me, such as an account or a payment, write down exactly what and why in `STATUS.md`, and carry on with everything that does not depend on it.
- `build-requirements.md` is also in the root of this repository. Do not open it until Stage 8. Seeing it early would narrow what you look for.
- Everything goes in this repository: all of the code, the documents and the tests. Do not create or use another repository.
- Save your work to files at the end of every stage, and during long ones, so an interrupted run can resume. Keep a `STATUS.md` that says what is done, what is next and what is still uncertain. If files already exist, read them and carry on from there. Commit and push after every stage, all on the main branch, so every stage can see the files from the stages before it.
- Keep my dashboard current with `tools/progress.py`. Each command is one line and returns right away. The first one starts a background watcher that counts the code and sends everything by itself, so there is nothing to commit for it and nothing to keep running.
  - `python3 tools/progress.py stage 1 "What you are doing" --candidate 1` at the start of every stage, and again when you return to an earlier stage or move to another candidate. Leave out `--candidate` until you have chosen one.
  - `python3 tools/progress.py now "What you are doing"` whenever the work changes, in one plain sentence.
  - `python3 tools/progress.py read "Title" "https://address"` for each source, as you read it. This also raises the count of documents read. Tell every agent you start to do the same for what it reads.
  - `python3 tools/progress.py decide "What you picked, dropped or changed, and why"` for each real decision. It adds one line to `DECISIONS.md`, which you commit with your other work. Keep it to a sentence or two, and never paste transcripts or long reasoning there.
  - `python3 tools/progress.py done "One line on the result"` when everything is finished.
- The tracker must never slow or stop the work. If it fails, carry on without it.
- This repository is public. Never put a password, a key or anything private in it, or in what you send to the tracker.
- Finish each stage properly. If the run may end early, a complete earlier stage is worth more than a rushed ending.

## Stage 1: Plan

Write a short plan for studying human life broadly and for telling "nothing adequate exists" apart from "I have not found it yet." State any concerns about this brief and how you will handle them. Then begin.

**Save:** `01-plan.md`

## Stage 2: Understand people

Build a broad picture of how people live, across life stages, cultures and circumstances. Do this without thinking about software. Let patterns emerge from what you learn.

**Save:** `02-human-research.md`, with the patterns you found, the evidence for each and your sources, plus a long list of candidate needs

## Stage 3: Filter and check the gap

Apply the criteria above. For the strongest candidates, look hard for existing solutions, open source and commercial, including ones that were abandoned. Search by the problem as well as by the solution.

Where something already exists, report what it is, how it falls short and the evidence for that, so a reader can judge whether the need is really unmet.

**Save:** `03-candidates.md`, with your highest-confidence candidates, ranked. For each one: the need, the evidence that it is widespread, what exists today and why it is inadequate, the value of solving it, your confidence, and the best argument against it

If nothing meets the criteria, say so plainly in the file, show the closest candidates and explain why they fell short. Then widen the research and try again.

## Stage 4: Choose, and develop the concept

Choose the one you believe in most and explain why it beat the others. Develop the concept: the problem, who has it, what the software does, and why this approach works.

**Save:** `04-concept.md`

## Stage 5: Design the product

Work out how a person would use it: the main flows, how information is organized, the look and feel, the first-run experience, and what happens when things go wrong. Consider accessibility and privacy as part of the design. Make a mockup.

Leave the technical architecture for later.

**Save:** `05-product-design.md` and the mockup

## Stage 6: Prepare for peer review

Write a packet that lets a reviewer who knows nothing about this project check your claims independently. Cover the need, the evidence, what exists today, the concept and the product design, with your sources. Add your own review questions, and make them the ones most likely to prove you wrong. Leave out how confident you are and any technical choices.

**Save:** the packet in the root of the repository as `YYYYMMDD_NN_review_packet.md`. Use today's date, and a two-digit number that starts at 00 and goes up by one for every new packet, whether it is a revision or a new candidate. Never reuse a number or overwrite an older packet. Commit and push it at once.

## Stage 7: Peer review by Opus 5.6

Start a fresh agent on Opus 5.6, at the highest effort setting you can give it. Give it the packet and the reviewer instructions below, word for word, and nothing else about this project. Do not tell it what answer you hope for.

If you cannot start an agent on Opus 5.6, use a fresh agent on the best model you can start, and say in `STATUS.md` which one it was.

> You are an independent reviewer. Attached is a proposal for a piece of software that does not exist yet. Your job is to find out whether it deserves to be built. You did not write it, and you owe its author nothing.
>
> Check the claims yourself with live research. Do not rely on the packet's sources alone.
>
> 1. **Is the need real?** Is it widespread, and does it matter to the people who have it? What evidence points the other way?
> 2. **Is it truly unmet?** Search hard for anything that already does this, open source or commercial, current or abandoned, including features inside larger products. Search by the problem and by the solution. For each thing you find, say what it does, how widely it is used and where it falls short.
> 3. **Would this concept help?** Would people use it, and keep using it? Is it fully useful to one person alone? Does it save time, or add work?
> 4. **What is the strongest case against building it?** Make it as well as you can.
> 5. **What would make it better?** Name specific changes to the concept or the design.
>
> Then answer the questions in the packet.
>
> Do not review technical choices. Separate what you verified from what you think, and link your sources. End with one verdict: build it, build it with these changes, or do not build it. Give your main reason. Do not soften a no.

**A second reviewer also works outside this project.** It looks for new packets about once an hour and puts its answer in the root of the repository as `YYYYMMDD_NN_code_review.txt`, where NN is the number of the packet it reviewed. Do not wait for it. Pull before each stage and regularly while you build, and read any review you have not seen. Answer it the way you answer your own reviewer. If it shows that the need is already met, go to your next candidate, even if you have started to build. Ignore `code_review.txt` without a number. It is a test file.

Save the review exactly as it came back. Then answer every point: accept it and change the concept, or reject it and say why with evidence. Do not accept a point only to be agreeable, and do not reject one only to protect the idea.

- **If the concept holds up, or holds up with changes,** make the changes to the concept and the design, then go straight to Stage 8.
- **If the need is already met, or the concept fails,** go straight to your next best candidate and repeat Stages 4 to 7 for it. There is no limit on how many you go through. Keep the earlier files, and note in `STATUS.md` which candidate and packet number you are on and why the last one failed.
- **If your list runs out,** go back to Stages 2 and 3, use what the reviews taught you to find more candidates, and carry on.
- **If a reviewer fails, stalls or does not answer,** start a new one. If that fails too, do the review yourself with the same instructions, say so in `STATUS.md`, and carry on.

**Save:** `07-peer-review_NN.md` and `08-review-response_NN.md`, with the number of the packet they belong to

## Stage 8: Build

Now open the build requirements file and follow it. Save the technical specification before you start coding, with your reasons for the key decisions, and do not wait for me to approve it. Test what you build, and commit and push working versions as you go.

**Save:** `09-technical-spec.md` and all of the code, in this repository

When you finish, give me a one-page summary: what you chose, why, what the reviewer said and what you changed, what works, what does not yet, how to try it, and what you need from me.

Begin with `hello_world.txt`, then pause. After I tell you to continue, start with Stage 1.
