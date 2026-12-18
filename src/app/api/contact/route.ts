import { site } from "@/content/site";
import { escapeHtml, validateContact } from "@/lib/contact";

/**
 * Receives contact form submissions and forwards them by email through Resend.
 *
 * Responses are designed so the visitor is never told "sent" unless it was:
 * - 400 with field errors when the input is invalid
 * - 200 for detected spam (bots get no signal that they were filtered)
 * - 503 when delivery isn't configured or fails, so the form can offer a direct email link
 */
export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = validateContact(body);

  if (!result.ok && result.reason === "spam") {
    console.info("[contact] submission filtered as spam");
    return Response.json({ ok: true });
  }
  if (!result.ok) {
    return Response.json({ errors: result.errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; message not delivered");
    return Response.json({ error: "delivery_unavailable" }, { status: 503 });
  }

  const { name, email, message } = result.data;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
        html: `<p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><p>— ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>`,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("[contact] Resend responded with", response.status, await response.text());
      return Response.json({ error: "delivery_failed" }, { status: 503 });
    }
  } catch (error) {
    console.error("[contact] delivery error", error);
    return Response.json({ error: "delivery_failed" }, { status: 503 });
  }

  return Response.json({ ok: true });
}
