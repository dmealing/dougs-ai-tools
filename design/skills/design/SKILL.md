---
name: design
description: Use for any work that changes how a web page, app screen or game screen looks - designing, redesigning, restyling, building or reviewing a UI, making variations or mockups, choosing colours, type or layout, or writing a prompt that asks a model to design. A layer on top of Anthropic's frontend-design skill - load that first. This adds what it leaves open - three style systems chosen by what is being built (website, web application, web game), palette families with exact tokens including pastels, a feature inventory that stops a redesign losing controls, control-dense rules, a per-project DESIGN.md, a measured audit and a brief template - and recommends Claude Fable for design work.
---

# Design

This skill is a layer. The base is Anthropic's `frontend-design` skill, which already says how to take a point of view: ground the design in the subject, choose type and layout deliberately, plan before building, review the plan against the brief, and recognise the looks a model falls into. This skill does not repeat any of that. It adds what the base leaves open and what experience showed it needs: which **kind of thing** is being built, **real colour**, **every feature kept**, a **written design file** per project, and a **measurement** of the result.

It applies whenever the work changes what a person sees.

## 1. Load the base skill first

Before any design decision, load Anthropic's `frontend-design` skill and follow it.

- **If a skill named `frontend-design` is installed** (it may appear as `frontend-design:frontend-design`, `example-skills:frontend-design` or similar), invoke it now.
- **If it is not installed,** read it from its source and follow what it says: <https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md>. Tell the user once that it can be installed with `/plugin install frontend-design@claude-plugins-official`.
- **If it cannot be loaded or read,** say so and carry on with this layer alone.

Its sibling skills are worth loading when the work calls for them: `canvas-design` for a poster, cover or key art; `theme-factory` for a ready-made theme on slides or documents; `web-artifacts-builder` for a multi-component artifact. All are in <https://github.com/anthropics/skills>.

**Where the two disagree,** the order is: what the user asked for; then the project's `DESIGN.md`; then the feature inventory (section 5), which nothing overrides; then this layer; then the base skill's general advice. Three places where that matters:

- The base skill says to keep everything around one bold element quiet and to cut decoration. That holds for websites people read and for work tools. It does **not** thin out a control-dense screen, and it does **not** flatten a game, where material, depth and ornament are the brief (`${CLAUDE_SKILL_DIR}/systems.md`).
- The base skill's advice on heroes is for websites. An application has no hero.
- The base skill's plan names four to six colours. Here those are the ones you choose; the full token table in `${CLAUDE_SKILL_DIR}/palettes.md` follows from them and is checked by script.

## 2. Use the strongest design model

UI design work should run on the strongest design model available. **The recommended model is Claude Fable.**

Design work means deciding how something looks: a palette, type, layout, a component's appearance, a mockup, a set of variations, a design brief. Applying values that are already decided is not design work and can run on any model.

- **If this session is on Fable,** carry on.
- **If it is not,** say so once, before any design decision: "This is UI design work. The design skill recommends Claude Fable for it. Switch with `/model fable`, or tell me to continue on the current model." Then do what the user says. A new session can start on it with `claude --model fable`.
- **If nobody is there to answer** (a headless or unattended run), continue on the current model.
- **When you delegate,** a subagent that makes design decisions gets Fable: `model: fable` in its definition, or the model option when you start it. Do not hand design decisions to a smaller, faster model to save time.
- **Never switch models yourself and never start a Fable session on the user's behalf.** Fable costs more than other models and some plans bill it separately. The choice is the user's.
- Say in the final report which model made the design decisions.

## 3. Decide what is being built

A website, a web application and a web game are three different kinds of object, and each has its own style system in `${CLAUDE_SKILL_DIR}/systems.md`: its own layout grammar, components, density, use of colour, type and motion. **Name the system for every surface before anything else, and read its section.**

| The person | System | In one line |
|---|---|---|
| reads, decides, leaves or signs up | Website | Composed sections that own their colour, large type, the product shown |
| operates it to get work done | Web application | A fixed shell: navigation, toolbars, panels, tables, forms, status. No hero |
| plays or watches play | Web game | A world: a scene that fills the screen, HUD and panels made of its materials, juice |

- **A landing or sign-in page for an application or a game shows the product:** its real interface built as a component, or its real scene. A page that only describes software has failed.
- **A screen that exists to be operated is control-dense** (a game table, a live dashboard, an editor), whatever system it is in. Density is the goal there.
- **Games and entertainment are premium by default:** rich materials, depth, lighting, texture, ornament and motion, done with craft. Restraint is for reading sites and work tools.

