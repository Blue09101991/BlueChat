import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BrandMark } from "./BrandMark";
import { BRAND_AUTH_IMAGE } from "../lib/brandImages";

type Props = {
  children: ReactNode;
  title: string;
  subtitle: string;
};

export function AuthShell({ children, title, subtitle }: Props) {
  return (
    <div className="relative min-h-screen motion-safe:animate-page-in lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div className="relative hidden min-h-screen overflow-hidden lg:block">
        <img
          src={BRAND_AUTH_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[18%_28%] lg:object-[12%_center]"
          decoding="async"
        />
        {/* Darken toward the right so copy sits on a readable scrim, away from the busiest part of the art */}
        <div
          className="absolute inset-0 bg-gradient-to-l from-ocean-950 from-[32%] via-ocean-950/88 via-[48%] to-ocean-950/25 to-[100%]"
          aria-hidden
        />
        <div className="absolute inset-y-0 right-0 w-[min(100%,520px)] bg-gradient-to-l from-ocean-950/95 via-ocean-950/55 to-transparent" aria-hidden />

        <div className="relative z-10 flex h-full min-h-screen flex-col items-end px-10 py-12 xl:px-16">
          <Link
            to="/"
            className="self-end font-display text-sm font-medium text-mist-100 transition duration-200 hover:text-white"
          >
            ← Home
          </Link>

          <div className="flex flex-1 flex-col justify-center py-10">
            <div className="ml-auto max-w-lg text-right">
              <p className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white [text-shadow:0_4px_28px_rgba(0,0,0,0.85)] md:text-4xl">
                Stay close to the people who matter.
              </p>
              <p className="mt-5 text-base leading-relaxed text-mist-100 [text-shadow:0_2px_16px_rgba(0,0,0,0.75)]">
                Real-time messaging with a clear, modern experience—built for focused conversations.
              </p>
            </div>
          </div>

          <p className="self-end font-display text-sm font-semibold tracking-[0.12em] text-sky-100">
            BlueChat
          </p>
        </div>
      </div>

      <div className="relative flex min-h-screen flex-col justify-center bg-ocean-950 lg:bg-ocean-950">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/12 to-transparent lg:block"
          aria-hidden
        />
        <div className="relative h-48 w-full shrink-0 overflow-hidden motion-safe:animate-fade-in lg:hidden">
          <img
            src={BRAND_AUTH_IMAGE}
            alt=""
            className="h-full w-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/20 via-ocean-950/75 to-ocean-950" aria-hidden />
        </div>
        <div className="relative flex flex-1 flex-col justify-center px-4 py-10 sm:px-8 lg:py-12 lg:pl-10 lg:pr-12 xl:pl-14 xl:pr-16">
          <Link
            to="/"
            className="mb-6 font-display text-sm font-medium text-mist-300 transition duration-200 hover:text-white lg:hidden"
          >
            ← Home
          </Link>

          <div className="relative mx-auto w-full max-w-[440px] motion-safe:animate-scale-in">
            <div
              className="pointer-events-none absolute -inset-px rounded-[1.35rem] bg-gradient-to-b from-lagoon-400/30 via-lagoon-500/10 to-wave-600/15 opacity-90 blur-md"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-[1.25rem] border border-white/[0.14] bg-ocean-950/75 px-8 pb-10 pt-9 shadow-[0_32px_100px_-28px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:px-10 sm:pt-10 ring-1 ring-inset ring-white/[0.06]">
              <div
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent"
                aria-hidden
              />
              <div className="mb-7 flex justify-center">
                <div className="rounded-2xl bg-ocean-900/90 p-3 ring-1 ring-white/[0.12] shadow-[0_12px_40px_-16px_rgba(14,165,233,0.35)]">
                  <BrandMark className="h-10 w-10" />
                </div>
              </div>
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-lagoon-300">
                BlueChat
              </p>
              <h1 className="mt-3 text-center font-display text-[1.65rem] font-semibold tracking-tight text-white sm:text-3xl">
                {title}
              </h1>
              <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-mist-200">
                {subtitle}
              </p>
              <div className="mt-8">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
