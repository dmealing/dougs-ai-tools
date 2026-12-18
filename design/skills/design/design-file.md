# The project design file: DESIGN.md

A project states its own design in one file, `DESIGN.md`, at the repository root. When the file exists the skill uses its values and ignores the application-type biases. The file is what keeps the tenth page looking like the first.

Write it once, when a product is designed or restyled. Change it when the design changes, in the same commit.

## What it overrides

- **Overrides:** which theme is the default, the palette, the accent and its meaning, the fonts and sizes, density, shape, imagery, motion, and the application-type bias as a whole.
- **Adds to:** the list of defaults to avoid. A project's own "Never" list is applied on top of the skill's.
- **Cannot lower:** the floors in the skill's section 2.7 (contrast, focus, target size, minimum text size). If a design file breaks one, the floor holds and the user is told.
- **Cannot remove a feature.** The file decides how a screen looks, not what it does. No density, shape or "Never" line in it is a reason to drop, merge or hide a control, stat or action on a screen that already exists. The feature inventory (the skill's section 1.4) decides what is on the screen.
- **May allow by name** something on the skill's list of defaults to avoid, when it is a real choice for this product: a book-like product may ask for thin rules, a product with real sequence may number its steps.

## Format

Plain Markdown with these sections, in this order. Keep it to about a hundred lines; a design file nobody reads protects nothing.

| Section | What goes in it |
|---|---|
| `# Design: <product>` | One line saying which surfaces the file covers. |
| `## Application type` | What the product is and which type biases apply to which surface. Name every control-dense surface here: that is what tells the agent that density is the goal there and that the audit runs with `{ type: 'control-dense' }`. |
| `## Personality` | Two or three sentences and three words. Say what it is and what it is not. |
| `## Palette` | A table of the thirteen tokens with a value for the default theme and a value for the other, then any signature surface. State which theme is the default and why. |
| `## Accent` | The accent colour and the one thing it means. What status colours mean in this product. |
| `## Type` | One or two families and what each is for. A table of at most six sizes with the use of each. Line height and column width for reading text. |
| `## Density and layout` | How full a screen is. The focal point of each main screen. Row heights and the spacing scale. For a control-dense surface, the panels and what each one holds. Anything that sits behind a tap, each with the date the owner agreed to it. |
| `## Shape` | Corner radii per kind of element. Where outlines and shadows are allowed. For a control-dense surface, which level is grouped by a surface step and which by a rule. |
| `## Imagery and icons` | The one illustration or photographic style, the icon set, and what is never shown. |
| `## Motion` | What moves, how fast, and the one signature moment if there is one. |
| `## Never` | The project's own ban list. |
| `## Brief block` | A quoted block that restates the above in a form ready to paste into a prompt. |

### The palette tokens

| Token | Use |
|---|---|
| `page` | Page background |
| `surface` | Cards, panels, rows: where content sits |
| `raised` | Menus, dialogs, the selected or hovered row |
| `line` | Dividers and input borders |
| `text` | Body text and headings |
| `muted` | Secondary text and captions |
| `accent` | The one accent: primary button fill, selected marker, focus ring |
| `accent-text` | The accent adjusted to pass contrast as text: links, small labels |
| `on-accent` | Text and icons on an accent fill |
| `accent-soft` | Selected or highlighted background (the accent mixed into `surface` at about 15%) |
| `positive` | Status: success, gain |
| `notice` | Status: warning, needs attention |
| `negative` | Status: error, danger, loss |

Every pairing that puts text on a background must be computed, not judged by eye. `check-palette.js`, beside this file, does it: `node check-palette.js DESIGN.md`. It checks:

- The `page` colour of each theme: L* 10 to 16 for a dark page, 93 to 98 for a light page.
- `text` on `page`, `surface`, `raised` and `accent-soft`: 7 to 1 or better.
- `muted` and `accent-text` on `page`, `surface` and `raised`: 4.5 to 1 or better.
- `on-accent` on `accent`: 4.5 to 1 or better.
- `positive`, `notice` and `negative` on `page` and `surface`: 4.5 to 1 or better.
- `accent` against `page` and `surface`: 3 to 1 or better.

In a light theme a bright accent often cannot pass as a button fill; use a darker shade of the same hue there. The accent keeps its meaning across themes, not its exact value.

## Example

A complete file for an invented product, a small online plant shop. The contrast figures in it were computed.

```markdown
# Design: the plant shop

Covers the shop, the checkout and the order pages.

## Application type

A small online shop selling house plants. Type bias: commerce and booking, with marketing site for the home page.

## Personality

A neighbourhood plant shop with a knowledgeable owner: calm, practical, quietly fond of plants. Not a lifestyle brand, not a garden-centre catalogue.

Three words: calm, practical, fresh.

## Palette

Light is the default: people browse and buy in daylight and photographs look best on a pale page.

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `page` | `#F5F4EF` | `#1C1D1A` | Page background |
| `surface` | `#FFFFFF` | `#262724` | Product cards, forms |
| `raised` | `#FFFFFF` | `#31322E` | Menus, the basket drawer |
| `line` | `#D9D6CB` | `#42433E` | Dividers, input borders |
| `text` | `#1C1F1A` | `#EFEEE8` | Body text and headings |
| `muted` | `#5A5F55` | `#B0B1A8` | Secondary text, captions |
| `accent` | `#8A2F5B` | `#E79BC0` | Add to basket, checkout, focus ring |
| `accent-text` | `#8A2F5B` | `#EBA8C8` | Links |
| `on-accent` | `#FFFFFF` | `#2B0F1E` | Text on the accent |
| `accent-soft` | `#ECDEE5` | `#453A3D` | The selected size or option |
| `positive` | `#2F6B3F` | `#93CDA3` | In stock, order confirmed |
| `notice` | `#8A5A06` | `#E2C078` | Low stock |
| `negative` | `#A93A22` | `#F0907A` | Out of stock, payment failed |

Contrast: text on surface 16.7 to 1 light and 12.9 to 1 dark; muted on surface 6.6 and 6.9; text on the accent 8.0 and 8.3.

## Accent

Berry. It means "buy": the add-to-basket and checkout buttons and nothing else. Green is kept for stock status, which is why the accent is not green. Prices are plain text in a heavy weight.

## Type

One family, a humanist sans with fixed-width digits, in weights 400 and 600.

| Size | Use |
|---|---|
| 13px | Captions, legal text |
| 16px | Body, buttons, form inputs |
| 18px | Product descriptions |
| 22px | Product names, prices |
| 30px | Section headings |
| 44px | The home headline |

Descriptions: line height 1.6, column of 65 characters.

## Density and layout

Comfortable. Home: one photograph of a real plant in a real room, one sentence, one button. Product page focal point: the photograph, then name, price and the berry button. The full price including delivery shows before checkout. Checkout is one column, guest by default, eight fields.

Spacing: 8, 12, 16, 24, 32, 48, 64, 96.

## Shape

8px corners on cards and photographs, 6px on buttons and inputs. No outlines except inputs and focus. One soft shadow under the basket drawer.

## Imagery and icons

Photographs of the actual plants in natural light, one consistent crop. No stock photographs, no illustrations. One outline icon set at 1.5px stroke for basket, search and menu.

## Motion

The basket drawer slides in over 200ms. A check mark confirms an order. Nothing else moves.

## Never

Green as the accent. A second accent. Sale banners in red. Countdown timers. Stock photographs. Text over photographs. Costs that first appear at checkout.

## Brief block

> **What it is.** A small online plant shop. People browse on a phone and buy one or two plants.
> **Feel.** Calm, practical, fresh. A neighbourhood shop, not a lifestyle brand.
> **Focal point.** The plant's photograph and the berry button.
> **Colours, and no others.** Light: page `#F5F4EF`, surface `#FFFFFF`, line `#D9D6CB`, text `#1C1F1A`, muted `#5A5F55`, accent `#8A2F5B` with `#FFFFFF` on it, soft `#ECDEE5`, positive `#2F6B3F`, notice `#8A5A06`, negative `#A93A22`. Dark: page `#1C1D1A`, surface `#262724`, raised `#31322E`, line `#42433E`, text `#EFEEE8`, muted `#B0B1A8`, accent `#E79BC0` with `#2B0F1E` on it, soft `#453A3D`, positive `#93CDA3`, notice `#E2C078`, negative `#F0907A`.
> **Type.** One humanist sans, weights 400 and 600, fixed-width digits. Sizes 13, 16, 18, 22, 30, 44px and no others.
> **Shape.** 8px corners on cards, 6px on controls. No outlines except inputs and focus.
> **Never.** Green as the accent, a second accent, red sale banners, timers, stock photographs, text over photographs, late costs.
> **Process.** Inventory every existing screen first and account for every row; token plan; build; render at 1440 by 900 and 390 by 844 in both themes; look; measure with the audit; report the inventory, the numbers and any rule bent.
```
