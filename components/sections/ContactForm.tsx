"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

type SendStatus = "idle" | "sending" | "sent" | "error";
const topics = ["Internship", "Research", "Project collab", "Just saying hi"] as const;

export default function ContactForm({
  emailjs,
  email,
}: {
  emailjs?: { serviceId: string; templateId: string; publicKey: string };
  email: string;
}) {
  const sending = useRef(false);
  const [status, setStatus] = useState<SendStatus>("idle");
  const [draft, setDraft] = useState("");
  const [topic, setTopic] = useState<(typeof topics)[number]>("Internship");
  const [count, setCount] = useState(0);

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

    const composed = `[${topic}] ${message}`;
    setDraft(composed);

    if (!emailjs) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(`${fromName} (${fromEmail})\n\n${composed}`)}`;
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const { default: emailjsClient } = await import("@emailjs/browser");
      await emailjsClient.send(
        emailjs.serviceId,
        emailjs.templateId,
        { from_name: fromName, from_email: fromEmail, message: composed },
        { publicKey: emailjs.publicKey },
      );
      form.reset();
      setCount(0);
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form className="contact-form" method="post" onSubmit={submit}>
      <h3>Send a message</h3>
      <p className="form-lede">Tell me what you&apos;re working on. I&apos;ll reply by email.</p>
      <fieldset disabled={status === "sending"}>
        <legend>I&apos;m reaching out about</legend>
        <div className="topic-row">
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              className={item === topic ? "topic active" : "topic"}
              aria-pressed={item === topic}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="form-row">
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={120} placeholder="Jane Doe" onInput={(e) => e.currentTarget.setCustomValidity("")} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="jane@company.com" />
          </label>
        </div>
        <label>
          Message
          <textarea
            name="message"
            rows={6}
            required
            minLength={10}
            maxLength={500}
            placeholder="What's the project or role, and how can I help?"
            onInput={(e) => {
              e.currentTarget.setCustomValidity("");
              setCount(e.currentTarget.value.length);
            }}
          />
          <span className="char-count">{count} / 500</span>
        </label>
        <div className="form-foot">
          <p>Sends a direct email straight to my inbox.</p>
          <button type="submit" className="send-btn">{status === "sending" ? "Sending…" : "Send message"}</button>
        </div>
      </fieldset>
      <p className="form-status" role="status">
        {status === "sent" && "Your message was accepted by the email service."}
        {status === "error" && <>The email service could not send your message. Your draft is still here. <a href={`mailto:${email}?body=${encodeURIComponent(draft)}`}>Open draft in your email app</a>.</>}
      </p>
    </form>
  );
}
