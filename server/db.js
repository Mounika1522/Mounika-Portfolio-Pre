import "dotenv/config";
import fs from "fs";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  connectionTimeoutMillis: 15000, // Neon may need a few seconds to wake
  idleTimeoutMillis: 30000,
});
pool.on("error", (e) => console.error("Database connection lost:", e.message));

const schema = fs.readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
let ready;
export const init = () =>
  (ready ||= pool.query(schema).catch((e) => {
    ready = undefined; // try again on the next request
    throw e;
  }));

export const isValid = (d) =>
  Boolean(d?.personal && d.theme) &&
  ["skills", "projects", "experience", "education"].every((k) => Array.isArray(d[k]));

export async function load() {
  await init();
  const { rows } = await pool.query("SELECT data FROM portfolio WHERE id = 1");
  return rows[0]?.data ?? null;
}

// One statement, so the history copy and the new data succeed or fail together
export async function save(data) {
  await init();
  await pool.query(
    `WITH old AS (
       INSERT INTO portfolio_history (data)
       SELECT data FROM portfolio WHERE id = 1 AND data IS DISTINCT FROM $1::jsonb
     )
     INSERT INTO portfolio (id, data) VALUES (1, $1::jsonb)
     ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
    [JSON.stringify(data)],
  );
}