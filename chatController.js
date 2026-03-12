const { callAI, streamAI } = require("../services/aiService");

// POST /api/chat - regular response
async function sendMessage(req, res) {
  const { message, history } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const reply = await callAI(message.trim(), history || []);
    res.json({ reply, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error("Chat error:", err.message);
    res.status(500).json({ error: err.message || "Failed to get AI response" });
  }
}

// POST /api/chat/stream - Server-Sent Events streaming
async function streamMessage(req, res) {
  const { message, history } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Set SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  const sendEvent = (event, data) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  try {
    sendEvent("start", { status: "streaming" });

    let fullReply = "";
    await streamAI(message.trim(), history || [], (chunk) => {
      fullReply += chunk;
      sendEvent("chunk", { text: chunk });
    });

    sendEvent("done", { fullReply, timestamp: new Date().toISOString() });
    res.end();
  } catch (err) {
    console.error("Stream error:", err.message);
    sendEvent("error", { message: err.message || "Streaming failed" });
    res.end();
  }
}

module.exports = { sendMessage, streamMessage };
