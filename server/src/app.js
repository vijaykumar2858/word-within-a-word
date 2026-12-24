import cors from "cors";
import gameRoutes from "./routes/game.routes.js";
import express from "express";
const app = express();

app.use(
  // It allows your React frontend at http://localhost:5173 to access responses from your backend.
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/api/game", gameRoutes);

export default app;
