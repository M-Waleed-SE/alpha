"use client";

import React, { useState } from "react";
import { Download, FileText, Globe, Mail, MapPin, Phone, Printer } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

type TemplateId = "correspondence" | "assay-report" | "blank";

interface LetterContent {
  refNumber: string;
  date: string;
  recipient: string;
  subject: string;
  body: string;
  signatoryName: string;
  signatoryTitle: string;
}

const TEMPLATES: Record<TemplateId, LetterContent> = {
  correspondence: {
    refNumber: "AG/ISB/2026/0418",
    date: "December 15, 2026",
    recipient:
      "Dr. Kamran Siddiqui\nDepartment of Pharmaceutical & Oncology Sciences\nIslamabad, Pakistan",
    subject:
      "Confirmation of Multi-Laser Flow Cytometry & Nanocarrier Characterization Protocol",
    body: "Dear Dr. Siddiqui,\n\nThank you for engaging AlphaGenomic Research Institute & Analytical Laboratories for your preclinical oncology and nanomaterial characterization study.\n\nOur Analytical Chemistry and Flow Cytometry divisions have reviewed the submitted compound specifications and sample matrix. All assays will be executed under GLP-aligned standard operating procedures, including triplicate 173° Dynamic Light Scattering (DLS), Zeta potential verification, and 5-laser spectral immunophenotyping.\n\nUpon completion, you will receive a signed Certificate of Analysis (CoA), raw FCS 3.1/chromatography datasets, and publication-ready summary plots. Please direct any protocol amendments to info@alphagenomic.site referencing the tracking number above.\n\nSincerely,",
    signatoryName: "Dr. Tariq Mansoor, Ph.D.",
    signatoryTitle: "Director of Nanomedicine & Analytical Chemistry",
  },
  "assay-report": {
    refNumber: "AG/COA/NAN-407/119",
    date: "December 15, 2026",
    recipient:
      "Quality Assurance & Research Collaborations Desk\nCollaborating Partner Institution",
    subject:
      "Certificate of Analytical Characterization — Polymeric Nanocarrier Batch #NP-26B",
    body: "To Whom It May Concern,\n\nThis document certifies that the submitted colloidal nanoparticle formulation (Batch #NP-26B) has completed physicochemical characterization at AlphaGenomic Analytical Laboratories, Islamabad.\n\nSummary Analytical Parameters:\n• Hydrodynamic Diameter (Z-Average, DLS): 84.6 nm ± 1.4 nm\n• Polydispersity Index (PDI): 0.089 (monodisperse dispersion)\n• Surface Zeta Potential: -31.4 mV at pH 7.4\n• API Encapsulation Efficiency (RP-HPLC-DAD): 92.8%\n\nComplete ATR-FTIR spectra, chromatograms, and raw replicate spreadsheets accompany this certified cover letter.",
    signatoryName: "Dr. Elena Rostova, Ph.D.",
    signatoryTitle: "Chief Scientific Officer, AlphaGenomic",
  },
  blank: {
    refNumber: "",
    date: "",
    recipient: "",
    subject: "",
    body: "",
    signatoryName: "",
    signatoryTitle: "",
  },
};

