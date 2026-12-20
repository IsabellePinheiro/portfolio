/** Fields the contact form sends to the server. */
export type ContactInput = {
  name: string;
  email: string;
  message: string;
  /** Honeypot: hidden from people, so only bots fill it in. */
  company: string;
  /** Milliseconds between the form rendering and being submitted. */
  elapsedMs: number;
};

export type ContactResult =
  | { ok: true; data: Omit<ContactInput, "company" | "elapsedMs"> }
  | { ok: false; reason: "spam" }
  | { ok: false; reason: "invalid"; errors: FieldErrors };

/** A person needs at least this long to read and fill in the form. */
export const MIN_ELAPSED_MS = 2500;

export const LIMITS = { name: 100, email: 200, message: 5000, minMessage: 10 } as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Validates an untrusted request body. Spam is reported separately from invalid
 * input, so the route can answer bots quietly while showing people what to fix.
 */
export function validateContact(body: unknown): ContactResult {
  const raw = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;

  const company = text(raw.company);
  const elapsedMs = typeof raw.elapsedMs === "number" ? raw.elapsedMs : 0;
  if (company !== "" || elapsedMs < MIN_ELAPSED_MS) {
    return { ok: false, reason: "spam" };
  }

  const name = text(raw.name);
  const email = text(raw.email);
  const message = text(raw.message);
  const errors = fieldErrors({ name, email, message });
  if (Object.keys(errors).length > 0) return { ok: false, reason: "invalid", errors };
  return { ok: true, data: { name, email, message } };
}

export type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Field rules shared by the browser (to catch mistakes before sending) and the
 * server (the source of truth). Expects trimmed values.
 */
export function fieldErrors({ name, email, message }: { name: string; email: string; message: string }): FieldErrors {
  const errors: FieldErrors = {};

  if (name === "") errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = "That name is too long.";

  if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email) {
    errors.email = "Please enter a valid email address.";
  }

  if (message.length < LIMITS.minMessage) errors.message = "Please write a little more.";
  else if (message.length > LIMITS.message) errors.message = "That message is too long.";

  return errors;
}

/** Escapes text before it goes into an HTML email. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
