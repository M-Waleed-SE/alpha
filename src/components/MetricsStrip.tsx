"use client";

import React, { useEffect, useRef, useState } from "react";
import { LAB_METRICS, type LabMetric } from "@/data/labData";

function parseMetricValue(raw: string): { target: number; decimals: number; suffix: string } {
  const match = raw.match(/^([\d,]+(?:\.(\d+))?)(.*)$/);
  if (!match) {
    return { target: 0, decimals: 0, suffix: raw };
  }
  const num = parseFloat(match[1].replace(/,/g, ""));
  const decimals = match[2] ? match[2].length : 0;
  const suffix = match[3] || "";
  return { target: num, decimals, suffix };
}

function AnimatedMetricCard({
  metric,
  active,
}: {
  metric: LabMetric;
  active: boolean;
}) {
  const { target, decimals, suffix } = parseMetricValue(metric.value);
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!active) return;
    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString("en-US");

  return (
    <div className="glass-card glass-card-hover rounded-xl p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-laser">
          {metric.code}
        </span>
        <span className="rounded bg-emerald-bio/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-bio/25">
          {metric.unit}
        </span>
      </div>
      <p className="mt-4 font-mono text-3xl font-bold tracking-tight text-lab-white sm:text-4xl">
        {formatted}
        <span className="text-cyan-laser">{suffix}</span>
      </p>
      <h3 className="mt-2 text-sm font-semibold text-slate-100">{metric.label}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{metric.detail}</p>
    </div>
  );
}

export function MetricsStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {LAB_METRICS.map((metric) => (
        <AnimatedMetricCard
          key={metric.id}
          metric={metric}
          active={hasAnimated}
        />
      ))}
    </div>
  );
}
