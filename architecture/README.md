# architecture

> **Experimental.** The questions and their order may change. Tell us what breaks.

A Claude Code skill for the moment before something gets built. It gives the agent a short set of questions that the design must answer, each in a line or two, where "does not apply, because ..." is a good answer. The questions come from 19 well-known patterns for applications that can grow, stay modular and stay simple.

## When it loads

Before designing a new application, a service, a data store, a screen that adds things up (a dashboard, a report, totals) or a job on a clock. Also when you ask for a review of such a design. Not for a small fix inside an existing design.

You can also run it by name: `/architecture`.

## What it does

1. **Sizes the job first.** A tool for one person, on one machine, with little data gets two questions and then stops. The skill is meant to keep a small thing small.
2. **Asks the rest only for something bigger:** the shape of the program, where each fact lives, how much each screen reads, what happens with a second copy or a second run, what is a special case, what to measure, and in what order to build it, with a trial before anything is charged, sent or deleted for real.
3. **Ends with three checks:** count the parts and remove those nothing needs today, follow one record through the whole design (late, twice, out of order and halfway), and cut every sentence that decides nothing.

The questions are in [SKILL.md](https://github.com/dmealing/dougs-ai-tools/blob/main/architecture/skills/architecture/SKILL.md), which is short enough to be read whole. Each pattern has an entry in [patterns.md](https://github.com/dmealing/dougs-ai-tools/blob/main/architecture/skills/architecture/patterns.md) with when to use it, when not, an invented example and a link to a public source. The agent opens that file only for the entry it needs.

### The 19 patterns

| Group | Patterns |
|---|---|
| Room to grow | Build so a second copy can run. A small core with the rest as plug-ins. Separate systems joined by clear APIs. One program with clear modules first. Every job safe to run twice. |
| Clean facts | One home for each fact. A check catches drift. Generated and hand-written code in separate files. |
| Fast reads | Store a costly answer once. Roll up small records. Ask the same question once per request. Few queries per screen. |
| Keep it small | Use what exists. Measure first. The simplest design that does the job. The general case, not a special path. The common 80% with a hook for the rest. Screens from shared parts. Share code once the pattern is clear. |

Some of these pull against each other, such as "simplest" and "ready for a second copy". The reference file says which one wins, and when.

## Install

Pick one.

### As a Claude Code plugin

```sh
claude plugin marketplace add dmealing/dougs-ai-tools
claude plugin install architecture@dougs-ai-tools
```

Plugin skills carry the plugin's name as a prefix, so the command is `/architecture:architecture`. The agent also loads the skill by itself when a task calls for a design.

### With the install script

```sh
git clone https://github.com/dmealing/dougs-ai-tools.git
sh dougs-ai-tools/architecture/install.sh
```

This copies the two files to `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/architecture/`, and the command is `/architecture`. Run the script from the cloned repository: it uses code in the repository's `lib/` folder.

| Command | Effect |
|---|---|
| `sh install.sh` | Install. Does nothing if the same version is already there. Refuses to overwrite a file that differs. |
| `sh install.sh --force` | Install, replacing a file that differs. |
| `sh install.sh --uninstall` | Remove the skill. Refuses if an installed file differs from the shipped one. |
| `sh install.sh --uninstall --force` | Remove the skill even if an installed file differs. |

Requirements: Claude Code. The skill starts no other session and calls no service.

## When not to use this

- **A small fix inside an existing design.** Follow the design that is there.
- **Your project has its own architecture rules or decision records.** Those come first. The questions can still show a gap in them.
- **How a screen looks.** That is the [design](https://github.com/dmealing/dougs-ai-tools/tree/main/design) tool.

## Where this is weak

- **It asks, it does not check.** Nothing reads the finished code and compares it with the answers.
- **It is for ordinary business applications:** one team, one database, screens and jobs. Real-time control, very large scale and machine learning have questions of their own that are not here.
- **The patterns are a choice.** They favour one program, one database and few parts. If you have good reasons for many services, some of the questions will argue with you.

## What a test showed

Before the first release, fresh agents designed three invented things, with and without the skill, on the same model and effort. Judges who were not told which was which scored the designs on a sheet written beforehand. After round 1 the skill got a question on build order and trial runs, and a clearer one on late and repeated events. Round 2 tested that version.

| Round | Task | With the skill | Without |
|---|---|---|---|
| 1 | A web application with a dashboard, a night job and two calendars (3 designs each) | 19.5 of 21 | 14.7 of 21 |
| 1 | A one-person command that reads a text file (2 designs each) | 10 of 10, 497 words | 9 of 10, 834 words |
| 2 | The same web application, 3 new designs with the skill, on a longer sheet | 24.5 of 27 | 18.2 of 27 |
| 2 | A web application for volunteer crews with offline phones (2 designs each) | 24.5 of 27 | 16.8 of 27 |

Read this with care:

- It is a small number of designs on one model, and the judge was the same model.
- The designs made with the skill can be recognised by what they say, even with the layout made alike, so the judging was not fully blind.
- The sheet asks for some of the same things as the skill. Part of the gain is that the designs say things the others leave unsaid, such as the number of queries per screen.
- They were not better at the rules of the subject itself. Both designs for the volunteer crews missed a case with a late phone update that the designs without the skill handled.

## Tests

```sh
sh architecture/tests/run.sh
```

They cover the installer, and check that all 19 patterns are asked about in the skill and explained with a source in the reference file, that the skill asks for a build order and a trial, that the main file stays short, and that the manifests agree.

## Licence

Apache-2.0. See [LICENSE](https://github.com/dmealing/dougs-ai-tools/blob/main/LICENSE).
