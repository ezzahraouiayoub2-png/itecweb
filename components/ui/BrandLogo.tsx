interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

function LogoMark({ light, size }: { light: boolean; size: "sm" | "md" | "lg" }) {
  const boxSize =
    size === "sm" ? "h-8 w-8 rounded-xl" : size === "lg" ? "h-12 w-12 rounded-2xl" : "h-10 w-10 rounded-xl";

  return (
    <span
      className={`relative inline-flex ${boxSize} items-center justify-center overflow-hidden rounded-xl border ${
        light ? "border-white/20 bg-white/10" : "border-slate-200/80 bg-slate-50"
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rocketGradient" x1="12" y1="54" x2="52" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1D4ED8" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
          <radialGradient id="glowGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 40) rotate(90) scale(20)">
            <stop stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="32" cy="40" r="20" fill="url(#glowGradient)" />
        <circle cx="32" cy="40" r="16" stroke="url(#rocketGradient)" strokeWidth="4" />
        <circle cx="32" cy="40" r="9" stroke="url(#rocketGradient)" strokeWidth="3" opacity="0.9" />

        <path
          d="M31.2 9.8C31.5 8.7 33 8.7 33.3 9.8L35.5 18.2L40.8 23.6C41.6 24.4 41 25.8 39.9 25.8H36.8L33.8 39.6C33.5 40.7 32 40.8 31.6 39.7L27.8 25.8H24.7C23.6 25.8 23 24.4 23.8 23.6L29.1 18.2L31.2 9.8Z"
          fill="url(#rocketGradient)"
        />
        <circle cx="33.4" cy="15.8" r="2.2" fill="#BAE6FD" fillOpacity="0.85" />
      </svg>
    </span>
  );
}

export default function BrandLogo({
  variant = "dark",
  size = "md",
  showTagline = false,
}: BrandLogoProps) {
  const isLight = variant === "light";
  const titleSize =
    size === "sm" ? "text-[0.95rem]" : size === "lg" ? "text-[1.28rem] md:text-[1.36rem]" : "text-[1.08rem]";
  const gapSize = size === "lg" ? "gap-3.5" : "gap-3";

  return (
    <span className={`inline-flex items-center ${gapSize}`}>
      <LogoMark light={isLight} size={size} />

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-[0.08em] ${titleSize} ${
            isLight ? "text-white drop-shadow-[0_1px_10px_rgba(15,23,42,0.42)]" : "text-slate-900"
          }`}
        >
          <span className={isLight ? "text-white/92" : "text-slate-900"}>I TEC </span>
          <span
            className={`bg-gradient-to-r bg-clip-text text-transparent ${
              isLight
                ? "from-[#7DD3FC] via-[#60A5FA] to-[#6366F1]"
                : "from-primary via-[#2563EB] to-accent"
            }`}
          >
            WEB
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${
              isLight ? "text-white/60" : "text-slate-500"
            }`}
          >
            Growth & Digital Systems
          </span>
        )}
      </span>
    </span>
  );
}
