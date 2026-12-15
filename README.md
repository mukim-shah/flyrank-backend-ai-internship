# 🚀 FlyRank Backend AI Engineering Internship
<div align="center">

<img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">
<img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
<img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
<img src="https://img.shields.io/badge/Docker%20Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker Compose">
<img src="https://img.shields.io/badge/better--sqlite3-4A90E2?style=for-the-badge" alt="better-sqlite3">
<img src="https://img.shields.io/badge/OpenAPI-6BA539?style=for-the-badge" alt="OpenAPI">
<img src="https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger">
<img src="https://img.shields.io/badge/Supabase-Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase Auth">
<img src="https://img.shields.io/badge/JWT-Bearer%20Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT Bearer Auth">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/Cheerio-HTML%20Parser-E34F26?style=for-the-badge" alt="Cheerio">
<img src="https://img.shields.io/badge/Zod-Schema%20Validation-3E67B1?style=for-the-badge" alt="Zod">
<img src="https://img.shields.io/github/stars/mukim-shah/flyrank-backend-ai-internship?style=for-the-badge" alt="GitHub Stars">
<img src="https://img.shields.io/github/last-commit/mukim-shah/flyrank-backend-ai-internship?style=for-the-badge" alt="Last Commit">

</div>

---
# 📖 About

Welcome to my **FlyRank Backend AI Engineering Internship** repository.
This repository contains all assignments, backend projects, API documentation, screenshots, learning notes, and progress completed during my internship at **FlyRank AI**.
The primary objective of this repository is to document my learning journey while building production-quality backend applications using modern backend technologies and best practices.

---

# ⚡ Quick Navigation
- 📂 Repository Structure
- 🏗️ Architecture
- 🚀 Getting Started
- 🛠️ Tech Stack
- 📅 Internship Progress
- 📖 Weekly Assignments
- 🎯 Learning Goals
- 🗺️ Roadmap
- 👨‍💻 Author
---

# 📂 Repository Structure
```text
flyrank-backend-ai-internship/
│
├── README.md
├── server.js
├── package.json
├── package-lock.json
├── openapi.json
├── .gitignore
│
├── week-01/
│   ├── server.js
│   ├── routes.js
│   ├── README.md
│   └── screenshots/
│
├── week-02/
│   ├── server.js
│   ├── routes.js
│   ├── README.md
│   └── screenshot/
│
├── week-03/
│   ├── database.js
│   ├── server.js
│   ├── routes.js
│   ├── tasks.db
│   ├── README.md
│   └── screenshot/
│
├── week-03a/
│   ├── db/
│   │   └── init.sql
│   ├── repositories/
│   │   ├── inMemoryRepository.js
│   │   └── postgresRepository.js
│   ├── screenshot/
│   ├── .dockerignore
│   ├── .env
│   ├── .env.example
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   ├── routes.js
│   ├── server.js
│   ├── service.js
│   └── README.md
│
├── week-04/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── supabase/
│   │   └── client.js
│   ├── screenshots/
│   ├── .dockerignore
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── openapi.json
│   ├── package.json
│   ├── server.js
│   └── README.md
│
├── week-05/
│   ├── cache/
│   │   ├── catalogue-page-1.html
│   │   ├── catalogue-page-2.html
│   │   ├── catalogue-page-3.html
│   │   └── details/
│   ├── output/
│   │   ├── books.json
│   │   ├── errors.json
│   │   ├── raw-books.json
│   │   ├── run-report.json
│   │   └── sample-run-report.json
│   ├── src/
│   │   └── index.js
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
|
│__ week-06/ Blank
|
└── week-07/
├── backend/
│   ├── ai.js
│   ├── executionStore.js
│   ├── inngest.js
│   ├── package-lock.json
│   ├── package.json
│   ├── server.js
│   └── workflow.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
│
└── README.md
│
└── week-08/
    ├── backend/
    │   ├── prisma/
    │   ├── src/
    │   ├── tests/
    │   ├── package.json
    │   └── package-lock.json
    │
    ├── frontend/
    ├── customer-site/
    ├── docs/
    ├── evidence/
    ├── .env.example
    ├── .gitignore
    ├── BUILDLOG.md
    ├── EVIDENCE.md
    ├── LICENSE
    ├── capstone.yaml
    ├── docker-compose.yml
    └── README.md
...
```
---

# 🏗️ Architecture

This repository supports **two different execution modes.**

## Standalone Mode
Each week's assignment can run independently.
```bash
npm run week1
npm run week2
npm run week3
```
Architecture:
```text
Client
   │
   ▼
Root server.js
   │
   ├───────────────┬───────────────┬───────────────┐
   ▼               ▼               ▼               ▼
week-01/routes  week-02/routes  week-03/routes  week-03a/routes
```

---
## Multi-Week Mode

Run the complete internship project.
```bash
npm install
npm start
```
Available Routes:
```text
/
├── /week-01
├── /week-02
├── /week-03
├── /week-03a
└── ...
```
---

# 🌐 Live Links

- **Live Demo:** https://flyrank-backend-ai-internship.onrender.com
- **Swagger (Week 02):** https://flyrank-backend-ai-internship.onrender.com/week-02/docs
- **LinkedIn:** https://www.linkedin.com/in/mukim-shah-377825334/
- **GitHub:** https://github.com/mukim-shah
---
# 📄 API Documentation

### Week 02 Swagger
```text
https://flyrank-backend-ai-internship.onrender.com/week-02/docs
```
---
# 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- JavaScript

### Databases
- SQLite
- better-sqlite3
- PostgreSQL
- pg (node-postgres)

### Authentication
- Supabase Auth
- JWT Bearer Authentication
- `@supabase/supabase-js`

### API Development
- REST APIs
- CRUD Operations
- OpenAPI 3.0
- Swagger UI
- Request Validation
- Error Handling
- Protected API Routes
- Authentication Middleware

### DevOps & Infrastructure
- Docker
- Docker Compose
- Docker Named Volumes
- PostgreSQL Containerization
- Environment Variables
- Healthchecks

