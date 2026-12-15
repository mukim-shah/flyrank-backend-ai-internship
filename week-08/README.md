# 🚀 Week 08 — LeadFlow: Embeddable Widget & Lead-Capture Platform

**FlyRank AI Internship · Backend AI Engineering Track**

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-5FA04E?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/JavaScript-Development-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Docker-Environment-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

---

## 📖 Overview

**LeadFlow — Embeddable Widget & Lead-Capture Platform** is a backend-focused application that allows workspace owners to create customizable lead-capture widgets and embed them into external websites.

The platform provides authenticated widget management, automatically generated embed snippets, public widget configuration, and a submission API.

Website visitors can submit their information through the embedded form, while workspace owners can manage captured leads through a dashboard.

The system also incorporates request validation, rate limiting, honeypot spam protection, geographic enrichment, and non-blocking notification handling.

The objective is to build a practical, secure, and reusable lead-capture platform with a backend API that supports integration across different website origins.

## 🎯 Assignment Details

| Detail | Information |
|---|---|
| Project | LeadFlow — Embeddable Widget & Lead-Capture Platform |
| Track | Backend AI Engineering |
| Week | 08 |
| Language | JavaScript |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT |
| Validation | Zod |
| Development Environment | Local + Docker |

---

## ✨ Key Features

- **User Authentication:** Register and log in using JWT-based authentication.
- **Widget Management:** Create, retrieve, update, and delete widgets.
- **Workspace Isolation:** Restrict widget and submission access to the authenticated owner.
- **Embed Snippet Generation:** Generate JavaScript embed code for individual widgets.
- **Versioned Widget Delivery:** Serve a versioned JavaScript widget bundle.
- **Public Configuration API:** Retrieve widget configuration through a public endpoint.
- **HTTP Caching:** Support Cache-Control and ETag headers for widget configuration.
- **Cross-Origin Integration:** Load and submit forms from a separate customer website.
- **Input Validation:** Validate incoming submission data using Zod.
- **Payload Protection:** Reject oversized request bodies.
- **Rate Limiting:** Restrict excessive public submission requests.
- **Honeypot Spam Protection:** Quietly handle submissions containing honeypot data.
- **Geo Enrichment:** Enrich submissions using geographic provider fallback.
- **Non-Blocking Notifications:** Prevent notification failures from interrupting successful lead storage.
- **Dashboard Analytics:** Display captured leads and available widget analytics.
- **PostgreSQL Persistence:** Store application data using Prisma ORM.

---

## 🏗️ System Architecture

LeadFlow separates workspace management, public widget delivery, customer submissions, and dashboard operations.

```text
                    WORKSPACE OWNER
                          |
                          v
                   JWT Authentication
                          |
                          v
                  Express.js Backend
                          |
                          v
                   Widget Management
                          |
                          v
                   PostgreSQL Database
                          |
                          v
                  Generated Embed Code
                          |
              ---------------------------
                          |
                          v
                  CUSTOMER WEBSITE
                   (Separate Origin)
                          |
                          v
                   Embed JavaScript
                          |
                          v
                  Versioned Widget JS
                          |
                          v
                  Public Config API
                          |
                          v
                    Render Form
                          |
              ---------------------------
                          |
                          v
                    WEBSITE VISITOR
                          |
                          v
                 Public Submission API
                          |
                          v
                  CORS + Validation
                          |
                          v
                 Rate Limit + Honeypot
                          |
                          v
                   Geo Enrichment
                    Provider A → B
                          |
                          v
                  Store Submission
                          |
                          v
                Optional Notification
                          |
                          v
                  OWNER DASHBOARD
                          |
                          v
                   Leads & Analytics
```

### Main Request Flows

| Actor | Request Path | Purpose |
|---|---|---|
| Workspace Owner | Authenticated API | Manage widgets |
| Customer Website | Public Config API | Load widget configuration |
| Website Visitor | Public Submission API | Submit lead information |
| Workspace Owner | Dashboard API | Review captured leads and analytics |

---

## 🔄 Workflow Execution Flow

1. The workspace owner registers or logs into LeadFlow.
2. The authenticated owner opens the dashboard.
3. A new lead-capture widget is created.
4. The backend generates a unique public widget key.
5. LeadFlow generates an embeddable JavaScript snippet.
6. The snippet is added to an external customer website.
7. The browser loads the versioned widget JavaScript.
8. The widget retrieves its public configuration.
9. The configured lead-capture form is rendered.
10. A website visitor submits their information.
11. The backend validates the incoming request.
12. Rate limiting and honeypot checks are applied.
13. Geographic enrichment is attempted using the provider fallback.
14. The valid submission is stored in PostgreSQL.
15. Optional notification handling runs without blocking the stored submission.
16. The workspace owner can review captured leads in the dashboard.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend JavaScript runtime |
| Express.js | Backend API and request handling |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Zod | Request and payload validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource sharing |
| express-rate-limit | Public submission rate limiting |
| React | Dashboard frontend |
| HTML, CSS, JavaScript | Customer demo and widget |
| Docker | Local database environment |
| Jest | Backend testing |
| Git & GitHub | Version control |

