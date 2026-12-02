# Getting Started

This guide takes you from a fresh clone to a running Trazza web application.

## Prerequisites

- Node.js (Active LTS or a modern version supported by Angular 22)
- npm
- Google Chrome, required to run the unit tests in headless mode

## Install

```bash
git clone https://github.com/NexusLibre-1ASI0729-2620-16692/trazza-webapp.git
cd trazza-webapp
npm install
```

## Run the application

```bash
npm start
```

The Angular development server runs at `http://localhost:4200`. The API base URL is defined in `src/environments/`; see [environments.md](environments.md).

## Run the fake API

```bash
npm run server
```

The fake API is served by `json-server` on port 3000. See [fake-api.md](fake-api.md).

## Quality commands

| Command | Purpose |
|:--|:--|
| `npm run lint` | Run ESLint over the project |
| `npm test -- --watch=false --browsers=ChromeHeadless` | Run the unit tests once |
| `npm run build` | Build the production bundle |
| `npm run watch` | Build in development mode and rebuild on changes |

## Next steps

- Read [folder-structure.md](folder-structure.md) to learn how the code is organized.
- Read [../CONTRIBUTING.md](../CONTRIBUTING.md) before opening a pull request.
