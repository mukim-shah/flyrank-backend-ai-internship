# EVIDENCE — LeadFlow Capstone

This file is a proof checklist. Do not mark an item PASS until the corresponding request or browser action has actually been run and captured. Screenshots, terminal output, and sanitized request/response examples should be committed or linked here. Never include passwords, JWTs, `.env` contents, or private customer data.

| Requirement from brief | Proof to capture | Status |
|---|---|---|
| Authenticated widget CRUD | Unauthenticated `GET /api/widgets` returns 401; authenticated create/list/update/delete works | NOT VERIFIED |
| Tenant isolation | Register two accounts; show account B cannot read/update/delete account A widget by ID | NOT VERIFIED |
| Embed snippet | Dashboard copies a single script tag with the widget public key | NOT VERIFIED |
| Cached config | `GET /api/public/submissions/config/:publicKey` response includes `Cache-Control` and ETag | NOT VERIFIED |
| Versioned widget JS | `GET /widget.v1.js?id=...` returns JavaScript and long-lived cache header | NOT VERIFIED |
| Separate origin rendering | Dashboard/API on port 5173/3001 and customer demo on port 5500; show rendered form | NOT VERIFIED |
| CORS preflight | OPTIONS request from customer origin returns allowed origin/method/header values | NOT VERIFIED |
| Validation | Missing required field and invalid email return 400 JSON | NOT VERIFIED |
| Oversized payload | Body above 100 KB returns 413 | NOT VERIFIED |
| Rate limiting | More than configured limit from same client returns 429 | NOT VERIFIED |
| Honeypot | Non-empty `website` field returns generic response and creates no database row | NOT VERIFIED |
| Geo fallback A→B | Set provider A down and B mock; show stored fallback city/country | NOT VERIFIED |
| Both geo providers down | Set both providers down; valid submission still stores with null geo | NOT VERIFIED |
| Safe side effect | Configure an unreachable webhook; valid submission remains stored and API returns success | NOT VERIFIED |
| Owner analytics | Dashboard shows own counts, recent leads, per-widget counts and geo breakdown | NOT VERIFIED |

## Suggested sanitized evidence files
- `evidence/01-health-check.png`
- `evidence/02-auth-register.png`
- `evidence/03-tenant-isolation.txt`
- `evidence/04-widget-embed-snippet.png`
- `evidence/05-customer-site-form.png`
- `evidence/06-cross-origin-submission.txt`
- `evidence/07-rate-limit-and-honeypot.txt`
- `evidence/08-geo-fallback.txt`
- `evidence/09-webhook-failure-safe.txt`
- `evidence/10-dashboard-analytics.png`

## Manual curl examples (PowerShell)

```powershell
# Health
Invoke-RestMethod http://localhost:3001/api/health

# Public config (replace key)
Invoke-WebRequest "http://localhost:3001/api/public/submissions/config/YOUR_PUBLIC_KEY" |
  Select-Object StatusCode, Headers

# CORS preflight
Invoke-WebRequest -Method Options `
  -Uri "http://localhost:3001/api/public/submissions/YOUR_PUBLIC_KEY" `
  -Headers @{
    Origin = "http://localhost:5500"
    "Access-Control-Request-Method" = "POST"
    "Access-Control-Request-Headers" = "content-type"
  }
```
