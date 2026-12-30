---
name: design
description: Use for any work that changes how a web page, app screen or game screen looks - designing, redesigning, restyling, building or reviewing a UI, making variations or mockups, choosing colours, type or layout, or writing a prompt that asks a model to design. A layer on top of Anthropic's frontend-design skill - load that first. This adds what it leaves open - three quality rules (one main task per screen with the rest a step away, polish over ornament, a layout per device class), a quality bar (every screenshot is compared side by side with best-in-class real products of the same kind before it is shown), colour chosen per product with no default and no banned palette, three style systems chosen by what is being built (website, web application, web game), starting palettes with exact tokens, a feature inventory that keeps every feature reachable through a redesign, a per-project DESIGN.md, a measured audit and a brief template - and names Claude Opus at high effort as the first choice for design work.
---

# Design

This skill is a layer. The base is Anthropic's `frontend-design` skill, which already says how to take a point of view: ground the design in the subject, choose type and layout deliberately, plan before building, review the plan against the brief, and recognise the looks a model falls into. This skill does not repeat any of that. It adds three quality rules, a quality bar, the three kinds of thing that get built, a check that no feature is lost, a written design file per project, and a measurement of the result.

It applies whenever the work changes what a person sees.

## 1. Load the base skill first

Before any design decision, load Anthropic's `frontend-design` skill and follow it.

- **If a skill named `frontend-design` is installed** (it may appear as `frontend-design:frontend-design`, `example-skills:frontend-design` or similar), invoke it now.
- **If it is not installed,** read it from its source and follow what it says: <https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md>. Tell the user once that it can be installed with `/plugin install frontend-design@claude-plugins-official`.
- **If it cannot be loaded or read,** say so and carry on with this layer alone.

Its sibling skills are worth loading when the work calls for them: `canvas-design` for a poster, cover or key art; `theme-factory` for a ready-made theme on slides or documents; `web-artifacts-builder` for a multi-component artifact. All are in <https://github.com/anthropics/skills>.

**Where sources disagree,** the order is: what the user asked for; then the project's `DESIGN.md`; then the floors (section 8) and the rule that no feature becomes unreachable (section 6); then the quality rules below; then the base skill's general advice. The base skill's advice on heroes is for websites: an application has no hero.

## 2. Which model designs

**Claude Opus at high effort makes the design decisions first.** The current Opus does this work about as well as Claude Fable, and faster. Fable is kept for a problem Opus at high effort has already failed on once, or for when the user asks for Fable by name.

Design work means deciding how something looks: a palette, type, layout, a component's appearance, a mockup, a set of variations, a design brief. Applying values that are already decided is not design work and can run on any model.

- **If this session is on another model or a lower effort,** say so once, before any design decision, and name the commands: `/model opus` and `/effort high`. Then do what the user says. If the user chose Fable, carry on.
- **If nobody is there to answer** (a headless or unattended run), continue on the current model.
- **When you delegate design decisions,** use a subagent with `model: opus` and `effort: high`, in its definition or when you start it. Never hand them to a smaller, faster model.
- **If Opus at high effort has failed once on a problem,** say what failed and suggest Fable for that problem. Never switch models yourself and never start a Fable session on the user's behalf: the choice is the user's.
- Say in the final report which model made the design decisions.

## 3. The quality rules and the quality bar

**Three quality rules, for every product.** Each has a failure on both sides, and the aim is the middle.

