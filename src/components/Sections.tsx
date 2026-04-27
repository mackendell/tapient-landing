"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

// Lazy-load the interactive prototype (client-side only)
const PhonePrototype = dynamic(() => import("./PhonePrototype"), { ssr: false });

// ─── Shared helpers ───────────────────────────────────────────
function Eyebrow({ children, dotColor = "var(--accent)" }: { children: React.ReactNode; dotColor?: string }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 10px",
      border: "1px solid var(--border-default)", borderRadius: 999,
      background: "var(--glass-fill)", backdropFilter: "blur(12px)",
      fontSize: 11, fontWeight: 500, color: "var(--text-secondary)", letterSpacing: "0.02em",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: dotColor, flexShrink: 0 }} />
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, eyebrowDot, title, subtitle, dotColor }: {
  eyebrow: string;
  eyebrowDot?: string;
  title: React.ReactNode;
  subtitle?: string;
  dotColor?: string;
}) {
  return (
    <div className="section-head reveal">
      <Eyebrow dotColor={dotColor}>{eyebrow}</Eyebrow>
      <h2 style={{ fontSize: "clamp(28px,3.6vw,44px)", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.02em", margin: "14px 0 14px" }}>{title}</h2>
      {subtitle && <p style={{ color: "var(--text-secondary)", fontSize: 17, lineHeight: 1.6, margin: 0, maxWidth: 600 }}>{subtitle}</p>}
    </div>
  );
}

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="card reveal" style={{
      background: "var(--surface-raised)",
      border: "1px solid var(--border-subtle)",
      borderRadius: 18, padding: 28,
      transition: "border-color .18s ease, transform .18s ease",
      ...style,
    }}>
      {children}
    </div>
  );
}

function Chip({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 9px", borderRadius: 6,
      background: active ? "var(--text-primary)" : "var(--surface-raised)",
      color: active ? "var(--surface-base)" : "var(--text-secondary)",
      fontSize: 11, fontWeight: 500, border: "1px solid var(--border-subtle)",
    }}>
      {children}
    </span>
  );
}

function SvIcon({ d, viewBox = "0 0 24 24" }: { d: string | string[]; viewBox?: string }) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg width={18} height={18} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

// ─── Scroll reveal setup ──────────────────────────────────────
export function ScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

