const AI_API_URL = process.env.AI_API_URL;

/**
 * Call user's own AI API and return the full reply.
 */
async function callAI(message, history = []) {
  if (!AI_API_URL) {
    throw new Error("AI_API_URL is not configured. Please set it in your .env file.");
  }

  // Dynamically import node-fetch (ESM)
  const { default: fetch } = await import("node-fetch");

  const response = await fetch(`${AI_API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
    timeout: 60000
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`AI API responded with ${response.status}: ${errText}`);
  }

  const data = await response.json();

  // Support both { reply } and { response } and { message } formats
  const reply = data.reply || data.response || data.message || data.text || "";
  if (!reply) throw new Error("AI API returned empty reply");
  return reply;
}

/**
 * Stream AI response word-by-word to simulate streaming.
 * If your AI API supports SSE natively, replace this logic.
 */
async function streamAI(message, history = [], onChunk) {
  const reply = await callAI(message, history);

  // Simulate streaming by splitting into words and sending with delay
  const words = reply.split(" ");
  for (let i = 0; i < words.length; i++) {
    const chunk = (i === 0 ? "" : " ") + words[i];
    onChunk(chunk);
    // Small delay to simulate streaming (20-60ms per word)
    await new Promise(r => setTimeout(r, 20 + Math.random() * 30));
  }
  return reply;
}

module.exports = { callAI, streamAI };
