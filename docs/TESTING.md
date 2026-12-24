# Local acceptance test checklist

Status: not yet executed against a real MySQL instance. Run these after setup; report any failure rather than marking it passed.

1. `npm run build`: Vite production build should succeed.
2. Open `/api/health` at port 5000: expect `{ "status": "ok" }`.
3. Homepage: 7 categories, 35 rights, 35 programmes; open every category and check five of each.
4. Register a new account; check users table; stored password must be a hash. Attempt mismatching passwords, invalid email and duplicate email; expect errors.
5. Sign in with wrong then correct password. Confirm dashboard/profile. Refresh. Logout. Navigate to dashboard while logged out; expect login redirection.
6. Search PM-KISAN, then ರೈತ; verify correct matching list and empty-state search. Filter schemes by category and government. Switch Kannada and refresh.
7. Save a right and a scheme, open saved items and remove each. Register a second user: it must not see the first account's bookmarks.
8. Ordinary user: visit `/admin`, expect dashboard redirect; direct admin API with ordinary user's token should return 403. Unauthenticated request should return 401.
9. Promote a test account with admin CLI, log out/in. View counts/users. Add a test right, map it to a category, check category page, edit, then delete the test entry. Repeat for scheme. Edit a category description and restore it. Invalid source URL and missing category should fail.
10. Click official links; confirm they point to official sites and verify current information. Use a narrow browser window (mobile width) to check navigation, form and tables.
11. Restart the application and confirm data persists. Stop MySQL; API should show a readable failure rather than exposing internal details. Restart MySQL.

Suggested demo sequence: home > Women > Kannada > scheme details > register/login > save > bookmarks > admin login > add/edit/delete test content > MySQL database tables. Never use real personal records for a public demonstration.

## Expanded edition
Static frontend syntax and local names/import checks passed for 39 modules; backend syntax checks passed. Five isolated tests with a mocked DB passed for assistant search, empty queries, feedback insertion, invalid email and admin middleware attachment. Live tests to perform: submit Contact, confirm a row in the feedback table using MySQL Workbench or the MySQL client, open the admin Feedback tab, mark reviewed and refresh; open Ask Nyaya, search scholarship, click result, switch Kannada and try a Kannada term. These are not yet verified against a running MySQL Server installation.

## V3 tests
Run `npm test` for isolated route tests. After `npm run prepare:local` and `npm start`, run `npm run smoke` in another terminal for live read-only database/API and browser route checks. Manually verify profile editing, password changes (old token rejected), support finder, admin and all existing workflows.
