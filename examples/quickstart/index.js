// Minimal Dbcube app. Run order:
//   npm install
//   npm run db:up      # start the docker Postgres
//   npm run setup      # create the table, seed it, generate types
//   npm start
const { dbcube } = require("dbcube");

async function main() {
  const db = dbcube.database("app");

  // read
  const active = await db
    .table("users")
    .where("status", "=", "active")
    .orderBy("name", "ASC")
    .get();
  console.log(`active users: ${active.map((u) => u.name).join(", ")}`);

  // write (insert always takes an array; returns the rows with generated ids)
  const [created] = await db
    .table("users")
    .insert([{ name: "Margaret Hamilton", email: `mh-${Date.now()}@example.com` }]);
  console.log(`inserted #${created.id}: ${created.name}`);

  // scoped update (a where() is required)
  await db.table("users").where("id", "=", created.id).update({ status: "vip" });

  // aggregation (returns a number)
  console.log(`total users: ${await db.table("users").count()}`);

  // cleanup
  await db.table("users").where("id", "=", created.id).delete();

  process.exit(0);
}

main().catch((err) => {
  console.error("error:", err.message);
  process.exit(1);
});