### Development Tools
- Git
- GitHub
- Postman
- DB Browser for SQLite
- PowerShell

---
# 📅 Internship Progress

| Week | Assignment | Status |
|------|------------|--------|
| ✅ Week 01 | Express Backend with JSON Endpoints | Completed |
| ✅ Week 02 | Express CRUD Task Management API | Completed |
| ✅ Week 03 | Express CRUD API with SQLite Database | Completed |
| ✅ Week 03A| Dockerized Task Management API with PostgreSQL | Completed |
| ✅ Week 04 | Supabase Authentication API | Completed |
| ✅ Week 05 | The Polite Scraper — Responsible Web Scraping Pipeline | Completed |
| ✅ Week 06 | Assignment Details Pending | Pending |
| ✅ Week 07 | FlowAI — Visual AI Workflow Builder | Completed |
| ✅ Week 08 | LeadFlow — Embeddable Widget & Lead-Capture Platform | In Progress |
---
# 📖 Weekly Assignments

# ✅ Week 01 — Simple Express Backend

**Objective:** Build the smallest possible backend server using Express.js with two JSON API endpoints.
### What I Built
- Developed my first Express.js backend application
- Created JSON API endpoints (`/` and `/about`)
- Learned Express routing and request handling
- Returned structured JSON responses
- Organized a basic Node.js project structure
- Used npm scripts to run the application
- Practiced Git & GitHub workflow for version control

### Key Skills
- Express Fundamentals
- JSON APIs
- Express Routing
- Node.js Basics
- Git & GitHub

---
# ✅ Week 02 — Express CRUD Task Management API

**Objective:** Build a RESTful Task Management API with complete CRUD functionality and professional API documentation.

### What I Built
- Developed a complete RESTful CRUD API using Express.js
- Implemented Create, Read, Update and Delete operations
- Added request body validation for POST and PUT endpoints
- Implemented proper HTTP status codes and consistent JSON responses
- Added centralized error handling for invalid requests and missing resources
- Integrated Swagger UI with an OpenAPI 3.0 specification
- Documented every endpoint with request and response examples
- Tested APIs using Postman
- Refactored the project into a modular Express Router architecture
- Created a multi-week repository structure where all assignments can run from a single Express server while still supporting standalone execution

### Key Skills
- REST API Development
- CRUD Operations
- Request Validation
- Error Handling
- Swagger UI
- OpenAPI 3.0
- API Documentation
- Express Router
- Modular Architecture
- Backend Project Organization

---

# ✅ Week 03 — Express CRUD API with SQLite Database
**Objective:** Replace the in-memory task storage from Week 02 with a persistent SQLite database while preserving the existing RESTful API structure.

### What I Built
- Replaced in-memory storage with SQLite
- Integrated better-sqlite3 into the Express application
- Automatically created the database and tasks table
- Seeded initial sample tasks only when the database was empty
- Implemented SQL-based CRUD operations
- Used prepared SQL statements for database queries
- Tested SQL queries using DB Browser for SQLite
- Verified persistent storage across server restarts
- Maintained the same REST API endpoints from Week 02

### Key Skills
- SQLite
- better-sqlite3
- SQL CRUD Operations
- Database Design
- Prepared Statements
- Persistent Storage
- Express + SQLite Integration
- DB Browser for SQLite

---

# ✅ Week 03A — Dockerized Task Management API with PostgreSQL

**Objective:** Containerize the Task Management API, replace the previous SQLite/in-memory storage approach with PostgreSQL, and run the complete application stack using Docker Compose.

### What I Built
- Replaced SQLite-based storage with PostgreSQL
- Integrated PostgreSQL with the Express backend
- Dockerized the Node.js application
- Dockerized the PostgreSQL database
- Created a multi-container Docker Compose setup
- Added PostgreSQL persistent storage using a Docker named volume
- Added environment variable configuration using `.env`
- Added `.env.example` as a safe configuration template
- Created the PostgreSQL database schema using SQL
- Implemented a PostgreSQL repository layer using `pg`
- Added a service layer between API routes and the database repository
- Added PostgreSQL healthcheck using `pg_isready`
- Configured the application to wait for PostgreSQL to become healthy
- Tested complete CRUD operations against PostgreSQL
- Verified database persistence after container recreation
- Tested the API using PowerShell `Invoke-RestMethod`

### 🏗️ Week 03A Architecture
```text
Client
   │
   ▼
Express Routes
   │
   ▼
Service Layer
   │
   ▼
PostgreSQL Repository
   │
   ▼
PostgreSQL Database
   │
   ▼
Docker Named Volume

```

The application follows a layered architecture where HTTP routes communicate with the service layer, which communicates with the PostgreSQL repository. The repository is responsible for database operations.

### 🐳 Docker Architecture
```text
Docker Compose
│
├── app
│   └── Node.js + Express API
│
└── postgres
    └── PostgreSQL 16

```

The application and database run as separate containers, with the application depending on the PostgreSQL healthcheck before startup.

### 🗄️ PostgreSQL

The PostgreSQL database runs inside Docker and uses a named volume for persistent storage.
```text
Database: flyrank_tasks
User: postgres
Port: 5432
Container:
flyrank-postgres
Volume:
postgres_data
```

The Docker named volume allows database data to survive container recreation.
### 🔐 Environment Configuration

Database configuration is managed through environment variables.
```env
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/flyrank_tasks
PORT=3000
```
A `.env.example` file is also provided as a safe configuration template. The local `.env` file should not be committed to Git.
### 📦 Database Initialization
The PostgreSQL schema is initialized using:
```text
db/init.sql
```
The database initialization creates the `tasks` table:
```sql
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    completed BOOLEAN DEFAULT FALSE
);

```
Docker Compose mounts this SQL file into PostgreSQL's initialization directory so the database can automatically create the required table during initialization.

### 🧩 Repository & Service Layer

The active PostgreSQL repository is:
```text
repositories/postgresRepository.js
```

It provides operations for:
- `getAllTasks()`
- `getTaskById(id)`
- `createTask(title, completed)`
- `updateTask(id, title, completed)`
- `deleteTask(id)`

