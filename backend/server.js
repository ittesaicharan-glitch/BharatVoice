
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import chatRoutes from "./routes/chat.js";
import serviceRoutes from "./routes/services.js";
import complaintRoutes from "./routes/complaints.js";

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.join(__dirname, "../frontend");

app.use(express.json({ limit: "20kb" }));

// API ROUTES
app.use("/api/chat", chatRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/complaints", complaintRoutes);

// HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "BharatVoice AI server is running"
  });
});

// FRONTEND FILES
app.use(express.static(frontendPath));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// UNKNOWN API ROUTE
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    error: "API route not found."
  });
});

// ERROR HANDLER
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    success: false,
    error: "Internal server error."
  });
});

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("BHARATVOICE AI");
  console.log("--------------------------------");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`API health: http://localhost:${PORT}/api/health`);
  console.log("Status: RUNNING");
  console.log("--------------------------------");
});
