import express from "express";
import "dotenv/config";

import db from "./db/index.js";
import { jobTable as jobsTable } from "./db/schema.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running successfully 🚀",
  });
});

// Create Job
app.post("/job", async (req, res, next) => {
  try {
    const { image, cmd = null } = req.body;

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const [insertResult] = await db
      .insert(jobsTable)
      .values({ image, cmd })
      .returning({
        id: jobsTable.id,
      });

    return res.status(201).json({
      success: true,
      jobId: insertResult.id,
    });
  } catch (error) {
    next(error);
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
