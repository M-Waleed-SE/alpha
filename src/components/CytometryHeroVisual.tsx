"use client";

import React, { useState } from "react";
import { Activity, Atom, Radar } from "lucide-react";

type VisualMode = "chemistry" | "cytometry" | "oncology";

interface ModeConfig {
  id: VisualMode;
  label: string;
  code: string;
  instrument: string;
  metricLabel: string;
  metricValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  statusText: string;
}

const MODES: Record<VisualMode, ModeConfig> = {
  chemistry: {
    id: "chemistry",
    label: "HPLC & DLS",
    code: "CHM-HPLC-407",
    instrument: "RP-HPLC-DAD · 633 nm DLS",
    metricLabel: "Hydrodynamic Size",
    metricValue: "84.6 nm",
    secondaryLabel: "Polydispersity (PDI)",
    secondaryValue: "0.089",
    statusText: "CALIBRATED · ISO/GLP",
  },
  cytometry: {
    id: "cytometry",
    label: "Flow Cytometry",
    code: "FCM-SPECTRAL-18",
    instrument: "488 nm / 640 nm Multi-Laser",
    metricLabel: "Acquisition Rate",
    metricValue: "68,400 ev/s",
    secondaryLabel: "CD8+ Sort Purity",
    secondaryValue: "98.7%",
    statusText: "COMPENSATION VERIFIED",
  },
  oncology: {
    id: "oncology",
    label: "Oncology IC50",
    code: "ONC-ANNEXIN-101",
    instrument: "Luminescence + Annexin V/PI",
    metricLabel: "IC50 Potency",
    metricValue: "0.42 µM",
    secondaryLabel: "Apoptotic Gate",
    secondaryValue: "64.2%",
    statusText: "TRIPLICATE QC PASSED",
  },
};

