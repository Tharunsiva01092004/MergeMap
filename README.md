# MergeMap

MergeMap is a pull request review operations project for engineering teams. It ingests GitHub pull request events, stores workflow data, calculates review signals, and provides a dashboard for exploring review operations.

## Project status

The backend and webhook service contain working implementation for the core pull request workflow. The dashboard is an early interface: some screens are static prototypes, and onboarding can fall back to simulated data. This repository is not a production-ready hosted service.

## What is implemented

| Area | Done in this repository |
| --- | --- |
| GitHub webhook ingress | Bun and Express endpoint, HMAC SHA-256 signature verification, payload validation, and event normalization. |
| Pull request persistence | Stores webhook logs, pull request data, changed files, repositories, developers, and review records in PostgreSQL. |
| Database schema | Flyway migrations V1–V14 for the current workflow, expertise, assignment, review, and escalation data. |
| Complexity engine | Deterministic V1 score using changed file count, additions, deletions, and directory spread. Cyclomatic complexity and test coverage are placeholders. |
| Expertise engine | Calculates file and scope familiarity from the historical PR data present in the database, with time decay. |
| Reviewer assignment | Scores candidates from the synchronized repository developer pool, excludes the PR author and already assigned reviewers, and applies a seniority gate for high-complexity PRs. |
| Review tracking | Fetches and persists GitHub review activity through the review synchronization service. |
| Escalation engine | Checks open assignments, advances reminder/stale/reassignment states, and can request a new reviewer. The current scheduled scan interval in code is 10 seconds. |
| Dashboard | React routes and interface for overview, onboarding, flow, knowledge, escalations, and settings. |

## What is partial or not done

- Most dashboard views are not connected to live workflow queries. Onboarding includes API calls and a simulation fallback.
- Contributor synchronization is limited; there is no complete background sync of every repository contributor or organization member.
- Historical PR backfill for new installations is not implemented.
- Webhook forwarding and engine events do not use a durable queue/outbox with retry and dead-letter handling.
- Escalation notification delivery is a mock integration, not a real email or chat service.
- Production deployment, operational monitoring, and a full end-to-end integration are not provided here.

## Workflow

```text
GitHub pull request webhook
        ↓
Bun webhook service: verify, validate, normalize, persist
        ↓
Spring Boot API and PostgreSQL
        ↓
Complexity → expertise → reviewer assignment
        ↓
Scheduled escalation checks
        ↓
React dashboard views
```

## Technology

| Component | Stack | Directory |
| --- | --- | --- |
| API and workflow engines | Java 21, Spring Boot, Spring Data JPA | `backend/spring-api` |
| Database | PostgreSQL and Flyway | `backend/spring-api/src/main/resources/db/migration` |
| Webhook service | Bun, TypeScript, Express, Zod | `integrations/github-webhook-service` |
| Dashboard | React, TypeScript, Vite, Tailwind CSS | `frontend/dashboard` |
| Local data services | Docker Compose, PostgreSQL, Valkey | `infra/docker` |

## Run locally

### Requirements

- Java 21
- Docker with Docker Compose
- Bun
- Node.js and npm
- Git Bash or WSL for the setup script on Windows

### 1. Start PostgreSQL and Valkey

From the repository root, run:

```bash
bash scripts/setup-local.sh
```

The script creates local environment files from the checked-in examples and starts the data services. Review local values and replace example credentials where appropriate. Do not commit real secrets.

### 2. Start the Spring API

```bash
cd backend/spring-api
./mvnw spring-boot:run
```

On Windows PowerShell, run `.\mvnw.cmd spring-boot:run` from `backend/spring-api`. Flyway applies migrations when the application starts.

### 3. Start the webhook service

Create `integrations/github-webhook-service/.env` from `.env.example`, then set the webhook secret and GitHub App credentials for your local setup.

```bash
cd integrations/github-webhook-service
bun install
bun run dev
```

The service exposes `GET http://localhost:3001/health` and `POST http://localhost:3001/webhook/github`.

### 4. Start the dashboard

```bash
cd frontend/dashboard
npm install
npm run dev
```

Vite prints the local dashboard URL after startup.

## Tests

Backend and webhook test suites are included. Tests cover selected authentication, complexity, assignment, escalation, and review synchronization behavior. A passing CI result is not asserted here.

## Security

Use dedicated development credentials. Never commit `.env` files, GitHub App private keys, webhook secrets, or real user data. The Docker configuration is for local development; add appropriate authentication and network controls before exposing services.

