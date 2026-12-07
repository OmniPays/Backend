# Operations

## Health

`GET /` returns service health and database connectivity status (HTTP 200 when DB connected, 503 otherwise).
`GET /health` is an alias for monitors.
`GET /ready` returns the same connectivity-backed readiness signal.

## Startup

- Apply migrations: `yarn prisma migrate deploy`
- Start service: `yarn start:prod`
- Import subscriptions manually when needed: `POST /update_database?network=<TESTNET|MAINNET>`

## Security

- Require `API_KEY` on all routes.
- Set strict `CORS_ORIGINS` in production.
- Keep DB/Redis private.
