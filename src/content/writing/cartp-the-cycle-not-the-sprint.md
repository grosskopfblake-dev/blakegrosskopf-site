---
title: "Passing CARTP came down to a repeatable loop and good notes"
description: "I passed the Certified Az Red Team Professional exam. A high-level look at the process behind it: a consistent orient, enumerate, record, drill loop, a structured note vault, and capturing evidence as I went."
date: 2026-12-21
tags: ["cartp", "red-team", "azure", "entra-id", "methodology", "certification"]
related: ["operation-vermillion-drift"]
heroAlt: "A looping diagram of orient, enumerate, record, and drill."
---


I passed **CARTP**. Here's the process I used to get there.

## The loop

Attacking cloud identity is rarely one big move. You learn a little about the tenant,
that changes what you can request, and what you can request changes what you can
enumerate next. Each step is small, and the hard part is keeping track of all of them.

So I ran the same cycle every session:

1. **Orient.** Write down which identity I'm operating as, what access I have, and what
   I already know. Most of my wasted time early on came from skipping this and
   re-running enumeration I'd already done.
2. **Enumerate.** Check what the current identity can actually see and do, not what I
   expect it to.
3. **Record.** Log every finding as I find it, with the context that produced it.
4. **Drill.** Anything I struggled with became a short exercise I repeated until I
   could do it without looking anything up.
5. **Repeat.** New access means re-orienting from step one.

None of this is new. The value was in running it the same way every time, especially
late in a long session.

## Simple entry, then the loop

[Operation Vermillion Drift](/work/operation-vermillion-drift/) is the clearest example
of this loop in my own work. It started with **one public-facing URL**. Nothing exotic.
Enumerate what it exposes, take what it gives you, re-orient as whoever you are now,
enumerate again. A few turns of that took it from an anonymous web request to
**Contributor on the resource group**.

That's the pattern in cloud: **the entry point is usually something simple**, like an
exposed URL or a misconfigured storage blob. **The depth comes from the loop**, not the
first finding.

## Note taking

Everything lived in **Obsidian**. Linked pages and fast search made it easy to keep
notes centralized and jump between a technique, the tool it uses, and the module it came
from.

To move the vault between machines I used **Syncthing** instead of a cloud drive. It
syncs **device to device over encrypted connections**, so my notes were never uploaded
to or stored on a third-party service. It's the same principle I'd apply on an
engagement: sensitive data moves directly between machines you control, and nowhere
else.

The vault was organized so notes got more refined as they moved through it:

- **Inbox:** raw capture during labs. Speed over structure.
- **Course notes:** one page per module, rewritten in my own words after each pass.
- **Technique pages:** one per attack, covering prerequisites, what it gives you, and
  what a defender would see.
- **Tools and cheatsheets:** the commands I actually used, pulled from the technique
  pages into one place.

By the end, the cheatsheets were short because the technique pages behind them were
thorough. When I got stuck, my first stop was my own notes, and they usually had the
answer.

## Recording evidence

A practical exam ends in a report, so I practiced capturing evidence the whole way
through the labs: **screenshots and timestamps for every meaningful step**, logged as I
went instead of reconstructed afterward. Writing a report from memory leaves gaps.
Building the habit in the labs meant it was automatic when it counted.

## Staying persistent

There were long stretches where nothing worked. What helped was having a defined next
step for being stuck instead of just trying harder:

- **Re-orient.** Go back to the notes, review what I actually have, and list what I
  haven't tried yet.
- **Turn mistakes into drills.** If something took three attempts, I drilled it so the
  next time took one.
- **Take real breaks.** Stepping away with a clear note of where I left off was better
  than grinding through with a tired head.

## What I'm taking forward

CARTP deepened how I look at cloud identity as an attack surface, particularly tokens,
trust relationships, and the boundary between on-prem and cloud.

The bigger takeaway is the methodology. Orient, enumerate, record, drill is how I
approach every lab now, and documenting each step as I go is also what makes it possible
to write the defensive side afterward.

## Next: PNPT

Next up is **PNPT**, which shifts the focus to internal networks, Active Directory, and
a full engagement with a report and debrief. I plan to approach it the same way: a new
vault, the same loop, and notes from day one.

## The takeaway

Practical certs test whether you can stay organized across a long chain of small steps.
Run a consistent loop, treat your notes as part of your toolkit, capture evidence as you
go, and drill whatever slows you down.

---

*No exam content is shared in this post.*
