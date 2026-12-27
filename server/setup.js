import fs from "fs";
import readline from "readline/promises";
import bcrypt from "bcryptjs";
if (
  fs.existsSync(".env") &&
  fs.readFileSync(".env", "utf8").includes("ADMIN_PASSWORD_HASH=")
)
  process.exit(0);
let email = process.env.ADMIN_EMAIL,
  pw = process.env.ADMIN_PASSWORD;
if (!pw) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  email = await rl.question("Admin email: ");
  pw = await rl.question(
    "New admin password (12+ characters, shown as you type): ",
  );
  rl.close();
}
if (!email || pw.length < 12) {
  console.error("Email and a 12+ character password are required.");
  process.exit(1);
}
fs.writeFileSync(
  ".env",
  `ADMIN_EMAIL=${email.trim().toLowerCase()}\nADMIN_PASSWORD_HASH='${bcrypt.hashSync(pw, 12)}'\nADMIN_PATH=/manage-auron-7x9\nPORT=5173\n`,
);
console.log("Saved .env. Admin page: /manage-auron-7x9");
