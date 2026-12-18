# design

> **Experimental.** The rules, the targets and the design-file format may change. Tell us what breaks.

A Claude Code skill for any work that changes how a web page or app screen looks. It gives the agent a short set of rules that hold for every product, a feature inventory that stops a redesign losing controls, biases for each kind of application, a per-project `DESIGN.md` that fixes the palette and type, a brief template for asking a model to design, and two scripts that measure the result. It recommends Claude Fable for design work and tells you so before it starts.

## The problem

Pages built by a coding agent tend to look alike, and tend to look unfinished. The cause is mostly not taste. Each page is generated fresh, so each page invents its own font sizes, colours and corner radii, and where nothing is specified the model falls back on the same defaults as every other generated page.

You can measure it. In the author's review of a set of live generated pages, the ones that looked amateur had 14 to 18 font sizes where a designed page has about six, up to half of their text under 12px, a terminal typeface and capital letters used for labels, an outline around a great many blocks, and a pure black or pure white background. Words like "premium" and "sleek" in a prompt make this worse, because they resolve to those same defaults.

What fixes it is a written plan with a small number of named values, read before any styling is done, and a count afterwards of what was actually built.

## What the skill does

When UI work starts, the agent:

1. **Checks the model.** If the session is not on Claude Fable it says so once and asks whether to switch or continue. It never switches by itself.
2. **Reads `DESIGN.md`** at the repository root if there is one, and uses its values exactly. If there is none and the work is a new design or a restyle, it works out the application type, decides the values and writes the file first.
3. **Lists every feature of a screen that already exists**, before it redesigns or restyles it: each control, stat, action and piece of information, one row each. The new design accounts for every row.
4. **Follows the shared rules**: thirteen named colours and no others; a page that is never pure white or black; light and dark built from the same names; depth from three surface steps; two font families and six sizes at most; nothing under 12px; one accent with one meaning; one focal point per screen; every state designed; motion that answers an action.
5. **Avoids the known defaults**: gradient heroes, glass and glow, capitalised labels over every heading, three identical feature cards, stat rows, emoji icons, and the rest of the list.
6. **Writes the token plan before code**, sketches each screen in text, builds, takes screenshots at desktop and phone size in both themes, and looks at them.
7. **Measures** with `audit.js` and reports the inventory and the numbers before and after, with each rule it bent.

It applies only to work with a visual effect.

### The feature inventory

A model asked to make a screen look better tends to make it emptier: fewer panels, fewer buttons, detail moved into menus. On a page people read that is often right. On a screen people operate it removes what they came for.

So before any redesign or restyle of an existing screen, the agent writes a table with four columns: the screen, the element, its kind (control, stat, action or information) and where it goes. Where it goes has three values: kept, moved (still on screen, somewhere else), or behind a tap. Behind a tap needs the owner's explicit yes for that row. Nothing is dropped: only the owner removes a feature, and the row then says so.

The inventory is shown with the work, beside any variations and in the final report, with its counts. No rule or target in the skill is a reason to lose a row.

### Application types

With no `DESIGN.md`, the skill starts from a bias for the kind of product: control-dense, game, consumer app, marketing site, developer tool and docs, dashboard and admin, content and reading, commerce and booking, or ambient display. Each gives a default theme, palette tendency, type, density, shape and motion. They are tendencies, not palettes: two products of one type should still look different.

**Control-dense** is for a screen that is operated, not read: a game table, a live dashboard, a console, an editor, a pro or creative tool. Density is the goal there. Panels stay full and open, rows are compact, and controls may be grouped by a surface step or by a rule. The rules that ask for less (a cap on outlined elements, "say each fact once", "detail one click away") do not apply to it. Quality comes from hierarchy, alignment, consistency, the type scale and the shared colour rules, not from removal. The rest still holds: soft backgrounds, both themes from one set of names, six sizes, the 12px floor, contrast, one accent.

### The project design file

`DESIGN.md` at the repository root states one product's design: application type, personality, a palette table with a light and a dark value for each of thirteen tokens, the accent and what it means, fonts and sizes, density, shape, imagery, motion, a "Never" list and a brief block ready to paste into a prompt. When it exists it overrides the type biases. It cannot lower the accessibility floors (contrast, visible focus, target size, minimum text size), and it cannot remove a feature: it decides how a screen looks, not what it does.

The format and a complete example are in [design-file.md](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/design-file.md).

### The two scripts

