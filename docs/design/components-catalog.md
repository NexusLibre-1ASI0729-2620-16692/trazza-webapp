# Shared Components Catalog

Reusable presentation components in `src/app/shared/presentation/components/`. All are standalone components.

| Component | Purpose |
|:--|:--|
| `layout` | Application shell with top bar, side menu and content area |
| `top-bar` | Top toolbar of the shell |
| `side-menu` | Navigation menu by user role |
| `footer-content` | Footer information |
| `language-switcher` | Switch between English and Spanish |
| `status-tag` | Colored tag for a status |
| `star-rating` | Star display and selection for ratings |
| `empty-state` | Message with icon when a list has no data |
| `confirm-dialog` | Dialog to confirm an action |
| `prompt-dialog` | Dialog that asks the user for a text |
| `base-form` | Common behavior for forms |
| `address-fields` | Fields to enter an address with its district |
| `map-picker` | Map to choose a location |
| `route-map` | Map that shows a route |

## Pipes

`trazza-date`, `trazza-date-time`, `trazza-time`, `trazza-number`, `trazza-money` and `initials` format values consistently with the active language.

## Rules

- Prefer an existing shared component before creating a new one.
- Components use `OnPush` change detection and signal inputs and outputs.
- Visible text always comes from translation keys.
