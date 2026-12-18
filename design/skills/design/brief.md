# The design brief template

Use this whenever you ask a model, a subagent or a design tool to design or restyle something. Fill in every part. A part left vague is a part the model fills with its defaults.

Rules for filling it in:

- **Base skill first.** The first line of the brief tells the receiver to load Anthropic's `frontend-design` skill and follow it, then to apply this brief on top.
- **Name the system.** Website, web application or web game, for each surface. This one line changes the result more than any other.
- **Values, not adjectives.** "Premium", "sleek", "modern", "clean" and "professional" resolve to the same generic page every time. Write the colour, the size, the count, the material.
- **Say where the colour is.** Tinted, banded or drenched, and which large areas carry which colour. A brief that lists a palette without saying where it goes gets a white page with coloured buttons.
- **One focal point.** If you cannot name it, the design is not ready to brief.
- **Fix what is decided; open only what is not.** If the layout is settled, say so and ask only for the look, or the reverse.
- **Features are fixed.** For a screen that already exists, paste the whole feature inventory. A model asked to make a screen look better will make it emptier unless it is told what must stay.
- **Real content.** Give the content to use. Placeholder text produces placeholder design.
- **References, for a game or anything that must feel premium.** Name two or three shipped products whose craft to study and say what to take from each (the lighting, the layering, the timing), and that nothing is to be copied.
- **If the project has a `DESIGN.md`,** paste its brief block into "Hard constraints" and do not restate it in different words.

## Template

```markdown
# <Product or screen>: <what is being designed>

Load Anthropic's `frontend-design` skill first and follow it. This brief sits on top of it;
where they differ, this brief wins.

## What this is
<One paragraph: the product, the screen or screens in scope, and what is being delivered
(static mockups, a working page, a restyle of existing code). Say what must not change.>

## Style system
<For each surface: website, web application or web game, and control-dense or not.
Website: the sections and what the first screen shows of the product.
Application: the shell regions (rail or sidebar, top bar, toolbar, work area, inspector,
status) and what each holds. It has no hero.
Game: the world in five lines (genre and fantasy; materials; where the light comes from;
typefaces; motion tone), the scene, the HUD zones and the panels.>

## Audience and moment
<Who uses it, on what device, in what situation, for how long. What they need to see or
do in the first five seconds.>

## One focal point
<The single thing the eye goes to first on each screen. Then what is second.>

## Feature inventory
<For a screen that already exists: the table of every control, stat, action and piece of
information on it, with its kind. For a new screen: "none: new screen", then the list of
what it must hold.>
Every row must be in the result, on screen without a tap, unless its row says the owner
agreed to put it behind one. Do not drop, merge or hide a row to make the screen calmer or
to meet a target. If you think a row should go, leave it in and say so in the report.

## Hard constraints
- **Colours.** Use only these; invent no others. <The token table or list with both theme
  values: the thirteen core tokens, and each band and extra accent with its text colour.>
- **Where colour lives.** <Tinted, banded or drenched. Which areas take which band. The
  page is not white.>
- **Action colour.** It means <one thing>: the primary button, the selection, the focus ring.
- **Density.** <Row heights and paddings. For a control-dense screen say: "Density is the
  goal. Keep every panel full and open.">
- **Depth and materials.** <Surface steps, rules or shadows, and which level uses which.
  For a game: the materials, the light direction, the ornament family.>
- **Type.** <The families and what each is for.> Sizes: <list them with their uses>.
  Nothing under 12px on desktop or 13px on a phone. Fixed-width digits for numbers.
- **Space and shape.** Spacing from <scale>. Radii: <per kind of element>.
- **Contrast.** 4.5 to 1 for all text, 7 to 1 under 14px, 3 to 1 for controls and focus.
  Computed.
- **States.** Hover, focus, pressed, disabled; loading, empty and error for every data area.
- **Motion.** <What moves and how fast. For a game: what each kind of event does.>
  Honour reduced motion.
- **Behind a tap.** <Only the rows the owner agreed to, by name, or "nothing".>
- **Never.** <The project's own list: specific misuses, not whole techniques.>

## References
<For a game or a premium surface: two or three shipped products and what to take from each.
"Borrow the craft, copy nothing." Otherwise "none".>

## Directions to explore
<Either "none: build the one design described" or two or three directions that differ in
kind: a different palette family, a different layout idea and different typefaces each.
All keep every inventory row. Name the current design as the control.>

## Sizes to render
<For example: desktop 1440x900 and phone 390x844, light and dark. Add any special case:
a tile, a wall display, a printed page.>

## Data
<The real content to use, or where to find it. Show nothing the product cannot supply.>

## Process
1. Before any code, write a one-page plan: the colour values with their roles and where
   each large area of colour goes, the type scale, and a text sketch of each screen that
   places every inventory row. Review it against this brief and revise anything that is
   what you would produce for any similar product.
2. Build. Render every size. Look at every screenshot yourself: does it look like a real
   product of its kind, is there real colour on it, does it look like the last thing you
   made? Fix what fails.
3. Measure each render with the audit, passing the system as its type. Report the numbers.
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
- **Colours.** Use only these. Light: page `#F9F3DC`, surface `#FEFCF7`, raised `#FFFEFC`,
  line `#D8D1B8`, text `#132416`, muted `#485B4B`, accent `#AE1A69` (text on it `#FFFAFC`,
  soft `#FFDBE8`), positive `#086337`, notice `#7E4F04`, negative `#A92227`; bands peach
  `#FFDFCF`, butter `#FBF1AE`, lilac `#E7DCFF`, sky `#C5EFF9`, each with text `#132416`.
- **Where colour lives.** Banded. Home opens on the peach band at full height; care guides
  sit on butter, gifts on lilac, delivery on sky. The plant grid sits on the page colour.
- **Action colour.** Berry means "buy": the add-to-basket and checkout buttons, the
  selected option and the focus ring.
- **Type.** One rounded grotesque, weights 400, 600 and 800. Sizes 13, 16, 18, 22, 32, 56
  and 84px. Descriptions 18px, line height 1.6, 65 characters.
- **Never.** Green as the action colour or a band, red sale banners, countdown timers,
  stock photographs, text straight on a photograph, a white page.
```
