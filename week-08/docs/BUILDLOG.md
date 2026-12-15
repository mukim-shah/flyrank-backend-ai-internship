# BUILDLOG — LeadFlow Capstone

> This log records AI-assisted development honestly. Update it with the actual prompts, decisions, manual changes, and test outcomes from your own work. Do not claim you independently authored code that was generated or materially assisted by AI.

## 2026-12-07 — Initial implementation
- Set up a Node.js/Express backend, PostgreSQL database, Prisma schema, JWT authentication, widget CRUD, public config/submission routes, and a basic dashboard/customer demo.
- AI assistance was used to scaffold and explain backend routes, Prisma models, and frontend code.
- I reviewed the generated files and corrected local setup issues, including the Prisma CLI/client version alignment and database connection configuration.
- The API health endpoint was manually opened and returned a healthy status with the database connected (reported during development).

## 2026-12-08 — Dashboard redesign and local serving
- AI assistance was used to redesign the plain HTML/CSS/JavaScript dashboard and generate PowerShell scripts to update the frontend.
- The initial encoding cleanup script was malformed; it failed in Windows PowerShell. This was identified rather than represented as a successful fix.
- The dashboard was subsequently cleaned to remove the corrupted decorative glyphs, but the exported project still required a final UI and integration check.

## 2026-12-14 — Code audit and capstone hardening
- AI assistance was used to inspect the current project archive against the FlyRank capstone brief.
- The audit identified mismatches in dashboard analytics field names, embed script delivery, and customer form submission payloads, as well as missing geo fallback, notification side effects, and evidence documentation.
- The updated implementation adds a versioned widget loader route, a matching `{ data, website }` submission contract, geo provider fallback, non-blocking webhook/console notification, richer owner analytics, and deterministic service tests.
- These changes must be run locally and reviewed by me before submission. I am responsible for understanding and being able to explain the implementation.

## Verification log — fill only after running
| Check | Actual result | Date / notes |
|---|---|---|
| `npm install` | PENDING | |
| `npx prisma generate` | PENDING | |
| `npx prisma migrate dev` | PENDING | |
| `npm test` | PENDING | |
| Register/login from browser | PENDING | |
| Create widget and copy embed snippet | PENDING | |
| Customer site on port 5500 renders form | PENDING | |
| Cross-origin submission appears in dashboard | PENDING | |
| Tenant A cannot access Tenant B widget | PENDING | |
| Rate limit returns 429 | PENDING | |
| Geo fallback A-down/B-mock | PENDING | |
| Both geo providers down still stores submission | PENDING | |
| Webhook failure does not block storage | PENDING | |
