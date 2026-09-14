"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { sendEmail } from "@/actions/sendEmail";
import type { ContactResult } from "@/lib/contact";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);
  const sending = useRef(false);
  const feedbackRef = useRef<HTMLParagraphElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    sending.current = true;
    setPending(true);
    setResult(null);
    try {
      const response = await sendEmail(new FormData(form));
      setResult(response);
      if (response.status === "success") form.reset();
      // Wait for the error description to render before moving focus.
      requestAnimationFrame(() => {
        const firstInvalid = form.querySelector<HTMLElement>(
          '[aria-invalid="true"]',
        );
        (firstInvalid ?? feedbackRef.current)?.focus();
      });
    } catch {
      setResult({
        status: "error",
        message:
          "Could not connect. Your message is preserved. Please try again or use the email link.",
      });
      requestAnimationFrame(() => feedbackRef.current?.focus());
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      onSubmit={submit}
      className="contact-form"
      aria-label="Contact Ahmet"
      aria-busy={pending}
    >
      <div className="form-field">
        <label htmlFor="senderEmail">Your email</label>
        <input
          id="senderEmail"
          name="senderEmail"
          type="email"
          autoComplete="email"
          readOnly={pending}
          inputMode="email"
          required
          maxLength={254}
          placeholder="you@company.com"
          aria-invalid={!!result?.errors?.senderEmail}
          aria-describedby={
            result?.errors?.senderEmail ? "email-error" : undefined
          }
        />
        {result?.errors?.senderEmail && (
          <p className="field-error" id="email-error">
            {result.errors.senderEmail}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="message">What are you working on?</label>
        <textarea
          id="message"
          name="message"
          readOnly={pending}
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="A role, a product, or a problem worth solving…"
          aria-invalid={!!result?.errors?.message}
          aria-describedby={
            result?.errors?.message ? "message-error" : "message-hint"
          }
        />
        <span id="message-hint" className="sr-only">
          Between 10 and 5,000 characters.
        </span>
        {result?.errors?.message && (
          <p className="field-error" id="message-error">
            {result.errors.message}
          </p>
        )}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-bottom">
        <span className="form-note">
          Your details are only used to respond to your message.
        </span>
        <button
          className="button button-primary"
          type="submit"
          disabled={pending}
        >
          {pending ? "Sending…" : "Send message"}
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
      <p
        className="form-feedback"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        data-status={result?.status}
        ref={feedbackRef}
        tabIndex={-1}
      >
        {pending ? "Sending your message…" : result?.message}
      </p>
      <noscript>
        <style>{`.contact-form > :not(noscript) { display: none; }`}</style>
        <p>
          Please use the email link to get in touch. The form requires
          JavaScript.
        </p>
      </noscript>
    </form>
  );
}
