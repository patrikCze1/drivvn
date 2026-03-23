import type { Colour } from "./colour.js";

export interface Car {
  id: number;
  make: string;
  model: string;
  buildDate: string;
  colourId: number;
}

export interface CarSummary {
  id: number;
  make: string;
  model: string;
}

export interface CarDetail {
  id: number;
  make: string;
  model: string;
  buildDate: string;
  colour: Colour;
}

export interface CreateCarDto {
  make: string;
  model: string;
  buildDate: string;
  colourId: number;
}
