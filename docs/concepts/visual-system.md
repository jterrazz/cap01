# Quiet on purpose

cap01 should feel like a sheet of paper: one column, few sizes, almost no color. These
are the values that keep it so. Change one in the app, and change it here too.

## One example: the sidebar's dot

Write two journal entries and look under Recents. The newest has a cyan dot, the older
one a plain grey ring. Cyan appears nowhere else, so it needs no legend: it can only
mean "this is the last thing you wrote".

That is the rule behind the rest. A color or a size used once says something. Used
everywhere, it is decoration.

## Text has four sizes

The font is the system's own, starting with `-apple-system` and `BlinkMacSystemFont`.
No font file ships with the app, so nothing loads and nothing shifts.

| Size  | Used for                 |
| ----- | ------------------------ |
| 12 px | Dates and small labels   |
| 13 px | Secondary copy           |
| 14 px | Body text and navigation |
| 24 px | The title of a page      |

Two weights are enough: regular 400, and medium 500 for what must stand out. Letters
are 0.15 px closer than the default. A dialog is the exception: its title is 20 px.

## Greys do the work

| Color     | Used for                             |
| --------- | ------------------------------------ |
| `#FFFFFF` | The background                       |
| `#292929` | Main text                            |
| `#5D5D5D` | Secondary text                       |
| `#9E9E9E` | Dates, hints and placeholders        |
| `#F5F5F5` | The current page, and a hovered link |
| `#F0F0F0` | The lines of the shell               |
| `#00B8DB` | The newest entry, and only that      |

There is no dark theme yet.

## The frame stays still, the content breathes

- **The frame** is a 64 px top bar and a 240 px sidebar, 212 px on a window of 1000 px
  or less.
- **The content** is left-aligned in a column of 640 px at most, so a journal entry
  stays comfortable to read.
- **Navigation** has 14 px icons and 8 px corners.
- **A main action** is a pill, so you find it without a bright color.
- **The Mobile page** puts its three features in a single card: 16 px corners, 24 px
  padding, 20 px icons.
- **A faint field of dots** sits in the top right corner. It is the only ornament.

## On a phone, the sidebar steps aside

At 760 px and below, a button opens the sidebar and the search field disappears. Text
and dialogs stay inside the screen. If your system asks for less motion, nothing
animates.

## A button never pretends

Every control does something real on your device, or says why it cannot. "Connect
device" opens a dialog that says pairing is not available. A button that does nothing
teaches you to distrust the others.

## Next

- [Develop](../guides/develop.md#find-the-file-to-change) says which file holds these values.
- [Test](../guides/test.md#what-you-check-by-eye) lists what to look at by hand, since no test measures a size.
