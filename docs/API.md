# FleetCharge API (Milestone 2)

All endpoints are prefixed with `/api`. Except authentication routes, requests require `Authorization: Bearer <accessToken>`.

## Authentication
- `POST /auth/register` — `{name,email,password,organizationName}`; password minimum 12 characters.
- `POST /auth/login` — `{email,password}`.
- `POST /auth/refresh` — `{refreshToken}`; rotates the opaque refresh token.
- `POST /auth/logout` — `{refreshToken}`; revokes the presented token.
- `GET /auth/me` — current user and workspace.

## Fleet inventory
- `GET /dashboard` — operational metrics and energy totals; costs are grouped by currency.
- `GET /depots`, `POST /depots` — create/list depots (`code,name,address,timezone`).
- `GET /chargers?depotId=&status=`, `POST /chargers` — charger/connector inventory.
- `PATCH /chargers/:id/status` — update to available/faulted/offline/maintenance; charging chargers cannot be manually reclassified.
- `GET /vehicles`, `POST /vehicles` — fleet registry with battery capacity and current state of charge.

## Charging operations
- `GET /sessions?state=`, `POST /sessions` — schedule a session for an available charger and vehicle at an active depot. Currency must be an ISO 4217 three-letter code.
- `PATCH /sessions/:id/start` — `{startSoc}`; scheduled → active.
- `PATCH /sessions/:id/complete` — `{startSoc,endSoc,energyKwh,costMinor,meterSource,notes}`; active → completed. Cost is stored in integer minor units and associated with the session currency.
- `GET /alerts`, `POST /alerts` — record operational alerts.
- `PATCH /alerts/:id/status` — acknowledge or resolve an alert.
- `GET /audit?page=` — owner/admin audit history.

## Security and scope
Tenant identity is derived from active membership, never from a client-supplied organization ID. Depot, charger and vehicle references are validated within the authenticated workspace. Meter readings are operator-entered records and must retain their source context. No OCPP integration, utility tariff API, remote start/stop command or infrastructure optimization action is implemented.

\n## Energy intelligence (Milestone 3)
- `GET /analytics/overview?from=&to=` — tenant-scoped daily energy delivery, completed-session totals, average session energy, cost by ISO currency, charger utilization, charger/vehicle status and open-alert severity.
- Reporting defaults to the last 30 days and accepts a maximum 90-day range.
- Costs remain grouped by currency; no implicit FX conversion or cross-currency sum is performed.
- Charger utilization is calculated from completed-session occupied minutes over the selected reporting period.
