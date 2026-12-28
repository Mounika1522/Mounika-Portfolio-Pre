// npm run db:migrate -- [file.json | https://your-site.onrender.com] [--force]
import fs from "fs";
import { isDeepStrictEqual } from "util";
import { pool, load, save, isValid } from "../server/db.js";

const args = process.argv.slice(2);
const force = args.includes("--force");
const source = args.find((a) => a !== "--force") || "data/portfolio.json";

try {
  let data;
  if (source.startsWith("http")) {
    const res = await fetch(new URL("/api/portfolio", source));
    if (!res.ok) throw new Error(`Site answered ${res.status}`);
    data = await res.json();
    if (data) {
      fs.mkdirSync("data", { recursive: true });
      fs.writeFileSync(`data/backup-${Date.now()}.json`, JSON.stringify(data));
    }
  } else data = JSON.parse(fs.readFileSync(source, "utf8"));

  if (!isValid(data)) throw new Error("No valid portfolio data in the source. Nothing was changed.");
  if ((await load()) && !force)
    throw new Error("The database already has data. Add --force to replace it (the old copy goes to history).");
  await save(data);
  if (!isDeepStrictEqual(await load(), data)) throw new Error("Verification failed. Keep your JSON file.");
  console.log(`Migrated and verified: ${data.projects.length} projects, ${data.skills.length} skills. The source was not deleted.`);
} catch (e) {
  console.error("Migration stopped:", e.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}