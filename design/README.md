# design

> **Experimental.** The rules, the targets and the design-file format may change. Tell us what breaks.

A Claude Code skill for any work that changes how a web page, an app screen or a game screen looks. It is a layer on top of Anthropic's [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) skill: it tells the agent to load that skill first and then adds what that skill leaves open. Three style systems chosen by what is being built, palette families with exact values, a feature inventory that stops a redesign losing controls, a per-project `DESIGN.md`, a brief template, and two scripts that measure the result. It recommends Claude Fable for design work and tells you so before it starts.

## Why a layer and not a skill of its own

The first version of this skill was written from scratch. It asked for soft near-white pages, one accent colour on under a tenth of the screen, no gradients and as little decoration as possible, and it applied those rules to every kind of product. The results were measurably tidy and all looked the same: white pages with thin rules, whether the thing was a product site, an operations console or a card game. Applications came out as scrolling documents. Games came out flat.

Anthropic's `frontend-design` skill already does the hard part better: it makes the model take a point of view from the subject, plan before building, review the plan against the brief and recognise the looks it falls into by default. So this skill no longer competes with it. It loads it, defers to it, and covers what it does not:

| Left open by the base skill | What this layer adds |
|---|---|
| A website, an application and a game get the same advice | **Three style systems**, each with its own layout grammar, components, density, colour use, type and motion. An application is a shell, not a page. A game is a world, and premium by default |
| Colour is "4 to 6 named hex values" | **Twelve palettes in three families** (pastel, rich saturated, dark) with exact light and dark values for 25 tokens, including bands for coloured sections, all checked for contrast by script |
| Nothing about existing screens | **A feature inventory**: every control, stat and action is listed before a redesign and accounted for after it. Dense screens are a kind of their own |
| The plan lives in one conversation | **`DESIGN.md`** in the repository, so the tenth page matches the first |
| Self-critique by eye | **An audit** that counts, per system, and a palette checker |
| No word on the model | **A recommendation** (Claude Fable), with the choice left to you |

## What the skill does

When UI work starts, the agent:

1. **Loads Anthropic's `frontend-design` skill** and follows it. If it is not installed the agent reads it from its source and tells you how to install it.
2. **Checks the model.** If the session is not on Claude Fable it says so once and asks whether to switch or continue. It never switches by itself.
3. **Names the style system** for each surface: website, web application or web game, and whether the screen is control-dense.
4. **Reads `DESIGN.md`** at the repository root if there is one, and uses its values exactly. If there is none and the work is a new design or a restyle, it decides the values and writes the file first.
5. **Lists every feature of a screen that already exists** before it redesigns it. The new design accounts for every row.
6. **Chooses colour on purpose:** where the colour lives (tinted, banded or drenched), a palette family, then the tokens, checked by script. A white page with one accent has to be a stated choice.
7. **Plans, reviews the plan, builds, takes screenshots** at desktop and phone size, and looks at them.
8. **Measures** with `audit.js` and reports the inventory and the numbers, with each rule it bent.

### The three style systems

- **Website.** Read, not operated. Sections composed differently from one another, bands of colour, large type, and the product itself shown on the first screen as a live component. A landing page for an application shows the application.
- **Web application.** Operated. A fixed shell with a sidebar or rail, top bar, toolbar, work area, inspector and status bar, with concrete sizes for each; standard components in every state; compact density; colour spent on what a person must find. No hero.
- **Web game.** Played. The scene fills the screen and the HUD and panels are made of the world's materials. Depth, lighting, texture, ornament and motion are the brief here, with timings for game feel. Legibility and the accessibility floors still hold.

**Control-dense** screens (a game table, a live dashboard, an editor) keep every control in reach. The rules that ask for less do not apply to them.

### The palette families

Four pastel systems, four rich saturated systems and four dark systems. Each is a full token table: the thirteen core tokens, two extra accents and four bands, every fill with its own text colour, in a light and a dark value. They are starting points to re-hue for the subject, not themes to apply unchanged. See [palettes.md](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/palettes.md).

### The feature inventory

A model asked to make a screen look better tends to make it emptier: fewer panels, fewer buttons, detail moved into menus. On a screen people operate, that removes what they came for.

So before any redesign of an existing screen, the agent writes a table with four columns: the screen, the element, its kind (control, stat, action or information) and where it goes. Where it goes has three values: kept, moved (still on screen, somewhere else), or behind a tap. Behind a tap needs the owner's explicit yes for that row. Nothing is dropped. The inventory is shown with the work, with its counts, and no rule or target is a reason to lose a row.

### The project design file

`DESIGN.md` at the repository root states one product's design: the system of each surface, personality, the palette table, colour roles, type, layout and density, shape and materials, imagery, motion, a "Never" list and a brief block ready to paste into a prompt. It cannot lower the accessibility floors and it cannot remove a feature. The format and a complete example are in [design-file.md](https://github.com/dmealing/dougs-ai-tools/blob/main/design/skills/design/design-file.md).

### The two scripts

