import express from "express";
import Groq from "groq-sdk";

const router = express.Router();

// ✅ Lazy-loaded client (IMPORTANT)
let groq;

function getGroqClient() {
  if (!groq) {
    groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });
  }
  return groq;
}

router.get("/test", (req, res) => {
  res.json({ message: "Backend is working" });
});

// ✅ THIS is where the code you asked about goes
router.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string" || prompt.length > 1000) {
    return res.status(400).json({ error: "Invalid prompt" });
  }

  try {
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200
    });

    res.json({
      reply: completion.choices[0].message.content
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Groq AI request failed" });
  }
});

export default router;

import axios from "axios";

router.post("/contract-risk", async (req, res) => {
  const { contractText } = req.body;

  if (!contractText) {
    return res.status(400).json({ error: "Contract text required" });
  }

  try {
    const response = await axios.post(
      "https://contract-risk-bot-a1vl.onrender.com/analyze-contract",
      { text: contractText }
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Python contract service failed" });
  }
});
