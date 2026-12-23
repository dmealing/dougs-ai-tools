# The design brief template

Use this whenever you ask a model, a subagent or a design tool to design or restyle something. Fill in every part. A part left vague is a part the model fills with its defaults.

Rules for filling it in:

- **Base skill first.** The first line of the brief tells the receiver to load Anthropic's `frontend-design` skill and follow it, then to apply this brief on top.
- **Name the system.** Website, web application or web game, for each surface. This one line changes the result more than any other.
- **Values, not adjectives.** "Premium", "sleek", "modern", "clean" and "professional" resolve to the same generic page every time. Write the colour, the size, the count, the material.
- **Say where each colour goes.** Name its job and its places. A brief that lists a palette without saying where it goes gets either a white page with one coloured button or colour on everything.
- **One main task per screen.** Name the task, list the core that is always visible, and say where the rest opens. If you cannot name them, the design is not ready to brief.
- **Fix what is decided; open only what is not.** If the layout is settled, say so and ask only for the look, or the reverse.
- **Features stay reachable and edits stay incremental.** When improving an existing built screen (unless a ground-up redesign is explicitly asked for), tell the receiver to start from the built screen's real markup and stylesheets, inventory every feature, control and content item before changing anything, fix objective accessibility defects (such as text under `4.5:1`) first, and propose small, numbered, reversible improvements rather than starting over from a blank canvas. Paste the whole feature inventory with the core rows marked.
- **Real content.** Give the content to use. Placeholder text produces placeholder design.
- **References guard both walls, not just one.** Name two or three strong real products of the same kind chosen fresh for this project, including at least one calm, trust-oriented, long-use reference from outside loud genres. The receiver checks side by side for both failure modes — *too loud / multi-hue / busy* and *too flat / stripped of warmth, shading and depth* — and records which direction each revision moved. The design stays original: nothing is copied.
- **Say where the ornament goes and what stays restrained.** For a game, name the few focal elements that carry ornament and mark the play area with `data-play-surface` so chrome stays quiet. State the hue budget (`<= 2` styling hue families on websites/apps, `<= 3` on games), display-type limits, and that no unsolicited characters or mascots may be added.
- **If the project has a `DESIGN.md`,** paste its brief block into "Hard constraints" and do not restate it in different words.

## Template

