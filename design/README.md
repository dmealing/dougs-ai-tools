# design

> **Experimental.** The rules, the targets and the design-file format may change. Tell us what breaks.

A Claude Code skill for any work that changes how a web page, an app screen or a game screen looks. It is a layer on top of Anthropic's [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) skill: it tells the agent to load that skill first and then adds what that skill leaves open. Three quality rules, a quality bar, three style systems chosen by what is being built, starting palettes with exact values, a feature inventory that keeps every feature reachable through a redesign, a per-project `DESIGN.md`, a brief template, and two scripts that measure the result. It names Claude Opus at high effort as the first choice for design work, and tells you before it starts if the session is on something else.

## Why a layer, and why so few rules

Each earlier version of this skill turned the last complaint into a rule, and the next result failed in the opposite direction.

1. The first asked for near-white pages, one accent and as little decoration as possible. Everything came out tidy, flat and the same.
2. The second asked for bands of colour, pastel palettes, every feature kept and ornament for games. Results came out rainbow-coloured, jammed with every capability at once, and decorated on every panel.
3. The third made a light page with one restrained colour the default. Results came out white and plain.

This version guards **both walls** equally — *too loud / multi-hue / busy* and *too flat / stripped of warmth, shading and depth*. It keeps three quality rules, calibrated loudness ceilings that protect craft while blocking clutter, a two-sided quality bar, and an incremental redesign rule for existing screens:

| Quality rule | Too little | Too much |
|---|---|---|
| One main task per screen, and the rest a step away | Features buried or lost | Every capability shown at once |
| Polish over ornament | Flat boxes stripped of warmth and depth | Effects, display type or mascots on every surface |
| A layout for each device class | One layout shrunk | One layout stretched |

**The quality bar.** Before anything is shown, its screenshot is put side by side with two or three strong real products of the same kind, chosen fresh per project and including at least one calm, trust-oriented, long-use reference from outside loud genres. Both failure modes (too loud and too flat) are checked equally, each revision records which direction it moved the screen, nothing is copied, and the report names every reference used.

**Colour is chosen per product within a calm hue budget.** No palette or theme is banned, and shaded bands, soft gradients, card shadows and warm light palettes are welcome on a disciplined system. At rest, websites and applications stay within **2 styling hue families** (base/neutral plus one accent; tiny muted status dots do not count) and games within **3** (counting a low-saturation play surface with OKLCH chroma `<= 0.10` as 1). Body and lead prose stay on calm neutrals, secondary/status markers stay small and desaturated, and hierarchy is solved with size, contrast, tone and spacing before reaching for extra hues. A project's `DESIGN.md` sets its palette, keepers and two-sided guardrails.

Anthropic's `frontend-design` skill already does the hard part: it makes the model take a point of view from the subject, plan before building, review the plan against the brief and recognise the looks it falls into by default. This skill loads it, defers to it, and covers what it does not:

| Left open by the base skill | What this layer adds |
|---|---|
| A website, an application and a game get the same advice | **Three style systems**, each with its own layout grammar, components and density. An application is a shell, not a page. A game is a play area with a small HUD and drawers, and its look comes from the game's own design file |
| Colour is "4 to 6 named hex values" | **Named tokens and ten starting palettes** with exact light and dark values, checked for contrast by script. The colour itself is chosen per product |
| How much one screen should hold | **One main task per screen.** Its core is always visible; everything else is one click away, in a panel or drawer, or in a hover or menu |
| Nothing about existing screens | **A feature inventory**: every control, stat and action is listed before a redesign and mapped to where it can be reached after it. Only an unreachable feature fails |
| One screen size | **Seven device classes**, from a phone to a 4K wall, each with its own layout |
| The plan lives in one conversation | **`DESIGN.md`** in the repository, so the tenth page matches the first |
| Self-critique by eye | **A comparison with the best of its kind**, an audit that counts, per system, and a palette checker |
| No word on the model | **A first choice** (Claude Opus at high effort), with the decision left to you |

