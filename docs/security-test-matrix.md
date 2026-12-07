# FleetCharge security test matrix

This matrix distinguishes currently automated checks from security guarantees that need authenticated, database-backed integration tests. Anonymous HTTP tests verify that protected routes reject unauthenticated requests; they do not prove tenant isolation or RBAC correctness for valid principals.

## Existing automated evidence

| Area | Current evidence | What it establishes |
|---|---|---|
| Liveness | Supertest HTTP test | Public liveness contract and service identifier |
| Routing | Supertest unknown-route test | Stable JSON 404 envelope |
| Authentication boundary | Parameterized HTTP tests for 24 protected route/method combinations | Missing bearer credentials are rejected with 401 before route handlers |
| Token parsing | Malformed bearer token regression | Invalid signature/format is rejected with 401 before database membership lookup |
| Input/domain rules | Existing unit tests for demand-response allocator and maintenance transitions | Deterministic priority/capacity allocation and allowed maintenance transitions |
| CI | Typecheck, tests and build | Automated quality gates for the reviewed revision |

## Protected HTTP request matrix

The unauthenticated matrix covers current identity, dashboard, depot list/create, charger list/create/status, vehicle list/create, session list/create/start/complete, alert list/create/status, maintenance list/create/status, demand-response list/create/status, audit and analytics overview. Public health and authentication endpoints are intentionally excluded.

## Prioritized gaps

### P0 — before sensitive production use
- Add database-backed two-tenant integration tests for every organization-owned entity: depots, chargers, vehicles, charging sessions, alerts, maintenance orders, demand-response plans and audit events.
- Test object-ID substitution for every nested depot/charger/vehicle/session/maintenance/plan route and prove cross-tenant reads, updates and state transitions cannot succeed.
- Add an authenticated role matrix for owner, admin, fleet_manager, operator, finance and viewer across every route, including audit access and all write operations.
- Verify organization IDs, actor IDs, role and membership status cannot be overridden through body, query, path or header inputs.
- Exercise concurrent refresh-token reuse, rotation, expiry, logout, suspended membership and token revocation; verify old refresh tokens cannot be replayed.
- Test duplicate registration, concurrent organization creation and unique-index race handling without partial account/workspace creation.
- Test session start/complete concurrency and atomic coordination of charger, vehicle and session state; ensure failed partial transitions do not leave resources stuck.
- Test maintenance start/completion races, charger status conflicts, cancellation, audit consistency and recovery behavior after partial writes.
- Test demand-response plan resource ownership, duplicate references, power-cap invariants, fairness/priority behavior, exact energy rounding, and concurrent approval/cancellation.
- Verify audit events are tenant-scoped, append-only at the database layer, and written only for committed business transitions.

### P1 — workflow and operational assurance
- Add authenticated end-to-end tests for registration/login/refresh/logout and full depot → charger/vehicle → scheduled/active/completed session workflows.
- Test Zod validation boundaries, malformed IDs, unknown fields, extreme numeric values, invalid currency codes and invalid date ranges.
- Test analytics period boundaries, maximum 90-day window, empty data, currency grouping and charger-utilization calculation.
- Test pagination/filter limits, query parameter validation and maximum result sizes for every list endpoint.
- Test readiness across MongoDB disconnect/reconnect and graceful shutdown.
- Add abuse controls for registration/login/refresh, rate limiting and structured-log redaction for access/refresh tokens and passwords.
- Verify alert lifecycle idempotency, invalid state transitions and entity/depot ownership.
- Test demand-response plans never create sessions, reserve connectors, alter charger status or call hardware integrations.

### P2 — resilience and governance
- Add property-based tests for allocator capacity invariants and maintenance/session state machines.
- Exercise backup/restore and disaster-recovery procedures for audit and operational records.
- Define retention, privacy, incident response and audit export policies.
- Add verified OCPP, tariff-provider or grid integrations only with explicit adapter contracts, authorization, replay protection and sandbox contract tests.

## Interpretation and limitations

The current tests are a baseline, not a security certification. Anonymous-route rejection does not prove authenticated tenant isolation, full RBAC correctness, race-safe multi-document transactions, charger safety, grid dispatch compliance, penetration-test completion or production readiness. Close P0 gaps with database-backed integration coverage before making those claims.
