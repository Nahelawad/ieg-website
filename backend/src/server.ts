
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:4321",
}));

app.use(express.json({ limit: "100kb" }));

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "IEG Backend API is running!",
  });
});

app.listen(PORT, () => {
  console.log(`IEG Backend running on http://localhost:${PORT}`);
});
