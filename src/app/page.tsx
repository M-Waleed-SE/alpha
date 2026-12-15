import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Atom,
  CheckCircle2,
  Dna,
  FileCheck2,
  FlaskConical,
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
      {/* 1. HERO SECTION WITH CHEMICAL INSTRUMENT PHOTO BACKGROUND */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        {/* Background Laboratory Photograph */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-chemistry-lab.jpg')" }}
          aria-hidden="true"
        />
        {/* Clean Frosted Daylight Overlay for Legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-slate-50/78"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <ScientificBadge tone="teal" dot>
                Analytical Chemistry, Oncology &amp; Cytometry Lab · China · Malaysia · Indonesia
              </ScientificBadge>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
                Precision Wet-Lab Chemistry for{" "}
                <span className="text-teal-700">Oncology</span>,{" "}
                <span className="text-emerald-700">Nanotech</span> &amp;
                Cytometry
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                OncoRedox Lab is a specialized chemical and biological research
                laboratory delivering calibrated flow cytometry, targeted
                nanoparticle synthesis, cancer cell assays, molecular genetics,
                and peer-reviewed scientific manuscript editing.
              </p>

              {/* Dual CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-800"
                >
                  Explore Research Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact?category=Manuscript+Editing+Quote"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-teal-600 hover:text-teal-800"
                >
                  Submit Manuscript
                  <FileCheck2 className="h-4 w-4 text-emerald-700" />
                </Link>
              </div>

              {/* Compliance Micro-Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-slate-600">
                {COMPLIANCE_STANDARDS.slice(0, 3).map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    <span className="font-mono text-[11px] font-medium">
                      {item}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Interactive Instrument Readout Panel */}
            <div className="lg:col-span-6">
              <CytometryHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY LAB METRICS STRIP */}
      <section className="border-b border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                Verified Laboratory Throughput
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Quantitative Benchmarks Across Core Divisions
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-700 hover:text-teal-900"
            >
              Inspect Lab Instrumentation
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <MetricsStrip />
        </div>
      </section>

      {/* 3. CORE PILLARS OVERVIEW (Clean Lab White + Molecular Grid) */}
      <section className="bg-white bio-grid-light py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="light"
            eyebrow="Five Specialized Disciplines"
            title="Integrated Wet-Lab, Analytical & Editorial Pillars"
            description="Every OncoRedox Lab project pairs senior experimental chemists and biologists with calibrated instrumentation and publication-grade analytical pipelines."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName];
              const isTeal = pillar.accent === "teal";

              return (
                <Link
                  key={pillar.id}
                  href={pillar.categoryLink}
                  className="lab-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isTeal
                            ? "border-teal-200 bg-teal-50 text-teal-700"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-slate-500">
                        {pillar.code}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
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
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                      View {pillar.title}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* Direct Custom Protocol Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 text-white shadow-lg">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-500/40 bg-teal-500/15 text-teal-300">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  Custom Multi-Disciplinary Study
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  Need Synthesis, Flow Cytometry &amp; Manuscript Support?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Design an integrated preclinical workflow linking nanocarrier
                  formulation, cancer cytotoxicity, and Q1 journal preparation.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
              >
                Send Lab Query
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED RESEARCH & INSTRUMENTATION SHOWCASE (Deep Clinical Slate with Instrument Photos) */}
      <section className="relative overflow-hidden bg-slate-900 py-20 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('/images/nanotech-spectroscopy.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Analytical Instrumentation"
            title="Featured Laboratory & Analytical Capabilities"
            description="Calibrated chemical spectroscopy, multi-laser flow cytometry, and biostatistical publication audits executed under strict GLP-aligned protocols."
          />

          <div className="mt-14 space-y-10">
            {FEATURED_CAPABILITIES.map((cap, index) => {
              const reversed = index % 2 === 1;
              const isTeal = cap.accent === "teal";

              return (
                <div
                  key={cap.id}
                  className="lab-card-navy grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <ScientificBadge tone="navy" dot>
                      {cap.tag}
                    </ScientificBadge>
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                      {cap.description}
                    </p>
                    <div className="grid gap-3 pt-2 sm:grid-cols-2">
                      {cap.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-xl border border-slate-700/80 bg-slate-950/60 p-3.5"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className={`h-4 w-4 ${
                                isTeal ? "text-teal-400" : "text-emerald-400"
                              }`}
                            />
                            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                              {spec.label}
                            </p>
                          </div>
                          <p className="mt-1.5 font-mono text-xs font-semibold text-white">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real Instrument Photograph */}
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cap.imageSrc}
                        alt={cap.imageAlt}
                        className="h-64 w-full object-cover sm:h-76"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA SECTION */}
      <section className="bg-slate-50 py-16 text-slate-900 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                Sample Intake &amp; Direct Inquiries · info@oncoredoxlab.online
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Accelerate Your Next Discovery From Bench to Publication
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Contact our headquarters team for custom flow cytometry
                panels, analytical chemistry testing, nanomaterial synthesis, or
                manuscript editing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Send Lab Query
                <ArrowRight className="h-4 w-4" />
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
