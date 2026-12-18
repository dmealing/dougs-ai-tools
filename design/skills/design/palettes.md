# Palette families

Read this when a project has no `DESIGN.md`, or when its palette is being chosen or replaced. It holds twelve complete palettes in three families, each with a light and a dark value for every token and each checked for contrast. Take one, move its hues to fit the subject, and write the result into `DESIGN.md`.

A white or grey-white page with one accent colour is not the starting point. It is one choice among these, and it has to be a choice: say why in the design file.

## Choose in this order

1. **Where the colour lives.** Decide how much of the screen is colour before choosing which colours. (Choosing coverage before hue is borrowed from [Impeccable](https://github.com/pbakaus/impeccable).)

   | Coverage | What it means | Usual home |
   |---|---|---|
   | Tinted | The page and panels carry a clear tint; saturated colour is in actions, selection and status | Applications people work in all day |
   | Banded | Whole sections or panels are fields of colour, cut at the edge, each with its own text colour | Websites, landing pages, lock and sign-in screens |
   | Drenched | The whole surface is the colour or the art; neutral areas are the exception | Games, posters, launch pages, entertainment |

2. **The family.** Pastel for warmth and approachability, rich for confidence and energy, dark for long sessions, play and anything lit from within. The subject decides: a tool for hospital rotas and a card game should not land in the same family. If the last thing you designed used a family, do not reach for it again without a reason from the subject.
3. **The hues.** Start from the palette nearest the subject's own world (its materials, its place, its brand mark) and move the hues. Keep the lightness and chroma of each token and change the hue angle; then run the check again.

## The tokens

| Token | Use |
|---|---|
| `page` | Page background. Tinted, coloured or dark: not pure white or pure black |
| `surface` | Cards, panels, rows: where content sits |
| `raised` | Menus, dialogs, the selected or hovered row |
| `line` | Dividers and input borders |
| `text` | Body text and headings on `page`, `surface` and `raised` |
| `muted` | Secondary text on `page`, `surface` and `raised` only |
| `accent` | The action colour: primary button fill, selection, focus ring |
| `accent-text` | The accent adjusted to pass contrast as text: links |
| `on-accent` | Text and icons on an accent fill |
| `accent-soft` | Selected or highlighted background |
| `positive`, `notice`, `negative` | Status only, always with a word or an icon |
| `accent-2`, `accent-3` | Second and third colours: tags, highlights, chart series, illustration. Optional |
| `band-1` to `band-4` | Fields of colour: a section band, a coloured panel, a card that owns its colour. Optional |
| `on-…` | The text colour for the fill of the same name. Every band and every extra accent has one |

Rules that keep a colourful page legible:

- **Text on a band or an accent fill uses that fill's `on-` colour** and nothing else. `muted` is not checked against bands; make secondary text there smaller or lighter in weight, not a different colour.
- **A band is cut at its edge.** No fade between two bands. A gradient belongs inside one field (a sky, a glow, a lit surface), not between two.
- **Neighbouring bands differ in hue or in lightness by a clear step,** and the same band colour does not appear twice in a row.
- **One colour is still the action colour.** However many colours a page has, the primary button, the selected item and the focus ring share `accent`, so a person can find what to press.
- **Status colours stay free.** Do not use `positive`, `notice` or `negative` as decoration, and do not pick a band that could be mistaken for one next to real status.
- **Custom properties only.** Define every token on `:root` with both values (`light-dark()`), and use no raw colour in a component.

Check any table in this format with `node check-palette.js <file>`, or one palette from this file with `node check-palette.js palettes.md "Sorbet"`.

## Making your own

Work in OKLCH: lightness and chroma stay put while the hue moves, which is what lets a palette be re-hued safely. The numbers the palettes below were built from:

| Part | Lightness | Chroma |
|---|---|---|
| Pastel page | 0.955 to 0.965 | 0.025 to 0.03 |
| Pastel band or fill | 0.91 to 0.95 | 0.045 to 0.09 |
| Ink on pastel | 0.22 to 0.24 | 0.035 to 0.07, in the palette's own hue |
| Rich band | 0.38 to 0.66, or 0.82 to 0.9 for yellows and limes | 0.1 to 0.24 |
| Dark page | 0.19 to 0.22, each surface step about 0.045 lighter | 0.02 to 0.06 |
| Accent on dark | 0.76 to 0.86 | 0.1 to 0.17 |

Other well-made public palettes to study or borrow from, each under its own licence: [Catppuccin](https://github.com/catppuccin/palette) (four pastel flavours with a depth ladder), [Rosé Pine](https://rosepinetheme.com/palette/), [Radix Colors](https://www.radix-ui.com/colors) (a job for every step of a twelve-step scale), the [daisyUI](https://daisyui.com/docs/themes/) and [tweakcn](https://tweakcn.com) theme sets, and the ten themes in Anthropic's [theme-factory](https://github.com/anthropics/skills/tree/main/skills/theme-factory) skill. Whatever the source, put the values in the token table and run the check: most published palettes were not built for body text on every surface.

## Pastel systems

Tinted pastel pages, pastel bands and tags, deep ink in the palette's own hue, and a saturated action colour that passes contrast. Each has a dark partner that keeps the pastels as accents on deep tinted surfaces.

### Sorbet

Peach, rose, butter and mint on warm cream, with plum ink and a raspberry action colour. Suits consumer products, friendly marketing pages, community and family tools.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#FFF0DF` | `#211420` | Page background |
| `surface` | `#FFFCF8` | `#2D1E2C` | Cards, panels, rows |
| `raised` | `#FFFEFD` | `#3B2A39` | Menus, dialogs, selected or hovered row |
| `line` | `#E0CEB9` | `#544052` | Dividers, input borders |
| `text` | `#271A2A` | `#F5EBF3` | Body text and headings |
| `muted` | `#5E4F62` | `#C5B0C2` | Secondary text |
| `accent` | `#BC1F4B` | `#FEA9B3` | Primary action fill, selection, focus ring |
| `accent-text` | `#A80B3F` | `#FFB3BB` | The accent as text: links |
| `on-accent` | `#FFFAFB` | `#280B10` | Text on the accent |
| `accent-soft` | `#FEDDDF` | `#522A30` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `accent-2` | `#E5D367` | `#E0D385` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#271A2A` | `#1A1601` | Text on it |
| `accent-3` | `#86DCB7` | `#82D9B4` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#271A2A` | `#011C11` | Text on it |
| `band-1` | `#FFDFCB` | `#4C290E` | Section band or coloured panel |
| `on-band-1` | `#271A2A` | `#F5EBF3` | Text on that band |
| `band-2` | `#FFD7DF` | `#4E232E` | Section band or coloured panel |
| `on-band-2` | `#271A2A` | `#F5EBF3` | Text on that band |
| `band-3` | `#FBF1AE` | `#3B3302` | Section band or coloured panel |
| `on-band-3` | `#271A2A` | `#F5EBF3` | Text on that band |
| `band-4` | `#C2F4DC` | `#033D2A` | Section band or coloured panel |
| `on-band-4` | `#271A2A` | `#F5EBF3` | Text on that band |

### Meadow

Mint, butter, lilac and sky on a pale sage page, with deep green ink and a forest action colour. Suits calm work tools, health, finance for people, operations consoles that should not look alarming.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#E5F7E5` | `#0B1E16` | Page background |
| `surface` | `#F9FEF9` | `#132920` | Cards, panels, rows |
| `raised` | `#FDFFFD` | `#1E362C` | Menus, dialogs, selected or hovered row |
| `line` | `#C3D7C3` | `#334F42` | Dividers, input borders |
| `text` | `#0D251B` | `#E6F2EC` | Body text and headings |
| `muted` | `#435C50` | `#A4BFB2` | Secondary text |
| `accent` | `#0A693C` | `#87E2A8` | Primary action fill, selection, focus ring |
| `accent-text` | `#0A693C` | `#8DE9AE` | The accent as text: links |
| `on-accent` | `#F7FEF9` | `#001C0B` | Text on the accent |
| `accent-soft` | `#CDF1D8` | `#1B412A` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `accent-2` | `#ECD065` | `#E5D183` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#0D251B` | `#1C1600` | Text on it |
| `accent-3` | `#D1BAFD` | `#CEB6FC` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#0D251B` | `#191125` | Text on it |
| `band-1` | `#CBF2D2` | `#163C20` | Section band or coloured panel |
| `on-band-1` | `#0D251B` | `#E6F2EC` | Text on that band |
| `band-2` | `#F6F2B4` | `#383403` | Section band or coloured panel |
| `on-band-2` | `#0D251B` | `#E6F2EC` | Text on that band |
| `band-3` | `#E7DCFF` | `#382A4F` | Section band or coloured panel |
| `on-band-3` | `#0D251B` | `#E6F2EC` | Text on that band |
| `band-4` | `#C4F0F2` | `#003B3E` | Section band or coloured panel |
| `on-band-4` | `#0D251B` | `#E6F2EC` | Text on that band |

### Lagoon

Sky, aqua, coral and lemon on a pale blue page, with navy ink and a strong blue action colour. Suits reference and research products, education, tools where blue links are expected.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#E4F5FF` | `#101A27` | Page background |
| `surface` | `#FAFDFF` | `#192534` | Cards, panels, rows |
| `raised` | `#FEFEFF` | `#243142` | Menus, dialogs, selected or hovered row |
| `line` | `#BCD5E5` | `#39495D` | Dividers, input borders |
| `text` | `#161F30` | `#E8EFF9` | Body text and headings |
| `muted` | `#4B5669` | `#A9B9CE` | Secondary text |
| `accent` | `#015DC9` | `#78C7FD` | Primary action fill, selection, focus ring |
| `accent-text` | `#0655B7` | `#88CDFD` | The accent as text: links |
| `on-accent` | `#FAFCFF` | `#001829` | Text on the accent |
| `accent-soft` | `#D8E8FF` | `#163C54` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `accent-2` | `#FEBFB9` | `#FFBFB8` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#161F30` | `#250E0D` | Text on it |
| `accent-3` | `#DBC77A` | `#D8C477` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#161F30` | `#1C1600` | Text on it |
| `band-1` | `#C9EAFE` | `#04374F` | Section band or coloured panel |
| `on-band-1` | `#161F30` | `#E8EFF9` | Text on that band |
| `band-2` | `#BEF4F3` | `#003B3B` | Section band or coloured panel |
| `on-band-2` | `#161F30` | `#E8EFF9` | Text on that band |
| `band-3` | `#FEDBD7` | `#4F2422` | Section band or coloured panel |
| `on-band-3` | `#161F30` | `#E8EFF9` | Text on that band |
| `band-4` | `#FEEFB4` | `#3D3201` | Section band or coloured panel |
| `on-band-4` | `#161F30` | `#E8EFF9` | Text on that band |

### Lilac

Lavender, periwinkle, pink and lemon on a pale violet page, with aubergine ink and a violet action colour. Suits creative tools, developer products that want warmth, anything that should not look like a bank.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#F3EEFF` | `#1A1726` | Page background |
| `surface` | `#FDFCFF` | `#252132` | Cards, panels, rows |
| `raised` | `#FEFEFF` | `#312D41` | Menus, dialogs, selected or hovered row |
| `line` | `#D4CCE5` | `#49445B` | Dividers, input borders |
| `text` | `#221B2D` | `#EFEDF8` | Body text and headings |
| `muted` | `#585166` | `#B8B3CC` | Secondary text |
| `accent` | `#6C3CCD` | `#C6B3FF` | Primary action fill, selection, focus ring |
| `accent-text` | `#6431C3` | `#CBBCFF` | The accent as text: links |
| `on-accent` | `#FCFBFF` | `#18102A` | Text on the accent |
| `accent-soft` | `#E6E2FF` | `#3A3154` | Selected or highlighted background |
| `positive` | `#086337` | `#80DBA2` | Status: success |
| `notice` | `#7E4F04` | `#EFC876` | Status: needs attention |
| `negative` | `#A92227` | `#FB9890` | Status: error, danger |
| `accent-2` | `#DED66A` | `#DAD586` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#221B2D` | `#191701` | Text on it |
| `accent-3` | `#F9ADD0` | `#F6A9CD` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#221B2D` | `#230E19` | Text on it |
| `band-1` | `#E7DDFE` | `#382A4F` | Section band or coloured panel |
| `on-band-1` | `#221B2D` | `#EFEDF8` | Text on that band |
| `band-2` | `#DBE4FF` | `#263054` | Section band or coloured panel |
| `on-band-2` | `#221B2D` | `#EFEDF8` | Text on that band |
| `band-3` | `#FED9E9` | `#4B2437` | Section band or coloured panel |
| `on-band-3` | `#221B2D` | `#EFEDF8` | Text on that band |
| `band-4` | `#F7F3AC` | `#383403` | Section band or coloured panel |
| `on-band-4` | `#221B2D` | `#EFEDF8` | Text on that band |

## Rich saturated systems

Full-strength colour blocks on a tinted paper, with a near-black ink in the palette's own hue. Bands carry whole sections; `band-4` is the ink used as a field.

### Cobalt and marigold

Cobalt blue and marigold yellow blocks on cream, with tomato as the third colour and near-black navy ink. Suits developer products, bold launches, anything that should read as confident and a little loud.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#FFF6E1` | `#0B152C` | Page background |
| `surface` | `#FFFDF9` | `#121F3D` | Cards, panels, rows |
| `raised` | `#FFFFFE` | `#1C2C51` | Menus, dialogs, selected or hovered row |
| `line` | `#D7CAA6` | `#324673` | Dividers, input borders |
| `text` | `#0D1528` | `#F7F2E3` | Body text and headings |
| `muted` | `#455066` | `#B1BED8` | Secondary text |
| `accent` | `#063AD7` | `#FDC933` | Primary action fill, selection, focus ring |
| `accent-text` | `#012ECC` | `#FED25E` | The accent as text: links |
| `on-accent` | `#FFFAEC` | `#1E1400` | Text on the accent |
| `accent-soft` | `#D3E2FE` | `#4C3A05` | Selected or highlighted background |
| `positive` | `#066337` | `#71DF9C` | Status: success |
| `notice` | `#7B4C00` | `#F7CB58` | Status: needs attention |
| `negative` | `#BB0A10` | `#FD8C7E` | Status: error, danger |
| `accent-2` | `#FDC933` | `#77A2FD` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#0D1528` | `#030920` | Text on it |
| `accent-3` | `#F1472C` | `#FD8264` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#1B0604` | `#230704` | Text on it |
| `band-1` | `#063AD7` | `#0F46E1` | Section band or coloured panel |
| `on-band-1` | `#FFFAEC` | `#FFFAEC` | Text on that band |
| `band-2` | `#FDC933` | `#FDC933` | Section band or coloured panel |
| `on-band-2` | `#0D1528` | `#1E1400` | Text on that band |
| `band-3` | `#F1472C` | `#F4543A` | Section band or coloured panel |
| `on-band-3` | `#1B0604` | `#1B0604` | Text on that band |
| `band-4` | `#0D1528` | `#040A1C` | Section band or coloured panel |
| `on-band-4` | `#FFF6E1` | `#F7F2E3` | Text on that band |

### Tomato and teal

Tomato red and deep teal blocks on warm paper, with mustard as the third colour and brown-black ink. Suits editorial sites, food and culture, products with a printed-poster attitude.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#FFF1DF` | `#24130E` | Page background |
| `surface` | `#FFFCF8` | `#311D16` | Cards, panels, rows |
| `raised` | `#FFFEFD` | `#412820` | Menus, dialogs, selected or hovered row |
| `line` | `#DEC6AB` | `#5D3F35` | Dividers, input borders |
| `text` | `#2E100C` | `#F8EFE2` | Body text and headings |
| `muted` | `#664B42` | `#CAB7A8` | Secondary text |
| `accent` | `#C21B0D` | `#FD765D` | Primary action fill, selection, focus ring |
| `accent-text` | `#B41306` | `#FF8C76` | The accent as text: links |
| `on-accent` | `#FFFBF6` | `#210503` | Text on the accent |
| `accent-soft` | `#FFDBD5` | `#602B23` | Selected or highlighted background |
| `positive` | `#055F43` | `#70DDB1` | Status: success |
| `notice` | `#7A5208` | `#F5C761` | Status: needs attention |
| `negative` | `#A90D2C` | `#FF8386` | Status: error, danger |
| `accent-2` | `#035959` | `#60CCC5` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#EAFDFB` | `#001616` | Text on it |
| `accent-3` | `#F0BB3B` | `#F7C243` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#2E100C` | `#201300` | Text on it |
| `band-1` | `#E62E1E` | `#E93F2D` | Section band or coloured panel |
| `on-band-1` | `#190403` | `#190403` | Text on that band |
| `band-2` | `#034D4D` | `#015353` | Section band or coloured panel |
| `on-band-2` | `#E1FCF6` | `#E1FCF6` | Text on that band |
| `band-3` | `#F0BB3B` | `#F0BB3B` | Section band or coloured panel |
| `on-band-3` | `#2E100C` | `#201300` | Text on that band |
| `band-4` | `#2E100C` | `#180804` | Section band or coloured panel |
| `on-band-4` | `#FFF1DF` | `#F8EFE2` | Text on that band |

### Emerald and tangerine

Deep emerald and tangerine blocks on a pale lime-cream page, with pink as the third colour and green-black ink. Suits money, growth and marketplace products; brands that want energy without blue.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#F4F8DE` | `#061B10` | Page background |
| `surface` | `#FDFEF5` | `#0D261A` | Cards, panels, rows |
| `raised` | `#FFFFFC` | `#163325` | Menus, dialogs, selected or hovered row |
| `line` | `#C6D4B1` | `#2C4D3C` | Dividers, input borders |
| `text` | `#021E11` | `#F1F4E1` | Body text and headings |
| `muted` | `#3C5748` | `#ACC5B0` | Secondary text |
| `accent` | `#045C3B` | `#FE9C52` | Primary action fill, selection, focus ring |
| `accent-text` | `#025636` | `#FFA566` | The accent as text: links |
| `on-accent` | `#F9FDE6` | `#240C00` | Text on the accent |
| `accent-soft` | `#C0EED4` | `#593215` | Selected or highlighted background |
| `positive` | `#10602D` | `#7CDD93` | Status: success |
| `notice` | `#7E4F04` | `#F2CD64` | Status: needs attention |
| `negative` | `#B71824` | `#FE8B83` | Status: error, danger |
| `accent-2` | `#FE913A` | `#B8E45C` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#021E11` | `#111A00` | Text on it |
| `accent-3` | `#F9ADD0` | `#F6A9CD` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#021E11` | `#260B19` | Text on it |
| `band-1` | `#035637` | `#045C3B` | Section band or coloured panel |
| `on-band-1` | `#F4F9DB` | `#F4F9DB` | Text on that band |
| `band-2` | `#FE913A` | `#FE9C52` | Section band or coloured panel |
| `on-band-2` | `#021E11` | `#240C00` | Text on that band |
| `band-3` | `#FDBBD9` | `#F6A9CD` | Section band or coloured panel |
| `on-band-3` | `#021E11` | `#260B19` | Text on that band |
| `band-4` | `#D1ED6A` | `#B8E45C` | Section band or coloured panel |
| `on-band-4` | `#021E11` | `#111A00` | Text on that band |

### Grape and lime

Grape purple and lime blocks on pale lilac paper, with hot pink as the third colour and aubergine ink. Suits games sites, creative tools, youth and entertainment products.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#F5F1FF` | `#1B0E2D` | Page background |
| `surface` | `#FDFCFF` | `#26173C` | Cards, panels, rows |
| `raised` | `#FFFFFF` | `#34234F` | Menus, dialogs, selected or hovered row |
| `line` | `#D2C7EA` | `#4F3B71` | Dividers, input borders |
| `text` | `#1E0E33` | `#F4EFFE` | Body text and headings |
| `muted` | `#584B6F` | `#C2B7DA` | Secondary text |
| `accent` | `#6C1BB9` | `#C0F447` | Primary action fill, selection, focus ring |
| `accent-text` | `#660FB3` | `#C0F447` | The accent as text: links |
| `on-accent` | `#FBF9FF` | `#111A00` | Text on the accent |
| `accent-soft` | `#E6DAFF` | `#34440D` | Selected or highlighted background |
| `positive` | `#03642B` | `#7CE695` | Status: success |
| `notice` | `#7A5208` | `#F2CD64` | Status: needs attention |
| `negative` | `#BA022F` | `#FD8B8C` | Status: error, danger |
| `accent-2` | `#C0F447` | `#BF9BFD` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#1E0E33` | `#120522` | Text on it |
| `accent-3` | `#F83599` | `#FE75B0` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#1A020C` | `#1A020C` | Text on it |
| `band-1` | `#660FB3` | `#7224C0` | Section band or coloured panel |
| `on-band-1` | `#F9F7FF` | `#F9F7FF` | Text on that band |
| `band-2` | `#C0F447` | `#C0F447` | Section band or coloured panel |
| `on-band-2` | `#1E0E33` | `#111A00` | Text on that band |
| `band-3` | `#FC459F` | `#FC58A5` | Section band or coloured panel |
| `on-band-3` | `#1A020C` | `#1A020C` | Text on that band |
| `band-4` | `#1E0E33` | `#0F051D` | Section band or coloured panel |
| `on-band-4` | `#F0F7E1` | `#F4EFFE` | Text on that band |

## Dark systems

Dark is the first column here and the default; the light partner is a clearly tinted page, never white. Deep surfaces carry the palette's hue, bands are deep colour fields plus one bright one, and accents are light and vivid.

### Midnight

Deep indigo surfaces with an electric cyan action colour, violet and pink for the rest. Suits developer tools, consoles, data products, anything used for hours.

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#0D1228` | `#EBF0FF` | Page background |
| `surface` | `#161C35` | `#FAFCFF` | Cards, panels, rows |
| `raised` | `#212845` | `#FEFEFF` | Menus, dialogs, selected or hovered row |
| `line` | `#374062` | `#C5CDE5` | Dividers, input borders |
| `text` | `#EDF0F8` | `#14192D` | Body text and headings |
| `muted` | `#ABB3CF` | `#4E5469` | Secondary text |
| `accent` | `#36DCEC` | `#0B707A` | Primary action fill, selection, focus ring |
| `accent-text` | `#45E6F6` | `#026169` | The accent as text: links |
| `on-accent` | `#001316` | `#F5FEFF` | Text on the accent |
| `accent-soft` | `#003E43` | `#BFEFF4` | Selected or highlighted background |
| `positive` | `#71DF9C` | `#086337` | Status: success |
| `notice` | `#F4CC64` | `#7E4F04` | Status: needs attention |
| `negative` | `#FD8B89` | `#AC1922` | Status: error, danger |
| `accent-2` | `#BA92FD` | `#D6C2FE` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#130922` | `#14192D` | Text on it |
| `accent-3` | `#FE8DC5` | `#FDB0D4` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#1E0512` | `#14192D` | Text on it |
| `band-1` | `#2B235D` | `#E1E2FF` | Section band or coloured panel |
| `on-band-1` | `#EDF0F8` | `#14192D` | Text on that band |
| `band-2` | `#02343E` | `#BCEFFC` | Section band or coloured panel |
| `on-band-2` | `#EDF0F8` | `#14192D` | Text on that band |
| `band-3` | `#36DCEC` | `#36DCEC` | Section band or coloured panel |
| `on-band-3` | `#001316` | `#001316` | Text on that band |
| `band-4` | `#471635` | `#FFD8EC` | Section band or coloured panel |
| `on-band-4` | `#EDF0F8` | `#14192D` | Text on that band |

### Aubergine

Plum-black surfaces with pastel accents: peach to act, mint and lavender for the rest. Suits pastel on dark: creative tools, community products, night modes that keep the brand soft.

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#1C0D1F` | `#F9EAFC` | Page background |
| `surface` | `#27172B` | `#FEFAFF` | Cards, panels, rows |
| `raised` | `#352239` | `#FFFEFF` | Menus, dialogs, selected or hovered row |
| `line` | `#4F3954` | `#D8C7DC` | Dividers, input borders |
| `text` | `#F4EEF5` | `#231426` | Body text and headings |
| `muted` | `#BFADC3` | `#5E4F62` | Secondary text |
| `accent` | `#FEB992` | `#9C4700` | Primary action fill, selection, focus ring |
| `accent-text` | `#FEC7A8` | `#873D03` | The accent as text: links |
| `on-accent` | `#200700` | `#FFFBF9` | Text on the accent |
| `accent-soft` | `#512910` | `#FEDDCB` | Selected or highlighted background |
| `positive` | `#71DF9C` | `#086337` | Status: success |
| `notice` | `#F4CC64` | `#7E4F04` | Status: needs attention |
| `negative` | `#FD8B89` | `#AC1922` | Status: error, danger |
| `accent-2` | `#8FE6C1` | `#83E5BC` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#00150B` | `#231426` | Text on it |
| `accent-3` | `#C2B1F8` | `#CEC0FF` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#110A22` | `#231426` | Text on it |
| `band-1` | `#4A1F39` | `#FFD8EC` | Section band or coloured panel |
| `on-band-1` | `#F4EEF5` | `#231426` | Text on that band |
| `band-2` | `#2E274C` | `#E3E1FF` | Section band or coloured panel |
| `on-band-2` | `#F4EEF5` | `#231426` | Text on that band |
| `band-3` | `#FEB992` | `#FEB992` | Section band or coloured panel |
| `on-band-3` | `#200700` | `#200700` | Text on that band |
| `band-4` | `#02372C` | `#BFF1E2` | Section band or coloured panel |
| `on-band-4` | `#F4EEF5` | `#231426` | Text on that band |

### Pine

Deep green-black surfaces with a gold action colour, with coral and sky for the rest. Suits operations and finance consoles, card and board games, products that want a club-room feel.

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#031910` | `#E0F7EB` | Page background |
| `surface` | `#092419` | `#F7FEFA` | Cards, panels, rows |
| `raised` | `#133125` | `#FDFFFE` | Menus, dialogs, selected or hovered row |
| `line` | `#2A4A3C` | `#BAD5C8` | Dividers, input borders |
| `text` | `#E9F3EE` | `#052016` | Body text and headings |
| `muted` | `#A3BBAF` | `#435C50` | Secondary text |
| `accent` | `#F0C551` | `#7B5F0A` | Primary action fill, selection, focus ring |
| `accent-text` | `#FBCE5C` | `#6A5102` | The accent as text: links |
| `on-accent` | `#160E00` | `#FFFCF4` | Text on the accent |
| `accent-soft` | `#443300` | `#F2E3BF` | Selected or highlighted background |
| `positive` | `#71DF9C` | `#086337` | Status: success |
| `notice` | `#F4CC64` | `#7E4F04` | Status: needs attention |
| `negative` | `#FD8B89` | `#AC1922` | Status: error, danger |
| `accent-2` | `#FD8C7B` | `#FDBBAF` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#210503` | `#052016` | Text on it |
| `accent-3` | `#70CCEE` | `#7DD9FC` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#00121B` | `#052016` | Text on it |
| `band-1` | `#03432A` | `#C6F1D8` | Section band or coloured panel |
| `on-band-1` | `#E9F3EE` | `#052016` | Text on that band |
| `band-2` | `#2F300F` | `#E6E8BF` | Section band or coloured panel |
| `on-band-2` | `#E9F3EE` | `#052016` | Text on that band |
| `band-3` | `#F0C551` | `#F0C551` | Section band or coloured panel |
| `on-band-3` | `#160E00` | `#160E00` | Text on that band |
| `band-4` | `#4B1E18` | `#FEDBD5` | Section band or coloured panel |
| `on-band-4` | `#E9F3EE` | `#052016` | Text on that band |

### Ember

Warm charcoal surfaces with an orange action colour, with rose and teal for the rest. Suits media, sport and fitness, monitoring screens where warm means live.

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#1C110C` | `#FFECE3` | Page background |
| `surface` | `#281B15` | `#FFFBF9` | Cards, panels, rows |
| `raised` | `#35261F` | `#FFFEFE` | Menus, dialogs, selected or hovered row |
| `line` | `#503E36` | `#E2C7BB` | Dividers, input borders |
| `text` | `#F8EEEA` | `#2A140A` | Body text and headings |
| `muted` | `#C0B1AA` | `#664F45` | Secondary text |
| `accent` | `#FD9155` | `#9E4503` | Primary action fill, selection, focus ring |
| `accent-text` | `#FDA070` | `#893B00` | The accent as text: links |
| `on-accent` | `#200700` | `#FFFBF9` | Text on the accent |
| `accent-soft` | `#522912` | `#FFDDCC` | Selected or highlighted background |
| `positive` | `#71DF9C` | `#086337` | Status: success |
| `notice` | `#F4CC64` | `#7E4F04` | Status: needs attention |
| `negative` | `#FD8B89` | `#AC1922` | Status: error, danger |
| `accent-2` | `#FA89A5` | `#FDB8C6` | Second colour: highlights, tags, charts |
| `on-accent-2` | `#20050C` | `#2A140A` | Text on it |
| `accent-3` | `#67D2CC` | `#74E0D9` | Third colour: highlights, tags, charts |
| `on-accent-3` | `#001412` | `#2A140A` | Text on it |
| `band-1` | `#522312` | `#FEDCD0` | Section band or coloured panel |
| `on-band-1` | `#F8EEEA` | `#2A140A` | Text on that band |
| `band-2` | `#4A1D29` | `#FEDAE1` | Section band or coloured panel |
| `on-band-2` | `#F8EEEA` | `#2A140A` | Text on that band |
| `band-3` | `#FD9155` | `#FD9155` | Section band or coloured panel |
| `on-band-3` | `#200700` | `#200700` | Text on that band |
| `band-4` | `#023536` | `#BBF1F0` | Section band or coloured panel |
| `on-band-4` | `#F8EEEA` | `#2A140A` | Text on that band |
