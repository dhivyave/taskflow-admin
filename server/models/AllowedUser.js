import mongoose from "mongoose";

const allowedUserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  role: {
    type: String,
    default: "user"
  },
  isRegistered: {
    type: Boolean,
    default: false
  }
});

export default mongoose.model("AllowedUser", allowedUserSchema);
