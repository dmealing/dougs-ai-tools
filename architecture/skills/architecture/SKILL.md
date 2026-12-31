---
name: architecture
description: Use before designing a new app, service, data store, a screen that adds things up (a dashboard, a report, totals) or a job on a clock, and when reviewing such a design. A short set of questions the design must answer in a line or two each - the fewest parts, one home per fact, few reads per screen, safe with two copies and safe to run twice. Not for a small fix inside an existing design.
---

# Architecture

Answer these questions in the design, each in a line or two, where the reader needs the answer. "Does not apply, because ..." is a good answer. They make you decide, not build: an answer should remove a part more often than it adds one.

P1 to P19 are the patterns behind the questions. When one is unclear or you are about to break it, read its entry in `${CLAUDE_SKILL_DIR}/patterns.md`: when to use it, when not, and the source.

## Size it first

Write down who uses it, what grows and by how much a day, and what a mistake costs.

**One person, one machine, little data:** answer only questions 1 and 2, name nothing else, and stop. The design is a few short paragraphs: one program, the data where it already is, no settings, no list of what does not apply. Skip the rest of this file.

## The questions

**Shape**

1. What is the simplest version that does the whole job? What did you leave out, and what would make you add it? (P9)
2. What already does part of this: your own code, the platform, a library? (P3)
3. Which modules, split by business subject and not by technical layer, and what may each ask of the others? Start as one program. For every separate service, name today's reason. (P14)
4. Which needs belong to only some customers or sources? Put them behind one small contract, outside the core. Write the contract down: what goes in, what comes out. (P2)
5. Which other systems does it talk to, through which API, and who may call? What does it do when one is slow or down? (P4)

**Facts**

6. For each main fact, where is its one home? List every copy, and how it is rebuilt when the fact is corrected or arrives late. (P8)
7. Which things must agree, and which check fails the build when they do not? (P11)
8. Which files are generated? They are never edited. Where does custom code go, and how does it attach? (P18)

**Reads**

9. For each screen, how many queries? Write the number. None runs once per row. Join related data and let the database add up. Two separate lists in one join multiply the rows, so use two queries. (P16)
10. What is asked more than once in a request? Load permissions once and pass them on. (P13)
11. What is worked out while the person waits? Store it if it is costly, and say what refreshes it. Do not store what is quick to work out. (P5)
12. What grows every day? At which levels is it totalled (hour, day, month, year), which level does each date range read, and when is the raw data archived? Medians and percentiles cannot be added up: store counts in fixed bands, or read the rows if they are few. (P6)

**Copies and repeats**

13. What lives only in one program's memory: live values, timers, sessions, positions in a feed? What breaks when a second copy starts? What breaks first at ten times the use? (P1)
14. For each job, retry and incoming message: what makes a second run harmless? Name the unique key. What happens if it stops halfway, above all between an outside action (a charge, a mail) and writing it down? (P17)

**Same and different**

15. What is treated as a special case? State the general rule that covers it, as data or one contract, never a branch on a customer's name. (P10)
16. Does the usual case work with no setup, and is there one clear place for the unusual one? (P12)
17. Which screen parts are shared, with behaviour apart from looks, and do generated screens use them? (P15)
18. Has a thing really repeated before you share it? If not, leave the copy. (P19)

**Proof**

19. What will you measure, and what number would change this design? (P7)

## Before you finish

- **Count the parts:** programs, data stores, queues, outside runners. For each, say what breaks today without it. If nothing does, remove it.
- **Follow one record** from arrival to the screen, then the same record late, twice, and with the program stopped halfway. Fix what does not hold.
- **Cut** each sentence that decides nothing.

When you review a design, ask the same questions and report only the ones it answers wrongly or not at all, the costliest first.
