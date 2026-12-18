# Design: a palette that breaks the rules

The page is pure black, the secondary text is too faint and the accent cannot
carry white text. check-palette.js must refuse it.

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `page` | `#000000` | `#FFFFFF` | Page background |
| `surface` | `#0A0A0A` | `#FFFFFF` | Cards |
| `raised` | `#141414` | `#FFFFFF` | Menus |
| `line` | `#222222` | `#E5E5E5` | Dividers |
| `text` | `#FFFFFF` | `#000000` | Body text |
| `muted` | `#555555` | `#AAAAAA` | Secondary text |
| `accent` | `#C6F432` | `#C6F432` | Primary button |
| `accent-text` | `#C6F432` | `#C6F432` | Links |
| `on-accent` | `#FFFFFF` | `#FFFFFF` | Text on the accent |
| `accent-soft` | `#1A1F0A` | `#F4FBD9` | Selected background |
| `positive` | `#22C55E` | `#22C55E` | Success |
| `notice` | `#EAB308` | `#EAB308` | Warning |
| `negative` | `#EF4444` | `#EF4444` | Error |
