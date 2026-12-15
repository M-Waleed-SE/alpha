"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FlaskConical,
  Search,
  TestTube2,
} from "lucide-react";
import {
  LAB_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/data/services";

type FilterValue = "All" | ServiceCategory;

function isValidCategory(value: string | null): value is FilterValue {
  return (
    value !== null &&
    (SERVICE_CATEGORIES as readonly string[]).includes(value)
  );
}

export function ServicesCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<FilterValue>(() =>
    isValidCategory(initialCategory) ? initialCategory : "All"
  );
  const [query, setQuery] = useState("");

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAB_SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.code.toLowerCase().includes(q) ||
        service.subdomain.toLowerCase().includes(q) ||
        service.summary.toLowerCase().includes(q) ||
        service.methodology.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter Controls Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-teal-700 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-600/40 hover:bg-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter assays, codes, methods..."
              aria-label="Filter laboratory services"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-xs text-slate-500">
          <span>
            SHOWING <strong className="text-teal-800">{filteredServices.length}</strong>{" "}
            OF {LAB_SERVICES.length} VALIDATED PROTOCOLS
          </span>
          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="font-semibold text-teal-700 hover:underline"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <p className="font-mono text-sm font-semibold text-teal-700">
            NO MATCHING ASSAYS
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search term or switching back to &ldquo;All&rdquo;
            categories, or contact info@oncoredoxlab.online for a custom protocol.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredServices.map((service) => {
            const isCyan = service.accent === "cyan";

            return (
              <article
                key={service.id}
                className="lab-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                        isCyan
                          ? "border-teal-200 bg-teal-50 text-teal-800"
                          : "border-emerald-200 bg-emerald-50 text-emerald-800"
                      }`}
                    >
                      <FlaskConical className="h-3 w-3" />
                      {service.code}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {service.subdomain}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h2 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  {/* Methodology Callout */}
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-teal-800">
                      Technical Methodology
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {service.methodology}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div className="mt-5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                      Key Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isCyan ? "text-teal-600" : "text-emerald-600"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Specs & Quote CTA */}
                <div className="mt-6 border-t border-slate-100 pt-4 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <Clock className="h-4 w-4 text-teal-700 shrink-0" />
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-slate-400">
                          Turnaround
                        </span>
                        <span className="font-mono font-medium">
                          {service.turnaround}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <TestTube2 className="h-4 w-4 text-emerald-700 shrink-0" />
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-slate-400">
                          Input Requirement
                        </span>
                        <span className="text-xs text-slate-700">
                          {service.sampleRequirement}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/contact?category=${encodeURIComponent(service.category)}&service=${encodeURIComponent(service.code)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      isCyan
                        ? "border border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-700 hover:text-white"
                        : "border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-white"
                    }`}
                  >
                    Request Protocol Quote ({service.code})
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
