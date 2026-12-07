# FleetCharge architecture

## Milestone 1 boundary
npm workspaces contain a React/TypeScript/Vite frontend and Express/TypeScript API backed by MongoDB/Mongoose.

## API baseline
- Zod validates environment configuration at startup.
- Helmet, explicit CORS and a bounded JSON body limit provide the HTTP baseline.
- Pino structured logs redact credential-like fields.
- Liveness is independent of MongoDB; readiness reflects database connection state.
- Stable JSON errors avoid exposing internal exception details.

## Milestone 2 domain plan
Tenant-scoped depots, charging stations, connector inventory, fleet vehicles, charging sessions, energy and cost readings, and operational alerts.

## Trust boundaries
- Tenant scope comes from authenticated membership, never request-supplied organization IDs.
- External charger/OCPP integration and remote hardware control are outside the initial scope.
- Meter and cost values need explicit units, currency and source context.

## Milestone 2 domain and API
- `/api/auth/*`: organization registration/login, refresh rotation, logout and current profile.
- `/api/depots`: tenant-scoped depot inventory.
- `/api/chargers`: charger inventory, connector type, rated power, connector count and operational status.
- `/api/vehicles`: fleet vehicle registry, battery capacity and state of charge.
- `/api/sessions`: scheduled, active and completed charging session records with meter and cost values.
- `/api/alerts`: operational exception records and acknowledgement/resolution.
- `/api/dashboard`: depot, charger, vehicle, session and energy summary. Cost totals are grouped by ISO currency code rather than combined across currencies.

Tenant scope is derived from active membership. Depot/charger/vehicle references are checked within the organization before scheduling a session. Session state transitions are constrained. This milestone records operator-entered meter data; it does not integrate OCPP/provider APIs or remotely control charger hardware.

## Milestone 5 — depot demand response planning
- A deterministic 15-minute allocator prioritizes critical/high/medium/low energy demand while respecting each selected charger's rated power and the depot site cap after baseline load.
- Planning inputs are tenant-scoped active depot, available chargers and available vehicles. Duplicate chargers/vehicles are rejected; plans are immutable after creation except for the guarded draft/approved/cancelled status lifecycle.
- The allocator reports any unallocated energy; the API rejects plans that cannot meet all requested energy within the 72-hour horizon.
- Approval is a governance decision only. Plans do not reserve physical assets, create sessions, control chargers, or represent utility/grid operator dispatch.
