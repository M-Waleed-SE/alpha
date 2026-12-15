import React from "react";

type BadgeTone = "cyan" | "emerald" | "slate" | "light";

interface ScientificBadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  cyan: "bg-cyan-laser/10 text-cyan-300 border-cyan-laser/30",
  emerald: "bg-emerald-bio/10 text-emerald-300 border-emerald-bio/30",
  slate: "bg-slate-800/80 text-slate-300 border-slate-700",
  light: "bg-cyan-50 text-cyan-800 border-cyan-200",
};

const dotClasses: Record<BadgeTone, string> = {
  cyan: "bg-cyan-laser",
  emerald: "bg-emerald-bio",
  slate: "bg-slate-400",
  light: "bg-cyan-600",
};

export function ScientificBadge({
  children,
  tone = "cyan",
  dot = false,
  className = "",
}: ScientificBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${toneClasses[tone]} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${dotClasses[tone]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "dark",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <ScientificBadge tone={isDark ? "cyan" : "light"} dot>
        {eyebrow}
      </ScientificBadge>
      <h2
        className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? "text-lab-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
