# Build requirements

Prepared by [Beast], 2026

**Model: do not read past this line until the concept has passed peer review (Stage 8).** Seeing the rest earlier would narrow what you look for.

## Your task

Design the technical architecture for the validated concept, then build it. The technical decisions are yours. Write down the key ones and their trade-offs in the specification, then keep going. I expect to go with your judgment.

## The application

- It runs on iPhone, Android, the web and desktop. Linux desktop is a goal, not a requirement.
- On each platform it feels like it belongs there. It should not be a web page in a wrapper.
- It does the same things everywhere, though the layout can differ.
- A person's data is available on all their devices, without a third-party cloud drive, without a server that I have to run, and without exporting and importing files by hand.
- The source code will be publicly available later. Keep this repository private for now, and do not publish the code anywhere else. I will make it public myself. Outside contributions are not a goal.

## The beta phase

I am the only beta tester. While using the app, I want to say what needs to change, by voice, in plain language, and have that become a change to the software.

- What I report is a directive, not a suggestion.
- Capture where I was in the app and what state it was in.
- Each directive gets its own number, and its code change is separate, so I can test or undo one without the others.
- I can see the queue, choose what gets worked on and then try the updated version, with no manual build or install work.
- Do not duplicate the tools for managing this on every platform if that isn't needed.
- Choose whichever platform makes this loop fastest. I don't use iOS, and I don't use Linux regularly.

## Autonomy

Version control, builds and releases should run without me. I should not have to learn a new platform or do configuration by hand. If something needs an account, a payment or a permission from me, tell me exactly what and why, and carry on with everything that does not depend on it.

## Deliverables

1. A technical specification, with your reasons for the key decisions
2. A working beta with the feedback loop in place
