import { Router } from "express";
import * as carService from "../services/car-service.js";

const router = Router();

router.get("/", (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  res.json(carService.getAllCars({ page, limit }));
});

router.get("/:id", (req, res) => {
  const car = carService.getCarById(Number(req.params.id));
  if (!car) {
    res.status(404).json({ error: "Car not found" });
    return;
  }
  res.json(car);
});

router.post("/", (req, res) => {
  const car = carService.createCar(req.body);
  res.status(201).json(car);
});

router.put("/:id", (req, res) => {
  const car = carService.updateCar(Number(req.params.id), req.body);
  if (!car) {
    res.status(404).json({ error: "Car not found" });
    return;
  }
  res.json(car);
});

router.delete("/:id", (req, res) => {
  const deleted = carService.deleteCar(Number(req.params.id));
  if (!deleted) {
    res.status(404).json({ error: "Car not found" });
    return;
  }
  res.status(204).end();
});

export default router;
