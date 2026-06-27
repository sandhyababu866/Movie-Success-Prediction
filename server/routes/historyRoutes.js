import express from "express";
import { getHistory } from "../controllers/historyController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { deleteHistory } from "../controllers/historyController.js";

const router = express.Router();

router.get("/", protect, getHistory);
router.delete("/:id", deleteHistory);

export default router;