The service layer is implemented in:
```text
service.js

```
This separates database access from HTTP route handling.
### 🌐 Week 03A API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get API information |
| GET | `/health` | Check API health |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

### 🚀 Running Week 03A

Inside the `week-03a` directory:
```bash
docker compose up --build
```
To run in detached mode:
```bash
docker compose up -d
```
To check running containers:
```bash
docker compose ps
```
To stop the application:
```bash
docker compose down
```

**Note:** `docker compose down -v` should not be used while testing database persistence because it removes the PostgreSQL volume.

### 🧪 Testing & Verification
The Week 03A API was tested for:
- Health check
- Create task
- Get all tasks
- Get task by ID
- Update task
- Delete task
- Complete CRUD lifecycle
- PostgreSQL database operations
- Docker container startup
- PostgreSQL healthcheck
- Database persistence after container recreation

The persistence test confirmed that data remained available after the application and PostgreSQL containers were stopped and recreated while the Docker named volume was preserved.

### Key Skills
- Docker Fundamentals
- Docker Images
- Docker Containers
- Docker Compose
- PostgreSQL
- PostgreSQL Containerization
- Node.js + PostgreSQL Integration
- `pg` / node-postgres
- SQL Database Initialization
- Environment Variables
- PostgreSQL Healthchecks
- Repository Pattern
- Service Layer Architecture
- Docker Named Volumes
- Persistent Database Storage
- API Testing
- PowerShell API Testing

---

# ✅ Week 04 — Supabase Authentication API

**Objective:** Build a secure Node.js + Express authentication API using Supabase Auth, JWT-based authentication, reusable middleware, protected routes, and Swagger API documentation.

### Assignment
| Detail | Information |
|--------|-------------|
| **Assignment** | BE-03 — Auth - Login & Protect |
| **Track** | Backend AI Engineering |
| **Week** | 04 |
| **Phase** | Build |
| **Authentication** | Supabase Auth |
| **Authorization** | JWT Bearer Authentication |
| **Documentation** | Swagger / OpenAPI |

### What I Built
- Implemented user signup using Supabase Auth
- Implemented user login
- Implemented user logout
- Implemented JWT-based authentication
- Created public API endpoints
- Created protected API endpoints
- Implemented reusable Express authentication middleware
- Added Bearer token extraction from the `Authorization` header
- Added JWT verification through Supabase
- Stored authenticated user information in `req.user`
- Protected profile and dashboard routes
- Added unauthorized request handling
- Added invalid and expired token handling
- Integrated Swagger UI with Bearer JWT authentication
- Added OpenAPI API documentation
- Tested authentication flows and protected routes
- Added secure environment variable configuration

### 🔐 Authentication Architecture

```text
Client
   │
   │ Email + Password
   ▼
Supabase Auth
   │
   │ JWT Access Token
   ▼
Client
   │
   │ Authorization: Bearer <JWT>
   ▼
Express Backend
   │
   │ Verify JWT with Supabase
   ▼
Protected Route

```

### 🔄 Authentication Flow
```text
Client sends email + password
          ↓
Supabase authenticates / creates user
          ↓
Supabase returns access token
          ↓
Client sends JWT in Authorization header
          ↓
Express middleware extracts Bearer token
          ↓
Supabase verifies the token
          ↓
Valid user accesses protected route
          ↓
Missing / invalid / expired token → 401

```

### 🛡️ Authentication Middleware

Authentication logic is implemented in:
```text
middleware/authMiddleware.js
```
The middleware:
1. Reads the `Authorization` header
2. Checks for the `Bearer` scheme
3. Extracts the access token
4. Verifies the token with Supabase
5. Rejects missing or invalid tokens with `401`
6. Stores the authenticated user in `req.user`
7. Stores the token in `req.accessToken`
8. Passes valid requests to the protected route
This allows multiple protected routes to reuse the same authentication logic.

### 🌐 Week 04 API Endpoints

| Method | Endpoint | Authentication | Description |
|--------|----------|----------------|-------------|
| GET | `/` | Public | Check API status |
| POST | `/auth/signup` | Public | Create a new user |
| POST | `/auth/login` | Public | Login and receive JWT tokens |
| POST | `/auth/logout` | Bearer JWT | Logout authenticated user |
| GET | `/public/info` | Public | Get public information |
| GET | `/protected/profile` | Bearer JWT | Get authenticated user profile |
| GET | `/protected/dashboard` | Bearer JWT | Access protected dashboard |
| GET | `/docs` | Public | Open Swagger UI |

### 🔑 Authentication Endpoints

#### Sign Up
```http
POST /auth/signup
Content-Type: application/json
```
```json
{
  "email": "your-email@example.com",
  "password": "YourStrongPassword123"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json
```
```json
{
  "email": "your-email@example.com",
  "password": "YourStrongPassword123"
}
```
Successful login returns authentication tokens:
```json
{
  "access_token": "YOUR_ACCESS_TOKEN",
  "refresh_token": "YOUR_REFRESH_TOKEN"
}
```

#### Logout
```http
POST /auth/logout
Authorization: Bearer <access_token>
```
Successful logout returns:
```text
204 No Content
```

### 🔒 Protected Routes
Protected endpoints require:
```http
Authorization: Bearer <access_token>
```

#### Protected Profile
```http
GET /protected/profile
```

#### Protected Dashboard
```http
GET /protected/dashboard
```

### 🌐 Public Route
The public information endpoint does not require authentication:
```http
GET /public/info
```

### ❌ Unauthorized Request Handling
Requests without a token return:
```json
{
  "error": "Access token required"
}
```
with:
```text
401 Unauthorized
```
Requests with an invalid or expired token return:
```json
{
  "error": "Invalid or expired token"
}
```
with:
```text
401 Unauthorized
```
### 📚 Swagger API Documentation
Interactive Swagger documentation is available locally at:
```text
http://localhost:3000/docs
```
Swagger provides:
- Complete API endpoint documentation
- Request and response information
- Bearer JWT authentication
- Interactive API testing
- Protected route testing
Protected endpoints can be tested by logging in, copying the returned `access_token`, selecting **Authorize 🔒** in Swagger, and providing the token.