// ─── Hero ─────────────────────────────────────────────────────
export function Hero() {
  return (
    <header id="product" style={{ padding: "72px 0 64px", overflow: "hidden", position: "relative" }}>
      {/* Background decorations */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: -1,
        backgroundImage: "radial-gradient(var(--border-default) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        maskImage: "radial-gradient(ellipse at 50% 0%, #000 40%, transparent 75%)",
        opacity: 0.6,
      }} />
      <div style={{
        position: "absolute", width: 560, height: 560, borderRadius: "50%",
        background: "radial-gradient(circle, var(--accent-soft), transparent 60%)",
        pointerEvents: "none", zIndex: -1, filter: "blur(20px)",
        top: -120, right: -180,
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }} className="hero-grid-outer">
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          {/* Left */}
          <div>
            <Eyebrow>Mobile AI agents · Private beta</Eyebrow>
            <h1 style={{
              margin: "20px 0 20px",
              fontSize: "clamp(40px,5.2vw,64px)", lineHeight: 1.02,
              letterSpacing: "-0.025em", fontWeight: 700,
            }}>
              Turn your phone <br />into an{" "}
              <span style={{ color: "var(--accent)" }}>agent.</span>
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: "var(--text-secondary)", maxWidth: 520, marginBottom: 28 }}>
              Tapient is a mobile AI agent that runs on your Android — no PC, no server, no developer setup.
              It drives your apps and the web the way you do, so it can handle the daily stuff: claim vouchers,
              chase refunds, book the flight, run the errand.
            </p>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <a href="#waitlist" style={{
                display: "inline-flex", alignItems: "center", gap: 8, height: 48, padding: "0 22px",
                borderRadius: 12, fontSize: 15, fontWeight: 500,
                background: "var(--accent)", color: "#fff", textDecoration: "none",
                border: "1px solid transparent", transition: "background .15s ease",
              }}>Join waitlist →</a>
              <a href="#how" style={{
                display: "inline-flex", alignItems: "center", gap: 8, height: 48, padding: "0 22px",
                borderRadius: 12, fontSize: 15, fontWeight: 500,
                background: "transparent", color: "var(--text-primary)", textDecoration: "none",
                border: "1px solid var(--border-default)", transition: "all .15s ease",
              }}>See how it works</a>
            </div>
            <div style={{ display: "flex", gap: 24, marginTop: 36, color: "var(--text-tertiary)", fontSize: 12, alignItems: "center", flexWrap: "wrap" }}>
              {["Android 10+", "Works across your apps", "Browses the web", "Installs what it needs"].map((m, i, arr) => (
                <span key={m} style={{ display: "contents" }}>
                  <span>{m}</span>
                  {i < arr.length - 1 && <span style={{ width: 1, height: 12, background: "var(--border-default)", display: "inline-block" }} />}
                </span>
              ))}
            </div>
          </div>

          {/* Right — phone */}
          <div style={{ position: "relative", display: "grid", placeItems: "center", padding: 16 }}>
            <div style={{
              position: "absolute", top: -4, left: "50%", transform: "translateX(-50%)",
              display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px",
              borderRadius: 999, background: "var(--text-primary)", color: "var(--surface-base)",
              fontSize: 11, fontWeight: 500, letterSpacing: "0.02em",
              boxShadow: "0 6px 16px -6px rgba(28,25,23,0.4)",
              zIndex: 5, whiteSpace: "nowrap",
              animation: "tp-fadein 600ms ease 800ms both",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80", boxShadow: "0 0 0 3px rgba(74,222,128,0.25)" }} />
              Try it — tap a starter prompt
            </div>
            <PhonePrototype />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) { .hero-grid { grid-template-columns: 1fr !important; gap: 56px !important; } }
        @media (max-width: 640px) { .hero-grid-outer { padding: 0 20px !important; } }
      `}</style>
    </header>
  );
}

// ─── Problem ──────────────────────────────────────────────────
export function Problem() {
  const problems = [
    {
      icon: "M8 16H6a4 4 0 0 1 0-8h.5 M16 8h2a4 4 0 0 1 0 8H17 M8 12h8",
      num: "01 · Hard to set up",
      title: "Built for developers, not everyone else",
      body: "Most agent frameworks expect a terminal, Python, API keys, and patience. Regular users never get past installation — let alone to the first useful task.",
    },
    {
      icon: "M3 5h14a1.5 1.5 0 0 1 1.5 1.5V15H9l-4 4V5Z",
      iconPath2: "M19.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
      num: "02 · Tethered",
      title: "Runs on a PC you have to host",
      body: "The \u201cefficient\u201d agents usually live on a laptop or a server. Mobile shows up as a remote-control screen \u2014 not the device doing the work.",
    },
    {
      icon: "M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z M9 6h6 M12 18h.01",
      num: "03 · Locked in",
      title: "Only on one phone, or only inside one app",
      body: "Existing mobile agents work on a specific OEM, a single assistant surface, or inside one app's walled garden — so they can't drive the rest of your phone.",
    },
  ];
  return (
    <section id="problem" style={{ padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="The gap" eyebrowDot="var(--warning)"
          title={<>Mobile AI agents are either<br />too hard, too tethered, or too narrow.</>}
          subtitle="Today's agents are powerful in demos but awkward in real life. Most need a developer to set them up, a PC to host them, or a specific phone to run on — and even then, they usually can't operate across the apps that matter on your device."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="problem-grid">
          {problems.map((p) => (
            <Card key={p.num}>
              <div style={{ color: "var(--warning)", fontSize: 12, fontWeight: 500, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={p.icon} />
                  {p.iconPath2 && <path d={p.iconPath2} />}
                </svg>
                <span>{p.num}</span>
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 22, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em" }}>{p.title}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--text-secondary)" }}>{p.body}</p>
            </Card>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 900px){ .problem-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Solution ────────────────────────────────────────────────
export function Solution() {
  const tiles = [
    { n: "01", h: "Installs like an app", b: "Download, grant access, done. No terminals, no tokens." },
    { n: "02", h: "Operates your apps", b: "Taps, types, and navigates the apps already on your phone." },
    { n: "03", h: "Browses the web", b: "Looks things up, fills forms, extracts what it needs." },
    { n: "04", h: "Installs what's missing", b: "If a task needs another app, Tapient can install it — with your OK." },
  ];
  return (
    <section id="solution" style={{ padding: "96px 0", background: "var(--surface-raised)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="solution-grid">
          <div>
            <Eyebrow>Our approach</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px,3.2vw,40px)", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.015em", margin: "16px 0" }}>
              An agent that lives on your phone — and actually uses it.
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: 16, lineHeight: 1.6, color: "var(--text-secondary)", maxWidth: 520 }}>
              Tapient runs entirely on your Android phone. No PC to host, no server to rent, no developer setup, no specific device. Just install the app and start delegating.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--text-secondary)", maxWidth: 520 }}>
              It can drive every app on your phone — from your shopping and banking apps to the browser — so it can do the small, repetitive tasks that eat your day: claim daily vouchers, check-in for points, compare prices, chase a refund.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {tiles.map((t) => (
              <div key={t.n} className="reveal" style={{ background: "var(--surface-base)", border: "1px solid var(--border-subtle)", borderRadius: 14, padding: 20 }}>
                <div style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)", fontSize: 11, color: "var(--text-tertiary)" }}>{t.n}</div>
                <div style={{ fontSize: 22, fontWeight: 600, marginTop: 6, letterSpacing: "-0.01em" }}>{t.h}</div>
                <div style={{ fontSize: 14, lineHeight: 1.55, color: "var(--text-secondary)", marginTop: 8 }}>{t.b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 900px){ .solution-grid { grid-template-columns: 1fr !important; gap: 32px !important; } }`}</style>
    </section>
  );
}

