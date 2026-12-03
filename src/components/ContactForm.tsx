"use client";

import { useState } from "react";

const CONTACT_EMAIL = "contact@photobhai.in";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `PhotoBhai Enquiry from ${name.trim() || "User"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const href = buildMailtoHref();
    setSubmittedHref(href);
    window.location.href = href;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-bold text-[#0F1530]"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Ankit Verma"
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0F1530]/25 bg-white px-3.5 text-sm text-[#1F2937]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-bold text-[#0F1530]"
        >
          Your Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#0F1530]/25 bg-white px-3.5 text-sm text-[#1F2937]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-bold text-[#0F1530]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share which exam page, notification change, or bug you want to report..."
          className="mt-1.5 w-full rounded-xl border border-[#0F1530]/25 bg-white p-3.5 text-sm text-[#1F2937]"
        />
      </div>

      <button
        type="submit"
        className="min-h-[48px] w-full rounded-xl bg-[#C8F542] px-5 py-3 text-base font-extrabold text-[#0F1530] shadow-sm hover:brightness-95"
      >
        Open Email App &amp; Send
      </button>

      {submittedHref && (
        <p className="rounded-xl border border-[#0F1530]/15 bg-[#FFF8EC] p-3 text-xs text-[#1F2937]">
          If your email app did not open automatically, click{" "}
          <a href={submittedHref} className="font-bold text-[#0F1530] underline">
            Send email to {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
