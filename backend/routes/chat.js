
import express from "express";

import {
    processMessage,
    resetSession
} from "../services/assistant.js";

const router = express.Router();

router.post("/chat", (req, res) => {
    try {
        const { sessionId, message, language } = req.body;

        if (
            typeof sessionId !== "string" ||
            sessionId.length < 1 ||
            sessionId.length > 100 ||
            typeof message !== "string" ||
            !message.trim() ||
            message.length > 1000
        ) {
            return res.status(400).json({
                success: false,
                error: "Please provide a valid question."
            });
        }

        const supportedLanguages = ["en", "te", "hi"];

        const selectedLanguage =
            supportedLanguages.includes(language)
                ? language
                : "en";

        const result = processMessage(
            sessionId,
            message.trim(),
            selectedLanguage
        );

        res.json({
            success: true,
            ...result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            error: "Something went wrong."
        });
    }
});

router.post("/reset", (req, res) => {
    const { sessionId } = req.body;

    if (
        typeof sessionId !== "string" ||
        sessionId.length > 100
    ) {
        return res.status(400).json({
            success: false,
            error: "Invalid session."
        });
    }

    resetSession(sessionId);

    res.json({
        success: true,
        message: "Conversation reset successfully."
    });
});

export default router;