1. **One main task per screen, and the rest a step away.** What the main task needs is always visible and dominant. Everything else stays reachable behind a labelled control: one click, a panel, a drawer, a hover (section 6). *Too little on screen:* features buried or lost. *Too much:* every capability shown at once.
2. **Polish over ornament.** Quality comes from alignment, spacing, a type scale, consistent components and complete states. Depth and decoration go on a few focal elements while surrounding surfaces stay quiet — do not ban shaded backgrounds, soft gradients, card shadows or warm light palettes on a disciplined 2-hue system. *Too little:* flat boxes stripped of warmth, shading and depth. *Too much:* frames, textures, glows and effects on every surface. Use condensed or display faces only on a few focal titles or figures per screen, never repeated across every row or cell. Never add decorative characters, avatars or mascots unless explicitly asked; treat illustration as a loud element with a strict budget and default to plain initials or simple marks in dense lists.
3. **A layout for each device class.** Phone, tablet, laptop, desktop and large screen each get a layout designed for them, not one layout stretched or shrunk (the classes are in `${CLAUDE_SKILL_DIR}/systems.md`).

**The look belongs to the product.** No palette, theme or style is the default here, and none is banned. A product's `DESIGN.md`, or the look its owner has decided, wins on palette, theme, typefaces, materials and mood. Where nothing is decided, design it for this product, from its subject. Two products designed from scratch should not come out the same.

**The quality bar: it holds its place beside the best of its kind.** Before showing anything, put its screenshot side by side, at the same size, with screenshots of two or three strong real products of the same kind, chosen fresh per project. Include at least one calm, trust-oriented, long-use reference from outside loud genres so a busy genre never sets the bar on its own. Check for **both** failure modes equally — *too loud / multi-hue / busy* and *too flat / stripped of warmth, shading and depth* — fix what fails, record which direction each revision moved the screen, and compare again. References measure quality; copy nothing. Without screenshots (no browser or network), compare against references already in the project or given by the user; with none, skip and state why. Never list a reference not looked at, and name every reference used.

## 4. Decide what is being built

A website, a web application and a web game are three different kinds of object, each with its own style system in `${CLAUDE_SKILL_DIR}/systems.md`. **Name the system for every surface before anything else, and read its section.**

| The person | System | In one line |
|---|---|---|
| reads, decides, leaves or signs up | Website | Composed sections, clear type, the product shown |
| operates it to get work done | Web application | A fixed shell: navigation, toolbars, panels, tables, forms, status. No hero |
| plays or watches play | Web game | The play area first, a small HUD, the rest in drawers. Its look comes from the game's own design file |

- **A landing or sign-in page for an application or a game shows the product:** its real interface built as a component, or its real scene.
- **A work tool where many figures and controls are read together is control-dense** (a live dashboard, a console, an editor). Density there means organised and reachable, not everything expanded. A game's play screen is never control-dense.
- **A game keeps a premium, crafted look** through polish and depth: material, lighting and motion on the play area and the pieces. Ornament is restrained. A flat game has failed, and so has one decorated all over.

## 5. Read the project's design file

Look for `DESIGN.md` at the repository root (`git rev-parse --show-toplevel`).

