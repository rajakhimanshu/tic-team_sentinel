import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import connectToDatabase from "./config/database.js";
import errorHandler from "./middleware/errorHandler.js";
import languageRoutes from "./routes/languageRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

// Routes
app.use("/api/v1/languages", languageRoutes);
app.use("/api/v1/auth", authRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ success: true, message: "Backend is running" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handler
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    await connectToDatabase();
    app.listen(PORT, () => {
      console.log(`✅ TIC Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`❌ Server failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();

export default app;
