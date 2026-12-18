# Biases by application type

Read this when the project has no `DESIGN.md`, or when its file is silent on something. Find the type that fits, take its tendencies as a starting point, and write the values you decide into `DESIGN.md`.

These are tendencies, not palettes. Two products of the same type should still look different: the hue of the neutrals, the accent, the fonts and the imagery come from the product itself.

A product often has more than one surface. A game with a marketing site and an admin page uses three biases, one per surface, over **one** set of colours and fonts.

**Ask first whether the screen is control-dense.** A screen that exists to be operated (many controls, live figures and actions, all needed while the person works or plays) is control-dense whatever the product is: a game's table, a dashboard's live view, an editor's workspace. It takes the control-dense bias below, and where another type's bias disagrees, control-dense wins. If you cannot tell, count the feature inventory: a screen with dozens of rows that are mostly controls, stats and actions is control-dense.

**No bias removes a feature.** "Sparse", "roomy", "at most" and "behind a tap" below describe how to start a new screen. On a screen that already exists, the feature inventory (the skill's section 1.4) decides what is on it; the bias decides only how that is arranged.

| Type | Default theme | Reading size | Density | Motion |
|---|---|---|---|---|
| Control-dense | Dark for play and long watches, light for desk work | 13 to 16px | Dense; everything in reach | Little; marks what changed |
| Game | Dark | 16 to 20px | Varies; the play area leads | Most; tied to play |
| Consumer app | Light | 16px | Roomy | Moderate |
| Marketing site | Light | 17 to 19px | Sparse | Little |
| Developer tool and docs | Light, dark fully designed | 16px | Comfortable; tight navigation | Almost none |
| Dashboard and admin | Light | 14px | Compact | Almost none |
| Content and reading | Light | 18 to 20px | Comfortable | None |
| Commerce and booking | Light | 16px | Comfortable | Little |
| Ambient display | Dark | 24px and up | Very sparse | Slow and rare |

## Control-dense

**Use when** the screen is operated, not read: a game table, a live dashboard, a monitoring or trading console, an editor, a pro or creative tool. Many controls, figures and actions are needed in the same moment, by people who use the screen often and learn where things are.

- **The goal is density.** Every control, stat and action is on the screen because somebody uses it there. The design organises them. It does not cut them, merge them or hide them. A screen made calm by moving half its capability into a menu looks cheap to the people who use it.
- **What does not apply:** any cap on the number of elements or of outlined elements, "say each fact once", "detail one click away", and the sparse or roomy density of another type. Run the audit with `{ type: 'control-dense' }` so it reports those figures as information. A figure may appear in two panels when it is needed in both.
- **What still applies:** the rest of the skill's section 2. Soft backgrounds, both themes from one token set, thirteen colours, one accent, the type scale and the size floor, contrast, focus and target sizes.
- **Focal point:** still one: what the person acts on now (the hand to play, the alarm, the canvas). It leads by position, size and the accent, while the panels around it stay full.
- **Layout:** fixed regions, each a named panel with one job, in the same place on every visit so the eye and the hand learn them. Panels are open by default. If the user may collapse a panel, that is the user's choice and the screen remembers it; the design does not start with it closed. Toolbars and status rows run along the edges and the work area takes the centre.
- **Grouping:** by a surface step, or by a rule: a 1px `line` border around a panel, a divider between rows, a vertical rule between toolbar groups. Both are allowed. Use one method for each level (panels, rows, groups in a toolbar) and the same method for that level everywhere.
- **Density:** compact. Rows 28 to 36px with a pointer and 44px on touch. Padding from the low end of the spacing scale: 4, 8, 12. Related controls sit 4 to 8px apart and groups 12 to 16px apart. A long list scrolls inside its panel; the frame stays put.
- **Type:** one family with fixed-width digits. 13 to 14px for data and controls with a pointer, the figures people act on larger, the smallest labels at the floor and never under it. Six sizes still: a dense screen needs the scale more than a sparse one does. Abbreviations the users already know are fine; give each a tooltip.
- **Palette:** quiet surfaces, so that colour carries information. The accent marks the one thing to act on, status colours mark status, and most controls are neutral.
- **Quality comes from order, not removal:**
  - *Hierarchy.* Three levels of emphasis and no more: what to act on, what informs the action, and reference. Set them by size, weight, and `text` against `muted`, not by adding boxes.
  - *Alignment.* One grid. Panel edges line up, labels share a column, numbers right-align on fixed-width digits, and the controls in a row share a height and a baseline.
  - *Consistency.* One look for each kind of control, one row height for each kind of list, one padding for each kind of panel, one way to show selected, disabled and changed.
- **Phone:** the same features rearranged, not fewer. Panels stack or become tabs, with the main panel and its actions always in view. A panel that becomes a tab is "behind a tap" in the inventory and needs the owner's yes like any other row.
- **Motion:** little. It marks what changed (a figure updating, a turn passing) in under 200ms and never loops.
- **Watch for:** a control removed or hidden to make the screen calmer; large padding and large cards that push controls off the first screen; type under the floor to fit more in (scroll the panel instead); a different padding, row height or border in every panel; borders and surface steps mixed at one level; icon-only controls with no label or tooltip; decoration (glow, gradients, ornate frames) competing with the data.

## Game

**Use when** people play or watch play for long sessions. A play screen with many controls, stats and actions (a card table, a strategy board, a story with a party and a character sheet beside it) is also control-dense: read that section as well, and where the two differ it wins.

- **Focal point:** the play area (the table, the board, the story) is the largest thing on screen. Menus and feeds are quieter than it.
- **Palette:** dark by default, with a page well above black. One signature surface is allowed and is usually the only large coloured area (a table, a board). The accent means "your move" or "the action is here". Keep red, amber and green free for what they mean in play: danger, reward, safe.
- **Type:** a narrative game is a reading product: a text face chosen for long reading at 18 to 20px, in a column of 60 to 70 characters, with story arriving in short pieces. A table or board game needs names, counts and whose turn it is readable at a glance: 15px or more, fixed-width digits. Decorative display faces cost legibility; keep them to titles.
- **Density:** live state stays in fixed positions so the eye learns where to look. What players use during play (history, statistics, their own sheet, settings they change mid-game) stays on screen in its own panel.
- **Shape:** textures and art never sit behind text or reduce the legibility of cards, pieces or counters.
- **Motion:** the one place generous motion is right, when it shows what just happened (a card dealt, a turn passing). Keep it under 400ms and never loop it.
- **Watch for:** theme dress-up (parchment, neon, ornate frames), glow, a terminal face for statistics, type shrunk to fit everything on one phone screen, a calmer screen bought by hiding what players use.

## Consumer app

**Use when** the public uses it for themselves, often on a phone, in short visits.

- **Focal point:** the one thing this screen is for; one primary action.
- **Palette:** light by default; a friendly tinted neutral and one confident accent. Personality may come from one signature colour used generously in a single place.
- **Type:** one or two approachable families; body 16px; labels in plain words.
- **Density:** roomy. Three to five main destinations. Touch targets 44px.
- **Shape:** softer corners are fine if the product is playful, as long as they are chosen per element.
- **Motion:** moderate, and tied to actions: a confirmation, a transition between two states of one thing.
- **Watch for:** empty states left blank (they should teach and offer the first action), tone that changes between screens, mascots or illustration in more than one style.

## Marketing site

**Use when** the page's job is to explain a product and get one action.

- **Focal point:** the product itself, shown for real (a screenshot, a live excerpt, a photograph), beside one sentence and one button.
- **Palette:** the product's own, not a separate "marketing" look. A visitor who signs up should land somewhere that looks like the page they left.
- **Type:** a headline with some character and a plain body at 17 to 19px. Large size differences between headline and body are right here and nowhere else.
- **Density:** sparse and short. People read about a quarter of the words on a page; five sections do more than fifteen.
- **Shape:** vary section layout and size so the page has a rhythm; identical bands read as a template.
- **Motion:** almost none. Speed is part of the design: the largest element paints within 2.5 seconds and nothing shifts after it appears.
- **Watch for:** every pattern in the skill's "Defaults to avoid" list, which was collected mostly from marketing pages.

## Developer tool and docs

**Use when** the readers are developers evaluating or using a tool.

- **Focal point:** real code that would run, next to one sentence saying what the tool does.
- **Palette:** light by default with a fully designed dark theme, since many developers choose dark. Code blocks may be the signature surface. Syntax colours come from the palette, five at most.
- **Type:** a text face for prose and a monospace face for code, commands, file names and API names only. Body 16px; code 14px.
- **Density:** comfortable prose, tight navigation. Docs in three columns on desktop: navigation, text, on this page.
- **Shape:** every code block has a title or language and a copy button, and scrolls inside itself.
- **Motion:** a "copied" confirmation and little else.
- **Watch for:** monospace used as decoration for headings and labels, a home page many screens long, feature grids where a code sample would explain more, simplified code that does not run.

## Dashboard and admin

**Use when** people manage records and settings at a desk, scan a lot of data and return daily: lists, forms, reports. A live or operational view (monitoring, a queue worked in real time, a console) is control-dense.

- **Focal point:** what needs attention or action now. Totals come second.
- **Palette:** nearly monochrome. Colour means status and almost nothing else; the accent may simply be the text colour. A screen with nothing wrong has very little colour on it.
- **Type:** one neutral family with fixed-width digits; 14px for tables and forms, 12px for timestamps only on desktop, 13px on phones.
- **Density:** compact. Table rows 32 to 40px. Numbers right-aligned, text left-aligned, nothing centred. Row dividers only: no vertical cell borders and no zebra stripes. Sticky header row.
- **Shape:** small radii. Headline figures are plain text, not boxed tiles with coloured edges; a new screen starts with four at most.
- **Charts:** encode by length and position (bars, lines). No pies, gauges or 3D. Colour marks a category or a status, not a magnitude.
- **Motion:** hover and menu opening. No animated counters.
- **Watch for:** tiny text to fit more in, a box around every figure, a row of identical small pills where the actions cannot be told apart.

## Content and reading

**Use when** people come to read: articles, reference pages, documentation of facts, long-form history.

- **Focal point:** the text column, and the answer or conclusion at the top of it.
- **Palette:** light by default. Quiet neutrals; the accent is the link colour. Links in running text are underlined as well as coloured.
- **Type:** the choice that matters most. One face made for reading, 18 to 20px, line height 1.5 to 1.65, a column of 60 to 72 characters and content no wider than about 960px.
- **Density:** comfortable. Paragraphs and headings do the grouping; cards around paragraphs get in the way.
- **Shape:** rules and space, not boxes. Every image has a caption.
- **Trust:** say who is behind the page, cite sources as links, show dates. For a verdict or a finding, put it in the heading with a one-sentence summary before the evidence.
- **Motion:** none.
- **Watch for:** reading text at 14px, bold scattered through paragraphs, decorative images, internal field names shown to readers.

## Commerce and booking

**Use when** the page takes money or a reservation.

- **Focal point:** the thing being bought or booked and the one button that moves forward.
- **Palette:** light by default. The accent is the buy or book button and nothing else. Prices are plain strong text.
- **Type:** body 16px; inputs 16px so phones do not zoom; fixed-width digits for prices and times.
- **Density:** comfortable. Photographs of the real item or person carry the page.
- **Forms:** show the full price from the first view; most abandoned checkouts are abandoned over costs that appear late, a forced account or a long form. Offer guest checkout, one name field, and as few fields as the order truly needs (eight is usually enough).
- **Booking:** show the next available times first, with the time zone written out; then a calendar.
- **Motion:** a clear confirmation at the end; otherwise little.
- **Watch for:** a second accent competing with the buy button, stock photographs, invented urgency, proof that cannot be checked.

## Ambient display

**Use when** the screen is always on and read at a distance: a wall panel, a kiosk, a status board.

- **Focal point:** the one fact people glance for. If something needs a person, it takes that place.
- **Palette:** dark by default so the screen does not light the room, with a page lighter than a desktop dark theme (L* around 15), because near-black loses separation at a distance and an angle. Colour appears only when something is on or wrong.
- **Type:** one wide, open face. Nothing under 18px; labels 24px or more; the main figure 56px or more. Allow about one inch of letter height for every ten feet of viewing distance.
- **Density:** very sparse. The home view never scrolls and holds a handful of things in fixed positions.
- **Shape:** large touch targets (64px), large radii, no outlines.
- **Motion:** slow and rare. Nothing loops, pulses or ticks.
- **Watch for:** capitalised labels (hardest to read at distance), readings nobody acts on, scenic backgrounds behind text, a bright screen in a dark room.