- **If it exists,** read all of it. It decides the system for each surface, each screen's main task and what opens from where, the palette, fonts, sizes, density, shape, imagery, motion, explicit keepers (such as shaded surfaces, card elevation or palette warmth) and rejections on both walls (too loud and too flat). Use its values exactly and invent no others.
- **If it does not exist and the work is a new design or a restyle,** decide the values (sections 3, 4, 6 and 7, with the base skill's plan), and write `DESIGN.md` first in the format in `${CLAUDE_SKILL_DIR}/design-file.md`. Check its palette with `node ${CLAUDE_SKILL_DIR}/check-palette.js DESIGN.md`, fix what fails, and show the file to the user before building.
- **If it does not exist and the work is a small change,** match what the product already does and do not create the file unasked.

If the file breaks a floor in section 8, keep the floor and tell the user. Its look (palette, theme, type, materials, mood) is the owner's choice: follow it. If it sits at the far end of a quality rule (every feature on screen, ornament on every panel), follow it and say so once.

## 6. The main task, and every feature reachable

Every screen has **one main task**: what most people come to it to do, most of the time. Write it in one line before laying anything out ("play this hand", "find the job that failed").

- **The core is always visible and dominant.** The core is the little the main task needs in the same moment: the thing acted on, the state that decides the next move, and the one primary action. It takes the centre, the most space and the strongest emphasis.
- **Everything else sits behind progressive disclosure,** at the nearest level that fits how often it is used:

| Level | What it is | Right for |
|---|---|---|
| `always visible` | On the first screen at rest | The core |
| `one click` | A labelled tab, button, toggle or expander opens it in place | What is used several times a session |
| `panel or drawer` | A named panel, drawer, sheet or dialog beside or over the core | Reference and long content: history, logs, statistics, settings |
| `hover or menu` | A tooltip, a hover card, an overflow or context menu | Explanations, detail on one item, rare actions |

- **Every disclosure has a visible, labelled trigger** in a fixed place, and works by keyboard and touch as well as by pointer. What shows on hover also shows on focus and on tap. A closed panel shows a summary: a count, the latest line, a badge when something changed.
- **Scrolling is not a click.** On a page that scrolls, a later section is `always visible: <section>`.
- **What the first screen carries at rest,** as a guide and not a quota. *Website:* one message, the product shown, one primary action. *Application:* the shell, the work area for the main task, one primary action, the everyday toolbar controls, and at most one side pane. *Control-dense work tool:* the same, with the few panels the main task reads together open. *Game:* the play area, the player's own pieces, a small HUD and one primary action. The test for any screenshot: can a stranger say in three seconds what this screen is for and what to press?

**Incremental redesign and feature inventory.** When improving an existing built screen (unless a ground-up redesign is explicitly requested): (1) start from the built screen's real markup and stylesheets — reproduce it first before editing; (2) inventory every existing feature, control and content item before changing anything so zero features are silently dropped or hidden unasked; (3) fix objective accessibility defects first (such as text failing the 4.5:1 WCAG AA floor); (4) propose small, numbered, reversible improvements rather than starting over from a blank canvas.

The feature inventory is a reachability check: everything a person can do or read from the screen today stays reachable afterwards. Open every screen in scope, in every state, tab, menu and panel, and list each item:

| Screen | Element | Kind | Where it is reachable |
|---|---|---|---|
| Table | Raise amount slider | control | always visible: the action bar |
| Table | Pot odds | stat | one click: the "Odds" toggle on the action bar |
| Table | Hand history | information | panel or drawer: "History", from the table bar |
| Table | Sit out next hand | action | hover or menu: the seat menu |

- **Kind:** `control`, `stat`, `action` or `information`. **Where:** one of the four levels, with the name of its trigger. Where a row lives may differ by device class; it is reachable on every one.
- **A row fails only when it is unreachable:** gone, merged away, with no visible labelled trigger, more than two steps from the screen, or out of reach of keyboard or touch. A row off the first screen has not failed. If the owner asks for a feature to go, write `removed: owner asked`.
- Fill the first three columns before designing and the fourth as you design. Check every build against the list: open each trigger and find the row behind it.
- **Show the inventory with the work,** with its counts by level ("47 rows: 9 always visible, 14 one click, 18 panel or drawer, 6 hover or menu, 0 unreachable"). The owner can move any row up or down a level.

When a rule that asks for less meets a feature, the feature moves down a level of disclosure. It does not go, and it does not stay on the first screen to be safe.

## 7. Colour

Colour is chosen per product from its subject (its mark, materials and place) and judged on the screenshot beside the references (section 3). Both light and dark themes, warm palettes and colour fields can be right when disciplined.

- **Hue budget at rest:** at most **2 styling hue families** on a website or web application (base/neutral plus one accent; tiny muted status dots do not add loud hues) and at most **3** on a web game (counting a low-saturation play surface, OKLCH chroma `<= 0.10`, as 1). Content images, logos and fixed-colour semantics (such as card suits) do not count against the budget. Count rendered hues on the screenshot, not just CSS tokens. There is no ceiling on single-hue coloured area.
- **Non-accent restraint and readable prose:** every colour has one job, held everywhere. Keep status, category and secondary markers small and desaturated (never panel borders, headings or large solid fills) and always paired with a word or icon. Keep body and lead or tagline prose on calm dark neutrals (or crisp light neutrals on dark themes) rather than bright saturated accent hues.
- **Hierarchy before extra hues:** treat "too grey / nothing stands out" as a hierarchy problem solved first with size, contrast, tone, spacing and the existing accent — add a hue last. Treat an anchor screenshot as a ceiling on hue and clutter volume, not a floor to escalate from.
- **Tokens and themes:** define tokens as custom properties with `light-dark()` and `color-scheme: light dark`, with no raw colour in a component. Starting palettes and OKLCH guidance live in `${CLAUDE_SKILL_DIR}/palettes.md`; adapt them for the subject. Design both themes for websites and applications (neither the other inverted), follow the device on first visit, and offer a switch. A game may have one theme.

## 8. Floors that nothing lowers

- Text contrast 4.5 to 1, or 3 to 1 for text of 24px and larger. Aim for 7 to 1 under 14px. Controls, focus rings and meaningful graphics 3 to 1. Compute these; do not judge them by eye.
- Nothing under 12px on desktop or 13px on a phone. Form inputs 16px or more on phones.
- A visible focus indicator on every interactive element: a 2px outline with a 2px offset, shown with `:focus-visible`, never removed.
- Pointer targets at least 24 by 24px everywhere and 44 by 44px on touch screens.
- Every control has hover, focus, pressed and disabled states; every data area has loading, empty and error states.
- No sideways scroll, cut-off text or overlapping elements at any supported screen size.
- Movement respects `prefers-reduced-motion`. The page still works with text enlarged to 200%.
- Real content: the product's real features, data and names. No invented proof, testimonials, logos or statistics.

## 9. Process

The base skill's process (plan, review the plan against the brief, build, critique) runs inside this one.

1. **Load the base skill** (1). **Name the system** for each surface (4) and read it.
2. **Name the main task and the core** of each screen, and **inventory every existing screen in scope** (6).
3. **Write the plan before any code:** the base skill's token plan and wireframes, plus the system, the first screen at rest, what each trigger opens, the palette (checked), the typefaces and sizes, the layout for each device class, and where each inventory row is reachable. If the project has a `DESIGN.md`, most of this is already decided.
4. **Review the plan** as the base skill says, and against the quality rules, checking each for its failure on both sides.
5. **Build** with the tokens as custom properties.
6. **Render and look.** While working, at laptop and phone size, at rest with nothing opened, and once with each panel or drawer open. Before calling a design finished, at every device class the product supports, in each theme. Before carrying an approved look to a second page, compare it beside the first and scale visual volume down for quieter tasks (lists, settings, lobbies). For variations, render one representative screen per direction first (desktop, default state) and show the user; expand only after they pick a direction. Ask of each screenshot: does it look shipped and maintained, and like this product? Can a stranger say in three seconds what it is for and what to press? Is it the layout for this size, or another one stretched?
7. **Compare with the best** (3): side by side with two or three strong real products of the same kind, including a calm, trust-oriented, long-use reference, checking both too loud and too flat and recording which direction each revision moved. Without screenshots, follow the fallback in section 3.
8. **Measure** with the audit (10) at each size and theme, at rest, and run a rendered pixel-contrast check on any text over gradients or images.
9. **Fix** what the comparison, screenshots and numbers show. Check the build against the inventory row by row. Then give a fresh subagent only the request and the screenshots, and ask what a picky user would complain about. Fix what you agree with. Two rounds at most.
10. **Report** each screen's main task, the references used and revision direction (or why comparison was skipped), the inventory counts by level, the numbers before and after, any audit overage surfaced as an open decision for the owner, and the model that did the design.

**Variations.** When the user has to choose, show two or three, built from the same content and core beside the current page as the control, with the inventory. Always include a quiet-but-polished option that preserves depth, warmth and contrast rather than flattening everything to zero. Render one representative screen per direction first (desktop, default state) and show the user; expand only after they pick. Variations share the product's identity (`DESIGN.md` system, palette, typefaces) and differ in one or two named choices unless the palette or typefaces are what is being chosen.

## 10. The audit

`${CLAUDE_SKILL_DIR}/audit.js` holds one function. Run it inside the rendered page with whatever browser tool the session has: a devtools evaluate call, Playwright's `page.evaluate`, or the console (wrap it as `(<file contents>)()`). Run it at rest, at the top of the page, once per screen size and theme. It reads the computed style of every visible element and returns JSON with `type`, `measures`, `target`, `over` and `info`. `over` lists each measure past its target; an empty list is a pass. `info` lists things to look at that are not failures.

Pass the system as `{ type: 'website' }`, `{ type: 'application' }`, `{ type: 'game' }` or `{ type: 'control-dense' }`. Any target can be overridden in the same object, for example `{ type: 'website', maxSizes: 6 }`.

| Measure | Website | Application | Control-dense | Game |
|---|---|---|---|---|
| Distinct font sizes, at most | 8 | 6 | 6 | 8 |
| Smallest text | 12px (13px under 600px wide) | same | same | same |
| Font families outside code, at most | 2 | 2 | 2 | 3 |
| Text in a monospace face outside code | 5% | 5% | 5% | 5% |
| Text in capitals | 5% | 5% | 5% | not judged |
| Elements with a border | 15% | not judged | not judged | not judged |
| Text colours, at most | 12 | 10 | 10 | 14 |
| Background colours, at most | 14 | 12 | 12 | not judged |
| Corner radii, at most | 4 | 4 | 4 | 6 |
| Styling hue families, at most | 2 | 2 | 2 | 3 |
| Decorated elements (`decoratedShare`) | 20% | 5% | 5% | chrome only: 5% |
| Text failing contrast | 0 | 0 | 0 | 0 |
| Sideways scroll | none | none | none | none |

"Code" is text inside `pre`, `code`, `kbd` or `samp`. `stylingHues` counts distinct non-neutral hue families (OKLCH chroma `>= 0.04`, excluding `<img>`, SVG and `[data-fixed-hue]` semantics, using peak detection so blended lighting does not merge separate families); single-hue coloured area has no ceiling. On games, whole-screen `decoratedShare` is reported and not judged so crafted play surfaces and pieces are never penalised; `chromeDecoratedShare` judges chrome only (elements outside `[data-play-surface]`, inside `[data-game-chrome]`, or inside chrome landmarks when `data-play-surface` is absent). `audit.js` cannot compute true contrast over gradients or images (`textOnImage` / `lowContrastOnImage`): verify those against `4.5:1` (normal) / `3:1` (large) with a rendered pixel-contrast check.

Reported without a target: the page colour (`info` notes pure white/grey-white or near black), `colouredSurfaces` (large coloured areas), and `controls` / `controlsVisible` / `controlsInView` (a drop in `controls` flags a lost control; moving controls behind triggers lowers only the visible counts). `node ${CLAUDE_SKILL_DIR}/check-palette.js <design file>` checks every palette pairing before building and exits non-zero on failure.

**Owner-only exceptions:** any measure past its target in `over` is an open decision for the owner — never wave an overage through yourself. Fix it, or surface the exact measure and reason for owner approval. The audit cannot judge composition; that is what the screenshots are for.

## 11. Briefing another model or agent

When you write a prompt that asks for a design (a subagent, a design tool, a later session), fill in `${CLAUDE_SKILL_DIR}/brief.md`. Tell the receiver to load `frontend-design` first, name the system, and give values, not adjectives: "premium", "modern" and "clean" tell a model nothing. If the project has a `DESIGN.md`, paste its brief block. Name each screen's main task and its core. For an existing screen, paste the feature inventory with where each row is reachable: a model told nothing drops features, and a model told only to keep everything puts all of it on the first screen.
