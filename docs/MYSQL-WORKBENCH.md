# MySQL Workbench connection guide for NyayaConnect

## 1. Start MySQL Server and connect Workbench

1. Install MySQL Community Server 8.x and MySQL Workbench.
2. Start the MySQL Server service.
3. Open MySQL Workbench and create/open a connection to the local server:
   - Connection method: Standard TCP/IP
   - Hostname: `127.0.0.1`
   - Port: `3306` (or your configured MySQL port)
   - Username: your MySQL account (for example, `root`)
   - Password: the password configured for that account
4. Click **Test Connection**, then open the connection.

## 2. Configure the Node.js backend to use that exact same server

Copy `server/.env.example` to `server/.env` and set the same server details that worked in Workbench:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=nyayaconnect_demo
PORT=5000
HOST=127.0.0.1
```

Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL password. If your Workbench connection uses a different host, port or username, use those same values here. Keep `server/.env` private; never put database credentials in React files.

## 3. Create the database and tables

Choose one initialization method:

**Method A — run SQL in Workbench**
1. In Workbench, open `database/schema.sql` and execute it.
2. Open `database/seed.sql` and execute it.
3. If the schema script expects the database to exist, create/select `nyayaconnect_demo` first:

```sql
CREATE DATABASE IF NOT EXISTS nyayaconnect_demo
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nyayaconnect_demo;
```

**Method B — use the project setup script**
From the project root, after configuring `server/.env`, run:

```bash
npm run setup
```

The Node.js setup script creates the `nyayaconnect_demo` database, schema and seed records. Do not run the two methods repeatedly without a reason.

## 4. Start the application

From the project root:

```bash
npm run prepare:local
npm start
```

Open `http://localhost:5000/`. The React frontend sends HTTP requests to the Express backend. Express uses `mysql2` to query the MySQL Server.

## 5. Verify that Workbench, backend and frontend use the same database

Run this in Workbench:

```sql
USE nyayaconnect_demo;
SELECT DATABASE();
SHOW TABLES;
SELECT COUNT(*) AS total_users FROM users;
SELECT * FROM categories;
```

To test a safe data change, add or update a test record using the actual columns in the selected table. For example, change a category description only after checking the table structure:

```sql
DESCRIBE categories;
```

Then refresh the matching page in NyayaConnect. The frontend gets data through the backend API, and the backend reads the current values from MySQL Server.

## Important architecture rule

MySQL Workbench is not the database server and is not an API. It is a desktop SQL client. The actual shared database is MySQL Server:

- MySQL Workbench → MySQL Server (manual SQL queries)
- React frontend → Express/Node.js API → MySQL Server (application data)
- Never connect browser-side React code directly to MySQL Server.
