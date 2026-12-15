"use client";

import React, { useState } from "react";
import { Activity, Atom, Radar } from "lucide-react";

type VisualMode = "cytometry" | "oncology" | "nanotech";

interface ModeConfig {
  id: VisualMode;
  label: string;
  code: string;
  wavelength: string;
  metricLabel: string;
  metricValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  accentColor: string;
  statusText: string;
}

const MODES: Record<VisualMode, ModeConfig> = {
  cytometry: {
    id: "cytometry",
    label: "488 nm Cytometry",
    code: "FCM-SPECTRAL-48",
    wavelength: "488 nm / 640 nm Dual Laser",
    metricLabel: "Acquisition Rate",
    metricValue: "68,400 ev/s",
    secondaryLabel: "CD8+ TIL Purity",
    secondaryValue: "98.7%",
    accentColor: "#06B6D4",
    statusText: "GATING ACTIVE · ZERO SPILLOVER",
  },
  oncology: {
    id: "oncology",
    label: "Apoptosis Assay",
    code: "ONC-ANNEXIN-V",
    wavelength: "FITC 519 nm / PI 617 nm",
    metricLabel: "IC50 Potency",
    metricValue: "0.42 µM",
    secondaryLabel: "Early Apoptotic Gate",
    secondaryValue: "64.2%",
    accentColor: "#10B981",
    statusText: "3D SPHEROID VIABILITY LOCKED",
  },
  nanotech: {
    id: "nanotech",
    label: "Nanocarrier Lattice",
    code: "NAN-DLS-173",
    wavelength: "633 nm Backscatter DLS",
    metricLabel: "Hydrodynamic Size",
    metricValue: "84.6 nm",
    secondaryLabel: "Polydispersity (PDI)",
    secondaryValue: "0.089",
    accentColor: "#10B981",
    statusText: "COLLOIDAL STABILITY · -31.4 mV",
  },
};

