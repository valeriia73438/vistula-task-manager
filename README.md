# Task Manager

Practical Assignment 1 — Team Project – IT. Student ID: **73438**.

Vanilla HTML, CSS and JavaScript frontend using the Supabase REST API and PostgreSQL. No build step or separate backend is required.

## Links

- Repository: https://github.com/valeriia73438/vistula-task-manager
- Application: https://valeriia73438.github.io/vistula-task-manager/
- Contributor page: https://valeriia73438.github.io/vistula-task-manager/contribution.html
- Contributor JSON: https://valeriia73438.github.io/vistula-task-manager/contribution.json

The account name `valeriia73438` and the outgoing statistics contribution are permitted for this submission, as confirmed by the student.

## Setup

1. Create a separate Supabase demo project, containing test data only.
2. Run `setup.sql` in its SQL Editor. It enables RLS and explicitly grants public CRUD access to this demonstration table.
3. Replace the placeholders in `config.json` with the Project URL and **publishable** key (`sb_publishable_...`). Keep `tableName` equal to `tasks`. Never add a secret/service role key or database password.
4. Create a public repository named `vistula-task-manager` and put these files in the root of its `main` branch.
5. In repository Settings → Pages, choose Deploy from a branch → `main` → `/ (root)` → Save.
6. Open the published URL and verify all operations below.

For local development, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Opening `index.html` directly as a file does not support fetching the configuration reliably.

## Upgrading an existing deployment for task colors

Before deploying the updated frontend, run the following in the existing Supabase project's SQL Editor:

```sql
alter table public.tasks add column if not exists color text not null default '#1754bc'
  check (color ~ '^#[0-9A-Fa-f]{6}

List all tasks, create, edit, choose a task color, toggle completion, and delete. The form handles both creation and editing. Errors are displayed in `status-message`. Task text is inserted using `textContent`.

Base URL: `SUPABASE_PROJECT_URL/rest/v1`. Requests use the public key in the `apikey` header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/tasks?select=*&order=id.asc&limit=100&offset=0` | Read tasks (paginated until empty) |
| GET | `/tasks?id=eq.1&select=*` | Read one task through the REST API |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks?id=eq.1` | Edit title/description/color or completion |
| DELETE | `/tasks?id=eq.1` | Delete a task |

This is an unauthenticated public demonstration: visitors share the same tasks and can modify or delete them. Use test data only.

## Deployment status

GitHub Pages is enabled from the root of `main`. The Supabase demonstration project is configured, `tasks` has been created, RLS is enabled, and public CRUD policies are installed. Live REST API checks and the deployed website CRUD flow passed on 6 December 2026: create, refresh/persistence, edit, complete/incomplete, delete, and refresh after deletion. Temporary verification tasks were removed. Both reciprocal collaboration PRs are merged.

## Team collaboration

Both reciprocal Pull Requests have been merged by their receiving repository owners:

- [Outgoing PR: Task statistics page — student 73438](https://github.com/73952id/vistula-task-manager-extended/pull/1). Author: `valeriia73438`; merged by `73952id`. Adds `statistics.html` to the partner's extended project. The statistics contribution is the permitted variation for this submission.
- [Incoming PR: Contributor page — student 73952](https://github.com/valeriia73438/vistula-task-manager/pull/1). Author: `73952id`; merged by `valeriia73438`. Adds `contribution.html` and `contribution.json` to this repository.
- Partner student ID: **73952**.

The contributor page fetches `contribution.json` when Show Contributor is clicked and displays the partner's student ID. These files were supplied through the partner's PR. The published page, JSON loading, displayed ID 73952, and navigation in both directions were verified on 6 December 2026. The outgoing statistics page was also verified on the partner's published website.

## Acceptance checklist

- [x] Valid Supabase configuration saved; table and RLS policies created.
- [x] GitHub Pages serves the application from `main` root.
- [x] Existing tasks load from Supabase.
- [x] Add a task and refresh: the task persists.
- [x] Edit title and description and refresh: edits persist.
- [x] Mark complete and incomplete; both persist after refreshing.
- [x] Delete and refresh: the task stays deleted.
- [x] Network/API failures produce a useful message (verified with a simulated API failure).
- [x] GET `/tasks?id=eq.ID&select=*` returns the created task.
- [x] Partner's merged PR adds a working page and JSON.
- [x] Show Contributor fetches the JSON and displays the partner's ID.
- [x] My outgoing PR is merged by my partner.
- [x] Both merged PR URLs appear above.
- [x] Account naming and the outgoing statistics contribution are permitted for this submission.

Submit **only the deployed main application URL** in Platon after completing the checklist.

## References

- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
);
notify pgrst, 'reload schema';
```

Existing tasks receive the default blue color. New and edited tasks save their selected color through the REST API, and each card displays it along its left edge. Canceling an edit or saving a task resets the picker to blue. Fresh projects can use the updated `setup.sql`.

## Features and REST API

List all tasks, create, edit, choose a task color, toggle completion, and delete. The form handles both creation and editing. Errors are displayed in `status-message`. Task text is inserted using `textContent`.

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

GitHub Pages is enabled from the root of `main`. The Supabase demonstration project is configured, `tasks` has been created, RLS is enabled, and public CRUD policies are installed. Live REST API checks and the deployed website CRUD flow passed on 6 December 2026: create, refresh/persistence, edit, complete/incomplete, delete, and refresh after deletion. Temporary verification tasks were removed. Both reciprocal collaboration PRs are merged.

## Team collaboration

Both reciprocal Pull Requests have been merged by their receiving repository owners:

- [Outgoing PR: Task statistics page — student 73438](https://github.com/73952id/vistula-task-manager-extended/pull/1). Author: `valeriia73438`; merged by `73952id`. Adds `statistics.html` to the partner's extended project. The statistics contribution is the permitted variation for this submission.
- [Incoming PR: Contributor page — student 73952](https://github.com/valeriia73438/vistula-task-manager/pull/1). Author: `73952id`; merged by `valeriia73438`. Adds `contribution.html` and `contribution.json` to this repository.
- Partner student ID: **73952**.

The contributor page fetches `contribution.json` when Show Contributor is clicked and displays the partner's student ID. These files were supplied through the partner's PR. The published page, JSON loading, displayed ID 73952, and navigation in both directions were verified on 6 December 2026. The outgoing statistics page was also verified on the partner's published website.

## Acceptance checklist

- [x] Valid Supabase configuration saved; table and RLS policies created.
- [x] GitHub Pages serves the application from `main` root.
- [x] Existing tasks load from Supabase.
- [x] Add a task and refresh: the task persists.
- [x] Edit title and description and refresh: edits persist.
- [x] Mark complete and incomplete; both persist after refreshing.
- [x] Delete and refresh: the task stays deleted.
- [x] Network/API failures produce a useful message (verified with a simulated API failure).
- [x] GET `/tasks?id=eq.ID&select=*` returns the created task.
- [x] Partner's merged PR adds a working page and JSON.
- [x] Show Contributor fetches the JSON and displays the partner's ID.
- [x] My outgoing PR is merged by my partner.
- [x] Both merged PR URLs appear above.
- [x] Account naming and the outgoing statistics contribution are permitted for this submission.

Submit **only the deployed main application URL** in Platon after completing the checklist.

## References

- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
