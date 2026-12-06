# Task Manager

Practical Assignment 1 — Team Project – IT. Student ID: **73438**.

Vanilla HTML, CSS and JavaScript frontend using the Supabase REST API and PostgreSQL. No build step or separate backend is required.

## Links

- Repository: https://github.com/valeriia73438/vistula-task-manager
- Application: https://valeriia73438.github.io/vistula-task-manager/
- Contributor page (after partner PR): https://valeriia73438.github.io/vistula-task-manager/contribution.html
- Contributor JSON (after partner PR): https://valeriia73438.github.io/vistula-task-manager/contribution.json

The requested account is `valeriia73438`. The assignment specifies `vistula-team-project-73438`; confirm acceptance with the instructor or use the required dedicated account and update these links.

## Setup

1. Create a separate Supabase demo project, containing test data only.
2. Run `setup.sql` in its SQL Editor. It enables RLS and explicitly grants public CRUD access to this demonstration table.
3. Replace the placeholders in `config.json` with the Project URL and **publishable** key (`sb_publishable_...`). Keep `tableName` equal to `tasks`. Never add a secret/service role key or database password.
4. Create a public repository named `vistula-task-manager` and put these files in the root of its `main` branch.
5. In repository Settings → Pages, choose Deploy from a branch → `main` → `/ (root)` → Save.
6. Open the published URL and verify all operations below.

For local development, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Opening `index.html` directly as a file does not support fetching the configuration reliably.

## Features and REST API

List all tasks, create, edit, toggle completion, and delete. The form handles both creation and editing. Errors are displayed in `status-message`. Task text is inserted using `textContent`.

Base URL: `SUPABASE_PROJECT_URL/rest/v1`. Requests use the public key in the `apikey` header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/tasks?select=*&order=id.asc&limit=100&offset=0` | Read tasks (paginated until empty) |
| GET | `/tasks?id=eq.1&select=*` | Read one task through the REST API |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks?id=eq.1` | Edit title/description or completion |
| DELETE | `/tasks?id=eq.1` | Delete a task |

This is an unauthenticated public demonstration: visitors share the same tasks and can modify or delete them. Use test data only.

## Deployment status

GitHub Pages is enabled from the root of `main`. The Supabase demonstration project is configured, `tasks` has been created, RLS is enabled, and public CRUD policies are installed. Live REST API checks and the deployed website CRUD flow passed on 6 December 2026: create, refresh/persistence, edit, complete/incomplete, delete, and refresh after deletion. Temporary verification tasks were removed. Team collaboration is still pending.

## Team collaboration — pending

`contribution.html` and `contribution.json` are intentionally absent initially. A different student must add them in an incoming Pull Request from their own dedicated account. The JSON must contain **their** student ID. The receiving repository owner must review and merge it.

I must also fork my partner's repository and add these two files there through a Pull Request, using **73438** in their `contribution.json`. My partner must review and merge that PR.

Replace the following pending entries with the actual merged PR URLs:

- Outgoing PR to partner repository: **PENDING**
- Incoming PR from partner: **PENDING**
- Partner student ID: **PENDING**

## Acceptance checklist

- [x] Valid Supabase configuration saved; table and RLS policies created.
- [x] GitHub Pages serves the application from `main` root.
- [x] Existing tasks load from Supabase.
- [x] Add a task and refresh: the task persists.
- [x] Edit title and description and refresh: edits persist.
- [x] Mark complete and incomplete; both persist after refreshing.
- [x] Delete and refresh: the task stays deleted.
- [ ] Network/API failures produce a useful message (mock error path passed; live failure not simulated).
- [x] GET `/tasks?id=eq.ID&select=*` returns the created task.
- [ ] Partner's merged PR adds a working page and JSON.
- [ ] Show Contributor fetches the JSON and displays the partner's ID.
- [ ] My outgoing PR is merged by my partner.
- [ ] Both merged PR URLs appear above.
- [ ] Required account naming has been resolved.

Submit **only the deployed main application URL** in Platon after completing the checklist.

## References

- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