## What the skill does

When UI work starts, the agent:

1. **Loads Anthropic's `frontend-design` skill** and follows it. If it is not installed the agent reads it from its source and tells you how to install it.
2. **Checks the model.** If the session is not on Claude Opus at high effort it says so once and asks whether to switch or continue. If you chose Claude Fable it carries on. It never switches by itself.
3. **Names the style system** for each surface: website, web application or web game, and whether a work screen is control-dense.
4. **Reads `DESIGN.md`** at the repository root if there is one, and uses its values exactly. If there is none and the work is a new design or a restyle, it decides the values and writes the file first.
5. **Names the main task of each screen** and the core that stays visible, and puts the rest behind labelled triggers.
6. **Starts incrementally on existing screens:** reproduces the built screen from its real markup and stylesheets, lists every existing feature, control and content item before changing anything, fixes objective accessibility defects first, and proposes small, numbered, reversible improvements (unless a ground-up redesign is asked for).
7. **Chooses the colour for the product** from its subject within the hue budget, then the tokens, checked for contrast by script.
8. **Plans, reviews the plan, builds, takes screenshots** at rest and with each panel open, at every device class the product supports, scaling volume down on quieter secondary pages.
9. **Compares each screenshot with strong real products** (including a calm long-use reference) on both walls (too loud and too flat) and fixes what fails.
10. **Measures** with `audit.js` (plus rendered pixel contrast for text over gradients/images).
11. **Asks for one fresh look:** a new subagent sees only the request and the screenshots and says what a picky user would complain about. The agent fixes what it agrees with, in two rounds at most.
12. **Reports** the references, revision direction, inventory, numbers and any audit overage as an open decision for the owner (never waved through).

When you have to choose between variations, they share the product's identity (the same system, palette and typefaces), differ in one or two named choices, and always include a quiet-but-polished option that preserves depth, warmth and contrast rather than flattening everything to zero. Earlier versions made each variation use a different palette family, layout and typeface, which produced three unrelated products instead of three options for one.

### The three style systems

- **Website.** Read, not operated. Sections composed for their jobs, a clear type scale, and the product itself shown on the first screen as a live component. A landing page for an application shows the application.
- **Web application.** Operated. A fixed shell with a sidebar or rail, top bar, toolbar, work area, inspector and status bar, with concrete sizes for each; standard components in every state; compact density. No hero.
- **Web game.** Played. The play area comes first, with a small HUD and everything else in drawers. The skill supplies no game style: the world, the materials and the art come from the game's own `DESIGN.md`. What it does say is that a premium look means polish and depth with restrained ornament, and that a flat game and an over-decorated one are equal failures.

**Control-dense** is for work tools where many figures and controls are read together (a live dashboard, a console, an editor). Density there means organised and reachable: the panels the main task reads together are open, and every other one is a tab or a collapsed header with a summary. A game's play screen is not control-dense.

### Device classes

Phone portrait and landscape, tablet portrait and landscape, laptop, desktop, and large or full screen (up to 3840 by 2160). Each class gets its own layout: which panels show, what moves into tabs and sheets, and what opens out when there is room. Extra space goes to content, not to margins. Every feature is reachable on every class. The sizes to render are in [systems.md](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/systems.md).

### The starting palettes

Five neutral palettes, three pastel and two dark, each with a value for every token in both themes. They are starting points to re-hue and adapt for the subject, and no family is the default. See [palettes.md](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/palettes.md).

### The feature inventory

A model asked to make a screen look better tends to drop things: a button here, a statistic there. A model told to keep everything tends to lay all of it out at once. The inventory is there to stop the first without causing the second.

So before any redesign of an existing screen, the agent writes a table with four columns: the screen, the element, its kind (control, stat, action or information) and where it is reachable. That last column has four values: always visible, one click, panel or drawer, hover or menu, each with the name of the trigger. A row fails only when it is unreachable: gone, merged away, with no labelled trigger, more than two steps away, or out of reach of keyboard or touch. Being off the first screen is not a failure. The inventory is shown with the work, with its counts by level, and the owner can move any row up or down.

