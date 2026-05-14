"use client";

import Link from "next/link";
import RainbowButton from "./RainbowButton";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-glass-fill backdrop-saturate-[140%] backdrop-blur-[12px] border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="#" className="inline-flex items-center gap-2.5 font-semibold text-[17px] -tracking-[0.01em] text-ink no-underline">
          <svg width="28" height="28" viewBox="0 0 121 121" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tapient">
            <path d="M85.9286 0H34.0714C14.9782 0 -0.5 15.4782 -0.5 34.5714V86.4286C-0.5 105.522 14.9782 121 34.0714 121H85.9286C105.022 121 120.5 105.522 120.5 86.4286V34.5714C120.5 15.4782 105.022 0 85.9286 0Z" fill="#1C1917"/>
            <path d="M89.6176 60.5C89.6176 44.2401 76.5812 31.0588 60.5 31.0588C44.4188 31.0588 31.3824 44.2401 31.3824 60.5C31.3824 76.7599 44.4188 89.9412 60.5 89.9412C76.5812 89.9412 89.6176 76.7599 89.6176 60.5ZM105.5 60.5C105.5 85.629 85.3528 106 60.5 106C35.6472 106 15.5 85.629 15.5 60.5C15.5 35.371 35.6472 15 60.5 15C85.3528 15 105.5 35.371 105.5 60.5Z" fill="url(#tapient-ring)" fillOpacity="0.15"/>
            <circle cx="61" cy="60.5" r="31.5" fill="#FDFBF7"/>
            <defs>
              <radialGradient id="tapient-ring" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60.5 60.5) rotate(90) scale(48.1765 47.6471)">
                <stop offset="0.692308" stopColor="#FDFBF7"/>
                <stop offset="1" stopColor="#979693" stopOpacity="0"/>
              </radialGradient>
            </defs>
          </svg>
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
          <RainbowButton href="#waitlist">Join waitlist</RainbowButton>
        </div>
      </div>
    </nav>
  );
}
