# EVIDENCE — LeadFlow Capstone

This file tracks proof for the FlyRank Week 08 capstone. PASS means the corresponding action was actually tested. Screenshots and sanitized terminal/API outputs are stored in the `evidence/` folder.

## Test Evidence

| Requirement | Proof / Observation | Status |
|---|---|---|
| Authenticated widget CRUD | Account registration and widget creation tested. Full update/delete and unauthenticated 401 tests pending. | PARTIAL |
| Tenant isolation | Two-account cross-tenant access test pending. | NOT VERIFIED |
| Embed snippet | Dashboard generated a script tag containing the widget public key. | PASS |
| Cached config | Public config endpoint returned HTTP 200 with Cache-Control and ETag headers. | PASS |
| Versioned widget JS | `/widget.v1.js` returned HTTP 200 with JavaScript content type, immutable cache headers, ETag and Last-Modified. | PASS |
| Separate origin rendering | Dashboard/API on ports 5173/3001; customer demo on port 5500 successfully rendered the form. | PASS |
| CORS preflight | OPTIONS request returned HTTP 204 with CORS headers. | PASS |
| Validation | Invalid payload returned HTTP 400. Missing required full name also returned HTTP 400 with a validation error. | PASS |
| Oversized payload | Payload exceeding 100 KB returned HTTP 413. | PASS |
| Rate limiting | Configured limit of 20 requests per 15-minute window verified. Excess request returned HTTP 429. | PASS |
| Honeypot | Non-empty website honeypot field returned HTTP 202 without normal submission processing. | PASS |
| Geo fallback A→B | Provider A down / provider B mock test pending. | NOT VERIFIED |
| Both geo providers down | Successful storage without geo data test pending. | NOT VERIFIED |
| Safe side effect | Unreachable webhook failure test pending. | NOT VERIFIED |
| Owner analytics | Dashboard displayed the created widget and submitted Test Customer lead. Full analytics and tenant ownership tests pending. | PARTIAL |
| Health and database | `/api/health` returned status `ok` and database `connected`. | PASS |
| Lead capture | Customer form submission succeeded and Test Customer appeared in dashboard Leads. | PASS |

## Evidence Files

The following screenshots and test outputs are saved in the `evidence/` folder:

- `01-health-check.webp`
- `02-dashboard.webp`
- `03-widget-created.webp`
- `04-embed-snippet.webp`
- `05-customer-site.webp`
- `06-submission-success.webp`
- `07-lead-captured.webp`
- `08-versioned-widget-js.txt`
- `09-cors-preflight.txt`
- `10-invalid-payload.txt`
- `11-honeypot.txt`
- `12-oversized-payload.txt`
- `13-rate-limit.txt`

## Remaining Tests

- Complete widget update/delete and unauthenticated access tests.
- Verify tenant isolation using two separate accounts.
- Test geo provider fallback from provider A to provider B.
- Test successful lead storage when both geo providers are unavailable.
- Verify webhook failure does not interrupt lead storage.
- Complete owner analytics verification.

## Security Notes

Never commit passwords, JWTs, `.env` files, private API keys, or private customer data.

Production deployment should use a restricted CORS origin allowlist rather than a wildcard origin.

## Final Submission Note

Only mark the remaining requirements as PASS after their corresponding tests have been executed and evidence has been saved.
