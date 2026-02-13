import express from "express";
import AllowedUser from "../models/AllowedUser.js";

const router = express.Router();

router.post("/add-user", async (req, res) => {
  const { name, email } = req.body;

  try {
    const exists = await AllowedUser.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already added" });
    }

    const user = new AllowedUser({ name, email });
    await user.save();

    res.json({ message: "User added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;