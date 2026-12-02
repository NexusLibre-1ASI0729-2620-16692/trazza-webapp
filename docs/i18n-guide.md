# Internationalization Guide

The application uses `@ngx-translate/core` with English as the default language and Spanish as the second language.

## Dictionaries

| File | Language |
|:--|:--|
| `public/i18n/en-US.json` | English (default) |
| `public/i18n/es-419.json` | Spanish |

Both files must contain exactly the same keys.

## Rules

- Do not hardcode visible text in templates or code.
- Render text with the `translate` pipe:

```html
<h1>{{ 'dashboard.title' | translate }}</h1>
```

- Domain invariants throw translation keys such as `validation.*` or `matching.*`, and the presentation layer translates them.
- Route titles are translation keys, resolved by the title strategy.

## Adding a new text

1. Choose a key grouped by feature, for example `return-route.list-title`.
2. Add the English text to `public/i18n/en-US.json`.
3. Add the Spanish text to `public/i18n/es-419.json` under the same key.
4. Use the key in the template with the `translate` pipe.

## Language switcher

The `language-switcher` component in `src/app/shared/presentation/components/` changes the active language, and `locale.service.ts` keeps the locale used by the date, number and money pipes.
