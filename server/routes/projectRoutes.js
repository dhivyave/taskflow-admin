// import express from "express";
// import protect from "../middleware/authMiddleware.js";
// import adminOnly from "../middleware/roleMiddleware.js";
// import {
//   createProject,
//   getMyProjects
// } from "../controllers/projectController.js";

// const router = express.Router();

// // Admin creates project
// router.post("/", protect, adminOnly, createProject);

// // Admin & User can view their projects
// router.get("/", protect, getMyProjects);

// export default router;
import express from "express";
import {
  createProject,
  getProjects,
} from "../controllers/projectController.js";
import {protect} from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin (Team Lead) only
router.post("/", protect, admin, createProject);

// Admin can see all projects
router.get("/", protect, getProjects);

export default router;
