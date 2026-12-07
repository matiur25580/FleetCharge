# FleetCharge API reference (current implementation)

All API endpoints are prefixed with \`/api\`. Public routes are liveness/readiness and registration, login, refresh and logout. The remaining routes require a valid \`Authorization: Bearer <accessToken>\`. The API resolves organization scope from the authenticated token and verifies the user's active membership and current role; clients must never supply a trusted organization ID.

## Health and authentication

| Method | Path | Access | Contract |
|---|---|---|---|
| GET | /health/live | Public | Process liveness |
| GET | /health/ready | Public | MongoDB readiness; 503 when disconnected |
| POST | /auth/register | Public | Create user, organization, owner membership and token pair |
| POST | /auth/login | Public | Verify credentials and issue token pair for an active membership |
| POST | /auth/refresh | Public | One-time refresh-token rotation |
| POST | /auth/logout | Public | Revoke presented refresh token |
| GET | /auth/me | Authenticated | Current user, organization and role |

Passwords are scrypt-hashed. Access tokens are short-lived signed tokens; refresh tokens are opaque, stored as SHA-256 digests, expire after 30 days and are rotated on refresh. Suspended or missing membership is rejected.

## Fleet and charging operations

| Method | Path | Access / behavior |
|---|---|---|
| GET | /dashboard | Authenticated operational metrics and energy totals; cost totals grouped by currency |
| GET / POST | /depots | List depots / owner, admin or fleet-manager creates a depot |
| GET / POST | /chargers | List chargers with optional depot/status filters / privileged create |
| PATCH | /chargers/:id/status | Owner/admin/fleet-manager/operator status update; charging chargers cannot be reclassified |
| GET / POST | /vehicles | List vehicles / privileged create |
| GET / POST | /sessions | List sessions / owner, admin, fleet-manager or operator schedules a session |
| PATCH | /sessions/:id/start | Owner/admin/fleet-manager/operator starts a scheduled session with start SOC |
| PATCH | /sessions/:id/complete | Complete active session with SOC, energy, integer minor-unit cost, currency context and meter source |
| GET / POST | /alerts | List alerts / owner, admin, fleet-manager or operator records an alert |
| PATCH | /alerts/:id/status | Acknowledge or resolve an alert |
| GET | /analytics/overview | Tenant-scoped energy, cost-by-currency, utilization, fleet status and alert analytics; maximum 90-day range |

### Maintenance assurance

| Method | Path | Access / behavior |
|---|---|---|
| GET | /maintenance | Tenant-scoped paginated work orders and due/overdue summaries |
| POST | /maintenance | Owner/admin/fleet-manager schedules preventive, inspection, repair or calibration work |
| PATCH | /maintenance/:id/status | Owner/admin/fleet-manager/operator advances scheduled → in_progress → completed, or cancels before completion |

Maintenance creation validates that depot and charger belong to the active tenant/depot. Charging chargers cannot be scheduled. Starting work moves eligible chargers into maintenance; completion/cancellation of an in-progress order restores availability. Completion/cancellation requires notes and records parts cost in integer minor units.

### Demand response planning

| Method | Path | Access / behavior |
|---|---|---|
| GET | /demand-response | Latest 50 tenant-scoped advisory plans |
| POST | /demand-response | Owner/admin/fleet-manager creates a plan using available tenant resources and a 15-minute allocator |
| PATCH | /demand-response/:id/status | Owner/admin/fleet-manager approves or cancels a draft; approved plans can be cancelled |

Planning is limited to 72 hours and 30 vehicle/charger pairs per plan. The allocator respects charger rated power and site power cap after baseline load, prioritizes critical/high/medium/low demand, and returns a 422 capacity error if requested energy cannot fit. Approval does not reserve connectors, create charging sessions, alter charger state or issue hardware commands.

## Audit and role model

- \`GET /audit?page=\` — owner/admin only; returns 25 tenant-scoped audit events per page.
- Owner/admin/fleet_manager can create depots, chargers, vehicles, maintenance orders and demand-response plans.
- Owner/admin/fleet_manager/operator can operate charging sessions, update charger status, record alerts and advance maintenance work orders.
- Audit history is restricted to owner/admin.
- Finance and viewer roles are read-only under the implemented mutation guards; all authenticated reads remain tenant-scoped.
- Organization scope is taken from the authenticated principal. Nested depot, charger, vehicle, session, maintenance and plan references are checked against that organization.
- Conditional state updates reject stale or invalid lifecycle transitions where implemented.

## Errors and integration boundaries

- 400: Zod validation errors and invalid analytics range.
- 401: missing or invalid bearer token.
- 403: inactive membership or insufficient role.
- 404: unknown route or tenant-scoped resource not found.
- 409: duplicate/conflicting resource or invalid lifecycle transition.
- 422: demand-response capacity shortfall.
- Health readiness returns 503 when MongoDB is disconnected.
- Costs use ISO 4217 currency codes and integer minor units; the API does not silently combine currencies or perform FX conversion.
- Meter readings are operator-entered with source context. No OCPP/provider integration, remote charger start/stop, utility tariff API, grid dispatch or physical infrastructure control is implemented.
- Demand-response plans are advisory proposals only. This API reference does not claim charger safety certification, utility/grid operator approval, regulatory compliance or production readiness.
