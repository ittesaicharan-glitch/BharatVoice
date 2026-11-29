
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import chatRouter from "./routes/chat.js";

const app = express();

const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);


// Middleware

app.use(express.json({
    limit: "20kb"
}));


// Frontend folder

app.use(express.static(
    path.join(__dirname, "../frontend")
));


// API routes

app.use("/api", chatRouter);


// Server health check

app.get("/api/health", (req, res) => {

    res.json({

        success: true,

        message: "BharatVoice AI server is running"

    });

});


// Start server

app.listen(PORT, () => {

    console.log("");
    console.log("==================================");
    console.log("       BHARATVOICE AI");
    console.log("==================================");

    console.log(`Server: http://localhost:${PORT}`);

    console.log(`API: http://localhost:${PORT}/api/health`);

    console.log("Status: RUNNING");

    console.log("==================================");
    console.log("");

});
