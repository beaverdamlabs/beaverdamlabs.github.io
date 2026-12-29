# Design

Beaver Dam Labs is a two-person software lab run from an apartment. The site should
read like a small, serious institution: quiet, plain and exact.

Earlier directions and why they were dropped are in this file's git history.

## Principles

1. **One idea: the pond.** A lodge on still water. It is the only illustration, and its
   waterline is the one line that carries through the site.
2. **The beaver appears once,** as the mark in the header.
3. **Say it plainly.** No wordplay, no field-guide labels, no slogans.
4. **No color** beyond the paper, the ink and three warm grays.
5. **Nothing decorative moves,** except the water.

## Color

Paper and ink are sampled from the logo artwork, and swap in dark mode. Light and dark
follow the visitor's system setting.

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--paper` | Background | `#F4F2EC` | `#161614` |
| `--ink` | Text, waterline, lodge | `#161614` | `#F4F2EC` |
| `--quiet` | Secondary text | `#605E57` | `#A19E95` |
| `--rule` | Hairlines between rows | `#D9D6CC` | `#363530` |
| `--water` | Moving water | `#8E8B81` | `#7C7A71` |

Contrast on paper: ink 16.2:1 in both modes, quiet 5.8:1 light and 6.8:1 dark.
`--rule` and `--water` are never used for text.

## Type

Geist, the typeface of the wordmark, in regular (400) and medium (500). One
self-hosted file, cut down to Latin. Code uses the visitor's system mono.

| Token | Size / line, px | Use | Phone |
| --- | --- | --- | --- |
| `--text-s` | 14 / 20 | Bylines in lists, small print, Pause | |
| `--text-m` | 16 / 24 | Body, menu | |
| `--label` | 18 / 24 | Lab name, names in lists | lab name 16 / 24 |
| `--text-l` | 18 / 30 | Note text | |
| `--text-xl` | 20 / 32 | Introductions, section headings | 18 / 28 |
| `--lead` | 24 / 32 | Project and note names on the home page | |
| `--title` | 32 / 40 | Page titles | 28 / 36 |
| `--hero` | 48 / 52 | The sentence on the home page | 32 / 36 |

Letter spacing: -4% on the home page sentence, -3% on titles and the lab name (as in the wordmark), -2% on smaller
headings, none on text.

## Space and grid

| Token | `--s1` | `--s2` | `--s3` | `--s4` | `--s5` | `--s6` | `--s7` | `--s8` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 72 (56 on phones) |

- Page: 1080 px at most, with 24 px at the sides.
- Lists: a 200 px first column (name or date), then the description.
- Reading column: 640 px. The home page sentence: 640 px.
- Below 700 px, lists stack and the menu goes under the name. From 960 px, the lodge
  stands to the right of the home page sentence instead of under it.
- Home: projects sit side by side at equal size, then the newest note with its first
  paragraph.
- Pond: the full width of the window, 448 px tall, 320 px below 960 px. The waterline sits at 40% of its height.

## Lines

- 1.6 px: the waterline, the lodge, the bar beside a quotation. The mark's own weight.
- 1.1 px: the lodge's reflection. 1 px: hairlines and moving water.

## Links and focus

- Links in text are underlined, and the underline thickens on hover.
- Menu items and note titles gain a hairline underline on hover. The menu item for the
  current page keeps it.
- Keyboard focus: a 2 px ink outline, 4 px away.

## Motion

- **The pond.** Fine lines spread out from the lodge and draw back over 12 seconds.
  Moving the pointer leaves a soft wake; a press makes a slow swell. Nothing splashes.
  It fades in over 3.5 seconds and stops when off screen.
- **Between pages.** Leaving home, the lodge sinks (0.42 s) and its waterline rises to
  become the rule under the menu (0.55 s). Going home reverses it. Other pages
  cross-fade in 0.25 s. Browsers without cross-page transitions simply load the page.
- **Pause.** The pond always has a Pause button, because it moves by itself.
- **Reduced motion.** The pond is a still drawing and pages change without animation.
- **No JavaScript.** The same still drawing, and everything else works.
