import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  showTagline?: boolean;
}

export default function BrandLogo({
  variant = "dark",
  size = "md",
  showTagline = false,
}: BrandLogoProps) {
  const isLight = variant === "light";
  const iconSize = size === "sm" ? 34 : 42;
  const titleSize = size === "sm" ? "text-[0.95rem]" : "text-[1.06rem]";

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`relative overflow-hidden rounded-xl border ${
          isLight
            ? "border-white/20 bg-white/10"
            : "border-slate-200/80 bg-white"
        }`}
        style={{ width: iconSize, height: iconSize }}
        aria-hidden="true"
      >
        <Image
          src="/logo-mark.png"
          alt=""
          width={420}
          height={420}
          className="h-full w-full object-contain p-1"
          priority={size === "md"}
        />
      </div>

      <div className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-[0.08em] ${titleSize} ${
            isLight ? "text-white" : "text-ink"
          }`}
        >
          I TEC <span className="text-primary">WEB</span>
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
      </div>
    </div>
  );
}
