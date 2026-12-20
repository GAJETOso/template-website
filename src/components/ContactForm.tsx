"use client";

import { useRef, useState } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

const REQUEST_TIMEOUT_MS = 10_000;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
  // Synchronous guard: state updates are async, so a fast double-click could
  // otherwise send the request twice before `disabled` takes effect.
  const inFlight = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    // No endpoint configured: fall back to the visitor's email app.
    if (!endpoint) {
      const body = encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`);
      window.location.href = `mailto:${site.contact.email}?subject=Website enquiry&body=${body}`;
      return;
    }

    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "sent") {
    return <p className="notice">Thanks. We will be in touch shortly.</p>;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      {status === "error" && (
        <p className="notice error">Something went wrong. Please email us directly.</p>
      )}
    </form>
  );
}
