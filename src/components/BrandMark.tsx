import React from "react";

interface BrandMarkProps {
  className?: string;
  size?: number;
}

export function BrandMark({ className = "", size = 36 }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="agHexGrad"
          x1="12"
          y1="8"
          x2="52"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient
          id="agLaserGrad"
          x1="8"
          y1="44"
          x2="56"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#0EA5E9" stopOpacity="1" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="14" fill="#0F172A" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="12.5"
        stroke="#0D9488"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Benzene / Molecular Lattice */}
      <polygon
        points="32,10 51,21 51,43 32,54 13,43 13,21"
        stroke="url(#agHexGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill="#1E293B"
        fillOpacity="0.65"
      />

      {/* Inner Conjugated Aromatic Ring */}
      <circle
        cx="32"
        cy="32"
        r="12"
        stroke="#14B8A6"
        strokeOpacity="0.7"
        strokeWidth="1.75"
        strokeDasharray="4 3"
      />

      {/* Optical Cytometry Beam */}
      <line
        x1="7"
        y1="44.5"
        x2="57"
        y2="19.5"
        stroke="url(#agLaserGrad)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Molecular Vertex Nodes */}
      <circle cx="32" cy="10" r="2.4" fill="#38BDF8" />
      <circle cx="51" cy="21" r="2.4" fill="#10B981" />
      <circle cx="51" cy="43" r="2.4" fill="#38BDF8" />
      <circle cx="32" cy="54" r="2.4" fill="#10B981" />
      <circle cx="13" cy="43" r="2.4" fill="#38BDF8" />
      <circle cx="13" cy="21" r="2.4" fill="#10B981" />

      {/* Central Focal Node */}
      <circle cx="32" cy="32" r="3.4" fill="#F8FAFC" />
    </svg>
  );
}
