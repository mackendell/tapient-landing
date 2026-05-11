"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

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
    <span className={`inline-flex items-center gap-1.5 px-[9px] py-1 rounded-md text-[11px] font-medium border border-border-subtle ${
      active ? "bg-ink text-surface-base" : "bg-surface-raised text-ink-secondary"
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
            <Eyebrow>Mobile AI agents · Private beta</Eyebrow>
            <h1 className="mt-5 mb-5 text-[clamp(40px,5.2vw,64px)] leading-[1.02] -tracking-[0.025em] font-bold">
              Turn your phone <br />into an{" "}
              <span className="text-accent">agent.</span>
            </h1>
            <p className="text-lg leading-relaxed text-ink-secondary max-w-[520px] mb-7">
              Tapient is a mobile AI agent that runs on your Android — no PC, no server, no developer setup.
              It drives your apps and the web the way you do, so it can handle the daily stuff: claim vouchers,
              chase refunds, book the flight, run the errand.
            </p>
            <div className="flex gap-3 items-center flex-wrap">
              <a href="#waitlist" className="inline-flex items-center gap-2 h-12 px-[22px] rounded-xl text-[15px] font-medium bg-accent hover:bg-accent-hover text-white no-underline border border-transparent transition-colors">
                Join waitlist →
              </a>
              <a href="#how" className="inline-flex items-center gap-2 h-12 px-[22px] rounded-xl text-[15px] font-medium bg-transparent text-ink no-underline border border-border-default hover:border-border-strong transition-all">
                See how it works
              </a>
            </div>
            <div className="flex gap-6 mt-9 text-ink-tertiary text-xs items-center flex-wrap">
              {["Android 10+", "Works across your apps", "Browses the web", "Installs what it needs"].map((m, i, arr) => (
                <span key={m} className="contents">
                  <span>{m}</span>
                  {i < arr.length - 1 && <span className="w-px h-3 bg-border-default inline-block" />}
                </span>
              ))}
            </div>
          </div>

          {/* Right — phone */}
          <div className="relative grid place-items-center p-4">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-surface-base text-[11px] font-medium tracking-[0.02em] shadow-[0_6px_16px_-6px_rgba(28,25,23,0.4)] z-[5] whitespace-nowrap animate-[tp-fadein_600ms_ease_800ms_both]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_0_3px_rgba(74,222,128,0.25)]" />
              Try it — tap a starter prompt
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
      num: "01 · Hard to set up",
      title: "Built for developers, not everyone else",
      body: "Most agent frameworks expect a terminal, Python, API keys, and patience. Regular users never get past installation — let alone to the first useful task.",
    },
    {
      icon: "M3 5h14a1.5 1.5 0 0 1 1.5 1.5V15H9l-4 4V5Z",
      iconPath2: "M19.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
      num: "02 · Tethered",
      title: "Runs on a PC you have to host",
      body: "The “efficient” agents usually live on a laptop or a server. Mobile shows up as a remote-control screen — not the device doing the work.",
    },
    {
      icon: "M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z M9 6h6 M12 18h.01",
      num: "03 · Locked in",
      title: "Only on one phone, or only inside one app",
      body: "Existing mobile agents work on a specific OEM, a single assistant surface, or inside one app's walled garden — so they can't drive the rest of your phone.",
    },
  ];
  return (
    <section id="problem" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="The gap" dotColor="var(--color-warning)"
          title={<>Mobile AI agents are either<br />too hard, too tethered, or too narrow.</>}
          subtitle="Today's agents are powerful in demos but awkward in real life. Most need a developer to set them up, a PC to host them, or a specific phone to run on — and even then, they usually can't operate across the apps that matter on your device."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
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
    { n: "01", h: "Installs like an app", b: "Download, grant access, done. No terminals, no tokens." },
    { n: "02", h: "Operates your apps", b: "Taps, types, and navigates the apps already on your phone." },
    { n: "03", h: "Browses the web", b: "Looks things up, fills forms, extracts what it needs." },
    { n: "04", h: "Installs what's missing", b: "If a task needs another app, Tapient can install it — with your OK." },
  ];
  return (
    <section id="solution" className="py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <Eyebrow>Our approach</Eyebrow>
            <h2 className="text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-bold -tracking-[0.015em] my-4">
              An agent that lives on your phone — and actually uses it.
            </h2>
            <p className="m-0 mb-4 text-base leading-relaxed text-ink-secondary max-w-[520px]">
              Tapient runs entirely on your Android phone. No PC to host, no server to rent, no developer setup, no specific device. Just install the app and start delegating.
            </p>
            <p className="m-0 text-base leading-relaxed text-ink-secondary max-w-[520px]">
              It can drive every app on your phone — from your shopping and banking apps to the browser — so it can do the small, repetitive tasks that eat your day: claim daily vouchers, check-in for points, compare prices, chase a refund.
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
    { n: "01", icon: "M3 4h7v7H3z M14 4h7v7h-7z M3 13h7v7H3z M14 13h7v7h-7z", title: "Works across your apps", body: "Tapient drives the apps you already use — messaging, maps, calendar, banking, shopping — the way a person would." },
    { n: "02", icon: "M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18", title: "Browses the web", body: "Looks up flights, checks policies, extracts the number you need. Your agent can leave the apps when the answer isn't there." },
    { n: "03", icon: "M12 3v12 M7 10l5 5 5-5 M4 17h16", title: "Installs what's missing", body: "If a task needs an app you don't have, Tapient can request and install it — always with your explicit approval." },
    { n: "04", icon: "M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z M9 6h6 M12 18h.01", title: "Built for every Android", body: "Designed for interoperability across OEMs and versions — so it works on the phone you already own, not a special device." },
  ];
  return (
    <section id="why" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="Why Tapient"
          title={<>Built to reach the people<br />AI agents keep missing.</>}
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
    <section id="how" className="py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="How it works"
          title={<>From what you say<br />to what's done.</>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-surface-base rounded-[18px] overflow-hidden border border-border-default">
          {[
            {
              n: "STEP 01", h: "Ask in plain language",
              p: "Tell Tapient what you want done — as specifically or loosely as you'd like.",
              visual: (
                <div className="bg-surface-raised rounded-xl border border-border-subtle px-3 py-2.5 flex items-center gap-2 text-xs text-ink">
                  <span>&quot;Book the cheapest direct flight to Tokyo next Friday&quot;</span>
                  <span className="inline-block w-px h-3 bg-accent animate-[blink_1.1s_steps(2,start)_infinite] align-middle" />
                </div>
              ),
            },
            {
              n: "STEP 02", h: "It plans the path",
              p: "Tapient decides which apps to open, which sites to check, and in what order — then confirms before acting.",
              visual: (
                <div className="flex flex-col gap-1.5">
                  {[
                    { label: "Check Skyscanner", done: true },
                    { label: "Compare in airline apps", done: true },
                    { label: "Book the winner", active: true },
                  ].map((item) => (
                    <div key={item.label} className="bg-surface-raised border border-border-subtle rounded-[10px] px-2.5 py-1.5 flex gap-2.5 items-center">
                      <span
                        className={`w-4 h-4 rounded-full grid place-items-center text-[9px] shrink-0 relative ${
                          item.done ? "bg-success text-white" : item.active ? "bg-accent text-white" : "bg-surface-elevated text-ink-tertiary"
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
              n: "STEP 03", h: "Operates your phone",
              p: "It taps, types, and scrolls across apps and the browser — narrating what it's doing so you can intervene anytime.",
              visual: (
                <div className="flex gap-1.5 flex-wrap">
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
                <div className="px-3 py-2.5 bg-success-soft border border-[rgba(4,120,87,0.2)] rounded-[10px] text-xs text-success font-medium flex items-center gap-2">
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 13l4 4 10-10"/></svg>
                  Booked · SQ637 · Fri 10:25
                </div>
              ),
            },
          ].map((step, i, arr) => (
            <div
              key={step.n}
              className={`reveal p-7 px-6 relative min-h-[220px] flex flex-col ${
                i < arr.length - 1 ? "lg:border-r lg:border-border-default" : ""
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
    { tag: "Cross-app operation", title: "Daily shopping voucher farming", body: "Every morning, Tapient opens Shopee, Lazada, and TikTok Shop, taps through daily check-ins, claims coins and vouchers, and reports what it got — no more missing the streak.", chips: ["Shopee", "Lazada", "Daily runs"] },
    { tag: "Live web browsing", title: "Find, fill, and extract", body: "Check a return policy, price a flight, fill a web form with what's in your calendar — without leaving the conversation.", chips: ["Chrome", "Forms", "Extract"] },
    { tag: "On-demand install", title: "Installs what a task needs", body: "Task needs Grab? OCBC? A niche tool you've never used? Tapient proposes, you approve, it installs and carries on.", chips: ["Play Store", "User approval"] },
    { tag: "On-device execution", title: "No PC, no server", body: "Tapient runs on your phone — not on a laptop you have to leave open or a cloud host you have to pay for. Your device, your session, your accounts.", chips: ["On-device", "Your session"] },
    { tag: "Supervised autonomy", title: "Confirm before it acts", body: "You see what it's about to do before anything sensitive — payments, messages, installs. Pause or take over at any step.", chips: ["Checkpoints", "Takeover"] },
    { tag: "Every Android", title: "Your phone, not a new one", body: "Built to work across OEMs and recent Android versions — not locked to one assistant, one launcher, or one flagship.", chips: ["Android 10+", "OEM-agnostic"] },
  ];
  return (
    <section id="capabilities" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="What it can do"
          title={<>One agent. Every app<br />on your phone.</>}
          subtitle="Tapient isn't built around a single integration. It operates the apps and the web the same way you do — which means the set of things it can do grows with your phone, not with our release notes."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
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
    { badge: "NOW", badgeBg: "var(--color-accent-soft)", badgeColor: "var(--color-accent)", title: "The agent", body: "One Android agent that operates your apps, browses the web, and installs what it needs to finish a task. Private beta with early users and partners." },
    { badge: "NEXT", badgeBg: "var(--color-warning-soft)", badgeColor: "var(--color-warning)", title: "Reusable skills", body: "Save any successful run as a named skill you can trigger again — for yourself, your family, or your team. The building block for everything after." },
    { badge: "LATER", badgeBg: "rgba(28,25,23,0.06)", badgeColor: "var(--color-ink-tertiary)", title: "A skill marketplace", body: "A place to discover, share, and remix skills across the community. We'll open it up once skills themselves are loved by the people using them." },
  ];
  return (
    <section id="roadmap" className="py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="Roadmap"
          title="What we're building next."
          subtitle="Our north star is a phone that can run any task. We're shipping the agent first. Then we open up the shape of it."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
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
    <section id="usecases" className="py-24 bg-surface-raised border-t border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="Who it's for" title="Built for consumers and businesses." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
              <div className="flex gap-2.5 mt-1">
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
    <section id="community" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <Eyebrow>Community</Eyebrow>
            <h2 className="text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-bold -tracking-[0.02em] my-4">
              Built with community in mind.
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary m-0 mb-4 max-w-[520px]">
              Mobile agents get better when more people can test, build, and contribute. Tapient is being developed with an ecosystem mindset — a tight feedback loop between early users, partners, and contributors.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="inline-flex items-center gap-2 h-10 px-[18px] rounded-[10px] text-sm font-medium bg-transparent text-ink no-underline border border-border-default hover:border-border-strong transition-all">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                View GitHub
              </a>
              <a href="#waitlist" className="inline-flex items-center h-10 text-sm font-medium bg-transparent text-accent no-underline">
                Early partners →
              </a>
            </div>
          </div>

          {/* Node network visual */}
          <div className="reveal relative h-[360px] rounded-[18px] border border-border-default overflow-hidden bg-surface-raised">
            <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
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
    <section id="faq" className="pt-8 pb-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <SectionHead eyebrow="FAQ" title="Frequently asked." />
        <div className="border-t border-border-default">
          {items.map((item) => (
            <details key={item.q} className="border-b border-border-default py-5">
              <summary className="list-none cursor-pointer flex justify-between items-center text-[17px] font-medium -tracking-[0.005em]">
                {item.q}
                <span className="font-light text-[22px] text-ink-tertiary ml-4 shrink-0">+</span>
              </summary>
              <p className="mt-3 mb-0 text-ink-secondary text-[15px] leading-relaxed max-w-[760px]">{item.a}</p>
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
    <section id="waitlist" className="pb-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="bg-ink text-surface-base rounded-3xl p-12 px-12 max-md:p-7 relative overflow-hidden grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(circle at 90% 10%, rgba(37,84,199,0.35), transparent 40%), radial-gradient(circle at 10% 110%, rgba(37,84,199,0.2), transparent 40%)" }}
          />
          <div className="relative z-[1]">
            <h2 className="text-[clamp(28px,3.6vw,40px)] font-bold -tracking-[0.02em] m-0 mb-4 text-surface-base leading-[1.1]">
              Help shape the future of mobile AI.
            </h2>
            <p className="text-[rgba(253,251,247,0.7)] text-base leading-relaxed m-0 mb-7">
              We're building Tapient for a world where AI is not just something you talk to — it's something that helps you act. Join us early, as a user, builder, partner, or contributor.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="#" className="inline-flex items-center h-12 px-[22px] rounded-xl text-[15px] font-medium bg-accent text-white no-underline border border-transparent">
                Join waitlist →
              </a>
              <a href="#contact" className="inline-flex items-center h-12 px-[22px] rounded-xl text-[15px] font-medium bg-transparent text-surface-base no-underline border border-[rgba(253,251,247,0.2)]">
                Contact us
              </a>
            </div>
          </div>
          <div className="relative z-[1]">
            <div className="bg-[rgba(253,251,247,0.06)] border border-[rgba(253,251,247,0.14)] rounded-2xl p-5 backdrop-blur-lg">
              <div className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[rgba(253,251,247,0.5)] mb-3">Get notified</div>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 bg-[rgba(253,251,247,0.04)] border border-[rgba(253,251,247,0.12)] rounded-[10px] px-3 py-2.5 text-sm text-[rgba(253,251,247,0.8)] outline-none placeholder:text-[rgba(253,251,247,0.35)]"
                />
                <button className="h-[42px] px-4 rounded-[10px] border border-transparent bg-accent text-white text-sm font-medium cursor-pointer shrink-0">
                  Notify me
                </button>
              </div>
              <div className="flex gap-4 mt-5 text-[rgba(253,251,247,0.45)] text-[11px]">
                <span>· Private beta</span>
                <span>· Q2 2026</span>
                <span>· Android only (for now)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────
export function Footer() {
  return (
    <footer id="contact" className="py-12 pb-16 border-t border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-8 flex justify-between items-center gap-6 flex-wrap">
        <div className="flex gap-3 items-center">
          <a href="#" className="inline-flex items-center gap-2.5 font-semibold text-[15px] text-ink no-underline">
            <span className="w-[22px] h-[22px] rounded-md bg-ink inline-grid place-items-center">
              <span className="w-[9px] h-[9px] rounded-full bg-surface-base block" />
            </span>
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
