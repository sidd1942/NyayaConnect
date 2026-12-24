# API reference
Base URL: http://localhost:5000/api (Vite proxies /api). Protected endpoints accept `Authorization: Bearer <token>`. JSON bodies. IDs are positive integers. Item type is `right` or `scheme`.

| Method | Route | Access / function |
|---|---|---|
| GET | /health | DB connection check |
| POST | /auth/register | full_name, email, phone, password, confirm_password |
| POST | /auth/login | email, password; returns user and token |
| GET | /auth/me | Authenticated profile |
| GET | /categories?q= | public category search |
| GET | /categories/:id | public category details |
| GET | /items/:type?q=&category=&government= | public browse, search and filters |
| GET | /items/:type/:id | public item detail with category_ids |
| GET | /bookmarks | user's saved items |
| PUT | /bookmarks/:type/:id | save valid item (authenticated) |
| DELETE | /bookmarks/:type/:id | remove user's saved item |
| GET | /admin/stats | admin counters |
| GET | /admin/users | admin user directory, no password hashes |
| POST | /admin/items/:type | admin create, all fields in schema + category_ids array |
| PUT | /admin/items/:type/:id | admin update, same fields |
| DELETE | /admin/items/:type/:id | admin delete, related mappings/bookmarks cleaned |
| PUT | /admin/categories/:id | admin edit four text fields |

Password hashes use bcrypt; JWTs expire after four hours; role checks use DB state. SQL values are parameterized. Item/table names are chosen from fixed whitelists. Database errors do not disclose credentials. Admin changes with mappings use transactions. This is a localhost demo, not a production security audit.

## Support
- GET `/api/assistant?q=keyword` — returns matching category/right/scheme links from the database.
- POST `/api/contact` — accepts name, email, subject, message; saves feedback (rate limited).
- GET `/api/admin/feedback` — administrator feedback inbox.
- PUT `/api/admin/feedback/:id` — administrator marks feedback `new` or `reviewed`.

## V3 additions
- `PUT /api/auth/me`: protected; body `full_name`, `phone`; returns updated public user.
- `PUT /api/auth/password`: protected; body `current_password`, `new_password`, `confirm_password`; changes password and invalidates existing sessions.
- Website `/finder`: category and government filters using the existing catalog APIs; not an eligibility determination.