export function CytometryHeroVisual() {
  const [mode, setMode] = useState<VisualMode>("cytometry");
  const current = MODES[mode];

  return (
    <div className="glass-card relative overflow-hidden rounded-2xl p-5 sm:p-6 shadow-[0_24px_64px_-20px_rgba(6,182,212,0.28)]">
      {/* Top Instrument Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-laser/15 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-laser opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-laser" />
          </span>
          <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
            {current.code}
          </span>
        </div>
        <span className="rounded-md border border-emerald-bio/30 bg-emerald-bio/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-emerald-300">
          {current.statusText}
        </span>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setMode("cytometry")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all ${
            mode === "cytometry"
              ? "border-cyan-laser/60 bg-cyan-laser/15 text-cyan-200"
              : "border-slate-800 bg-obsidian/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
          }`}
        >
          <Radar className="h-3.5 w-3.5 text-cyan-laser" />
          <span className="truncate">Cytometry</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("oncology")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all ${
            mode === "oncology"
              ? "border-emerald-bio/60 bg-emerald-bio/15 text-emerald-200"
              : "border-slate-800 bg-obsidian/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
          }`}
        >
          <Activity className="h-3.5 w-3.5 text-emerald-bio" />
          <span className="truncate">Oncology</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("nanotech")}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all ${
            mode === "nanotech"
              ? "border-emerald-bio/60 bg-emerald-bio/15 text-emerald-200"
              : "border-slate-800 bg-obsidian/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
          }`}
        >
          <Atom className="h-3.5 w-3.5 text-cyan-laser" />
          <span className="truncate">Nanotech</span>
        </button>
      </div>

      {/* Interactive Animated SVG Viewport */}
      <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-800/90 bg-obsidian/90 p-3">
        <svg
          viewBox="0 0 420 260"
          className="h-auto w-full"
          role="img"
          aria-label={`Interactive ${current.label} telemetry visualization`}
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={current.accentColor} stopOpacity="0.35" />
              <stop offset="100%" stopColor={current.accentColor} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beamLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Scientific Axis Grid */}
          <g stroke="#1E293B" strokeWidth="1">
            <line x1="36" y1="20" x2="36" y2="230" />
            <line x1="36" y1="230" x2="396" y2="230" />
            <line x1="36" y1="160" x2="396" y2="160" strokeDasharray="3 4" />
            <line x1="36" y1="90" x2="396" y2="90" strokeDasharray="3 4" />
            <line x1="156" y1="20" x2="156" y2="230" strokeDasharray="3 4" />
            <line x1="276" y1="20" x2="276" y2="230" strokeDasharray="3 4" />
          </g>

          {/* Axis Labels */}
          <text x="190" y="249" fill="#64748B" fontSize="10" fontFamily="monospace">
            {mode === "nanotech"
              ? "HYDRODYNAMIC DIAMETER (nm)"
              : mode === "oncology"
                ? "ANNEXIN V-FITC (LOG)"
                : "FSC-A // FORWARD SCATTER"}
          </text>
          <text
            x="16"
            y="140"
            fill="#64748B"
            fontSize="10"
            fontFamily="monospace"
            transform="rotate(-90 16 140)"
          >
            {mode === "nanotech"
              ? "INTENSITY (%)"
              : mode === "oncology"
                ? "PI VIABILITY"
                : "CD8-PE-CY7"}
          </text>

          {/* Glow Core */}
          <circle cx="220" cy="124" r="95" fill="url(#coreGlow)" className="animate-orbit-pulse" />

          {/* Mode-Specific Interactive Vector Geometry */}
          {mode === "cytometry" && (
            <g>
              {/* Laser interrogation beam */}
              <g className="animate-laser-scan">
                <line
                  x1="36"
                  y1="126"
                  x2="396"
                  y2="126"
                  stroke="url(#beamLine)"
                  strokeWidth="2.5"
                />
                <circle cx="235" cy="126" r="5" fill="#E0F2FE" />
              </g>

              {/* Gated Cell Subpopulations */}
              <ellipse
                cx="148"
                cy="176"
                rx="48"
                ry="28"
                fill="#06B6D4"
                fillOpacity="0.1"
                stroke="#06B6D4"
                strokeOpacity="0.5"
                strokeDasharray="4 3"
              />
              <ellipse
                cx="288"
                cy="86"
                rx="54"
                ry="34"
                fill="#10B981"
                fillOpacity="0.12"
                stroke="#10B981"
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              <text x="255" y="45" fill="#6EE7B7" fontSize="10" fontFamily="monospace">
                Q2: CD8+ TIL (98.7%)
              </text>

              {/* Scatter Events */}
              {[
                [122, 182], [136, 171], [149, 184], [160, 168], [174, 178],
                [130, 190], [154, 162], [166, 189], [142, 175],
              ].map(([cx, cy], idx) => (
                <circle
                  key={`c1-${idx}`}
                  cx={cx}
                  cy={cy}
                  r="2.7"
                  fill="#06B6D4"
                  fillOpacity="0.8"
                />
              ))}
              {[
                [264, 92], [278, 82], [292, 95], [306, 76], [318, 88],
                [272, 74], [285, 102], [298, 84], [311, 96], [284, 68],
              ].map(([cx, cy], idx) => (
                <circle
                  key={`c2-${idx}`}
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill="#10B981"
                  className="animate-float-cell"
                />
              ))}
            </g>
          )}

          {mode === "oncology" && (
            <g>
              {/* Dose-Response IC50 Sigmoidal Curve */}
              <path
                d="M 54 64 C 130 64, 175 68, 215 128 C 252 184, 295 204, 376 206"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 54 78 C 140 82, 198 92, 238 144 C 275 190, 318 205, 376 208"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <line
                x1="215"
                y1="38"
                x2="215"
                y2="230"
                stroke="#06B6D4"
                strokeOpacity="0.5"
                strokeDasharray="3 3"
              />
              <circle cx="215" cy="128" r="6" fill="#06B6D4" />
              <circle cx="215" cy="128" r="11" stroke="#06B6D4" strokeOpacity="0.35" fill="none" />
              <text x="226" y="120" fill="#67E8F9" fontSize="10" fontFamily="monospace">
                IC50 = 0.42 µM
              </text>
              <text x="64" y="52" fill="#6EE7B7" fontSize="10" fontFamily="monospace">
                NP-DRUG CONJUGATE VS. FREE API
              </text>
            </g>
          )}

          {mode === "nanotech" && (
            <g>
              {/* Hexagonal Benzene / Nanoparticle Lattice + Laser */}
              <g transform="translate(215, 125)">
                <polygon
                  points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32"
                  fill="#111827"
                  fillOpacity="0.8"
                  stroke="#06B6D4"
                  strokeWidth="2.2"
                />
                <polygon
                  points="0,-42 36,-21 36,21 0,42 -36,21 -36,-21"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="1.6"
                  strokeDasharray="5 3"
                />
                <circle cx="0" cy="0" r="14" fill="#10B981" fillOpacity="0.25" stroke="#10B981" />
                <circle cx="0" cy="-64" r="4" fill="#06B6D4" />
                <circle cx="55" cy="-32" r="4" fill="#10B981" />
                <circle cx="55" cy="32" r="4" fill="#06B6D4" />
                <circle cx="0" cy="64" r="4" fill="#10B981" />
                <circle cx="-55" cy="32" r="4" fill="#06B6D4" />
                <circle cx="-55" cy="-32" r="4" fill="#10B981" />
              </g>
              <g className="animate-laser-scan">
                <line
                  x1="60"
                  y1="175"
                  x2="370"
                  y2="75"
                  stroke="url(#beamLine)"
                  strokeWidth="3"
                />
              </g>
              <text x="58" y="42" fill="#67E8F9" fontSize="10" fontFamily="monospace">
                Z-AVG: 84.6 nm · PDI: 0.089
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Live Telemetry Readouts */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-obsidian/70 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {current.metricLabel}
          </p>
          <p className="mt-1 font-mono text-base font-bold text-cyan-300">
            {current.metricValue}
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-obsidian/70 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {current.secondaryLabel}
          </p>
          <p className="mt-1 font-mono text-base font-bold text-emerald-300">
            {current.secondaryValue}
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 rounded-lg border border-slate-800 bg-obsidian/70 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Optics / Channel
          </p>
          <p className="mt-1 font-mono text-xs font-medium text-slate-200 truncate">
            {current.wavelength}
          </p>
        </div>
      </div>
    </div>
  );
}
