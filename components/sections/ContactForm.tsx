"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

type SendStatus = "idle" | "sending" | "sent" | "error";

export default function ContactForm({
  config: { serviceId, templateId, publicKey },
  email,
}: {
  config: { serviceId: string; templateId: string; publicKey: string };
  email: string;
}) {
  const sending = useRef(false);
  const [status, setStatus] = useState<SendStatus>("idle");
  const [draft, setDraft] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const fromName = String(fields.get("name")).trim();
    const fromEmail = String(fields.get("email")).trim();
    const message = String(fields.get("message")).trim();
    if (!fromName || message.length < 10) {
      const invalid = form.elements.namedItem(!fromName ? "name" : "message") as HTMLInputElement | HTMLTextAreaElement;
      invalid.setCustomValidity(!fromName ? "Enter your name." : "Enter at least 10 characters.");
      invalid.reportValidity();
      return;
    }

    sending.current = true;
    setStatus("sending");
    setDraft(message);
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, { from_name: fromName, from_email: fromEmail, message }, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form className="contact-form" method="post" onSubmit={submit}>
      <fieldset disabled={status === "sending"}>
        <legend>Send a message</legend>
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={120} onInput={(e) => e.currentTarget.setCustomValidity("")} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          Message
          <textarea name="message" rows={4} required minLength={10} maxLength={3000} onInput={(e) => e.currentTarget.setCustomValidity("")} />
        </label>
        <button type="submit" className="button primary">{status === "sending" ? "Sending…" : "Send message"}</button>
      </fieldset>
      <p className="form-status" role="status">
        {status === "sent" && "Your message was accepted by the email service."}
        {status === "error" && <>The email service could not send your message. Your draft is still here. <a href={`mailto:${email}?body=${encodeURIComponent(draft)}`}>Open draft in your email app</a>.</>}
      </p>
    </form>
  );
}
