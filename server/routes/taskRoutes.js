import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  createTask,
  getAdminTasks,
  toggleTaskStatus,
  deleteTask,
  getUserTasks
} from "../controllers/taskController.js";

const router = express.Router();

router
  .route("/")
  .post(protect, adminOnly, createTask)
  .get(protect, adminOnly, getAdminTasks);
router.get("/my-tasks", protect, getUserTasks);
router.patch("/:id/status", protect, adminOnly, toggleTaskStatus);
router.delete("/:id", protect, adminOnly, deleteTask);

export default router;
