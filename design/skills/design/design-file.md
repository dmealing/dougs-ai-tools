# The project design file: DESIGN.md

A project states its own design in one file, `DESIGN.md`, at the repository root. When the file exists the skill uses its values. The file is what keeps the tenth page looking like the first, and what keeps one product from looking like the next.

Write it once, when a product is designed or restyled. Change it when the design changes, in the same commit.

It is the written form of the plan that Anthropic's `frontend-design` skill asks for before building (colour, type, layout, principles), kept in the repository so the plan is made once and not re-invented on every task. The format is close to the [Google Labs `design.md`](https://github.com/google-labs-code/design.md) proposal, with the parts this skill needs added: the style system for each surface, a palette table a script can check, and the feature rules.

## What it decides and what it cannot

- **Decides:** the style system of each surface (website, web application, web game), where the colour lives, the palette, the action colour and its meaning, the fonts and sizes, density, shape, materials, imagery, motion, and the project's own "Never" list.
- **Cannot lower** the floors in the skill's section 7 (contrast, focus, target size, minimum text size). If a design file breaks one, the floor holds and the user is told.
- **Cannot remove a feature.** The file decides how a screen looks, not what it does. No density, shape or "Never" line in it is a reason to drop, merge or hide a control, stat or action on a screen that already exists. The feature inventory decides what is on the screen.
- **Should not flatten a game.** A "Never" list that bans texture, depth, gradients, glow or ornament on a game or entertainment surface produces a prototype. Ban specific misuses instead ("no glow on things that do not emit light", "no texture behind body text").
- **Should not default to white.** If the page is white or grey-white with one accent, the file says why that is right for this product.

## Format

Plain Markdown with these sections, in this order. Keep it to about a hundred and twenty lines; a design file nobody reads protects nothing.

| Section | What goes in it |
|---|---|
| `# Design: <product>` | One line saying which surfaces the file covers. |
| `## Surfaces and systems` | Each surface and its style system: website, web application or web game. Name every control-dense surface here: that tells the agent density is the goal there and which audit type to pass. |
| `## Personality` | Two or three sentences and three words. Say what it is and what it is not. For a game, the world: genre, materials, where the light comes from. |
| `## Palette` | Where the colour lives (tinted, banded or drenched), the family it started from, and the token table with a value for each theme. State which theme is the default and why. |
| `## Colour roles` | What the action colour means. What each band and extra accent is for. What status colours mean in this product. |
| `## Type` | The typefaces and what each is for. A table of sizes with the use of each. Line height and column width for reading text. |
| `## Layout and density` | Per surface: the layout grammar (the sections of a site, the shell regions of an application, the scene and HUD of a game), the focal point of each main screen, row heights and the spacing scale. Anything that sits behind a tap, each with the date the owner agreed to it. |
| `## Shape, depth and materials` | Corner radii per kind of element. How depth is made: surface steps, rules, shadows, or for a game the materials, the light direction and the ornament family. |
| `## Imagery and icons` | The one illustration or photographic style, the icon set, how the product itself is shown, and what is never shown. |
| `## Motion` | What moves, how fast, and the signature moment. For a game, the juice: what each kind of event does. |
| `## Never` | The project's own ban list: specific misuses, not whole techniques. |
| `## Brief block` | A quoted block that restates the above in a form ready to paste into a prompt. |

### The palette table

The tokens and their rules are in `palettes.md`, beside this file. The table has one row per token, the token in backticks, then one colour column per theme:

```markdown
| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `page` | `#F9F3DC` | `#0F1D12` | Page background |
```

The thirteen core tokens are required. `accent-2`, `accent-3` and `band-1` to `band-4` are optional, and each one used needs its `on-` partner. A product with one theme (some games) has one colour column.

Every pairing that puts text on a background must be computed, not judged by eye. `check-palette.js`, beside this file, does it: `node check-palette.js DESIGN.md`. It checks:

- `text` on `page`, `surface`, `raised` and `accent-soft`: 7 to 1 or better.
- `muted` and `accent-text` on `page`, `surface` and `raised`: 4.5 to 1 or better.
- `on-accent` on `accent`, and every other `on-` colour on its fill: 4.5 to 1 or better.
- `positive`, `notice` and `negative` on `page` and `surface`: 4.5 to 1 or better.
- `accent` against `page` and `surface`: 3 to 1 or better.
- The page is not pure white or pure black, and the text is not pure black or white.

It prints a note, without failing, when the page is white or grey-white and the palette has no bands.

In a light theme a bright accent often cannot pass as a button fill; use a darker shade of the same hue there. The accent keeps its meaning across themes, not its exact value.

## Example

A complete file for an invented product, a small online plant shop. The contrast figures in it were computed.

```markdown
# Design: the plant shop

Covers the shop, the checkout and the order pages.

## Surfaces and systems

- Home, plant pages, care guides: **website**.
- Basket, checkout, orders, account: **web application** (consumer flavour: roomy, one main action per screen).

## Personality

A neighbourhood plant shop with a knowledgeable owner: sunny, practical, quietly fond of plants. Not a lifestyle brand, not a garden-centre catalogue.

Three words: sunny, practical, fresh.

## Palette

