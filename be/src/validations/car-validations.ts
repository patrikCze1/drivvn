import * as colourRepo from "../repos/colour-repo.js";
import type { CreateCarDto } from "../types/car.js";
import { ValidationError } from "../errors/validation-error.js";

export function validateCarDto(dto: CreateCarDto): void {
  if (!dto.make || typeof dto.make !== "string") {
    throw new ValidationError("make is required");
  }
  if (!dto.model || typeof dto.model !== "string") {
    throw new ValidationError("model is required");
  }
  if (!dto.buildDate || typeof dto.buildDate !== "string") {
    throw new ValidationError("buildDate is required");
  }
  if (!dto.colourId || typeof dto.colourId !== "number") {
    throw new ValidationError("colourId is required and must be a number");
  }
  if (!colourRepo.getColourById(dto.colourId)) {
    throw new ValidationError("colourId references a non-existent colour");
  }
}

export function validateBuildDateAge(buildDate: string): void {
  const date = new Date(buildDate);
  if (isNaN(date.getTime())) {
    throw new ValidationError("buildDate must be a valid date");
  }
  const fourYearsAgo = new Date();
  fourYearsAgo.setFullYear(fourYearsAgo.getFullYear() - 4);
  if (date < fourYearsAgo) {
    throw new ValidationError("car must not be older than 4 years");
  }
}
