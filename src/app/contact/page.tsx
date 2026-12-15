import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ScientificBadge } from "@/components/ScientificBadge";
import { CONTACT_DEPARTMENTS } from "@/data/labData";

export const metadata: Metadata = {
  title: "Contact & Lab Inquiry",
  description:
    "Request a laboratory consultation, flow cytometry panel design, nanoparticle synthesis batch, or scientific manuscript editing quote from AlphaGenomic.",
};

export default function ContactPage() {
  return (
    <main className="bg-obsidian bio-grid-dark">
      {/* Header */}
      <section className="border-b border-cyan-laser/15 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <ScientificBadge tone="emerald" dot>
              Direct Scientific Intake &amp; Consultation
            </ScientificBadge>
            <h1 className="text-4xl font-extrabold tracking-tight text-lab-white sm:text-5xl">
              Initiate a Lab Study or{" "}
              <span className="text-cyan-laser">Manuscript Quote</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Select your target division below to route your experimental
              protocol, nanoparticle synthesis specifications, or publication
              draft directly to our PhD division leads.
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
                  <div className="glass-card rounded-2xl p-10 text-center font-mono text-sm text-cyan-300">
                    Initializing intake form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Right Location, Hours & Departmental Routing */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Lab Location & Working Hours Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-laser">
                    Campus &amp; Sample Receiving
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-bio/30 bg-emerald-bio/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    BSL-2 Receiving
                  </span>
                </div>

                <h2 className="text-xl font-bold text-lab-white">
                  AlphaGenomic &amp; Alpha Nanogen Wing
                </h2>

                <div className="space-y-4 text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-laser" />
                    <div>
                      <p className="font-semibold text-lab-white">
                        Bio-Quantum Science Park — Suite 400
                      </p>
                      <p className="text-slate-400">
                        240 Innovation Corridor, Cambridge / Boston, MA 02139
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-bio" />
                    <div>
                      <p className="font-semibold text-lab-white">
                        Laboratory &amp; Cold-Chain Hours
                      </p>
                      <p className="font-mono text-xs text-slate-400 mt-1">
                        Mon–Fri: 08:00 – 18:00 EST (Wet-Lab &amp; Courier Intake)
                      </p>
                      <p className="font-mono text-xs text-slate-400">
                        Sat: 09:00 – 13:00 EST (Scheduled Flow Sorts Only)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-cyan-laser" />
                    <span className="font-mono text-xs text-slate-200">
                      +1 (617) 555-0194 · Dry-Ice Courier Desk Ext. 402
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Departmental Email Routing */}
              <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-bio">
                  Direct Departmental Routing
                </p>
                <h2 className="text-lg font-bold text-lab-white">
                  Division Email Endpoints &amp; Response SLAs
                </h2>

                <div className="space-y-3">
                  {CONTACT_DEPARTMENTS.map((dept) => (
                    <div
                      key={dept.email}
                      className="rounded-xl border border-slate-800 bg-obsidian/80 p-3.5 transition-colors hover:border-cyan-laser/35"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-lab-white">
                          {dept.division}
                        </span>
                        <span className="font-mono text-[10px] text-emerald-300">
                          SLA {dept.responseSla}
                        </span>
                      </div>
                      <a
                        href={`mailto:${dept.email}`}
                        className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:underline"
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
