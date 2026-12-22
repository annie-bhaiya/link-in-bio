---
name: Divyansh Jain — Links
description: A printed portrait cover with a ruled directory of social links.
colors:
  ink: "#151512"
  paper: "#f4f1e7"
  lime: "#b5fa28"
  muted: "#585851"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "18cqw"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-.025em"
  role:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "max(1.5rem, 7.3cqw)"
    fontWeight: 400
    lineHeight: 1.1
  heading:
    fontFamily: "Caveat, cursive"
    fontSize: "clamp(2.25rem, 3.4vw, 3rem)"
    fontWeight: 650
    lineHeight: 1
  platform:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.4rem, min(2.14vw, 3.55svh), 2rem)"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-.018em"
  handle:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(.9rem, 1.2vw, 1.1rem)"
    fontWeight: 400
    letterSpacing: "-.015em"
rounded:
  share: "0"
spacing:
  margin: "clamp(1.25rem, 4vw, 5rem)"
  row-gap: "clamp(1rem, 1.65vw, 1.7rem)"
components:
  name:
    typography: "{typography.display}"
    textColor: "{colors.ink}"
  occupation:
    typography: "{typography.role}"
    textColor: "{colors.ink}"
  directory-heading:
    typography: "{typography.heading}"
    textColor: "{colors.ink}"
  destination:
    typography: "{typography.platform}"
    textColor: "{colors.ink}"
    padding: ".5em .25em"
  share:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0 1.35rem"
    rounded: "{rounded.share}"
  share-hover:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
---

# Design System: Divyansh Jain — Links

## Overview

**Creative North Star: "The Printed Cover"**

A halftone portrait and a tightly set name anchor the page. An ink line loops around the cutout and turns lime where it crosses the photograph.

The directory takes its rhythm from a printed index. A handwritten heading points to the first rule, then bold platform names and lighter handles guide the eye down the list.

**Key Characteristics:**

- Warm, textured stock with registration marks
- A monochrome cutout against a lime disc
- Equally weighted rows

## Colors

### Primary

- **Lime** backs the portrait and occupation, marks selected text and highlights controls during interaction.

### Neutral

- **Ink** carries names, icons, rules and focus outlines.
- **Paper** fills the page and reverses the Share label against ink.
- **Muted** distinguishes handles and copyright text.

**The Equal Weight Rule.** Keep every destination on paper at rest. A lime stroke follows the visitor’s choice.

## Typography

Anton sets the uppercase name on one line. Instrument Serif italic sets the occupation. Tilt the Caveat heading by −4°. Use Arial for links, metadata and controls.

At 59rem and below, platform names and handles settle at 1.25rem and .875rem. The heading drops to 2rem at 49rem.

## Layout

Center the portrait and directory in columns of 44% and 48%, capped together at 84rem. At 59rem the columns shift to 42% and 52%. At 53rem place handles below labels. At 49rem stack both sections with a 2.25rem gap and a 32rem maximum width. Hide the pointer at 22rem.

## Elevation & Depth

The page stays flat. A pale cut edge separates the photograph from the disc. Multiply the paper grain at 34% opacity across the sheet. Use no shadows.

## Shapes

Separate square-ended rows with 1px ink rules. Clip lime highlights into uneven strips. Reserve the pill shape for Share.

## Components

- **Profile.** Screen the photograph with dots rotated 33°. Set the name beneath it and pair the highlighted occupation with a location pin.
- **Directory.** Follow the handwritten heading with a curved arrow. Each link spans its icon, name, handle and outbound arrow. Hover, focus or press reveals the lime strip. Hover also shifts the arrow diagonally.
- **Share.** Keep the button at least 44px tall. Hover, focus or press switches it to ink on lime. After copying, show “Copied!” for 2.2 seconds.

## Do's and Don'ts

### Do:

- **Do** preserve the 3px ink focus outline with a 4px offset.
- **Do** keep the whole row clickable when handles wrap below names.

### Don't:

- **Don't** give one platform a permanent highlight.
- **Don't** animate the page or link transitions when reduced motion is requested.