### 🔐 Environment Configuration
Week 04 uses environment variables for Supabase configuration:
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
PORT=3000
```

The `.env` file is excluded from GitHub and `.env.example` provides a safe configuration template.

### 🧪 Authentication Testing
The following scenarios were tested:
- User signup with Supabase
- Email confirmation
- Successful login
- Login token generation
- Public endpoint access
- Protected endpoint without token
- Protected endpoint with valid token
- Protected endpoint with invalid token
- Protected endpoint with modified token
- Reusable authentication middleware
- Protected dashboard
- Logout endpoint
- Swagger UI authentication
- Swagger protected endpoint access
- Swagger unauthorized request

### 📊 HTTP Status Codes

| Status | Meaning |
|--------|---------|
| `200` | Successful request |
| `201` | User successfully created |
| `204` | Logout successful with no response body |
| `400` | Invalid or missing request data |
| `401` | Authentication required or token invalid |

### 🔒 Security Practices
- Supabase credentials are stored in `.env`
- `.env` is excluded through `.gitignore`
- `.env.example` contains placeholders only
- Protected routes require Bearer authentication
- JWT tokens are verified through Supabase
- Invalid or expired tokens are rejected with `401 Unauthorized`

### Key Skills
- Supabase Auth
- JWT Authentication
- Bearer Token Authentication
- Express Middleware
- Protected API Routes
- Authentication Flow
- User Signup & Login
- Logout Handling
- Token Verification
- Swagger UI
- OpenAPI Documentation
- Environment Variables
- API Security
- Authentication Testing

---

# 🕷️ Week 05 — The Polite Scraper

**Objective:** Build a small, reliable, and responsible web-scraping pipeline that discovers, extracts, normalizes, validates, caches, stores, and reports structured data from the public **Books to Scrape** practice sandbox.

### Assignment
| Detail | Information |
|--------|-------------|
| **Assignment** | A9 — The Polite Scraper |
| **Track** | Backend AI Engineering |
| **Week** | 05 |
| **Language** | JavaScript / Node.js |
| **Target** | Books to Scrape |
| **Status** | Completed |

### What I Built
- Built a complete polite web-scraping pipeline for the Books to Scrape practice sandbox
- Processed exactly the first 3 catalogue pages
- Discovered 60 unique book detail URLs
- Fetched and cached catalogue and detail HTML locally
- Parsed HTML using Cheerio
- Extracted structured book information from detail pages
- Preserved raw source values such as price_text
- Normalized prices into price_gbp
- Validated normalized records using Zod
- Prevented duplicate records using canonical product URLs
- Added provenance through source_page and fetched_at
- Handled a deliberately broken test URL without terminating the run
- Applied request timeouts and polite request delays
- Generated raw, validated, error, and operational report files
- Designed the pipeline so reruns remain idempotent and do not produce duplicate records

### 🕷️ Scraping Pipeline

```text
Target Classification
    │
    ▼
 Fetch
    │
    ▼
  Cache
    │
    ▼
Discover
    │
    ▼
 Extract
    │
    ▼
Normalize
    │
    ▼
 Validate
    │
    ▼
  Store
    │
    ▼
  Report
```

### 🎯 Assignment Requirements

| Requirement | Result |
|-------------|--------|
| First 3 catalogue pages | ✅ Completed |
| Unique book URLs | ✅ 60 discovered |
| Detail page extraction | ✅ Completed |
| Raw values preserved | ✅ Completed |
| Price normalization | ✅ Completed |
| Schema validation | ✅ Completed |
| Duplicate prevention | ✅ Completed |
| Broken page handling | ✅ Completed |
| Local caching | ✅ Completed |
| Run reporting | ✅ Completed |
| Idempotent reruns | ✅ Completed |

### 📦 Record Structure
Raw records contain the following fields:
```text
title
product_url
price_text
availability_text
rating_text
description
source_page
fetched_at

