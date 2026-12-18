# Palette families

Read this when a project has no `DESIGN.md`, or when its palette is being chosen or replaced. It holds ten complete palettes in three families, each with a light and a dark value for every token and each checked for contrast. Take one, move its hue to fit the subject, and write the result into `DESIGN.md`.

These are starting points for a product with no decided palette, to re-hue for its subject; a product's `DESIGN.md` overrides them. Each has the same structure: **a page that is not stark white or black, and one brand colour.** The families differ in how much tint the page carries and in which theme leads. None of them is a set of several colours.

## Choose in this order

1. **The brand colour.** One hue, taken from the subject: its existing mark, its materials, its place. If the product already has a colour, that is the one. Avoid the hue you used last unless the subject asks for it.
2. **The family.** Neutral unless there is a reason: pastel when the product should feel soft, dark when it is used in the dark.
3. **Move the hue.** Start from the nearest palette, keep the lightness and chroma of each token, change the hue angle, and run the check again.

## The tokens

| Token | Use |
|---|---|
| `page` | Page background. A soft neutral with a faint tint: not pure white, not black |
| `surface` | Cards, panels, rows: where content sits, a step lighter than the page |
| `raised` | Menus, dialogs, the selected or hovered row |
| `line` | Dividers and input borders |
| `text` | Body text and headings on `page`, `surface` and `raised` |
| `muted` | Secondary text on `page`, `surface` and `raised` only |
| `accent` | The brand colour as a fill: primary button, selection, focus ring |
| `accent-text` | The brand colour adjusted to pass contrast as text: links |
| `on-accent` | Text and icons on an accent fill |
| `accent-soft` | Selected or highlighted background: the brand colour as a pale tint |
| `positive`, `notice`, `negative` | Status only, always with a word or an icon |
| `band-1`, `on-band-1` | The brand field and its text: the brand colour as one large area. Optional |

How the colour is used:

- **The brand colour appears in a few fixed places:** the primary action, links, the selected item, the focus ring, and at most one brand field in view at a time (a header, a hero, a sidebar or a footer). If a screenshot is mostly brand colour, it is too much.
- **Neutrals carry everything else.** Sections are set apart by the step between `page` and `surface`, by a rule, or by space, not by a new hue.
- **A further colour has to carry meaning:** status, a category the person filters by, a series in a chart, a player or a team. Add it as `accent-2` with `on-accent-2` (the check covers any such pair), keep it the same everywhere, and never use it to decorate. A hue per section or per panel is the rainbow this file exists to prevent.
- **Text on a fill uses that fill's `on-` colour.** `muted` is not checked against the brand field.
- **Custom properties only.** Define every token on `:root` with both values (`light-dark()`), and use no raw colour in a component.

Check any table in this format with `node check-palette.js <file>`, or one palette from this file with `node check-palette.js palettes.md "Cobalt"`.

## Making your own

Work in OKLCH: lightness and chroma stay put while the hue moves, which is what lets a palette be re-hued safely. The numbers the palettes below were built from:

| Part | Lightness | Chroma |
|---|---|---|
| Light page | 0.955 to 0.965 | 0.007 to 0.012; 0.022 to 0.025 for a pastel page |
| Light surface | 0.988 | under 0.01 |
| Ink | 0.24 | 0.02, in the page's hue |
| Brand colour as a fill, light theme | 0.45 to 0.52 | 0.09 to 0.17 |
| Brand field | 0.3 | 0.05 to 0.085 |
| Dark page | 0.235, each surface step about 0.04 lighter | 0.01 to 0.018 |
| Brand colour, dark theme | 0.78 | 0.09 to 0.13 |

