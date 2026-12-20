import { describe, expect, it } from "vitest";
import { escapeHtml, fieldErrors, MIN_ELAPSED_MS, validateContact } from "./contact";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Hi Isabelle, I'd love to talk about a role.",
  company: "",
  elapsedMs: MIN_ELAPSED_MS + 1000,
};

describe("validateContact", () => {
  it("accepts a valid message and trims the fields", () => {
    const result = validateContact({ ...valid, name: "  Ada Lovelace  " });
    expect(result).toEqual({
      ok: true,
      data: { name: "Ada Lovelace", email: valid.email, message: valid.message },
    });
  });

  it("flags submissions with the honeypot filled in as spam", () => {
    expect(validateContact({ ...valid, company: "Bots Inc" })).toEqual({ ok: false, reason: "spam" });
  });

  it("flags submissions faster than a person could type as spam", () => {
    expect(validateContact({ ...valid, elapsedMs: 300 })).toEqual({ ok: false, reason: "spam" });
  });

  it("returns a message for each invalid field", () => {
    const result = validateContact({ ...valid, name: "", email: "not-an-email", message: "hi" });
    expect(result.ok).toBe(false);
    if (!result.ok && result.reason === "invalid") {
      expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name"]);
    }
  });

  it("treats a missing or malformed body as spam rather than crashing", () => {
    expect(validateContact(null)).toEqual({ ok: false, reason: "spam" });
    expect(validateContact("text")).toEqual({ ok: false, reason: "spam" });
  });
});

describe("escapeHtml", () => {
  it("neutralizes markup", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  });
});

describe("fieldErrors", () => {
  it("returns no errors for valid fields", () => {
    expect(fieldErrors({ name: "Ada", email: "ada@example.com", message: "Hello there!" })).toEqual({});
  });

  it("flags empty fields, so an empty form is never sent", () => {
    expect(Object.keys(fieldErrors({ name: "", email: "", message: "" })).sort()).toEqual(["email", "message", "name"]);
  });
});
