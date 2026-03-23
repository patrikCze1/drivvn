import type { CreateColourDto } from "../types/colour.js";
import { ValidationError } from "../errors/validation-error.js";

export function validateColourDto(dto: CreateColourDto): void {
  if (!dto.name || typeof dto.name !== "string" || dto.name.trim().length === 0) {
    throw new ValidationError("name is required and must be a non-empty string");
  }
}
