"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import RainbowButton from "./RainbowButton";

const PhonePrototype = dynamic(() => import("./PhonePrototype"), { ssr: false });

// ─── Shared helpers ───────────────────────────────────────────
function Eyebrow({ children, dotColor = "var(--color-accent)" }: { children: React.ReactNode; dotColor?: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-2.5 py-1.5 border border-border-default rounded-full bg-glass-fill backdrop-blur-[12px] text-[11px] font-medium text-ink-secondary tracking-[0.02em]">
      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: dotColor }} />
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, title, subtitle, dotColor }: {
  eyebrow: string;
  eyebrowDot?: string;
  title: React.ReactNode;
  subtitle?: string;
  dotColor?: string;
}) {
  return (
    <div className="reveal">
      <Eyebrow dotColor={dotColor}>{eyebrow}</Eyebrow>
      <h2 className="text-[clamp(28px,3.6vw,44px)] leading-[1.1] font-bold -tracking-[0.02em] my-3.5">{title}</h2>
      {subtitle && <p className="text-ink-secondary text-[17px] leading-relaxed m-0 max-w-[600px]">{subtitle}</p>}
    </div>
  );
}

function Card({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`reveal bg-surface-raised border border-border-subtle rounded-[18px] p-7 transition-[border-color,transform] duration-[180ms] ease-in-out ${className || ""}`} style={style}>
      {children}
    </div>
  );
}

