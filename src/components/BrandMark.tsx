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
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient
          id="agLaserGrad"
          x1="6"
          y1="46"
          x2="58"
          y2="18"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.2" />
          <stop offset="45%" stopColor="#06B6D4" stopOpacity="1" />
          <stop offset="50%" stopColor="#E0F2FE" stopOpacity="1" />
          <stop offset="55%" stopColor="#06B6D4" stopOpacity="1" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="14" fill="#090D16" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="12.5"
        stroke="#06B6D4"
        strokeOpacity="0.32"
        strokeWidth="1.5"
      />

      {/* Outer Benzene / Nanoparticle Lattice */}
      <polygon
        points="32,10 51,21 51,43 32,54 13,43 13,21"
        stroke="url(#agHexGrad)"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="#111827"
        fillOpacity="0.72"
      />

      {/* Inner Conjugated Aromatic Ring */}
      <polygon
        points="32,18 44,25 44,39 32,46 20,39 20,25"
        stroke="#10B981"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeDasharray="5 3"
        strokeLinejoin="round"
      />

      {/* Intersecting Cytometry Laser Beam */}
      <line
        x1="6"
        y1="45"
        x2="58"
        y2="19"
        stroke="url(#agLaserGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="43"
        x2="54"
        y2="21"
        stroke="#E0F2FE"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />

      {/* Lattice Vertex Nodes */}
      <circle cx="32" cy="10" r="2.3" fill="#06B6D4" />
      <circle cx="51" cy="21" r="2.3" fill="#10B981" />
      <circle cx="51" cy="43" r="2.3" fill="#06B6D4" />
      <circle cx="32" cy="54" r="2.3" fill="#10B981" />
      <circle cx="13" cy="43" r="2.3" fill="#06B6D4" />
      <circle cx="13" cy="21" r="2.3" fill="#10B981" />

      {/* Central Scattering Focal Core */}
      <circle cx="32" cy="32" r="5" fill="#06B6D4" fillOpacity="0.28" />
      <circle cx="32" cy="32" r="2.7" fill="#E0F2FE" />
    </svg>
  );
}
