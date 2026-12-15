import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPLIANCE_STANDARDS, LAB_LOCATION } from "@/data/labData";

const DIVISION_LINKS = [
  {
    label: "Cancer Research & Assays",
    href: "/services?category=Oncology+%26+Molecular+Biology",
  },
  {
    label: "Analytical Flow Cytometry",
    href: "/services?category=Flow+Cytometry",
  },
  {
    label: "Molecular Biology Core",
    href: "/services?category=Oncology+%26+Molecular+Biology",
  },
  {
    label: "Nanotechnology & Chemistry",
    href: "/services?category=Nanotechnology+%26+Chemistry",
  },
  {
    label: "Scientific Manuscript Editing",
    href: "/services?category=Manuscript+Editing",
  },
];

const QUICK_LINKS = [
  { label: "Institute Overview", href: "/" },
  { label: "Alpha Nanogen Lab & Board", href: "/about" },
  { label: "Full Services Catalog", href: "/services" },
  { label: "Company Letterhead", href: "/letterhead" },
  { label: "Contact our team", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark size={40} />
              <div>
                <p className="text-lg font-bold tracking-tight text-white">
                  Alpha<span className="text-teal-400">Genomic</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400">
                  Chemistry &amp; Research Lab
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Specialized scientific institute advancing cancer research,
              multi-laser flow cytometry, analytical chemistry, nanomaterial
              synthesis, and peer-reviewed biological manuscript editing.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {COMPLIANCE_STANDARDS.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-[10px] text-teal-200"
                >
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Lab Divisions */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Lab Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DIVISION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Institute Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Islamabad Campus */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Islamabad Laboratory
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>
                  {LAB_LOCATION.street}, {LAB_LOCATION.cityRegion}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={`mailto:${LAB_LOCATION.email}`}
                  className="hover:text-white transition-colors"
                >
                  {LAB_LOCATION.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] text-teal-300">WEB</span>
                <a
                  href="https://www.alphagenomic.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.alphagenomic.site
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" />
                <span className="font-mono text-xs">{LAB_LOCATION.phone}</span>
              </li>
            </ul>
            <p className="mt-4 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 font-mono text-[11px] text-slate-400">
              {LAB_LOCATION.hoursWeekday}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 AlphaGenomic Research Institute &amp; Analytical
            Laboratories ({LAB_LOCATION.domain}). All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            ISLAMABAD, PAKISTAN // ISO 9001:2015 // GLP-ALIGNED
          </p>
        </div>
      </div>
    </footer>
  );
}
