import * as carRepo from "../repos/car-repo.js";
import type { Car, CarSummary, CarDetail, CreateCarDto } from "../types/car.js";
import type { PaginatedResult, PaginationParams } from "../types/pagination.js";
import { validateCarDto, validateBuildDateAge } from "../validations/car-validations.js";

export function getAllCars(params: PaginationParams): PaginatedResult<CarSummary> {
  const { data, total } = carRepo.getAllCars(params);
  return {
    data,
    total,
    page: params.page,
    limit: params.limit,
    totalPages: Math.ceil(total / params.limit),
  };
}

export function getCarById(id: number): CarDetail | undefined {
  return carRepo.getCarById(id);
}

export function createCar(dto: CreateCarDto): Car {
  validateCarDto(dto);
  validateBuildDateAge(dto.buildDate);
  return carRepo.createCar(dto);
}

export function updateCar(id: number, dto: CreateCarDto): Car | undefined {
  validateCarDto(dto);
  return carRepo.updateCar(id, dto);
}

export function deleteCar(id: number): boolean {
  return carRepo.deleteCar(id);
}
