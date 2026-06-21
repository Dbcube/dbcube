require("dotenv").config({ quiet: true });

// One connection named "app". Point DATABASE_URL at any engine — the same query
// code in index.js runs unchanged. Defaults to the docker Postgres.
module.exports = function (config) {
  config.set({
    databases: {
      app: {
        type: "postgres", // mysql | postgres | sqlite | mongodb
        config: {
          URL: process.env.DATABASE_URL || "postgresql://dbcube:dbcube@127.0.0.1:35432/app",
        },
      },
    },
  });
};
