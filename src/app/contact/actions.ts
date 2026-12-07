"use server";

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "fallback";
  values?: { name: string; email: string; subject: string; message: string };
};

export async function sendEnquiry(_: ContactState, form: FormData): Promise<ContactState> {
  const read = (key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);
  const values = {
    name: read("name", 100),
    email: read("email", 200),
    subject: read("subject", 150),
    message: read("message", 4000),
  };

  // Honeypot: people never see this field, bots tend to fill it.
  if (read("website", 200)) return { status: "sent" };

  if (!values.name || !values.subject || !values.message || !/^\S+@\S+\.\S+$/.test(values.email)) {
    return { status: "invalid", values };
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return { status: "fallback", values };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? { status: "sent" } : { status: "fallback", values };
  } catch {
    return { status: "fallback", values };
  }
}
