const express = require("express");
const router = express.Router();
const { sendMessage, streamMessage } = require("../controllers/chatController");

// Regular chat endpoint
router.post("/chat", sendMessage);

// Streaming chat endpoint (SSE)
router.post("/chat/stream", streamMessage);

module.exports = router;
