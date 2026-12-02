# Folder Structure

## Repository root

| Path | Content |
|:--|:--|
| `src/app/` | Application code organized by bounded context |
| `src/environments/` | API base URL and endpoint paths |
| `public/` | Static assets, logo and translation files |
| `public/i18n/` | `en.json` and `es.json` translation dictionaries |
| `server/` | Fake REST API with `json-server` |
| `docs/` | Architecture decisions, diagrams and guides |

## Bounded contexts

`src/app/` contains one folder per bounded context of the Trazza domain model:

| Folder | Bounded context |
|:--|:--|
| `iam` | IAM & Profiles |
| `matchmaking` | Matchmaking & Routing (core domain) |
| `execution` | Service Execution & Monitoring |
| `billing` | Payment & Billing |
| `reputation` | Loyalty & Reputation |
| `shared` | Shared kernel, base infrastructure and reusable presentation pieces |

## Layers inside a bounded context

```text
src/app/<bounded-context>/
├── domain/          # Entities, value objects, commands and domain services
├── application/     # Signal-based stores that orchestrate use cases
├── infrastructure/  # Resources, responses, assemblers, endpoints and API facades
└── presentation/    # Standalone components, views and routes
```

## Dependency rule

Dependencies point inward: `presentation` uses `application`, `application` uses `domain` and `infrastructure`, and `domain` does not depend on Angular, HTTP or the user interface.

## Shared presentation pieces

`src/app/shared/presentation/` holds reusable components such as the layout, top bar, side menu, language switcher, status tag, star rating and map components, plus pipes for dates, numbers and money.