export function LetterheadStudio() {
  const [template, setTemplate] = useState<TemplateId>("correspondence");
  const [fields, setFields] = useState<LetterContent>(TEMPLATES.correspondence);

  const selectTemplate = (next: TemplateId) => {
    setTemplate(next);
    setFields(TEMPLATES[next]);
  };

  const updateField = (key: keyof LetterContent, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="letterhead-print-wrapper">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 no-print">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
              Corporate Identity &amp; Print Stationery
            </p>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900">
              AlphaGenomic Official Company Letterhead
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Print or export to PDF (A4), or download the blank vector SVG template with
              your logo, <span className="font-mono text-teal-800">info@alphagenomic.site</span>,
              and <span className="font-mono text-teal-800">www.alphagenomic.site</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 transition-colors"
            >
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </button>
            <a
              href="/letterhead/alphagenomic-letterhead.svg"
              download="AlphaGenomic-Letterhead-A4.svg"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:border-teal-600 hover:text-teal-800 transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Blank A4 SVG
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 letterhead-print-wrapper">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Editor Panel (Hidden on Print) */}
          <aside className="no-print lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                Letterhead Mode
              </p>
              <div className="mt-2.5 grid gap-2">
                {(
                  [
                    { id: "correspondence", label: "Official Correspondence" },
                    { id: "assay-report", label: "Assay Certificate Cover" },
                    { id: "blank", label: "Blank Printable Letterhead" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectTemplate(opt.id)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      template === opt.id
                        ? "border-teal-700 bg-teal-50 text-teal-900"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                    }`}
                  >
                    <FileText className="h-4 w-4 shrink-0 text-teal-700" />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-200 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-slate-600">
                    Reference No.
                  </label>
                  <input
                    type="text"
                    value={fields.refNumber}
                    onChange={(e) => updateField("refNumber", e.target.value)}
                    placeholder="AG/ISB/2026/..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-slate-600">
                    Date
                  </label>
                  <input
                    type="text"
                    value={fields.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    placeholder="December 15, 2026"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-600">
                  Recipient Block
                </label>
                <textarea
                  rows={3}
                  value={fields.recipient}
                  onChange={(e) => updateField("recipient", e.target.value)}
                  placeholder="Recipient name, title, institution..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-600">
                  Subject Line
                </label>
                <input
                  type="text"
                  value={fields.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder="Subject..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-600">
                  Letter Body
                </label>
                <textarea
                  rows={6}
                  value={fields.body}
                  onChange={(e) => updateField("body", e.target.value)}
                  placeholder="Enter official text or leave blank to print clean stationery..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-slate-600">
                    Signatory Name
                  </label>
                  <input
                    type="text"
                    value={fields.signatoryName}
                    onChange={(e) => updateField("signatoryName", e.target.value)}
                    placeholder="Dr. Name, Ph.D."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-slate-600">
                    Signatory Title
                  </label>
                  <input
                    type="text"
                    value={fields.signatoryTitle}
                    onChange={(e) => updateField("signatoryTitle", e.target.value)}
                    placeholder="Division Director"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Right A4 Print-Ready Letterhead Preview */}
          <div className="lg:col-span-8 flex justify-center">
            <article className="letterhead-sheet relative flex w-full max-w-[794px] min-h-[1080px] flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
              {/* Top Executive Accent Bar */}
              <div className="h-2 w-full bg-gradient-to-r from-slate-900 via-teal-700 to-emerald-600" />

              {/* Subtle Centered Molecular Watermark */}
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 64 64" width="320" height="320" fill="none">
                  <polygon
                    points="32,10 51,21 51,43 32,54 13,43 13,21"
                    stroke="#0F766E"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="12"
                    stroke="#0F172A"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1="7"
                    y1="44.5"
                    x2="57"
                    y2="19.5"
                    stroke="#0284C7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Letterhead Content Wrapper */}
              <div className="relative flex-1 px-10 pt-9 pb-8 sm:px-14">
                {/* Header: Website Logo + Company Identity + Contact Block */}
                <div className="flex flex-col justify-between gap-6 border-b border-slate-300 pb-6 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <BrandMark size={58} className="shrink-0" />
                    <div>
                      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
                        Alpha<span className="text-teal-700">Genomic</span>
                      </h2>
                      <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
                        Research Institute &amp; Analytical Laboratories
                      </p>
                      <p className="mt-1.5 text-[11px] text-slate-500 max-w-xs leading-snug">
                        Cancer Research · Flow Cytometry · Nanotechnology ·
                        Analytical Chemistry · Scientific Editing
                      </p>
                    </div>
                  </div>

                  {/* Right Contact Details */}
                  <div className="space-y-1.5 text-left sm:text-right text-[11.5px] text-slate-700">
                    <div className="flex items-center gap-2 sm:justify-end font-semibold text-teal-800">
                      <Globe className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                      <span>www.alphagenomic.site</span>
                    </div>
                    <div className="flex items-center gap-2 sm:justify-end font-semibold text-slate-900">
                      <Mail className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                      <span>info@alphagenomic.site</span>
                    </div>
                    <div className="flex items-center gap-2 sm:justify-end text-slate-600">
                      <Phone className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                      <span className="font-mono text-[11px]">+92 (51) 844-0192</span>
                    </div>
                    <div className="flex items-start gap-2 sm:justify-end text-slate-500">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>Plot 14-B, Sector H-8/2, Islamabad 44000, Pakistan</span>
                    </div>
                  </div>
                </div>

                {/* Teal Accent Highlight Rule */}
                <div className="-mt-[2px] h-[2.5px] w-28 bg-teal-700" />

                {/* Body Content Area */}
                <div className="mt-9 space-y-6 text-sm leading-relaxed text-slate-800">
                  {(fields.refNumber || fields.date) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      {fields.refNumber && (
                        <p>
                          <span className="font-semibold text-slate-900">Ref:</span>{" "}
                          <span className="font-mono">{fields.refNumber}</span>
                        </p>
                      )}
                      {fields.date && (
                        <p>
                          <span className="font-semibold text-slate-900">Date:</span>{" "}
                          {fields.date}
                        </p>
                      )}
                    </div>
                  )}

                  {fields.recipient && (
                    <div className="whitespace-pre-line text-sm font-medium text-slate-800">
                      {fields.recipient}
                    </div>
                  )}

                  {fields.subject && (
                    <div className="rounded-md border-l-4 border-teal-700 bg-slate-50 px-4 py-2.5">
                      <p className="text-sm font-bold text-slate-900">
                        Subject: {fields.subject}
                      </p>
                    </div>
                  )}

                  {fields.body && (
                    <div className="whitespace-pre-line text-[13.5px] leading-7 text-slate-700">
                      {fields.body}
                    </div>
                  )}

                  {(fields.signatoryName || fields.signatoryTitle) && (
                    <div className="pt-8">
                      <div className="h-px w-48 bg-slate-300" />
                      {fields.signatoryName && (
                        <p className="mt-2.5 text-sm font-bold text-slate-900">
                          {fields.signatoryName}
                        </p>
                      )}
                      {fields.signatoryTitle && (
                        <p className="text-xs font-medium text-teal-800">
                          {fields.signatoryTitle}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500">
                        AlphaGenomic Research Institute &amp; Analytical Laboratories
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Letterhead Bottom Footer */}
              <div className="relative px-10 pb-6 sm:px-14">
                <div className="border-t border-slate-300 pt-3.5 space-y-1.5">
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-teal-800">
                    ISO 9001:2015 Research QA · GLP-Aligned SOPs · BSL-2 Certified · MIQE &amp; MIFlowCyt Compliant
                  </p>
                  <div className="flex flex-col justify-between gap-1 text-[10.5px] text-slate-600 sm:flex-row sm:items-center">
                    <span>
                      Plot 14-B, Bio-Sciences &amp; Analytical Complex, Sector H-8/2,
                      Islamabad 44000, Pakistan
                    </span>
                    <span className="font-mono font-semibold text-teal-800">
                      info@alphagenomic.site | www.alphagenomic.site
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-slate-900 via-teal-700 to-emerald-600" />
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
