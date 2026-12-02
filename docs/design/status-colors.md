# Status Colors

Statuses that come from the API are shown with the `app-status-tag` component. It maps each status to a severity, and the severity picks the tag color.

## Severities

| Severity | Class | Meaning |
|:--|:--|:--|
| `success` | `.tag-success` | Completed or positive outcome |
| `info` | `.tag-info` | In progress or informational |
| `warn` | `.tag-warn` | Needs attention |
| `danger` | `.tag-danger` | Failed, rejected or cancelled |
| `secondary` | `.tag-secondary` | Neutral or inactive |

## Mapping

| Severity | Statuses |
|:--|:--|
| `success` | COMPLETED, MATCHED, DELIVERED, ACCEPTED, CONFIRMED, RESOLVED, ACTIVE, PAID, SETTLED, PAID_EXTERNALLY, VALIDATED, AVAILABLE |
| `info` | PUBLISHED, IN_PROGRESS, OPEN, IN_TRANSIT, PICKED_UP, MARKED_PAID, LOANED |
| `warn` | FULL, PENDING, IN_REVIEW, PAST_DUE, SUBMITTED |
| `danger` | CANCELLED, REJECTED, FAILED, DISPUTED |
| `secondary` | EXPIRED, SCHEDULED, INACTIVE, REFUNDED, WAIVED, NOT_SUBMITTED |

Any status not listed uses `secondary`.

## Labels

The tag text comes from the translation key `statuses.<STATUS>`, so every new status needs an entry in both `public/i18n/en-US.json` and `public/i18n/es-419.json`.