---

## 🚀 Getting Started

### Prerequisites

Install the following before running the project:

- Node.js 20 or later
- npm
- Docker Desktop
- Git

Verify your installed versions:

```bash
node --version
npm --version
docker --version
```

### 1. Start PostgreSQL

Navigate to the Week 08 project directory:

```bash
cd week-08
```

Start the database using Docker Compose:

```bash
docker compose up -d
```

### 2. Backend Setup

Open a terminal and navigate to the backend directory:

```powershell
cd backend
```

Create the local environment file using the provided example:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables in `backend/.env`.

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret used for JWT signing |
| FRONTEND_URL | Dashboard origin |
| ALLOWED_ORIGINS | Allowed development origins |
| WEBHOOK_URL | Optional notification webhook |
| GEO_PROVIDER_A_MODE | Geographic provider A test mode |
| GEO_PROVIDER_B_MODE | Geographic provider B test mode |

Generate a secure JWT secret. Never use the example placeholder in a real deployment.

### 3. Install Backend Dependencies

From the `backend` directory:

```bash
npm install
```

Generate the Prisma client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

### 4. Start the Backend Server

```bash
npm run dev
```

Backend API:

```text
http://localhost:3001
```

Health check:

```text
http://localhost:3001/api/health
```

### 5. Frontend Setup

Open a separate terminal.

From the `week-08` directory:

```powershell
cd frontend
```

Start the dashboard using the project's configured development command.

```bash
npm install
npm run dev
```

Dashboard:

```text
http://localhost:5173
```

Register an account, sign in, and create a widget.

### 6. Start the Customer Demo

Open another terminal.

From the `week-08` directory:

```powershell
cd customer-site
```

Start the customer website:

```bash
node serve.js
```

Customer demo:

```text
http://localhost:5500
```

The dashboard and customer demo run on different origins to demonstrate cross-origin widget integration.

---

## 🌐 API Reference

The backend exposes authentication, widget management, analytics, and public widget endpoints.

### 1. Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a workspace account |
| POST | `/api/auth/login` | Authenticate a workspace account |

### 2. Widget Management

All widget management endpoints require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/widgets` | List owned widgets |
| POST | `/api/widgets` | Create a widget |
| GET | `/api/widgets/:id` | Retrieve an owned widget |
| PUT | `/api/widgets/:id` | Update an owned widget |
| DELETE | `/api/widgets/:id` | Delete an owned widget |

### 3. Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/analytics` | Retrieve dashboard analytics |

### 4. Public Widget API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/public/submissions/config/:publicKey` | Retrieve public widget configuration |
| POST | `/api/public/submissions/:publicKey` | Submit visitor information |
| GET | `/widget.v1.js?id=PUBLIC_KEY` | Retrieve versioned widget JavaScript |

Protected API requests require:

```http
Authorization: Bearer YOUR_JWT
```

---

## 📩 Submission Payload

Example public submission request:

```json
{
  "data": {
    "name": "Taylor",
    "email": "taylor@example.com",
    "message": "Please contact me"
  },
  "website": ""
}
```

### Validation and Protection

- Submission data must follow the expected object structure.
- Field values must be strings.
- Email fields are validated.
- Unexpected form fields are rejected.
- Request bodies larger than 100 KB are rejected.
- Public submissions are rate-limited.
- A non-empty honeypot field is quietly accepted but not persisted.

### Expected HTTP Responses

| Status | Meaning |
|---|---|
| 201 | Submission successfully stored |
| 202 | Honeypot submission quietly handled |
| 400 | Invalid submission |
| 404 | Widget unavailable |
| 413 | Payload too large |
| 429 | Rate limit exceeded |

---

## 🌍 Geo Enrichment and Provider Fallback

LeadFlow supports geographic enrichment through a provider fallback chain.

```text
           Submission Received
                    |
                    v
                Provider A
                    |
                 Failure?
                    |
                    v
                Provider B
                    |
                 Failure?
                    |
                    v
            Store Without Geo Data
```

Configured providers:

- **Provider A:** ipwho.is
- **Provider B:** ip-api.com

If the first provider fails, the second provider is attempted.

If both providers are unavailable, the submission should still be stored without geographic information.

### Local Provider Testing

The project supports provider test modes through environment configuration.

Example:

```powershell
$env:GEO_PROVIDER_A_MODE="down"
$env:GEO_PROVIDER_B_MODE="mock"
npm test
```

To simulate both providers being unavailable:

```powershell
$env:GEO_PROVIDER_A_MODE="down"
$env:GEO_PROVIDER_B_MODE="down"
npm test
```

