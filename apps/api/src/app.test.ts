import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";

const protectedRoutes: Array<["GET" | "POST" | "PATCH", string]> = [
  ["GET", "/api/auth/me"],
  ["GET", "/api/dashboard"],
  ["GET", "/api/depots"], ["POST", "/api/depots"],
  ["GET", "/api/chargers"], ["POST", "/api/chargers"],
  ["PATCH", "/api/chargers/000000000000000000000001/status"],
  ["GET", "/api/vehicles"], ["POST", "/api/vehicles"],
  ["GET", "/api/sessions"], ["POST", "/api/sessions"],
  ["PATCH", "/api/sessions/000000000000000000000001/start"],
  ["PATCH", "/api/sessions/000000000000000000000001/complete"],
  ["GET", "/api/alerts"], ["POST", "/api/alerts"],
  ["PATCH", "/api/alerts/000000000000000000000001/status"],
  ["GET", "/api/maintenance"], ["POST", "/api/maintenance"],
  ["PATCH", "/api/maintenance/000000000000000000000001/status"],
  ["GET", "/api/demand-response"], ["POST", "/api/demand-response"],
  ["PATCH", "/api/demand-response/000000000000000000000001/status"],
  ["GET", "/api/audit"],
  ["GET", "/api/analytics/overview"],
];

describe("FleetCharge HTTP security boundary", () => {
  it("serves liveness without authentication", async () => {
    const response = await request(createApp()).get("/api/health/live");
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: "ok", service: "fleetcharge-api" });
  });

  it("reports readiness with an explicit database state", async () => {
    const response = await request(createApp()).get("/api/health/ready");
    expect([200, 503]).toContain(response.status);
    expect(["ready", "not_ready"]).toContain(response.body.status);
    expect(["connected", "disconnected"]).toContain(response.body.database);
  });

  it.each(protectedRoutes)("rejects unauthenticated %s %s", async (method, path) => {
    const agent = request(createApp());
    const response = method === "GET" ? await agent.get(path)
      : method === "POST" ? await agent.post(path)
      : await agent.patch(path);
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("rejects malformed bearer tokens before protected handlers", async () => {
    const response = await request(createApp()).get("/api/depots")
      .set("Authorization", "Bearer malformed-token");
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("returns a stable not-found response", async () => {
    const response = await request(createApp()).get("/missing");
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});
