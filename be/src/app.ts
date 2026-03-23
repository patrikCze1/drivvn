import express from "express";
import colourRoutes from "./routes/colour-routes.js";
import carRoutes from "./routes/car-routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();

app.use(express.json());

app.use("/colours", colourRoutes);
app.use("/cars", carRoutes);

app.use(errorHandler);

export default app;
