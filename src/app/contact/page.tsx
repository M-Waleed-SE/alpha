import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ScientificBadge } from "@/components/ScientificBadge";
import { CONTACT_DEPARTMENTS, LAB_LOCATION } from "@/data/labData";

export const metadata: Metadata = {
  title: "Contact & Lab Inquiry",
  description:
    "Contact AlphaGenomic Laboratory in Islamabad, Pakistan via info@alphagenomic.site for cancer research assays, flow cytometry, analytical chemistry, or manuscript editing.",
};

export default function ContactPage() {
  return (
    <main className="bg-slate-50 bio-grid-light">
      {/* Header with Chemistry Lab Photo */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-16 sm:py-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-chemistry-lab.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-slate-50/82"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <ScientificBadge tone="teal" dot>
              Islamabad Laboratory · {LAB_LOCATION.email}
            </ScientificBadge>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Contact Our Lab &amp;{" "}
              <span className="text-teal-700">Send Your Query</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              Submit your analytical chemistry testing request, flow cytometry
              panel inquiry, nanoparticle formulation brief, or manuscript
              editing draft directly to{" "}
              <a
                href={`mailto:${LAB_LOCATION.email}`}
                className="font-mono font-semibold text-teal-800 underline"
              >
                {LAB_LOCATION.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="lab-card rounded-2xl p-10 text-center font-mono text-sm text-teal-700">
                    Initializing contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Right Islamabad Location, Hours & Departmental Routing */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Islamabad Lab Location & Working Hours Card */}
              <div className="lab-card rounded-2xl p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                    Laboratory Campus
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                    <ShieldCheck className="h-3 w-3" />
                    BSL-2 Certified
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  {LAB_LOCATION.facilityName}
                </h2>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        {LAB_LOCATION.street}
                      </p>
                      <p className="text-slate-600">{LAB_LOCATION.cityRegion}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Laboratory &amp; Sample Receiving Hours
                      </p>
                      <p className="font-mono text-xs text-slate-600 mt-1">
                        {LAB_LOCATION.hoursWeekday}
                      </p>
                      <p className="font-mono text-xs text-slate-600">
                        {LAB_LOCATION.hoursSaturday}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                    <span className="font-mono text-xs font-medium text-slate-800">
                      {LAB_LOCATION.phone}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-emerald-700" />
                    <a
                      href={`mailto:${LAB_LOCATION.email}`}
                      className="font-mono text-xs font-semibold text-teal-800 hover:underline"
                    >
                      {LAB_LOCATION.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct Departmental Email Routing */}
              <div className="lab-card rounded-2xl p-6 sm:p-7 space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Departmental Desk Routing
                </p>
                <h2 className="text-lg font-bold text-slate-900">
                  Unified Email &amp; Division Response SLAs
                </h2>

                <div className="space-y-3">
                  {CONTACT_DEPARTMENTS.map((dept) => (
                    <div
                      key={dept.division}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-teal-300"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {dept.division}
                        </span>
                        <span className="font-mono text-[10px] font-medium text-emerald-800">
                          SLA {dept.responseSla}
                        </span>
                      </div>
                      <a
                        href={`mailto:${dept.email}`}
                        className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-teal-800 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {dept.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
