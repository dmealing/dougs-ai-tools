# The 19 patterns

Read the entry you need, not the whole file. The numbers match P1 to P19 in `SKILL.md`. The examples are invented.

| Room to grow | Clean facts | Fast reads | Keep it small |
|---|---|---|---|
| P1 a second copy, P2 plug-ins, P4 clear APIs, P14 one program first, P17 safe to run twice | P8 one home, P11 checks catch drift, P18 generated code apart | P5 store costly answers, P6 roll up, P13 ask once, P16 few queries | P3 use what exists, P7 measure, P9 simplest design, P10 general case, P12 the common 80%, P15 shared screen parts, P19 share late |

**Where they pull against each other:**

- P9 against P1: build the simple version, and write down what breaks with a second copy. Fix it now only if the thing is public or runs jobs on a clock.
- P3 against P19: look for what exists first; make something shared only once it has really repeated.
- P8 against P5 and P6: a stored total is allowed because a program makes it from the one home and can make it again.
- P10 against P9: one rule for the cases you know, not a framework for cases you imagine.

## P1. Build so a second copy can run

Keep nothing important only in one running program's memory. Put it in the database or another shared store, so copies can be added as use grows.

- **When:** anything the public uses, or that runs jobs on a clock.
- **Not:** a private tool for one person. Note what would break and move on. A short-lived cache that can be lost is fine.
- **Example:** a chat page keeps its list of open rooms in a table, so either of two copies can answer.
- **Source:** [The Twelve-Factor App, Processes](https://12factor.net/processes)

## P2. Small core, the rest as plug-ins

Keep the core small. Special needs come in through a fixed contract.

- **When:** customers or sources differ and more will come.
- **Not:** before there are two real cases to test the contract. A contract can be one interface in the same program; it needs no loader and no marketplace.
- **Example:** a parcel tracker has one carrier contract, "give me the events since this time", and one small module per carrier.
- **Source:** [Hexagonal Architecture, Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture); [Plugin, Martin Fowler](https://martinfowler.com/eaaCatalog/plugin.html)

## P3. Use what exists, and share it

Look in your own code, the platform and open source before writing. Turn real repeats into a library.

- **When:** sign-in, permissions, tables, schedules, payments, mail.
- **Not:** when two things only share a name, or the library brings more than the job needs. P19 is the limit.
- **Example:** a club site uses the database's own scheduler instead of a new job server.
- **Source:** [Choose Boring Technology, Dan McKinley](https://mcfunley.com/choose-boring-technology)

## P4. Separate systems, joined by clear APIs

Each system owns its data and others reach it through a defined, secured API. A job many applications need becomes one service.

- **When:** two or more applications need the same data or the same outside provider.
- **Not:** inside one application. Modules in one program call each other directly. Put a queue between them only when a busy system must be protected.
- **Example:** the stock system answers "how many are left" over its API; the shop never reads the stock tables.
- **Source:** [Integration Database, Martin Fowler](https://martinfowler.com/bliki/IntegrationDatabase.html); [Bounded Context, Martin Fowler](https://martinfowler.com/bliki/BoundedContext.html); [Queue-Based Load Leveling, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling)

## P5. Work out a costly answer once, store it, then read it

If an answer takes many reads, store the result when the data changes, and let screens read it.

- **When:** totals, joins over many sources, anything shown often and changed seldom.
- **Not:** what is quick to work out again. A stored copy that saves nothing only adds a way to be wrong.
- **Example:** a league table is written when a match result is saved, and read by every visitor.
- **Source:** [Materialized View pattern, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/materialized-view)

## P6. Roll up small records

Add small records into hour, day, month and year totals. Read the level that fits the date range. Archive the raw data.

- **When:** readings, clicks, payments: anything that grows every minute.
- **Not:** small tables. And not for figures that cannot be added up: the median of a month is not the median of its days. Store counts in fixed bands, which do add up, or read the rows when they are few.
- **Late records:** work the affected hour out again from the raw rows, then the levels above it. Adding the new amount on top counts a repeat twice. Do not archive raw rows before the time for late records has passed.
- **Example:** a weather site draws a year from 12 month rows, and today from 24 hour rows.
- **Source:** [Hierarchical continuous aggregates, Timescale](https://docs.timescale.com/use-timescale/latest/continuous-aggregates/hierarchical-continuous-aggregates/); [Histograms and summaries, Prometheus](https://prometheus.io/docs/practices/histograms/)

## P7. Measure first

Let numbers choose the fix. Count the calls or run a profiler before adding a cache, a view or a rewrite.

- **When:** any work on speed, memory or cost.
- **Not:** as a reason to leave a plain fault, such as one query per row.
- **Example:** "we add a second copy when a page takes over 500 ms for one request in twenty."
- **Source:** [Yet Another Optimization Article, Martin Fowler](https://martinfowler.com/ieeeSoftware/yetOptimization.pdf)

## P8. One home for each fact

Keep each fact in one place. Everything else reads it, or is made from it by a program and can be made again.

- **When:** always, above all for status, prices, names, permissions and lists of allowed values.
- **Not:** a ban on stored results (P5, P6) or on a record of what was true then: the price on an old invoice is its own fact.
- **Example:** an order's status is worked out from its events; no screen writes a status field.
- **Source:** [Don't repeat yourself, Wikipedia](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself); [Materialized View pattern, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/materialized-view)

## P9. The simplest design that does the job

Start with the fewest parts that work. Add one when a real need shows up.

- **When:** always, most of all for private tools.
- **Not:** a reason to skip P1 and P17 in something that charges people or runs on a clock.
- **Example:** a booking page for one hall is one program and one database. No queue, no cache.
- **Source:** [Yagni, Martin Fowler](https://martinfowler.com/bliki/Yagni.html)

## P10. Solve the general case and the root cause

Do not add a path for one case. Find the rule that covers it and its neighbours.

- **When:** a customer or type is about to be named in the code, or a fix treats a symptom.
- **Not:** a framework for a case that will not come back (P9).
- **Example:** one branch closes on Mondays. Opening days become a field every branch has, not a check for that branch.
- **Source:** [Rule of Representation, Eric Raymond](http://www.catb.org/~esr/writings/taoup/html/ch01s06.html)

## P11. Let a check catch drift

When two things must agree, the build fails if they do not.

- **When:** code against database, a client against an API, generated files against their source.
- **Not:** when the second copy can go away. That is better than a check.
- **Example:** the build generates the client again and fails if a file changed.
- **Source:** [Architectural fitness function, Thoughtworks](https://www.thoughtworks.com/radar/techniques/architectural-fitness-function); [Contract Test, Martin Fowler](https://martinfowler.com/bliki/ContractTest.html)

## P12. Cover the common 80%, leave a hook for the rest

The usual case works with no setup. Unusual needs have one clear place for custom code.

- **When:** generators, tables, forms, imports, shared libraries.
- **Not:** a switch for every wish.
- **Example:** an import reads any file with standard column names; one function per odd supplier turns its file into that shape.
- **Source:** [The Rails Doctrine, Convention over Configuration](https://rubyonrails.org/doctrine)

## P13. Ask the same question once per request

Load permissions and other shared facts once at the start, then pass them on.

- **When:** a page needs the same row, or many permission answers.
- **Not:** when a write in between can change the answer.
- **Example:** a page loads the list of teams a person may see, and every query on the page filters by it.
- **Source:** [DataLoader, caching per request](https://github.com/graphql/dataloader#caching)

## P14. Start as one program with clear modules

Divide by business subject, such as orders or billing, not into "screens" and "database". Modules use only each other's public side. Split a part out when there is a real reason.

- **When:** a new application.
- **Not:** when a part already serves several applications, or needs its own scale or its own safety. Then use P4.
- **Example:** a clinic system has bookings, patients and invoices in one program. Invoices ask bookings for finished visits and never read its tables.
- **Source:** [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html), [Microservice Premium](https://martinfowler.com/bliki/MicroservicePremium.html) and [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html), Martin Fowler

## P15. Build screens from shared parts

Keep how a part behaves apart from how it looks. Generated screens use the application's own parts too.

- **When:** the second screen with the same table, form or chart.
- **Not:** parts that look alike and behave differently (P19).
- **Example:** one table part handles sorting, pages and selection; each screen passes in columns and style.
- **Source:** [Headless Component, on Martin Fowler's site](https://martinfowler.com/articles/headless-component.html)

## P16. Get what a screen needs in few queries

Join related data, use a view for a join many screens need, and let the database add up. Never run one query per row.

- **When:** every screen and every API that feeds one.
- **Not:** joining two separate lists. Ten posts and ten authors come back as 100 rows; use two queries.
- **Views:** a plain view is always current. A stored view is faster and can be out of date, so say when it is refreshed.
- **Example:** an order page runs two queries: the order with its customer, and the order's lines with their products.
- **Source:** [Chatty I/O, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/); [Single and split queries, Microsoft](https://learn.microsoft.com/en-us/ef/core/querying/single-split-queries); [Materialized views, PostgreSQL](https://www.postgresql.org/docs/current/rules-materializedviews.html)

## P17. Make every job safe to run twice

A retry, a repeated message or a second copy must not charge, send or count twice. A late or older message must not overwrite newer facts.

- **When:** payments, mail, jobs on a clock, imports, webhooks.
- **Not:** plain reads.
- **How:** give each piece of work a key made from what it is (this invoice, this month), not from when it ran. Make the key unique in the database, and send the same key to the provider. Write down the intent before the outside action and the result after it, so a stopped run can be picked up. A lock alone does not cover a stop between the two.
- **Late or out of order:** keep the time or version the sender gave. Apply a change only when it is newer than what is stored, and work totals out again from the source instead of adding to them. Say what happens to a change that comes before the thing it changes, or after an action that cannot be undone.
- **Example:** a reminder has the key (visit, "day before"). The row is written first; a second run finds it and sends nothing.
- **Source:** [Making retries safe with idempotent APIs, Amazon](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/); [Resequencer, Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/patterns/messaging/Resequencer.html)

## P18. Keep generated and hand-written code in separate files

Never edit generated code, or you cannot safely generate it again. Custom code goes in its own file and plugs in. To change the output, change the model or the template.

- **When:** anything is generated: database access, API types, forms.
- **Not:** a starter file that is generated once and then yours. Say which kind each file is.
- **Example:** `generated/customer.ts` is replaced on every run; `customer.custom.ts` adds the credit check.
- **Source:** [Generation Gap, Martin Fowler](https://martinfowler.com/dslCatalog/generationGap.html); [Best Practices for Model-Driven Software Development, InfoQ](https://www.infoq.com/articles/model-driven-dev-best-practices/)

**The sources disagree** on saving generated code in the repository. InfoQ advises against it. Saving it lets a reviewer see each change, and then a check has to fail when it no longer matches its source (P11).

## P19. Share code once the pattern is clear

A wrong shared part costs more than a copy. If a shared part keeps growing switches, split it again.

- **When:** you are about to make a library, a base class or a common component.
- **Not:** facts. A price in two places is not a harmless copy (P8).
- **Example:** two reports both have a date filter and little else in common. They stay two reports.
- **Source:** [The Wrong Abstraction, Sandi Metz](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction)

## Build order and a trial run

Question 20 is not one of the 19 patterns. Build a thin path from arrival to the screen first, then add to it. Let anything that charges, sends or deletes run for a while with the real effect switched off: it writes down what it would have done, and a person compares that with what should have happened. Say who compares, and what has to be right before it is switched on. See [Dark Launching, Martin Fowler](https://martinfowler.com/bliki/DarkLaunching.html).

## A path that is usually too much

Separate models for reading and for writing ([CQRS, Martin Fowler](https://martinfowler.com/bliki/CQRS.html)) add risk and complexity in most systems. A view or a stored total gives most of the gain. Stop there unless you have measured that it is not enough.
