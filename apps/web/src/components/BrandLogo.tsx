import { Link } from "react-router-dom";
import { BrandMark } from "./BrandMark";

type Props = {
  large?: boolean;
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ large, compact, className = "" }: Props) {
  const box =
    large ? "h-10 w-10 min-h-10 min-w-10" : compact ? "h-8 w-8 min-h-8 min-w-8" : "h-9 w-9 min-h-9 min-w-9";

  return (
    <Link
      to="/"
      aria-label="BlueChat home"
      className={`group inline-flex items-center gap-2.5 rounded-xl outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-lagoon-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-950 motion-safe:hover:-translate-y-px ${className}`}
    >
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ocean-900 ring-1 ring-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition duration-300 group-hover:ring-lagoon-400/35 group-hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.45)] motion-safe:group-hover:scale-[1.03] ${box}`}
      >
        <BrandMark className="h-[72%] w-[72%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
      </span>
      <span
        className={`font-display font-semibold tracking-tight transition duration-200 group-hover:text-white ${
          large ? "text-xl sm:text-2xl" : compact ? "text-base" : "text-lg"
        }`}
      >
        <span className="text-lagoon-200">Blue</span>
        <span className="text-mist-100">Chat</span>
      </span>
    </Link>
  );
}
