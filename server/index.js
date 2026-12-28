import "dotenv/config";
import fs from "fs";
import crypto from "crypto";
import express from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import { init, load, save, isValid } from "./db.js";

const dev = process.argv.includes("--dev");
const {
  ADMIN_EMAIL,
  ADMIN_PASSWORD_HASH,
  ADMIN_PATH = "/manage-auron-7x9",
  PORT = 5173,
} = process.env;
if (!ADMIN_PASSWORD_HASH) {
  console.error('Run "npm run setup" first.');
  process.exit(1);
}
const TTL = 60 * 60 * 1000,
  sessions = new Map();
const app = express();
app.set("trust proxy", 1);
app.use("/api", express.json({ limit: "8mb" }), (req, res, next) => {
  res.set("Cache-Control", "no-store");
  const o = req.get("origin");
  if (req.method !== "GET" && o && new URL(o).host !== req.get("host"))
    return res.sendStatus(403);
  next();
});
const token = (req) =>
  /(?:^|; )sid=([a-f0-9]+)/.exec(req.headers.cookie || "")?.[1];
const authed = (req) => sessions.get(token(req)) > Date.now();
const cookie = { httpOnly: true, sameSite: "strict", secure: !dev, path: "/" };

app.post(
  "/api/login",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    message: { error: "Too many attempts. Try again in 15 minutes." },
  }),
  async (req, res) => {
    const { email = "", password = "" } = req.body || {};
    const ok = await bcrypt.compare(String(password), ADMIN_PASSWORD_HASH);
    if (!ok || String(email).trim().toLowerCase() !== ADMIN_EMAIL)
      return res.status(401).json({ error: "Incorrect email or password." });
    const id = crypto.randomBytes(32).toString("hex");
    sessions.set(id, Date.now() + TTL);
    res.cookie("sid", id, { ...cookie, maxAge: TTL }).json({ ok: true });
  },
);
app.post("/api/logout", (req, res) => {
  sessions.delete(token(req));
  res.clearCookie("sid", cookie).json({ ok: true });
});
app.get("/api/session", (req, res) => res.json({ ok: authed(req) }));
const dbError = (res, e) => {
  console.error("Database error:", e.message);
  res.status(503).json({ error: "Database unavailable. Please try again." });
};
app.get("/api/portfolio", async (req, res) => {
  try {
    res.json(await load());
  } catch (e) {
    dbError(res, e);
  }
});
app.put("/api/portfolio", async (req, res) => {
  if (!authed(req)) return res.sendStatus(401);
  if (!isValid(req.body)) return res.sendStatus(400);
  try {
    await save(req.body);
    res.json({ ok: true });
  } catch (e) {
    dbError(res, e);
  }
});
app.use("/api", (req, res) => res.sendStatus(404));

let vite;
if (dev) {
  vite = await (
    await import("vite")
  ).createServer({ server: { middlewareMode: true }, appType: "custom" });
  app.use(vite.middlewares);
} else app.use(express.static("dist", { index: false }));

app.use(async (req, res) => {
  const page =
    req.path === "/" ? "home" : req.path === ADMIN_PATH ? "admin" : "404";
  let html = fs.readFileSync(dev ? "index.html" : "dist/index.html", "utf8");
  if (vite) html = await vite.transformIndexHtml(req.originalUrl, html);
  if (page !== "home") {
    res.set("X-Robots-Tag", "noindex, nofollow");
    html = html.replace(
      "<head>",
      `<head><meta name="robots" content="noindex, nofollow"><script>window.__PAGE__='${page}'</script>`,
    );
  }
  res.status(page === "404" ? 404 : 200).send(html);
});
init().catch((e) => console.error("Database not ready:", e.message));
app.listen(PORT, "0.0.0.0", () => console.log(`Portfolio listening on ${PORT}`));