```
After normalization, the price is represented as:
```text
price_gbp
```
The original price_text is preserved alongside the normalized value.

### 🌐 Target & Scope

The scraper targets:
```text
https://books.toscrape.com/
```

The assignment is intentionally limited to the first 3 catalogue pages and the required book information from the 60 discovered detail pages.
The implementation does not access login-protected, paywalled, private, restricted, or unrelated websites.

### 🤖 Robots & Responsible Scraping
The target's robots endpoint was checked:
```text
https://books.toscrape.com/robots.txt
```
Result:
```text
404 Not Found
No robots file found.
```
A missing robots.txt was not treated as permission to scrape without limits.
The scraper therefore applies responsible collection practices:
- Identifying User-Agent
- Request timeout of 5000 ms
- Minimum 500 ms delay between real network requests
- Local caching to avoid unnecessary requests
- HTTP status validation
- No delay for cache hits
- Only required data is collected
- No authentication, paywall, or access-control bypassing
- Official APIs should be preferred for real-world services where available

### 🧪 Validation & Failure Handling
Each detail page is processed independently so a single failure does not terminate the complete run.
Failure handling includes:
- 200 → process normally
- Timeout → retry once
- 5xx → retry once
- 404 → no retry
- 403 → no retry
- Other request failures → log and skip
A deliberately fake book URL was added during testing to verify failure isolation.
Example checkpoint:
```text
=== STAGE 5 CHECKPOINT ===
pages_fetched=0
cache_hits=60
valid_records=60
invalid_records=0
failed_pages=1
duration_ms=1733
STAGE 5 PASSED
```
The pages_fetched=0 result is expected when all legitimate detail pages are already cached. The deliberately broken URL was uncached, failed as expected, and was skipped without affecting the 60 valid records.

### 📊 Final Pipeline Results

| Metric | Result |
|--------|--------|
| Catalogue pages processed | 3 |
| Unique book URLs | 60 |
| Detail pages processed | 60 |
| Valid records | 60 |
| Invalid records | 0 |
| Failed test pages | 1 |
| Duplicate output records | 0 |
| Cache hits | 60 on the demonstrated run |
| Run status | PASSED |

### 📁 Generated Outputs
The Week 05 scraper produces:

| File | Purpose |
|------|---------|
| output/books.json | Normalized and validated book records |
| output/errors.json | Invalid records |
| output/raw-books.json | Raw extracted records |
| output/run-report.json | Operational run summary |
| output/sample-run-report.json | Published sample evidence |

Generated cache files and normal development outputs are excluded from Git through .gitignore, while the sample run report can be published as evidence.

### ♻️ Idempotency
The scraper is designed to be safely rerunnable.
```text
Run 1 → 60 valid records
Run 2 → 60 valid records
```
A second run does not append another 60 records to produce 120 duplicates. Output is regenerated from the current validated dataset.

### 🧠 Key Skills
- Web Scraping
- Cheerio HTML Parsing
- Fetch API
- Local Response Caching
- Request Timeouts
- Polite Request Throttling
- URL Discovery
- Data Extraction
- Data Normalization
- Zod Schema Validation
- Duplicate Prevention
- Error Isolation
- Idempotent Processing
- Provenance Tracking
- JSON Data Storage
- Operational Run Reporting
- Responsible Data Collection
- Node.js File System
- JavaScript Backend Development

### 📝 Honest Limitation
The scraper is designed specifically for the current HTML structure of **Books to Scrape**.
Its selectors depend on the target page structure, so HTML changes may require selector updates. It is not intended to be a universal scraper.
A browser automation tool such as Playwright could be useful for JavaScript-rendered websites, but it was not necessary for this assignment because the required data was available directly in the returned HTML.

### 📚 Stage Commit History
```text
Stage 0: classify scraping target
Stage 1: fetch and cache HTML
Stage 2: discover catalogue pages
Stage 3: extract detail page records
Stage 4: normalize and validate records
Stage 6: publish scraper evidence
```

### 🎓 Week 05 Learning Outcomes
By completing this assignment, I practiced:
- Designing a complete backend scraping pipeline
- Understanding responsible web data collection
- Working with HTML parsing using Cheerio
- Discovering and deduplicating URLs
- Building a local caching layer
- Handling network failures without terminating a pipeline
- Applying retries selectively
- Normalizing raw values into structured data
- Validating records with schemas
- Preserving raw and normalized data together
- Designing idempotent data-processing workflows
- Producing operational run reports
- Thinking about reliability, provenance, and failure isolation

---


# ✅ Week 07 — FlowAI Visual AI Workflow Builder
**FlyRank AI Internship · Backend AI Engineering Track**

**# Objective**

Build a visual platform that allows users to design, connect, and execute AI-powered decision workflows using React Flow, Express.js, OpenRouter, and Inngest.

**# Assignment**

| Detail | Information |
|--------|-------------|
| **Project** | FlowAI Visual AI Workflow Builder |
| **Track** | Backend AI Engineering |
| **Week** | 07 |
| **Language** | JavaScript |
| **Frontend Framework** | React |
| **Frontend Tool** | Vite |
| **Visual Workflow Editor** | @xyflow/react |
| **Backend Runtime** | Node.js |
| **Backend Framework** | Express.js |
| **AI Integration** | OpenRouter API |
| **AI Client** | OpenAI SDK |
| **Background Execution** | Inngest |
| **Development Environment** | Local |

**### What I Built**

- Built an interactive visual workflow editor using React Flow
- Added and managed decision nodes within workflows
- Enabled users to move, organize, and connect workflow nodes
- Added editable prompts for AI decision evaluation
- Implemented YES / NO conditional branching paths
- Integrated OpenRouter through the OpenAI SDK for AI-powered decisions
- Connected the Express backend with background workflow execution through Inngest
- Added workflow execution status tracking
- Added execution logs for inspecting workflow activity
- Supported workflow configuration import and export in JSON format
- Added basic workflow execution error handling
- Included basic protection against unwanted workflow loops

**### 🏗️ System Architecture**

FlowAI separates the visual workflow editor, backend API, AI decision evaluation, and background execution responsibilities.

```text
                  User
                   |
                   v
          React Frontend (Vite)
                   |
                   v
          React Flow Editor
                   |
                   v
          Workflow Configuration
                   |
                   v
               Express API
                   |
                   v
          Workflow Start Request
                   |
                   v
          Inngest Background Job
                   |
                   v
           Workflow Execution
                   |
                   v
           Decision Node Logic
                   |
                   v
             OpenRouter API
                   |
                   v
           AI Decision Evaluation
                   |
             +-----+-----+
             |           |
             v           v
            YES          NO
             |           |
             v           v
        YES Branch    NO Branch
             |           |
             +-----+-----+
                   |
                   v
          Continue Workflow
                   |
                   v
           Execution Status
              & Logs
                   |
                   v
            React Frontend
