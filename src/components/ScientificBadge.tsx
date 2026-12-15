import React from "react";

type BadgeTone = "teal" | "emerald" | "slate" | "navy";

interface ScientificBadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  teal: "bg-teal-50 text-teal-800 border-teal-200",
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  navy: "bg-white/10 text-teal-200 border-white/20",
};

const dotClasses: Record<BadgeTone, string> = {
  teal: "bg-teal-600",
  emerald: "bg-emerald-600",
  slate: "bg-slate-500",
  navy: "bg-teal-400",
};

export function ScientificBadge({
  children,
  tone = "teal",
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
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <ScientificBadge tone={isDark ? "navy" : "teal"} dot>
        {eyebrow}
      </ScientificBadge>
      <h2
        className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-slate-900"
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
