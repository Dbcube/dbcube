// Scratch playground — a place to try Dbcube queries quickly.
// Not part of any build; edit freely and run with `node sandbox/playground.js`
// from a project that has `dbcube` installed and a dbcube.config.js.
//
//   cp -r examples/quickstart /tmp/try && cd /tmp/try && npm install
//   node /path/to/sandbox/playground.js   (or copy this file in)
const { dbcube } = require("dbcube");

async function main() {
  const db = dbcube.database("app");

  // ── try things here ──────────────────────────────────────
  const rows = await db.table("users").limit(5).get();
  console.log(rows);

  // const one = await db.table("users").find(1);
  // const n   = await db.table("users").where("status", "=", "active").count();
  // await db.batch((b) => {
  //   b.table("users").where("id", "=", 1).update({ status: "vip" });
  // });

  process.exit(0);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
