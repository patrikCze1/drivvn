import type { Colour } from "./colour.js";

export type Car = {
  id: number;
  make: string;
  model: string;
  buildDate: string;
  colourId: number;
};

export type CarSummary = Pick<Car, "id" | "make" | "model">;

export type CarDetail = Omit<Car, "colourId"> & {
  colour: Colour;
};

export type CreateCarDto = Omit<Car, "id">;