Other well-made public palettes to study or borrow from, each under its own licence: [Radix Colors](https://www.radix-ui.com/colors) (a job for every step of a twelve-step scale), the neutral and brand scales of [Ant Design](https://ant.design/docs/spec/colors) and [Primer](https://primer.style), [Catppuccin](https://github.com/catppuccin/palette) and [Rosé Pine](https://rosepinetheme.com/palette/) for pastel and dark sets. Whatever the source, put the values in the token table and run the check: most published palettes were not built for body text on every surface.

## Neutral systems

The usual start. A soft light neutral page with a faint tint of the brand hue, near-white surfaces, dark ink, and one brand colour that passes contrast as a button and as a link. The dark partner is deep slate in the same hue, not black.

### Cobalt

Cool grey with a cobalt blue. Suits tools, data and reference products, and anything where blue links are expected.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#EFF3F8` | `#1A1E25` | Page background |
| `surface` | `#FAFBFD` | `#23282F` | Cards, panels, rows |
| `raised` | `#FDFEFF` | `#2E333A` | Menus, dialogs, selected or hovered row |
| `line` | `#D3DAE3` | `#444B54` | Dividers, input borders |
| `text` | `#192029` | `#E8EBF1` | Body text and headings |
| `muted` | `#535C66` | `#ADB5C0` | Secondary text |
| `accent` | `#145EC1` | `#8AB9FE` | Primary action fill, selection, focus ring |
| `accent-text` | `#0555B7` | `#9BC3FE` | The brand colour as text: links |
| `on-accent` | `#F7FAFF` | `#0A1628` | Text on the accent |
| `accent-soft` | `#DEEBFE` | `#293E5C` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#0F2D57` | `#1D3559` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#EFF4FC` | `#EAEFF5` | Text on the brand field |

### Teal

Blue-grey with a deep teal. Suits health, operations and home products: calm, and not another blue.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#EDF4F5` | `#162022` | Page background |
| `surface` | `#F9FCFC` | `#202A2B` | Cards, panels, rows |
| `raised` | `#FDFEFE` | `#2B3537` | Menus, dialogs, selected or hovered row |
| `line` | `#CFDCDE` | `#404D4F` | Dividers, input borders |
| `text` | `#142224` | `#E5EDEE` | Body text and headings |
| `muted` | `#4E5E61` | `#A8B8BB` | Secondary text |
| `accent` | `#107175` | `#6AC9CE` | Primary action fill, selection, focus ring |
| `accent-text` | `#0B686C` | `#74D3D8` | The brand colour as text: links |
| `on-accent` | `#F4FCFC` | `#001B1C` | Text on the accent |
| `accent-soft` | `#D4F0F1` | `#214445` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#003538` | `#0D3D3F` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#EBF6F7` | `#E7F1F1` | Text on the brand field |

### Forest

Green-grey with a forest green. Suits money, growth and outdoor subjects. Keep the brand green and the `positive` status apart: status always carries a word or an icon.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#EFF4F0` | `#1A201B` | Page background |
| `surface` | `#FAFCFA` | `#232A24` | Cards, panels, rows |
| `raised` | `#FDFEFD` | `#2E352F` | Menus, dialogs, selected or hovered row |
| `line` | `#D3DCD4` | `#444D46` | Dividers, input borders |
| `text` | `#19221A` | `#E8EDE8` | Body text and headings |
| `muted` | `#535E55` | `#ADB8AE` | Secondary text |
| `accent` | `#2A7449` | `#82CB9B` | Primary action fill, selection, focus ring |
| `accent-text` | `#1F6B41` | `#8BD4A5` | The brand colour as text: links |
| `on-accent` | `#F6FCF8` | `#051B0E` | Text on the accent |
| `accent-soft` | `#D9F1E0` | `#294433` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#0F3620` | `#1B3E29` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#EDF6F0` | `#EAF1EB` | Text on the brand field |

### Plum

Warm grey with a muted plum. Suits creative and developer products that want some warmth. A little of it goes a long way.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#F4F1F6` | `#201C23` | Page background |
| `surface` | `#FCFBFC` | `#2A262D` | Cards, panels, rows |
| `raised` | `#FEFDFE` | `#353138` | Menus, dialogs, selected or hovered row |
| `line` | `#DCD7E0` | `#4D4851` | Dividers, input borders |
| `text` | `#221D26` | `#EDEAEF` | Body text and headings |
| `muted` | `#5E5863` | `#B8B1BD` | Secondary text |
| `accent` | `#7B4E8E` | `#D2A2E8` | Primary action fill, selection, focus ring |
| `accent-text` | `#724685` | `#DCABF2` | The brand colour as text: links |
| `on-accent` | `#FCF9FE` | `#1D1022` | Text on the accent |
| `accent-soft` | `#F3E3FB` | `#47354F` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#3A2344` | `#412B4B` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#F7F1F9` | `#F1EDF3` | Text on the brand field |

### Brick

Warm paper with a brick red. Suits editorial, publishing, food and history. Keep the brand red and the `negative` status apart in the same way as Forest.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#F7F1ED` | `#231D18` | Page background |
| `surface` | `#FDFBF9` | `#2D2621` | Cards, panels, rows |
| `raised` | `#FFFDFD` | `#38312C` | Menus, dialogs, selected or hovered row |
| `line` | `#E1D7D0` | `#514841` | Dividers, input borders |
| `text` | `#261D16` | `#EFEAE6` | Body text and headings |
| `muted` | `#645850` | `#BDB2A9` | Secondary text |
| `accent` | `#A43D2B` | `#FC9985` | Primary action fill, selection, focus ring |
| `accent-text` | `#9A3322` | `#FDA896` | The brand colour as text: links |
| `on-accent` | `#FFF8F7` | `#250E0A` | Text on the accent |
| `accent-soft` | `#FFE2DC` | `#583129` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#501910` | `#54261E` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#FBF1EE` | `#F5ECEA` | Text on the brand field |

## Pastel systems

The same structure with a page that carries a clear pastel tint. One hue: the page, the soft fills and the brand colour are the same colour at different strengths, not a set of different pastels. Right when the product should feel soft and approachable; an option, never the default.

### Sage

A pale sage page with a deep green. Suits calm work tools, wellbeing, family and community products.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#E5F5E8` | `#1A201B` | Page background |
| `surface` | `#F7FDF8` | `#232A24` | Cards, panels, rows |
| `raised` | `#FCFFFC` | `#2E352F` | Menus, dialogs, selected or hovered row |
| `line` | `#CAE0CD` | `#444D46` | Dividers, input borders |
| `text` | `#19221A` | `#E8EDE8` | Body text and headings |
| `muted` | `#535E55` | `#ADB8AE` | Secondary text |
| `accent` | `#307252` | `#86C9A5` | Primary action fill, selection, focus ring |
| `accent-text` | `#27694A` | `#90D2AE` | The brand colour as text: links |
| `on-accent` | `#F6FCF8` | `#031B10` | Text on the accent |
| `accent-soft` | `#DAF0E3` | `#2B4336` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#133625` | `#1E3D2D` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#EDF6F1` | `#E9F1EC` | Text on the brand field |

### Sky

A pale sky page with a clear blue. Suits education, reference and travel.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#E3F3FD` | `#181F24` | Page background |
| `surface` | `#F7FCFF` | `#21292E` | Cards, panels, rows |
| `raised` | `#FCFEFF` | `#2C3439` | Menus, dialogs, selected or hovered row |
| `line` | `#C5DDEC` | `#424C52` | Dividers, input borders |
| `text` | `#162127` | `#E6ECF0` | Body text and headings |
| `muted` | `#505D65` | `#AAB6BE` | Secondary text |
| `accent` | `#0668A4` | `#73BFFD` | Primary action fill, selection, focus ring |
| `accent-text` | `#025F98` | `#89C8FD` | The brand colour as text: links |
| `on-accent` | `#F6FBFF` | `#051827` | Text on the accent |
| `accent-soft` | `#D8EDFF` | `#20405A` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#013050` | `#0F3857` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#EDF5FB` | `#E9EFF5` | Text on the brand field |

### Sand

A pale sand page with a terracotta. Suits shops, food, home and craft.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#F9EFDF` | `#221D17` | Page background |
| `surface` | `#FFFBF4` | `#2B2720` | Cards, panels, rows |
| `raised` | `#FFFDFB` | `#37322B` | Menus, dialogs, selected or hovered row |
| `line` | `#E6D7C0` | `#4F4A40` | Dividers, input borders |
| `text` | `#241E14` | `#EEEBE5` | Body text and headings |
| `muted` | `#615A4E` | `#BAB3A8` | Secondary text |
| `accent` | `#994920` | `#F79E75` | Primary action fill, selection, focus ring |
| `accent-text` | `#904016` | `#FDAA85` | The brand colour as text: links |
| `on-accent` | `#FFF9F6` | `#250F06` | Text on the accent |
| `accent-soft` | `#FEE3D7` | `#553425` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `band-1` | `#4A200A` | `#512916` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#FBF1ED` | `#F5EDE9` | Text on the brand field |

## Dark systems

Dark is the first column here and the default; the light partner is a soft tinted page. For products used in the dark or for hours at a stretch, and for a game whose world is dark. The page is deep slate or charcoal with visible surface steps, never black, and there is still one brand colour: a near-black page with several bright accents is the look to avoid.

### Slate

Blue-slate surfaces with a clear light blue. Suits consoles, developer tools and wall displays.

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#181F27` | `#EDF3FB` | Page background |
| `surface` | `#222831` | `#F9FBFE` | Cards, panels, rows |
| `raised` | `#2D333C` | `#FDFEFF` | Menus, dialogs, selected or hovered row |
| `line` | `#434B56` | `#D1DAE6` | Dividers, input borders |
| `text` | `#E8EBF1` | `#192029` | Body text and headings |
| `muted` | `#ADB5C0` | `#535C66` | Secondary text |
| `accent` | `#7FBDFC` | `#1666AA` | Primary action fill, selection, focus ring |
| `accent-text` | `#8FC6FF` | `#065DA0` | The brand colour as text: links |
| `on-accent` | `#071727` | `#F7FBFF` | Text on the accent |
| `accent-soft` | `#243F5B` | `#DAECFE` | Selected or highlighted background |
| `positive` | `#80DBA2` | `#086337` | Status: success |
| `notice` | `#EFC876` | `#7E4F04` | Status: needs attention |
| `negative` | `#FB9890` | `#A92227` | Status: error, danger |
| `band-1` | `#153758` | `#062F53` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#EAEFF5` | `#EEF4FB` | Text on the brand field |

### Charcoal

Warm charcoal surfaces with an amber. Suits media, evening and living-room products, and card and board games.

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#221D19` | `#F9F1EB` | Page background |
| `surface` | `#2B2723` | `#FEFAF8` | Cards, panels, rows |
| `raised` | `#37322E` | `#FFFDFC` | Menus, dialogs, selected or hovered row |
| `line` | `#4F4944` | `#E3D6CD` | Dividers, input borders |
| `text` | `#EFEAE6` | `#261D16` | Body text and headings |
| `muted` | `#BDB2A9` | `#645850` | Secondary text |
| `accent` | `#E8A95C` | `#8A5600` | Primary action fill, selection, focus ring |
| `accent-text` | `#EFB46F` | `#7D4F0A` | The brand colour as text: links |
| `on-accent` | `#211201` | `#FEF9F4` | Text on the accent |
| `accent-soft` | `#4F381B` | `#FBE6CE` | Selected or highlighted background |
| `positive` | `#80DBA2` | `#086337` | Status: success |
| `notice` | `#EFC876` | `#7E4F04` | Status: needs attention |
| `negative` | `#FB9890` | `#A92227` | Status: error, danger |
| `band-1` | `#4B2E07` | `#422700` | The brand field: one header, hero, sidebar or footer |
| `on-band-1` | `#F3EDE7` | `#F9F2EB` | Text on the brand field |