export function CytometryHeroVisual() {
  const [mode, setMode] = useState<VisualMode>("chemistry");
  const current = MODES[mode];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-xl shadow-slate-900/10 backdrop-blur-md">
      {/* Top Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-800">
            {current.code}
          </span>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-emerald-800">
          {current.statusText}
        </span>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setMode("chemistry")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all ${
            mode === "chemistry"
              ? "border-teal-600 bg-teal-50 text-teal-800"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-white hover:text-slate-900"
          }`}
        >
          <Atom className="h-3.5 w-3.5 text-teal-700" />
          <span className="truncate">Chemistry</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("cytometry")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all ${
            mode === "cytometry"
              ? "border-teal-600 bg-teal-50 text-teal-800"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-white hover:text-slate-900"
          }`}
        >
          <Radar className="h-3.5 w-3.5 text-sky-700" />
          <span className="truncate">Cytometry</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("oncology")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all ${
            mode === "oncology"
              ? "border-emerald-600 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-white hover:text-slate-900"
          }`}
        >
          <Activity className="h-3.5 w-3.5 text-emerald-700" />
          <span className="truncate">Oncology</span>
        </button>
      </div>

      {/* Clean Scientific Chart Viewport */}
      <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
        <svg
          viewBox="0 0 420 245"
          className="h-auto w-full"
          role="img"
          aria-label={`Analytical readout chart for ${current.label}`}
        >
          {/* Graph Axes & Calibration Grid */}
          <g stroke="#CBD5E1" strokeWidth="1">
            <line x1="40" y1="20" x2="40" y2="215" stroke="#94A3B8" />
            <line x1="40" y1="215" x2="398" y2="215" stroke="#94A3B8" />
            <line x1="40" y1="150" x2="398" y2="150" strokeDasharray="3 4" />
            <line x1="40" y1="85" x2="398" y2="85" strokeDasharray="3 4" />
            <line x1="160" y1="20" x2="160" y2="215" strokeDasharray="3 4" />
            <line x1="280" y1="20" x2="280" y2="215" strokeDasharray="3 4" />
          </g>

          <text x="165" y="236" fill="#475569" fontSize="10" fontFamily="monospace">
            {mode === "chemistry"
              ? "RETENTION TIME (MIN) / DLS"
              : mode === "cytometry"
                ? "FSC-A // FORWARD SCATTER"
                : "LOG COMPOUND CONC. (µM)"}
          </text>
          <text
            x="16"
            y="148"
            fill="#475569"
            fontSize="10"
            fontFamily="monospace"
            transform="rotate(-90 16 148)"
          >
            {mode === "chemistry"
              ? "ABSORBANCE (mAU)"
              : mode === "cytometry"
                ? "CD8-PE-CY7"
                : "CELL VIABILITY (%)"}
          </text>

          {mode === "chemistry" && (
            <g>
              {/* HPLC Chromatogram Peaks + Molecular Hexagon */}
              <path
                d="M 42 206 L 105 206 Q 124 206, 134 156 Q 144 206, 162 206 L 210 206 Q 232 206, 246 58 Q 260 206, 282 206 L 325 206 Q 342 206, 352 174 Q 362 206, 394 206"
                fill="none"
                stroke="#0F766E"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M 210 206 Q 232 206, 246 58 Q 260 206, 282 206 Z"
                fill="#0D9488"
                fillOpacity="0.12"
              />
              <line
                x1="246"
                y1="40"
                x2="246"
                y2="215"
                stroke="#0284C7"
                strokeDasharray="3 3"
              />
              <circle cx="246" cy="58" r="4.5" fill="#0284C7" />
              <text x="256" y="56" fill="#0F172A" fontSize="10" fontFamily="monospace" fontWeight="600">
                API Peak: 99.1% Purity
              </text>
              <text x="54" y="42" fill="#0F766E" fontSize="10" fontFamily="monospace">
                Z-AVG: 84.6 nm · PDI: 0.089
              </text>
            </g>
          )}

          {mode === "cytometry" && (
            <g>
              <ellipse
                cx="152"
                cy="168"
                rx="46"
                ry="26"
                fill="#0284C7"
                fillOpacity="0.1"
                stroke="#0284C7"
                strokeOpacity="0.65"
                strokeDasharray="4 3"
              />
              <ellipse
                cx="290"
                cy="82"
                rx="54"
                ry="32"
                fill="#059669"
                fillOpacity="0.12"
                stroke="#059669"
                strokeWidth="1.6"
              />
              <text x="242" y="42" fill="#065F46" fontSize="10" fontFamily="monospace" fontWeight="600">
                CD8+ TIL Gate (98.7%)
              </text>
              {[
                [128, 174], [141, 162], [154, 176], [164, 159], [176, 170],
                [135, 180], [158, 155], [169, 178], [146, 168],
              ].map(([cx, cy], idx) => (
                <circle key={`c1-${idx}`} cx={cx} cy={cy} r="2.8" fill="#0284C7" />
              ))}
              {[
                [266, 86], [280, 76], [294, 89], [308, 70], [320, 82],
                [274, 68], [288, 96], [300, 78], [312, 90], [286, 62],
              ].map(([cx, cy], idx) => (
                <circle key={`c2-${idx}`} cx={cx} cy={cy} r="3" fill="#059669" />
              ))}
            </g>
          )}

          {mode === "oncology" && (
            <g>
              <path
                d="M 56 56 C 132 56, 176 62, 218 122 C 254 176, 298 196, 378 198"
                fill="none"
                stroke="#059669"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 56 72 C 142 76, 198 86, 240 138 C 277 182, 320 197, 378 200"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <line
                x1="218"
                y1="36"
                x2="218"
                y2="215"
                stroke="#0F766E"
                strokeDasharray="3 3"
              />
              <circle cx="218" cy="122" r="5.5" fill="#0F766E" />
              <text x="228" y="116" fill="#0F172A" fontSize="10" fontFamily="monospace" fontWeight="600">
                IC50 = 0.42 µM
              </text>
              <text x="64" y="42" fill="#065F46" fontSize="10" fontFamily="monospace">
                NANOCARRIER VS. FREE COMPOUND
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Readout Summary */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            {current.metricLabel}
          </p>
          <p className="mt-1 font-mono text-base font-bold text-teal-800">
            {current.metricValue}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            {current.secondaryLabel}
          </p>
          <p className="mt-1 font-mono text-base font-bold text-emerald-700">
            {current.secondaryValue}
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Analytical Method
          </p>
          <p className="mt-1 font-mono text-xs font-medium text-slate-700 truncate">
            {current.instrument}
          </p>
        </div>
      </div>
    </div>
  );
}
