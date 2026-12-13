---
name: new-section
description: Use whenever the user asks to add, build or rebuild a section of the Ember Coffee Roasters site (for example a testimonials, FAQ, story or products section). Covers reading the design rules, getting the content, building the component, checking it at three widths and matching section spacing.
---

# New section

Follow these steps in order whenever you add or rebuild a section of the site.

## 1. Read the design rules

Read the `## Design` section of `CLAUDE.md` in the project root: the fonts, colours and design rules. Follow them exactly. The tokens live in `app/globals.css`.

## 2. Get the content

If the user hasn't given you the section's content (headings, copy, quotes, items, links), ask for it before building. Ask in one message and list what you need. Never use placeholder text like lorem ipsum. If the user asks you to write the copy yourself, write real, specific copy and say which parts are invented (names, quotes, figures) so they can replace them.

## 3. Build the section as its own component

- Create one file in `components/`, named after the section in PascalCase, for example `components/Testimonials.tsx`. One component per file.
- Copy the outer wrapper from the existing sections (`Products.tsx`, `Story.tsx`):
  ```tsx
  <section id="…" data-reveal className="mx-auto max-w-[1120px] scroll-mt-6 px-6 section-y">
  ```
- Headings use `font-display`, sized like the other section headings: `text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]`.
- Build mobile first, then add `min-[900px]:` changes for wider screens. The site's breakpoint is 900px.
- Use semantic HTML that fits the content, for example `figure` and `blockquote` for quotes, `dl` for facts, and `ul` for lists.
- Add the section to the page the user names. If they name none, ask, or put it on a preview route they can compare.

## 4. Check it at 390px, 768px and 1440px

The dev server usually runs on port 3000. In the browser pane, resize to each width (390×844, 768×1024, 1440×900) and reload the page at each one. Then:

- Add `is-revealed` to every `[data-reveal]` element so hidden sections show up in screenshots.
- Take a screenshot.
- Check for sideways scrolling: `document.documentElement.scrollWidth > innerWidth`.
- Look for text that overflows or is cut off, awkward line breaks in headings, cramped or uneven gaps, and anything not aligned to the 1120px container.
- Check the console for errors.

Fix every layout problem you find and check that width again. Reset the viewport to desktop when you're done.

## 5. Check the spacing matches the other sections

The section must use `section-y`: 4rem top and bottom below 900px, 6rem from 900px. Don't add extra margin or padding to the `section` element. Measure the section's computed `padding-top` and `padding-bottom` and compare them with a neighbouring section such as `#products` or `#story`. They must be the same at both 390px and 1440px.

## 6. Finish with a three-line summary

End your reply with exactly three lines:

1. **Built:** what the section is and where it appears.
2. **File:** the component's path, as a link.
3. **Review:** anything the user should check, such as invented copy, design choices, or something you couldn't verify.
