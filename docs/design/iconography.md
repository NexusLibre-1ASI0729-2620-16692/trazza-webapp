# Iconography

The application uses the **Material Icons** font, loaded from Google Fonts in `src/index.html`, through the `mat-icon` component.

## Usage

```html
<mat-icon>local_shipping</mat-icon>
```

## Icons already in use

| Icon | Typical meaning |
|:--|:--|
| `add` | Create a new item |
| `edit` | Edit an item |
| `check` | Confirm or accept |
| `cancel`, `block` | Cancel or reject |
| `send` | Send or submit |
| `local_shipping` | Vehicles and shipments |
| `storefront` | Merchant |
| `star` | Rating |
| `verified` | Verified user |
| `redeem` | Rewards |
| `warning` | Alert |
| `attach_file` | Attachment |
| `arrow_back`, `chevron_right` | Navigation |

## Rules

- Pair icons with text, or give icon-only buttons an `aria-label`.
- Use the same icon for the same action across the application.
- Size icons with the `mat-icon` size, not with font-size on parent elements, except in empty states where `3rem` is used.
- Icons that decorate text are hidden from assistive technology with `aria-hidden="true"`.
