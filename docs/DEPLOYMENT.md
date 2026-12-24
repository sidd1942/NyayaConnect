# Deploy NyayaConnect

## Local development (MySQL Server)

1. Install Node.js 22+ and MySQL Community Server 8.x.
2. Start MySQL Server and connect to it in MySQL Workbench. Copy `server/.env.example` to `server/.env` and configure the exact same database host, port, username and password used by Workbench. Keep `DB_NAME=nyayaconnect_demo`. See [MySQL Workbench guide](MYSQL-WORKBENCH.md).
3. In the project root terminal, run `npm run prepare:local` to install packages, initialize/seed MySQL and build React.
4. Run `npm start` and browse http://localhost:5000/. Deep links such as `/categories/1` and `/login` work.
5. Register a user and promote it to admin with `npm --prefix server run admin -- YOUR_EMAIL`.
6. Run `npm run smoke` for read-only live checks.

MySQL Workbench is the SQL client used by the developer to execute and inspect queries. The app connects to the same MySQL Server instance through the Node.js `mysql2` driver. Workbench is not a runtime dependency; MySQL Server must remain running. No PHP, Apache, XAMPP or phpMyAdmin components are used or required.

## Public hosting (Node-capable host and MySQL required)

The frontend and backend are served together, on one origin, by Express. A static-only host cannot run this server and database as-is. Use a Node-capable host or container host plus managed MySQL.

- Upload the extracted source folder to a private repository or hosting provider. Do not commit `.env`, passwords, or private SQL exports.
- Provision a private MySQL database and import `database/schema.sql` followed by `database/seed.sql` using a MySQL client or administration tool. Use utf8mb4.
- Create a runtime database user with only SELECT, INSERT, UPDATE, DELETE permissions for this application, after an administrator imports the schema. Restrict access to the app server. Configure TLS with the provider's CA if needed.
- Set environment variables on the host (not in the browser): DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET (random 48 bytes or more), HOST=0.0.0.0, NODE_ENV=production, SERVE_WEB=1. Set DB_SSL=1 and optional DB_SSL_CA for verified DB TLS. Set TRUST_PROXY=1 only when a trusted reverse proxy is exactly one hop in front of the application and sanitizes forwarded headers.
- Build command: `npm --prefix server install && npm --prefix client install && npm run build`
- Start command: `npm start`
- Alternatively build the included Dockerfile and supply those environment variables through your container platform; it expects an already initialized external MySQL database.
- Enable HTTPS at the hosting proxy, configure the port, then visit `/api/health`. Run `npm run smoke` against the deployed URL.
- Register and promote the admin from a trusted hosting terminal (`node server/promote.js YOUR_EMAIL`). Back up the database regularly.

This is an academic demo, not production-certified. Review authentication, session storage, privacy obligations, operational security, accessibility and legal/scheme content before public deployment.
