import { Link } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { HeroParrotArt } from "../components/HeroParrotArt";
import { LANDING_GALLERY } from "../lib/brandImages";

function IconChat() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  );
}

function IconZap() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

function IconLock() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  );
}

const features = [
  {
    icon: IconChat,
    title: "Direct messaging",
    body: "Start focused one-to-one conversations by username. Threads stay readable and easy to follow.",
  },
  {
    icon: IconZap,
    title: "Real-time delivery",
    body: "Built on a live connection so messages appear instantly—no manual refresh.",
  },
  {
    icon: IconUser,
    title: "Professional profiles",
    body: "Display name, bio, and photo URL help others recognize you at a glance.",
  },
  {
    icon: IconLock,
    title: "Session control",
    body: "Sign in securely, update your profile when you need to, and sign out from any session.",
  },
] as const;

const steps = [
  {
    n: "01",
    title: "Create an account",
    body: "Register with email, username, and password. Your credentials stay private to you.",
  },
  {
    n: "02",
    title: "Find people",
    body: "Search by username to open a direct chat—straightforward discovery without clutter.",
  },
  {
    n: "03",
    title: "Chat in real time",
    body: "Send messages and see them sync live across devices while you stay signed in.",
  },
] as const;

export function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ocean-950 text-white motion-safe:animate-page-in">
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-wave-600/12 blur-[100px]" />
        <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-lagoon-500/10 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-ocean-700/30 blur-[80px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-ocean-950/80 backdrop-blur-xl motion-safe:transition-shadow motion-safe:duration-300">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <BrandLogo large />
          <nav className="flex items-center gap-1 sm:gap-2 motion-safe:animate-slide-in-right">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-mist-200 transition duration-200 hover:bg-white/[0.08] hover:text-white"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-gradient-to-r from-wave-500 to-lagoon-500 px-5 py-2.5 text-sm font-semibold text-ocean-950 shadow-glow transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative z-10 border-b border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:gap-16 sm:px-8 sm:py-20 lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="order-2 text-center lg:order-1 lg:text-right">
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-lagoon-300">
              Real-time messaging
            </p>
            <h1 className="mt-5 animate-fade-up font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.1rem] text-balance [animation-delay:60ms]">
              <span className="block sm:inline">Clear conversations for</span>{" "}
              <span className="mt-2 block font-semibold tracking-tight text-sky-100 sm:mt-0 sm:inline [text-shadow:0_2px_16px_rgba(0,0,0,0.9),0_0_1px_rgba(0,0,0,1)]">
                teams and friends
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-mist-200 lg:mx-0 lg:ml-auto [animation-delay:120ms]">
              BlueChat keeps messaging simple: fast delivery, thoughtful layout, and profiles you can
              tailor—without feeds, noise, or distraction.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-end">
              <Link
                to="/register"
                className="animate-fade-up inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-wave-500 to-lagoon-500 px-8 py-3 text-sm font-semibold text-ocean-950 shadow-glow transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 [animation-delay:180ms]"
              >
                Create account
              </Link>
              <Link
                to="/login"
                className="animate-fade-up inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/18 bg-white/[0.06] px-8 py-3 text-sm font-semibold text-mist-100 transition duration-200 hover:border-white/28 hover:bg-white/[0.1] [animation-delay:220ms]"
              >
                Sign in
              </Link>
            </div>
            <div className="mx-auto mt-12 flex max-w-lg flex-wrap justify-center gap-6 border-t border-white/[0.08] pt-10 text-center lg:mx-0 lg:ml-auto lg:justify-end lg:text-right [animation-delay:260ms]">
              <div className="animate-fade-up motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform">
                <p className="font-display text-2xl font-semibold text-white">Live</p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-mist-400">
                  WebSocket sync
                </p>
              </div>
              <div className="animate-fade-up [animation-delay:40ms] motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform">
                <p className="font-display text-2xl font-semibold text-white">Direct</p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-mist-400">
                  One-to-one chats
                </p>
              </div>
              <div className="animate-fade-up [animation-delay:80ms] motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform">
                <p className="font-display text-2xl font-semibold text-white">Focused</p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-mist-400">
                  No algorithmic feed
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="w-full max-w-lg animate-fade-up lg:max-w-none [animation-delay:100ms]">
              <HeroParrotArt tall className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-b border-white/[0.06] py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl motion-safe:animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lagoon-300">Product</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for reliability and clarity
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-mist-200">
              Everything you need for day-to-day coordination—nothing you don’t.
            </p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {features.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                style={{ animationDelay: `${80 + i * 70}ms` }}
                className="group motion-safe:animate-fade-up rounded-2xl border border-white/[0.08] bg-ocean-900/35 p-6 transition duration-300 hover:border-lagoon-500/25 hover:bg-ocean-850/45 hover:shadow-panel motion-safe:hover:-translate-y-0.5 md:p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lagoon-500/10 text-lagoon-200 ring-1 ring-lagoon-400/20 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105">
                  <Icon />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-mist-300">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-b border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center motion-safe:animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lagoon-300">Gallery</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              A brighter kind of inbox
            </h2>
            <p className="mt-4 text-mist-300">
              A visual snapshot of the energy behind BlueChat—warm, open, and ready when you are.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {LANDING_GALLERY.map((src, i) => (
              <div
                key={src}
                style={{ animationDelay: `${i * 60}ms` }}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/[0.1] bg-ocean-900 ring-1 ring-white/[0.04] motion-safe:animate-fade-up transition duration-300 hover:border-white/[0.18] motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg"
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-950/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-b border-white/[0.06] py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-white motion-safe:animate-fade-up sm:text-4xl">
            How it works
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => (
              <div
                key={s.n}
                style={{ animationDelay: `${100 + i * 90}ms` }}
                className="motion-safe:animate-fade-up rounded-2xl border border-white/[0.08] bg-ocean-900/30 p-8 text-center transition duration-300 hover:border-white/[0.12] hover:bg-ocean-900/45 motion-safe:hover:-translate-y-0.5"
              >
                <span className="font-display text-sm font-bold tabular-nums text-lagoon-300">{s.n}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-ocean-800/80 via-ocean-900 to-ocean-950 px-8 py-14 text-center shadow-panel motion-safe:animate-scale-in sm:px-12 sm:py-16 md:px-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-lagoon-500/15 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-wave-600/10 blur-3xl"
              aria-hidden
            />
            <h2 className="relative font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
              Start with BlueChat today
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-mist-200">
              Open a free account, connect by username, and keep every conversation in one calm place.
            </p>
            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-wave-500 to-lagoon-500 px-10 py-3 text-sm font-semibold text-ocean-950 shadow-glow transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5"
              >
                Create account
              </Link>
              <Link
                to="/login"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/22 px-10 py-3 text-sm font-semibold text-mist-100 transition duration-200 hover:bg-white/[0.08]"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.08] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-sm text-mist-400 sm:flex-row sm:px-8">
          <BrandLogo />
          <div className="flex flex-wrap items-center justify-center gap-8 font-medium">
            <Link to="/login" className="transition hover:text-white">
              Sign in
            </Link>
            <Link to="/register" className="transition hover:text-white">
              Register
            </Link>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} BlueChat</p>
        </div>
      </footer>
    </div>
  );
}
