"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Paperclip,
  Send,
  X,
} from "lucide-react";

const INQUIRY_CATEGORIES = [
  "Lab Testing/Assay",
  "Nanotech Collaboration",
  "Manuscript Editing Quote",
  "General Inquiry",
] as const;

type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

const CATEGORY_ROUTING: Record<InquiryCategory, string> = {
  "Lab Testing/Assay": "assays@alphagenomic.org",
  "Nanotech Collaboration": "nanotech@alphagenomic.org",
  "Manuscript Editing Quote": "editorial@alphagenomic.org",
  "General Inquiry": "research@alphagenomic.org",
};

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
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const routedEmail = useMemo(() => CATEGORY_ROUTING[category], [category]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedTicket(`AG-REQ-${randomCode}`);
  };

  const resetForm = () => {
    setSubmittedTicket(null);
    setName("");
    setEmail("");
    setOrganization("");
    setAssayCode("");
    setDetails("");
    setAttachedFile(null);
    setErrors({});
  };

  if (submittedTicket) {
    return (
      <div className="glass-card rounded-2xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-bio/40 bg-emerald-bio/15 text-emerald-bio">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
              Intake Request Logged
            </p>
            <h2 className="text-2xl font-bold text-lab-white">
              Consultation &amp; Protocol Request Confirmed
            </h2>
          </div>
        </div>

        <div className="rounded-xl border border-cyan-laser/25 bg-obsidian/80 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <span className="font-mono text-xs text-slate-400">Reference ID</span>
            <span className="font-mono text-sm font-bold text-cyan-300">
              {submittedTicket}
            </span>
          </div>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Service Category
              </span>
              <span className="text-slate-200 font-medium">{category}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Routed Desk
              </span>
              <span className="font-mono text-emerald-300">{routedEmail}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Investigator
              </span>
              <span className="text-slate-200">
                {name} ({organization})
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-slate-500">
                Attachment
              </span>
              <span className="text-slate-200">
                {attachedFile ? attachedFile.name : "No file attached"}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-300">
          Thank you, <strong className="text-lab-white">{name}</strong>. A
          senior division specialist from{" "}
          <span className="font-mono text-cyan-300">{routedEmail}</span> will
          review your protocol requirements and respond to{" "}
          <span className="font-mono text-slate-200">{email}</span> within 12
          business hours.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-laser/40 bg-cyan-laser/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-laser hover:text-obsidian transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-card rounded-2xl p-6 sm:p-8 space-y-6"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-laser">
          Intake &amp; Routing Form
        </p>
        <h2 className="mt-2 text-2xl font-bold text-lab-white">
          Configure Your Laboratory or Editorial Request
        </h2>
      </div>

      {/* Service Category Selector */}
      <div>
        <label className="block font-mono text-xs uppercase tracking-wider text-slate-300">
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
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                  active
                    ? "border-cyan-laser bg-cyan-laser/15 text-cyan-200 shadow-[0_0_16px_rgba(6,182,212,0.18)]"
                    : "border-slate-800 bg-obsidian/70 text-slate-300 hover:border-slate-700 hover:text-lab-white"
                }`}
              >
                <span>{item}</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    active ? "bg-cyan-laser" : "bg-slate-700"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <p className="mt-2 font-mono text-[11px] text-emerald-300">
          Auto-routed to: {routedEmail}
        </p>
      </div>

      {/* Contact Fields */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
            placeholder="Dr. Sarah Chen"
            className="mt-2 w-full rounded-xl border border-slate-700 bg-obsidian/90 px-4 py-3 text-sm text-lab-white placeholder:text-slate-500 focus:border-cyan-laser focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
            placeholder="s.chen@oncology-institute.edu"
            className="mt-2 w-full rounded-xl border border-slate-700 bg-obsidian/90 px-4 py-3 text-sm text-lab-white placeholder:text-slate-500 focus:border-cyan-laser focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
            placeholder="Harvard Cancer Therapeutics Group"
            className="mt-2 w-full rounded-xl border border-slate-700 bg-obsidian/90 px-4 py-3 text-sm text-lab-white placeholder:text-slate-500 focus:border-cyan-laser focus:outline-none"
          />
          {errors.organization && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.organization}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-assay"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Assay Code or Target Journal (Optional)
          </label>
          <input
            id="contact-assay"
            type="text"
            value={assayCode}
            onChange={(e) => setAssayCode(e.target.value)}
            placeholder="e.g. AG-FCM-201 or ACS Nano"
            className="mt-2 w-full rounded-xl border border-slate-700 bg-obsidian/90 px-4 py-3 font-mono text-sm text-lab-white placeholder:text-slate-500 focus:border-cyan-laser focus:outline-none"
          />
        </div>
      </div>

      {/* Project Scope */}
      <div>
        <label
          htmlFor="contact-details"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
          placeholder="Describe sample volume, cell lines, target fluorochrome panel, nanomaterial formulation specs, or manuscript word count and target journal..."
          className="mt-2 w-full rounded-xl border border-slate-700 bg-obsidian/90 px-4 py-3 text-sm text-lab-white placeholder:text-slate-500 focus:border-cyan-laser focus:outline-none"
        />
        {errors.details && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.details}
          </p>
        )}
      </div>

      {/* File Attachment UI Placeholder */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Protocol, Data Sheet, or Manuscript Attachment (Optional)
        </label>
        <div className="mt-2 rounded-xl border border-dashed border-cyan-laser/35 bg-obsidian/60 p-5 transition-colors hover:border-cyan-laser/60">
          {attachedFile ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-bio/15 text-emerald-bio">
                  <Paperclip className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-lab-white">
                    {attachedFile.name}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {attachedFile.sizeLabel} · Ready for intake staging
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                aria-label="Remove attached file"
                className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:border-rose-500/50 hover:text-rose-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center text-center">
              <FileUp className="h-7 w-7 text-cyan-laser" />
              <span className="mt-2 text-sm font-medium text-slate-200">
                Attach Manuscript Draft, SOP, or FCS Metadata
              </span>
              <span className="mt-1 font-mono text-[11px] text-slate-400">
                Supports .PDF, .DOCX, .TEX, .CSV, .XLSX, .FCS (Client-side preview)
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

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-laser px-6 py-3.5 text-sm font-semibold text-obsidian shadow-[0_0_24px_rgba(6,182,212,0.3)] transition-all hover:bg-cyan-400"
      >
        Submit Laboratory Consultation Request
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