```

The diagram represents the documented workflow concept. Exact internal implementation details depend on the project code.

**### 🔄 Workflow Execution Flow**

1. The user opens the FlowAI visual workflow editor.
2. The user creates decision nodes and connects them using React Flow.
3. AI prompts are configured for individual decision nodes.
4. The workflow is prepared for execution.
5. The frontend sends a workflow start request to the Express backend.
6. The backend initiates background execution through Inngest.
7. The workflow processes its decision nodes.
8. OpenRouter evaluates the configured AI prompts.
9. The AI decision determines the YES / NO branching path.
10. The workflow continues through its connected nodes.
11. Execution status and logs are made available for retrieval.
12. Basic error handling and loop protection help manage execution problems.

**### ✨ Key Features**

- **Visual Workflow Editor:** Build workflows using an interactive React Flow editor
- **Decision Nodes:** Add and manage decision nodes within a workflow
- **Node Management:** Move, organize, and connect workflow nodes
- **Editable AI Prompts:** Customize prompts used for AI decision evaluation
- **YES / NO Branching:** Create conditional paths based on AI-generated decisions
- **OpenRouter Integration:** Evaluate workflow decisions using an AI model through OpenRouter
- **Background Execution:** Execute workflows using Inngest
- **Execution Status:** Track the status of workflow executions
- **Execution Logs:** Retrieve logs to understand workflow execution
- **JSON Import & Export:** Import and export workflow configurations in JSON format
- **Error Handling:** Handle basic workflow execution errors
- **Loop Protection:** Include basic protection against unwanted workflow loops

**### 🛠️ Week 07 Tech Stack**

| Technology | Purpose |
|------------|---------|
| React | Frontend application |
| Vite | Frontend development and build tooling |
| @xyflow/react | Visual workflow editor and node connections |
| Node.js | Backend JavaScript runtime |
| Express.js | Backend API and request handling |
| Inngest | Background workflow execution |
| OpenAI SDK | AI client integration |
| OpenRouter API | AI model access and decision evaluation |
| dotenv | Environment variable configuration |
| cors | Cross-origin resource sharing |
| JSON | Workflow import and export format |
| npm | Package and dependency management |
| Git & GitHub | Version control and project documentation |

**### 🚀 Getting Started**

**#### Prerequisites**

Install the following before running the project:

- Node.js
- npm
- An OpenRouter API key
- Git

Verify your installed versions:

```bash
node --version
npm --version
```

**#### 1. Backend Setup**

Navigate to the backend directory:

```bash
cd backend
npm install
```

Configure the backend `.env` file with your OpenRouter API key and required Inngest development settings.

Start the backend server:

```bash
npm run dev
```

**#### 2. Frontend Setup**

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Vite will display the local frontend URL in the terminal.

**#### 3. Start Inngest Dev Server**

Open another terminal and navigate to the backend directory:

```bash
cd backend
npx inngest-cli dev -u http://localhost:3000/api/inngest
```

**#### 4. Open Inngest Dashboard**

Once the Inngest development server is running, open:

```text
http://localhost:8288
```

The dashboard can be used to inspect the registered Inngest functions and background execution activity.

**### 🌐 API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Backend health check |
| POST | `/api/workflow/start` | Starts workflow execution |
| GET | `/api/executions/:id` | Retrieves execution status and logs |
| Inngest endpoint | `/api/inngest` | Inngest function serving endpoint |

**#### 1. Health Check**

```http
GET /api/health
```

Used to check backend service availability.

**#### 2. Start Workflow Execution**

```http
POST /api/workflow/start
```

Starts a workflow execution through the backend. The endpoint is responsible for initiating the workflow execution process.

**#### 3. Retrieve Execution Details**

```http
GET /api/executions/:id
```

Retrieves execution information using the execution ID. The endpoint provides access to execution status and logs.

**#### 4. Inngest Function Endpoint**

```text
/api/inngest
```

Used by Inngest to communicate with the backend and serve registered background functions.

**### 🧠 AI Decision Evaluation**

FlowAI uses the OpenRouter API through the OpenAI SDK to evaluate AI-powered workflow decisions.

The decision evaluation process allows workflow nodes to use editable prompts and determine which branch should execute.

**#### Decision Branching**

```text
           Decision Node
                 |
                 v
           AI Evaluation
                 |
           +-----+-----+
           |           |
           v           v
          YES          NO
           |           |
           v           v
       YES Branch   NO Branch
