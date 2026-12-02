# Accessibility Guidelines

## Color and contrast

- Text uses `--trazza-ink` on light surfaces; secondary text uses `--trazza-muted`.
- Tags pair each severity color with its soft background; keep that pairing.
- Do not rely on color alone. Statuses always include a text label.

## Keyboard and focus

- Every interactive element must be reachable and usable with the keyboard.
- Keep the visible focus indicator that Angular Material provides.
- Dialogs trap focus and close with `Escape`.

## Semantics

- Use buttons for actions and links for navigation.
- Keep one `h1` per page and a logical heading order.
- Give icon-only buttons an `aria-label` translated from the dictionaries.
- Use the `.sr-only` class for text meant only for screen readers.

## Forms

- Every field has a visible label through `mat-form-field`.
- Validation messages are translated and shown next to the field.

## Language

- The `lang` attribute of the page starts as `en`; the active language is kept by the translation service.
- Dates, numbers and money follow the locale of the active language.
