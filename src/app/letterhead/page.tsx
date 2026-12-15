import React from "react";
import type { Metadata } from "next";
import { LetterheadStudio } from "@/components/LetterheadStudio";

export const metadata: Metadata = {
  title: "Official Company Letterhead",
  description:
    "Print-ready A4 corporate letterhead for OncoRedox Lab featuring the official logo, info@oncoredoxlab.online, www.oncoredoxlab.online, and headquarters in China, Malaysia and Indonesia.",
};

export default function LetterheadPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <LetterheadStudio />
    </main>
  );
}
