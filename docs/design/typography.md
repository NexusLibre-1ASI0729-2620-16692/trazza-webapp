# Typography

## Font family

The application uses **Inter**, loaded from Google Fonts in `src/index.html` with weights 400, 500, 600 and 700. The fallback stack is `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI` and `sans-serif`.

Angular Material is configured with Inter as both its plain and brand family.

## Text styles

| Use | Class or source | Size | Weight |
|:--|:--|:--|:--|
| Page title | `.trazza-page-header h1` | 1.5rem | 700 |
| Key figure | `.trazza-kpi` | 2rem | 700 |
| Overline label | `.trazza-overline` | 0.72rem, uppercase, 0.08em spacing | 700 |
| Large text | `.text-lg` | larger than body | |
| Small text | `.text-sm` | smaller than body | |
| Extra small text | `.text-xs` | smallest utility size | |
| Body | Material `body-medium` | theme default | 400 |
| Tag | `.trazza-tag` | 0.75rem | 600 |

Weight helpers: `.bold` and `.semibold`.

## Rules

- Use sentence case for headings and buttons.
- Keep one `h1` per page.
- Secondary text uses the muted color, not a smaller size alone.
- Do not add new font families.
