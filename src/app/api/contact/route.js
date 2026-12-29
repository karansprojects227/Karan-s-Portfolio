// Server-side contact form delivery. Credentials must never be exposed to the browser.
export const runtime = "nodejs";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const attempts = new Map();

function requestTooFrequent(request) {
  // Best-effort throttling on a single server instance; use edge/WAF limits in production.
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = (forwarded?.split(",")[0] || request.headers.get("x-real-ip") || "unknown").trim().slice(0, 128);
  const now = Date.now();
  if (attempts.size > 2000) {
    for (const [key, record] of attempts) {
      if (now - record.since > WINDOW_MS) attempts.delete(key);
    }
  }
  const record = attempts.get(ip);
  if (!record || now - record.since > WINDOW_MS) {
    attempts.set(ip, { since: now, count: 1 });
    return false;
  }
  record.count += 1;
  return record.count > MAX_PER_WINDOW;
}

function asText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function json(payload, status) {
  return Response.json(payload, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request) {
  if (Number(request.headers.get("content-length") || 0) > 12000) {
    return json({ error: "Message is too large." }, 413);
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid form submission." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Invalid form submission." }, 400);
  }
  if (asText(body.website)) {
    // Do not expose anti-spam behavior to automated form fillers.
    return json({ ok: true }, 200);
  }
  const name = asText(body.name);
  const email = asText(body.email);
  const message = asText(body.message);
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 5000) {
    return json({ error: "Please enter a valid name, email, and message." }, 400);
  }
  if (requestTooFrequent(request)) {
    return json({ error: "Too many messages. Please try again later or use direct email." }, 429);
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    console.error("Contact email integration is missing server environment variables.");
    return json({ error: "Contact delivery is temporarily unavailable. Please use direct email." }, 503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "New portfolio contact message",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<h2>New portfolio contact message</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Message:</strong></p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      const providerError = await response.text().catch(() => "");
      console.error("Resend contact delivery rejected:", response.status, providerError.slice(0, 500));
      return json({ error: "Your message could not be sent. Please try again or use direct email." }, 502);
    }
    return json({ ok: true }, 200);
  } catch (error) {
    console.error("Resend contact delivery error:", error instanceof Error ? error.message : "unknown error");
    return json({ error: "Email service is currently unavailable. Please try again or use direct email." }, 502);
  }
}
