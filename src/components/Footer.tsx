import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPLIANCE_STANDARDS } from "@/data/labData";

const DIVISION_LINKS = [
  {
    label: "Cancer Research & Assays",
    href: "/services?category=Oncology+%26+Molecular+Biology",
  },
  {
    label: "Advanced Flow Cytometry",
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
  { label: "Submit Assay or Manuscript", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-cyan-laser/20 bg-obsidian text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark size={40} />
              <div>
                <p className="text-lg font-bold tracking-tight text-lab-white">
                  Alpha<span className="text-cyan-laser">Genomic</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-bio">
                  Research &amp; Analytical Lab
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Advancing translational oncology, 5-laser spectral flow cytometry,
              nanomedicine synthesis, and peer-reviewed scientific publishing
              under rigorous Bio-Quantum Precision standards.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {COMPLIANCE_STANDARDS.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-bio/25 bg-emerald-bio/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300"
                >
                  <ShieldCheck className="h-3 w-3 text-emerald-bio" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Lab Divisions */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-laser">
              Lab Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DIVISION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-laser">
              Institute Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Campus */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-laser">
              Laboratory Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-laser" />
                <span>
                  Suite 400, Bio-Quantum Science Park, Innovation Corridor,
                  Boston, MA 02139
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-bio" />
                <a
                  href="mailto:research@alphagenomic.org"
                  className="hover:text-lab-white transition-colors"
                >
                  research@alphagenomic.org
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-laser" />
                <span className="font-mono text-xs">+1 (617) 555-0194</span>
              </li>
            </ul>
            <p className="mt-4 rounded-lg border border-slate-800 bg-glass-dark/70 px-3 py-2 font-mono text-[11px] text-slate-400">
              Wet-Lab Intake: Mon–Fri · 08:00–18:00 EST
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} AlphaGenomic Research Institute &amp;
            Analytical Laboratories. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            ISO 9001:2015 // GLP-ALIGNED // BSL-2 CERTIFIED
          </p>
        </div>
      </div>
    </footer>
  );
}
