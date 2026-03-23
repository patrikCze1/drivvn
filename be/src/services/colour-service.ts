import * as colourRepo from "../repos/colour-repo.js";
import type { Colour, CreateColourDto } from "../types/colour.js";
import { validateColourDto } from "../validations/colour-validations.js";

export function getAllColours(): Colour[] {
  return colourRepo.getAllColours();
}

export function getColourById(id: number): Colour | undefined {
  return colourRepo.getColourById(id);
}

export function createColour(dto: CreateColourDto): Colour {
  validateColourDto(dto);
  return colourRepo.createColour({ name: dto.name.trim() });
}

export function updateColour(id: number, dto: CreateColourDto): Colour | undefined {
  validateColourDto(dto);
  return colourRepo.updateColour(id, { name: dto.name.trim() });
}

export function deleteColour(id: number): boolean {
  return colourRepo.deleteColour(id);
}
