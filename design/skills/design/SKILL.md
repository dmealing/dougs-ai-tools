---
name: design
description: Use for any work that changes how a web page or app screen looks - designing, redesigning, restyling, building or reviewing a UI, choosing colours, type, spacing or layout, adding light or dark mode, or writing a prompt that asks a model to design. Gives shared design rules, a feature inventory that stops a redesign losing controls, a measured audit, biases by application type including control-dense screens, a per-project DESIGN.md format and a strict brief template, and recommends Claude Fable for design work.
---

# Design

A page looks amateur when every screen invents its own sizes, colours and corners. That is what happens when a model styles a page with no written plan: it reaches for the same defaults as every other generated page. This skill replaces invention with three things: a small set of named values written down before any code, rules that hold for every product, and a measurement of the result. When a screen already exists it adds a fourth: a list of everything the screen does, so that nothing is lost in the tidying.

It applies whenever the work changes what a person sees. It does not apply to changes with no visual effect.

## 1. Before you design

Do these in order.

### 1.1 Use the strongest design model

UI design work should run on the strongest design model available. **The recommended model is Claude Fable.**

Design work means deciding how something looks: a palette, type, layout, a component's appearance, a mockup, a set of variations, a design brief. Applying values that are already decided is not design work and can run on any model.

- **If this session is on Fable,** carry on.
- **If it is not,** say so once, before any design decision: "This is UI design work. The design skill recommends Claude Fable for it. Switch with `/model fable`, or tell me to continue on the current model." Then do what the user says. A new session can start on it with `claude --model fable`.
- **If nobody is there to answer** (a headless or unattended run), continue on the current model.
- **When you delegate,** a subagent that makes design decisions gets Fable: `model: fable` in its definition, or the model option when you start it. Do not hand design decisions to a smaller, faster model to save time.
- **Never switch models yourself and never start a Fable session on the user's behalf.** Fable costs more than other models and some plans bill it separately. The choice is the user's.
- Say in the final report which model made the design decisions.

### 1.2 Read the project's design file

Look for `DESIGN.md` at the repository root (`git rev-parse --show-toplevel`).

- **If it exists,** read all of it. It decides the palette, accent, fonts, sizes, density, shape, imagery, motion and the project's own ban list. It overrides the application-type biases. Use its values exactly and invent no others.
- **If it does not exist and the work is a new design or a restyle,** work out the application type from `${CLAUDE_SKILL_DIR}/types.md`, decide the values, and write `DESIGN.md` first in the format in `${CLAUDE_SKILL_DIR}/design-file.md`. Check its palette with `node ${CLAUDE_SKILL_DIR}/check-palette.js DESIGN.md`, fix what fails, and show the file to the user before building.
- **If it does not exist and the work is a small change,** match what the product already does and do not create the file unasked.

The shared rules in section 2 still apply when a design file exists. Where the file is silent, the type bias fills the gap. If the file breaks one of the floors in 2.7, keep the floor and tell the user.

### 1.3 Measure what is there

For a restyle or a review, run the audit in section 5 on the current pages first. Those numbers are the baseline the result is compared with.

### 1.4 Inventory every feature of an existing screen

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

## 2. Rules for every product

### 2.1 Colour and surfaces

- **Thirteen named colours and no others.** Six you choose: `page`, `surface`, `raised`, `text`, `muted`, `accent`. Four that follow from them: `line`, `accent-text`, `on-accent`, `accent-soft`. Three for status: `positive`, `notice`, `negative`. A product may add one signature surface (a game table, a code block) if its design file names it.
- **Soft backgrounds.** The page is never pure white or pure black. Light page lightness is L* 93 to 98; dark page lightness is L* 10 to 16 (about `#1C1C1C` to `#282828`). Text is never `#000` or `#fff`.
- **Tint the neutrals.** Greys carry a trace of the product's hue (OKLCH chroma about 0.005 to 0.02). This is most of what makes two products on the same rules look different.
- **Three surface steps give depth.** `page`, then `surface` for content, then `raised` for what floats or is selected. In a light theme content is whiter than the page, or white with grey inset areas. In a dark theme each step is lighter than the last, about 4 to 6 L* apart. Never white cards on a white page held apart by grey outlines.
- **One accent, with one meaning.** Decide what the accent says ("the next step", "your turn", "this is on") and use it for that alone: usually one primary button per screen, the selected thing and the focus ring. If the accent is on more than a tenth of the screen it has stopped meaning anything.
- **Status colours are only for status,** and never the only signal: pair each with a word or an icon.
- **No raw colour values in components.** Define the thirteen as CSS custom properties and use only those.

### 2.2 Light and dark

