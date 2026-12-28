import fs from "fs";
import readline from "readline/promises";
import bcrypt from "bcryptjs";

const envPath = ".env";
let existing = fs.existsSync(envPath)
  ? fs.readFileSync(envPath, "utf8")
  : "";

if (/^ADMIN_PASSWORD_HASH=/m.test(existing)) {
  console.log("Admin password already configured.");
  process.exit(0);
}

const getValue = (key) => {
  const match = existing.match(new RegExp(`^${key}=(.*)$`, "m"));
  return match ? match[1].replace(/^['"]|['"]$/g, "").trim() : "";
};

let email = process.env.ADMIN_EMAIL || getValue("ADMIN_EMAIL");
let pw = process.env.ADMIN_PASSWORD;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

if (!email) email = await rl.question("Admin email: ");

if (!pw) {
  pw = await rl.question("New admin password (12+ characters): ");
}

rl.close();

if (!email || !pw || pw.length < 12) {
  console.error("Email and a 12+ character password are required.");
  process.exit(1);
}

const values = {
  ADMIN_EMAIL: email.trim().toLowerCase(),
  ADMIN_PASSWORD_HASH: `'${bcrypt.hashSync(pw, 12)}'`,
  ADMIN_PATH: "/manage-auron-7x9",
  PORT: "5173",
};

for (const [key, value] of Object.entries(values)) {
  const regex = new RegExp(`^${key}=.*$`, "m");
  if (regex.test(existing)) {
    existing = existing.replace(regex, `${key}=${value}`);
  } else {
    existing += `${existing.endsWith("\n") || !existing ? "" : "\n"}${key}=${value}\n`;
  }
}

fs.writeFileSync(envPath, existing);
console.log("Admin settings saved. Existing DATABASE_URL preserved.");