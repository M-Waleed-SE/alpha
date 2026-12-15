"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from "lucide-react";

const TARGET_EMAIL = "info@oncoredoxlab.online";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type DeliveryMode = "email-dispatched" | "mailto-fallback";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<DeliveryMode | null>(null);

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    `Message from ${name.trim() || "website visitor"}`
  )}&body=${encodeURIComponent(
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim() || "Not provided"}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n")
  )}`;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please add a little more detail to your message.";
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: DeliveryMode;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error || "Your message could not be sent. Please try again."
        );
        return;
      }

      setSubmitted(
        data.mode === "email-dispatched" ? "email-dispatched" : "mailto-fallback"
      );
    } catch {
      setSubmitError(
        "We couldn't reach the contact service. You can email us directly instead."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setErrors({});
    setSubmitError(null);
  };

  if (submitted) {
    const emailSent = submitted === "email-dispatched";

    return (
      <section aria-live="polite" className="lab-card rounded-2xl p-7 sm:p-9">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              {emailSent ? "Message sent" : "Email draft ready"}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {emailSent ? "Thanks for getting in touch." : "One last step."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {emailSent
                ? `Your message has been delivered to ${TARGET_EMAIL}.`
                : "Your email app will open with your message ready. Please press Send there to complete your inquiry."}
            </p>
          </div>
        </div>
        {!emailSent && (
          <a
            href={mailtoHref}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            <Mail className="h-4 w-4" />
            Open email draft
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
        <button
          type="button"
          onClick={resetForm}
          className="mt-4 block text-sm font-semibold text-teal-800 transition-colors hover:text-teal-950"
        >
          Send another message
        </button>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="lab-card rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-7">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
          Send us a message
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          How can we help?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Fill in the form and we&apos;ll get back to you by email.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-slate-800"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name) {
                setErrors((previous) => ({ ...previous, name: undefined }));
              }
            }}
            placeholder="Jane Smith"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-slate-800"
          >
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) {
                setErrors((previous) => ({ ...previous, email: undefined }));
              }
            }}
            placeholder="you@gmail.com"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-slate-800"
          >
            Phone number{" "}
            <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+1 555 010 1234"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-slate-800"
          >
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={5000}
            required
            value={message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            onChange={(event) => {
              setMessage(event.target.value);
              if (errors.message) {
                setErrors((previous) => ({
                  ...previous,
                  message: undefined,
                }));
              }
            }}
            placeholder="Tell us what you're working on or what you'd like to know..."
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {submitError}{" "}
          <a
            href={mailtoHref}
            className="font-semibold underline underline-offset-2"
          >
            Email us directly.
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Sending message..." : "Send message"}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Your details are only used to respond to your inquiry.
      </p>
    </form>
  );
}
