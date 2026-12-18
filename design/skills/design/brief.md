# The design brief template

Use this whenever you ask a model, a subagent or a design tool to design or restyle something. Fill in every part. A part left vague is a part the model fills with its defaults.

Rules for filling it in:

- **Values, not adjectives.** "Premium", "sleek", "modern", "clean" and "professional" resolve to the same generic page every time. Write the colour, the size, the count.
- **One focal point.** If you cannot name it, the design is not ready to brief.
- **Fix what is decided; open only what is not.** If the layout is settled, say so and ask only for the look, or the reverse.
- **Features are fixed.** For a screen that already exists, paste the whole feature inventory (the skill's section 1.4). A model asked to make a screen look better will make it emptier unless it is told what must stay.
- **Real data.** Give the content to use. Placeholder text produces placeholder design.
- **If the project has a `DESIGN.md`,** paste its brief block into "Hard constraints" and do not restate it in different words.

## Template

```markdown
# <Product or screen>: <what is being designed>

## What this is
<One paragraph: the product, the screen or screens in scope, and what is being delivered
(static mockups, a working page, a restyle of existing code). Say what must not change.>

## Audience and moment
<Who uses it, on what device, in what situation, for how long. What they need to see or
do in the first five seconds.>

## One focal point
<The single thing the eye goes to first on each screen. Then what is second. Everything
else is quieter than these.>

## Feature inventory
<For a screen that already exists: the table of every control, stat, action and piece of
information on it, with its kind. For a new screen: "none: new screen", then the list of
what it must hold.>
Every row must be in the result, on screen without a tap, unless its row says the owner
agreed to put it behind one. Do not drop, merge or hide a row to make the screen calmer or
to meet a target. If you think a row should go, leave it in and say so in the report.

## Hard constraints
- **Colours.** Use only these; invent no others. Six named colours with both theme values:
  page, surface, raised, text, muted, accent. The four that follow from them: line,
  accent-text, on-accent, accent-soft. Three status colours used only for status:
  positive, notice, negative. <Any signature surface.>
- **Accent.** It means <one thing> and appears only there.
- **Density.** <Sparse, roomy, comfortable, compact or control-dense, with row heights.
  For a control-dense screen say: "Density is the goal. Keep every panel full and open.
  No target on the number of elements or of outlined elements applies.">
- **Depth.** From the three surface steps and from spacing, not from outlines. Outlines only
  on <inputs, focus, the selected item>. <For a control-dense screen: which level is grouped
  by a surface step and which by a 1px rule or border.>
- **Type.** <One or two families and what each is for.> At most six sizes: <list them with
  their uses>. Nothing under 12px on desktop or 13px on a phone. Reading text <size>.
  Fixed-width digits for numbers. Monospace only for code. Sentence case.
- **Space and shape.** Spacing from <scale>. Radii: <per kind of element>.
- **Contrast.** 4.5 to 1 for all text, 7 to 1 under 14px, 3 to 1 for controls and focus.
  Computed.
- **States.** Hover, focus, pressed, disabled; loading, empty and error for every data area.
- **Motion.** <What moves and how fast.> Honour reduced motion.
- **Behind a tap.** <Only the rows the owner agreed to, by name, or "nothing". On a screen
  people read, also: say each fact once.>
- **Banned.** Glow, neon, glass, gradients, capitalised labels, a terminal face for labels,
  emoji, identical feature cards, invented proof. <On a screen people read, also: an outline
  around every block, rows of big-number stats.> <The project's own additions.>

## Directions to explore
<Either "none: build the one design described" or two or three clearly different directions,
each in a sentence, all using the constraints above and all keeping every inventory row.
Name the current design as the control.>

## Sizes to render
<For example: desktop 1440x900 and phone 390x844, light and dark. Add any special case:
a tile, a wall display, a printed page.>

## Data
<The real content to use, or where to find it. Show nothing the product cannot supply.>

## Process
1. Before any code, write a one-page plan: the colour values with their roles, the type
   scale, spacing, and a text sketch of each screen that places every inventory row. Check
   it against the constraints.
2. Build. Render every size. Look at every screenshot yourself and fix what breaks a rule.
3. Measure each render: font sizes, smallest text, outlined elements, controls, monospace
   share, text colours, contrast. Report the numbers in a table.
4. Return the inventory with a last column saying where each row is now: kept, moved (from
   where to where) or behind a tap (only if its row allowed it). Give the counts. A
   direction that does not account for every row is not finished.
5. Report every constraint you had to bend and why. If directions were asked for, say
   which you would ship and why.

## Out of scope
<What not to touch.>
```

## A filled-in constraint block, for the shape of it

```markdown
- **Colours.** Use only these. Light: page `#F5F4EF`, surface `#FFFFFF`, raised `#FFFFFF`,
  line `#D9D6CB`, text `#1C1F1A`, muted `#5A5F55`, accent `#8A2F5B` (text on it `#FFFFFF`,
  soft `#ECDEE5`), positive `#2F6B3F`, notice `#8A5A06`, negative `#A93A22`.
- **Accent.** Berry means "buy": the add-to-basket and checkout buttons only.
- **Type.** One humanist sans, weights 400 and 600. Sizes 13, 16, 18, 22, 30, 44px.
  Descriptions 18px, line height 1.6, 65 characters.
- **Banned.** A second accent, red sale banners, countdown timers, stock photographs,
  text over photographs.
```
