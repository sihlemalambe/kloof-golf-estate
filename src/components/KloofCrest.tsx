import React from "react";

interface KloofCrestProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function KloofCrest({
  variant = "dark",
  compact = false,
  className = "",
}: KloofCrestProps) {
  const strokeColor = variant === "light" ? "#FBF9F4" : "#1A3A52";
  const accentGreen = variant === "light" ? "#7BA8BC" : "#21463A";
  const accentBlue = variant === "light" ? "#DCE9EE" : "#7BA8BC";
  const titleColor = variant === "light" ? "text-cream" : "text-highveld-blue";
  const subColor = variant === "light" ? "text-mist-blue-light" : "text-estate-green";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural diamond shield */}
        <path
          d="M24 3L43 13V26.5C43 35.5 34.9 42.2 24 45C13.1 42.2 5 35.5 5 26.5V13L24 3Z"
          stroke={strokeColor}
          strokeWidth="1.4"
        />
        {/* Inner kloof hills & fairway curves */}
        <path
          d="M11 29C16 22 20 20 24 22C28 24 32 19 37 22"
          stroke={accentGreen}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12.5 33.5C18 28.5 23 28.5 28.5 31C31.5 32.3 34 31.5 36.5 29.8"
          stroke={accentBlue}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Minimalist flag / peak accent */}
        <path
          d="M24 11V22"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M24 11L31.5 14L24 17"
          fill={accentBlue}
          fillOpacity={variant === "light" ? 0.9 : 0.85}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-editorial tracking-[0.22em] uppercase ${
            compact ? "text-[17px]" : "text-[20px]"
          } ${titleColor}`}
        >
          Kloof
        </span>
        <span
          className={`font-sans text-[9px] font-medium tracking-[0.28em] uppercase mt-1 ${subColor}`}
        >
          Golf Estate · Centurion
        </span>
      </div>
    </div>
  );
}