Banded on the website, tinted in the checkout. Started from the Sorbet pastel family with the page moved toward butter and the ink toward leaf green. Light is the default: people browse and buy in daylight and photographs look best on a pale warm page.

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `page` | `#F9F3DC` | `#0F1D12` | Page background |
| `surface` | `#FEFCF7` | `#18291B` | Product cards, forms |
| `raised` | `#FFFEFC` | `#233627` | Menus, the basket drawer |
| `line` | `#D8D1B8` | `#384E3C` | Dividers, input borders |
| `text` | `#132416` | `#E8F1E9` | Body text and headings |
| `muted` | `#485B4B` | `#A8BEAC` | Secondary text, captions |
| `accent` | `#AE1A69` | `#FDA6C8` | Add to basket, checkout, focus ring |
| `accent-text` | `#A30660` | `#FEB0CE` | Links |
| `on-accent` | `#FFFAFC` | `#270B17` | Text on the accent |
| `accent-soft` | `#FFDBE8` | `#502A39` | The selected size or option |
| `positive` | `#086337` | `#80DBA2` | In stock, order confirmed |
| `notice` | `#7E4F04` | `#EFC876` | Low stock |
| `negative` | `#A92227` | `#FB9890` | Out of stock, payment failed |
| `accent-2` | `#FDC2A4` | `#FEC1A3` | Care-level tags |
| `on-accent-2` | `#132416` | `#241005` | Text on them |
| `accent-3` | `#73D8F0` | `#70D5ED` | Light-level tags |
| `on-accent-3` | `#132416` | `#001A20` | Text on them |
| `band-1` | `#FFDFCF` | `#4D2713` | The home band and the footer |
| `on-band-1` | `#132416` | `#E8F1E9` | Text on it |
| `band-2` | `#FBF1AE` | `#3B3302` | The care-guide band |
| `on-band-2` | `#132416` | `#E8F1E9` | Text on it |
| `band-3` | `#E7DCFF` | `#382A4F` | The gift band |
| `on-band-3` | `#132416` | `#E8F1E9` | Text on it |
| `band-4` | `#C5EFF9` | `#023A44` | The delivery band |
| `on-band-4` | `#132416` | `#E8F1E9` | Text on it |

Contrast: text on surface 15.9 to 1 light and 13.3 to 1 dark; muted on surface 7.1 and 7.7; text on the accent 6.5 and 10.0.

## Colour roles

Berry is the action colour and means "buy": the add-to-basket and checkout buttons, the selected option and the focus ring. Green is kept for stock status, which is why the action colour is not green and no band is green. Each band belongs to one kind of section (peach for home, butter for care, lilac for gifts, sky for delivery) and keeps that job on every page. Prices are plain text in a heavy weight.

## Type

A rounded grotesque with fixed-width digits for everything, weights 400, 600 and 800.

| Size | Use |
|---|---|
| 13px | Captions, legal text |
| 16px | Body, buttons, form inputs |
| 18px | Product descriptions |
| 22px | Product names, prices |
| 32px | Section headings |
| 56px | The home headline |
| 84px | The plant name on its own page, desktop only |

Descriptions: line height 1.6, column of 65 characters.

## Layout and density

Website: the home page opens on a peach band with one photograph of a real plant in a real room at full height, the headline set large across it on a plate, and the berry button. Below it the bands alternate: a care-guide band with a wide figure, the plant grid on the page colour, a gift band split in two. Plant page focal point: the photograph, then name, price and the berry button.

Checkout: one column, guest by default, eight fields, the order summary in a tinted side pane that stays in view. The full price including delivery shows before checkout.

Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96. Sections 96px apart on desktop, 56px on a phone.

## Shape, depth and materials

20px corners on photographs and bands that are inset, 12px on cards, 999px on buttons and tags. Depth from the bands and from one soft, warm shadow under the basket drawer and menus. No outlines except inputs and focus.

## Imagery and icons

Photographs of the actual plants in natural light, one consistent crop. No stock photographs, no illustrations. One outline icon set at 1.5px stroke for basket, search and menu.

## Motion

The basket drawer slides in over 200ms. A leaf-shaped check mark draws itself when an order is placed. Nothing else moves.

## Never

Green as the action colour or as a band. Sale banners in red. Countdown timers. Stock photographs. Text straight on a photograph without a plate. Costs that first appear at checkout. A white page.

## Brief block

> **Load first.** Anthropic's `frontend-design` skill, then the design skill.
> **What it is.** A small online plant shop. People browse on a phone and buy one or two plants. Home and plant pages are a website; basket and checkout are an application.
> **Feel.** Sunny, practical, fresh. A neighbourhood shop, not a lifestyle brand.
> **Focal point.** The plant's photograph and the berry button.
> **Colours, and no others.** Light: page `#F9F3DC`, surface `#FEFCF7`, raised `#FFFEFC`, line `#D8D1B8`, text `#132416`, muted `#485B4B`, accent `#AE1A69` with `#FFFAFC` on it, soft `#FFDBE8`, positive `#086337`, notice `#7E4F04`, negative `#A92227`; tags `#FDC2A4` and `#73D8F0`; bands peach `#FFDFCF`, butter `#FBF1AE`, lilac `#E7DCFF`, sky `#C5EFF9`, all with text `#132416`. Dark: the dark column of the palette table in `DESIGN.md`.
> **Where colour lives.** Banded: each kind of section has its own band, edge to edge. The page is never white.
> **Type.** One rounded grotesque, weights 400, 600 and 800, fixed-width digits. Sizes 13, 16, 18, 22, 32, 56 and 84px and no others.
> **Shape.** 20px on photographs, 12px on cards, pills for buttons and tags. No outlines except inputs and focus.
> **Never.** Green as the action colour, red sale banners, timers, stock photographs, text straight on photographs, late costs, a white page.
> **Process.** Inventory every existing screen first and account for every row; plan; build; render at 1440 by 900 and 390 by 844 in both themes; look; measure with the audit; report the inventory, the numbers and any rule bent.
```
