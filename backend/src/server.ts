
import "dotenv/config";

import express from "express";
import cors from "cors";

import { prisma } from "./lib/prisma";

const app = express();

const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(
  cors({
    origin:
      process.env.FRONTEND_URL ||
      "http://localhost:4321",
  })
);

app.use(express.json({ limit: "100kb" }));

// ========================================
// EXPRESS HEALTH CHECK
// ========================================

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "IEG Backend API is running!",
  });
});

// ========================================
// POSTGRESQL HEALTH CHECK
// ========================================

app.get("/api/db-health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      success: true,
      database: "PostgreSQL",
      message: "Database connected successfully!",
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(503).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

// ========================================
// START SERVER
// ========================================

const server = app.listen(PORT, () => {
  console.log(
    `IEG Backend running on http://localhost:${PORT}`
  );
});

// Graceful shutdown
async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
