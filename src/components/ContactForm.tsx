"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Mail,
  Paperclip,
  Send,
  X,
} from "lucide-react";

const TARGET_EMAIL = "info@alphagenomic.site";

const INQUIRY_CATEGORIES = [
  "Lab Testing/Assay",
  "Nanotech Collaboration",
  "Manuscript Editing Quote",
  "General Inquiry",
] as const;

type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

function mapQueryToCategory(param: string | null): InquiryCategory {
  if (!param) return "Lab Testing/Assay";
  const lower = param.toLowerCase();
  if (lower.includes("manuscript") || lower.includes("editing")) {
    return "Manuscript Editing Quote";
  }
  if (lower.includes("nano") || lower.includes("chem")) {
    return "Nanotech Collaboration";
  }
  if (lower.includes("general")) {
    return "General Inquiry";
  }
  return "Lab Testing/Assay";
}

interface FormErrors {
  name?: string;
  email?: string;
  organization?: string;
  details?: string;
}

interface SubmissionState {
  ticketId: string;
  mode: "email-dispatched" | "mailto-fallback";
  mailtoHref: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get("category");
  const queryService = searchParams.get("service") ?? "";

  const [category, setCategory] = useState<InquiryCategory>(() =>
    mapQueryToCategory(queryCategory)
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [assayCode, setAssayCode] = useState(queryService);
  const [details, setDetails] = useState("");
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionState | null>(null);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `[AlphaGenomic Query] ${category}${assayCode ? ` (${assayCode})` : ""} — ${name || "Research Inquiry"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization: ${organization}`,
        `Category: ${category}`,
        `Assay / Journal: ${assayCode || "N/A"}`,
        `Attachment: ${attachedFile ? attachedFile.name : "None (attach manually if sending via email client)"}`,
        "",
        "Query Details:",
        details,
      ].join("\n")
    );
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  }, [assayCode, attachedFile, category, details, email, name, organization]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Please enter a valid institutional or work email address.";
    }
    if (organization.trim().length < 2) {
      next.organization = "Please specify your institute, university, or company.";
    }
    if (details.trim().length < 20) {
      next.details =
        "Please provide at least 20 characters describing sample count, target markers, or manuscript scope.";
    }
    return next;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = file.size / 1024;
    const sizeLabel =
      kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(kb))} KB`;
    setAttachedFile({ name: file.name, sizeLabel });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          category,
          assayCode,
          details,
          attachmentName: attachedFile?.name,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        ticketId?: string;
        mode?: "email-dispatched" | "mailto-fallback";
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(data.error || "Unable to submit query. Please try again.");
        return;
      }

      setSubmitted({
        ticketId: data.ticketId || `AG-REQ-${Math.floor(100000 + Math.random() * 900000)}`,
        mode: data.mode || "mailto-fallback",
        mailtoHref,
      });
    } catch {
      setSubmitted({
        ticketId: `AG-REQ-${Math.floor(100000 + Math.random() * 900000)}`,
        mode: "mailto-fallback",
        mailtoHref,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setName("");
    setEmail("");
    setOrganization("");
    setAssayCode("");
    setDetails("");
    setAttachedFile(null);
    setErrors({});
    setSubmitError(null);
  };

  if (submitted) {
    return (
      <div className="lab-card rounded-2xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {submitted.mode === "email-dispatched"
                ? "Email Dispatched"
                : "Inquiry Prepared & Logged"}
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Laboratory Consultation Request Ready
            </h2>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <span className="font-mono text-xs text-slate-500">Reference ID</span>
            <span className="font-mono text-sm font-bold text-teal-800">
              {submitted.ticketId}
            </span>
          </div>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Service Category
              </span>
              <span className="text-slate-900 font-medium">{category}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Target Lab Address
              </span>
              <span className="font-mono font-semibold text-teal-800">
                {TARGET_EMAIL}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Investigator
              </span>
              <span className="text-slate-800">
                {name} ({organization})
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Attachment
              </span>
              <span className="text-slate-800">
                {attachedFile ? attachedFile.name : "No file attached"}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          {submitted.mode === "email-dispatched" ? (
            <>
              Thank you, <strong className="text-slate-900">{name}</strong>. Your
              query has been sent to{" "}
              <span className="font-mono font-semibold text-teal-800">
                {TARGET_EMAIL}
              </span>
              . Our Islamabad laboratory team will respond to{" "}
              <span className="font-mono text-slate-800">{email}</span>.
            </>
          ) : (
            <>
              Thank you, <strong className="text-slate-900">{name}</strong>. Click
              below to send this formatted query directly from your email client
              to{" "}
              <span className="font-mono font-semibold text-teal-800">
                {TARGET_EMAIL}
              </span>
              .
            </>
          )}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={submitted.mailtoHref}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
          >
            <Mail className="h-4 w-4" />
            Send Email to {TARGET_EMAIL}
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Submit Another Query
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="lab-card rounded-2xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
            Direct Lab Query Form
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
            Send Your Assay, Nanotech or Manuscript Inquiry
          </h2>
        </div>
        <span className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-medium text-teal-800">
          To: {TARGET_EMAIL}
        </span>
      </div>

      {/* Service Category Selector */}
      <div>
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
          Service Category Selector
        </label>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          {INQUIRY_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                  active
                    ? "border-teal-700 bg-teal-50 text-teal-900"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <span>{item}</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    active ? "bg-teal-700" : "bg-slate-300"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Fields */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Dr. Ayesha Khan"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Institutional / Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="a.khan@university.edu.pk"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Organization / University / Lab *
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => {
              setOrganization(e.target.value);
              if (errors.organization)
                setErrors((prev) => ({ ...prev, organization: undefined }));
            }}
            placeholder="National Center for Cancer & Chemistry"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
          />
          {errors.organization && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.organization}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-assay"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Assay Code or Target Journal (Optional)
          </label>
          <input
            id="contact-assay"
            type="text"
            value={assayCode}
            onChange={(e) => setAssayCode(e.target.value)}
            placeholder="e.g. AG-FCM-201 or ACS Nano"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
          />
        </div>
      </div>

      {/* Project Scope */}
      <div>
        <label
          htmlFor="contact-details"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
        >
          Experimental Scope, Sample Matrix or Manuscript Summary *
        </label>
        <textarea
          id="contact-details"
          rows={5}
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
          }}
          placeholder="Describe sample volume, chemical compounds, flow cytometry markers, nanoparticle specs, or manuscript word count and target journal..."
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
        />
        {errors.details && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.details}
          </p>
        )}
      </div>

      {/* File Attachment UI */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Protocol, Data Sheet, or Manuscript Attachment (Optional)
        </label>
        <div className="mt-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 transition-colors hover:border-teal-600">
          {attachedFile ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Paperclip className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {attachedFile.name}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    {attachedFile.sizeLabel} · Attached to inquiry summary
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                aria-label="Remove attached file"
                className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-500 hover:border-rose-400 hover:text-rose-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center text-center">
              <FileUp className="h-7 w-7 text-teal-700" />
              <span className="mt-2 text-sm font-medium text-slate-800">
                Attach Manuscript Draft, SOP, or FCS Metadata
              </span>
              <span className="mt-1 font-mono text-[11px] text-slate-500">
                Supports .PDF, .DOCX, .TEX, .CSV, .XLSX, .FCS
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.tex,.csv,.xlsx,.fcs,.zip"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          )}
        </div>
      </div>

      {submitError && (
        <p className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {submitError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-800 disabled:opacity-60"
        >
          {isSubmitting ? "Submitting Query..." : `Send Query to ${TARGET_EMAIL}`}
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
