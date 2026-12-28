# MergeMap

MergeMap is a pull request review operations platform for engineering teams. It combines GitHub event ingestion with workflow persistence and review intelligence to help teams understand changes, find relevant expertise, and follow up on stalled reviews.

## Product status

The repository contains an active Spring Boot backend, a GitHub webhook service, and a React dashboard. Complexity scoring, expertise tracking, reviewer assignment, and escalation workflows are implemented in varying stages. The dashboard is still evolving; some screens are prototypes and do not yet expose live workflow data. Historical backfill, organization-wide contributor synchronization, and durable event delivery remain open areas of work.

## Architecture

```text
GitHub App
    │ signed webhook
    ▼
Bun + Express webhook service ──► Spring Boot API
                                      │
                           PostgreSQL + Flyway
                                      │
                         workflow and review engines
                                      │
                              React dashboard
```

| Area | Technology | Location |
| --- | --- | --- |
| API and workflow engines | Java 21, Spring Boot, Spring Data JPA | `backend/spring-api` |
| Database | PostgreSQL, Flyway | `backend/spring-api/src/main/resources/db/migration` |
| Webhook ingress | Bun, TypeScript, Express, Zod | `integrations/github-webhook-service` |
| Dashboard | React, TypeScript, Vite, Tailwind CSS | `frontend/dashboard` |
| Local services | Docker Compose, PostgreSQL, Valkey | `infra/docker` |

## Main capabilities

- Receive and validate GitHub pull request webhooks.
- Persist pull requests, changed files, reviews, and workflow records.
- Calculate structural complexity from pull request file and change signals.
- Track file-level developer expertise and use it to inform reviewer assignment.
- Identify overdue review work through escalation rules.
- Provide dashboard views for workflow, knowledge, and escalation information.

## Local development

### Requirements

- Java 21
- Docker with Docker Compose
- Bun for the webhook service
- Node.js and npm for the dashboard
- Git Bash or WSL for the setup script on Windows

### 1. Start local data services

From the repository root, run:

```bash
bash scripts/setup-local.sh
```

The script creates local environment files from the checked-in examples and starts PostgreSQL and Valkey. Review the generated local values before using the services. Keep real secrets in local environment files; never commit them.

### 2. Start the API

In another terminal:

```bash
cd backend/spring-api
./mvnw spring-boot:run
```

On Windows PowerShell, use `.\mvnw.cmd spring-boot:run` from `backend/spring-api`. Flyway migrations run when the application starts.

### 3. Start the webhook service

Create `integrations/github-webhook-service/.env` from `.env.example`, then set the webhook secret and GitHub App values for your environment.

```bash
cd integrations/github-webhook-service
bun install
bun run dev
```

The health endpoint is `http://localhost:3001/health`; the webhook endpoint is `POST /webhook/github`.

### 4. Start the dashboard

```bash
cd frontend/dashboard
npm install
npm run dev
```

The Vite development server prints its local URL after startup.

## Project layout

```text
backend/       Spring Boot API, engines, persistence, and tests
docs/          Architecture, engine, event, and database notes
frontend/      React dashboard
infra/         Local Docker Compose and setup configuration
integrations/  GitHub webhook ingress service
scripts/       Local development setup
```

## Known limitations

- The dashboard includes prototype and simulated flows alongside real API integration.
- Contributor and organization membership synchronization is incomplete.
- Historical pull request backfill is not yet implemented.
- Webhook forwarding does not yet use a durable message queue or outbox-based retry pipeline.
- Escalation notification delivery is currently a mock integration.

## Security

Use dedicated development credentials for local work. Do not commit `.env` files, GitHub App private keys, webhook secrets, or real user data. The Compose setup is intended for local development; configure authentication and network protections before exposing services.

