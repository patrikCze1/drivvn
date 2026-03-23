import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../app.js";
import { closeDb } from "../db/connection.js";

const validCar = {
  make: "Toyota",
  model: "Corolla",
  buildDate: new Date().toISOString().split("T")[0],
  colourId: 1,
};

afterAll(() => {
  closeDb();
});

describe("POST /cars", () => {
  it("creates a new car", async () => {
    const res = await request(app).post("/cars").send(validCar);
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.make).toBe("Toyota");
    expect(res.body.model).toBe("Corolla");
  });

  it("returns 400 for missing make", async () => {
    const res = await request(app)
      .post("/cars")
      .send({ ...validCar, make: "" });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/make is required/);
  });

  it("returns 400 for missing model", async () => {
    const res = await request(app)
      .post("/cars")
      .send({ ...validCar, model: "" });
    expect(res.status).toBe(400);
  });

  it("returns 400 for missing buildDate", async () => {
    const res = await request(app)
      .post("/cars")
      .send({ ...validCar, buildDate: "" });
    expect(res.status).toBe(400);
  });

  it("returns 400 for missing colourId", async () => {
    const res = await request(app)
      .post("/cars")
      .send({ ...validCar, colourId: undefined });
    expect(res.status).toBe(400);
  });

  it("returns 400 for non-existent colourId", async () => {
    const res = await request(app)
      .post("/cars")
      .send({ ...validCar, colourId: -1 });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/non-existent colour/);
  });

  it("returns 400 for car older than 4 years", async () => {
    const res = await request(app)
      .post("/cars")
      .send({ ...validCar, buildDate: "2010-01-01" });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/older than 4 years/);
  });
});

describe("GET /cars", () => {
  beforeAll(async () => {
    for (let i = 0; i < 3; i++) {
      await request(app)
        .post("/cars")
        .send({ ...validCar, make: `Make${i}` });
    }
  });

  it("returns paginated results", async () => {
    const res = await request(app).get("/cars?page=1&limit=2");
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(2);
    expect(res.body.page).toBe(1);
    expect(res.body.limit).toBe(2);
    expect(res.body.total).toBeGreaterThanOrEqual(3);
    expect(res.body.totalPages).toBeGreaterThanOrEqual(2);
  });

  it("returns summary fields only (no buildDate, no colourId)", async () => {
    const res = await request(app).get("/cars?page=1&limit=1");
    const car = res.body.data[0];
    expect(car).toHaveProperty("id");
    expect(car).toHaveProperty("make");
    expect(car).toHaveProperty("model");
    expect(car).not.toHaveProperty("buildDate");
    expect(car).not.toHaveProperty("colourId");
  });

  it("defaults to page 1 limit 10", async () => {
    const res = await request(app).get("/cars");
    expect(res.status).toBe(200);
    expect(res.body.page).toBe(1);
    expect(res.body.limit).toBe(10);
  });
});

describe("GET /cars/:id", () => {
  let carId: number;

  beforeAll(async () => {
    const res = await request(app).post("/cars").send(validCar);
    carId = res.body.id;
  });

  it("returns car detail with nested colour", async () => {
    const res = await request(app).get(`/cars/${carId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(carId);
    expect(res.body.make).toBe("Toyota");
    expect(res.body.buildDate).toBeDefined();
    expect(res.body.colour).toEqual({ id: 1, name: "Red" });
    expect(res.body).not.toHaveProperty("colourId");
  });

  it("returns 404 for non-existent car", async () => {
    const res = await request(app).get("/cars/999");
    expect(res.status).toBe(404);
  });
});

describe("PUT /cars/:id", () => {
  let carId: number;

  beforeAll(async () => {
    const res = await request(app).post("/cars").send(validCar);
    carId = res.body.id;
  });

  it("updates an existing car", async () => {
    const res = await request(app)
      .put(`/cars/${carId}`)
      .send({ ...validCar, make: "Honda", model: "Civic" });
    expect(res.status).toBe(200);
    expect(res.body.make).toBe("Honda");
    expect(res.body.model).toBe("Civic");
  });

  it("does not validate build date age on update", async () => {
    const res = await request(app)
      .put(`/cars/${carId}`)
      .send({ ...validCar, buildDate: "2010-01-01" });
    expect(res.status).toBe(200);
  });

  it("returns 404 for non-existent car", async () => {
    const res = await request(app).put("/cars/999").send(validCar);
    expect(res.status).toBe(404);
  });

  it("returns 400 for invalid data", async () => {
    const res = await request(app).put(`/cars/${carId}`).send({ make: "" });
    expect(res.status).toBe(400);
  });
});

describe("DELETE /cars/:id", () => {
  let carId: number;

  beforeAll(async () => {
    const res = await request(app).post("/cars").send(validCar);
    carId = res.body.id;
  });

  it("deletes an existing car", async () => {
    const res = await request(app).delete(`/cars/${carId}`);
    expect(res.status).toBe(204);

    const getRes = await request(app).get(`/cars/${carId}`);
    expect(getRes.status).toBe(404);
  });

  it("returns 404 for non-existent car", async () => {
    const res = await request(app).delete("/cars/999");
    expect(res.status).toBe(404);
  });
});
