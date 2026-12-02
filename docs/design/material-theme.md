# Angular Material Theme

The theme is defined in `src/material-theme.scss` with Angular Material 3.

## Base theme

| Setting | Value |
|:--|:--|
| Primary palette | Blue |
| Tertiary palette | Azure |
| Typography | Inter for plain and brand families |
| Density | -1 (compact) |
| Color scheme | Light |

## System color overrides

The theme sets these Material system tokens to Trazza colors:

| Token | Value |
|:--|:--|
| `--mat-sys-primary` | `#0037b0` |
| `--mat-sys-on-primary` | `#ffffff` |
| `--mat-sys-primary-container` | `#e6ebff` |
| `--mat-sys-on-primary-container` | `#0037b0` |
| `--mat-sys-surface` | `#f7f8ff` |
| `--mat-sys-secondary-container` | `#e6ebff` |
| `--mat-sys-on-secondary-container` | `#0037b0` |

## Component overrides

| Component | Override |
|:--|:--|
| Toolbar | White background, text `#131b2e` |
| Sidenav | White container, `#f7f8ff` content |
| Outlined card | White container, `#e1e4f3` outline |
| Buttons | 8 px corner radius |
| Outlined form field | 8 px corner radius |

## Extra styles in `styles.css`

- `.danger-button` uses `#b3261e` for serious filled buttons.
- `.warn-button` uses `#c2410c` for cautionary buttons.
- `.trazza-snackbar-success` and `.trazza-snackbar-error` color the snackbars.

## Rule

Change the look of Material components through the overrides in this file, not with `::ng-deep` in components.
