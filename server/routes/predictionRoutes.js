import express from "express";
import { predictMovie } from "../controllers/predictController.js";
import { getStats } from "../controllers/statsController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, predictMovie);

router.get("/stats", getStats);

export default router;