# Stage 5: Product design

Written by Claude, 2026-12-25. The design of **Hindsight**, the concept in [04-concept.md](04-concept.md). The mockup is [mockup/index.html](mockup/index.html), with a picture of its six screens in [mockup/hindsight-screens.png](mockup/hindsight-screens.png). Technical architecture is left for Stage 8.

## What it has to be

Hindsight is a list for today that remembers how long things really took and how they went last time. Five rules shape every screen.

1. **It is a list first.** A person can use it exactly like a paper list and get value. Everything else stays out of the way until it has something to say.
2. **One tap more than paper, never two.** The only thing it asks for is one tap when something is ticked off, and that tap can be skipped.
3. **The list changes its expectations. It never scolds.** When something takes longer than allowed, the allowance grows. There are no streaks, scores or red marks.
4. **It comes back by itself.** Nobody has to remember that a note exists or go looking for it.
5. **What it knows about a person is theirs and stays with them.**

## How information is organised

There are only two kinds of thing, and the person manages neither of them.

- **A day** is the list of what the person means to do on a date, with what got ticked.
- **A thing** is a kind of task the person does, known by what they call it: "Weekly report", "Tax return", "Change the water filter". Each thing keeps its history: every time it was done, how long it took, how long had been allowed, and any note for next time. From the history come three figures: what it usually takes, how often it comes round, and when it is next likely.

A thing is created by writing it on a list. Writing the same words again finds it. When the words are only similar, Hindsight asks once, "Same as Weekly report?", and remembers the answer. It never joins two things without asking when it is unsure, and they can be joined or separated later.

There are four places, reached from a bar of four words at the bottom: **Today**, **Coming round**, **Everything**, **Yours**.

- **Today** is the home screen and is where almost all use happens.
- **Coming round** shows what is due to return in the next weeks and what has a day to start by.
- **Everything** is every thing the person has done, with a search box. It answers "how did I do that last time?".
- **Yours** holds the few settings, the weekly look-back, and the person's data: keep a copy, bring a copy back, print, erase.

## The main flows

### 1. Making today's list

The person types what they mean to do and presses Enter. Under each line is a small allowance.

- If the thing has been done before, the allowance is filled in from the person's own history and says so: "usually 50 min".
- If it is new, five sizes are offered: 15 min, 30 min, 1 h, 2 h, longer. Tapping one is optional. A line with no size is counted as unknown, and the total says "plus 2 with no guess".

At the top is the **truth line**. It adds up the allowances of what is not yet ticked and sets them against the time left before the hour the person stops for the day.

- "About 3 h 20 of doing. Fits, with 50 min to spare."
- "About 5 h 40 of doing. You have 4 h 10 before 6 pm. Move something?"

The time a person has is not the time on the clock. A line written with an hour, such as "2 pm dentist", is taken out of the time left. After about two weeks the truth line also uses what the person really gets through: "On a day like this you usually get through about 3 h 30 of your list." It then says both things, what the clock allows and what usually happens.

"Move something?" opens the same list with one button per line, **tomorrow**, the longest things first. Moving is one tap, and nothing is lost.

### 2. Ticking something off

Ticking strikes the line through. Directly under it a strip opens, in the list and not as a pop-up:

> Done. About how long did it take? **5 · 15 · 30 · 45 · [1 h] · 1½ h · 2 h · 3 h+**
> Add a line for next time

One size is already selected. It is worked out from the time since the person started the thing or last ticked something, capped by common sense, or else from the allowance. One tap corrects it. Doing nothing accepts it after a few seconds, and it is then stored as a guess and counts for less than a confirmed answer. "Add a line for next time" opens one text line, which also takes dictation from the keyboard.

### 3. Writing something again: "Last time"

When the person starts typing something they have done before, a card appears under the line they are typing:

> **Last time** · 3 weeks ago · took **1 h 10**. You had allowed 30 min.
> "Needed the customer number from page 2."
> Usually 55 min to 1 h 15 (4 times)

Pressing Enter accepts it, with the honest allowance. This is the moment the experiments point to: the person's own past is put in front of them while they are planning.

### 4. Things that come round

When something has been done at a steady rhythm three times, or twice a year apart, Hindsight says so once, "This seems to come round about every 4 weeks. Bring it back by itself?", and from then on puts it in **Coming round** before it is due.

When a thing has a date to meet, it gets a **day to start by**: "Last time this took 6½ h over 9 days. To finish by 31 January with a day in hand, start by 21 January." On that day it appears on Today with last time's notes.

### 5. Long jobs

