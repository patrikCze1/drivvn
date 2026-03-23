import { getDb } from "../db/connection.js";
import type { Car, CarSummary, CarDetail, CreateCarDto } from "../types/car.js";
import type { PaginationParams } from "../types/pagination.js";

export function getAllCars(params: PaginationParams): { data: CarSummary[]; total: number } {
  const total = getDb().prepare("SELECT COUNT(*) AS count FROM car").get() as { count: number };
  const data = getDb()
    .prepare("SELECT id, make, model FROM car LIMIT ? OFFSET ?")
    .all(params.limit, (params.page - 1) * params.limit) as CarSummary[];
  return { data, total: total.count };
}

export function getCarById(id: number): CarDetail | undefined {
  const row = getDb()
    .prepare(
      `
      SELECT c.id, c.make, c.model, c.build_date AS buildDate,
             co.id AS colourId, co.name AS colourName
      FROM car c
      JOIN colour co ON co.id = c.colour_id
      WHERE c.id = ?
    `,
    )
    .get(id) as
    | {
        id: number;
        make: string;
        model: string;
        buildDate: string;
        colourId: number;
        colourName: string;
      }
    | undefined;
  if (!row) return undefined;
  return {
    id: row.id,
    make: row.make,
    model: row.model,
    buildDate: row.buildDate,
    colour: { id: row.colourId, name: row.colourName },
  };
}

export function createCar(dto: CreateCarDto): Car {
  const result = getDb()
    .prepare("INSERT INTO car (make, model, build_date, colour_id) VALUES (?, ?, ?, ?)")
    .run(dto.make, dto.model, dto.buildDate, dto.colourId);
  return { id: Number(result.lastInsertRowid), ...dto };
}

export function updateCar(id: number, dto: CreateCarDto): Car | undefined {
  const result = getDb()
    .prepare("UPDATE car SET make = ?, model = ?, build_date = ?, colour_id = ? WHERE id = ?")
    .run(dto.make, dto.model, dto.buildDate, dto.colourId, id);
  if (result.changes === 0) return undefined;
  return { id, ...dto };
}

export function deleteCar(id: number): boolean {
  const result = getDb().prepare("DELETE FROM car WHERE id = ?").run(id);
  return result.changes > 0;
}
