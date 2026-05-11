"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-glass-fill backdrop-saturate-[140%] backdrop-blur-[12px] border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="#" className="inline-flex items-center gap-2.5 font-semibold text-[17px] -tracking-[0.01em] text-ink no-underline">
          <span className="w-7 h-7 rounded-lg bg-ink inline-grid place-items-center relative">
            <span className="w-[11px] h-[11px] rounded-full bg-surface-base shadow-[0_0_0_3px_rgba(253,251,247,0.15)] block" />
            <span className="absolute -inset-[5px] rounded-full border border-accent opacity-25 animate-[ping-logo_2.8s_ease-out_infinite]" />
          </span>
          <span>Tapient</span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex list-none m-0 p-0 gap-7">
          {[
            ["Product", "#product"],
            ["How it works", "#how"],
            ["Use cases", "#usecases"],
            ["Roadmap", "#roadmap"],
            ["Community", "#community"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="text-sm text-ink-secondary hover:text-ink no-underline font-medium transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href="#community"
            className="hidden sm:inline text-sm text-ink-secondary no-underline font-medium"
          >
            GitHub
          </Link>
          <Link
            href="#waitlist"
            className="inline-flex items-center gap-2 h-10 px-[18px] rounded-[10px] text-sm font-medium bg-accent hover:bg-accent-hover text-white no-underline border border-transparent transition-colors whitespace-nowrap"
          >
            Join waitlist
          </Link>
        </div>
      </div>
    </nav>
  );
}
