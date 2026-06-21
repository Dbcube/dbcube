# Local databases (Docker)

Spin up a database to try Dbcube against — no manual install needed.

```bash
# from the repo root
docker compose -f docker/docker-compose.yml up -d postgres   # just Postgres
docker compose -f docker/docker-compose.yml up -d            # all engines
docker compose -f docker/docker-compose.yml down -v          # stop + wipe data
```

| Engine | Host:Port | User / Password | Database |
|---|---|---|---|
| PostgreSQL 16 | `127.0.0.1:35432` | `dbcube` / `dbcube` | `app` |
| MySQL 8 | `127.0.0.1:33306` | `root` / `dbcube` | `app` |
| MongoDB 7 | `127.0.0.1:37017` | — (replica set `rs0`) | `app` |

These match the connection strings in [`.env.example`](../.env.example).
Credentials are throwaway — **local development only**.
