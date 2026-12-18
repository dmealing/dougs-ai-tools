# Biases by application type

Read this when the project has no `DESIGN.md`, or when its file is silent on something. Find the type that fits, take its tendencies as a starting point, and write the values you decide into `DESIGN.md`.

These are tendencies, not palettes. Two products of the same type should still look different: the hue of the neutrals, the accent, the fonts and the imagery come from the product itself.

A product often has more than one surface. A game with a marketing site and an admin page uses three biases, one per surface, over **one** set of colours and fonts.

| Type | Default theme | Reading size | Density | Motion |
|---|---|---|---|---|
| Game | Dark | 16 to 20px | Varies; the play area leads | Most; tied to play |
| Consumer app | Light | 16px | Roomy | Moderate |
| Marketing site | Light | 17 to 19px | Sparse | Little |
| Developer tool and docs | Light, dark fully designed | 16px | Comfortable; tight navigation | Almost none |
| Dashboard and admin | Light | 14px | Compact | Almost none |
| Content and reading | Light | 18 to 20px | Comfortable | None |
| Commerce and booking | Light | 16px | Comfortable | Little |
| Ambient display | Dark | 24px and up | Very sparse | Slow and rare |

## Game

**Use when** people play or watch play for long sessions.

- **Focal point:** the play area (the table, the board, the story) is the largest thing on screen. Menus and feeds are quieter than it.
- **Palette:** dark by default, with a page well above black. One signature surface is allowed and is usually the only large coloured area (a table, a board). The accent means "your move" or "the action is here". Keep red, amber and green free for what they mean in play: danger, reward, safe.
- **Type:** a narrative game is a reading product: a text face chosen for long reading at 18 to 20px, in a column of 60 to 70 characters, with story arriving in short pieces. A table or board game needs names, counts and whose turn it is readable at a glance: 15px or more, fixed-width digits. Decorative display faces cost legibility; keep them to titles.
- **Density:** live state stays in fixed positions so the eye learns where to look. Detail (history, statistics, settings) goes behind a tap.
- **Shape:** textures and art never sit behind text or reduce the legibility of cards, pieces or counters.
- **Motion:** the one place generous motion is right, when it shows what just happened (a card dealt, a turn passing). Keep it under 400ms and never loop it.
- **Watch for:** theme dress-up (parchment, neon, ornate frames), glow, a terminal face for statistics, type shrunk to fit everything on one phone screen.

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

**Use when** people work in it at a desk, scan a lot of data and return daily.

- **Focal point:** what needs attention or action now. Totals come second.
- **Palette:** nearly monochrome. Colour means status and almost nothing else; the accent may simply be the text colour. A screen with nothing wrong has very little colour on it.
- **Type:** one neutral family with fixed-width digits; 14px for tables and forms, 12px for timestamps only on desktop, 13px on phones.
- **Density:** compact. Table rows 32 to 40px. Numbers right-aligned, text left-aligned, nothing centred. Row dividers only: no vertical cell borders and no zebra stripes. Sticky header row.
- **Shape:** small radii. Headline figures are plain text, four at most, not boxed tiles with coloured edges.
- **Charts:** encode by length and position (bars, lines). No pies, gauges or 3D. Colour marks a category or a status, not a magnitude.
- **Motion:** hover and menu opening. No animated counters.
- **Watch for:** tiny text to fit more in, a box around every figure, every navigation link visible at once, rows of small pill buttons where one "more" menu would do.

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