// ─── Why Tapient ─────────────────────────────────────────────
export function WhyTapient() {
  const features = [
    { n: "01", icon: "M3 4h7v7H3z M14 4h7v7h-7z M3 13h7v7H3z M14 13h7v7h-7z", title: "Works across your apps", body: "Tapient drives the apps you already use — messaging, maps, calendar, banking, shopping — the way a person would." },
    { n: "02", icon: "M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18", title: "Browses the web", body: "Looks up flights, checks policies, extracts the number you need. Your agent can leave the apps when the answer isn't there." },
    { n: "03", icon: "M12 3v12 M7 10l5 5 5-5 M4 17h16", title: "Installs what's missing", body: "If a task needs an app you don't have, Tapient can request and install it — always with your explicit approval." },
    { n: "04", icon: "M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z M9 6h6 M12 18h.01", title: "Built for every Android", body: "Designed for interoperability across OEMs and versions — so it works on the phone you already own, not a special device." },
  ];
  return (
    <section id="why" style={{ padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="Why Tapient"
          title={<>Built to reach the people<br />AI agents keep missing.</>}
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }} className="why-grid">
          {features.map((f) => (
            <Card key={f.n} style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative", minHeight: 220 }}>
              <span style={{ position: "absolute", top: 24, right: 24, fontSize: 10, color: "var(--text-tertiary)", fontFamily: "var(--font-mono, ui-monospace)" }}>{f.n}</span>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--surface-base)", border: "1px solid var(--border-default)", display: "grid", placeItems: "center", color: "var(--text-primary)" }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon.split(" M").map((seg, i) => <path key={i} d={i === 0 ? seg : "M" + seg} />)}
                </svg>
              </div>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" }}>{f.title}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--text-secondary)" }}>{f.body}</p>
            </Card>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px){ .why-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px){ .why-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ─── How it works ─────────────────────────────────────────────
export function HowItWorks() {
  return (
    <section id="how" style={{ padding: "96px 0", background: "var(--surface-raised)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="How it works"
          title={<>From what you say<br />to what's done.</>}
        />
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)",
          background: "var(--surface-base)", borderRadius: 18, overflow: "hidden",
          border: "1px solid var(--border-default)",
        }} className="steps-grid">
          {[
            {
              n: "STEP 01", h: "Ask in plain language",
              p: "Tell Tapient what you want done — as specifically or loosely as you'd like.",
              visual: (
                <div style={{ background: "var(--surface-raised)", borderRadius: 12, border: "1px solid var(--border-subtle)", padding: "10px 12px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-primary)" }}>
                  <span>&quot;Book the cheapest direct flight to Tokyo next Friday&quot;</span>
                  <span style={{ display: "inline-block", width: 1, height: 12, background: "var(--accent)", animation: "blink 1.1s steps(2,start) infinite", verticalAlign: "middle" }} />
                </div>
              ),
            },
            {
              n: "STEP 02", h: "It plans the path",
              p: "Tapient decides which apps to open, which sites to check, and in what order — then confirms before acting.",
              visual: (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[
                    { label: "Check Skyscanner", done: true },
                    { label: "Compare in airline apps", done: true },
                    { label: "Book the winner", active: true },
                  ].map((item) => (
                    <div key={item.label} style={{ background: "var(--surface-raised)", border: "1px solid var(--border-subtle)", borderRadius: 10, padding: "6px 10px", display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{
                        width: 16, height: 16, borderRadius: "50%", display: "grid", placeItems: "center",
                        fontSize: 9, flexShrink: 0,
                        background: item.done ? "var(--success)" : item.active ? "var(--accent)" : "var(--surface-elevated)",
                        color: (item.done || item.active) ? "#fff" : "var(--text-tertiary)",
                        position: "relative",
                      }}>
                        {item.done ? "✓" : item.active ? "" : ""}
                        {item.active && <span style={{ position: "absolute", inset: -4, borderRadius: "50%", border: "2px solid var(--accent)", animation: "ping-step 1.4s ease-out infinite", opacity: 0.5 }} />}
                      </span>
                      <span style={{ flex: 1, fontSize: 11, color: "var(--text-primary)", fontWeight: 500 }}>{item.label}</span>
                    </div>
                  ))}
                </div>
              ),
            },
            {
              n: "STEP 03", h: "Operates your phone",
              p: "It taps, types, and scrolls across apps and the browser — narrating what it's doing so you can intervene anytime.",
              visual: (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <Chip>Chrome</Chip>
                  <Chip>Skyscanner</Chip>
                  <Chip>Singapore Air</Chip>
                  <Chip active>+2 more</Chip>
                </div>
              ),
            },
            {
              n: "STEP 04", h: "Hands back the result",
              p: "You get the outcome — a confirmation, a summary, or a draft waiting for your tap — not a transcript.",
              visual: (
                <div style={{ padding: "10px 12px", background: "var(--success-soft)", border: "1px solid rgba(4,120,87,0.2)", borderRadius: 10, fontSize: 12, color: "var(--success)", fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 13l4 4 10-10"/></svg>
                  Booked · SQ637 · Fri 10:25
                </div>
              ),
            },
          ].map((step, i, arr) => (
            <div key={step.n} className="reveal" style={{
              padding: "28px 24px", borderRight: i < arr.length - 1 ? "1px solid var(--border-default)" : "none",
              position: "relative", minHeight: 220, display: "flex", flexDirection: "column",
            }}>
              <div style={{ fontFamily: "var(--font-mono, ui-monospace)", fontSize: 11, color: "var(--text-tertiary)", marginBottom: 20, letterSpacing: "0.1em" }}>{step.n}</div>
              <h4 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 600 }}>{step.h}</h4>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.55 }}>{step.p}</p>
              <div style={{ marginTop: "auto", paddingTop: 20 }}>{step.visual}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px){ .steps-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 600px){ .steps-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ─── Capabilities ─────────────────────────────────────────────
export function Capabilities() {
  const caps = [
    { tag: "Cross-app operation", title: "Daily shopping voucher farming", body: "Every morning, Tapient opens Shopee, Lazada, and TikTok Shop, taps through daily check-ins, claims coins and vouchers, and reports what it got — no more missing the streak.", chips: ["Shopee", "Lazada", "Daily runs"] },
    { tag: "Live web browsing", title: "Find, fill, and extract", body: "Check a return policy, price a flight, fill a web form with what's in your calendar — without leaving the conversation.", chips: ["Chrome", "Forms", "Extract"] },
    { tag: "On-demand install", title: "Installs what a task needs", body: "Task needs Grab? OCBC? A niche tool you've never used? Tapient proposes, you approve, it installs and carries on.", chips: ["Play Store", "User approval"] },
    { tag: "On-device execution", title: "No PC, no server", body: "Tapient runs on your phone — not on a laptop you have to leave open or a cloud host you have to pay for. Your device, your session, your accounts.", chips: ["On-device", "Your session"] },
    { tag: "Supervised autonomy", title: "Confirm before it acts", body: "You see what it's about to do before anything sensitive — payments, messages, installs. Pause or take over at any step.", chips: ["Checkpoints", "Takeover"] },
    { tag: "Every Android", title: "Your phone, not a new one", body: "Built to work across OEMs and recent Android versions — not locked to one assistant, one launcher, or one flagship.", chips: ["Android 10+", "OEM-agnostic"] },
  ];
  return (
    <section id="capabilities" style={{ padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="What it can do"
          title={<>One agent. Every app<br />on your phone.</>}
          subtitle="Tapient isn't built around a single integration. It operates the apps and the web the same way you do — which means the set of things it can do grows with your phone, not with our release notes."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="caps-grid">
          {caps.map((c) => (
            <Card key={c.title} style={{ padding: 22 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-tertiary)", marginBottom: 10 }}>{c.tag}</div>
              <div style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.01em", marginBottom: 8 }}>{c.title}</div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: "var(--text-secondary)", marginBottom: 16 }}>{c.body}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {c.chips.map((ch) => <Chip key={ch}>{ch}</Chip>)}
              </div>
            </Card>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px){ .caps-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ─── Roadmap ──────────────────────────────────────────────────
export function Roadmap() {
  const stages = [
    { badge: "NOW", badgeBg: "var(--accent-soft)", badgeColor: "var(--accent)", title: "The agent", body: "One Android agent that operates your apps, browses the web, and installs what it needs to finish a task. Private beta with early users and partners." },
    { badge: "NEXT", badgeBg: "var(--warning-soft)", badgeColor: "var(--warning)", title: "Reusable skills", body: "Save any successful run as a named skill you can trigger again — for yourself, your family, or your team. The building block for everything after." },
    { badge: "LATER", badgeBg: "rgba(28,25,23,0.06)", badgeColor: "var(--text-tertiary)", title: "A skill marketplace", body: "A place to discover, share, and remix skills across the community. We'll open it up once skills themselves are loved by the people using them." },
  ];
  return (
    <section id="roadmap" style={{ padding: "96px 0", background: "var(--surface-raised)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="Roadmap"
          title="What we're building next."
          subtitle="Our north star is a phone that can run any task. We're shipping the agent first. Then we open up the shape of it."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="roadmap-grid">
          {stages.map((s) => (
            <Card key={s.title} style={{ padding: 24 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 8px", borderRadius: 6, background: s.badgeBg, color: s.badgeColor, fontSize: 11, fontWeight: 600, letterSpacing: "0.05em", marginBottom: 14 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                {s.badge}
              </div>
              <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em", marginBottom: 10 }}>{s.title}</div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: "var(--text-secondary)" }}>{s.body}</div>
            </Card>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 900px){ .roadmap-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Use Cases ────────────────────────────────────────────────
export function UseCases() {
  return (
    <section id="usecases" style={{ padding: "96px 0", background: "var(--surface-raised)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="Who it's for" title="Built for consumers and businesses." />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="usecases-grid">
          {[
            {
              title: "For individuals", pill: "B2C",
              items: ["Delegate the errands and lookups that clog your day", "One agent that can drive every app you already use", "Web, maps, banking, messaging — all in one ask", "Stays on-device by default; you approve sensitive steps"],
              chips: ["Book a flight", "Chase a refund", "+ more"],
            },
            {
              title: "For teams & businesses", pill: "B2B",
              items: ["Automate mobile workflows on existing Android fleets", "Cross-app operations for field, retail, and ops teams", "Repeatable task flows you can audit and standardize", "No new hardware, no new agent runtime — it's the phone"],
              chips: ["Field ops", "Retail intake", "+ more"],
            },
          ].map((uc) => (
            <Card key={uc.title} style={{ padding: 32, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>{uc.title}</div>
                <span style={{ fontSize: 11, padding: "4px 8px", borderRadius: 6, background: "var(--accent-soft)", color: "var(--accent)", fontWeight: 500 }}>{uc.pill}</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {uc.items.map((item) => (
                  <li key={item} style={{ fontSize: 14, display: "flex", gap: 10, alignItems: "flex-start", color: "var(--text-secondary)" }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)", marginTop: 8, flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                {uc.chips.map((ch) => <Chip key={ch}>{ch}</Chip>)}
              </div>
            </Card>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 640px){ .usecases-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Community ────────────────────────────────────────────────
export function Community() {
  return (
    <section id="community" style={{ padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="community-grid">
          <div>
            <Eyebrow>Community</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px,3.2vw,40px)", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.02em", margin: "16px 0" }}>
              Built with community in mind.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--text-secondary)", margin: "0 0 16px", maxWidth: 520 }}>
              Mobile agents get better when more people can test, build, and contribute. Tapient is being developed with an ecosystem mindset — a tight feedback loop between early users, partners, and contributors.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8, height: 40, padding: "0 18px",
                borderRadius: 10, fontSize: 14, fontWeight: 500, background: "transparent",
                color: "var(--text-primary)", textDecoration: "none",
                border: "1px solid var(--border-default)", transition: "all .15s ease",
              }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                View GitHub
              </a>
              <a href="#waitlist" style={{ display: "inline-flex", alignItems: "center", height: 40, padding: "0", fontSize: 14, fontWeight: 500, background: "transparent", color: "var(--accent)", textDecoration: "none" }}>
                Early partners →
              </a>
            </div>
          </div>

          {/* Node network visual */}
          <div className="reveal" style={{ position: "relative", height: 360, borderRadius: 18, border: "1px solid var(--border-default)", overflow: "hidden", background: "var(--surface-raised)" }}>
            <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%" }}>
              <defs>
                <radialGradient id="g1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2554C7" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#2554C7" stopOpacity="0"/>
                </radialGradient>
              </defs>
              <circle cx="240" cy="180" r="150" fill="url(#g1)"/>
              <g>
                <circle cx="240" cy="180" r="34" fill="#1C1917"/>
                <circle cx="240" cy="180" r="6" fill="#FDFBF7"/>
                <text x="240" y="230" textAnchor="middle" fill="#1C1917" fontSize="11" fontFamily="Inter" fontWeight="600">Tapient agent</text>
              </g>
              {[
                { x1: 240, y1: 180, x2: 90, y2: 80, cx: 90, cy: 80, em: "💬", label: "Messaging", ly: 110 },
                { x1: 240, y1: 180, x2: 400, y2: 70, cx: 400, cy: 70, em: "🌐", label: "Web", ly: 100 },
                { x1: 240, y1: 180, x2: 80, y2: 280, cx: 80, cy: 280, em: "🗺", label: "Maps", ly: 310 },
                { x1: 240, y1: 180, x2: 410, y2: 290, cx: 410, cy: 290, em: "💳", label: "Banking", ly: 320 },
                { x1: 240, y1: 180, x2: 240, y2: 40, cx: 240, cy: 40, em: "📅", label: "Calendar", ly: 20 },
                { x1: 240, y1: 180, x2: 240, y2: 320, cx: 240, cy: 320, em: "🛒", label: "Shopping", ly: 350 },
              ].map((n) => (
                <g key={n.em}>
                  <line x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke="rgba(120,100,70,0.25)" strokeDasharray="3 4"/>
                  <circle cx={n.cx} cy={n.cy} r="18" fill="#FDFBF7" stroke="rgba(120,100,70,0.25)"/>
                  <text x={n.cx} y={n.cy + 3} textAnchor="middle" fontSize="11">{n.em}</text>
                  <text x={n.cx} y={n.ly} textAnchor="middle" fontSize="9" fill="rgba(28,25,23,0.6)" fontFamily="Inter">{n.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 900px){ .community-grid { grid-template-columns: 1fr !important; gap: 32px !important; } }`}</style>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────
export function FAQ() {
  const items = [
    { q: "What is Tapient?", a: "Tapient is a mobile-first AI agent for Android. It completes real-world tasks directly on your phone — operating your existing apps, browsing the web, and installing new apps when a task calls for it." },
    { q: "How is Tapient different from other AI assistants?", a: "Most assistants are chat-first and cloud-first. Tapient is action-first and device-first: the default output is a finished task on your phone — not a paragraph about how you could finish it yourself." },
    { q: "Can Tapient really operate any app on my phone?", a: "Tapient drives apps the way a person does — tapping, typing, and navigating. Because it doesn't depend on a specific API per app, the set of things it can do grows with your phone, not with our release notes." },
    { q: "Does it use the web too?", a: "Yes. When the answer isn't in an app, Tapient can open the browser, look things up, fill forms, and bring the result back — without leaving the conversation." },
    { q: "What if a task needs an app I don't have?", a: "Tapient will tell you what it needs and, with your explicit approval, install it from the Play Store and continue. You're always in the loop before anything new lands on your phone." },
    { q: "Does Tapient work across Android devices?", a: "Yes. Interoperability is a core design goal. Tapient targets common Android OEMs and recent versions, so it works on the phone you already own." },
    { q: "Is Tapient for individuals or businesses?", a: "Both. Individuals delegate everyday phone tasks. Teams standardize repeatable mobile workflows across an existing Android fleet — no new hardware, no developer setup." },
  ];
  return (
    <section id="faq" style={{ padding: "32px 0 96px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHead eyebrow="FAQ" title="Frequently asked." />
        <div style={{ borderTop: "1px solid var(--border-default)" }}>
          {items.map((item) => (
            <details key={item.q} style={{ borderBottom: "1px solid var(--border-default)", padding: "20px 0" }}>
              <summary style={{
                listStyle: "none", cursor: "pointer", display: "flex",
                justifyContent: "space-between", alignItems: "center",
                fontSize: 17, fontWeight: 500, letterSpacing: "-0.005em",
              }}>
                {item.q}
                <span style={{ fontWeight: 300, fontSize: 22, color: "var(--text-tertiary)", marginLeft: 16, flexShrink: 0 }}>+</span>
              </summary>
              <p style={{ margin: "12px 0 0", color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.6, maxWidth: 760 }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────
export function FinalCTA() {
  return (
    <section id="waitlist" style={{ padding: "0 0 96px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{
          background: "var(--text-primary)", color: "var(--surface-base)",
          borderRadius: 24, padding: "72px 48px",
          position: "relative", overflow: "hidden",
          display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 48, alignItems: "center",
        }} className="final-grid">
          <div style={{
            content: '""', position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(circle at 90% 10%, rgba(37,84,199,0.35), transparent 40%), radial-gradient(circle at 10% 110%, rgba(37,84,199,0.2), transparent 40%)",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontSize: "clamp(28px,3.6vw,40px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "var(--surface-base)", lineHeight: 1.1 }}>
              Help shape the future of mobile AI.
            </h2>
            <p style={{ color: "rgba(253,251,247,0.7)", fontSize: 16, lineHeight: 1.55, margin: "0 0 28px" }}>
              We're building Tapient for a world where AI is not just something you talk to — it's something that helps you act. Join us early, as a user, builder, partner, or contributor.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", height: 48, padding: "0 22px", borderRadius: 12,
                fontSize: 15, fontWeight: 500, background: "var(--accent)", color: "#fff",
                textDecoration: "none", border: "1px solid transparent",
              }}>Join waitlist →</a>
              <a href="#contact" style={{
                display: "inline-flex", alignItems: "center", height: 48, padding: "0 22px", borderRadius: 12,
                fontSize: 15, fontWeight: 500, background: "transparent",
                color: "var(--surface-base)", textDecoration: "none",
                border: "1px solid rgba(253,251,247,0.2)",
              }}>Contact us</a>
            </div>
          </div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ background: "rgba(253,251,247,0.06)", border: "1px solid rgba(253,251,247,0.14)", borderRadius: 16, padding: 20, backdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(253,251,247,0.5)", marginBottom: 12 }}>Get notified</div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="email"
                  placeholder="you@company.com"
                  style={{
                    flex: 1, background: "rgba(253,251,247,0.04)", border: "1px solid rgba(253,251,247,0.12)",
                    borderRadius: 10, padding: "10px 12px", fontSize: 14, color: "rgba(253,251,247,0.8)",
                    outline: "none",
                  }}
                />
                <button style={{
                  height: 42, padding: "0 16px", borderRadius: 10, border: "1px solid transparent",
                  background: "var(--accent)", color: "#fff", fontSize: 14, fontWeight: 500, cursor: "pointer",
                  flexShrink: 0,
                }}>Notify me</button>
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 20, color: "rgba(253,251,247,0.45)", fontSize: 11 }}>
                <span>· Private beta</span>
                <span>· Q2 2026</span>
                <span>· Android only (for now)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 820px){ .final-grid { grid-template-columns: 1fr !important; padding: 48px 28px !important; } }`}</style>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────
export function Footer() {
  return (
    <footer id="contact" style={{ padding: "48px 0 64px", borderTop: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 600, fontSize: 15, color: "var(--text-primary)", textDecoration: "none" }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: "var(--text-primary)", display: "inline-grid", placeItems: "center" }}>
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--surface-base)", display: "block" }} />
            </span>
            Tapient
          </a>
          <span style={{ color: "var(--text-tertiary)", fontSize: 13 }}>· Built for the next generation of mobile AI</span>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 13, alignItems: "center" }}>
          {["GitHub", "Contact", "Privacy"].map((l) => (
            <a key={l} href={l === "Contact" ? "#contact" : "#"} style={{ color: "var(--text-secondary)", textDecoration: "none" }}>{l}</a>
          ))}
          <span style={{ color: "var(--text-tertiary)", fontSize: 13 }}>· Built in Singapore</span>
        </div>
      </div>
    </footer>
  );
}
