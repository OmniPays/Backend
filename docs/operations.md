# Operations

## Health checks

- `GET /health` returns service/database status and fails with `503` when the database is unavailable.
- `GET /ready` mirrors health for orchestrators that use a readiness probe.
- `GET /version` returns the running service name/version and supported networks.

## Caching

The API uses Redis (`REDIS_HOST`, `REDIS_PORT`) for aggregate response caching. Ensure Redis is reachable before serving traffic; cache misses fall back to upstream/DB work and may increase latency.

## Database

Run Prisma migrations before starting the service against a fresh database:

```bash
npx prisma migrate deploy
```

## Security

- Require `apiKey` on all non-Swagger routes.
- Restrict `CORS_ORIGINS` in production.
- Keep Mercury and database credentials in secret managers, not source control.
