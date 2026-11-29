
import express from "express";
import { processMessage, resetSession } from "../services/assistant.js";

const router = express.Router();

router.post("/", (req, res) => {
  try {
    const { sessionId, message, language } = req.body;

    if (
      typeof sessionId !== "string" ||
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 1000
    ) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid question."
      });
    }

    const selectedLanguage = ["en", "te", "hi"].includes(language)
      ? language
      : "en";

    const result = processMessage(
      sessionId,
      message.trim(),
      selectedLanguage
    );

    return res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error("Chat route error:", error);

    return res.status(500).json({
      success: false,
      error: "Unable to process your question."
    });
  }
});

router.post("/reset", (req, res) => {
  const { sessionId } = req.body;

  if (typeof sessionId !== "string") {
    return res.status(400).json({
      success: false,
      error: "Invalid session."
    });
  }

  resetSession(sessionId);

  return res.json({
    success: true,
    message: "Conversation reset."
  });
});

export default router;
