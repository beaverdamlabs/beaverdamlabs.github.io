# Design

Status: **three directions proposed, none chosen.** The design system gets written
here after one is picked. No site code exists yet.

## 1. What we looked at

Viewed at 1440 px in December 2026.

| Reference | Take | Avoid |
| --- | --- | --- |
| **Academic and independent labs**: Distill, Ink & Switch, MIT Media Lab, Folk Computer | Distill's index: date in a narrow left column, title and one-line description beside it, nothing else. Folk's willingness to just say what the thing is. | Media Lab's slogan hero ("We imagine what..."). Ink & Switch's animated piece is excellent, but it needs a body of work behind it. |
| **Swiss / International typography**: Experimental Jetset | Two type sizes doing all the work. Position carries the hierarchy, not weight, color or boxes. | Navigation laid over images, where it stops being readable. Neutrality as a costume: big Helvetica with nothing to say. |
| **Technical documentation**: Oxide RFDs | Every item has a number and a state. The index is a real table and can be scanned in seconds. | Dark-terminal styling, outlined badges, and small mono capitals as decoration. This is now a template look too. |
| **Architecture firms**: Caruso St John, OFFICE KGDVS, Herzog & de Meuron | OFFICE sets a plan drawing beside a photograph and leaves the rest empty. Caruso St John pairs a plain sans with a bookish serif and captions everything. | Reliance on large photography, which we do not have. Hidden menus on a site with four pages. |
| **Museum catalogs**: MoMA collection | The object label: title, year, medium, dimensions, number. Facts in a fixed order, no adjectives. | Search and filter machinery for a collection of five things. |

What the good ones share:

1. One idea, applied everywhere, instead of several applied once.
2. Facts in a fixed order. Consistency is what makes a small place read as an institution.
3. Empty space that looks decided.
4. No sentence about how good they are.

## 2. The number

Useful properties of 1052, checked:

- 1052 sq ft is 97.73 m².
- A 34 x 31 ft rectangle less a 1 x 2 ft notch is exactly 1052 sq ft.
- At 1 px per square foot, 1052 px is a normal page width or a comfortable page height.

The premise is stated as a measurement and never explained as a joke.

## 3. Directions

### A. Plan

**Concept:** the site is a drawing set for a building that happens to be an apartment.

- **Type:** Libre Franklin for text, Spline Sans Mono for dimensions and sheet
  numbers only. Libre Franklin has no tabular figures, so numbers go in the mono.
- **Color:**

  | | Background | Ink | Secondary | Line | Accent (redline) |
  | --- | --- | --- | --- | --- | --- |
  | Light | `#F4F6F6` | `#14181A` | `#566166` | `#B9C3C6` | `#C4321C` |
  | Dark | `#101516` | `#E4EAEB` | `#93A0A4` | `#344044` | `#FF7A5C` |

- **Grid and spacing:** a square module of 8 px, 12 columns, 1052 px maximum width.
  Text sits in the left 7 columns; the right 5 are for drawings and notes.
- **Signature detail:** one line-drawn floor plan, in inline SVG, on every page. The
  room that page belongs to is filled in and the rest stays in outline.
- **1052 sq ft:** the plan is to scale, with real dimensions, and its rooms add up
  to 1052. The title block in the footer gives scale, area and revision date.
- **Risk:** it needs your real measurements, and it publishes the layout of your
  home. An invented plan would undo the whole idea. Drawing-sheet styling is also
  the most familiar of the three.

### B. Catalogue

**Concept:** the lab as a permanent collection, with everything it makes accessioned.

- **Type:** Newsreader for titles and text, Instrument Sans for labels and
  navigation. Both have tabular figures.
- **Color:**

  | | Background | Ink | Secondary | Line | Accent (oxblood) |
  | --- | --- | --- | --- | --- | --- |
  | Light | `#FFFFFF` | `#1B1A1D` | `#65616B` | `#D9D6DC` | `#7A1F3D` |
  | Dark | `#17151A` | `#ECE8EE` | `#A29CA8` | `#3A363F` | `#E58AA6` |

- **Grid and spacing:** 6 columns on a 28 px baseline, with every gap a multiple of
  it. A narrow label column on the left, a 62-character text column, wide right margin.
- **Signature detail:** accession numbers. Each project gets a permanent one, such as
  2026.001, which is also its address. Entries follow the museum label order: title,
  year, medium, status, number.
- **1052 sq ft:** the apartment is the first object in the collection. "Premises.
  Drywall, oak, glass. 1052 sq ft. On long-term loan." (materials [TODO])
- **Risk:** the quietest option. It depends on good writing, and will look thin until
  there are five or six entries.

### C. Allocation (recommended)

**Concept:** the lab has 1052 sq ft, and every project is allotted some of it.

- **Type:** Schibsted Grotesk throughout, paired by size instead of by family: one
  large size for names and areas, one small size for everything else. Tabular figures
  for all numbers.
- **Color:**

  | | Background | Ink | Secondary | Line | Accent (floor-marking yellow) |
  | --- | --- | --- | --- | --- | --- |
  | Light | `#E8EAE6` | `#0F110E` | `#555A52` | `#0F110E` | `#F2C800` |
  | Dark | `#121410` | `#E9EBE5` | `#9BA195` | `#E9EBE5` | `#F2C800` |

  Yellow is the tape used to mark out workshop floors. It is only ever a fill under
  dark ink, never text on the light background, where its contrast is 1.3:1.
- **Grid and spacing:** 1 px is 1 sq ft at default text size. 4 columns, 263 px each,
  1052 px in total. Spacing in multiples of 8 px.
- **Signature detail:** the project index is a floor. It is 1052 px tall on desktop,
  and each project's row is as tall as its allotment: 320 sq ft is 320 px. What is
  left over is an empty row reading "Unallocated, 412 sq ft". The white space on the
  page is the space we actually have left.
- **1052 sq ft:** it is the budget. Each project has an `area` in the data file, and
  the build fails if the total goes over 1052. Archived projects drop to 0 and
  give their space back.
- **Details:** rows have a minimum of 72 sq ft so text always fits. Phones use a
  larger scale, and rows grow if a visitor enlarges their text.
- **Risk:** you have to choose an area for each project. The page is honest about
  how much is going on, so with one project it will be mostly empty. I think that
  helps it.

## 4. Recommendation

**C.** It is the only one where the 1052 sq ft idea decides the layout instead of
decorating it. It needs no photographs, no floor plan and no long texts, it works with
one project or ten, and it changes visibly whenever the data file changes. It is also
the hardest to mistake for another site.

If you pick C, the best part of B can come with it: museum-label order for project facts.

## 5. Same in every direction

- Astro, static output, no client JavaScript. Fonts self-hosted as subset WOFF2 files;
  all candidates are under the SIL Open Font License.
- Light and dark follow the system setting. A manual switch would need JavaScript, so
  there is none unless you want it.
- Text contrast of at least 4.5:1 in both modes. The palettes above were checked.
- Motion limited to short color changes on links, and none under reduced motion.
