import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Atom,
  CheckCircle2,
  Dna,
  FileCheck2,
  Microscope,
  Radar,
  ShieldCheck,
} from "lucide-react";
import { CytometryHeroVisual } from "@/components/CytometryHeroVisual";
import { MetricsStrip } from "@/components/MetricsStrip";
import { ScientificBadge, SectionHeading } from "@/components/ScientificBadge";
import {
  COMPLIANCE_STANDARDS,
  FEATURED_CAPABILITIES,
  RESEARCH_PILLARS,
  type ResearchPillar,
} from "@/data/labData";

const PILLAR_ICONS: Record<ResearchPillar["iconName"], React.ElementType> = {
  Activity,
  Radar,
  Atom,
  Dna,
  FileCheck2,
};

export default function HomePage() {
  return (
    <main>
      {/* 1. HERO SECTION (Deep Obsidian Slate) */}
      <section className="relative overflow-hidden bg-obsidian bio-grid-dark">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-laser/10 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Hero Content */}
            <div className="lg:col-span-6 space-y-6">
              <ScientificBadge tone="cyan" dot>
                ISO 9001 &amp; GLP-Aligned Research Institute
              </ScientificBadge>

              <h1 className="text-4xl font-extrabold tracking-tight text-lab-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Bio-Quantum Precision for{" "}
                <span className="bg-gradient-to-r from-cyan-laser via-cyan-300 to-emerald-bio bg-clip-text text-transparent">
                  Oncology, Cytometry &amp; Nanomedicine
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                AlphaGenomic bridges wet-lab chemical synthesis and translational
                cancer biology—delivering 5-laser spectral flow cytometry,
                targeted nanoparticle engineering, molecular assays, and
                Q1-ready scientific manuscript editing.
              </p>

              {/* Dual CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-laser px-6 py-3.5 text-sm font-semibold text-obsidian shadow-[0_0_26px_rgba(6,182,212,0.35)] transition-all hover:bg-cyan-400"
                >
                  Explore Research Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact?category=Manuscript+Editing"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-bio/45 bg-emerald-bio/10 px-6 py-3.5 text-sm font-semibold text-emerald-300 transition-all hover:border-emerald-bio hover:bg-emerald-bio/20"
                >
                  Submit Manuscript
                  <FileCheck2 className="h-4 w-4" />
                </Link>
              </div>

              {/* Compliance Micro-Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-slate-400">
                {COMPLIANCE_STANDARDS.slice(0, 3).map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-bio" />
                    <span className="font-mono text-[11px]">{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Hero Interactive Visual */}
            <div className="lg:col-span-6">
              <CytometryHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY LAB METRICS STRIP */}
      <section className="border-y border-cyan-laser/15 bg-obsidian-light py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-bio">
                Verified Laboratory Throughput
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-lab-white sm:text-3xl">
                Quantitative Benchmarks Across Core Divisions
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-200"
            >
              Inspect Alpha Nanogen Instrumentation
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <MetricsStrip />
        </div>
      </section>

      {/* 3. CORE PILLARS OVERVIEW (Clean Lab White High-Contrast Section) */}
      <section className="bg-lab-white bio-grid-light py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="light"
            eyebrow="Five Specialized Disciplines"
            title="Integrated Wet-Lab, Analytical & Editorial Pillars"
            description="Every AlphaGenomic engagement pairs senior experimental scientists with calibrated multi-laser instrumentation and publication-grade analytical pipelines."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName];
              const isCyan = pillar.accent === "cyan";

              return (
                <Link
                  key={pillar.id}
                  href={pillar.categoryLink}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isCyan
                            ? "border-cyan-200 bg-cyan-50 text-cyan-600"
                            : "border-emerald-200 bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-slate-500">
                        {pillar.code}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap gap-2">
                      {pillar.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700">
                      View {pillar.title} Assays
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* Direct Custom Protocol Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-cyan-laser/30 bg-obsidian p-6 text-lab-white shadow-lg">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-laser/30 bg-cyan-laser/10 text-cyan-laser">
                  <Microscope className="h-5 w-5" />
                </div>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  Custom Multi-Disciplinary Study
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  Need a Combined Synthesis + Flow + Manuscript Pipeline?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Design an integrated preclinical package linking nanocarrier
                  formulation, cancer cytotoxicity, and Q1 journal preparation.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-laser px-4 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-400"
              >
                Consult Principal Scientist
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED RESEARCH & CAPABILITIES HIGHLIGHT (Deep Obsidian Slate) */}
      <section className="bg-obsidian bio-grid-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Technical Specifications"
            title="Featured Research & Analytical Capabilities"
            description="Engineered for reproducibility across high-parameter single-cell cytometry, colloidal nanochemistry, and biostatistical publication audits."
          />

          <div className="mt-14 space-y-10">
            {FEATURED_CAPABILITIES.map((cap, index) => {
              const reversed = index % 2 === 1;
              const isCyan = cap.accent === "cyan";

              return (
                <div
                  key={cap.id}
                  className="glass-card grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <ScientificBadge tone={isCyan ? "cyan" : "emerald"} dot>
                      {cap.tag}
                    </ScientificBadge>
                    <h3 className="text-2xl font-bold tracking-tight text-lab-white sm:text-3xl">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                      {cap.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300 hover:text-cyan-200"
                      >
                        Inspect Full Methodology Specs
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 grid gap-3 sm:grid-cols-2 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    {cap.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-slate-800 bg-obsidian/80 p-4"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              isCyan ? "text-cyan-laser" : "text-emerald-bio"
                            }`}
                          />
                          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                            {spec.label}
                          </p>
                        </div>
                        <p className="mt-2 font-mono text-sm font-semibold text-lab-white">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA SECTION (Clean Lab White Contrast) */}
      <section className="bg-lab-white py-16 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700">
                Ready for Wet-Lab Intake or Editorial Review
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Accelerate Your Next Discovery From Bench to Publication
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Request a custom flow cytometry panel quote, nanomaterial
                characterization batch, or rapid peer-review manuscript audit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-6 py-3.5 text-sm font-semibold text-lab-white transition-colors hover:bg-slate-800"
              >
                Request Lab Consultation
                <ArrowRight className="h-4 w-4 text-cyan-laser" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
              >
                Browse Assay Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
