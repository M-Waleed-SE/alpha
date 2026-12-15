import React from "react";
import type { Metadata } from "next";
import { LetterheadStudio } from "@/components/LetterheadStudio";

export const metadata: Metadata = {
  title: "Official Company Letterhead",
  description:
    "Print-ready A4 corporate letterhead for AlphaGenomic featuring the official logo, info@alphagenomic.site, www.alphagenomic.site, and Islamabad laboratory address.",
};

export default function LetterheadPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <LetterheadStudio />
    </main>
  );
}
