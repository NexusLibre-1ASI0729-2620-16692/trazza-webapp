# Color Palette

Colors are defined as custom properties in `src/styles.css` under `:root` and mirrored in the Angular Material theme.

## Core colors

| Token | Value | Role |
|:--|:--|:--|
| `--trazza-ink` | `#131b2e` | Main text and headings |
| `--trazza-muted` | `#656a76` | Secondary text |
| `--trazza-line` | `#e1e4f3` | Borders and dividers |
| `--trazza-surface` | `#ffffff` | Panels and cards |
| `--trazza-accent` | `#0037b0` | Brand color, primary actions |
| `--trazza-soft` | `#e6ebff` | Soft brand background |
| `--trazza-map` | `#e8eef7` | Map placeholder background |

The page background is `#f7f8ff`.

## Feedback colors

| Role | Color | Soft background |
|:--|:--|:--|
| Success | `--trazza-success` `#1b7f3b` | `--trazza-success-soft` `#e3f5e8` |
| Warning | `--trazza-warn` `#9a5b00` | `--trazza-warn-soft` `#fff1d6` |
| Danger | `--trazza-danger` `#b3261e` | `--trazza-danger-soft` `#fde7e5` |
| Info | `--trazza-info` `#0037b0` | `--trazza-info-soft` `#e6ebff` |
| Neutral | `--trazza-neutral` `#434655` | `--trazza-neutral-soft` `#eef0f6` |

## Rules

- Use tokens instead of hexadecimal values in new styles.
- Pair each feedback color with its soft background.
- Never use color as the only way to convey meaning; add text or an icon.
