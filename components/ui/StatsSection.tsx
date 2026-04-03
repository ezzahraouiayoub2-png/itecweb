"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel?: string;
}

const stats: Stat[] = [
  { value: 50, suffix: "+", label: "Projets livrés", sublabel: "Sites, SaaS, CRM & marketing" },
  { value: 4, suffix: "", label: "Pays d'intervention", sublabel: "Maroc · France · Belgique · USA" },
  { value: 98, suffix: "%", label: "Clients satisfaits", sublabel: "Qualité et résultats mesurables" },
  { value: 10, suffix: "", label: "ans d'expertise", sublabel: "Depuis 2016" },
];

function useCountUp(target: number, duration = 2200, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatItem({ stat, start, isLast }: { stat: Stat; start: boolean; isLast: boolean }) {
  const count = useCountUp(stat.value, 2200, start);
  return (
    <div className={`text-center py-6 ${!isLast ? "border-r border-white/[0.07]" : ""}`}>
      <p className="text-4xl md:text-5xl font-heading font-black text-white mb-2 tabular-nums" aria-live="polite">
        {stat.prefix && <span className="text-primary">{stat.prefix}</span>}
        {count}
        {stat.suffix && <span className="text-primary">{stat.suffix}</span>}
      </p>
      <p className="font-semibold text-white/90 text-sm mb-1">{stat.label}</p>
      {stat.sublabel && (
        <p className="text-slate-500 text-[0.65rem] uppercase tracking-[0.3em]">{stat.sublabel}</p>
      )}
    </div>
  );
}

export default function StatsSection() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] border-y border-white/[0.06] py-16 md:py-20" aria-label="Nos résultats clés">
      <div
        className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:26px_26px]"
        aria-hidden="true"
      />
      <div className="container-max">
        <div className="relative grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} start={started} isLast={i === stats.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