```

The decision result controls the next workflow path. This makes it possible to create conditional AI workflows instead of executing every connected node in the same sequence.

**### ⚙️ Background Workflow Execution**

FlowAI uses **Inngest** to handle background workflow execution.

The backend exposes an Inngest serving endpoint, allowing Inngest to communicate with the application and execute registered workflow functions.

The Inngest development server can be started locally using:

```bash
npx inngest-cli dev -u http://localhost:3000/api/inngest
```

Development dashboard:

```text
http://localhost:8288
```

Background execution helps separate workflow processing from the initial frontend request.

**### 📊 Execution Monitoring**

FlowAI provides execution status tracking and logs. These capabilities help users understand the progress of a workflow and inspect its execution activity.

The backend exposes:

```http
GET /api/executions/:id
```

This endpoint retrieves execution status and logs for a particular execution ID.

**### 📦 Workflow JSON Import & Export**

FlowAI supports importing and exporting workflow configurations using JSON. This provides a way to preserve workflow configurations and reuse them without manually rebuilding the complete visual workflow.

The JSON format is used for workflow configuration exchange.

**### 🔁 Error Handling and Loop Protection**

Workflow execution can encounter errors or unwanted looping behavior. FlowAI includes basic error handling and loop protection to help manage these situations.

These safeguards are intended to improve workflow execution reliability and prevent basic execution issues. The exact retry policies, loop limits, and error mappings depend on the implementation.

**### 🔐 Security and Configuration**

The application uses environment variables to manage backend configuration and external API credentials.

**#### Security Guidelines**

- Store the OpenRouter API key in the backend `.env` file
- Never commit API keys or sensitive credentials to GitHub
- Keep external API credentials on the backend
- Avoid exposing private API credentials in frontend code
- Keep local environment files excluded from version control

**#### Environment Configuration**

Configure the backend environment file with:

- OpenRouter API credentials
- Required Inngest development settings
- Other backend configuration required by the application

The exact environment variable names depend on the backend implementation.

**### 🎓 Learning Outcomes**

By working on this project, I practiced:

- Building visual workflow editors using React Flow
- Creating and connecting interactive workflow nodes
- Managing decision-based workflow structures
- Implementing YES / NO branching logic
- Integrating OpenRouter with the OpenAI SDK
- Using AI prompts for decision evaluation
- Building backend APIs using Express.js
- Understanding background execution with Inngest
- Connecting frontend workflow configuration with backend execution
- Tracking workflow execution status and logs
- Working with JSON-based workflow import and export
- Implementing basic error handling
- Understanding loop protection in workflow systems
- Managing backend environment variables and API credentials

**### 🚀 Project Highlights**

This project brings together visual workflow design and AI-powered backend execution.

Key areas covered:

- Interactive workflow construction
- AI-powered decision evaluation
- Conditional workflow branching
- Background workflow processing
- Execution monitoring
- JSON workflow configuration
- Backend API integration
- Basic execution reliability safeguards

**### 🗺️ Week 07 Feature Checklist**

| Feature | Included in Project Scope |
|---------|---------------------------|
| Visual workflow editor | Yes |
| Add decision nodes | Yes |
| Move workflow nodes | Yes |
| Connect workflow nodes | Yes |
| Editable AI prompts | Yes |
| YES / NO branching | Yes |
| OpenRouter integration | Yes |
| AI decision evaluation | Yes |
| Inngest background execution | Yes |
| Execution status tracking | Yes |
| Execution logs | Yes |
| Workflow JSON import | Yes |
| Workflow JSON export | Yes |
| Basic error handling | Yes |
| Loop protection | Yes |

**### Key Skills**

- React
- Vite
- React Flow / @xyflow/react
- Visual Workflow Design
- Node Management
- AI Decision Evaluation
- OpenRouter API
- OpenAI SDK
- Inngest Background Execution
- Express.js API Development
- Conditional Branching
- JSON Import & Export
- Execution Monitoring
- Error Handling
- Loop Protection
- Environment Configuration

**### 📝 Implementation Notes**

The documented workflow describes the project scope and intended execution flow. Exact internal implementation details, environment variable names, retry policies, loop limits, and error mappings depend on the project code.


---

# 🚀 Week 08 — LeadFlow: Embeddable Widget & Lead-Capture Platform

**FlyRank AI Internship · Backend AI Engineering Track**

### 🎯 Objective

Build an embeddable lead-capture platform that allows workspace owners to create widgets, generate JavaScript embed snippets, integrate forms into external websites, and manage captured leads through a dashboard.

### 📋 Assignment

| Detail | Information |
|--------|-------------|
| **Project** | LeadFlow — Embeddable Widget & Lead-Capture Platform |
| **Track** | Backend AI Engineering |
| **Week** | 08 |
| **Language** | JavaScript |
| **Backend Runtime** | Node.js |
| **Backend Framework** | Express.js |
| **Database** | PostgreSQL |
| **ORM** | Prisma |
| **Authentication** | JWT |
| **Validation** | Zod |
| **Frontend** | React |
| **Development Environment** | Local + Docker |

### ✨ What I Built

- Developed an embeddable lead-capture platform using Node.js and Express.js
- Implemented JWT-based user authentication
- Created widget management APIs with CRUD operations
- Implemented owner-scoped widget and submission access
- Generated unique public widget keys
- Generated JavaScript embed snippets for external websites
- Implemented versioned widget JavaScript delivery
- Created a public widget configuration endpoint
- Added Cache-Control and ETag support
- Integrated the widget with a separate-origin customer demo website
- Implemented cross-origin form submissions using CORS
- Added Zod-based submission validation
- Implemented request payload size protection
- Added IP-based public submission rate limiting
- Implemented honeypot-based spam protection
- Integrated geographic enrichment with provider fallback
- Added non-blocking webhook notification handling
- Stored lead submissions in PostgreSQL using Prisma ORM
- Built a dashboard for widget and lead management
- Tested public API responses and collected technical evidence

### 🏗️ System Architecture

LeadFlow separates authenticated workspace management, public widget delivery, customer submissions, and dashboard operations.

```text
              WORKSPACE OWNER
                    |
                    v
             JWT Authentication
                    |
                    v
              Express API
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
          -----------------------
                    |
                    v
              CUSTOMER SITE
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
          -----------------------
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

### 🔄 Submission Workflow

1. The workspace owner registers and logs into LeadFlow.
2. The owner creates a lead-capture widget.
3. The backend generates a unique public widget key.
4. An embed snippet is generated for the widget.
5. The snippet is added to an external customer website.
6. The browser loads the versioned widget JavaScript.
7. The widget retrieves its public configuration.
8. The lead-capture form is displayed to website visitors.
9. Visitors submit their information through the form.
10. The backend validates the submission and applies spam protection.
11. Geographic enrichment is attempted through the provider fallback.
12. The submission is stored in PostgreSQL.
13. Optional notifications are handled separately.
14. The workspace owner reviews captured leads through the dashboard.

### 🛠️ Week 08 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Backend JavaScript runtime |
| Express.js | Backend API |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Zod | Request validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource sharing |
| express-rate-limit | API rate limiting |
| React | Dashboard frontend |
| HTML, CSS, JavaScript | Customer demo and widget |
| Docker | Local database environment |
| Jest | Backend testing |
| Git & GitHub | Version control |

### 🌐 Main API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register workspace |
| POST | `/api/auth/login` | Authenticate workspace |
| GET | `/api/widgets` | List owned widgets |
| POST | `/api/widgets` | Create widget |
| GET | `/api/widgets/:id` | Retrieve widget |
| PUT | `/api/widgets/:id` | Update widget |
| DELETE | `/api/widgets/:id` | Delete widget |
| GET | `/api/analytics` | Retrieve dashboard analytics |
| GET | `/api/public/submissions/config/:publicKey` | Retrieve public widget configuration |
| POST | `/api/public/submissions/:publicKey` | Submit visitor information |
| GET | `/widget.v1.js?id=PUBLIC_KEY` | Retrieve versioned widget JavaScript |

### 🔐 Security and Reliability

- JWT-based authentication for workspace operations
- Owner-scoped widget and submission access
- Zod-based input validation
- Request body size limit of 100 KB
- Public submission rate limiting
- Honeypot spam protection
- Cross-origin request handling
- Environment-based secrets
- Non-blocking notification side effects
- Geographic provider fallback

### 🧪 Testing & Verification

The following manual checks were performed:

| Test | Verified Result |
|------|-----------------|
| Backend health check | HTTP 200 |
| Public widget configuration | HTTP 200 |
| Versioned widget JavaScript | HTTP 200 |
| CORS preflight | HTTP 204 |
| Invalid submission payload | HTTP 400 |
| Honeypot submission | HTTP 202 |
| Oversized request body | HTTP 413 |
| Customer website lead submission | Successful |

