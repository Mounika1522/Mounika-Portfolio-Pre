# Portfolio
Needs Node 18 or newer.

    npm install
    npm run dev      # first run asks for an admin email and password

Public: http://localhost:5173  |  Admin: http://localhost:5173/manage-auron-7x9
Production: `npm run build` then `npm start` (serve over HTTPS).

- Backend: Express (server/index.js). Database: the file data/portfolio.json (back it up).
- Env: ADMIN_EMAIL, ADMIN_PASSWORD_HASH (bcrypt), ADMIN_PATH, PORT. To change the password, delete .env and run `npm run setup`.
- Sessions last 1 hour and are kept in memory, so a restart logs you out. 5 failed logins block for 15 minutes.
- Hosting needs a Node server with a persistent disk. Static or serverless hosting (such as a plain Vercel deploy) will not work as is.
- Old admin data in your browser (same address, localhost:5173) is loaded on first admin login; click Save & Publish to keep it.
