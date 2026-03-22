import { useId } from "react";

type Props = {
  className?: string;
};

/** Vector mark: gradient tile + chat bubble — readable at any size, no raster asset. */
export function BrandMark({ className = "" }: Props) {
  const gid = useId().replace(/:/g, "");

  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={gid} x1="4" y1="2" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gid})`} />
      <path
        d="M11 12.25h18a1.75 1.75 0 011.75 1.75v8.25A1.75 1.75 0 0129 23.75h-6.05l-4.45 4.35V23.75H11a1.75 1.75 0 01-1.75-1.75V14a1.75 1.75 0 011.75-1.75z"
        fill="#020617"
        fillOpacity={0.92}
      />
      <path
        d="M15.25 16.75h9.5M15.25 20h6.75"
        stroke="#a5f3fc"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeOpacity={0.95}
      />
    </svg>
  );
}