If two mockups of different kinds of product would look alike with their text swapped, the system was not applied.

## 4. Read the project's design file

Look for `DESIGN.md` at the repository root (`git rev-parse --show-toplevel`).

- **If it exists,** read all of it. It decides the system for each surface, the palette, the fonts, sizes, density, shape, imagery, motion and the project's own ban list. Use its values exactly and invent no others.
- **If it does not exist and the work is a new design or a restyle,** decide the values (sections 3 and 6, with the base skill's plan), and write `DESIGN.md` first in the format in `${CLAUDE_SKILL_DIR}/design-file.md`. Check its palette with `node ${CLAUDE_SKILL_DIR}/check-palette.js DESIGN.md`, fix what fails, and show the file to the user before building.
- **If it does not exist and the work is a small change,** match what the product already does and do not create the file unasked.

If the file breaks one of the floors in section 7, keep the floor and tell the user. If it bans depth, texture or colour on a game or entertainment surface, or sets a white page with one accent for no stated reason, say so before building: those are the two commonest causes of flat, samey results.

## 5. Inventory every feature of an existing screen

Mandatory before any redesign or restyle of a screen that already exists. A redesign that loses a feature has failed, however good it looks.

Open every screen in scope, in every state, tab, menu and panel, and list everything a person can use or read there, one row each:

| Screen | Element | Kind | Where it goes |
|---|---|---|---|
| Table | Raise amount slider | control | kept |
| Table | Pot odds | stat | moved: from the seat panel to the action bar |
| Table | Sit out next hand | action | kept |
| Table | Hand history | information | behind a tap: owner agreed on 3 May |

- **Kind:** `control` (sets a value or an option), `stat` (a figure or a piece of live state), `action` (does something when used) or `information` (labels, help, history, other text).
- **Where it goes:** `kept` (there, and no harder to reach than now), `moved` (say from where to where; still on screen without a tap) or `behind a tap` (in a menu, tab, drawer, hover or other screen where it was not before).
- **`behind a tap` needs the owner's explicit yes for that row,** written in the row. Without it the row stays on screen. Ask for the rows you would move as one list and wait; do not assume the answer.
- **Nothing is dropped.** The design never removes, merges away or silently loses a row. If the owner asks for a feature to go, write `removed: owner asked` in its row.
- Fill the first three columns before designing and the fourth as you design. Check every sketch and every build against the list, row by row.
- **The inventory is shown with the work:** beside every set of variations and in the final report, with its counts ("47 rows: 41 kept, 6 moved, 0 behind a tap"). A variation that does not account for every row is not shown.

**Features outrank every cap.** Any rule that asks for less (fewer outlined elements, each fact once, detail one click away, quiet around the focal point, any "at most") yields to the inventory. When the two collide, keep the feature, restyle it, and report the measure as over.

## 6. Colour

**A white or grey-white page with one accent is not the default.** It is what a model produces when nobody chooses, and every product that gets it looks like every other.

1. **Decide where the colour lives** for this system: *tinted* (applications), *banded* (websites) or *drenched* (games, posters, lock screens).
2. **Choose a palette family** from `${CLAUDE_SKILL_DIR}/palettes.md`: pastel systems, rich saturated systems or dark systems, twelve palettes with exact light and dark values. Start from the one nearest the subject's world, move its hues, and run the check. Do not reach for the family you used last without a reason from the subject.
3. **Use the tokens.** The core thirteen (`page`, `surface`, `raised`, `line`, `text`, `muted`, `accent`, `accent-text`, `on-accent`, `accent-soft`, `positive`, `notice`, `negative`), plus as many of `accent-2`, `accent-3` and `band-1` to `band-4` as the design needs, each with its `on-` text colour. Custom properties only; no raw colour in a component.

What holds whatever the palette:

- **The page is tinted, coloured or dark.** Not pure white, not pure black, and text is never `#000` or `#fff`.
- **Coloured sections, panels and bands are encouraged.** Text on one uses its `on-` colour. Bands are cut at their edges.
- **One colour is the action colour.** The primary button, the selection and the focus ring share `accent`, however many other colours there are.
- **Status colours are only for status,** and never the only signal: pair each with a word or an icon.
- **Both themes are designed** for websites and applications; neither is the other inverted. Set `color-scheme: light dark`, give each token both values with `light-dark()`, follow the device on first visit, offer a switch, remember it, and set it before first paint. A game may have one theme.
- **Variations must differ in kind.** When you show two or three directions, give each a different family, a different layout idea and different typefaces. Three tints of one layout are one direction.

## 7. Floors that nothing lowers

- Text contrast 4.5 to 1, or 3 to 1 for text of 24px and larger. Aim for 7 to 1 under 14px. Controls, focus rings and meaningful graphics 3 to 1. Compute these; do not judge them by eye.
- Nothing under 12px on desktop or 13px on a phone. Form inputs 16px or more on phones.
- A visible focus indicator on every interactive element: a 2px outline with a 2px offset, shown with `:focus-visible`, never removed.
- Pointer targets at least 24 by 24px everywhere and 44 by 44px on touch screens.
- Every control has hover, focus, pressed and disabled states; every data area has loading, empty and error states.
- Movement respects `prefers-reduced-motion`. The page still works with text enlarged to 200%.
- Real content: the product's real features, data and names. No invented proof, testimonials, logos or statistics.

## 8. Process

The base skill's process (plan, review the plan against the brief, build, critique) runs inside this one.

1. **Load the base skill** (1). **Name the system** for each surface (3) and read it.
2. **Inventory every existing screen in scope** (5). A new screen has none.
3. **Write the plan before any code:** the base skill's token plan and wireframes, extended with this layer's choices: the system, where the colour lives, the palette family and token table (checked), the typefaces and sizes, and where each inventory row sits. If the project has a `DESIGN.md`, most of this is already decided.
4. **Review the plan** as the base skill says, and against three questions of this layer: Is this laid out as the system it is? Is there real colour on the screen? Is every inventory row placed?
5. **Build** with the tokens as custom properties.
6. **Render and look.** Take screenshots at 1440 by 900 and 390 by 844, in each theme, and look at every one. Ask of each: would someone take this for a real product of its kind? Is it white? Does it look like the last thing I made?
7. **Measure** with the audit (9), per viewport and theme.
8. **Fix** what the screenshots and the numbers show. Check the build against the inventory row by row.
9. **Report** the inventory with its counts, the numbers before and after, each rule you bent and why, and the model that did the design.

When the user has to choose a direction, show two or three that differ in kind (6), built from the same content, beside the current page as the control, with the inventory. People choose by looking, not by reading a description.

## 9. The audit

`${CLAUDE_SKILL_DIR}/audit.js` holds one function. Run it inside the rendered page with whatever browser tool the session has: a devtools evaluate call, Playwright's `page.evaluate`, or the console (wrap it as `(<file contents>)()`). It reads the computed style of every visible element on the whole page and returns JSON with `type`, `measures`, `target`, `over` and `info`. `over` lists each measure past its target; an empty list is a pass.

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
| Text failing contrast | 0 | 0 | 0 | 0 |
| Large coloured or tinted surfaces, at least | 3 | 2 | 2 | 2 |
| Page is white or grey-white, or pure black | no | no | no | no |

"Code" is text inside `pre`, `code`, `kbd` or `samp`, so mark file names and commands up as code. A coloured surface is a background at least a fifth of the viewport wide with visible chroma, or one that is an image or a gradient. The audit also reports page height, gradients, shadows, letter-spaced text and small text under 7 to 1 for you to judge, and counts of visible elements and of `controls` (links, buttons, inputs and elements with a control role). Compare `controls` with the baseline: if it fell, find each missing control in the inventory before going on. Text over an image or gradient is counted apart as `lowContrastOnImage`, because its real contrast cannot be computed: check it by eye. The audit cannot see whether a page is well composed or whether it looks like its system; that is what the screenshots are for.

Before anything is built, `node ${CLAUDE_SKILL_DIR}/check-palette.js <design file>` checks a palette table: the contrast of every text and background pairing in each theme, including every band and extra accent with its `on-` colour. It exits non-zero when one fails. Run it whenever a palette is written or changed.

A measure may go past its target for a reason. Say so in the report and do not bend the design to the number. No target is a reason to remove a feature.

## 10. Briefing another model or agent

When you write a prompt that asks for a design (a subagent, a design tool, a later session), fill in `${CLAUDE_SKILL_DIR}/brief.md`. Tell the receiver to load `frontend-design` first, name the system, and give values, not adjectives: "premium", "sleek", "modern" and "clean" tell a model nothing. If the project has a `DESIGN.md`, paste its brief block. For an existing screen, paste the feature inventory too: the model that receives the brief cannot keep what it was never told about.
