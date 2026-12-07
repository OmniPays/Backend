# Backend Architecture

## Modules

- `AppModule`: bootstrap/config/cache/auth wiring.
- `PairsModule`: pair discovery/subscriptions and pool aggregation.
- `InfoModule`: pool/token stats, TVL, volume, and pricing endpoints.
- `EventsModule`: router/pool event queries.
- `PrismaModule`: PostgreSQL access and health checks.

## Request flow

HTTP request -> API key middleware -> controller DTO validation -> service -> Prisma/Mercury/cache -> response.

## Health

- `GET /` and `GET /health` report DB-backed health.
- `GET /ready` reports readiness for monitors.
