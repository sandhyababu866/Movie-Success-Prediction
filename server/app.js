import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import predictionRoutes from "./routes/predictionRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/predict", predictionRoutes);
app.use("/auth", authRoutes);
app.use("/history", historyRoutes);


export default app;