# UI States

How the interface communicates the state of the data and of user actions.

## Empty state

Use `app-empty-state` when a list has no items. It centers a message with a `3rem` icon in the accent color (`.trazza-empty`) and, when useful, a call to action.

## Inline messages

`.trazza-message` is a padded box with an 8 px radius for notices inside a page. Combine it with a feedback color and its soft background.

## Snackbars

| Class | Use | Color |
|:--|:--|:--|
| `.trazza-snackbar-success` | Action completed | `#1b7f3b` |
| `.trazza-snackbar-error` | Action failed | `#b3261e` |

Snackbars are shown through the shared feedback service so that the text is translated.

## Confirmations

Actions that cannot be undone ask for confirmation with `confirm-dialog`. Buttons use `.danger-button` for serious actions such as reporting an incident, and `.warn-button` for cautionary ones such as rejecting or cancelling a proposal.

## Rules

- Always show an empty state instead of a blank area.
- Show errors with a translated message that says what to do next.
- Confirm before deleting or cancelling.
