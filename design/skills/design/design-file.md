# The project design file: DESIGN.md

A project states its own design in one file, `DESIGN.md`, at the repository root. When the file exists the skill uses its values. The file is what keeps the tenth page looking like the first, and what makes one product look like itself and not like the next one.

Write it once, when a product is designed or restyled. Change it when the design changes, in the same commit.

It is the written form of the plan that Anthropic's `frontend-design` skill asks for before building (colour, type, layout, principles), kept in the repository so the plan is made once and not re-invented on every task. The format is close to the [Google Labs `design.md`](https://github.com/google-labs-code/design.md) proposal, with the parts this skill needs added: the style system for each surface, each screen's main task and what opens from where, and a palette table a script can check.

## What it decides and what it cannot

- **Decides:** the style system of each surface (website, web application, web game), the device classes it supports, the main task of each main screen, what is always visible on it and where everything else opens, the palette and what each colour means, the fonts and sizes, density, shape, materials, imagery, motion, explicit keepers (what gives the design warmth and depth) and rejections on both walls (too loud and too flat).
- **Sets the look:** the palette, theme, type, materials and mood. The skill has no default look and follows the file. A file at the far end of a quality rule is followed and flagged once.
- **Cannot lower** the floors in the skill's section 8 (contrast, focus, target size, minimum text size). If a design file breaks one, the floor holds and the user is told.
- **Cannot make a feature unreachable.** The file decides how a screen looks and where each feature is reached, not what the product does.
- **Must guard both walls.** Name what makes the product fail on the *too loud / multi-hue / busy* side AND on the *too flat / stripped* side, alongside explicit **keepers** (such as shaded surfaces, card elevation or palette warmth) so later edits neither escalate clutter nor flatten away craft. Name the core that is always visible and where the rest opens; name the few elements that carry ornament; name each colour's job and where it goes.

## Format

Plain Markdown with these sections, in this order. Keep it to about a hundred lines; a design file nobody reads protects nothing.

| Section | What goes in it |
|---|---|
| `# Design: <product>` | One line saying which surfaces the file covers. |
| `## Surfaces and systems` | Each surface and its style system: website, web application or web game. Name every control-dense work screen: that tells the agent which audit type to pass. Name the device classes supported, if not all. |
| `## Personality` | Two or three sentences and three words. Say what it is and what it is not. For a game, the world: genre, materials, where the light comes from, and the kind of game it is not. |
| `## Palette` | The colours and where they came from, and the token table with a value for each theme. State which theme is the default. |
| `## Colour roles` | What each colour means and where it appears. What status colours mean in this product. |
| `## Type` | The typefaces and what each is for. A table of sizes with the use of each. Line height and column width for reading text. |
| `## Layout and density` | Per surface: the layout grammar (the sections of a site, the shell regions of an application, the play area and HUD of a game), row heights and the spacing scale. Per main screen: the main task in one line, the core that is always visible, and where everything else opens, by the name of its trigger. What changes per device class. |
| `## Shape, depth and materials` | Corner radii per kind of element. How depth is made: surface steps, rules, shadows. For a game: the materials, the light direction, the few focal elements that carry ornament, and how a quiet surface is made. |
| `## Imagery and icons` | The one illustration or photographic style, the icon set, how the product itself is shown, and what is never shown (never add unsolicited characters, avatars or mascots). |
| `## Motion` | What moves and how fast. For a game: what each kind of event does. |
| `## Keepers and never` | Two-sided guardrails: **Keep** (specific craft choices to preserve — shaded surfaces, card elevation, palette warmth), **Never (too loud / busy)** (multi-hue clutter, repeated display type, unsolicited mascots) and **Never (too flat / stripped)** (stripping shading, depth or warmth to sterile wireframe boxes). |
| `## Brief block` | A quoted block that restates the above in a form ready to paste into a prompt. |

### The palette table

The tokens and their rules are in `palettes.md`, beside this file. The table has one row per token, the token in backticks, then one colour column per theme:

