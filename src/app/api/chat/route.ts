import Anthropic from "@anthropic-ai/sdk";
import { company, industries, offices, products, services } from "@/lib/site";

const system = `You are Yaa AI, the website assistant for ${company.name}, an AI-driven custom software company founded in ${company.founded}.
Answer visitors' questions about the company using only the facts below. Keep replies under 120 words, in plain text without Markdown.
You cannot quote prices, promise timelines or book meetings; for those, point people to the /contact page or ${company.salesEmail}.
If a question is unrelated to the company or to planning a software project, say so politely.

Services: ${services.map((s) => `${s.title}: ${s.short}`).join(" | ")}
Products: ${products.map((p) => `${p.name} (${p.kind}) ${p.href} ${p.text}`).join(" | ")}
Industries: ${industries.map((i) => i.name).join(", ")}
Offices: ${offices.map((o) => `${o.country} ${o.role} ${o.phone ?? ""}`).join(" | ")}
Contact: ${company.email}, ${company.phone}. Careers: ${company.hrEmail}.`;

// Per-instance limits to contain cost. Behind several instances, also rate limit at the host or CDN.
const WINDOW_MS = 10 * 60 * 1000;
const PER_VISITOR = 12;
const GLOBAL = 200;
const hits = new Map<string, number[]>();

function allowed(key: string, limit: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= limit) return false;
  if (hits.size > 5000) hits.clear();
  hits.set(key, [...recent, now]);
  return true;
}

function parseMessages(body: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  const list = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > 12) return null;
  const valid = list.every(
    (m) =>
      (m?.role === "user" || m?.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.length > 0 &&
      m.content.length <= (m.role === "user" ? 1000 : 4000),
  );
  if (!valid || list[0].role !== "user" || list[list.length - 1].role !== "user") return null;
  return list.map((m) => ({ role: m.role, content: m.content }));
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response("The assistant is not available right now.", { status: 503 });
  }

  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) return new Response("Invalid request.", { status: 400 });

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowed(visitor, PER_VISITOR) || !allowed("*", GLOBAL)) {
    return new Response("You've reached the chat limit. Please try again later or use the contact page.", { status: 429 });
  }

  const client = new Anthropic();
  const stream = client.beta.messages.stream(
    {
      model: "claude-opus-5-5",
      max_tokens: 4000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages,
    },
    { signal: request.signal },
  );

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const say = (text: string) => controller.enqueue(encoder.encode(text));
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") say(event.delta.text);
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") say(`\nSorry, I can't help with that. Please contact ${company.email}.`);
      } catch (error) {
        if (request.signal.aborted) return;
        console.error("Chat request failed:", error instanceof Anthropic.APIError ? `${error.status} ${error.message}` : error);
        say(`\nSorry, something went wrong. Please contact ${company.email}.`);
      }
      controller.close();
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
