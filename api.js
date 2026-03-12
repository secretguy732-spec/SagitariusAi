const API_URL = import.meta.env.VITE_API_URL || "";

// Regular (non-streaming) chat
export async function sendChatMessage(message, history = []) {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Server error ${res.status}`);
  }

  const data = await res.json();
  return data.reply;
}

// Streaming chat via SSE
export function streamChatMessage(message, history = [], { onChunk, onDone, onError }) {
  let controller = null;

  const start = async () => {
    try {
      const res = await fetch(`${API_URL}/api/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history })
      });

      if (!res.ok) {
        throw new Error(`Server error ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullReply = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop(); // Keep incomplete line

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.text !== undefined) {
                fullReply += data.text;
                onChunk?.(data.text, fullReply);
              } else if (data.fullReply) {
                onDone?.(data.fullReply);
              } else if (data.message) {
                onError?.(new Error(data.message));
              }
            } catch (_) {}
          }
        }
      }

      if (fullReply && !fullReply.endsWith("done")) {
        onDone?.(fullReply);
      }
    } catch (err) {
      onError?.(err);
    }
  };

  start();

  return () => controller?.abort();
}

// Check server status
export async function checkStatus() {
  const res = await fetch(`${API_URL}/api/status`);
  return res.json();
}
