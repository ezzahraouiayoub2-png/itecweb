"use client";

const items = [
  "Création de site web",
  "Développement SaaS",
  "CRM sur mesure",
  "SEO & Référencement",
  "Google Ads",
  "Design graphique",
  "Marketing digital",
  "E-commerce",
  "Application mobile",
  "Identité visuelle",
  "Stratégie digitale",
  "Performance web",
];

export default function MarqueeTicker() {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div
      className="overflow-hidden bg-primary py-3 select-none"
      aria-hidden="true"
    >
      <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 text-white font-semibold text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