Rate-limit behavior and geo-provider fallback should be reported separately when their behavioral tests are completed.

Detailed test outputs and screenshots are maintained in the Week 08 `EVIDENCE.md` and `evidence/` directory.

### 🎓 Week 08 Learning Outcomes

By completing this assignment, I practiced:

- Building authenticated backend applications
- Designing RESTful APIs using Express.js
- Working with PostgreSQL and Prisma ORM
- Implementing tenant and owner-level data isolation
- Developing embeddable JavaScript widgets
- Understanding versioned asset delivery and HTTP caching
- Handling cross-origin browser requests
- Validating public API inputs
- Implementing rate limiting and spam protection
- Working with external geographic providers
- Handling non-blocking background side effects
- Testing API security and reliability
- Maintaining technical documentation and evidence

### 🗺️ Week 08 Feature Checklist

| Feature | Project Scope |
|---------|---------------|
| JWT Authentication | Included |
| Widget CRUD | Included |
| Owner-scoped access | Included |
| Embed snippet generation | Included |
| Versioned widget JavaScript | Included |
| Public configuration API | Included |
| Cache-Control and ETag | Included |
| Cross-origin integration | Included |
| Submission validation | Included |
| Payload size protection | Included |
| Rate limiting | Implemented |
| Honeypot spam protection | Implemented |
| Geo provider fallback | Implemented; behavioral verification pending |
| Non-blocking notifications | Implemented |
| Dashboard analytics | Included |

### 📁 Week 08 Project Structure

```text
week-08/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   ├── tests/
│   └── package.json
│
├── frontend/
│   └── Dashboard application
│
├── customer-site/
│   ├── index.html
│   ├── widget.js
│   └── serve.js
│
├── docs/
├── evidence/
├── README.md
├── BUILDLOG.md
├── EVIDENCE.md
├── capstone.yaml
├── .env.example
├── .gitignore
└── docker-compose.yml
```

### 📝 Implementation Notes

LeadFlow demonstrates an embeddable lead-capture workflow with a separate customer website and authenticated workspace dashboard.

The project includes manual API verification and supporting evidence. Features whose behavioral tests are still pending are documented separately rather than being presented as fully verified.

---

# 🚀 Repository Highlights
- RESTful API Development
- Express.js Backend
- CRUD Operations
- SQL Database Integration
- SQLite Database Integration
- PostgreSQL Database Integration
- Supabase Authentication
- JWT Bearer Authentication
- Protected API Routes
- Authentication Middleware
- Persistent Data Storage
- Docker Containerization
- Docker Compose
- Docker Named Volumes
- Repository Pattern
- Service Layer Architecture
- Request Validation
- Error Handling
- Swagger Integration
- OpenAPI Documentation
- API Security
- Environment Configuration
- Clean Folder Structure
- Modular Express Router
- Multi-Week Architecture
- Database Persistence Testing
- Authentication Testing
- GitHub Best Practices
---

# 🎯 Learning Goals
During this internship I aim to:
- Build Production Ready APIs
- Learn Backend Engineering
- Improve Problem Solving
- Master REST Architecture
- Learn API Documentation Standards
- Build Scalable Node.js Applications
- Understand Software Architecture
- Learn Database Engineering
- Understand Docker & Containerization
- Work with PostgreSQL
- Implement Secure Authentication
- Build Protected APIs
- Work with JWT Authentication
- Become an AI Backend Engineer

---
# 🗺️ Internship Roadmap
```text
✅ Week 01
      │
      ▼
✅ Week 02
      │
      ▼
✅ Week 03
      │
      ▼
✅ Week 03A
      │
      ▼
✅ Week 04
      │
      ▼
✅ Week 05
      │
      ▼
✅ Week 06
      │
      ▼
✅ Week 07
      │
      ▼
✅ Week 08
      │
      ▼
🎯 Internship Complete

```
---

# 📝 Notes
### `server.js`
Each week's `server.js` is a standalone implementation and can be executed independently.
### `routes.js`
Each week's `routes.js` exports an Express Router that is mounted by the root `server.js`.
This modular approach allows multiple internship assignments to run under a single Express application while keeping every assignment independently executable.
### Week 03A Architecture
Week 03A extends the backend architecture by introducing a PostgreSQL repository and service layer while using Docker Compose to run the API and database together.
### Week 04 Authentication
Week 04 extends the backend learning journey by introducing authentication and API security using Supabase Auth, JWT Bearer tokens, reusable Express middleware, protected routes, and Swagger authentication testing.
### Week 05 Web Scraping
Week 05 extends the backend learning journey into responsible web data collection by introducing HTML parsing, URL discovery, local caching, data normalization, schema validation, failure isolation, idempotent processing, and operational run reporting.

### Week 07 FlowAI Visual AI Workflow Builder

Week 07 extends the backend learning journey into visual AI workflow development by introducing React Flow, AI-powered decision evaluation through OpenRouter, YES / NO conditional branching, background execution with Inngest, workflow JSON import and export, and execution monitoring.

### Week 08 LeadFlow — Embeddable Widget & Lead-Capture Platform

Week 08 extends the backend learning journey into embeddable platform development by introducing authenticated widget management, JavaScript embed snippet generation, versioned widget delivery, cross-origin form submissions, PostgreSQL persistence with Prisma, request validation, rate limiting, honeypot spam protection, geographic provider fallback, and non-blocking webhook notifications.

---

# 🚀 Future Plans
- MongoDB Integration
- Unit Testing
- CI/CD Pipeline
- Advanced Data Pipelines
- Advanced Backend Projects
- Production Deployment Improvements

---

# 👨‍💻 Author
**Mukim Shah**
Backend AI Engineering Intern
FlyRank AI
GitHub:
https://github.com/mukim-shah
LinkedIn:
https://www.linkedin.com/in/mukim-shah-377825334/

---
# ⭐ Repository Status

This repository is actively maintained and will continue to be updated throughout my **FlyRank Backend AI Engineering Internship** as I complete new assignments and backend projects.
New assignments and projects will be added weekly as I progress through the internship.