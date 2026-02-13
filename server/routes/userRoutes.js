
// import express from "express";
// import { protect, adminOnly } from "../middleware/authMiddleware.js";
// import {
//   addUserByAdmin,
//   getUsersByAdmin,
//   toggleUserStatus,
// } from "../controllers/userController.js";

// const router = express.Router();

// /**
//  * @route   POST /api/users
//  * @desc    Admin adds a new user
//  * @access  Admin
//  */
// router.post("/", protect, adminOnly, addUserByAdmin);

// /**
//  * @route   GET /api/users
//  * @desc    Admin gets only users added by them
//  * @access  Admin
//  */
// router.get("/", protect, adminOnly, getUsersByAdmin);

// /**
//  * @route   PATCH /api/users/:id/status
//  * @desc    Activate / Deactivate user
//  * @access  Admin
//  */
// router.patch("/:id/status", protect, adminOnly, toggleUserStatus);

// export default router;


import express from "express";
import { getAllUsers } from "../controllers/userController.js";
import { adminCreateUser } from "../controllers/authController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// 👤 Admin → add user
router.post("/", protect, adminOnly, adminCreateUser);

// 👤 Admin → get all users
router.get("/", protect, adminOnly, getAllUsers);

export default router;
