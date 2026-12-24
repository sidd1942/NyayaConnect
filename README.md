# NyayaConnect V3 — React, Node.js, Express and MySQL

**Technology stack**
- Frontend: React.js with Vite
- Backend: Node.js with Express.js
- Database: MySQL Server
- Database driver: `mysql2`
- Authentication: JWT and `bcryptjs`

There are no PHP source files or PHP runtime requirements in this project. The application is served by Node.js/Express; MySQL Server provides the database.

## Quick start (Windows)

1. Extract the ZIP to a normal folder, for example `D:\NyayaConnect`. Open the extracted `NyayaConnect_V3` folder in VS Code.
2. Install **Node.js 22 or later** (npm is included).
3. Install **MySQL Community Server 8.x** and **MySQL Workbench**. Start the MySQL Server service on port `3306` and create/know your MySQL username and password. In Workbench, create a connection to that same server (typically hostname `127.0.0.1`, port `3306`, your MySQL username), then test the connection.
4. Open `server/.env.example`, copy it to `server/.env`, and set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` to exactly the same MySQL Server connection details used in Workbench. Keep `DB_NAME=nyayaconnect_demo`. Do not share or commit `.env`.
5. Open MySQL Workbench, connect to your local MySQL Server, open a SQL tab, and execute `database/schema.sql` followed by `database/seed.sql` if you want to initialize the database manually. Alternatively, run `npm run prepare:local` from the project root; the Node.js setup script creates the database, tables and starter records automatically. Do not run both initialization methods unnecessarily. The setup command also installs frontend/backend dependencies, generates a local JWT secret and builds React. Internet access is needed for the first npm install.
6. Run `npm start` in the same terminal and open **http://localhost:5000/**.
7. Register a user and log in. Data is stored in MySQL Server, not in browser storage.

Alternatively, double-click `SETUP.bat` for dependency/database setup and then `START.bat` for the development servers (Vite at port 5173 and Express at port 5000). For the single-server built version, use `INSTALL_AND_BUILD.bat` followed by `RUN_WEBSITE.bat`.

Do not open `client/index.html` directly or use VS Code Live Server. React is built and served through the Node.js application.

## Admin

Register a local account using your own email and a strong password. In the root terminal run:

```bash
npm --prefix server run admin -- your-email@example.com
```

Replace the sample email with the exact registered address. Log out and sign back in. The server checks the database role on every protected API. Admin can edit mandatory categories, add/edit/delete rights and schemes, assign category relationships, review dates, view users and statistics. No administrator account is created automatically and public admin registration is not available.

## MySQL database

The application connects directly to the same MySQL Server instance that you open in MySQL Workbench, using the Node.js `mysql2` driver. Workbench is the SQL editor/client; MySQL Server is the actual database engine. The setup script creates the `nyayaconnect_demo` database, its tables and starter records. The portable SQL files are in `database/`:
- `schema.sql` — database table definitions
- `seed.sql` — starter categories, rights and scheme records
- `nyayaconnect_demo.sql` — combined import for manual database setup

You can manage the database with MySQL Workbench (optional) or the MySQL command-line client. To inspect records in Workbench, connect to the local MySQL Server and select the `nyayaconnect_demo` schema. To back up the database, use Workbench's Data Export feature or `mysqldump`.

The eight tables are `users`, `categories`, `rights`, `schemes`, `right_categories`, `scheme_categories`, `bookmarks` and `feedback`. Re-running setup restores missing starter items by title, so do not rerun it after intentionally deleting seed items unless you want those restored.

## Troubleshooting

- `ECONNREFUSED`: make sure the MySQL Server service is running and `DB_HOST`/`DB_PORT` in `server/.env` are correct.
- `Access denied for user`: check `DB_USER` and `DB_PASSWORD`; the user must have permission to create/use `nyayaconnect_demo` during initial setup.
- Port 5000 or 5173 in use: stop the old project's processes. The Vite proxy expects backend port 5000. If changing backend port, update `client/vite.config.js` as well.
- `npm` not recognized: install Node.js and reopen VS Code. First dependency installation requires internet access.
- Blank pages or API error: check the terminal windows. Visit http://localhost:5000/api/health to check the backend and database.
- `npm run build` generates the frontend bundle. `npm start` serves it together with the API at port 5000. See `docs/MYSQL-WORKBENCH.md` for the Workbench connection and query workflow, and `docs/DEPLOYMENT.md` for hosting guidance.

## Project layout

```text
NyayaConnect_V3/
  client/                  React frontend (Vite, components, chatbot, styles)
  server/                  Node.js/Express backend, API routes and MySQL connection
  database/                MySQL schema and starter records
  docs/                    API, ER diagram, deployment and testing notes
  SETUP.bat                First-time dependency and database setup
  START.bat                Run frontend and backend in development mode
  INSTALL_AND_BUILD.bat    Install dependencies and build React
  RUN_WEBSITE.bat          Run the built application
```

## Data and review limitations

The seven categories each contain five rights and five scheme/programme guides. Some entries are umbrella programmes, service portals or entitlements rather than standalone cash schemes. The seed is introductory academic content, not a verified catalogue of open applications. The official source URLs include government directories as well as direct pages. Each legal provision, eligibility rule, current enrollment window and Kannada translation has not been individually professionally reviewed. Review dates are NULL and the UI shows a review-pending notice. The portal does not provide legal advice, determine eligibility or process official applications.

## Testing status

Backend JavaScript syntax, frontend module parse/transpile and local import/name checks, seed counts, and five mocked support route tests were checked in the authoring environment. A live MySQL service and installed dependencies were not available there, so installation, frontend compilation, database import, browser and end-to-end tests must be run on your machine. Follow `docs/TESTING.md`.

## Application features

- React pages for Home, About, Categories, browse/detail pages, Login, Register, Dashboard, Saved, Profile, Contact, Help and administration.
- Keyword-based information assistant that searches existing MySQL records in either language. It is not a generative AI chatbot and does not need an external AI API key.
- Contact form that stores feedback in MySQL; admins can review submissions.
- Express routes for authentication, catalog, bookmarks, administration and support.
- JWT-based authentication and password hashing with `bcryptjs`.

This is an academic demonstration, not a production-certified legal service. Review legal/scheme content and security before public deployment.
