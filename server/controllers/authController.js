

//  import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// export const adminCreateUser = async (req, res) => {
//   try {
//     console.log("ADMIN CREATE USER API HIT");

//     const { name, email, password, role } = req.body;

//     // 🔴 validation
//     if (!name || !email || !password) {
//       return res.status(400).json({
//         message: "Name, email and password are required",
//       });
//     }

//     const emailLower = email.toLowerCase();

//     const existingUser = await User.findOne({ email: emailLower });
//     if (existingUser) {
//       return res.status(400).json({
//         message: "User already exists",
//       });
//     }

//     // 🔐 hash admin-set password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     console.log("PLAIN PASSWORD:", password);
//     console.log("HASHED PASSWORD:", hashedPassword);

//     const user = await User.create({
//       name,                    // ✅ VERY IMPORTANT
//       email: emailLower,
//       password: hashedPassword,
//       role: role || "user",
//       status: "Active",
//     });

//     res.status(201).json({
//       message: "User added successfully",
//       user,
//     });
//   } catch (err) {
//     console.error("ADD USER ERROR:", err);
//     res.status(500).json({ message: "Failed to add user" });
//   }
// };
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const emailLower = email.toLowerCase();

//     const user = await User.findOne({ email: emailLower });

//     // ❌ User not found
//     if (!user) {
//       return res.status(400).json({
//         message: "Email not registered. Contact admin."
//       });
//     }

//     // 🔐 Password check
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({
//         message: "Incorrect password"
//       });
//     }

//     // ✅ LOGIN ALLOWED FOR BOTH ADMIN & USER
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.status(200).json({
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role
//       }
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Login failed" });
//   }
// };







 import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const adminCreateUser = async (req, res) => {
  try {
    console.log("ADMIN CREATE USER API HIT");

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const emailLower = email.toLowerCase();

    const existingUser = await User.findOne({ email: emailLower });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: emailLower,
      password: hashedPassword,
      role: "user",          // 🔒 FORCE USER
      status: "Active",
    });

    res.status(201).json({
      message: "User added successfully",
      user,
    });
  } catch (err) {
    console.error("ADD USER ERROR:", err);
    res.status(500).json({ message: "Failed to add user" });
  }
};
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const emailLower = email.toLowerCase();

    const exists = await User.findOne({ email: emailLower });
    if (exists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name,
      email: emailLower,
      password: hashedPassword,
      role: "admin",      // 🔥 FORCE ADMIN
      status: "Active",
    });

    res.status(201).json({
      message: "Admin registered successfully",
    });
  } catch (err) {
    res.status(500).json({ message: "Admin registration failed" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const emailLower = email.toLowerCase();

    const user = await User.findOne({ email: emailLower });

    // ❌ User not found
    if (!user) {
      return res.status(400).json({
        message: "Email not registered. Contact admin."
      });
    }

    // 🔐 Password check
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password"
      });
    }

    // ✅ LOGIN ALLOWED FOR BOTH ADMIN & USER
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};