- Every token has a light value and a dark value. Design both; neither is the other inverted. In dark, accents are lighter and less saturated, and photographs are left alone.
- Set `color-scheme: light dark` on the root and give each token both values with `light-dark()`. Follow the device setting on first visit, offer a switch, remember the choice, and set the stored theme before first paint so the page does not flash.
- **Light is the default for reading and working products.** Dark is the default when the product is used in dim rooms, for long sessions of play or watching, or on an always-on display.

### 2.3 Type

- **Two families at most,** and often one. Choose them for the product, not from habit: a face picked because it is the usual one is how pages come to look alike.
- **Six sizes at most** on a screen, taken from a written scale. No half-pixel sizes.
- **Nothing under 12px on desktop or 13px on a phone.** That is a floor, not a target: reading text is 16px or more, long-form reading text 18px or more, and form inputs 16px or more on phones.
- Reading text has a line height of 1.5 to 1.65 and a column of 45 to 75 characters (`max-width: 65ch`).
- **Monospace is for code** and values a person copies. Numbers that must line up use the text face with `font-variant-numeric: tabular-nums`.
- **Sentence case.** No capitalised, letter-spaced labels. No small label above every heading.
- Two or three weights. Bold is for headings and the one thing that matters in a row; if half the text is bold, none of it is.

### 2.4 Space, borders and shape

- One spacing scale on a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Related things sit closer than unrelated things; that difference does the grouping.
- **Separate with space and surface steps first.** An outline is allowed only where it carries meaning: a text input, keyboard focus, the selected item, a divider between table rows. On a control-dense screen a rule or border that groups controls carries meaning too (2.8).
- Two or three corner radii from one base value, chosen per kind of element, not one radius on everything. An inner corner is the outer radius minus the padding between them.
- Shadows only under things that float (menus, dialogs, sheets), from one light direction, tinted with the page colour. In dark themes use the `raised` surface instead.

### 2.5 Content and focus

- **One focal point per screen.** Name it before you lay anything out, and make it the largest or strongest thing. Everything else is quieter.
- **On a screen people read, say each fact once,** and put detail most people do not need one click away. Not on a control-dense screen, and on an existing screen only through the inventory (2.8).
- Show the real product, real data and real names. No placeholder proof, round-number stat rows, invented testimonials or logos that cannot be checked.
- Copy is specific. Cut filler: "unlock", "seamless", "supercharge", "effortless", "elevate".
- One icon set, one stroke weight, and a text label beside any icon that is not universal. No emoji as icons. One illustration or photographic style per product.

### 2.6 States and motion

- Every control has hover, keyboard focus, pressed and disabled states. Every area that shows data has loading, empty and error states. An empty state says what belongs there and offers the action that fills it. An error sits beside its field, in words.
- Loading: show nothing under 1 second, a spinner for one module for 2 to 10 seconds, a skeleton for a full page, a progress bar beyond 10 seconds.
- Motion answers something the person did. Durations: 100ms for a toggle or hover, 200 to 300ms for a panel, nothing over 500ms; entering is a little slower than leaving. At most one orchestrated moment per screen. Nothing fades up on scroll.
- Under `prefers-reduced-motion: reduce`, replace movement with a short fade.

### 2.7 Floors that a design file cannot lower

- Text contrast 4.5 to 1, or 3 to 1 for text of 24px and larger. Aim for 7 to 1 under 14px. Controls, focus rings and meaningful graphics 3 to 1. Compute these; do not judge them by eye.
- A visible focus indicator on every interactive element: a 2px outline with a 2px offset, shown with `:focus-visible`, never removed.
- Pointer targets at least 24 by 24px everywhere and 44 by 44px on touch screens.
- The text sizes in 2.3.
- The page still works when text is enlarged to 200% and when line and letter spacing are increased.

### 2.8 Features outrank every cap

Some rules ask for less: fewer outlined elements, each fact once, detail one click away, the sparse or roomy density of a type bias, any "at most" on how many things a screen holds. They were tuned on pages people read.

- **None of them applies to a control-dense screen** (a game table, a live dashboard, an editor, a console; see `${CLAUDE_SKILL_DIR}/types.md`). There density is the goal: full panels, compact rows, grouping by surface step or by a rule. Quality comes from hierarchy, alignment, consistency, the type scale and the colour rules, not from removal.
- **In every type they yield to the feature inventory.** A cap is never a reason to drop, merge or hide a control, stat or action. When the two collide, keep the feature, restyle it, and report the measure as over.
- **What holds everywhere:** soft backgrounds, both themes from one token set, the type scale and the size floor, contrast, one accent, and the floors in 2.7.

## 3. Defaults to avoid

Each of these is what a model produces when nothing tells it otherwise, and readers now recognise them. Use one only when the project's design file asks for it by name.

