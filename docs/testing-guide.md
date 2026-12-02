# Testing Guide

Unit tests use Karma and Jasmine through the Angular `@angular/build:karma` builder.

## Run the tests

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

Use `npm test` alone to run in watch mode with the Chrome window.

## Where tests live

Specs sit next to the file they verify and end with `.spec.ts`.

| Layer | What to test |
|:--|:--|
| `domain` | Invariants, value objects, entity behavior and domain services |
| `application` | Store state changes, computed signals and use-case flows with a faked API |
| `infrastructure` | Assemblers and API facades |
| `presentation` | Components and routes |

## Conventions

- Name each test with the behavior it verifies.
- Keep one topic per test.
- Test domain code without Angular testing utilities.
- Fake HTTP access instead of calling a real server.
- Do not change production code only to make a test pass; fix the cause.

## Before opening a pull request

Run lint, tests and the production build, as listed in [../CONTRIBUTING.md](../CONTRIBUTING.md).
