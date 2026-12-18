# The three style systems

A website, a web application and a web game are three different kinds of object. Each has its own layout grammar, components, density, use of colour, type and motion. Decide which one a surface is before anything else, and build it in that system. Most bad generated UI is one system wearing another's clothes: an application laid out as a scrolling page, a game drawn as a dashboard, a product site that describes software without showing it.

Choose by what the person does on the surface, not by what the company sells. (Splitting by surface is how [Impeccable](https://github.com/pbakaus/impeccable) organises its modes; the three systems and their numbers here are this skill's own.)

| The person | System | Looks like |
|---|---|---|
| reads, is persuaded, decides, then leaves or signs up | **Website** | A composed page: sections with their own colour and rhythm, large type, pictures of the product |
| operates it, repeatedly, to get work done | **Web application** | Software: a fixed shell, navigation, toolbars, panels, tables, forms, status |
| plays, or watches play | **Web game** | A world: a scene or board that fills the screen, with a HUD and panels made of that world's materials |

One product usually has more than one surface. A game with a marketing site and an admin page uses all three systems, one per surface, over **one** palette and one pair of typefaces.

**Where a surface sits between two systems:**

- **A landing or sign-in page for a product that is an application or a game is a website that shows the product.** Its main picture is the product's real interface, built in HTML as a component (a window with the shell, real labels, real rows, real states), or the game's real scene. Not an abstract illustration, not a paragraph about features. A person should be able to tell what kind of software it is before reading a word.
- **A page whose only job is to let a returning person in** (a sign-in, a lock screen) belongs to the application: it uses the app's shell, colours and components, and the product is visible behind or beside the form.
- **A screen that exists to be operated is control-dense** whatever the product is: a game's table, a live dashboard, an editor. It takes the control-dense rules below as well as its system's, and where they differ control-dense wins.

**No system removes a feature.** On a screen that already exists, the feature inventory decides what is on it. The system decides how it is arranged and what it is made of.

## Website

**Use when** the surface is read: marketing and landing pages, product sites, documentation fronts, articles, portfolios, shops.

- **Layout grammar: sections, each composed on its own.** A page is a sequence of sections with different jobs, and they should not share one template. Vary the structure from section to section: a full-bleed band, a two-column split, an offset grid, a wide figure with a caption, a table, a quote set large. If every section is a heading over a row of equal cards, the page is a template whatever colour it is.
- **The first screen shows the thing.** For software, the interface or the code; for a place, the place; for a publication, the best piece. Build product pictures as live HTML components so they are sharp at every size and use the page's own type and colour. Label a product picture truthfully: it shows what the product does, with realistic content, and nothing the product cannot do.
- **Colour: banded.** Sections own whole fields of colour from the palette's bands, edge to edge, cut at the boundary. A page should have at least two or three large coloured areas in its length, and the page background itself is tinted. Text sits on a band in that band's `on-` colour. Code and product windows are good places for the darkest or the most saturated field.
- **Type: a scale with range.** A display size large enough to be a graphic element (48 to 96px on desktop, 34 to 48px on a phone), down to reading text at 17 to 19px. Up to eight sizes. Reading columns stay under 75 characters while the page itself runs wide. Choose faces for the subject and not from habit; the base skill says how.
- **Components:** a header that stays out of the way (a mark, a few links, one action); section bands; product windows and device frames; code panels with a title bar and a copy button; comparison tables; figures with captions; a large final action on its own band; a footer that is designed, not a link dump.
- **Density:** generous but not empty. 72 to 128px between sections on desktop and 48 to 72px on a phone; inside a section, things that belong together sit close. A long reference page (many sections of documentation) needs a persistent way to move around it: a sticky section list or a contents panel.
- **Shape and depth:** one idea, held across the page: soft large radii with gentle shadows, or square corners with thick rules and hard offset shadows, or flat fields with no shadow at all. Not a mix.
- **Motion:** one orchestrated moment at most, usually in the first screen, and state changes on things a person touches. Nothing fades up on scroll.
- **Reading surfaces** (articles, documentation bodies, long reference text) keep restraint: a calm tinted page, one text column of 60 to 75 characters at 18 to 20px, colour in the navigation, figures and callouts, no decoration behind text.
- **Watch for:** a centred headline over three equal cards; a hero that is words and a gradient with no product in it; the same section template repeated down the page; a page that is white from top to bottom with one coloured button; a screenshot shrunk until nothing in it can be read; a product page with less content than the page it replaces.

## Web application

**Use when** the surface is operated: dashboards, admin and operations consoles, editors, inboxes, trackers, booking and account screens, developer tools, anything a person returns to and works in.

An application has **no hero and no sections.** It opens on the work. If a mockup of an application scrolls like an article, with a big headline at the top and stacked full-width blocks below, it is a page and not an application: rebuild it as a shell.

- **Layout grammar: the shell.** Fixed chrome frames a work area, in the same place on every screen.

  ```
  +------+-----------------------------------------------+
  | rail | top bar: where am I | search or command | me  |
  |  or  +---------------------+-------------------------+
  | side | toolbar: view, filter, sort     | actions     |
  | bar  +---------------------------------+-------------+
  |      | work area: table, board, canvas | inspector   |
  |      | or form                         | or detail   |
  |      +---------------------------------+-------------+
  |      | status: counts, sync, selection               |
  +------+-----------------------------------------------+
  ```

  Pick the regions the product needs; not every application has all of them. The shell does not scroll: each region scrolls inside itself.
- **Numbers** (desktop, pointer), taken from the public systems named in the README:

  | Part | Size |
  |---|---|
  | Sidebar | 240 to 288px; icon rail 48 to 64px |
  | Secondary pane or inspector | 256 to 360px |
  | Top bar | 48 to 56px |
  | Toolbar | 40 to 48px |
  | Navigation row | 32px at 14px text; 28px in a dense tree |
  | Table row | 32 to 40px; 44 to 48px for two-line rows and on touch |
  | Control height | 28 to 32px in toolbars and tables, 36 to 40px in forms, 44px on touch |
  | Body text | 14px on a 20px line; captions 12px on 16px |
  | Icons | 16px in controls, 20px in navigation |
  | Padding | 8, 12 and 16px inside panels; 4 to 8px between related controls |

- **Components.** Use the standard ones, because people already know how to operate them: sidebar navigation in groups (two levels at most), a nav rail, tabs, breadcrumbs, a command or search field with its keyboard shortcut shown, a toolbar with groups, filter chips, sortable tables with sticky headers and row selection, master and detail panes, an inspector, forms with labels above their fields, segmented controls, menus, dialogs and sheets, toasts, badges and status pills, a status bar. Every one in every state: hover, focus, pressed, selected, disabled, loading, empty, error.
- **Density:** compact to comfortable. The work area holds as much as it can keep readable. Empty space is for separating groups, not for air.
- **Colour: tinted.** The shell and the work area are different surfaces: the sidebar and bars take a tint or a deeper step of the page colour, and the work area is lighter or darker than they are. Saturated colour is spent on what a person must find: the primary action, the selection, status, unread and overdue counts, tags and categories (`accent-2`, `accent-3` and pastel fills are right for tags, avatars and chart series). A grey shell with one blue button is not restraint; it is the default.
- **Type:** one family is usually right, with fixed-width digits for figures (`font-variant-numeric: tabular-nums`, set on the elements that hold figures and not on the whole page: in some faces it also widens full stops and commas). Six sizes at most. Workhorse interface faces earn their place here; the personality comes from the palette, the density and one signature detail.
- **Shape and depth:** small radii (4 to 8px on controls, 8 to 12px on panels). Group by a surface step or by a 1px rule, one method per level. Shadows only under what floats.
- **Motion:** 100 to 200ms, on state changes only. No page-load choreography: an application loads into the task.
- **Phone:** the shell becomes a bottom bar or a menu sheet, panes become a stack with a back control, tables become lists that keep their key columns. The same features, rearranged.
- **Flavours inside the system.** *Dashboard and admin:* lead with what needs a decision, then the table. *Consumer app:* roomier, larger targets, one main action per screen, more of the palette. *Commerce and booking:* the item and the price lead, and costs never appear late. *Ambient display:* a few very large figures readable across a room, dark, slow.
- **Watch for:** a marketing page layout with app content poured in; cards with large padding where a table belongs; a sidebar and a work area in the same flat colour; a toolbar missing because it looked cleaner; every panel floating as a separate rounded card with a gap around it; a dense screen made calm by hiding what people use.

### Control-dense

**Use when** the screen is operated, not read: a game table, a live dashboard, a monitoring or trading console, an editor, a pro or creative tool. Many controls, figures and actions are needed in the same moment, by people who use the screen often and learn where things are.

- **The goal is density.** Every control, stat and action is on the screen because somebody uses it there. The design organises them. It does not cut them, merge them or hide them. A screen made calm by moving half its capability into a menu looks cheap to the people who use it.
- **What does not apply:** any cap on the number of elements or of outlined elements, "say each fact once", "detail one click away", the base skill's advice to keep everything around one bold element quiet, and the roomy density of another system. Run the audit with `{ type: 'control-dense' }`. A figure may appear in two panels when it is needed in both.
- **What still applies:** the colour tokens, the type scale and the size floor, contrast, focus and target sizes.
- **Focal point:** still one: what the person acts on now (the hand to play, the alarm, the canvas). It leads by position, size and the accent, while the panels around it stay full.
- **Layout:** fixed regions, each a named panel with one job, in the same place on every visit so the eye and the hand learn them. Panels are open by default. If the user may collapse a panel, that is the user's choice and the screen remembers it; the design does not start with it closed. Toolbars and status rows run along the edges and the work area takes the centre.
- **Grouping:** by a surface step, or by a rule: a 1px `line` border around a panel, a divider between rows, a vertical rule between toolbar groups. Use one method for each level (panels, rows, groups in a toolbar) and the same method for that level everywhere.
- **Density:** rows 28 to 36px with a pointer and 44px on touch. Padding 4, 8, 12. Related controls 4 to 8px apart and groups 12 to 16px apart. A long list scrolls inside its panel; the frame stays put.
- **Type:** one family with fixed-width digits. 13 to 14px for data and controls, the figures people act on larger, the smallest labels at the floor and never under it. Abbreviations the users already know are fine; give each a tooltip.
- **Colour:** colour carries information. The accent marks the one thing to act on, status colours mark status, category colours stay the same everywhere. In a game the panels are made of the game's materials (see below); in a work tool they are quiet tinted surfaces.
- **Quality comes from order, not removal:**
  - *Hierarchy.* Three levels of emphasis and no more: what to act on, what informs the action, and reference. Set them by size, weight, and `text` against `muted`, not by adding boxes.
  - *Alignment.* One grid. Panel edges line up, labels share a column, numbers right-align on fixed-width digits, and the controls in a row share a height and a baseline.
  - *Consistency.* One look for each kind of control, one row height for each kind of list, one padding for each kind of panel, one way to show selected, disabled and changed.
- **Phone:** the same features rearranged, not fewer. Panels stack or become tabs, with the main panel and its actions always in view. A panel that becomes a tab is "behind a tap" in the inventory and needs the owner's yes like any other row.
- **Watch for:** a control removed or hidden to make the screen calmer; large padding and large cards that push controls off the first screen; type under the floor to fit more in (scroll the panel instead); a different padding, row height or border in every panel; icon-only controls with no label or tooltip.

## Web game

**Use when** people play or watch play: card, board, word and party games, story games, arcade games, and the lobbies, menus and result screens around them. Entertainment products that are watched or collected (a show, a collection, a fan site) take the same bias.

**A game is premium or it is nothing.** People compare it with the games they already play, not with other websites. Flat panels, system type and grey boxes read as a prototype. Here richness is the brief: materials, depth, lighting, texture, ornament and motion, done with craft. The restraint the base skill asks for ("spend your boldness in one place", "cut any decoration") is for reading sites and work tools. In a game, cut only what does not belong to the world.

- **Start from the world.** Before any layout, write five lines: the genre and fantasy; the **materials** the interface is made of (felt and brass, ink and vellum, enamel and chrome, neon tube and smoked glass, carved wood, painted card); where the **light** comes from and what colour it is; the typefaces and what each is for; the motion tone (weighty, snappy, floaty, mechanical). Every panel, button and frame is then made of those materials under that light. (Direction before code, and menus that feel native to the world "not like a SaaS admin panel", follow the `game-ui-frontend` skill in [openai/plugins](https://github.com/openai/plugins).)
- **Study the best, borrow the craft, copy nothing.** Look at how shipped premium games build the same kind of screen and name what you are taking: the physical box and tactile board of a collectible card game; the lit felt and stacked chips of a good poker client; the layered parallax and foil of a card battler; the ink-and-ornament menus of a hand-painted action game; the kinetic type of a stylish role-playing game; the chunky, glossy, squashy buttons of a mobile strategy game. Take the lighting, the layering, the timing and the layout conventions. Never the art, the logos, the names or the characters.
- **Layout grammar: the scene.** The play area (table, board, story, stage) is the largest thing and sits in the centre, drawn as a place and not as a card. Around it:
  - a **HUD** in fixed positions for what must be seen at a glance (turn, score, timers, resources), anchored to edges and corners, covering no more than about a quarter of the screen during play unless the game is control-dense;
  - **the player's own things** along the bottom, nearest the hand: cards, tiles, the action bar, with the main action on the right;
  - **opponents and others** along the top and sides, condensed;
  - **history on the left, what happens next on the right**; logs, chat and sheets in panels made of the world's materials;
  - menus, lobbies and results as **scenes of their own**: a title screen with art and a lit primary button, a lobby that shows the players as seats or portraits, a results screen that celebrates.
- **Depth and lighting.** Build every screen in layers: a background scene or deep colour field with a vignette; the play surface with its own texture; pieces and cards with a thickness, an edge highlight and a contact shadow; the HUD above; effects on top. Use one light direction for every highlight and shadow. Things that emit light glow (the active turn, a legal move, magic, a timer running out); things that do not, do not.
- **Materials in CSS.** A surface is a gradient plus a texture plus an edge: layered `linear-gradient` and `radial-gradient` for form, an inline SVG `feTurbulence` or a tiled image for grain, `inset` box-shadows for bevels and top-edge highlights, `border-image` or corner pieces for frames, `backdrop-filter` for smoked glass over a scene. Buttons have a face, a lip and a pressed state that moves. Flat single-colour rectangles are for placeholders.
- **Ornament with meaning.** Frames, corner pieces, dividers with a motif, crests, ribbons, suit and rune marks, numerals set as art. Ornament marks rank and state (a gold frame for the active player, a wax seal on a finished chapter) and comes from one drawn family.
- **Colour: drenched.** The scene is colour from edge to edge. Dark is common but not required: a daylight board game, a candy-bright puzzle and a paper-and-ink mystery are all games. Keep red, amber and green for what they mean in play, and give each player or faction a colour that survives colour-blind viewing (pair it with a shape or a mark).
- **Type:** a display face with the world's character for titles, numerals and big moments, and a highly legible text face for everything read at length. A narrative game is also a reading product: 18 to 20px, 60 to 70 characters. Names, counts and whose turn it is must read at a glance: 15px or more, fixed-width digits. Capitals and letter-spacing are fine in titles and HUD labels here.
- **Legibility is not negotiable.** Text sits on a plate (a panel, a ribbon, a scrim), never straight on busy art, and passes contrast. Texture stops at the edge of text. Cards and pieces stay readable at their smallest size.
- **Motion and juice.** A game answers every input within about 100ms and shows cause and effect: a card lifts on hover and lands with a small squash; a turn passes with a sweep; a win gets a burst. Ease with anticipation and overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)` for a pop, `cubic-bezier(0.22, 1, 0.36, 1)` for a settle), 150 to 450ms for moves, a 60 to 80ms hold on a heavy hit, particles in bursts of a dozen and gone within a second. Ambient motion (drifting light, a breathing glow on the active seat) is slow and low-contrast. Strong motion is for state change, reward and danger. Under `prefers-reduced-motion`, keep the state change and drop the travel. No flashing between 3 and 50 times a second.
- **Sound** is the cheapest polish there is; if the game has it, design the mute control into the HUD.
- **A play screen with many controls is also control-dense.** Keep every control, stat and action (the rules above), and build the panels from the world's materials instead of thinning them out.
- **Phone:** portrait is a different composition, not a squeezed one: the scene on top, the hand and actions in thumb reach, panels as sheets that slide over the scene.
- **Watch for:** flat grey panels around a board; a dashboard layout with equal boxes on every edge; system fonts; one drop shadow reused everywhere; glow on everything, so nothing is lit; art behind unprotected text; a lobby that is a web form; ornament from three different families; a calm screen bought by hiding what players use.
