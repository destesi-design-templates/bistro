# Skill: Bistro style

Read when: changing the look of, adding a section to, or creating a page on a shop started from the Bistro template.

Bistro is the good neighbourhood place with a printed menu: white paper, warm black ink, a short tomato cover, and the catalogue set as a menu that reads well on a hungry phone.

## CSS tokens (`src/theme.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--shop-bg` | `#ffffff` | Page |
| `--shop-ink` | `#1c1512` | Warm black text |
| `--shop-muted` | `#66594f` | Sizes, quiet lines |
| `--shop-line` | `#e6ded6` | Menu rules |
| `--shop-surface` | `#f7f2ec` | Ship-to bar, footer, photo ground |
| `--shop-field-border` | `#8f8278` | Inputs and option outlines |
| `--bistro-tomato` | `#c92a12` | Cover, announcement, wordmark, row hover |
| `--bistro-basil` | `#1f5a3a` | The call-to-action band, used once |
| `--bistro-butter` | `#fff1c9` | Badges and hover highlight |
| `--shop-font-body` | `'DM Sans', sans-serif` | Copy and prices |
| `--shop-font-display` | `'Bricolage Grotesque', sans-serif` | Headings (800) and dish names (600) |
| `--shop-radius-button` | `999px` | Fully round buttons |
| `--shop-radius-card` | `12px` | Photos |
| `--shop-section-y` | `72px` | Section spacing |
| `--shop-gutter` | `clamp(20px, 4vw, 64px)` | Side gutter |
| `--bistro-header` | `65px`, `97px` on phone | Header height; the category tabs stick under it |

Demo accent `--shop-accent: #c92a12` (`--shop-accent-ink: #ffffff`). A live shop replaces it: it only paints primary buttons and the pressed chip on white.

## Type and layout

- `h1, h2`: weight `800`, `-0.03em`, line-height `.95`. Cover `clamp(44px, 6vw, 96px)`. Dish names `20px` (`19px` phone), prices `16px` `600`. Nothing under `14px`, no uppercase.
- No shadows and no boxed cards. Rows are separated by `1px` rules.
- **Menu** (`product_grid`, category and search pages): each product is a row, name and price left, `112px` square photo right (`96px` phone). Two columns above `900px`, one below. The badge is a butter pill above the name (full width of the row at `900px` and below). Text is centred against the photo; in two columns a pair with a badge aligns to the top so names line up. The whole row is the link.
- **Carousel and suggestions** keep big square photos (3.5 visible on desktop, 1.4 on phone), arrows on the title row. On phone the badge sits under the photo.
- **Product page:** the photo keeps its natural shape (`max-height: min(110svh, 1000px)`). Everything shares the gutter edges; nothing bleeds past them.
- `.shop` is a `100svh` flex column, so the footer stays at the bottom of short pages.
- **Cover** (`hero`, `split`): tomato block about `60svh`, white text, white button, photo to the top, right and bottom edges. On phone the photo is a `16:10` strip on top.

## Extending safely

- Keep flat `<Section section={{ id, type, props }} />` literals in `src/pages.jsx`, unique ids, no `.map(`.
- On tomato or basil use white text and a white button with ink text, never the accent. Keep basil for one band per page.
- Put new rules inside `@layer components` in `src/theme.css`.
- Copy stays generic for food: never invent delivery times, ingredients, origin, discounts or reviews unless the merchant states them.
