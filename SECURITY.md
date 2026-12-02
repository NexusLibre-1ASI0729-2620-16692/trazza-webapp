# Security Policy

## Supported versions

Security fixes are applied to the latest released version of the Trazza web application, published from the `main` branch.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Report it privately to the NexusLibre maintainers through the GitHub private vulnerability reporting feature of this repository, or contact a maintainer directly. Include:

- A description of the problem and its impact.
- Steps to reproduce it.
- The affected version or commit.

The team will acknowledge the report, assess it and publish a fix in a patch release when it is confirmed.

## Handling of secrets

- Never commit credentials, tokens or personal data.
- Environment values live in `src/environments/`; only public endpoint paths and base URLs belong there.
