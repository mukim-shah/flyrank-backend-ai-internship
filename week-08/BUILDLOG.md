# BUILDLOG — LeadFlow Capstone

This log records AI-assisted development honestly. AI assistance was used for code generation, debugging, documentation, and PowerShell commands. I reviewed the implementation and tested the application locally.

## 2026-12-07 — Initial implementation
- Set up Node.js/Express backend, PostgreSQL, Prisma, JWT authentication, widget CRUD, public config/submission routes, dashboard, and customer demo.
- AI assistance helped scaffold and explain backend routes, Prisma models, and frontend code.
- Reviewed generated files and corrected local setup issues.

## 2026-12-08 — Dashboard redesign
- Used AI assistance to redesign the dashboard and generate PowerShell scripts.
- An initial encoding cleanup script failed in Windows PowerShell.
- Identified the failure instead of recording it as successful.

## 2026-12-14 — Capstone code audit and hardening
- AI assistance helped audit the project against the FlyRank capstone requirements.
- Identified issues with analytics field names, embed script delivery, customer submission payload format, geo fallback, and side-effect handling.
- Updated implementation includes the intended versioned widget delivery, submission contract, geo fallback, non-blocking notification, analytics, and documentation.
- Full verification of these features is still in progress.

## 2026-12-15 — Local setup and integration testing
- Extracted the clean Week 08 project package.
- Created a local backend `.env` file and generated a new JWT secret.
- Installed backend dependencies using `npm install` because the supplied package lock was initially out of sync with `package.json`.
- Generated Prisma Client.
- Confirmed PostgreSQL container was running on port 5433.
- Applied the pending `20261214070000_add_widget_type` migration using `npx prisma migrate deploy`.
- Confirmed the health endpoint returned:
  - status: `ok`
  - database: `connected`
  - service: `FlyRank Capstone API`
- Registered an account and created the `Quick Contact Form` widget.
- Generated the widget embed snippet.
- Started the customer demo on port 5500 and confirmed the form rendered on a different origin.
- Initial submission failed with HTTP 400 because the customer widget payload did not match the backend contract.
- Used AI assistance to update the customer widget payload to send `{ data, website }`.
- Retested successfully. The customer page displayed the success message.
- Verified that `Test Customer` appeared in the dashboard Leads section.

## 2026-12-15 — Verification and security testing

- Verified the public widget config endpoint returned HTTP 200 with Cache-Control and ETag headers.
- Verified versioned widget JavaScript delivery through `/widget.v1.js`, including immutable cache headers, ETag, and Last-Modified.
- Tested CORS preflight using an OPTIONS request. The API returned HTTP 204 with CORS headers.
- Tested invalid payload handling. Malformed or invalid input returned HTTP 400.
- Tested the honeypot field. A submission containing a non-empty website field returned HTTP 202.
- Tested oversized request handling. A payload exceeding the configured 100 KB JSON body limit returned HTTP 413.
- Verified public submission rate limiting. The configured limit is 20 requests per 15-minute window, and an excess request returned HTTP 429.
- During rate-limit testing, an initial PowerShell command sent malformed JSON because of command-line quoting. Corrected the test by writing the JSON payload to a file and sending it with `--data-binary`.
- Saved sanitized test outputs in the `evidence/` directory.
- Tenant isolation, geo-provider failure scenarios, webhook failure handling, and complete analytics verification remain pending.

## Verification log

| Check | Actual result | Date / notes |
|---|---|---|
| Backend `npm install` | PASS | 2026-12-15 |
| `npx prisma generate` | PASS | 2026-12-15 |
| `npx prisma migrate deploy` | PASS | Pending widget type migration applied |
| `npm test` | NOT RUN | Pending |
| Health endpoint | PASS | Database connected |
| Register/login from browser | PASS | Account created and dashboard opened |
| Create widget | PASS | Quick Contact Form |
| Copy/generate embed snippet | PASS | Public widget key generated |
| Customer site on port 5500 | PASS | Form rendered |
| Cross-origin submission | PASS | Success message displayed |
| Lead appears in dashboard | PASS | Test Customer visible |
| Cached config | PASS | HTTP 200, Cache-Control and ETag |
| Versioned widget JS | PASS | HTTP 200, immutable cache headers |
| CORS preflight | PASS | OPTIONS returned HTTP 204 |
| Invalid payload | PASS | HTTP 400 |
| Oversized payload | PASS | HTTP 413 |
| Honeypot | PASS | HTTP 202 |
| Rate limit returns 429 | PASS | 20 requests per 15-minute window |
| Tenant isolation | PENDING | Two-account test required |
| Geo fallback A-down/B-mock | PENDING | |
| Both geo providers down | PENDING | |
| Webhook failure does not block storage | PENDING | |
| Full analytics verification | PENDING | |

## AI assistance and developer responsibility
AI assistance was used for implementation suggestions, debugging, PowerShell commands, and documentation. One generated submission payload did not match the backend validation contract and initially caused HTTP 400. This was identified through browser DevTools and corrected. The developer must review and understand the final implementation before submission.