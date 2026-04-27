"use client";

import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(253, 251, 247, 0.78)",
        backdropFilter: "saturate(140%) blur(12px)",
        WebkitBackdropFilter: "saturate(140%) blur(12px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
        }}
      >
        {/* Logo */}
        <Link href="#" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 600, fontSize: 17, letterSpacing: "-0.01em", color: "var(--text-primary)", textDecoration: "none" }}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "var(--text-primary)",
              display: "inline-grid",
              placeItems: "center",
              position: "relative",
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "var(--surface-base)",
                boxShadow: "0 0 0 3px rgba(253,251,247,0.15)",
                display: "block",
              }}
            />
            <span
              style={{
                content: '""',
                position: "absolute",
                inset: -5,
                borderRadius: "50%",
                border: "1px solid var(--accent)",
                opacity: 0.25,
                animation: "ping-logo 2.8s ease-out infinite",
              }}
            />
          </span>
          <span>Tapient</span>
        </Link>

        {/* Desktop nav links */}
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            gap: 28,
          }}
          className="nav-links"
        >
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
                style={{
                  fontSize: 14,
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTAs */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Link
            href="#community"
            style={{ fontSize: 14, color: "var(--text-secondary)", textDecoration: "none", fontWeight: 500 }}
            className="hide-sm"
          >
            GitHub
          </Link>
          <Link
            href="#waitlist"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              height: 40,
              padding: "0 18px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 500,
              background: "var(--accent)",
              color: "#fff",
              textDecoration: "none",
              border: "1px solid transparent",
              transition: "background .15s ease",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
          >
            Join waitlist
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) { .nav-links { display: none !important; } }
        @media (max-width: 640px) { .hide-sm { display: none !important; } }
      `}</style>
    </nav>
  );
}
