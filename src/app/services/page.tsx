import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScientificBadge } from "@/components/ScientificBadge";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Research & Laboratory Services",
  description:
    "Browse OncoRedox Lab's catalog of cancer research assays, 18-color flow cytometry, molecular biology, nanoparticle synthesis, analytical chemistry, and manuscript editing.",
};

export default function ServicesPage() {
  return (
    <main className="bg-slate-50 bio-grid-light">
      {/* Header Banner with Analytical Chemistry Instrument Photo */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-16 sm:py-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/nanotech-spectroscopy.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-slate-50/82"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <ScientificBadge tone="teal" dot>
                Validated Assay &amp; Editorial Catalog
              </ScientificBadge>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Research &amp; Analytical{" "}
                <span className="text-teal-700">Services</span>
              </h1>
              <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                Filter our laboratory workflows across cancer biology, multi-laser
                flow cytometry, molecular genetics, analytical chemistry &amp;
                nanotechnology, and scientific manuscript editing.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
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
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center font-mono text-sm text-teal-700">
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
