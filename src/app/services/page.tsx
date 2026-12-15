import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScientificBadge } from "@/components/ScientificBadge";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Research & Laboratory Services",
  description:
    "Browse AlphaGenomic's full catalog of cancer research assays, 18-color flow cytometry, molecular biology, nanoparticle synthesis, analytical chemistry, and scientific manuscript editing.",
};

export default function ServicesPage() {
  return (
    <main className="bg-obsidian bio-grid-dark">
      {/* Header Banner */}
      <section className="border-b border-cyan-laser/15 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <ScientificBadge tone="cyan" dot>
                Validated Assay &amp; Editorial Catalog
              </ScientificBadge>
              <h1 className="text-4xl font-extrabold tracking-tight text-lab-white sm:text-5xl">
                Research &amp; Analytical{" "}
                <span className="text-cyan-laser">Services</span>
              </h1>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Filter our specialized workflows across cancer biology, multi-laser
                flow cytometry, molecular genetics, nanochemistry synthesis, and
                peer-review manuscript optimization.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-bio px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-emerald-400"
            >
              Custom Protocol Inquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Catalog */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="glass-card rounded-2xl p-10 text-center font-mono text-sm text-cyan-300">
                Loading laboratory assay catalog...
              </div>
            }
          >
            <ServicesCatalog />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
