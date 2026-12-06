"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setMsg("");
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMsg(err.message);
    }
  }

  if (status === "done") {
    return (
      <div className="form done">
        <div className="okic">✓</div>
        <h3>Thank you, we’ve got your request.</h3>
        <p>We’ll set up your free trial and get back to you shortly.</p>
        <button className="btn g" type="button" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="row">
        <label>Full name *<input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" /></label>
        <label>Email *<input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="you@example.com" /></label>
      </div>
      <div className="row">
        <label>Phone or WhatsApp<input name="phone" maxLength={40} autoComplete="tel" placeholder="Optional" /></label>
        <label>I am a
          <select name="role" defaultValue="Real estate agent">
            <option>Real estate agent</option>
            <option>Broker</option>
            <option>Realtor</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label>Anything you’d like us to know?<textarea name="message" rows={4} maxLength={2000} placeholder="Optional" /></label>
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Start my free trial"}
      </button>
      <p className="fmsg" role="status" aria-live="polite">{msg}</p>
      <p className="fine">No payment details needed. We’ll only use your details to contact you about Ranvola.</p>
    </form>
  );
}