```markdown
# <Product or screen>: <what is being designed>

Load Anthropic's `frontend-design` skill first and follow it. This brief sits on top of it;
where they differ, this brief wins.

## What this is
<One paragraph: the product, the screen or screens in scope, and what is being delivered
(static mockups, a working page, an incremental improvement of existing code, or an
explicit ground-up redesign). Say what must not change. For an existing built screen,
state that work starts from its real markup and stylesheets with small, numbered,
reversible changes unless a ground-up redesign is explicitly requested.>

## Style system
<For each surface: website, web application or web game, and control-dense or not.
Website: the sections and what the first screen shows of the product.
Application: the shell regions (rail or sidebar, top bar, toolbar, work area, inspector,
status) and what each holds. It has no hero.
Game: the world as the game's own design file gives it (genre, materials, where the light
comes from, typefaces, motion tone), the play area, the HUD and the drawers.>

## Audience and moment
<Who uses it, on what device, in what situation, for how long. What they need to see or
do in the first five seconds.>

## Main task
<For each screen: the main task in one line; the core that is always visible; the single
thing the eye goes to first. Then each trigger on the first screen and what it opens.>
The first screen at rest holds the core and the triggers, and nothing else.

## Feature inventory
<For a screen that already exists: the table of every control, stat, action and piece of
information on it, with its kind. For a new screen: "none: new screen", then the list of
what it must hold.>
Every row must be reachable in the result: the core rows always visible, every other row
one click away, in a panel or drawer, or in a hover or menu, each behind a visible,
labelled trigger that works by keyboard and touch. Do not lay every row out on the first
screen, and do not drop or merge one. If you think a row should go, leave it reachable and
say so in the report.

## Hard constraints
- **Colours.** Use only these; invent no others. Stay within at most 2 styling hue families
  at rest (3 for a web game, counting a low-saturation play surface with OKLCH chroma
  <= 0.10 as 1). Keep body and lead/tagline prose on calm neutrals; keep status and
  secondary markers small and desaturated. <The token table or list with both theme values.>
- **Colour roles.** <What each colour means and where it appears, largest area first. Treat
  any anchor screenshot as a ceiling on hue and clutter volume, not a floor to escalate from.>
- **Density.** <Row heights and paddings. For a control-dense work screen: which panels
  are open at rest and where each of the others opens from.>
- **Depth and materials.** <Surface steps, rules or shadows, and which level uses which.
  Shaded bands, soft gradients and card shadows are allowed within the hue and ornament
  ceilings (<= 20% website, <= 5% app, chrome-only <= 5% game). For a game: the materials,
  the light direction, the few focal elements that carry ornament, `data-play-surface` on
  the play area, and the quiet material chrome is made of.>
- **Type.** <The families and what each is for.> Sizes: <list them with their uses>.
  Nothing under 12px on desktop or 13px on a phone. Fixed-width digits for numbers. Use
  condensed or display faces only on a few focal titles or figures, never every row or cell.
- **Space and shape.** Spacing from <scale>. Radii: <per kind of element>.
- **Contrast.** 4.5 to 1 for all text, 7 to 1 under 14px, 3 to 1 for controls and focus.
  Computed; verify text over gradients or images with a rendered pixel-contrast check.
- **States.** Hover, focus, pressed, disabled; loading, empty and error for every data area.
- **Motion.** <What moves and how fast. For a game: what each kind of event does.>
  Honour reduced motion.
- **Disclosure.** <Each tab, drawer, sheet and menu by name, where its trigger sits and
  what it holds. Each closed one shows a summary: a count, a latest line or a badge.>
- **Keepers and never.** <Explicit keepers (warmth, shading, card elevation) plus specific
  rejections on both walls: too loud/busy (including no unsolicited characters or mascots)
  and too flat/stripped.>

## References
<Two or three strong real products of the same kind chosen fresh for this project,
including at least one calm, trust-oriented, long-use reference from outside loud genres.
"Check both walls — too loud and too flat. Match their quality, copy nothing.">

## Variations
<Either "none: build the one design described" or two or three variations. All share the
product's identity: the same system, palette and typefaces. Always include a
quiet-but-polished option that preserves depth, warmth and contrast rather than flattening
everything to zero. Each differs in one or two named choices: <for example the first-screen
layout, the density, where the brand colour sits>. All keep the same core and keep every
inventory row reachable. Name the current design as the control.>
When building variations, render each direction as one representative screen first
(desktop, default state) and show the owner. Expand to the other device classes, states
and screens only after the owner picks a direction.

## Sizes to render
<The device classes in scope, from: phone portrait 390x844, phone landscape 844x390,
tablet portrait 820x1180, tablet landscape 1180x820, laptop 1440x900, desktop 1920x1080,
large 2560x1440 and 3840x2160. Each gets its own layout: say what shows, what moves to a
tab or sheet, and what opens out, per class. Light and dark.>

## Data
<The real content to use, or where to find it. Show nothing the product cannot supply.>

## Process
1. For an existing built screen (unless a ground-up redesign was requested), reproduce the
   built screen from its real markup and stylesheets first, complete the full feature and
   content inventory, fix objective accessibility defects first (such as text failing
   4.5:1), and list small, numbered, reversible improvements. For new work, write a
   one-page plan before code: colour values and roles, type scale, text sketch of each
   screen at rest per device class, and where every inventory row opens.
2. Build. Render every size at rest, and once with each panel or drawer open. Compare any
   second page beside the first and scale visual volume down for quieter tasks. For
   variations, render one representative screen per direction first (desktop, default
   state) and show the owner; expand only after they pick. Look at every screenshot: check
   both walls (too loud / multi-hue / busy AND too flat / stripped of warmth, shading and
   depth), put each beside the references (including the calm long-use reference), fix what
   fails, and record which direction each revision moved. Report every reference used.
3. Measure each render with the audit, passing the system as its type, and run a rendered
   pixel-contrast check on any text over gradients or images. Report the numbers.
4. Return the inventory with a last column saying where each row is reachable now: always
   visible, one click, panel or drawer, or hover or menu, with the name of its trigger.
   Give the counts by level. A design with an unreachable row is not finished.
5. Never wave an audit overage through yourself: surface every measure past its target as
   an open decision for the owner. If variations were asked for, say which you would ship
   and why.

## Out of scope
<What not to touch.>
```

## A filled-in constraint block, for the shape of it

```markdown
- **Colours.** Use only these. Light: page `#F6F2EA`, surface `#FDFBF7`, raised `#FEFEFC`,
  line `#DFD8CB`, text `#241F14`, muted `#605A4E`, accent `#9A4729` (text on it `#FFF8F6`,
  as a link `#913E20`, soft `#FFE3D9`), positive `#086337`, notice `#7E4F04`, negative
  `#A92227`, brand field `#4B1F0F` with text `#FBF1ED`.
- **Colour roles.** Terracotta means "buy": the add-to-basket and checkout buttons, links,
  the selected option and the focus ring, plus the home header strip and the footer as
  fields. The page is warm paper. Green is stock status only.
- **Type.** One humanist sans, weights 400, 600 and 700. Sizes 13, 16, 18, 22, 32 and
  52px. Descriptions 18px, line height 1.6, 65 characters.
- **Never.** Green as the brand colour, red sale banners, countdown timers, stock
  photographs, text straight on a photograph.
```