### The project design file

`DESIGN.md` at the repository root states one product's design: the system of each surface, personality, the palette table, colour roles, type, layout and density, shape and materials, imagery, motion, explicit keepers plus rejections on both walls (too loud and too flat), and a brief block ready to paste into a prompt. It also records each main screen's main task and where everything else opens. It sets the product's look, cannot lower the accessibility floors and cannot make a feature unreachable. The format and a complete example are in [design-file.md](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/design-file.md).

### The two scripts

- **`audit.js`** is one function. Run inside a rendered page (a devtools evaluate call, Playwright's `page.evaluate`, or the console) it reads the computed style of every visible element and returns JSON. It judges, against the targets of the system you pass (`{ type: 'website' }`, `'application'`, `'game'` or `'control-dense'`): font sizes, smallest text, monospace and capitals share, outlined elements, distinct styling hue families (`<= 2` on websites/apps, `<= 3` on games), decorated elements (`<= 20%` on websites, `<= 5%` on apps, `<= 5%` of chrome only on games, so crafted play surfaces are never penalised; the header comment of [audit.js](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/audit.js) says what counts as chrome), the number of colours and radii, text failing contrast, and whether the page scrolls sideways. Any measure past its target is surfaced to the owner as an open decision. Text over gradients or images is flagged in `info` (`textOnImage`) for a rendered pixel-contrast check. It reports without judging: whether the page is white or near black, the large coloured areas (`colouredSurfaces`, with no ceiling on single-hue area), and three counts of controls (in the document, visible now, on the first screen).
- **`check-palette.js`** checks a palette table before anything is built: `node check-palette.js DESIGN.md`. It computes the contrast of every text and background pairing in each theme and exits non-zero if one fails.

Neither sees whether a page is well composed or looks like its kind. The screenshots are for that.

## What it costs

The skill adds no charge of its own; the work uses your plan or API usage as any session does, and high effort uses more tokens than a lower setting. The fresh look at the screenshots starts a subagent, at most twice. **Claude Fable costs more per token than Opus, and some plans bill it separately,** so the skill suggests it only for a problem Opus at high effort has already failed on once, or uses it when you ask for it by name. It never changes the model and never starts a Fable session for you.

If you want `/design` to always run its turn on Opus at high effort, add `model: opus` and `effort: high` to the front matter of the installed `SKILL.md`. The model applies only when you type the command: when the agent loads the skill by itself the session keeps its model. The effort applies for the rest of that turn either way.

The order is a judgment, not a benchmark result: the current Opus does this work about as well and faster, and the stronger model is kept for what Opus fails on.

## Install

Install the base skill too. It is in Anthropic's official plugin marketplace:

```sh
claude plugin install frontend-design@claude-plugins-official
```

Then install this layer. Pick one.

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
- **You want one striking page with no setup.** Anthropic's `frontend-design` skill does that by itself.
- **You want a component library.** This gives rules, values and measurement, not buttons.
- **Native platforms with their own guidelines.** The audit runs only in a web page, and a platform's own guidelines come first.

## Credits and prior art

This layer was rewritten after reading what others publish for getting good UI from coding agents. Descriptions come from each project's own files, read in December 2026; they change, so follow the link before relying on one. Nothing below is copied into the skill beyond the short phrases quoted and credited in it; each project keeps its own licence.

- **Anthropic, [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design)** (Apache-2.0). The base. Subject-grounded direction, a token plan with wireframes, review of the plan against the brief, the list of looks a model falls into, restraint and self-critique, and its guidance on interface writing. This skill tells the agent to load it and does not restate it. Also referenced: [`canvas-design`, `theme-factory` and `web-artifacts-builder`](https://github.com/anthropics/skills/tree/main/skills).
- **[Impeccable](https://github.com/pbakaus/impeccable)** (Apache-2.0). Splitting guidance by what the visitor does on a surface. The three systems here follow that idea.
- **[taste-skill](https://github.com/Leonxlnx/taste-skill)** (MIT). Evidence that naming real palettes with real values changes results where adjectives do not, and that a mechanical check at 1440 and 390px catches what prose misses.
- **[interface-design](https://github.com/Dammyjay93/interface-design)**. Density stated in pixels for application screens.
- **The `game-ui-frontend` skill in [openai/plugins](https://github.com/openai/plugins)**. Direction before code for a game (genre, materials, type, palette, motion tone), a small HUD, and menus that belong to the game's world.
- **Application shell sizes** are drawn from public design systems: [shadcn/ui](https://github.com/shadcn-ui/ui) sidebar and dashboard blocks, [Primer](https://primer.style) control sizes and pane widths, [Carbon](https://carbondesignsystem.com/components/data-table/style/) table row heights, [Fluent 2](https://fluent2.microsoft.design/typography) type ramp, and Apple's [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/sidebars) on sidebars and toolbars.
- **Palettes studied:** [Catppuccin](https://github.com/catppuccin/palette), [Rosé Pine](https://rosepinetheme.com/palette/), [Radix Colors](https://www.radix-ui.com/colors), [Ant Design](https://ant.design/docs/spec/colors) and [Primer](https://primer.style). The ten palettes here are this project's own, built in OKLCH and checked by script.
- **Showing the product on a product page:** Evil Martians, ["We studied 100 dev tool landing pages"](https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025).
- **Game interface and game feel:** Fagerholt and Lorentzon, ["Beyond the HUD"](https://publications.lib.chalmers.se/records/fulltext/111921.pdf); Jonasson and Purho's talk ["Juice it or lose it"](https://www.youtube.com/watch?v=Fy0aCDmgnxg); the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/).
- **The [Google Labs `design.md`](https://github.com/google-labs-code/design.md) proposal** (Apache-2.0), for the idea of a per-project design file that an agent reads. This skill's format is plain Markdown with a palette table a script can check; it does not read that format.

### Where this is weaker

- **It depends on another skill.** Without `frontend-design` installed or reachable, the layer works alone and says so, and the result is weaker.
- **Measurement is not judgment.** A page can pass every target and still be dull or badly composed. The audit can count colours; it cannot tell whether an application looks like software.
- **The quality bar is a judgment.** It depends on which references are chosen and on the agent being able to take a screenshot of them. No script checks that the comparison was honest.
- **Ten palettes are few.** Used unchanged they will become recognisable. The skill says to take the colour from the subject and adapt; it cannot enforce that across projects.
- **There is no game style here.** The skill says how a game screen is arranged and how much ornament it carries. A game with no design file of its own gets structure and restraint, not a look.
- **The inventory is only as complete as the look that made it.** A control inside a state, menu or role the agent never opened is not in the list, and the audit's count of controls misses anything built from a plain element with a click handler and anything in a panel that is only built when it opens. Read the inventory before you approve a direction.
- **What the first screen carries is guidance, not a quota,** and no script enforces it. The audit reports how many controls are on the first screen; a person decides whether that is too many.
- **The audit needs a browser tool** and `check-palette.js` needs `node`. Without them the skill is rules only.
- **The targets come from the author's review of real pages and from published guidance, not from a study.**

## Tests

```sh
sh design/tests/run.sh
```

The tests cover the installer, run `audit.js` against a hand-built fake page with no browser (as each of the four systems, and for sideways scroll, the page colour notes, the three counts of controls, distinct styling hue families including blended lighting, and decorated elements including chrome-only checks on games), run `check-palette.js` against the example design file, every palette the skill ships, a palette that breaks the rules, a single-theme palette, one with a further colour, and pure white, pure black and strongly coloured pages, and check that the skill, its reference files and the manifests agree with each other and that the skill points at its base. The script tests need `node` and are skipped without it.

## Licence

Apache-2.0. See [LICENSE](https://github.com/dmealing/dougs-ai-tools/blob/main/LICENSE).
