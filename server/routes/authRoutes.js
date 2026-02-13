
// import express from "express";
// import { adminCreateUser, loginUser } from "../controllers/authController.js";

// const router = express.Router();

// router.post("/admin/add-user", adminCreateUser);
// router.post("/login", loginUser);
// router.post("/register", registerAdmin);

// export default router;



import express from "express";
import {
  adminCreateUser,
  loginUser,
  registerAdmin   // 👈 ADD THIS
} from "../controllers/authController.js";

const router = express.Router();

router.post("/admin/add-user", adminCreateUser);
router.post("/login", loginUser);
router.post("/register", registerAdmin);

export default router;
