import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import app from "../app.js";
import { closeDb } from "../db/connection.js";

afterAll(() => {
  closeDb();
});

describe("GET /colours", () => {
  it("returns seeded colours", async () => {
    const res = await request(app).get("/colours");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(4);
    expect(res.body[0]).toEqual({ id: 1, name: "Red" });
    expect(res.body[3]).toEqual({ id: 4, name: "Black" });
  });
});

describe("GET /colours/:id", () => {
  it("returns a colour by id", async () => {
    const res = await request(app).get("/colours/2");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 2, name: "Blue" });
  });

  it("returns 404 for non-existent colour", async () => {
    const res = await request(app).get("/colours/999");
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Colour not found");
  });
});

describe("POST /colours", () => {
  it("creates a new colour", async () => {
    const res = await request(app).post("/colours").send({ name: "Green" });
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe("Green");
  });

  it("trims whitespace from name", async () => {
    const res = await request(app).post("/colours").send({ name: "  Yellow  " });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Yellow");
  });

  it("returns 400 for empty name", async () => {
    const res = await request(app).post("/colours").send({ name: "" });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/name is required/);
  });

  it("returns 400 for missing name", async () => {
    const res = await request(app).post("/colours").send({});
    expect(res.status).toBe(400);
  });
});

describe("PUT /colours/:id", () => {
  it("updates an existing colour", async () => {
    const res = await request(app).put("/colours/1").send({ name: "Crimson" });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: "Crimson" });
  });

  it("returns 404 for non-existent colour", async () => {
    const res = await request(app).put("/colours/-1").send({ name: "Nope" });
    expect(res.status).toBe(404);
  });

  it("returns 400 for invalid data", async () => {
    const res = await request(app).put("/colours/1").send({ name: "" });
    expect(res.status).toBe(400);
  });
});

describe("DELETE /colours/:id", () => {
  let colourId: number;

  beforeEach(async () => {
    const res = await request(app).post("/colours").send({ name: "Temp" });
    colourId = res.body.id;
  });

  it("deletes an existing colour", async () => {
    const res = await request(app).delete(`/colours/${colourId}`);
    expect(res.status).toBe(204);

    const getRes = await request(app).get(`/colours/${colourId}`);
    expect(getRes.status).toBe(404);
  });

  it("returns 404 for non-existent colour", async () => {
    const res = await request(app).delete("/colours/-1");

    expect(res.status).toBe(404);
  });
});
