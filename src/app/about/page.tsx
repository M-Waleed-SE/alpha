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
    "Explore AlphaGenomic's mission, Alpha Nanogen Lab instrumentation suites, GLP-aligned oncology infrastructure, and Scientific Advisory Board.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero Banner */}
      <section className="bg-obsidian bio-grid-dark py-16 sm:py-22 border-b border-cyan-laser/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <ScientificBadge tone="cyan" dot>
              Institute Profile // AlphaGenomic &amp; Alpha Nanogen Lab
            </ScientificBadge>
            <h1 className="text-4xl font-extrabold tracking-tight text-lab-white sm:text-5xl">
              Bridging Wet-Lab Chemistry with{" "}
              <span className="text-cyan-laser">Clinical Oncology</span> &amp;{" "}
              <span className="text-emerald-bio">Nano-Therapeutics</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Founded as an interdisciplinary research institute and corporate
              analytical laboratory, AlphaGenomic unites cellular cancer biology,
              high-dimensional flow cytometry, targeted nanomaterial synthesis,
              and scholarly publication rigor under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision (Clean Lab White Section) */}
      <section className="bg-lab-white bio-grid-light py-18 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="light"
            eyebrow="Mission & Vision"
            title="Translational Rigor From Molecular Synthesis to Peer-Reviewed Impact"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-200 bg-cyan-50 text-cyan-600">
                <Target className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-xs uppercase tracking-wider text-cyan-700">
                01 // Institute Mission
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                Reproducible Bio-Analytical Execution
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To empower oncology researchers, pharmaceutical innovators, and
                academic consortia with calibrated wet-lab assays,
                well-characterized nanocarrier formulations, and statistically
                audited scientific manuscripts that accelerate bench-to-bedside
                translation.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>MIQE, MIFlowCyt, and GLP-aligned experimental traceability</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Direct scientist-to-scientist protocol consultation</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <Compass className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-xs uppercase tracking-wider text-emerald-700">
                02 // Scientific Vision
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                Converged Nano-Oncology Discovery
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                We envision a research ecosystem where chemical nanomaterial
                engineering, single-cell optical diagnostics, and crisp
                scientific communication operate in a seamless closed loop—cutting
                preclinical validation bottlenecks and raising publication
                integrity worldwide.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {COMPLIANCE_STANDARDS.map((std) => (
                  <span
                    key={std}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-700"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-cyan-600" />
                    {std}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alpha Nanogen Lab Infrastructure (Deep Obsidian Slate) */}
      <section className="bg-obsidian bio-grid-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-cyan-laser">
                      {inst.code}
                    </span>
                    <span className="rounded-full border border-emerald-bio/30 bg-emerald-bio/10 px-3 py-0.5 font-mono text-[11px] text-emerald-300">
                      {inst.suite}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-laser/25 bg-cyan-laser/10 text-cyan-laser">
                      {idx % 2 === 0 ? (
                        <Cpu className="h-5 w-5" />
                      ) : (
                        <FlaskConical className="h-5 w-5 text-emerald-bio" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-lab-white">
                        {inst.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {inst.capabilities}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
                  {inst.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-md border border-slate-700/80 bg-obsidian/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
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
      <section className="bg-lab-white bio-grid-light py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="light"
            eyebrow="Scientific Governance"
            title="Leadership & Scientific Advisory Board"
            description="Every assay sign-off, nanomaterial Certificate of Analysis, and edited manuscript is overseen by PhD-level division directors."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ADVISORY_BOARD.map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-obsidian text-cyan-laser font-mono text-sm font-bold">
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
                      <p className="text-sm font-medium text-cyan-700">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700">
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
                  <Award className="h-3.5 w-3.5 text-cyan-600 shrink-0" />
                  <span>{member.publications}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-laser/25 bg-obsidian p-7 text-lab-white">
            <div>
              <h3 className="text-xl font-bold">
                Collaborate With Our Division Directors
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Schedule a technical feasibility review for your oncology panel,
                nanoparticle batch, or manuscript submission.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-laser px-5 py-3 text-sm font-semibold text-obsidian hover:bg-cyan-400 transition-colors"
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