- **`audit.js`** is one function. Run inside a rendered page (a devtools evaluate call, Playwright's `page.evaluate`, or the console) it reads the computed style of every visible element and returns JSON: font sizes, smallest text, monospace and capitals share, outlined elements, colours, radii, text failing contrast, the number of large coloured surfaces, and whether the page is plain white or black. Each is judged against the targets of the system you pass (`{ type: 'website' }`, `'application'`, `'game'` or `'control-dense'`). It also counts the controls on the page, so a redesign with fewer than the page it replaced shows up in the numbers.
- **`check-palette.js`** checks a palette table before anything is built: `node check-palette.js DESIGN.md`. It computes the contrast of every text and background pairing in each theme, including every band and extra accent with its text colour, and exits non-zero if one fails.

Neither sees whether a page is well composed or looks like its kind. The screenshots are for that.

## What it costs

The skill itself costs nothing to run. The model it recommends does: **Claude Fable costs more per token than the other models, and some plans bill it separately.** The skill asks before design work starts and continues on the current model if you say so. It never changes the model and never starts a Fable session for you.

If you want `/design` to always run its turn on Fable, add `model: fable` to the front matter of the installed `SKILL.md`. Check how your plan bills Fable first. That setting applies only when you type the command; when the agent loads the skill by itself the session keeps its model.

The recommendation is a judgment, not a benchmark result. Public design leaderboards put the top few models within noise of each other. Fable is recommended here for design work done inside a real repository, where it has to read the existing code and keep to a written plan.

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
- **[Impeccable](https://github.com/pbakaus/impeccable)** (Apache-2.0). Splitting guidance by what the visitor does on a surface, and choosing how much of the surface is colour before choosing hues. The three systems here follow the first idea; "tinted, banded, drenched" follows the second.
- **[taste-skill](https://github.com/Leonxlnx/taste-skill)** (MIT). Evidence that naming real palettes with real values, including saturated full-colour fields, changes results where adjectives do not, and that a mechanical check at 1440 and 390px catches what prose misses.
- **[interface-design](https://github.com/Dammyjay93/interface-design)**. Density stated in pixels for application screens.
- **The `game-ui-frontend` skill in [openai/plugins](https://github.com/openai/plugins)**. Direction before code for a game (genre, materials, type, palette, motion tone), a limit on how much of the play screen the HUD covers, and menus that belong to the game's world.
- **Application shell sizes** are drawn from public design systems: [shadcn/ui](https://github.com/shadcn-ui/ui) sidebar and dashboard blocks, [Primer](https://primer.style) control sizes and pane widths, [Carbon](https://carbondesignsystem.com/components/data-table/style/) table row heights, [Fluent 2](https://fluent2.microsoft.design/typography) type ramp, and Apple's [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/sidebars) on sidebars and toolbars.
- **Palettes studied:** [Catppuccin](https://github.com/catppuccin/palette), [Rosé Pine](https://rosepinetheme.com/palette/), [Radix Colors](https://www.radix-ui.com/colors), [daisyUI](https://daisyui.com/docs/themes/) and [tweakcn](https://tweakcn.com). The twelve palettes here are this project's own, built in OKLCH and checked by script.
- **Showing the product on a product page:** Evil Martians, ["We studied 100 dev tool landing pages"](https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025).
- **Game interface and game feel:** Fagerholt and Lorentzon, ["Beyond the HUD"](https://publications.lib.chalmers.se/records/fulltext/111921.pdf); Jonasson and Purho's talk ["Juice it or lose it"](https://www.youtube.com/watch?v=Fy0aCDmgnxg); the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/); and one practical write-up of [game feel on the web](https://valdemird.com/blog/game-feel-on-the-web/), from which the easing curves and timings come. The timings are a starting point from a single source, not a standard.
- **The [Google Labs `design.md`](https://github.com/google-labs-code/design.md) proposal** (Apache-2.0), for the idea of a per-project design file that an agent reads. This skill's format is plain Markdown with a palette table a script can check; it does not read that format.

### Where this is weaker

- **It depends on another skill.** Without `frontend-design` installed or reachable, the layer works alone and says so, and the result is weaker.
- **Measurement is not judgment.** A page can pass every target and still be dull or badly composed. The audit can count coloured surfaces; it cannot tell whether an application looks like software.
- **Twelve palettes are few.** Used unchanged they will become recognisable. The skill says to re-hue them for the subject and not to reuse the last family without a reason; it cannot enforce that across projects.
- **The game guidance is craft advice, not an art pipeline.** Materials built from CSS gradients and noise go a long way; they do not replace drawn art.
- **The inventory is only as complete as the look that made it.** A control inside a state, menu or role the agent never opened is not in the list, and the audit's count of controls misses anything built from a plain element with a click handler. Read the inventory before you approve a direction.
- **The audit needs a browser tool** and `check-palette.js` needs `node`. Without them the skill is rules only.
- **The targets come from the author's review of real pages and from published guidance, not from a study.**

## Tests

```sh
sh design/tests/run.sh
```

The tests cover the installer, run `audit.js` against a hand-built fake page with no browser (as each of the four systems, and for the colour measures), run `check-palette.js` against the example design file, every palette the skill ships, a palette that breaks the rules, a single-theme palette and a plain white one, and check that the skill, its reference files and the manifests agree with each other and that the skill points at its base. The script tests need `node` and are skipped without it.

## Licence

Apache-2.0. See [LICENSE](https://github.com/dmealing/dougs-ai-tools/blob/main/LICENSE).
