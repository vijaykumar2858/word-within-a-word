import cors from "cors";
import gameRoutes from "./routes/game.routes.js";
import express from "express";
import { routeNotFound } from "./middleware/notFound.js";
import { errorHandling } from "./middleware/errorHandler.js";
export const app = express();

app.use(
  // It allows your React frontend at http://localhost:5173 to access responses from your backend.
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Word game API is running",
  });
});

app.use("/api/game", gameRoutes);

// Catch-all for undefined routes
app.use(routeNotFound);

app.use(errorHandling);
export default app;
