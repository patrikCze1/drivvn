import { Router } from "express";
import * as colourService from "../services/colour-service.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json(colourService.getAllColours());
});

router.get("/:id", (req, res) => {
  const colour = colourService.getColourById(Number(req.params.id));
  if (!colour) {
    res.status(404).json({ error: "Colour not found" });
    return;
  }
  res.json(colour);
});

router.post("/", (req, res) => {
  const colour = colourService.createColour(req.body);
  res.status(201).json(colour);
});

router.put("/:id", (req, res) => {
  const colour = colourService.updateColour(Number(req.params.id), req.body);
  if (!colour) {
    res.status(404).json({ error: "Colour not found" });
    return;
  }
  res.json(colour);
});

router.delete("/:id", (req, res) => {
  const deleted = colourService.deleteColour(Number(req.params.id));
  if (!deleted) {
    res.status(404).json({ error: "Colour not found" });
    return;
  }
  res.status(204).end();
});

export default router;
