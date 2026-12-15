import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, FlaskConical, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ScientificBadge } from "@/components/ScientificBadge";
import { LAB_LOCATION } from "@/data/labData";

export const metadata: Metadata = {
  title: "Contact & Lab Inquiry",
  description:
    "Get in touch with OncoRedox Lab about chemistry, laboratory research, or a collaboration. Send a message to info@oncoredoxlab.online.",
};

export default function ContactPage() {
  return (
    <main className="bg-slate-50 bio-grid-light">
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-chemistry-lab.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-slate-50/75"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <ScientificBadge tone="teal" dot>
              OncoRedox Lab · Chemistry &amp; Research
            </ScientificBadge>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
              Let&apos;s talk about{" "}
              <span className="text-teal-700">your research.</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              Share a question or tell us a little about your project. We&apos;ll
              make sure your message reaches the right people.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="space-y-5 lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl bg-slate-900 bio-grid-slate p-7 text-white shadow-lg sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-400/10 text-teal-300">
                  <FlaskConical className="h-6 w-6" />
                </div>
                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
                  Direct contact
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  A real conversation starts with a simple question.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  No lengthy brief needed. Send us the basics and we&apos;ll take
                  it from there.
                </p>
                <a
                  href={`mailto:${LAB_LOCATION.email}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-teal-200"
                >
                  <Mail className="h-4 w-4 text-teal-300" />
                  {LAB_LOCATION.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="lab-card rounded-2xl p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                  Helpful to include
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  What you&apos;re working on, what you&apos;d like to know, and
                  the best way to reach you. A phone number is optional.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
