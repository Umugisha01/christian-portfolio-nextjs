"use client";
import { FormEvent, useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setStatus("success");
      setMessage(result.message || "Your message has been accepted.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Your name<input name="name" required minLength={2} maxLength={80} placeholder="Jane Doe" /></label>
        <label>Email address<input name="email" type="email" required maxLength={160} placeholder="jane@example.com" /></label>
      </div>
      <label>Subject<input name="subject" required minLength={3} maxLength={120} placeholder="Let's work together" /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={4000} rows={6} placeholder="Tell me a little about your project or opportunity..." /></label>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message"} <Send size={15} /></button>
      {message && <p className={`form-message ${status}`} role="status">{status === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}{message}</p>}
    </form>
  );
}
