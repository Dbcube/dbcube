# Quickstart example

The smallest runnable Dbcube app: connect, define a table, query.

```bash
npm install
npm run db:up     # start a local Postgres (Docker) — or set DATABASE_URL to your own
npm run setup     # create the table from .cube, seed it, generate types
npm start         # run index.js
```

What each file is:

- `dbcube.config.js` — the `app` connection (reads `DATABASE_URL`).
- `dbcube/users.table.cube` — the table, declared as code.
- `dbcube/users.seeder.cube` — sample rows.
- `index.js` — read / insert / update / count.

Want more? See the full
[examples repo](https://github.com/Dbcube/examples) (TypeScript feature tour +
real-world use cases) and the [docs](https://dbcube.dev).
