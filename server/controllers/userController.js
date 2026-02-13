
// import User from "../models/User.js";

// /**
//  * @desc   Admin creates a user
//  * @route  POST /api/users
//  * @access Admin
//  */
// export const addUserByAdmin = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     const exists = await User.findOne({ email });
//     if (exists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const user = await User.create({
//       name,
//       email,
//       password,
//       role: "user",
//       createdBy: req.user._id,
//     });

//     // ✅ RETURN SAFE DATA HERE
//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       isActive: user.isActive,
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * @desc   Toggle user active status
//  * @route  PATCH /api/users/:id/status
//  * @access Admin
//  */
// export const toggleUserStatus = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     user.isActive = !user.isActive;
//     await user.save();

//     res.json({
//       message: "User status updated",
//       isActive: user.isActive,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

import User from "../models/User.js";
 export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({
      role: "user",
      name: { $exists: true, $ne: "" } // 👈 IMPORTANT
    }).select("name email role isActive");

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};