Some jobs are not done in one go. Pressing and holding a tick, or choosing "did some", records a **sitting**: "Did some. About how long?" The line stays open and shows "2 sittings, 2 h 15 so far". When it is finally ticked, the whole job is remembered with its sittings, its total and the days it spanned.

### 6. The weekly look-back

Once a week, on a day the person chooses, Today shows a short card. It is words, not charts.

> **What I learned this week**
> Takes longer than you allow: Weekly report (allowed 30 min, took about 55, three weeks running). I will allow 55 from now on.
> Takes less: Laundry.
> Your lists held about 31 h of doing and you did about 22 h. Monday's list was the one that did not fit.

## First run

There is no sign-up and no set-up.

1. The first screen is an empty list with one question, "What do you mean to do today?", and a quiet second choice: "Show me with an example week". The example fills the list with a made-up week so that "last time" and the truth line can be seen working at once. One tap removes it.
2. After the first line is written, the five sizes appear with the words "A rough guess is fine. You can skip this."
3. At the first tick the strip opens with one extra sentence: "This is how the list learns. One tap."
4. The first time the total passes what is left of the day, it asks "When do you stop for the day?" and offers 5 pm, 6 pm, 8 pm and "it varies".
5. After three ticks it says once: "When you write these again, I will tell you how long they really took."

On the first day the list already does one useful thing that paper does not: it says whether the day fits.

## When things go wrong

| What happens | What Hindsight does |
|---|---|
| The person does not answer "how long?" | Keeps its guess, marks it as a guess and gives it less weight. |
| Ticked by mistake | "Undo" for ten seconds, and any tick can be taken back later, which removes that record. |
| Ticked hours after finishing | The strip asks "Finished just now, or earlier?" and does not work the time out from the clock. |
| Matched to the wrong thing | "Not the same thing" separates them. Things can be renamed, joined or separated without losing history. |
| One time was unusual | "This time was unusual" keeps the record and leaves it out of the usual figure. |
| The day ends with lines not ticked | Next morning they sit under "Left from yesterday" with three choices each: today, later, drop. Dropping is an ordinary outcome and is said plainly. |
| Something stops coming round | After two missed rounds it asks once whether to stop bringing it back. |
| The phone is lost or the browser's storage is cleared | Everything is on the device, so it would be gone. Once a month Hindsight offers "Keep a copy", which saves one readable file. "Bring a copy back" restores it. This limit is stated on the Yours screen in plain words. |
| No connection | Nothing changes. It does not need one. |
| The estimate is still wrong | The allowance shows its basis ("usually", "last time", "your guess") so the person can judge it, and they can always type their own. |

## Look and feel

Calm, plain and close to paper.

- A warm off-white page, dark ink, hairline rules between lines like a ruled sheet. A dark version with warm tones.
- One accent colour, a deep green-blue, for things that can be pressed. A soft amber for "more than fits". No red anywhere.
- Large type in the device's own font, with headings in a serif. Generous space. Nothing moves unless the person did something.
- The tick is the one small pleasure: a drawn check and a struck-through line.
- Words are short and plain, and the app speaks as "I" only where it is explaining what it will do.

## Accessibility

- Everything works from the keyboard: Enter adds a line, Space ticks, the number keys choose a size, Escape closes a strip.
- Every control has a spoken name. The strip is announced when it opens: "Done. One hour selected. Change, or leave it."
- Nothing is said by colour alone. "Fits" and "more than fits" are words, with a mark beside them.
- Text contrast meets WCAG AA at least, and there is a high-contrast choice. Press targets are at least 44 points.
- Text can be enlarged to twice its size without anything being cut off. Reduced-motion settings are respected.
- Durations are written the way people say them, "1 h 10", and read aloud as "one hour ten".
- Nothing is timed against the person. The strip can be ignored, and there are no streaks to lose.
- Plain language throughout, for people who find reading hard and so that it can be translated cleanly. The layout works right to left.
- It runs on small and old phones and on a computer.

## Privacy

- No account, no advertising and no measurement of what people do in it.
- Everything is stored on the person's own device. Nothing is sent anywhere unless they press keep a copy, print or share.
- The copy is one readable file that belongs to them.
- "Erase everything" is one button with one confirmation, and it really erases.
- What people write on a list can be private: health, money, family. Reminders for things coming round can be set to show no words on the lock screen.
- If keeping lists in step across devices is ever added, it must be something the person turns on, and encrypted so that nobody else can read it.

## The mockup

[mockup/index.html](mockup/index.html) shows six screens: first run, Today, the strip after a tick, the "last time" card, one thing's history with its day to start by, and the weekly look-back. On the Today screen the ticks can be pressed to see the strip open. The picture [mockup/hindsight-screens.png](mockup/hindsight-screens.png) shows the same six screens.
