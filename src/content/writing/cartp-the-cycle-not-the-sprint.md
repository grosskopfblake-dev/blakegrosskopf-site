---
title: "CARTP: the cycle, not the sprint"
description: "I passed the Certified Az Red Team Professional exam. This isn't a walkthrough, and it never will be. It's the operating loop that got me there: orient, enumerate, record, drill, repeat, and why the notes mattered more than any single technique."
date: 2026-12-21
tags: ["cartp", "red-team", "azure", "entra-id", "methodology", "certification"]
related: ["operation-vermillion-drift"]
heroAlt: "A looping diagram of orient, enumerate, record, and drill."
---

I passed CARTP. If you came here for the exam, I'm going to disappoint you on purpose:
no environment details, no paths, no flags, no hints. That's the deal you agree to when
you sit it, and it's a good deal. The exam is only worth something if the next person
has to earn it the same way.

What I can share is the part that actually transfers: the loop I ran for months, and
the habits that made the exam feel like one more turn of it instead of a cliff.

## The exam rewards a cycle, not a burst

Cloud identity attacks don't usually fall to one clever move. They fall to patience.
You learn a little about the tenant, that changes what you can ask for, and what you
can ask for changes what you learn next. Every step is small. The skill is not losing
the thread between them.

So I stopped thinking about preparation as "study the techniques" and started thinking
about it as a cycle I could run the same way every time, tired or not:

1. **Orient.** Before touching anything, write down where I am, who I am, and what I
   already know. Most of my wasted hours came from skipping this and re-running
   enumeration I'd already done.
2. **Enumerate.** Ask the environment what this identity can see and do. Not what I
   *hope* it can do.
3. **Record.** Every finding goes into notes the moment I see it, with the exact
   context that produced it. If it isn't written down, it didn't happen.
4. **Drill.** Anything I fumbled gets turned into a short, repeatable exercise and run
   again until it's boring.
5. **Repeat.** New access means a new orientation. Back to step one.

None of that is novel. The hard part is doing it on the fortieth iteration exactly as
carefully as the first.

## Notes are the real tool

The single biggest thing I'd tell anyone starting a practical cert: **your notes are an
offensive tool, not a study aid.** Treat them like one.

I kept a dedicated vault for the course, built as a pipeline rather than a pile:

- an **inbox** for raw, messy capture during labs, where speed beats structure;
- **course notes** per module, rewritten in my own words after each pass;
- **technique pages**, one per attack, each with what it needs, what it gives you, and
  what a defender would see;
- **tool pages** and **cheatsheets** distilled from the technique pages, so the commands
  I'd actually reach for lived in one place.

Raw notes flow down that pipeline and get sharper at each stage. By the end, the
cheatsheets were short because the technique pages behind them were thorough. When
something broke at 2 a.m., I wasn't searching the internet. I was searching myself.

The other half was **recording**. Screenshots and timestamps for every meaningful step,
logged as I went rather than reconstructed afterward. A practical exam ends in a report,
and a report written from memory is a report with holes in it. Capturing evidence in
real time is a habit, and habits are built in the labs, not on exam day.

## Persistence is a process, not a personality trait

There were long stretches where nothing worked. Everyone who's done one of these has
that story. What got me through wasn't some reserve of grit. It was having a process
that told me what to do next when I was stuck:

- **Stuck means re-orient.** Go back to the notes, re-read what I actually have, and
  list what I haven't tried. The answer was almost always already on the page.
- **Fumbles become drills.** If something took me three tries, it got a drill. The
  second time it showed up, it took one.
- **Breaks are part of the loop.** Stepping away with a clear note of where I stopped
  beat grinding with a tired head. The note made the break cheap.

Persistence, for me, ended up meaning "keep running the cycle," which is a lot easier
to sustain than "keep trying harder."

## What it changed about how I work

CARTP sharpened how I think about cloud identity as an attack surface: tokens, trust
relationships, and the seams between on-prem and cloud are where the interesting
problems live. It's the same lane as my lab work in
[Operation Vermillion Drift](/work/operation-vermillion-drift/), just pushed further.

But the bigger change is the methodology. The orient, enumerate, record, drill loop is
how I approach every engagement now, lab or otherwise, and it's the same habit set that
lets me write the defensive half afterward. You can't write the detection for a step you
didn't document.

## Next: PNPT

Next up is **PNPT**, which will move the work from cloud identity back toward internal
networks, Active Directory, and a full report-and-debrief style engagement. Different
terrain, same loop. When I start it, I'll start it the way I finished this one: a fresh vault, an empty
inbox, and a cycle I already trust.

## The takeaway

Practical certs don't test whether you've seen a technique. They test whether you can
keep a clear head and a clean record across a long, ambiguous chain of small wins. Build
the cycle, keep the notes like they're part of your toolkit, and drill what you fumble.
The exam is just one more turn of the loop.