Local and private IP addresses are not sent to public geo services.

---

## 🔔 Optional Webhook Notifications

LeadFlow supports an optional external notification webhook through the `WEBHOOK_URL` environment variable.

After a submission is stored, the application can send a JSON `lead.created` event.

Notification delivery is a non-critical side effect.

A webhook failure must not undo an already stored submission or turn a successful lead submission into a failed response.

---

## 🧪 Testing and Evidence

Testing covers the main backend and public widget integration flows.

### Verified Manual Checks

| Test | Expected Result |
|---|---|
| Backend health check | HTTP 200 |
| Public widget configuration | HTTP 200 with caching headers |
| Versioned widget JavaScript | HTTP 200 with immutable caching |
| CORS preflight | HTTP 204 |
| Invalid submission payload | HTTP 400 |
| Honeypot submission | HTTP 202 |
| Oversized request body | HTTP 413 |
| Public submission | HTTP 201 |
| Rate limit exceeded | HTTP 429 |

Actual test outputs and screenshots are maintained in:

- `EVIDENCE.md`
- `evidence/`

Only tests that have actually been executed and verified should be marked as passed.

### Run Backend Tests

From the backend directory:

```bash
npm test
```

---

## 🔐 Security and Configuration

LeadFlow includes several security-related measures:

- Passwords are hashed using bcryptjs.
- JWT signing uses an environment-based secret.
- Private widget operations require authentication.
- Widget and submission access is scoped to the authenticated owner.
- Public submissions are validated against widget configuration.
- Request body size is restricted.
- Public submission traffic is rate-limited.
- Honeypot protection helps filter automated spam.
- Environment secrets must never be committed to GitHub.

### Environment File Guidelines

- Keep `.env` files private.
- Commit `.env.example` with placeholder values only.
- Never expose JWT secrets or external credentials in frontend code.
- Use production-specific configuration before deployment.

---

## 🎓 Week 08 Learning Outcomes

By working on this project, I practiced:

- Building authenticated backend APIs using Express.js.
- Implementing JWT-based authentication.
- Managing relational data using PostgreSQL and Prisma.
- Creating and managing embeddable widgets.
- Generating public JavaScript embed snippets.
- Delivering versioned JavaScript assets.
- Implementing public configuration endpoints.
- Understanding CORS and cross-origin browser requests.
- Validating public submission payloads using Zod.
- Applying request size restrictions and rate limiting.
- Implementing honeypot-based spam protection.
- Working with geographic provider fallback.
- Handling non-blocking notification side effects.
- Managing database migrations.
- Testing API behavior and collecting technical evidence.
- Documenting backend architecture and integration workflows.

---

## 🚀 Project Highlights

LeadFlow brings together backend API development and embeddable website integration.

Key areas covered:

- Authenticated widget management.
- Public widget configuration and delivery.
- Cross-origin customer website integration.
- Lead submission and persistence.
- Input validation and request protection.
- Geographic enrichment fallback.
- Non-blocking notification handling.
- Dashboard lead management and analytics.
- Technical testing and evidence documentation.

---

## 🗺️ Week 08 Feature Checklist

| Feature | Project Scope |
|---|---|
| User authentication | Included |
| Widget CRUD | Included |
| Owner-scoped access | Included |
| Embed snippet generation | Included |
| Versioned widget JavaScript | Included |
| Public configuration endpoint | Included |
| Cache-Control and ETag | Included |
| Cross-origin integration | Included |
| Submission validation | Included |
| Payload size protection | Included |
| Rate limiting | Included |
| Honeypot spam protection | Included |
| Geo provider fallback | Included |
| Non-blocking notifications | Included |
| Dashboard analytics | Included |
| PostgreSQL persistence | Included |

---

## 📁 Capstone Documentation

| File | Purpose |
|---|---|
| `README.md` | Project documentation and setup |
| `EVIDENCE.md` | Acceptance-test evidence |
| `BUILDLOG.md` | Development and AI-usage log |
| `capstone.yaml` | Capstone configuration and probes |
| `.env.example` | Environment configuration template |
| `evidence/` | Screenshots and test outputs |

---

## 👨‍💻 Author

**Mukim Shah**

Backend AI Developer · Automation Specialist · Full-Stack Developer

- **GitHub:** [https://github.com/mukim-shah](https://github.com/mukim-shah)
- **LinkedIn:** [https://www.linkedin.com/in/mukim-shah-377825334/](https://www.linkedin.com/in/mukim-shah-377825334/)

---

<p align="center">
  <strong>FlyRank AI — Backend AI Engineering Internship</strong>
  <br>
  Week 08 · LeadFlow — Embeddable Widget & Lead-Capture Platform
  <br>
  Built with Node.js, Express.js, PostgreSQL, and Prisma
</p>