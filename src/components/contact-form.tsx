"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { fieldErrors, type FieldErrors } from "@/lib/contact";

type Status = "idle" | "sent" | "failed";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  // useTransition gives a built-in pending state instead of a manual "sending" flag.
  const [isPending, startTransition] = useTransition();
  const renderedAt = useRef(0);

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    // Catch mistakes before sending. The server checks again; this only saves a
    // round trip and guarantees an invalid form never reaches the spam filter.
    const errors = fieldErrors(fields);
    setErrors(errors);
    if (Object.keys(errors).length > 0) return;
    startTransition(() => send(form, data));
  }

  async function send(form: HTMLFormElement, data: FormData) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"),
          elapsedMs: Date.now() - renderedAt.current,
        }),
      });

      if (response.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (response.status === 400) {
        const payload = (await response.json()) as { errors?: FieldErrors };
        setErrors(payload.errors ?? {});
        setStatus("idle");
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-lg border border-line bg-surface p-6 text-lg">
        Thanks! Your message is on its way, and I&apos;ll reply soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <Field id="name" label="Name" error={errors.name}>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} className="input" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className="input" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea id="message" name="message" rows={5} required maxLength={5000} className="input resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
      </Field>

      {/* Honeypot: invisible to people and screen readers, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" ? (
        <p role="alert" className="rounded-lg border border-accent/40 bg-accent/10 p-4">
          Sorry, the message couldn&apos;t be sent right now. Please email me directly at{" "}
          <a className="link" href={`mailto:${email}`}>{email}</a>.
        </p>
      ) : null}

      <button type="submit" disabled={isPending} className="button justify-self-start">
        {isPending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
      {error ? <p id={`${id}-error`} className="text-sm text-accent-strong">{error}</p> : null}
    </div>
  );
}
