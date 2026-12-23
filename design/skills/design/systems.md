# The three style systems

A website, a web application and a web game are three different kinds of object. Each has its own layout grammar, components and density. Decide which one a surface is before anything else, and build it in that system. Most bad generated UI is one system wearing another's clothes: an application laid out as a scrolling page, a game drawn as a dashboard, a product site that describes software without showing it.

The skill's quality rules hold in all three (one main task per screen with the rest a step away, polish over ornament, a layout for each device class). This file says what each means in each system. It does not add to them, and it does not choose a product's look.

Choose by what the person does on the surface, not by what the company sells. (Splitting by surface is how [Impeccable](https://github.com/pbakaus/impeccable) organises its modes.)

| The person | System | Looks like |
|---|---|---|
| reads, is persuaded, decides, then leaves or signs up | **Website** | A composed page: sections with their own rhythm, clear type, pictures of the product |
| operates it, repeatedly, to get work done | **Web application** | Software: a fixed shell, navigation, toolbars, panels, tables, forms, status |
| plays, or watches play | **Web game** | The play area first, with a small HUD and the rest in drawers |

One product usually has more than one surface. A game with a marketing site and an admin page uses all three systems, one per surface, over **one** palette and one pair of typefaces.

**Where a surface sits between two systems:**

- **A landing or sign-in page for a product that is an application or a game is a website that shows the product.** Its main picture is the product's real interface, built in HTML as a component (a window with the shell, real labels, real rows, real states), or the game's real scene. A person should be able to tell what kind of software it is before reading a word.
- **A page whose only job is to let a returning person in** (a sign-in, a lock screen) belongs to the application: it uses the app's colours and components.
- **A work tool where many figures and controls are read together is control-dense:** a live dashboard, a monitoring or trading console, an editor. It takes the control-dense rules below as well as the application's. A game's play screen is not control-dense, however many controls the game has.

## Device classes

Every system is designed for each class of device it will be used on. Each class gets its own deliberate layout: which panels show, where they sit, and what moves into tabs, sheets or drawers. A phone is not a shrunken desktop, and a 4K screen is not a stretched laptop.

| Class | Render size (CSS px) | Input |
|---|---|---|
| Phone portrait | 390 by 844 (360 by 780 as the narrow floor) | touch |
| Phone landscape | 844 by 390 | touch |
| Tablet portrait | 820 by 1180 | touch |
| Tablet landscape | 1180 by 820 | touch, sometimes a keyboard |
| Laptop | 1440 by 900 (1280 by 720 as the short floor) | mouse and keyboard |
| Desktop | 1920 by 1080 | mouse and keyboard |
| Large and full screen | 2560 by 1440 and 3840 by 2160 | mouse; sometimes a TV or wall seen from a distance |

A project's design file may name the classes it supports; with none named, it supports all seven.

- **The main task and its core hold at every size.** What changes is how much else is open beside them. On a phone, the core and its primary action, with everything else in sheets and tabs. On a large screen, panels that are drawers on a laptop can sit open.
- **Extra space goes to content, not to margins or bigger chrome.** A wide screen shows another panel, an open drawer or more items. A reading column still stops at about 75 characters and sits centred; a dashboard or a game screen fills the screen.
- **Every feature is reachable on every class.** A feature may move to a tab or a sheet on a phone. It is never dropped, and the inventory says where it lives per class when that differs.
- **Touch and pointer are designed separately.** On touch (`pointer: coarse`): targets of 44 by 44px, nothing that only hover reveals, the main actions within thumb reach. With a mouse, hover may add detail but never holds the only way to a feature.
- **Size a component from its own box,** with container queries, so the same component works full-page, in a tile and in a sidebar.
- **Type scales with floors.** A fluid scale (`clamp()`) between the size floors; at 2560px and wider the whole scale goes up a step so a distant screen stays readable.
- **Phone landscape is its own layout,** not portrait squashed, and layouts respect notches and home bars (`env(safe-area-inset-*)`).
- **Sharp at every density:** SVG or high-resolution assets.
- **Checked, not assumed:** render every supported class before a design is called finished, and run the audit at each. No sideways scroll, no cut-off text, no overlaps.

## Website

**Use when** the surface is read: marketing and landing pages, product sites, documentation fronts, articles, portfolios, shops.

- **Layout grammar: sections, each composed for its job.** A page is a sequence of sections that do different things, and they should not all share one template: a split with a product window, a wide figure with a caption, a table, a short run of text. If every section is a heading over a row of equal cards, the page is a template.
- **The first screen shows the thing.** One message, one picture, one primary action and at most one secondary, under a short header. For software, the picture is the interface or the code; for a place, the place; for a publication, the best piece. Build product pictures as live HTML components so they are sharp at every size. Show what the product does, with realistic content, and nothing it cannot do.
- **Colour.** Chosen for the product within at most **2 styling hue families** at rest (base/neutral plus one accent), with a clear hierarchy: the primary action leads, body and lead/tagline prose stay on calm neutrals rather than bright saturated accents, and a section's colour changes for a reason (the first screen, a change of subject, the close), not by turn. Single-hue coloured area has no ceiling.
- **Type: a scale with range.** A display size that leads (40 to 72px on a desktop, 30 to 44px on a phone), down to reading text at 17 to 19px. Reading columns stay under 75 characters. Use condensed or display faces only on a few focal titles or figures per screen, never repeated across every row or cell. Choose faces for the subject; the base skill says how.
- **Components:** a quiet header (a mark, a few links, one action); product windows and device frames; code panels with a title bar and a copy button; comparison tables; figures with captions; a final action; a footer that is designed, not a link dump.
- **Density:** generous but not empty. Each section carries one idea and at most one action. A long reference page needs a persistent way to move around it: a sticky section list or a contents panel.
- **Disclosure:** scrolling is free, so a later section is not hidden. Use tabs for parallel versions of one thing, an expander for long reference detail under a summary, and a linked page for a subject of its own.
- **Shape and depth:** one idea held across the page (for example, small radii with a fine rule, or soft radii with one gentle shadow). Shaded hero bands, soft gradients and card shadows are welcome on a disciplined 2-hue palette (`decoratedShare <= 20%`); clutter on every surface is not. Never add unsolicited characters, avatars or mascots; budget illustration strictly and prefer plain initials or simple marks in lists.
- **Secondary pages:** before carrying an approved look to a second page, compare it beside the first and scale visual volume down for quieter tasks (lists, archives, settings).
- **Motion:** state changes on things a person touches, and at most one composed moment on the first screen.
- **Reading surfaces** (articles, documentation bodies): one text column of 60 to 75 characters at 18 to 20px, colour in the navigation, figures and callouts, nothing decorative behind text.
- **Watch for:** a centred headline over three equal cards; a first screen that is words and a gradient with no product in it; the same section template down the page; a different colour for every section for no reason; a near-colourless page that nobody would remember; a screenshot shrunk until nothing in it can be read; a first screen with three messages and four buttons.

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
- **First screen:** the shell, the work area for the screen's main task, and one primary action. A toolbar shows the controls used every day and puts the rest in an overflow menu. A side pane (inspector or detail) opens when something is selected and closes again.
- **Disclosure:** an inspector for the selected item, tabs inside a pane, an overflow menu at the end of a toolbar, a row menu for row actions, a command field for everything by name, a dialog or sheet for a task with its own steps, a settings screen for what is set once. Each trigger is labelled and stays in one place.
- **Numbers** (desktop, pointer), taken from the public design systems named in the README:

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

- **Components.** Use the standard ones, because people already know how to operate them: sidebar navigation in groups (two levels at most), tabs, breadcrumbs, a command or search field, a toolbar with groups, filter chips, sortable tables with sticky headers and row selection, master and detail panes, forms with labels above their fields, segmented controls, menus, dialogs and sheets, toasts, badges and status pills, a status bar. Every one in every state.
- **Density:** compact to comfortable. The work area holds the main task's object (the table, the board, the canvas, the form) at a readable size. Empty space separates groups; it is not a place to park more controls.
- **Colour.** At most **2 styling hue families** at rest (base/neutral plus one accent; tiny muted status indicators do not add loud hues). The shell and the work area read as different surfaces, and the frame may carry the product's colour (a coloured sidebar or top bar is an established choice). Inside the work area colour goes to what a person must find: the primary action, the selection, links, status. Keep status, category and secondary markers small and desaturated — never panel borders, headings or large solid fills — and keep body and tagline prose on calm neutrals. A category colour stays the same everywhere it appears.
- **Type:** one family is usually right, with fixed-width digits for figures (`font-variant-numeric: tabular-nums` on the elements that hold figures). Six sizes at most. Use condensed or display faces only on a few focal titles or figures per screen, never across every row or cell.
- **Shape and depth:** small radii (4 to 8px on controls, 8 to 12px on panels). Group by a surface step or by a 1px rule, one method per level. Shadows only under what floats (`decoratedShare <= 5%`). Default to plain initials or simple marks in dense lists — never add unsolicited avatars, characters or mascots.
- **Secondary screens:** compare every new screen beside the primary one and scale visual volume down for quieter tasks (lists, tables, settings).
- **Motion:** 100 to 200ms, on state changes only.
- **Flavours inside the system.** *Dashboard and admin:* lead with what needs a decision, then the table. *Consumer app:* roomier, larger targets, one main action per screen. *Commerce and booking:* the item and the price lead, and costs never appear late. *Ambient display:* a few very large figures readable across a room.
- **Watch for:** a marketing page layout with app content poured in; cards with large padding where a table belongs; a coloured header on every panel; every pane and panel open at once; a toolbar of fifteen equal buttons; a toolbar missing because it looked cleaner; a feature with no labelled way to reach it.

### Control-dense

**Use when** a work tool is operated, not read, and several figures and controls are needed in the same moment: a live dashboard, a monitoring or trading console, an editor, a pro or creative tool. People use it often and learn where things are.

- **Density means organised and reachable, not everything expanded.** The screen holds more than an ordinary application screen because its main task reads more at once. It does not hold everything the tool can do. Keep open the panels the main task reads together, and give every other panel a fixed, labelled place it opens from: a tab inside a panel, a collapsed header with a one-line summary, a drawer.
- **What does not apply:** a cap on outlined elements (bordered rows are how a dense panel is read). Run the audit with `{ type: 'control-dense' }`.
- **Focal point:** still one: what the person acts on now (the alarm, the order ticket, the canvas). It leads by position, size and colour, and the panels around it are quieter than it is.
- **Layout:** fixed regions, each a named panel with one job, in the same place on every visit. The screen remembers what each person opened.
- **Density:** rows 28 to 36px with a pointer and 44px on touch. Padding 4, 8, 12. A long list scrolls inside its panel; the frame stays put.
- **Type:** one family with fixed-width digits. 13 to 14px for data and controls, the figures people act on larger, nothing under the floor.
- **Quality comes from order:** three levels of emphasis and no more (what to act on, what informs the action, reference); one grid, with numbers right-aligned; one look for each kind of control, row and panel. Reference is the first thing to move behind a trigger.
- **Phone:** the panel the main task acts on, and its actions, are always in view. Every other panel is a tab or a sheet.
- **Watch for:** every panel expanded at once; a closed panel with no summary; type under the floor to fit more in (close a panel instead); a different padding, row height or border in every panel; icon-only controls with no label or tooltip.

## Web game

**Use when** people play or watch play: card, board, word and party games, story games, and the lobbies, menus and result screens around them.

**A game's look belongs to the game.** This skill does not supply a game style. The world, the materials, the art and the tone come from the product's own `DESIGN.md` and from the art it already has. Read those first and stay inside them. If there is no design file, write one from what the game already is, and show it to the owner before building. Do not reach for a genre costume: a cartoon or anime style, a children's-toy look, or the dark, gilded splash art of an action game are right only for a game that is one of those.

What holds for any game:

- **The play area comes first.** The table, board, story or stage is the largest thing on the screen and sits in the centre. The core is what the player needs this turn: the play area, their own pieces, whose turn it is, and the one primary action.
- **A small HUD** in fixed positions for what must be seen at a glance: turn, score, timers. The player's own things sit nearest the hand, opponents are condensed.
- **Everything else is in drawers and sheets, closed at rest:** the log, chat, history, the full score or character sheet, statistics, rules, settings. Each opens from a labelled control, shows a badge or its latest line when something changes, and closes again. Detail on one piece shows on hover, focus or tap. A play screen with many controls is still a play area with drawers, not a dashboard.
- **Premium means polish and depth, with restrained ornament.** The play area and the pieces get the craft: a real surface, one light direction, an edge and a contact shadow on things that can be picked up, and motion that shows cause and effect. Ornament (frames, crests, glow, particles) goes on a few focal elements, and marks rank or state. Every other panel, drawer, row and button is quiet: the same material with nothing added (mark the play area with `data-play-surface` so the audit judges ornament on chrome only at `<= 5%`, never penalising crafted play surfaces or pieces). Use display faces only on a few focal titles or figures, and never add unsolicited characters or mascots.
- **Two equal failures. Flat:** single-colour boxes and system type, which reads as a prototype. **Over-decorated:** a frame on every panel, texture on every surface, glow on many things, which reads as a theme and buries the play. To check, blur the screenshot: the play area and the thing to act on should be what still stands out.
- **Legibility holds.** Text sits on a plate, never straight on busy art, and passes contrast (verify text over gradients or art with a rendered pixel-contrast check against 4.5:1 normal / 3:1 large). Cards and pieces stay readable at their smallest size. Names, counts and whose turn it is read at a glance. A story game is also a reading product: 18 to 20px, 60 to 70 characters.
- **Motion answers input** within about 100ms and is strongest on state change, reward and danger. Under `prefers-reduced-motion`, keep the state change and drop the travel. No flashing between 3 and 50 times a second.
- **Colour:** at most **3 styling hue families** at rest (counting a low-saturation play surface with OKLCH chroma `<= 0.10` as 1; fixed-colour semantics such as card suits and content art do not count against the budget). Keep red, amber and green for what they mean in play, and give each player or side a colour paired with a shape or a mark.
- **Menus, lobbies and results** are screens with one main task each, in the game's own materials, not web forms. Compare them beside the play screen and scale visual volume down for quieter tasks like lobbies and settings.
- **Phone:** portrait is its own composition: the play area on top, the hand and actions in thumb reach, everything else as sheets.
- **Watch for:** a small board ringed by open panels; every statistic on screen at once; flat grey panels around a board; an ornate frame on every panel; glow on everything, so nothing is lit; art behind unprotected text; a look borrowed from a kind of game this one is not.
