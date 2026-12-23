# Starting palettes

Read this when a project has no `DESIGN.md`, or when its palette is being chosen or replaced. It holds the token names and ten complete palettes, each with a light and a dark value for every token and each checked for contrast.

They are starting points, not the choice. Colour is chosen per product (the skill's section 7): take the colour from the subject, then start from the nearest palette here and change what the product needs: the hue, how strong the page and the fills are, a second colour. A product's `DESIGN.md` overrides all of it. No family is the default.

## The tokens

| Token | Use |
|---|---|
| `page` | Page background |
| `surface` | Cards, panels, rows: where content sits, a step from the page |
| `raised` | Menus, dialogs, the selected or hovered row |
| `line` | Dividers and input borders |
| `text` | Body text and headings on `page`, `surface` and `raised` |
| `muted` | Secondary text on `page`, `surface` and `raised` only |
| `accent` | The brand colour as a fill: primary button, selection, focus ring |
| `accent-text` | The brand colour adjusted to pass contrast as text: links |
| `on-accent` | Text and icons on an accent fill |
| `accent-soft` | Selected or highlighted background: the brand colour as a tint |
| `positive`, `notice`, `negative` | Status only, always with a word or an icon |
| `band-1`, `on-band-1` | A colour field and its text: colour over a large area (a header, a hero, a sidebar, a footer). Optional |

How the colour is used:

- **Hue budget at rest:** stay within at most **2 styling hue families** on a website or web application (base/neutral plus one accent; tiny muted status dots do not add loud hues) and at most **3** on a web game (counting a low-saturation play surface with OKLCH chroma `<= 0.10` as 1). Content images, logos and fixed-colour semantics do not count against the budget. Count rendered hues on the screenshot, not just CSS tokens. Single-hue coloured area has no ceiling.
- **Colour has a hierarchy.** One colour leads and marks what a person acts on. If a screen feels too grey or nothing stands out, fix hierarchy first with size, contrast, tone, spacing and the existing accent — reach for another hue last.
- **Restraint on prose and secondary markers.** Keep body and lead or tagline prose on `text` (calm dark neutral in light theme, crisp light neutral in dark theme) rather than bright saturated accent hues. Keep status, category and secondary markers small and desaturated — never panel borders, headings or large solid fills.
- **A further colour has a job:** status, a category the person filters by, a series in a chart, a player or a team, or a second brand colour within the hue budget. Add it as `accent-2` with `on-accent-2` or `band-2` with `on-band-2` (the check covers any such pair), and keep its job the same everywhere. A hue per section or per panel for no reason is misuse.
- **Text on a fill uses that fill's `on-` colour.** `muted` is not checked against a colour field. When text sits over a gradient or image, verify rendered pixel contrast against `4.5:1` (normal) or `3:1` (large).
- **Custom properties only.** Define every token on `:root` with both values (`light-dark()`), and use no raw colour in a component.

Check any table in this format with `node check-palette.js <file>`, or one palette from this file with `node check-palette.js palettes.md "Cobalt"`.

## Making your own

Work in OKLCH: lightness and chroma stay put while the hue moves, which is what lets a palette be re-hued safely. The numbers the palettes below were built from (they describe these ten and are not limits):

| Part | Lightness | Chroma |
|---|---|---|
| Light page | 0.955 to 0.965 | 0.007 to 0.012; 0.022 to 0.025 for a pastel page |
| Light surface | 0.988 | under 0.01 |
| Ink | 0.24 | 0.02, in the page's hue |
| Brand colour as a fill, light theme | 0.45 to 0.52 | 0.09 to 0.17 |
| Colour field | 0.3 | 0.05 to 0.085 |
| Dark page | 0.235, each surface step about 0.04 lighter | 0.01 to 0.018 |
| Brand colour, dark theme | 0.78 | 0.09 to 0.13 |

Other well-made public palettes to study or borrow from, each under its own licence: [Radix Colors](https://www.radix-ui.com/colors) (a job for every step of a twelve-step scale), the neutral and brand scales of [Ant Design](https://ant.design/docs/spec/colors) and [Primer](https://primer.style), [Catppuccin](https://github.com/catppuccin/palette) and [Rosé Pine](https://rosepinetheme.com/palette/) for pastel and dark sets. Whatever the source, put the values in the token table and run the check: most published palettes were not built for body text on every surface.

## Neutral systems

A light neutral page with a faint tint of the brand hue, near-white surfaces, dark ink, and a brand colour that passes contrast as a button and as a link. The dark partner is deep slate in the same hue.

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
| `band-1` | `#0F2D57` | `#1D3559` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#EFF4FC` | `#EAEFF5` | Text on the colour field |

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
| `band-1` | `#003538` | `#0D3D3F` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#EBF6F7` | `#E7F1F1` | Text on the colour field |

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
| `band-1` | `#0F3620` | `#1B3E29` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#EDF6F0` | `#EAF1EB` | Text on the colour field |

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
| `band-1` | `#3A2344` | `#412B4B` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#F7F1F9` | `#F1EDF3` | Text on the colour field |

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
| `band-1` | `#501910` | `#54261E` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#FBF1EE` | `#F5ECEA` | Text on the colour field |

## Pastel systems

The same structure with a page that carries a clear pastel tint: the page, the soft fills and the brand colour are one hue at different strengths. Suits a product that should feel soft and approachable.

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
| `band-1` | `#133625` | `#1E3D2D` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#EDF6F1` | `#E9F1EC` | Text on the colour field |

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
| `band-1` | `#013050` | `#0F3857` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#EDF5FB` | `#E9EFF5` | Text on the colour field |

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
| `band-1` | `#4A200A` | `#512916` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#FBF1ED` | `#F5EDE9` | Text on the colour field |

## Dark systems

Dark is the first column here and the default; the light partner is a tinted page. For products used in the dark or for hours at a stretch, and for a game whose world is dark. The page is deep slate or charcoal with visible surface steps.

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
| `band-1` | `#153758` | `#062F53` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#EAEFF5` | `#EEF4FB` | Text on the colour field |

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
| `band-1` | `#4B2E07` | `#422700` | The colour field: a header, hero, sidebar or footer |
| `on-band-1` | `#F3EDE7` | `#F9F2EB` | Text on the colour field |
