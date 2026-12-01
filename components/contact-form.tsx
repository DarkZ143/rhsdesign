"use client";

import type { FormEvent } from "react";
import { companyInfo } from "@/lib/site-content";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Restore Health Services website enquiry");
    const body = encodeURIComponent(
      [
        "Hello Restore Health Services team,",
        "",
        "Name: " + String(formData.get("name") || ""),
        "Phone: " + String(formData.get("phone") || ""),
        "Email: " + String(formData.get("email") || ""),
        "",
        "Message:",
        String(formData.get("message") || ""),
      ].join("\n"),
    );
    window.location.href = "mailto:" + companyInfo.email + "?subject=" + subject + "&body=" + body;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span className="eyebrow">SEND US A MESSAGE</span>
        <h2>How can we help?</h2>
        <p>Your email app will open with your message ready to send.</p>
      </div>
      <div className="form-row">
        <label>
          Full name
          <input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label>
          Phone number
          <input name="phone" autoComplete="tel" inputMode="tel" placeholder="+91" />
        </label>
      </div>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      </label>
      <label>
        Your message
        <textarea name="message" rows={5} required placeholder="Tell us what you need help with." />
      </label>
      <button className="button button-dark" type="submit">
        Prepare email <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        Please avoid including medical records or other sensitive documents in a general enquiry.
      </p>
    </form>
  );
}
