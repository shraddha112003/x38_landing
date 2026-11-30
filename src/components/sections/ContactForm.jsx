"use client";

import { useRef, useState } from "react";
import { PHONE_NUMBERS, WHATSAPP_NUMBER } from "@/lib/content";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ICONS = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  subject: "M4 7V5h16v2M12 5v14M9 19h6",
  message: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
};

function FieldIcon({ name }) {
  return (
    <svg className="f-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#ff5a36" strokeWidth="2" />
      <path d="M20 33l8 8 16-17" fill="none" stroke="#ff5a36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="40" strokeDashoffset="40">
        <animate attributeName="stroke-dashoffset" to="0" dur=".6s" fill="freeze" />
      </path>
    </svg>
  );
}

/** WhatsApp chat with the visitor's message already typed in (used if email sending fails). */
function whatsappLink(d) {
  const text = [
    `Hi X38 AI Labs, I'm ${d.name}.`,
    d.subject ? `Subject: ${d.subject}` : "",
    "",
    d.message,
    "",
    `Email: ${d.email}${d.phone ? ` · Number: ${d.phone}` : ""}`,
  ]
    .filter((line, i, all) => line || all[i - 1])
    .join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function ContactForm() {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | fallback
  const [sentData, setSentData] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    const form = formRef.current;
    const raw = Object.fromEntries(new FormData(form));
    const d = {
      name: String(raw.name || "").trim(),
      email: String(raw.email || "").trim(),
      phone: String(raw.phone || "").trim(),
      subject: String(raw.subject || "").trim(),
      message: String(raw.message || "").trim(),
      website: String(raw.website || ""), // honeypot
    };

    const bad = { name: !d.name, email: !EMAIL_RE.test(d.email), message: !d.message };
    setErrors(bad);
    const firstBad = ["name", "email", "message"].find((k) => bad[k]);
    if (firstBad) {
      form.elements[firstBad]?.focus();
      return;
    }

    setStatus("sending");
    let ok = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(d),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }
    setSentData(d);
    setStatus(ok ? "sent" : "fallback");
  }

  const field = (name, label, icon, props = {}) => (
    <div className={`f${props.wide ? " w2" : ""}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      <div className="f-box">
        {props.textarea ? (
          <textarea
            id={`f-${name}`}
            name={name}
            placeholder={props.placeholder || label}
            maxLength={props.maxLength}
            required={props.required}
            className={errors[name] ? "err" : undefined}
            aria-invalid={errors[name] || undefined}
          />
        ) : (
          <input
            id={`f-${name}`}
            name={name}
            type={props.type || "text"}
            autoComplete={props.autoComplete}
            placeholder={props.placeholder || label}
            maxLength={props.maxLength}
            required={props.required}
            className={errors[name] ? "err" : undefined}
            aria-invalid={errors[name] || undefined}
          />
        )}
        <FieldIcon name={icon} />
      </div>
    </div>
  );

  const done = status === "sent" || status === "fallback";

  return (
    <form ref={formRef} className="lead-form rise" style={{ transitionDelay: ".3s" }} onSubmit={onSubmit} noValidate aria-live="polite">
      {done ? (
        status === "sent" ? (
          <div className="done">
            <Tick />
            <h3>Thanks, {sentData.name}.</h3>
            <p>Your message is with our team. We&apos;ll reach out at {sentData.email} within one business day.</p>
          </div>
        ) : (
          <div className="done">
            <Tick />
            <h3>Almost there, {sentData.name}.</h3>
            <p>Your message is ready. Send it to us on WhatsApp and our team will reply shortly.</p>
            <a className="btn hot" href={whatsappLink(sentData)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
            <p>
              or call us on{" "}
              {PHONE_NUMBERS.map((n, i) => (
                <span key={n.digits}>
                  {i > 0 && " / "}
                  <a className="mail" href={`tel:+${n.digits}`}>{n.display}</a>
                </span>
              ))}
            </p>
          </div>
        )
      ) : (
        <>
          {field("name", "Name", "user", { autoComplete: "name", required: true, maxLength: 120 })}
          {field("email", "Email", "mail", { type: "email", autoComplete: "email", required: true, maxLength: 200 })}
          {field("phone", "Number", "phone", { type: "tel", autoComplete: "tel", maxLength: 40 })}
          {field("subject", "Subject", "subject", { maxLength: 160 })}
          {field("message", "Message", "message", {
            textarea: true,
            wide: true,
            required: true,
            maxLength: 5000,
            placeholder: "Tell us about your project, idea or question",
          })}

          {/* Honeypot: hidden from people, bots tend to fill it in. */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-web">Website</label>
            <input id="f-web" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="formfoot">
            <button className="btn hot" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
              <svg className="btn-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3L3 10.5l7 2.5 2.5 7zM10 13l11-10" /></svg>
            </button>
            <small>We reply within one business day.</small>
          </div>
        </>
      )}
    </form>
  );
}
