import express from "express";
import colourRoutes from "./routes/colour-routes.js";
import carRoutes from "./routes/car-routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/colours", colourRoutes);
app.use("/cars", carRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
