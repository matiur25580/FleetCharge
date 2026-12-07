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


---

## Enterprise project guide

### Product positioning
Electric fleet operators coordinate depots, chargers, vehicles, charging sessions, energy costs, maintenance and advisory demand-response plans.

### Capability map
- Fleet energy command center
- Depot and site inventory
- Charger asset register
- Vehicle fleet overview
- Charging session operations
- Energy and cost analytics
- Operational alert queue
- Charger maintenance planner
- Demand response scenarios
- Power-cap allocation review
- Depot performance comparison
- Audit and operations reporting

### Architecture and engineering approach
Build on the repository's existing React, TypeScript, Express and MongoDB/Mongoose foundation. Keep domain rules and authorization in the API, validate untrusted input at boundaries, and preserve tenant scope and auditable workflow decisions where implemented.

### Security and operational guidance
- Keep production secrets outside source control; use managed secret injection and HTTPS.
- Apply least privilege, bounded pagination, validated lifecycle transitions and server-side authorization.
- Treat the frontend as a user-experience layer, not a security boundary.
- The feature and integration boundaries documented in the milestone notes remain authoritative.

### Quality gates
Run the repository's documented typecheck, test, lint/format and build commands before release. Verify CI against the exact commit being reviewed.

### Industry-aligned roadmap candidates
Potential future investments include SSO/MFA, lifecycle-based provisioning, event-driven integrations with retry/idempotency contracts, richer observability and service objectives, accessibility verification, retention controls, recovery exercises and threat-model review. These are candidates, not claims of delivered functionality.

## Illustrative dashboard gallery
The 12 dashboard concepts below are arranged in a **single vertical column**. All records, counts and chart values are fictional sample data. These are illustrative mockups, not captured product screenshots, live metrics or proof that every pictured workflow is implemented.

![FleetCharge — 12 illustrative dashboard concepts](docs/assets/dashboard-gallery.svg)

1. **Fleet energy command center** — A concept view showing the workflow context, operational signals and review priorities for fleet energy command center.
2. **Depot and site inventory** — A concept view showing the workflow context, operational signals and review priorities for depot and site inventory.
3. **Charger asset register** — A concept view showing the workflow context, operational signals and review priorities for charger asset register.
4. **Vehicle fleet overview** — A concept view showing the workflow context, operational signals and review priorities for vehicle fleet overview.
5. **Charging session operations** — A concept view showing the workflow context, operational signals and review priorities for charging session operations.
6. **Energy and cost analytics** — A concept view showing the workflow context, operational signals and review priorities for energy and cost analytics.
7. **Operational alert queue** — A concept view showing the workflow context, operational signals and review priorities for operational alert queue.
8. **Charger maintenance planner** — A concept view showing the workflow context, operational signals and review priorities for charger maintenance planner.
9. **Demand response scenarios** — A concept view showing the workflow context, operational signals and review priorities for demand response scenarios.
10. **Power-cap allocation review** — A concept view showing the workflow context, operational signals and review priorities for power-cap allocation review.
11. **Depot performance comparison** — A concept view showing the workflow context, operational signals and review priorities for depot performance comparison.
12. **Audit and operations reporting** — A concept view showing the workflow context, operational signals and review priorities for audit and operations reporting.


## API and security references
- [Current API reference](docs/API.md) — route contracts, roles, tenant boundaries and hardware-integration limits.
- [Security test matrix](docs/security-test-matrix.md) — existing automated evidence and prioritized tenant-isolation/RBAC gaps.
