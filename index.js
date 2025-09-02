import express, { json } from "express";

import { connect } from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
// server.js
import dotenv from "dotenv";
dotenv.config();

const app = express();

// Database connection
connect(process.env.MONGO_URL)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => {
    console.error("Database connection error:", err.message);
    process.exit(1);
  });

// Middleware
const corsOptions = {
  origin: "http://localhost:5173", // Allow frontend
  methods: ["GET", "POST", "PUT", "DELETE"], // Allowed methods
  credentials: true, // If using cookies or authorization headers
};

app.use(cors(corsOptions)); // Enable CORS if your frontend is on another port
app.use(json());

// Routes
app.use("/api", authRoutes);

const port = 8000;
app.listen(port, () => console.log(`Server is running on port ${port}`));