function Chip({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-[9px] py-1 rounded-md text-[11px] font-medium border border-border-subtle ${active ? "bg-ink text-surface-base" : "bg-surface-raised text-ink-secondary"
      }`}>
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

// ─── Back to top ──────────────────────────────────────────────
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-8 right-8 z-50 w-10 h-10 rounded-full bg-glass-fill backdrop-saturate-[140%] backdrop-blur-[12px] border border-border-default grid place-items-center text-ink shadow-[0_4px_16px_-4px_rgba(28,25,23,0.12)] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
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
    <header id="product" className="pt-[72px] pb-16 overflow-hidden relative">
      {/* Background decorations */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 opacity-60"
        style={{
          backgroundImage: "radial-gradient(var(--color-border-default) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at 50% 0%, #000 40%, transparent 75%)",
        }}
      />
      <div
        className="absolute w-[560px] h-[560px] rounded-full pointer-events-none -z-10 blur-[20px] -top-[120px] -right-[180px]"
        style={{ background: "radial-gradient(circle, var(--color-accent-soft), transparent 60%)" }}
      />

      <div className="max-w-[1200px] mx-auto px-8 max-sm:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-[72px] items-center">
          {/* Left */}
          <div>
            <h1 className="mt-5 mb-5 text-[clamp(40px,5.2vw,64px)] leading-[1.02] -tracking-[0.025em] font-bold">
              Native agent <br />on{" "}
              <span className="text-accent">hand</span>
            </h1>
            <p className="text-lg leading-relaxed text-ink-secondary max-w-[520px] mb-7">
              Tapient brings sentience to every tap, running natively on your mobile device with no difficult setup.
            </p>
            <div className="flex gap-3 items-center flex-wrap">
              <RainbowButton href="#waitlist">Join waitlist</RainbowButton>
            </div>
            <a href="#contact" className="inline-flex items-center h-11 px-[22px] rounded-2xl text-[15px] font-medium bg-transparent text-surface-base no-underline border border-[rgba(253,251,247,0.2)]">
              Contact us
            </a>
          </div>

          {/* Right — phone */}
          <div className="relative grid place-items-center p-4">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-surface-base text-[11px] font-medium tracking-[0.02em] shadow-[0_6px_16px_-6px_rgba(28,25,23,0.4)] z-[5] whitespace-nowrap animate-[tp-fadein_600ms_ease_800ms_both]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_0_3px_rgba(74,222,128,0.25)]" />
              Try it — tap 'Grab vouchers on Shop'
            </div>
            <PhonePrototype />
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── Problem ──────────────────────────────────────────────────
export function Problem() {
  const problems = [
    {
      icon: "M8 16H6a4 4 0 0 1 0-8h.5 M16 8h2a4 4 0 0 1 0 8H17 M8 12h8",
      num: "01 · Hard to start",
      title: "Most agents are built for developers",
      body: "They often require technical knowledge to operate. That keeps everyday users out.",
    },
    {
      icon: "M3 5h14a1.5 1.5 0 0 1 1.5 1.5V15H9l-4 4V5Z",
      iconPath2: "M19.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
      num: "02 · Not truly mobile",
      title: "Many agents still depend on a PC",
      body: "The phone becomes a remote screen, while the real agent runs somewhere else.",
    },
    {
      icon: "M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z M9 6h6 M12 18h.01",
      num: "03 · Too limited",
      title: "Most mobile assistants stay inside one app",
      body: "They cannot reliably move across apps and phone screens.",
    },
  ];
  return (
    <section id="problem" className="reveal py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="The gap" dotColor="var(--color-warning)"
          title={<>AI agents are impressive in demos.<br />But most people still can’t use them</>}
          subtitle="Today’s agents often need a desktop, technical setup, or constant maintenance. Tapient brings agents to the device people already use most: their mobile phone."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4">
          {problems.map((p) => (
            <Card key={p.num}>
              <div className="text-warning text-xs font-medium mb-3.5 flex items-center gap-2">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={p.icon} />
                  {p.iconPath2 && <path d={p.iconPath2} />}
                </svg>
                <span>{p.num}</span>
              </div>
              <h3 className="m-0 mb-2 text-[22px] leading-[1.2] font-semibold -tracking-[0.01em]">{p.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-ink-secondary">{p.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Solution ────────────────────────────────────────────────
export function Solution() {
  const tiles = [
    { n: "01", h: "Installs like an app", b: "Download, grant access, and start." },
    { n: "02", h: "Uses your apps", b: "Works across the apps already on your mobile phone." },
    { n: "03", h: "Browses the web", b: "Searches, compares, fills forms, and extracts info." },
    { n: "04", h: "Asks before sensitive actions", b: "You stay in control before messages, payments, installs, or bookings." },
  ];
  return (
    <section id="solution" className="reveal py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <Eyebrow>Our approach</Eyebrow>
            <h2 className="text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-bold -tracking-[0.015em] my-4">
              A mobile agent that lives where the work happens
            </h2>
            <p className="m-0 mb-4 text-base leading-relaxed text-ink-secondary max-w-[520px]">
              Tapient runs and uses your phone like a person would: tapping, typing, scrolling, searching, and switching between apps.
            </p>
            <p className="m-0 text-base leading-relaxed text-ink-secondary max-w-[520px]">
              No desktop. No server. No technical setup. Just install the app, give permission, and delegate small repetitive tasks.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {tiles.map((t) => (
              <div key={t.n} className="reveal bg-surface-base border border-border-subtle rounded-[14px] p-5">
                <div className="font-mono text-[11px] text-ink-tertiary">{t.n}</div>
                <div className="text-[22px] font-semibold mt-1.5 -tracking-[0.01em]">{t.h}</div>
                <div className="text-sm leading-relaxed text-ink-secondary mt-2">{t.b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Tapient ─────────────────────────────────────────────
export function WhyTapient() {
  const features = [
    { n: "01", icon: "M3 4h7v7H3z M14 4h7v7h-7z M3 13h7v7H3z M14 13h7v7h-7z", title: "Works across apps", body: "Tapient can move between shopping, maps, browser, calendar, messaging, and more." },
    { n: "02", icon: "M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18", title: "Uses the web when needed", body: "It can search, compare, read pages, and bring back useful results." },
    { n: "03", icon: "M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z M12 18h.01", title: "No special phone required", body: "Designed for interoperability, not one OEM or one assistant surface." },
    { n: "04", icon: "M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 0 1-2 2z M20 17V5a2 2 0 0 0-2-2H8 M4 9V5a2 2 0 0 1 2-2h2 M4 9a2 2 0 0 0 0 4h2a2 2 0 0 1 2 2v3", title: "Made for repeatable tasks", body: "Turn successful runs into reusable skills for yourself, your team, or the community." },
  ];
  return (
    <section id="why" className="reveal py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="Why Tapient"
          title={<>Built for the next wave of mobile AI</>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <Card key={f.n} className="!flex !flex-col !gap-3.5 relative min-h-[220px]">
              <span className="absolute top-6 right-6 text-[10px] text-ink-tertiary font-mono">{f.n}</span>
              <div className="w-9 h-9 rounded-[10px] bg-surface-base border border-border-default grid place-items-center text-ink">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon.split(" M").map((seg, i) => <path key={i} d={i === 0 ? seg : "M" + seg} />)}
                </svg>
              </div>
              <h3 className="m-0 text-lg font-semibold -tracking-[0.01em]">{f.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-ink-secondary">{f.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How it works ─────────────────────────────────────────────
export function HowItWorks() {
  return (
    <section id="how" className="reveal py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="How it works"
          title={<>Ask once<br />Tapient does the steps</>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-surface-base rounded-[18px] overflow-hidden border border-border-default">
          {[
            {
              n: "STEP 01", h: "Ask in plain language",
              p: "Tell Tapient what you want done.",
              visual: (
                <div className="bg-surface-raised rounded-xl border border-border-subtle px-3 py-2.5 flex items-center gap-2 text-xs text-ink">
                  <span>&quot;Book the cheapest direct flight to Tokyo next Friday&quot;</span>
                  <span className="inline-block w-px h-3 bg-accent animate-[blink_1.1s_steps(2,start)_infinite] align-middle" />
                </div>
              ),
            },
            {
              n: "STEP 02", h: "It plans the flow",
              p: "Tapient decides which apps or websites are needed, then shows you the plan.",
              visual: (
                <div className="flex flex-col gap-1.5">
                  {[
                    { label: "Check Skyscanner", done: true },
                    { label: "Compare in airline apps", done: true },
                    { label: "Book the winner", active: true },
                  ].map((item) => (
                    <div key={item.label} className="bg-surface-raised border border-border-subtle rounded-[10px] px-2.5 py-1.5 flex gap-2.5 items-center">
                      <span
                        className={`w-4 h-4 rounded-full grid place-items-center text-[9px] shrink-0 relative ${item.done ? "bg-success text-white" : item.active ? "bg-accent text-white" : "bg-surface-elevated text-ink-tertiary"
                          }`}
                      >
                        {item.done ? "✓" : ""}
                        {item.active && <span className="absolute -inset-1 rounded-full border-2 border-accent animate-[ping-step_1.4s_ease-out_infinite] opacity-50" />}
                      </span>
                      <span className="flex-1 text-[11px] text-ink font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              ),
            },
            {
              n: "STEP 03", h: "It operates the phone",
              p: "Tapient taps, types, scrolls, and switches apps while you can watch or stop it.",
              visual: (
                <div className="flex gap-1.5 flex-wrap">
                  <Chip>ANA</Chip>
                  <Chip>Google Flight</Chip>
                  <Chip>Skyscanner</Chip>
                  <Chip>Singapore Airline</Chip>
                  <Chip active>+2 more</Chip>
                </div>
              ),
            },
            {
              n: "STEP 04", h: "It gets back with result",
              p: "A booking, summary, completed form, claimed voucher, or task ready for approval.",
              visual: (
                <div className="px-3 py-2.5 bg-success-soft border border-[rgba(4,120,87,0.2)] rounded-[10px] text-xs text-success font-medium flex items-center gap-2">
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 13l4 4 10-10" /></svg>
                  Booked · SQ637 · Fri 10:25
                </div>
              ),
            },
          ].map((step, i, arr) => (
            <div
              key={step.n}
              className={`reveal p-7 px-6 relative min-h-[220px] flex flex-col ${i < arr.length - 1 ? "lg:border-r lg:border-border-default" : ""
                }`}
            >
              <div className="font-mono text-[11px] text-ink-tertiary mb-5 tracking-[0.1em]">{step.n}</div>
              <h4 className="m-0 mb-2 text-[17px] font-semibold">{step.h}</h4>
              <p className="m-0 text-sm text-ink-secondary leading-relaxed">{step.p}</p>
              <div className="mt-auto pt-5">{step.visual}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Capabilities ─────────────────────────────────────────────
export function Capabilities() {
  const caps = [
    {
      tag: "Shopping & rewards",
      title: "Grab the deals before they disappear",
      body: "Tapient can open Shopee, Taobao, or Rakuten, claim daily coins, collect vouchers, check flash deals, and remind you what is worth using.",
      chips: ["Shopee", "Taobao", "Rakuten"]
    },
    {
      tag: "Travel planning",
      title: "Find the best flight without 20 tabs",
      body: "Ask Tapient to compare flights, check baggage rules, read cancellation policies, and shortlist the best options before you book.",
      chips: ["Flights", "Hotels", "Policies"]
    },
    {
      tag: "Bookings & errands",
      title: "Book the things you always forget",
      body: "From badminton courts to restaurant slots, clinics, classes, or car services — Tapient can search, fill details, and stop before confirmation.",
      chips: ["Courts", "Clinics", "Restaurants"]
    },
    {
      tag: "Personal admin",
      title: "Turn messy phone tasks into one ask",
      body: "Need to check a bill, find a receipt, fill a form, or compare a renewal plan? Tapient can move between apps and websites to get it done.",
      chips: ["Bills", "Forms", "Receipts"]
    },
    {
      tag: "Supervised actions",
      title: "It acts, but you stay in control",
      body: "Before anything sensitive like payment, message sending, booking, or app install, Tapient shows you what it is about to do.",
      chips: ["Approve", "Pause", "Take over"]
    },
    {
      tag: "Business workflows",
      title: "Repeatable phone work for teams",
      body: "For businesses, Tapient can help run mobile workflows across Android devices — app testing, field operations, retail checks, and data entry.",
      chips: ["QA", "Field ops", "Retail"]
    },
  ];
  return (
    <section id="capabilities" className="reveal py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="What it can do"
          title={<>The phone tasks people <br /> actually avoid</>}
          subtitle="Tapient handles the small, repetitive mobile workflows that waste time every day — across apps, websites, and approvals."
        />
        <div className="grid mt-4 grid-cols-1 lg:grid-cols-3 gap-4">
          {caps.map((c) => (
            <Card key={c.title} style={{ padding: 22 }}>
              <div className="text-[11px] font-semibold tracking-[0.15em] uppercase text-ink-tertiary mb-2.5">{c.tag}</div>
              <div className="text-[19px] font-semibold -tracking-[0.01em] mb-2">{c.title}</div>
              <div className="text-sm leading-relaxed text-ink-secondary mb-4">{c.body}</div>
              <div className="flex gap-1.5 flex-wrap">
                {c.chips.map((ch) => <Chip key={ch}>{ch}</Chip>)}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Roadmap ──────────────────────────────────────────────────
export function Roadmap() {
  const stages = [
    { badge: "NOW", badgeBg: "var(--color-accent-soft)", badgeColor: "var(--color-accent)", title: "Native agent", body: "A fast and token-efficient phone-based agent that can operate mobile phone." },
    { badge: "NEXT", badgeBg: "var(--color-warning-soft)", badgeColor: "var(--color-warning)", title: "Reusable skills", body: "Save repeated workflows as highly accurate skills that can be shared." },
    { badge: "LATER", badgeBg: "rgba(28,25,23,0.06)", badgeColor: "var(--color-ink-tertiary)", title: "Community", body: "A community layer where users and builders can share useful skills." },
  ];
  return (
    <section id="roadmap" className="reveal py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="Roadmap"
          title="What we're building next."
          subtitle="Our north star is a phone that can run any task. We're shipping the agent first. Then we open up the shape of it."
        />
        <div className="grid grid-cols-1 pt-4 lg:grid-cols-3 gap-4">
          {stages.map((s) => (
            <Card key={s.title} style={{ padding: 24 }}>
              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-semibold tracking-[0.05em] mb-3.5" style={{ background: s.badgeBg, color: s.badgeColor }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "currentColor" }} />
                {s.badge}
              </div>
              <div className="text-xl font-semibold -tracking-[0.01em] mb-2.5">{s.title}</div>
              <div className="text-sm leading-relaxed text-ink-secondary">{s.body}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Use Cases ────────────────────────────────────────────────
export function UseCases() {
  return (
    <section id="usecases" className="reveal py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead
          eyebrow="Who it's for"
          title="Built for consumers and businesses."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              title: "For individuals",
              pill: "B2C",
              items: [
                "App daily check-in for rewards",
                "Compare flights, prices, policies, and renewal plans",
                "Fill forms, make bookings, and prepare errands",
                "Create skills and share with elderly"
              ],
              chips: ["Book court", "Product research", "Daily check-in"],
            },
            {
              title: "For teams & businesses",
              pill: "B2B",
              items: [
                "Managing business on several platforms",
                "Run app testing, retail checks, field tasks, and form reviews",
                "Standardize phone-based operations across teams",
                "Handheld CRM and message automation"
              ],
              chips: ["App testing", "CRM", "Consolidate orders"],
            },
          ].map((uc) => (
            <Card key={uc.title} className="!p-8 !flex !flex-col !gap-5">
              <div className="flex items-center justify-between">
                <div className="text-xl font-semibold -tracking-[0.01em]">{uc.title}</div>
                <span className="text-[11px] px-2 py-1 rounded-md bg-accent-soft text-accent font-medium">{uc.pill}</span>
              </div>

              <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                {uc.items.map((item) => (
                  <li key={item} className="text-sm flex gap-2.5 items-start text-ink-secondary">
                    <span className="w-[5px] h-[5px] rounded-full bg-accent mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex gap-2.5 mt-1 flex-wrap">
                {uc.chips.map((ch) => <Chip key={ch}>{ch}</Chip>)}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Community ────────────────────────────────────────────────
export function Community() {
  return (
    <section id="community" className="reveal py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <Eyebrow>Community</Eyebrow>
            <h2 className="text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-bold -tracking-[0.02em] my-4">
              Built with community in mind.
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary m-0 mb-4 max-w-[520px]">
              Tapient is being built with a community mindset. We want feedback from users, developers, researchers, and teams working on real mobile workflows.
            </p>
            <p className="text-base leading-relaxed text-ink-secondary m-0 mb-4 max-w-[520px]">
              Early contributors help shape the agent, test new skills, and build the foundation for a mobile skill ecosystem.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="inline-flex items-center gap-2 h-10 px-[18px] rounded-[10px] text-sm font-medium bg-transparent text-ink no-underline border border-border-default hover:border-border-strong transition-all">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                View GitHub
              </a>
            </div>
          </div>

          {/* Node network visual */}
          <div className="reveal relative h-[360px] rounded-[18px] border border-border-default overflow-hidden bg-surface-raised">
            <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
              <defs>
                <radialGradient id="g1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#2554C7" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#2554C7" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="tapient-center-ring" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60.5 60.5) rotate(90) scale(48.1765 47.6471)">
                  <stop offset="0.692308" stopColor="#FDFBF7" />
                  <stop offset="1" stopColor="#979693" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="240" cy="180" r="150" fill="url(#g1)" />
              {[0, 0.93, 1.87].map((delay) => (
                <circle key={delay} cx="240" cy="180" r="34" fill="none" stroke="#4F7AE3" strokeWidth="1">
                  <animate attributeName="r" from="34" to="90" dur="2.8s" begin={`${delay}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.35" to="0" dur="2.8s" begin={`${delay}s`} repeatCount="indefinite" />
                </circle>
              ))}
              {[
                { x1: 240, y1: 180, x2: 90, y2: 80, cx: 90, cy: 80, em: "💬", label: "Messaging", ly: 110 },
                { x1: 240, y1: 180, x2: 400, y2: 70, cx: 400, cy: 70, em: "🌐", label: "Web", ly: 100 },
                { x1: 240, y1: 180, x2: 80, y2: 280, cx: 80, cy: 280, em: "🗺", label: "Maps", ly: 310 },
                { x1: 240, y1: 180, x2: 410, y2: 290, cx: 410, cy: 290, em: "💳", label: "Banking", ly: 320 },
                { x1: 240, y1: 180, x2: 240, y2: 40, cx: 240, cy: 40, em: "📅", label: "Calendar", ly: 20 },
                { x1: 240, y1: 180, x2: 240, y2: 320, cx: 240, cy: 320, em: "🛒", label: "Shopping", ly: 350 },
              ].map((n) => (
                <g key={n.em}>
                  <line x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke="rgba(120,100,70,0.25)" strokeDasharray="3 4" />
                  <circle cx={n.cx} cy={n.cy} r="18" fill="#FDFBF7" stroke="rgba(120,100,70,0.25)" />
                  <text x={n.cx} y={n.cy + 3} textAnchor="middle" fontSize="11">{n.em}</text>
                  <text x={n.cx} y={n.ly} textAnchor="middle" fontSize="9" fill="rgba(28,25,23,0.6)" fontFamily="Inter">{n.label}</text>
                </g>
              ))}
              <g>
                <g transform="translate(206, 146) scale(0.5620)">
                  <path d="M85.9286 0H34.0714C14.9782 0 -0.5 15.4782 -0.5 34.5714V86.4286C-0.5 105.522 14.9782 121 34.0714 121H85.9286C105.022 121 120.5 105.522 120.5 86.4286V34.5714C120.5 15.4782 105.022 0 85.9286 0Z" fill="#1C1917" />
                  <path d="M89.6176 60.5C89.6176 44.2401 76.5812 31.0588 60.5 31.0588C44.4188 31.0588 31.3824 44.2401 31.3824 60.5C31.3824 76.7599 44.4188 89.9412 60.5 89.9412C76.5812 89.9412 89.6176 76.7599 89.6176 60.5ZM105.5 60.5C105.5 85.629 85.3528 106 60.5 106C35.6472 106 15.5 85.629 15.5 60.5C15.5 35.371 35.6472 15 60.5 15C85.3528 15 105.5 35.371 105.5 60.5Z" fill="url(#tapient-center-ring)" fillOpacity="0.15" />
                  <circle cx="61" cy="60.5" r="31.5" fill="#FDFBF7" />
                </g>
                <text x="240" y="230" textAnchor="middle" fill="#1C1917" fontSize="11" fontFamily="Inter" fontWeight="600">Tapient</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────
