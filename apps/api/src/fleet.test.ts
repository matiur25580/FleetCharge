import {describe,it,expect} from "vitest";import request from "supertest";import {createApp} from "./app.js";
describe("FleetCharge tenant boundary",()=>{it("requires active authentication for fleet inventory",async()=>{const r=await request(createApp()).get("/api/depots");expect(r.status).toBe(401);expect(r.body.error.code).toBe("UNAUTHORIZED");});});