- **`audit.js`** is one function. Run inside a rendered page (a devtools evaluate call, Playwright's `page.evaluate`, or the console) it reads the computed style of every visible element and returns JSON: font sizes, smallest text, monospace and capitals share, outlined elements, colours, radii, text failing contrast and page lightness, each against a target, with a list of the measures that are over. Called with `{ type: 'control-dense' }` it reports the share of outlined elements as information and does not fail the page for it; every other target still holds. It also counts the controls on the page (links, buttons, inputs and elements with a control role), with no target, so a redesign that has fewer than the page it replaced shows up in the numbers.
- **`check-palette.js`** checks the palette table of a `DESIGN.md` before anything is built: `node check-palette.js DESIGN.md`. It computes the contrast of every text and background pairing in both themes and the lightness of each page colour, and exits non-zero if one fails.

Neither sees whether a page is well composed. The screenshots are for that.

## What it costs

The skill itself costs nothing to run. The model it recommends does: **Claude Fable costs more per token than the other models, and some plans bill it separately.** The skill asks before design work starts and continues on the current model if you say so. It never changes the model and never starts a Fable session for you.

If you want `/design` to always run its turn on Fable, add `model: fable` to the front matter of the installed `SKILL.md`. Check how your plan bills Fable first. That setting applies only when you type the command; when the agent loads the skill by itself the session keeps its model.

The recommendation is a judgment, not a benchmark result. Public design leaderboards put the top few models within noise of each other. Fable is recommended here for design work done inside a real repository, where it has to read the existing code and keep to a written plan.

## Install

Pick one.

### As a Claude Code plugin

```sh
claude plugin marketplace add dmealing/dougs-ai-tools
claude plugin install design@dougs-ai-tools
```

Inside a session, the same steps are `/plugin marketplace add dmealing/dougs-ai-tools` and `/plugin install design@dougs-ai-tools`.

Plugin skills carry the plugin's name as a prefix, so the command is `/design:design`. The agent also loads the skill by itself when a task changes how something looks.

### With the install script

```sh
git clone https://github.com/dmealing/dougs-ai-tools.git
sh dougs-ai-tools/design/install.sh
```

This copies the skill, its reference files and its two scripts to `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/design/`, and the command is `/design`. Run the script from the cloned repository: it uses code in the repository's `lib/` folder.

| Command | Effect |
|---|---|
| `sh install.sh` | Install. Does nothing if the same version is already there. Refuses to overwrite a file that differs. |
| `sh install.sh --force` | Install, replacing a file that differs. |
| `sh install.sh --uninstall` | Remove the skill. Refuses if an installed file differs from the shipped one. |
| `sh install.sh --uninstall --force` | Remove the skill even if an installed file differs. |

Requirements: Claude Code. The audit needs some way to run JavaScript in a rendered page (a browser devtools tool or Playwright). `check-palette.js` needs `node`.

## When not to use this

- **You have a design system already.** If the project has tokens, components and a designer who owns them, follow those. Write a `DESIGN.md` that points at them, or leave this skill out.
- **The product is meant to break these rules.** An art piece, a deliberately maximal brand or a retro terminal look is a choice. Put it in `DESIGN.md`; the skill allows a default by name. If most of the rules would be overridden, the skill is not helping.
- **You want a component library.** This gives rules and measurement, not buttons.
- **Native platforms with their own guidelines.** The rules carry over to a native app in spirit (the type biases include an always-on display), but the audit runs only in a web page, and a platform's own guidelines come first.

## How this compares

Descriptions come from each project's own README or source, read in December 2026; they change, so follow the link before relying on one.

- **Anthropic's [`frontend-design` skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)** tells the model to identify the product and audience first, plan a compact token system, build, and critique its own work, with a list of generic looks to avoid and a floor for responsiveness, focus, reduced motion and contrast. It is shorter and pushes harder for a distinctive result. Better when you want one striking page with no setup. It does not measure the result and has no per-project file, so the second page is designed afresh.
- **[Impeccable](https://github.com/pbakaus/impeccable)** is a larger design toolkit that installs as agent skills, with commands to critique, audit, polish and document a design, files of its own (`PRODUCT.md`, `DESIGN.md`) and a detector with dozens of rules for generated-looking patterns. Better if you want many commands and a detector, or you work across several agents. This skill is smaller: one skill, four reference files and two scripts.
- **The [Google Labs `design.md` specification](https://github.com/google-labs-code/design.md)** defines a `DESIGN.md` that pairs Markdown prose with YAML design tokens for describing a visual identity to an agent. Better if you want a machine-readable token file that other tools consume. This skill does not read that format; its own is plain Markdown with a fixed palette of thirteen tokens and a brief block.

### Where this differs

- **It counts.** The targets are numbers (six sizes, a 12px floor, 5% monospace, zero contrast failures) and the audit reports them before and after, so "looks better" has a table behind it.
- **The palette is checked before anything is built**, by script, in both themes.
- **Biases by application type.** A dashboard, a reading site and a wall display get different defaults for theme, text size, density and motion.
- **It will not trade features for tidiness.** A redesign starts from a list of everything the screen does and has to account for every row. Screens that are meant to be dense are a type of their own, with no pressure to thin them out.
- **It says which model to use,** and leaves the choice with you.

### Where it is weaker

- **It is opinionated.** One accent, six sizes and thirteen colours suit most product UI and will feel tight for an expressive marketing page.
- **Measurement is not judgment.** A page can pass every target and still be dull or badly composed.
- **The inventory is only as complete as the look that made it.** A control inside a state, menu or role the agent never opened is not in the list, and the audit's count of controls misses anything built from a plain element with a click handler. Read the inventory before you approve a direction.
- **The audit needs a browser tool** and `check-palette.js` needs `node`. Without them the skill is rules only.
- **The targets come from the author's review of a set of real pages and from published guidance, not from a study.** They are a starting point.
- **Lists of defaults to avoid go stale** as models and fashions change. The skill says so and leans on the design file instead, but the list will need revising.

## Tests

```sh
sh design/tests/run.sh
```

The tests cover the installer, run `audit.js` against a hand-built fake page with no browser (as a general page and as a control-dense one), run `check-palette.js` against the example design file and against a palette that breaks the rules, and check that the skill, its reference files and the manifests agree with each other. The script tests need `node` and are skipped without it.

## Licence

Apache-2.0. See [LICENSE](https://github.com/dmealing/dougs-ai-tools/blob/main/LICENSE).
