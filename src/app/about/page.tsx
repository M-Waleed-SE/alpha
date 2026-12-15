import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  ShieldCheck,
  Target,
} from "lucide-react";
import { ScientificBadge, SectionHeading } from "@/components/ScientificBadge";
import {
  ADVISORY_BOARD,
  COMPLIANCE_STANDARDS,
  LAB_INFRASTRUCTURE,
} from "@/data/labData";

export const metadata: Metadata = {
  title: "About & Lab Infrastructure",
  description:
    "Explore AlphaGenomic's mission, Alpha Nanogen Lab instrumentation suites in Islamabad, GLP-aligned oncology infrastructure, and Scientific Advisory Board.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero Banner with Cytometry Lab Background */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-16 sm:py-22">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/cytometry-instruments.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-slate-50/82"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <ScientificBadge tone="teal" dot>
              Institute Profile // AlphaGenomic &amp; Alpha Nanogen Lab
            </ScientificBadge>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Bridging Wet-Lab Chemistry with{" "}
              <span className="text-teal-700">Clinical Oncology</span> &amp;{" "}
              <span className="text-emerald-700">Nanomedicine</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              Headquartered in Islamabad, Pakistan, AlphaGenomic operates as an
              interdisciplinary chemistry and biomedical research laboratory—uniting
              cancer biology, multi-laser flow cytometry, nanomaterial synthesis,
              and peer-reviewed scientific manuscript editing.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision (Clean Lab White Section) */}
      <section className="bg-slate-50 bio-grid-light py-18 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="light"
            eyebrow="Mission & Vision"
            title="Translational Rigor From Molecular Synthesis to Peer-Reviewed Impact"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="lab-card rounded-2xl p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-700">
                <Target className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
                01 // Institute Mission
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                Reproducible Bio-Analytical Execution
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To empower oncology researchers, pharmaceutical teams, and
                university consortia with calibrated wet-lab assays,
                well-characterized nanocarrier formulations, and statistically
                verified scientific manuscripts that accelerate bench-to-clinic
                translation.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>MIQE, MIFlowCyt, and GLP-aligned experimental traceability</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Direct chemist-to-researcher protocol consultation</span>
                </li>
              </ul>
            </div>

            <div className="lab-card rounded-2xl p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                <Compass className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                02 // Scientific Vision
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                Converged Nano-Oncology Discovery
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                We envision a scientific ecosystem where analytical chemistry,
                single-cell optical diagnostics, and clear scholarly communication
                operate in a cohesive closed loop—removing preclinical testing
                bottlenecks and elevating publication quality globally.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {COMPLIANCE_STANDARDS.map((std) => (
                  <span
                    key={std}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-700"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-teal-700" />
                    {std}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alpha Nanogen Lab Infrastructure (Deep Clinical Slate with Instrument Photo Backdrop) */}
      <section className="relative overflow-hidden bg-slate-900 py-20 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-12"
          style={{ backgroundImage: "url('/images/nanotech-spectroscopy.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Alpha Nanogen Lab Infrastructure"
            title="Calibrated Instrumentation & Analytical Suites"
            description="Our BSL-2 laboratories house multi-laser spectral cytometers, microfluidic nanoparticle synthesizers, spectroscopic benches, and automated thermal cyclers."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {LAB_INFRASTRUCTURE.map((inst, idx) => (
              <div
                key={inst.id}
                className="lab-card-navy flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-teal-300">
                      {inst.code}
                    </span>
                    <span className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] text-emerald-200">
                      {inst.suite}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/15 text-teal-300">
                      {idx % 2 === 0 ? (
                        <Cpu className="h-5 w-5" />
                      ) : (
                        <FlaskConical className="h-5 w-5 text-emerald-300" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {inst.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {inst.capabilities}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-700/80 pt-4">
                  {inst.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-md border border-slate-700 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Scientific Advisory Board (Clean Lab White) */}
      <section className="bg-white bio-grid-light py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="light"
            eyebrow="Scientific Governance"
            title="Leadership & Scientific Advisory Board"
            description="Every assay sign-off, nanomaterial Certificate of Analysis, and edited manuscript is overseen by PhD-level division directors."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ADVISORY_BOARD.map((member) => (
              <article key={member.id} className="lab-card rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-teal-300 font-mono text-sm font-bold">
                      {member.name
                        .replace(/^Dr\.\s*/, "")
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {member.name}
                      </h3>
                      <p className="text-sm font-semibold text-teal-700">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
                    {member.division}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <GraduationCap className="h-4 w-4 text-slate-400 shrink-0" />
                  <span>{member.credentials}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {member.focus}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 font-mono text-[11px] text-slate-600">
                  <Award className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                  <span>{member.publications}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-900 p-7 text-white">
            <div>
              <h3 className="text-xl font-bold">
                Collaborate With Our Division Directors
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Schedule a technical feasibility review with our Islamabad
                laboratory team at info@alphagenomic.site.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-500 transition-colors"
            >
              Request Lab Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