export function FAQ() {
  const items = [
    {
      q: "What is Tapient?",
      a: "Tapient is a mobile-first AI agent for mobile phone It completes real-world tasks directly on your phone — operating your existing apps, browsing the web, and installing new apps when a task calls for it."
    },
    {
      q: "What does Tapient mean?",
      a: "Tapient is a mix of “tap” and “sentient.” It means giving your phone the ability to understand a task and carry it out through the apps you already use."
    },
    {
      q: "How is Tapient different from other AI assistants?",
      a: "Most assistants are chat-first and cloud-first. Tapient is action-first and device-first: the default output is a finished task on your phone — not a paragraph about how you could finish it yourself."
    },
    {
      q: "Can Tapient really operate any app on my phone?",
      a: "Tapient works across many Android apps by interacting with the screen like a person would — tapping, typing, and navigating. Some apps may block screen access for security reasons, such as banking or payment apps. When that happens, Tapient pauses and hands control back to you."
    },
    {
      q: "Does it use the web too?",
      a: "Yes. When the answer isn't in an app, Tapient can open the browser, look things up, fill forms, and bring the result back — without leaving the conversation."
    },
    {
      q: "What if a task needs an app I don't have?",
      a: "Tapient will tell you what it needs and, with your explicit approval, install it from the Play Store and continue. You're always in the loop before anything new lands on your device."
    },
    {
      q: "Does Tapient work across any devices?",
      a: "Yes. Interoperability is a core design goal. We currently target common Android OEMs and recent versions, and will move on to iOS device."
    },
    {
      q: "Is Tapient for individuals or businesses?",
      a: "Both. Individuals delegate everyday phone tasks. Teams standardize repeatable mobile workflows across an existing fleet of devices — no new hardware, no developer setup."
    },
  ];
  return (
    <section id="faq" className="reveal pt-8 pb-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="FAQ" title="Frequently asked." />
        <div className="border-t border-border-default">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-border-default py-5">
              <summary className="list-none cursor-pointer flex justify-between items-center text-[17px] font-medium -tracking-[0.005em]">
                {item.q}
                <span className="font-light text-[22px] text-ink-tertiary ml-4 shrink-0">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-3 mb-0 text-ink-secondary text-[15px] leading-relaxed max-w-[760px]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Interactive grid CTA background (Sabo-style) ────────────
function InteractiveGrid() {
  const cols = 30, rows = 20, cW = 46, cH = 40;
  return (
    <div
      className="absolute inset-x-0 inset-y-[-40%] h-[180%] pointer-events-auto select-none"
      style={{ maskImage: "radial-gradient(ellipse 75% 65% at 50% 50%, black 0%, transparent 75%)" }}
    >
      <div
        className="absolute inset-0 skew-y-12"
        style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cW}px)`, gridTemplateRows: `repeat(${rows}, ${cH}px)` }}
      >
        {Array.from({ length: cols * rows }).map((_, i) => (
          <div
            key={i}
            className="border border-[rgba(253,251,247,0.04)] bg-transparent transition-[background-color] duration-100 ease-in-out [&:not(:hover)]:duration-[1400ms] hover:bg-[rgba(37,84,199,0.45)]"
          />
        ))}
      </div>
    </div>
  );
}

// ─── Final CTA ────────────────────────────────────────────────
export function FinalCTA() {
  return (
    <section id="waitlist" className="reveal pb-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="bg-ink text-surface-base rounded-3xl py-20 px-12 max-md:py-14 max-md:px-7 relative overflow-hidden flex flex-col items-center text-center gap-7">
          <InteractiveGrid />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(37,84,199,0.28), transparent 65%)" }}
          />
          <div className="relative z-[1] pointer-events-none max-w-[560px]">
            <h2 className="text-[clamp(30px,4vw,48px)] font-bold -tracking-[0.025em] m-0 mb-4 text-surface-base leading-[1.08]">
              Help shape the future of mobile AI.
            </h2>
            <p className="text-[rgba(253,251,247,0.65)] text-[17px] leading-relaxed m-0">
              We're building Tapient for a world where AI is not just something you talk to — it's something that helps you act.
            </p>
          </div>
          <div className="relative z-[1] flex gap-3 flex-wrap justify-center">
            <RainbowButton href="#" onDark>Join the beta</RainbowButton>
            <a href="#contact" className="inline-flex items-center h-11 px-[22px] rounded-2xl text-[15px] font-medium bg-transparent text-surface-base no-underline border border-[rgba(253,251,247,0.2)]">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────
export function Footer() {
  return (
    <footer id="contact" className="reveal py-12 pb-16 border-t border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8 flex justify-between items-center gap-6 flex-wrap">
        <div className="flex gap-3 items-center">
          <a href="#" className="inline-flex items-center gap-2.5 font-semibold text-[15px] text-ink no-underline">
            <svg width="22" height="22" viewBox="0 0 121 121" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M85.9286 0H34.0714C14.9782 0 -0.5 15.4782 -0.5 34.5714V86.4286C-0.5 105.522 14.9782 121 34.0714 121H85.9286C105.022 121 120.5 105.522 120.5 86.4286V34.5714C120.5 15.4782 105.022 0 85.9286 0Z" fill="#1C1917"/>
              <path d="M89.6176 60.5C89.6176 44.2401 76.5812 31.0588 60.5 31.0588C44.4188 31.0588 31.3824 44.2401 31.3824 60.5C31.3824 76.7599 44.4188 89.9412 60.5 89.9412C76.5812 89.9412 89.6176 76.7599 89.6176 60.5ZM105.5 60.5C105.5 85.629 85.3528 106 60.5 106C35.6472 106 15.5 85.629 15.5 60.5C15.5 35.371 35.6472 15 60.5 15C85.3528 15 105.5 35.371 105.5 60.5Z" fill="url(#tapient-footer-ring)" fillOpacity="0.15"/>
              <circle cx="61" cy="60.5" r="31.5" fill="#FDFBF7"/>
              <defs>
                <radialGradient id="tapient-footer-ring" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60.5 60.5) rotate(90) scale(48.1765 47.6471)">
                  <stop offset="0.692308" stopColor="#FDFBF7"/>
                  <stop offset="1" stopColor="#979693" stopOpacity="0"/>
                </radialGradient>
              </defs>
            </svg>
            Tapient
          </a>
          <span className="text-ink-tertiary text-[13px]">· Built for the next generation of mobile AI</span>
        </div>
        <div className="flex gap-5 text-[13px] items-center">
          {["GitHub", "Contact", "Privacy"].map((l) => (
            <a key={l} href={l === "Contact" ? "#contact" : "#"} className="text-ink-secondary no-underline hover:text-ink transition-colors">{l}</a>
          ))}
          <span className="text-ink-tertiary text-[13px]">· Built in Singapore</span>
        </div>
      </div>
    </footer>
  );
}
