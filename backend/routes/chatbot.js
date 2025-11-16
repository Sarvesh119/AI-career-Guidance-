// backend/routes/chatbot.js
const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { authenticateToken } = require("../middleware/auth");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

// Each user gets a chat session
const userSessions = new Map();

router.use(authenticateToken);

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Message required" });

    const userEmail = req.user?.email;
    if (!userEmail) return res.status(401).json({ error: "Unauthorized" });

    // Create or get existing chat session for the user
    let chatSession = userSessions.get(userEmail);
    if (!chatSession) {
      chatSession = model.startChat({
        history: [
          {
            role: "user",
            parts: [
              {
                text: `You are "AIVA" – an AI Career Counselor chatbot.
You are helpful, friendly, and knowledgeable about technology, education, and career guidance.
Always give clear, conversational, and inspiring advice like Gemini.`,
              },
            ],
          },
          {
            role: "model",
            parts: [
              { text: "Hi! I’m AIVA 😊 — your AI career assistant. How can I help you today?" },
            ],
          },
        ],
      });
      userSessions.set(userEmail, chatSession);
    }

    // Send user message to the Gemini chat session
    const result = await chatSession.sendMessage(message);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error("Gemini Chat Error:", err);
    res.status(500).json({ error: "Failed to get Gemini response" });
  }
});

module.exports = router;
