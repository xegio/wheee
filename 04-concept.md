# Stage 4: The concept

Written by Claude, 2026-12-25. Candidate 1 from [03-candidates.md](03-candidates.md). Working name: **Hindsight**.

> **Note added on 2026-12-25 after the outside review.** This concept failed its review: the verdict was "do not build it", and I accept it. See [07-peer-review_00.md](07-peer-review_00.md) and [08-review-response_00.md](08-review-response_00.md). Three statements below are wrong and are kept only as a record of what I believed. (1) The experiments do not show the remedy changing what people did: in the study I cite, people predicted later and finished when they would have anyway, and their predictions were no more accurate. (2) "The few tools that do learn need a start-stop timer" missed TaskChute Cloud in Japan and several apps released in 2026. (3) The name Hindsight is already used by a to-do app.

## The choice

I chose **learning from one's own past doing: how long it really took, and how it went last time**.

Stage 3 found no clean gap, so this is a choice among imperfect candidates. It beat the others for these reasons.

- **Against official post, from arriving to dealt with.** The pain there sits with a minority of roughly 5 to 20%, at least eighteen small apps already ship the same chain to almost no users, and the owners of the inbox began doing it free in late 2026. It would also need a model that reads private documents. The one part of it nobody does, remembering what was done last time, is the heart of the candidate I chose.
- **Against letting someone else step in.** The value falls to another person, nothing makes today the day to do it, and two decades of tools aimed straight at it have gone unused. It can be a by-product of the chosen concept later, not its purpose.
- **Against the short conversation with a clinician.** It matters a few times a year, and the gap is at a moment when a person has to ask permission to record.
- **Against problems with companies and offices.** The open part is narrow and very large companies are closing it.

The chosen candidate is the only one where three things hold together. Everybody who plans a day has the problem. The place a remedy would live, a list of what to do today, is something most people already keep. And there are experiments in which the remedy changed what people did.

## The problem

People plan from the task in front of them and not from their own history.

- In the study I re-opened, students expected to finish a thesis in 33.9 days and took 55.5. Fewer than a third finished by their own best estimate. They said two thirds of their past projects had run late, and predicted optimistically anyway. Only 7% of their thoughts while predicting were about the past ([Buehler, Griffin and Ross 1994](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf)).
- People remember past tasks as shorter than they were, which is part of why the next estimate is short too ([Roy, Christenfeld and McKenzie 2005](https://doi.org/10.1037/0033-2909.131.5.738), read as an abstract in Stage 2).
- What is not used fades within months, so a job that returns once a year is partly worked out again each time (Stage 2, theme 20; this step is my inference, because nobody has measured it in ordinary life).

The result is familiar. A list for the day that would take nine hours. A yearly job started too late because it "only takes an afternoon". The same snag met again because the lesson from last time was never kept anywhere.

The knowledge that would fix this exists for a moment, in the person's head, at the point they finish. Nothing they use catches it. The day planners with millions of users hold a planned duration and never learn the real one. The few tools that do learn need a start-stop timer, are sold to knowledge workers, and in the one field test found most people did not keep up the timing. For the yearly job, calendars say when and mail says what was bought, but nothing in wide use holds how I did it and what I would change.

## Who has it

Anyone who plans their own time: students with assignments, people at work, parents, carers, people running a home or a small trade. It is sharpest for people who regularly promise more than fits, for people who lose track of time, and for anyone facing a job they last did a year ago.

I do not claim that everyone feels this as a problem they would go looking to solve. Stage 3 could not settle whether the small use of existing tools shows a clumsy solution or weak demand. That is the main risk, and the review packet will say so.

## What the software does

Hindsight is a list for today that remembers.

1. **You write what you mean to do today**, as you would on paper. For each thing you can tap a rough size: 15 minutes, half an hour, an hour, two hours, longer.
2. **When you tick something off, it asks one question.** "About how long did that take?" The answer is one tap, and the likeliest answer is already selected, worked out from when you started or last ticked something. You can add a line for next time, or not.
3. **The next time you write something like it, the list tells you what happened last time.** "Last time, three weeks ago: 1 hour 10. You had allowed 30 minutes. Your note: needed the customer number." It then allows the honest amount without being asked.
4. **It tells the truth about today.** "This list is about six hours of doing. You have about four before 6 pm." You choose what moves to tomorrow before the day decides for you.
5. **Things that come round come back by themselves.** If something has been done at a steady rhythm, weekly, monthly or yearly, it returns with last time's note and, where there is a date to meet, with a day to start by that is worked out from how long it really took.
6. **Long jobs are kept as sittings.** A tax return done over four evenings is remembered as four sittings, six and a half hours, finished one day before the deadline.
7. **Once a week it shows what it has learned**, in a few plain lines: the things that take you longer than you think, the things that take less, and where the hours of doing went.

It needs no account, no set-up and no timer. Everything it knows stays on the person's own device unless they export it. Printing a job's steps and notes for someone else to follow is an extra, and so is sharing a list.

It leaves out projects, priorities, tags, teams and calendar integration. Those exist elsewhere and are not the need.

## Why this approach should work

**It applies what the experiments found.** Giving people the recorded duration of their own past attempts made their predictions more accurate in all three experiments of one study ([Roy, Mitten and Christenfeld 2008](https://doi.org/10.1037/1076-898X.14.3.266), read as an abstract). In the study I re-opened, 60.0% of people who were made to connect their past experience to the task in front of them finished when they had predicted, against 29.3% of the control group. Hindsight makes that connection for the person at the moment of planning, every time.

**It answers each reason the earlier attempts failed.** Stage 3 found four.

| Why earlier attempts failed | What Hindsight does about it |
|---|---|
| A tool opened once a year is forgotten. | It is the list a person uses every day. The yearly job rides along in it. |
| Recording was a separate chore: a timer to start and stop, or a note to write when tired of the task. | The record is one tap at the tick, which the person was making anyway. A note is optional. |
| Nothing came back today for the effort. | On the first day it shows whether the list fits the day. Within a week or two, most repeated things have a "last time". |
| The record had to be gone and looked for. | It comes back by itself when the person writes the task again, or when its time comes round. |

**It holds something the large assistants cannot see.** They read mail, photos and calendars. How long a job took a person, and what they would do differently, is in none of those. It exists only at the moment of finishing.

**It gets better with use, and it adapts to the person.** The longer the list is used, the more it knows about this person's own time. When something takes longer than expected, the list changes its expectation. It does not tell the person to be faster.

## What could make this wrong

- People may not want it. Tools for planning a day are the most crowded kind of software, free ones included, and people who track things often stop within about three months.
- The tap at the tick may be skipped. The design has to work with guessed durations and get better when they are confirmed.
- Matching "something like it" from a few typed words will sometimes be wrong. It must be easy to correct and must never hide a task.
- Seeing overruns could discourage some people. The tone has to stay kind and plain.
- The benefit has not been measured outside small studies of students, and the harm from misjudging time has not been measured at all.
