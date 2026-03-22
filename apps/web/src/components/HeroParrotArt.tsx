import { useState } from "react";
import { BRAND_HERO_IMAGE } from "../lib/brandImages";

type Props = {
  className?: string;
  src?: string;
  tall?: boolean;
};

export function HeroParrotArt({ className = "", src = BRAND_HERO_IMAGE, tall = false }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <div
        className="pointer-events-none absolute -inset-[8%] rounded-[2rem] bg-gradient-to-br from-lagoon-500/12 via-wave-600/8 to-transparent blur-3xl"
        aria-hidden
      />
      <div className="relative z-[1] overflow-hidden rounded-2xl border border-white/[0.12] bg-ocean-900 shadow-panel ring-1 ring-white/[0.04] transition-shadow duration-500 md:rounded-[1.75rem] md:hover:shadow-[0_32px_80px_-24px_rgba(14,165,233,0.18)]">
        {!failed ? (
          <img
            src={src}
            alt=""
            width={1200}
            height={900}
            className={
              tall
                ? "aspect-[4/3] w-full object-cover object-[center_22%] sm:aspect-[5/4] lg:aspect-[3/4] lg:max-h-[min(78vh,820px)] lg:object-[center_20%]"
                : "aspect-[4/3] w-full object-cover object-[center_22%] sm:aspect-[5/4] sm:object-[center_18%]"
            }
            decoding="async"
            fetchPriority="high"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="flex aspect-[4/3] w-full items-center justify-center bg-ocean-900 p-8 text-center text-sm text-mist-400"
            role="img"
            aria-label="Image unavailable"
          >
            Image unavailable.
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-950/35 via-transparent to-transparent"
          aria-hidden
        />
      </div>
    </div>
  );
}