```markdown
| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `page` | `#F6F2EA` | `#211E17` | Page background |
```

The thirteen core tokens are required. `band-1` (a colour field) and any further colour such as `accent-2` are optional, and each one used needs its `on-` partner. A product with one theme (some games) has one colour column.

Every pairing that puts text on a background must be computed, not judged by eye. `check-palette.js`, beside this file, does it: `node check-palette.js DESIGN.md`. It checks:

- `text` on `page`, `surface`, `raised` and `accent-soft`: 7 to 1 or better.
- `muted` and `accent-text` on `page`, `surface` and `raised`: 4.5 to 1 or better.
- `on-accent` on `accent`, and every other `on-` colour on its fill: 4.5 to 1 or better.
- `positive`, `notice` and `negative` on `page` and `surface`: 4.5 to 1 or better.
- `accent` against `page` and `surface`: 3 to 1 or better.

It checks contrast only. Which colours a product uses is the product's choice.

In a light theme a bright brand colour often cannot pass as a button fill; use a darker shade of the same hue there. The colour keeps its meaning across themes, not its exact value.

## Example

A complete file for an invented product, a small online plant shop. It shows the shape of a design file and how specific one should be. It is not a look to copy: every value in it comes from its subject, and another product's values come from its own. The contrast figures in it were computed.

```markdown
# Design: the plant shop

Covers the shop, the checkout and the order pages.

## Surfaces and systems

- Home, plant pages, care guides: **website**.
- Basket, checkout, orders, account: **web application** (consumer flavour: roomy, one main action per screen).
- All seven device classes; most visits are on a phone.

## Personality

A neighbourhood plant shop with a knowledgeable owner: practical, warm, quietly fond of plants. Not a lifestyle brand, not a garden-centre catalogue.

Three words: practical, warm, fresh.

## Palette

The brand colour is terracotta, from the pots every plant is sold in. Started from the neutral family with the page moved toward warm paper. Light is the default: people browse and buy in daylight and photographs look best on a pale warm page.

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `page` | `#F6F2EA` | `#211E17` | Page background |
| `surface` | `#FDFBF7` | `#2B2720` | Product cards, forms |
| `raised` | `#FEFEFC` | `#36322B` | Menus, the basket drawer |
| `line` | `#DFD8CB` | `#4F4A40` | Dividers, input borders |
| `text` | `#241F14` | `#EEEBE5` | Body text and headings |
| `muted` | `#605A4E` | `#B9B4A8` | Secondary text, captions |
| `accent` | `#9A4729` | `#F99C7C` | Add to basket, checkout, selection, focus ring |
| `accent-text` | `#913E20` | `#FEA88A` | Links |
| `on-accent` | `#FFF8F6` | `#250F07` | Text on the accent |
| `accent-soft` | `#FFE3D9` | `#553327` | The selected size or option |
| `positive` | `#086337` | `#80DBA2` | In stock, order confirmed |
| `notice` | `#7E4F04` | `#EFC876` | Low stock |
| `negative` | `#A92227` | `#FB9890` | Out of stock, payment failed |
| `band-1` | `#4B1F0F` | `#51281A` | The header strip on the home page, and the footer |
| `on-band-1` | `#FBF1ED` | `#F5ECE9` | Text on it |

Contrast: text on surface 15.9 to 1 light and 12.5 to 1 dark; muted on surface 6.6 and 7.2; text on the accent 6.1 and 8.8.

## Colour roles

Terracotta means "buy": the add-to-basket and checkout buttons, links, the selected option and the focus ring. As a field it appears on the home header strip and on the footer, never both in view. Everything else is the warm neutral, and the colour on a page comes from the photographs. Green is kept for stock status, which is why the brand colour is not green.

## Type

One humanist sans with fixed-width digits for everything, weights 400, 600 and 700.

