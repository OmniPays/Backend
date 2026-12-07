# Security Policy

## Reporting

Report security issues privately to the OmniPays maintainers. Avoid public disclosure until a fix is available.

## Operational guidance

- Keep `API_KEY`, Mercury, database, and Redis credentials in environment variables only.
- Restrict `CORS_ORIGINS` to trusted frontends in production.
- Run behind TLS and private networking for database/Redis access.
- Rotate credentials if exposure is suspected.
