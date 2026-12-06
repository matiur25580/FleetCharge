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
