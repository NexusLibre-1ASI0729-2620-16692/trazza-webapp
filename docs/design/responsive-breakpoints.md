# Responsive Breakpoints

The stylesheet uses a mobile-first approach with `min-width` media queries.

| Name | Minimum width | Used for |
|:--|:--|:--|
| Base | 320 px | Single-column layouts; the body has a `min-width` of 320 px |
| `sm` | 576 px | `.grid-3` becomes three columns |
| `md` | 768 px | `.span-*-md` grid utilities |
| `lg` | 1024 px | `.span-*-lg` grid utilities |

## Rules

- Write styles for small screens first and add `min-width` queries for larger ones.
- Use the 12-column `.trazza-grid` with span classes instead of fixed widths.
- Check every new view at 320 px, 768 px and 1024 px.
- Avoid horizontal page scrolling; tables should scroll inside their own container.
