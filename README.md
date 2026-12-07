# FleetCharge

Fleet charging operations and energy intelligence platform.

FleetCharge coordinates electric fleet depots, chargers, vehicles, charging sessions, energy costs and operational availability.

## Technology
- React, TypeScript and Vite
- Node.js, Express and TypeScript
- MongoDB and Mongoose
- Zod, Pino, Helmet and explicit CORS
- Vitest and Supertest
- Docker Compose and GitHub Actions

## Getting started
1. Copy `.env.example` to `.env`.
2. Start MongoDB locally or run `docker compose up --build`.
3. Run `npm install`.
4. Run `npm run dev`.

API liveness: `GET /api/health/live`; readiness: `GET /api/health/ready`.

## Milestones
- **M1 — Engineering foundation:** monorepo, secure API baseline, frontend shell, tests, Docker and CI.
- **M2 — Fleet charging operations:** depots, chargers, vehicles, sessions, energy/cost records and operational alerts.

This system records charging operations; it does not remotely control physical chargers in the initial milestones.

- **M4 — Charger maintenance assurance:** tenant-scoped preventive maintenance and inspection work orders, due-date tracking, technician assignment, status transitions, completion notes, parts-cost records and charger maintenance status coordination.

- **M5 — Depot demand response planning:** tenant-scoped, priority-aware charging allocation proposals constrained by charger ratings, baseline load and a site power cap, with review/approval and audit history. Plans are advisory and never dispatch hardware commands.