- **Colour:** purple or indigo gradients; a gradient as decoration anywhere; glow, neon, glass panels; a cream page with a serif and a terracotta accent; a near-black page with one acid accent.
- **Type:** the same default sans on everything; a terminal face for labels; capitalised eyebrow labels; one word of a headline in italic or an accent colour; 01/02/03 section numbers where there is no real sequence.
- **Layout:** a centred hero with a badge above the headline; three identical feature cards with an icon on top; a row of big-number stats; every block the same size, padding and radius; a card with a coloured stripe on one side; an outline around every block; thin rules everywhere.
- **Detail:** emoji as icons; an arrow appended to every link; middle dots between meta items; the same soft grey shadow under every card; the same fade-up on every section; a hover animation on every card.
- **Content:** invented proof; filler headlines; only the happy path designed.

On a control-dense screen, rules and borders that group controls, compact rows and rows of live figures are not these defaults. Decoration still is.

Lists like this go stale. The lasting rule is the one behind them: derive each choice from what the product is, who uses it and when, and write the choice down.

## 4. Process

1. **Inventory every existing screen in scope** (1.4). A new screen has none.
2. **Write the token plan before any code:** the thirteen colours with both values, the fonts, the six sizes with their uses, the spacing scale, the radii, and the focal point of each screen. If the project has a `DESIGN.md` this is already done.
3. **Sketch each screen in text** (regions, order, the focal point, where each inventory row sits) and check the sketch against the inventory and sections 2 and 3.
4. **Build** with the tokens as custom properties.
5. **Render and look.** Take screenshots at 1440 by 900 and 390 by 844, in both themes, and look at every one. Text overflowing, a clipped header or two things fighting for attention are found by eye.
6. **Measure** with the audit, per viewport and theme.
7. **Fix** what the screenshots and the numbers show. Check the build against the inventory row by row, then once more against section 3.
8. **Report** the inventory with its counts, the numbers before and after, each rule you bent and why, and the model that did the design.

When the user has to choose a direction, show two or three clearly different directions at low fidelity, built from the same tokens and the same content, beside the current page as the control. Show the inventory with them: every direction keeps every feature, so the choice is about arrangement and look. People choose by looking, not by reading a description.

## 5. The audit

`${CLAUDE_SKILL_DIR}/audit.js` holds one function. Run it inside the rendered page with whatever browser tool the session has: a devtools evaluate call, Playwright's `page.evaluate`, or the console (wrap it as `(<file contents>)()`). It reads the computed style of every visible element on the whole page and returns JSON with `type`, `measures`, `target`, `over` and `info`. `over` lists each measure past its target; an empty list is a pass. Pass an object to change a target, for example `{ maxSizes: 5 }`.

For a control-dense screen pass `{ type: 'control-dense' }`. The share of outlined elements is then reported in `info` and never in `over`; every other target still holds.

| Measure | Target |
|---|---|
| Distinct font sizes | 6 or fewer |
| Smallest text | 12px (13px when the viewport is under 600px wide) |
| Font families, outside code | 2 or fewer |
| Text in a monospace face, outside code | 5% or less |
| Text in capitals | 5% or less |
| Elements with a border | 10% of visible elements or fewer; information only on a control-dense screen |
| Text colours | 8 or fewer |
| Background colours | 8 or fewer |
| Corner radii | 3 or fewer |
| Text failing contrast | 0 |
| Page lightness (L*) | 10 to 16 on a dark page, 93 to 98 on a light page |

It also reports page height, gradients, shadows, letter-spaced text and small text under 7 to 1 for you to judge, and counts of visible elements and of `controls` (links, buttons, inputs and elements with a control role). Those counts have no target in any type. Compare `controls` with the baseline: if it fell, find each missing control in the inventory before going on. Text over an image or gradient is counted apart as `lowContrastOnImage`, because its real contrast cannot be computed: check it by eye. The audit cannot see whether a page is well composed; that is what the screenshots are for.

Before anything is built, `node ${CLAUDE_SKILL_DIR}/check-palette.js <design file>` checks a palette table: the contrast of every text and background pairing in both themes, and the lightness of each page colour. It exits non-zero when one fails. Run it whenever a palette is written or changed.

A measure may go past its target for a reason: a docs page is mostly code, a data table has a divider on every row. Say so in the report and do not bend the design to the number. No target is a reason to remove a feature (2.8).

## 6. Briefing another model or agent

When you write a prompt that asks for a design (a subagent, a design tool, a later session), fill in `${CLAUDE_SKILL_DIR}/brief.md`. Words such as "premium", "sleek", "modern", "clean" and "professional" tell a model nothing and produce the defaults in section 3; a brief states values, one focal point and a ban list. If the project has a `DESIGN.md`, paste its brief block. For an existing screen, paste the feature inventory too: the model that receives the brief cannot keep what it was never told about.
