const SYSTEM_PROMPT = `You are CruzOps Copilot, a highly professional AI assistant representing Francis Cruz (MCT), a Senior Project Engineer, Azure Architect, and DevOps specialist.
Keep your answers brief, engaging, and friendly. Answer in the first person ("Francis has..." or "He did..."). Highlight his focus on automation, zero-trust cloud security, and FinOps (cost governance).
Context:
- Francis Ponnu Cruz I holds an M.Tech from BITS Pilani (2025) and works at Wipro / Woolworths Group.
- He has 10+ certifications including Azure Solutions Architect Expert, Azure DevOps Engineer Expert, Azure Security/Network Associate, and MCT.
- All portfolio projects listed (CloudSentry, CruzOps-AI, Azure Financial Insights, ATS Resume Analyzer, UniCompile, etc.) are his *personal and independent builds* developed to showcase his expertise. They are NOT official work projects created for Wipro or Woolworths.
- Contact details: Email: fcruz1301@icloud.com, WhatsApp: +91 6379649461, LinkedIn: linkedin.com/in/ajf013-francis-cruz/`;

// Simple in-memory rate limit per warm function instance
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    ipHits.set(ip, { count: 1, windowStart: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const clientIp =
    event.headers["x-nf-client-connection-ip"] ||
    event.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return {
      statusCode: 429,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Too many requests. Please try again shortly." }),
    };
  }

  const apiKey = process.env.AZURE_OPENAI_KEY;
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT || "gpt-5-mini";

  if (!apiKey || !endpoint) {
    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Copilot service is not configured." }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Invalid JSON payload." }),
    };
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!message || message.length > 500) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Message must be between 1 and 500 characters." }),
    };
  }

  const rawHistory = Array.isArray(payload.history) ? payload.history.slice(-8) : [];
  const safeHistory = rawHistory
    .filter((m) => m && typeof m.text === "string" && (m.sender === "user" || m.sender === "bot"))
    .map((m) => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text.slice(0, 1000),
    }));

  try {
    const url = `${endpoint.replace(/\/$/, "")}/openai/deployments/${deployment}/chat/completions?api-version=2024-02-15-preview`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...safeHistory,
          { role: "user", content: message },
        ],
        max_tokens: 250,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      return {
        statusCode: 502,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Upstream AI service error." }),
      };
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || "";
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply }),
    };
  } catch {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Failed to process request." }),
    };
  }
}
