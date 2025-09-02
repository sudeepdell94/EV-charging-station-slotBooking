import User from "../model/user.js";
import pkg from "jsonwebtoken";
import { encryptPassword, decryptPassword } from "../helper/auth.js";

const { sign } = pkg;

// ✅ Register User (Encrypt Password)
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ error: "Email already exists" });

    // Encrypt password and save user
    const encryptedPassword = encryptPassword(password);
    const user = await User.create({ name, email, password: encryptedPassword });

    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Login User (Decrypt and Compare Password)
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Email not registered" });

    // Ensure encrypted password exists
    if (!user.password) {
      return res.status(500).json({ message: "Stored password missing" });
    }

    // Decrypt and compare
    const decryptedPassword = decryptPassword(user.password);
    if (password !== decryptedPassword) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Generate JWT token
    const token = sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export default {
  registerUser,
  loginUser,
};
