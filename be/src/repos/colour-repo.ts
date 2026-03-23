import { getDb } from "../db/connection.js";
import type { Colour, CreateColourDto } from "../types/colour.js";

export function getAllColours(): Colour[] {
  return getDb().prepare("SELECT id, name FROM colour").all() as Colour[];
}

export function getColourById(id: number): Colour | undefined {
  return getDb().prepare("SELECT id, name FROM colour WHERE id = ?").get(id) as Colour | undefined;
}

export function createColour(dto: CreateColourDto): Colour {
  const result = getDb().prepare("INSERT INTO colour (name) VALUES (?)").run(dto.name);
  return { id: Number(result.lastInsertRowid), name: dto.name };
}

export function updateColour(id: number, dto: CreateColourDto): Colour | undefined {
  const result = getDb().prepare("UPDATE colour SET name = ? WHERE id = ?").run(dto.name, id);
  if (result.changes === 0) return undefined;
  return { id, name: dto.name };
}

export function deleteColour(id: number): boolean {
  const result = getDb().prepare("DELETE FROM colour WHERE id = ?").run(id);
  return result.changes > 0;
}
