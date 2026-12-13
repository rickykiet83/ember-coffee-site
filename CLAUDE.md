# Ember Coffee Roasters

This is a marketing website for Ember Coffee Roasters, a small-batch coffee roaster in Wollongong.

## Stack

- Next.js
- Tailwind CSS
- shadcn/ui (Radix), for interactive components such as the accordion

## Rules

- Write simple, readable code. One component per file, in a `components` folder.
- Mobile first. Every section must work at 390px wide.
- Never use placeholder text like lorem ipsum. Write real copy.
- Ask before installing any new package.
- Commit straight to `main`. Don't create branches or worktrees.

## Design

Direction: "Night roast". Bold and after-hours, the glow of the flame in a dark roastery. The tokens live in `app/globals.css`.

### Fonts (Google Fonts, loaded with `next/font` in `app/layout.tsx`)

- Display: Space Grotesk, weights 500 and 600 (`font-display`). Headings, prices, big numbers.
- Body: IBM Plex Sans, weights 400, 500 and 600 (`font-sans`, the default).

### Colours

| Role       | Hex       | Class             |
|------------|-----------|-------------------|
| Background | `#16110e` | `bg-bg`           |
| Text       | `#f2e8dc` | `text-ink`        |
| Primary    | `#e2602a` | `bg-primary`      |
| Accent     | `#c9a86a` | `fill-accent`     |
| Muted      | `#a39588` | `text-muted`      |

### Rules

- Only use colours from the palette. Tints of a palette colour (for example `border-ink/15`) are fine; new hex values are not. Tailwind's default colours are switched off.
- Spacing between sections is consistent across the site: every section uses `section-y` (4rem top and bottom on mobile, 6rem from 900px).
- Rounded corners are small and the same everywhere: `rounded-ui` (4px). No other `rounded-*` values.
- One accent colour, used only for buttons and key highlights. That colour is Primary (`#e2602a`). Accent (`#c9a86a`) is for illustration only (the drawn and 3D beans), never for text, buttons or panels.
- Flat surfaces: no shadows, no gradients.
- shadcn/ui components live in `components/ui`. Its colour names (`background`, `foreground`, `border`, `ring`, `muted-foreground` and the rest) are mapped onto the palette in `app/globals.css`, and every `rounded-*` size is 4px. After adding a component with `npx shadcn add`, check it against these rules.
- Motion is subtle and every transition is under 0.5s. Add `data-reveal` to a new section so it fades in and rises as it scrolls into view. Every animation must respect reduced motion (`motion-reduce:` classes, or the `prefers-reduced-motion` media query).