| Size | Use |
|---|---|
| 13px | Captions, legal text |
| 16px | Body, buttons, form inputs |
| 18px | Product descriptions |
| 22px | Product names, prices |
| 32px | Section headings |
| 52px | The home headline and the plant name on its own page |

Descriptions: line height 1.6, column of 65 characters.

## Layout and density

Home. Main task: find a plant. Always visible: one photograph of a real plant in a real room, the headline, the search and the terracotta button. Below it: the plant grid, then one care-guide section with a wide figure.

Plant page. Main task: decide on this plant and add it to the basket. Always visible: the photograph, name, price, size option and the terracotta button. One click: care, delivery and returns, as three tabs under the description. Hover or menu: what a care-level tag means.

Checkout. Main task: pay. Always visible: one column, guest by default, eight fields, and the order summary with the full price including delivery. One click: a gift note and a discount code, each behind its own labelled link. The basket is a drawer on every page.

By device class: on a phone the order summary folds to one line above the pay button, and the plant grid is two across. On a desktop and larger the grid shows more plants per row and the basket drawer stays open beside the grid; the text column does not widen.

Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96. Sections 96px apart on a desktop, 56px on a phone.

## Shape, depth and materials

12px corners on photographs and cards, 8px on buttons and inputs. Depth from the step between page and surface, and one soft shadow under the basket drawer and menus. A fine rule on inputs.

## Imagery and icons

Photographs of the actual plants in natural light, one consistent crop. No stock photographs, no illustrations. One outline icon set at 1.5px stroke for basket, search and menu.

## Motion

The basket drawer slides in over 200ms. A check mark draws itself when an order is placed. Nothing else moves.

## Keepers and never

- **Keep:** the warm paper page (`#F6F2EA`), the terracotta header strip and footer band, soft shadows under floating drawers and menus, and real daylight plant photography.
- **Never (too loud / busy):** green as a second brand colour, red sale banners, countdown timers, unsolicited characters or mascots, text straight on a photograph without a plate, costs that first appear at checkout.
- **Never (too flat / stripped):** pure stark white with zero page warmth, removing the terracotta band or drawer elevation, or collapsing card spacing into bare wireframe rows.

## Brief block

> **Load first.** Anthropic's `frontend-design` skill, then the design skill.
> **What it is.** A small online plant shop. People browse on a phone and buy one or two plants. Home and plant pages are a website; basket and checkout are an application.
> **Feel.** Practical, warm, fresh. A neighbourhood shop, not a lifestyle brand.
> **Main task.** Plant page: decide and add to basket; the photograph and the terracotta button lead, and care, delivery and returns are tabs. Checkout: pay; gift note and discount code open from their own links.
> **Colours, and no others.** Light: page `#F6F2EA`, surface `#FDFBF7`, raised `#FEFEFC`, line `#DFD8CB`, text `#241F14`, muted `#605A4E`, accent `#9A4729` with `#FFF8F6` on it, links `#913E20`, soft `#FFE3D9`, positive `#086337`, notice `#7E4F04`, negative `#A92227`, brand field `#4B1F0F` with `#FBF1ED` on it. Dark: the dark column of the palette table in `DESIGN.md`.
> **Where the brand colour goes.** Buttons, links, selection, focus, the home header strip and the footer. Nowhere else.
> **Type.** One humanist sans, weights 400, 600 and 700, fixed-width digits. Sizes 13, 16, 18, 22, 32 and 52px and no others.
> **Shape.** 12px on photographs and cards, 8px on buttons and inputs.
> **Keepers and never.** Keep warm paper page, terracotta header/footer bands and soft drawer elevation. Never (too loud): green as brand colour, red sale banners, timers, unsolicited mascots, stock photos, unprotected text on photos, late costs. Never (too flat): stark unshaded wireframe boxes or stripping palette warmth.
> **Process.** Name each screen's main task and inventory every existing screen first, keeping every row reachable; plan; build; render each device class in both themes; look and compare on both walls (too loud and too flat); measure with the audit; report the inventory, the numbers and any audit overage as an open decision for the owner.
```
