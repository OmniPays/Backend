# Contributing to OmniPays Backend

## Setup

1. Copy `.env.example` to `.env` and provide real local/test values.
2. Start dependencies with `docker compose up --build` (or run Postgres/Redis locally).
3. Install dependencies with `yarn install`.

## Checks

Run before opening a PR:

```bash
yarn lint
yarn build
yarn test --runInBand
```

Run `yarn test:e2e` only when Postgres, Redis, and Mercury credentials are available.

## Guidelines

- Keep controllers thin and put business logic in services.
- Validate request inputs with DTOs.
- Do not log secrets or API keys.
- Keep migrations in `prisma/migrations` when schema changes.

## Pull requests

Include a short summary, test evidence, and any required env/config changes.
