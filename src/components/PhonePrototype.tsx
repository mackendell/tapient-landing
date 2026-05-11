"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─── Design tokens ───────────────────────────────────────────
const C = {
  bg:        "rgb(253,251,247)",
  bgAlt:     "rgb(246,243,237)",
  bgSoft:    "rgb(238,235,228)",
  ink:       "rgb(28,25,23)",
  ink65:     "rgba(28,25,23,0.65)",
  ink40:     "rgba(28,25,23,0.4)",
  ink08:     "rgba(28,25,23,0.08)",
  brand:     "rgb(37,84,199)",
  brandSoft: "rgba(37,84,199,0.08)",
  success:   "rgb(1,112,87)",
  white:     "rgb(255,255,255)",
  border:    "rgba(120,100,70,0.10)",
};
const FONT = `var(--font-inter, "Inter", system-ui, sans-serif)`;

// ─── Flow steps ───────────────────────────────────────────────
type Step =
  | "starter" | "thinking" | "ask_intent"
  | "perm_a11y" | "perm_a11y_done" | "perm_overlay_done" | "perm_all_done"
  | "no_app" | "install_q" | "resume" | "open_app"
  | "scrolling" | "asking_page" | "tapping" | "claiming"
  | "result" | "save_skill_q" | "skill_saved";

const STEP_IDX: Step[] = [
  "starter","thinking","ask_intent",
  "perm_a11y","perm_a11y_done","perm_overlay_done","perm_all_done",
  "no_app","install_q","resume","open_app",
  "scrolling","asking_page","tapping","claiming",
  "result","save_skill_q","skill_saved",
];
const si = (s: Step) => STEP_IDX.indexOf(s);

const SUGGESTIONS = [
  "Grab vouchers on Shop",
  "Book a trip to watch WC2026 final",
  "Cheapest ride from airport to home",
];

// ─── Small SVG icons ─────────────────────────────────────────
function IcBrain({ color = C.brand, size = 20 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9 4a3 3 0 0 0-3 3v.5A3 3 0 0 0 4 10v1a3 3 0 0 0 1 2.2V15a3 3 0 0 0 3 3h.5A2.5 2.5 0 0 0 11 20.5V4.5A.5.5 0 0 0 10.5 4H9Z" stroke={color} strokeWidth="1.6"/>
      <path d="M15 4a3 3 0 0 1 3 3v.5A3 3 0 0 1 20 10v1a3 3 0 0 1-1 2.2V15a3 3 0 0 1-3 3h-.5A2.5 2.5 0 0 1 13 20.5V4.5a.5.5 0 0 1 .5-.5H15Z" stroke={color} strokeWidth="1.6"/>
    </svg>
  );
}
function IcCheck({ color = C.success }: { color?: string }) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path d="m5 12 4.5 4.5L19 7" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IcArrowUp({ color = C.white }: { color?: string }) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path d="M12 19V5M5 12l7-7 7 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IcStop() {
  return <svg width={14} height={14} viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="rgb(220,80,80)"/></svg>;
}
function IcBulb({ color = C.brand }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8.9.9 1.5l.1.6h5l.1-.6c.1-.6.4-1.1.9-1.5A6 6 0 0 0 12 3Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  );
}
function IcHand({ color = C.brand }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-2V4a1.5 1.5 0 0 1 3 0v8m0-3V6a1.5 1.5 0 0 1 3 0v9a6 6 0 0 1-6 6h-1a5 5 0 0 1-4.6-3l-2-5A1.5 1.5 0 0 1 6.7 11l1.3 2.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IcScroll({ color = C.brand }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <rect x="8" y="3" width="8" height="14" rx="4" stroke={color} strokeWidth="1.6"/>
      <path d="M12 7v3m-3 9 3 2 3-2" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IcEye({ color = C.brand }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke={color} strokeWidth="1.6"/>
      <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.6"/>
    </svg>
  );
}
function IcMsg({ color = C.brand }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M4 5h16v11H9l-4 4V5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  );
}
function IcSparkle({ color = C.brand }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M12 3v6m0 6v6m-9-9h6m6 0h6M6 6l3 3m6 6 3 3M6 18l3-3m6-6 3-3" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}
function IcParty({ color = C.success }: { color?: string }) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path d="m4 20 5-12 7 7-12 5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M14 4v2m4 1-1.5 1.5M20 11h-2M9 8l1-1" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}
function IcMenu({ color = C.ink }: { color?: string }) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path d="M5 9h14M5 15h10" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
function IcClose({ color = C.ink }: { color?: string }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <path d="m6 6 12 12M18 6 6 18" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
function IcSave({ color = C.white }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M5 5h11l3 3v11H5V5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M8 5v5h7V5M8 19v-6h8v6" stroke={color} strokeWidth="1.6"/>
    </svg>
  );
}
function IcDownload({ color = C.white }: { color?: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IcSignal({ color = C.ink }: { color?: string }) {
  return (
    <svg width={18} height={12} viewBox="0 0 18 12">
      <rect x="0" y="8" width="3" height="4" rx="0.5" fill={color}/>
      <rect x="5" y="5" width="3" height="7" rx="0.5" fill={color}/>
      <rect x="10" y="2" width="3" height="10" rx="0.5" fill={color} opacity="0.4"/>
      <rect x="15" y="0" width="3" height="12" rx="0.5" fill={color} opacity="0.4"/>
    </svg>
  );
}

// ─── Sub-components ───────────────────────────────────────────
function StatusBar({ time = "9:41" }: { time?: string }) {
  return (
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: 54,
      padding: "20px 28px 0", display: "flex", justifyContent: "space-between",
      alignItems: "center", fontFamily: FONT, fontWeight: 700, fontSize: 15,
      color: C.ink, zIndex: 30, pointerEvents: "none",
    }}>
      <span>{time}</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <IcSignal />
      </div>
    </div>
  );
}

function ThinkingDots() {
  return (
    <div style={{ display: "inline-flex", gap: 4 }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: 3, background: C.ink40,
          display: "inline-block",
          animation: `tp-bounce 1.2s ${i * 0.15}s infinite ease-in-out`,
        }} />
      ))}
    </div>
  );
}

function StopButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label="Stop" style={{
      width: 32, height: 32, borderRadius: 16, background: "rgba(220,80,80,0.12)",
      border: "none", display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer", padding: 0, flexShrink: 0,
    }}>
      <IcStop />
    </button>
  );
}

interface PromptInputProps {
  state?: "default" | "running" | "analyze" | "open" | "scroll" | "tap";
  value?: string;
  setValue?: (v: string) => void;
  onSend?: () => void;
  onStop?: () => void;
  hint?: string;
  hintIcon?: React.ReactNode;
}

function PromptInput({ state = "default", value, setValue, onSend, onStop, hint, hintIcon }: PromptInputProps) {
  const boxStyle: React.CSSProperties = {
    background: C.white, borderRadius: 24, height: 96, padding: "14px 18px 18px",
    display: "flex", flexDirection: "column", justifyContent: "space-between",
    boxShadow: `0 1px 0 ${C.border} inset, 0 12px 40px rgba(15,23,42,0.06)`,
  };

  if (state === "default") {
    return (
      <div style={boxStyle}>
        <textarea
          value={value} onChange={(e) => setValue?.(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend?.(); } }}
          placeholder="Ask anything, or describe a task…"
          style={{
            flex: 1, border: "none", outline: "none", resize: "none",
            fontFamily: FONT, fontSize: 15, color: C.ink,
            background: "transparent", padding: 0,
          }}
        />
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button onClick={onSend} disabled={!value?.trim()} style={{
            width: 32, height: 32, borderRadius: 16,
            background: value?.trim() ? C.ink : C.ink08,
            border: "none", display: "flex", alignItems: "center", justifyContent: "center",
            cursor: value?.trim() ? "pointer" : "default", padding: 0,
          }}>
            <IcArrowUp color={value?.trim() ? C.white : C.ink40} />
          </button>
        </div>
      </div>
    );
  }

  if (state === "running") {
    return (
      <div style={boxStyle}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, color: C.ink40, fontFamily: FONT, fontSize: 15 }}>
          <ThinkingDots /> <span>Thinking…</span>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <StopButton onClick={onStop!} />
        </div>
      </div>
    );
  }

  // Inline status pill
  return (
    <div style={{
      background: "rgba(255,255,255,0.92)", borderRadius: 28, height: 56, padding: "0 8px 0 18px",
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
      boxShadow: "0 8px 32px rgba(15,23,42,0.12)", backdropFilter: "blur(20px)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
        <div style={{ flexShrink: 0 }}>{hintIcon}</div>
        <span style={{ fontFamily: FONT, fontSize: 14, color: C.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {hint}
        </span>
      </div>
      <StopButton onClick={onStop!} />
    </div>
  );
}

function UserBubble({ children, qa }: { children?: React.ReactNode; qa?: string[] }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
      <div style={{
        background: C.brand, color: C.white, borderRadius: 20, padding: "10px 16px", maxWidth: "78%",
        fontFamily: FONT, fontSize: 15, lineHeight: "22px",
        boxShadow: "0 6px 20px rgba(37,84,199,0.25)",
      }}>
        {qa ? qa.map((line, i) => <div key={i}>{line}</div>) : children}
      </div>
    </div>
  );
}

function AILine({ icon, children, muted = true }: { icon?: React.ReactNode; children: React.ReactNode; muted?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginTop: 12 }}>
      <div style={{ flexShrink: 0, marginTop: 2 }}>{icon}</div>
      <div style={{ fontFamily: FONT, fontSize: 13, lineHeight: "18px", color: muted ? C.ink40 : C.ink, fontStyle: muted ? "italic" : "normal" }}>
        {children}
      </div>
    </div>
  );
}

function AIText({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: FONT, fontSize: 15, lineHeight: "22px", color: C.ink, marginTop: 14 }}>
      {children}
    </div>
  );
}

function ResultCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ background: C.bgAlt, borderRadius: 18, padding: 16, marginTop: 14, border: `1px solid ${C.border}` }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <IcParty />
        <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 15, color: C.ink }}>{title}</div>
      </div>
      <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", fontFamily: FONT, fontSize: 14, color: C.ink }}>
            <IcCheck /> <span>{it}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ name, description }: { name: string; description: string }) {
  return (
    <div style={{ background: C.bgAlt, borderRadius: 18, padding: 16, marginTop: 14, border: `1px solid ${C.border}` }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <IcSparkle />
        <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 15, color: C.ink }}>{name}</div>
      </div>
      <div style={{ fontFamily: FONT, fontSize: 13, lineHeight: "18px", color: C.ink65, marginTop: 8 }}>{description}</div>
      <div style={{
        marginTop: 14, background: "rgb(28,30,40)", borderRadius: 14, padding: "10px 12px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)", fontSize: 13, color: C.white }}>
          grab-vouchers.skill
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {[<IcSave key="save" />, <IcDownload key="dl" />].map((ic, i) => (
            <button key={i} style={{
              width: 30, height: 30, borderRadius: 8, border: "none",
              background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center",
              justifyContent: "center", cursor: "pointer", padding: 0,
            }}>{ic}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function SaveSkillButtons({ onYes, onNo }: { onYes: () => void; onNo: () => void }) {
  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 12 }}>
      <button onClick={onNo} style={{ background: "transparent", color: C.ink, border: `1px solid ${C.border}`, borderRadius: 22, padding: "10px 18px", fontFamily: FONT, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
        No, thanks
      </button>
      <button onClick={onYes} style={{ background: C.ink, color: C.white, border: "none", borderRadius: 22, padding: "10px 18px", fontFamily: FONT, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
        Yes, save it
      </button>
    </div>
  );
}

// ─── Mock Shopping App ────────────────────────────────────────
function MockShoppingApp({
  highlight, scrollY, view, claimedCount, claimingIndex,
}: {
  highlight: string | null;
  scrollY: number;
  view: "home" | "vouchers";
  claimedCount: number;
  claimingIndex: number;
}) {
  const VOUCHERS = [
    { label: "10% off Electronics", exp: "Jul 20" },
    { label: "Free shipping coupon", exp: "Jul 15" },
    { label: "$20 off $200 · Fashion", exp: "Jul 18" },
    { label: "$15 off $100 · Groceries", exp: "Jul 22" },
    { label: "5 Bonus Coins", exp: "Jul 31" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", overflowY: "auto" }}>
      {/* App bar */}
      <div style={{ background: "#F7002B", padding: "42px 16px 12px", color: "#fff" }}>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20 }}>Shop</div>
        <div style={{ marginTop: 8, background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "rgba(255,255,255,0.8)" }}>
          Search products…
        </div>
      </div>

      {view === "home" ? (
        <div style={{ padding: 16, transform: `translateY(-${scrollY}px)`, transition: "transform 0.8s ease" }}>
          {/* Banner */}
          <div style={{ background: "#FFF0F0", borderRadius: 12, padding: 16, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 16, color: "#1C1917" }}>Daily Deals 🔥</div>
              <div style={{ fontSize: 13, color: "rgba(28,25,23,0.6)", marginTop: 4 }}>Up to 60% off today</div>
            </div>
            <div style={{ fontSize: 28 }}>🛍️</div>
          </div>

          {/* Quick access tiles */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
            {["Flash Sale", "New In", "Voucher Hub", "Top Picks"].map((tile) => (
              <div key={tile} style={{
                background: tile === "Voucher Hub" && highlight === "vouchers" ? "rgba(37,84,199,0.12)" : "#F8F3ED",
                borderRadius: 12, padding: "12px 4px", textAlign: "center",
                fontSize: 11, fontFamily: FONT, fontWeight: 500, color: "#1C1917",
                border: tile === "Voucher Hub" && highlight === "vouchers" ? "2px solid #2554C7" : "1px solid rgba(120,100,70,0.1)",
                position: "relative", transition: "all 0.3s ease", cursor: "pointer",
              }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>
                  {tile === "Flash Sale" ? "⚡" : tile === "New In" ? "✨" : tile === "Voucher Hub" ? "🎟️" : "⭐"}
                </div>
                {tile}
                {tile === "Voucher Hub" && highlight === "vouchers" && (
                  <div style={{
                    position: "absolute", inset: -4, borderRadius: 14,
                    border: "2px solid #2554C7", animation: "ping-step 1s ease-out infinite",
                    pointerEvents: "none",
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* Product grid */}
          <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 15, marginBottom: 12 }}>Featured Products</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {["Wireless Earbuds", "Running Shoes", "Skincare Set", "Smart Watch"].map((p, i) => (
              <div key={p} style={{ background: "#F8F3ED", borderRadius: 10, overflow: "hidden" }}>
                <div style={{ height: 80, background: `hsl(${i * 60},40%,88%)`, display: "grid", placeItems: "center", fontSize: 28 }}>
                  {["🎧", "👟", "💆", "⌚"][i]}
                </div>
                <div style={{ padding: 8 }}>
                  <div style={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#1C1917" }}>{p}</div>
                  <div style={{ fontFamily: FONT, fontSize: 12, color: "#F7002B", marginTop: 2 }}>$29.99</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Voucher Hub view
        <div style={{ padding: 16 }}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 18, color: "#1C1917", marginBottom: 4 }}>Voucher Hub 🎟️</div>
          <div style={{ fontSize: 13, color: "rgba(28,25,23,0.6)", marginBottom: 16 }}>
            {claimedCount} of {VOUCHERS.length} claimed
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {VOUCHERS.map((v, i) => {
              const claimed = i < claimedCount;
              const claiming = i === claimingIndex;
              return (
                <div key={i} style={{
                  background: claimed ? "rgba(1,112,87,0.06)" : claiming ? "rgba(37,84,199,0.06)" : "#F8F3ED",
                  borderRadius: 12, padding: "12px 14px",
                  border: claiming ? "1.5px solid #2554C7" : claimed ? "1.5px solid rgba(1,112,87,0.3)" : "1px solid rgba(120,100,70,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  transition: "all 0.3s ease", position: "relative",
                }}>
                  <div>
                    <div style={{ fontFamily: FONT, fontSize: 14, fontWeight: 500, color: "#1C1917" }}>{v.label}</div>
                    <div style={{ fontSize: 11, color: "rgba(28,25,23,0.5)", marginTop: 2 }}>Expires {v.exp}</div>
                  </div>
                  <div style={{
                    fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 6,
                    background: claimed ? "rgba(1,112,87,0.12)" : claiming ? "rgba(37,84,199,0.12)" : "#E4E0D8",
                    color: claimed ? "rgb(1,112,87)" : claiming ? "#2554C7" : "rgba(28,25,23,0.5)",
                  }}>
                    {claimed ? "Claimed ✓" : claiming ? "Claiming…" : "Claim"}
                  </div>
                  {claiming && (
                    <div style={{
                      position: "absolute", inset: -3, borderRadius: 14,
                      border: "2px solid #2554C7", animation: "ping-step 1s ease-out infinite",
                      pointerEvents: "none",
                    }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Pixel-style app icon ────────────────────────────────────
function PixelAppIcon({ bg, emoji, label, highlight }: { bg: string; emoji: string; label: string; highlight?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, position: "relative" }}>
      <div style={{
        width: 52, height: 52, borderRadius: 16, background: bg,
        display: "grid", placeItems: "center", fontSize: 22,
        border: highlight ? "2px solid #2554C7" : "none",
        boxShadow: highlight
          ? "0 0 16px rgba(37,84,199,0.5)"
          : "0 1px 3px rgba(0,0,0,0.15)",
        animation: highlight ? "tp-fadein 0.5s ease" : "none",
        transition: "all 0.3s ease",
      }}>
        {emoji}
      </div>
      {highlight && (
        <div style={{
          position: "absolute", top: -4, left: -4, right: -4, bottom: 12,
          borderRadius: 20, border: "2px solid #2554C7",
          animation: "ping-step 1s ease-out infinite", pointerEvents: "none",
        }} />
      )}
      <span style={{
        fontFamily: FONT, fontSize: 10, color: "#fff", textAlign: "center",
        textShadow: "0 1px 3px rgba(0,0,0,0.6)", lineHeight: 1.1,
        maxWidth: 60, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>{label}</span>
    </div>
  );
}

// ─── Google "G" logo SVG ─────────────────────────────────────
function GoogleG({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09A6.97 6.97 0 0 1 5.48 12c0-.72.13-1.43.36-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

// ─── Home Screen (Pixel-style) ──────────────────────────────
function HomeScreen({ findingApp }: { findingApp: boolean }) {
  const apps: { emoji: string; label: string; bg: string }[] = [
    { emoji: "📷", label: "Camera", bg: "#2D2D2D" },
    { emoji: "🎵", label: "YT Music", bg: "#FF0000" },
    { emoji: "📧", label: "Gmail", bg: "#FFFFFF" },
    { emoji: "🗺️", label: "Maps", bg: "#FFFFFF" },
    { emoji: "💬", label: "Messages", bg: "#1A73E8" },
    { emoji: "📰", label: "News", bg: "#FFFFFF" },
    { emoji: "🏦", label: "Pay", bg: "#FFFFFF" },
    { emoji: "🛒", label: "Shop", bg: "#FFFFFF" },
    { emoji: "⚙️", label: "Settings", bg: "#3C4043" },
    { emoji: "🎮", label: "Play", bg: "#FFFFFF" },
    { emoji: "📅", label: "Calendar", bg: "#FFFFFF" },
    { emoji: "🔍", label: "Search", bg: "#FFFFFF" },
  ];

  const dock: { emoji: string; label: string; bg: string }[] = [
    { emoji: "📞", label: "Phone", bg: "#1A73E8" },
    { emoji: "💬", label: "Messages", bg: "#1A73E8" },
    { emoji: "🌐", label: "Chrome", bg: "#FFFFFF" },
    { emoji: "📷", label: "Camera", bg: "#2D2D2D" },
    { emoji: "✉️", label: "Gmail", bg: "#FFFFFF" },
  ];

  return (
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden",
      background: "linear-gradient(170deg, #1B3A5C 0%, #2E5C8A 30%, #4A90C4 60%, #A8D4F0 100%)",
    }}>
      {/* At a Glance widget */}
      <div style={{ padding: "58px 24px 0", color: "#fff" }}>
        <div style={{
          fontFamily: FONT, fontSize: 22, fontWeight: 400, lineHeight: 1.3,
          textShadow: "0 1px 4px rgba(0,0,0,0.25)",
        }}>
          <span>Friday, Apr 25</span>
        </div>
        <div style={{
          fontFamily: FONT, fontSize: 14, opacity: 0.85, marginTop: 4,
          display: "flex", alignItems: "center", gap: 6,
          textShadow: "0 1px 4px rgba(0,0,0,0.25)",
        }}>
          <span>☀️</span>
          <span>28°</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>Singapore</span>
        </div>
      </div>

      {/* App grid */}
      <div style={{
        padding: "28px 22px 0",
        display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px 0", justifyItems: "center",
      }}>
        {apps.map((app, i) => (
          <PixelAppIcon
            key={i}
            emoji={app.emoji}
            label={app.label}
            bg={app.bg}
            highlight={findingApp && app.label === "Shop"}
          />
        ))}
      </div>

      {/* Bottom area */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        {/* Google search bar */}
        <div style={{ padding: "0 24px", marginBottom: 16 }}>
          <div style={{
            height: 50, borderRadius: 28,
            background: "rgba(32,33,36,0.65)", backdropFilter: "blur(20px)",
            display: "flex", alignItems: "center", padding: "0 14px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, display: "grid", placeItems: "center" }}>
              <GoogleG />
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="rgba(255,255,255,0.85)"/>
                <path d="M19 10v1a7 7 0 0 1-14 0v-1" stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Dock */}
        <div style={{
          padding: "10px 16px 28px",
          background: "rgba(0,0,0,0.15)",
          borderRadius: "20px 20px 0 0",
          display: "flex", justifyContent: "space-around", alignItems: "center",
        }}>
          {dock.map((app, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, background: app.bg,
                display: "grid", placeItems: "center", fontSize: 20,
                boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
              }}>
                {app.emoji}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom gesture bar */}
        <div style={{
          position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
          width: 134, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.5)",
        }} />
      </div>
    </div>
  );
}

// ─── Side Menu ────────────────────────────────────────────────
function SideMenu({ onClose, onPickSkill }: { onClose: () => void; onPickSkill: (name: string) => void }) {
  const skills = ["Shopping Assistant", "Job Application Helper", "Travel Planner"];
  const history = [
    "Grab voucher on Shop", "Apply software engineer jobs on LinkedIn",
    "Book flight ticket to US", "Book a restaurant", "Find WC2026 final ticket",
    "Ride hailing to work", "Wedding anniversary celebration", "Son's birthday",
  ];
  return (
    <>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 50, animation: "tp-fadein 200ms ease" }} />
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "82%",
        background: C.bg, zIndex: 60, padding: "60px 18px 20px",
        boxShadow: "8px 0 30px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column",
        animation: "tp-slideright 280ms ease", fontFamily: FONT, overflowY: "auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: C.ink40, letterSpacing: 1 }}>TAPIENT</div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0 }}>
            <IcClose />
          </button>
        </div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: C.ink, marginBottom: 8 }}>Skills</div>
          {skills.map((s) => (
            <button key={s} onClick={() => onPickSkill(s)} style={{
              display: "block", width: "100%", textAlign: "left",
              background: "transparent", border: "none", padding: "8px 0",
              fontFamily: FONT, fontSize: 15, color: C.ink, cursor: "pointer",
            }}>{s}</button>
          ))}
          <div style={{ fontWeight: 700, fontSize: 16, color: C.ink, marginTop: 22, marginBottom: 8 }}>History</div>
          {history.map((h) => (
            <button key={h} onClick={() => onPickSkill(h)} style={{
              display: "block", width: "100%", textAlign: "left",
              background: "transparent", border: "none", padding: "8px 0",
              fontFamily: FONT, fontSize: 15, color: C.ink, cursor: "pointer",
            }}>{h}</button>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 14, display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 18, background: C.brand, color: C.white,
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13,
          }}>JD</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: C.ink }}>TapientUser</div>
            <div style={{ fontSize: 12, color: C.ink65 }}>Pro</div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Main Tapient component ───────────────────────────────────
interface ExtState {
  scroll: number;
  highlight: string | null;
  finding: boolean;
  view: "home" | "vouchers";
  claimedCount: number;
  claimingIndex: number;
}

function Tapient() {
  const [step, setStep] = useState<number>(0);
  const [input, setInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showExternal, setShowExternal] = useState(false);
  const [extState, setExtState] = useState<ExtState>({ scroll: 0, highlight: null, finding: false, view: "home", claimedCount: 0, claimingIndex: -1 });
  const [snackbar, setSnackbar] = useState<{ title: string; message: string; actions: { label: string; primary?: boolean; onClick: () => void }[] } | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [step]);

  const resetAll = useCallback(() => {
    setInput(""); setShowExternal(false); setSnackbar(null);
    setExtState({ scroll: 0, highlight: null, finding: false, view: "home", claimedCount: 0, claimingIndex: -1 });
  }, []);

  const stopFlow = useCallback(() => {
    setShowExternal(false); setSnackbar(null); setStep(0); resetAll();
  }, [resetAll]);

  const sendPrompt = useCallback((text: string) => {
    setInput(text); setStep(1);
    setTimeout(() => setStep(2), 1100);
    setTimeout(() => setStep(si("perm_all_done")), 2400);
    setTimeout(() => setStep(si("no_app")), 4200);
  }, []);

  const handleInstall = useCallback(() => {
    setSnackbar(null);
    setStep(si("resume"));
    setTimeout(() => {
      setShowExternal(true);
      setExtState({ scroll: 0, highlight: null, finding: true, view: "home", claimedCount: 0, claimingIndex: -1 });
      setStep(si("open_app"));
    }, 1200);
    const tTap = 2600;
    setTimeout(() => {
      setExtState({ scroll: 0, highlight: "vouchers", finding: false, view: "home", claimedCount: 0, claimingIndex: -1 });
      setStep(si("tapping"));
    }, tTap);
    const tClaiming = tTap + 1100;
    setTimeout(() => {
      setExtState({ scroll: 0, highlight: null, finding: false, view: "vouchers", claimedCount: 0, claimingIndex: 0 });
      setStep(si("claiming"));
    }, tClaiming);
    const total = 5;
    const claimStart = tClaiming + 600;
    const interval = 750;
    for (let i = 0; i < total; i++) {
      const tHighlight = claimStart + i * interval;
      const tClaim = tHighlight + 380;
      if (i > 0) {
        setTimeout(() => setExtState((s) => ({ ...s, claimingIndex: i })), tHighlight);
      }
      setTimeout(() => {
        setExtState((s) => ({ ...s, claimedCount: i + 1, claimingIndex: i + 1 < total ? i + 1 : -1 }));
      }, tClaim);
    }
    const tDone = claimStart + total * interval + 700;
    setTimeout(() => {
      setShowExternal(false);
      setExtState({ scroll: 0, highlight: null, finding: false, view: "home", claimedCount: 0, claimingIndex: -1 });
      setStep(si("result"));
    }, tDone);
  }, []);

  const answerVoucherPage = useCallback(() => {
    setExtState({ scroll: 0, highlight: "vouchers", finding: false, view: "home", claimedCount: 0, claimingIndex: -1 });
    setStep(si("tapping"));

    setTimeout(() => {
      setExtState({ scroll: 0, highlight: null, finding: false, view: "vouchers", claimedCount: 0, claimingIndex: 0 });
      setStep(si("claiming"));
    }, 1100);

    const total = 5;
    const claimStart = 1100 + 600;
    const interval = 750;
    for (let i = 0; i < total; i++) {
      const tHighlight = claimStart + i * interval;
      const tClaim = tHighlight + 380;
      if (i > 0) {
        setTimeout(() => setExtState((s) => ({ ...s, claimingIndex: i })), tHighlight);
      }
      setTimeout(() => {
        setExtState((s) => ({ ...s, claimedCount: i + 1, claimingIndex: i + 1 < total ? i + 1 : -1 }));
      }, tClaim);
    }

    const tDone = claimStart + total * interval + 700;
    setTimeout(() => {
      setShowExternal(false);
      setExtState({ scroll: 0, highlight: null, finding: false, view: "home", claimedCount: 0, claimingIndex: -1 });
      setStep(si("result"));
    }, tDone);
  }, []);

  // Auto-advance step 12 (asking_page)
  useEffect(() => {
    if (step === si("asking_page")) {
      const id = setTimeout(answerVoucherPage, 1400);
      return () => clearTimeout(id);
    }
  }, [step, answerVoucherPage]);

  // Show snackbar at no_app step
  useEffect(() => {
    if (step === si("no_app")) {
      const id = setTimeout(() => {
        setSnackbar({
          title: "Tapient says",
          message: `It seems there is no app called "Shop" on your phone. How would you like to access Shop?`,
          actions: [
            { label: "Install from store", primary: true, onClick: handleInstall },
            { label: "Cancel task", onClick: stopFlow },
          ],
        });
      }, 700);
      return () => clearTimeout(id);
    }
  }, [step, handleInstall, stopFlow]);

  function renderInput() {
    if (step === 0) return <PromptInput state="default" value={input} setValue={setInput} onSend={() => input.trim() && sendPrompt(input)} />;
    if (step <= si("ask_intent")) return <PromptInput state="running" onStop={stopFlow} />;
    if ([si("perm_a11y"), si("perm_a11y_done"), si("perm_overlay_done"), si("save_skill_q")].includes(step))
      return <PromptInput state="default" value={input} setValue={setInput} onSend={() => setInput("")} />;
    if (step === si("perm_all_done")) return <PromptInput state="analyze" hint="Analyzing your phone…" hintIcon={<ThinkingDots />} onStop={stopFlow} />;
    if (step === si("no_app")) return <PromptInput state="analyze" hint="Searching for Shop…" hintIcon={<IcEye />} onStop={stopFlow} />;
    if (step === si("resume")) return <PromptInput state="analyze" hint="Looking for Shop…" hintIcon={<IcEye />} onStop={stopFlow} />;
    if (step === si("open_app")) return <PromptInput state="open" hint="Opening Shop" hintIcon={<IcHand />} onStop={stopFlow} />;
    if (step === si("asking_page")) return <PromptInput state="running" onStop={stopFlow} />;
    if (step === si("tapping")) return <PromptInput state="tap" hint='Tapping "Voucher Hub"' hintIcon={<IcHand />} onStop={stopFlow} />;
    if (step === si("claiming")) return (
      <PromptInput state="tap"
        hint={extState.claimedCount < 5 ? `Claiming voucher ${Math.min(extState.claimedCount + 1, 5)} of 5…` : "All vouchers claimed"}
        hintIcon={<IcHand />} onStop={stopFlow}
      />
    );
    if (step === si("skill_saved")) return <PromptInput state="default" value={input} setValue={setInput} onSend={() => setInput("")} />;
    return <PromptInput state="default" value={input} setValue={setInput} onSend={() => input.trim() && sendPrompt(input)} />;
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: C.bg }}>
      <StatusBar />

      {/* Menu button — hidden when external app overlay is visible */}
      {!(showExternal && step !== si("resume")) && (
        <button onClick={() => setMenuOpen(true)} aria-label="Menu" style={{
          position: "absolute", left: 20, top: 64, width: 42, height: 42, borderRadius: 21,
          background: C.white, border: `1px solid ${C.border}`, boxShadow: "0 8px 32px rgba(15,23,42,0.08)",
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0, zIndex: 25,
        }}>
          <IcMenu />
        </button>
      )}

      {/* Greeting */}
      {step === 0 && (
        <div style={{ position: "absolute", left: 20, top: 120, right: 20, display: "flex", flexDirection: "column", gap: 6 }}>
          <h1 style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, margin: 0, color: C.ink }}>Hello, John 👋</h1>
          <div style={{ fontFamily: FONT, fontSize: 15, color: C.ink65 }}>What can I do for you today?</div>
        </div>
      )}

      {/* Chat area */}
      <div
        ref={chatRef}
        style={{
          position: "absolute", inset: "120px 0 130px 0",
          overflowY: "auto", padding: "0 20px 8px", scrollBehavior: "smooth",
        }}
      >
        {/* Starter suggestions */}
        {step === 0 && (
          <div style={{ marginTop: 220, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => sendPrompt(s)} style={{
                background: C.bgSoft, border: `1px solid ${C.border}`, borderRadius: 22, padding: "10px 18px",
                fontFamily: FONT, fontSize: 14, color: C.ink, cursor: "pointer",
              }}>{s}</button>
            ))}
          </div>
        )}

        {step >= 1 && (
          <>
            <UserBubble>{input || "Grab vouchers on Shop"}</UserBubble>
            {step >= 2 && (
              <AILine icon={<IcBrain color={C.brand} size={18} />}>
                User wants to grab all vouchers from an app called Shop.
              </AILine>
            )}
            {step >= 2 && (
              <AIText>Got it — you'd like to grab all vouchers available on the app called Shop.</AIText>
            )}
            {step >= si("perm_all_done") && (
              <AIText>Let me try to grab vouchers on Shop.</AIText>
            )}
            {step >= si("asking_page") && (
              <UserBubble qa={["Q: Which is the page to claim vouchers?", "A: Voucher Hub"]} />
            )}
            {step >= si("asking_page") && step < si("tapping") && (
              <AILine icon={<IcMsg />}>Confirming the page so I can navigate.</AILine>
            )}
            {step >= si("result") && (
              <>
                <ResultCard
                  title="Claimed 5 vouchers"
                  items={[
                    "10% off Electronics — expires Jul 20",
                    "Free shipping coupon",
                    "$20 off $200 — Fashion",
                    "$15 off $100 — Groceries",
                    "5 Bonus Coins",
                  ]}
                />
                <AIText>Do you want to save this as a skill for next time?</AIText>
              </>
            )}
            {step === si("result") && (
              <SaveSkillButtons onYes={() => setStep(si("skill_saved"))} onNo={() => { setStep(0); resetAll(); }} />
            )}
            {step >= si("skill_saved") && (
              <>
                <UserBubble qa={["Q: Save as skill?", "A: Yes"]} />
                <SkillCard name="Grab Shop Vouchers" description="Grab all vouchers in the Voucher Hub of the Shop app." />
                <AIText>Saved. Tap the menu in the top-left to run it again anytime.</AIText>
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                  <button onClick={() => { setStep(0); resetAll(); }} style={{ background: C.ink, color: C.white, border: "none", borderRadius: 22, padding: "10px 18px", fontFamily: FONT, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                    Start over
                  </button>
                </div>
              </>
            )}
          </>
        )}
        <div style={{ height: 30 }} />
      </div>

      {/* External app overlay */}
      {showExternal && step !== si("resume") && (
        <div style={{ position: "absolute", inset: 0, animation: "tp-fadein 300ms ease" }}>
          {step === si("open_app")
            ? <HomeScreen findingApp />
            : <MockShoppingApp
                highlight={extState.highlight}
                scrollY={extState.scroll}
                view={extState.view}
                claimedCount={extState.claimedCount}
                claimingIndex={extState.claimingIndex}
              />
          }
        </div>
      )}

      {/* Skill hint */}
      {step === 0 && (
        <div style={{ position: "absolute", left: 20, bottom: 144, display: "flex", gap: 8, alignItems: "center", fontFamily: FONT, fontSize: 13, color: C.ink65 }}>
          <IcBulb /> Type "/skill" to use a saved skill
        </div>
      )}

      {/* Input bar */}
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10,
        padding: showExternal && step !== si("resume") ? "0 20px 12px" : "0 20px 30px",
        background: showExternal && step !== si("resume") ? "#fff" : "transparent",
      }}>
        {renderInput()}
      </div>

      {/* Snackbar */}
      {snackbar && (
        <div style={{
          position: "absolute", left: 20, right: 20, bottom: 30, zIndex: 30,
          background: C.white, borderRadius: 18, padding: 14,
          border: `1px solid ${C.border}`, boxShadow: "0 12px 40px rgba(15,23,42,0.18)",
          animation: "tp-slideup 320ms ease",
        }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
            <IcMsg />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: C.ink }}>{snackbar.title}</div>
              <div style={{ fontFamily: FONT, fontSize: 13, lineHeight: "18px", color: C.ink65, marginTop: 4 }}>{snackbar.message}</div>
            </div>
            <button onClick={stopFlow} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0, marginTop: -2 }}>
              <IcClose />
            </button>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            {snackbar.actions.map((a, i) => (
              <button key={i} onClick={a.onClick} style={{
                padding: "8px 14px", borderRadius: 18,
                border: `1px solid ${a.primary ? "transparent" : C.border}`,
                background: a.primary ? C.ink : "transparent",
                color: a.primary ? C.white : C.ink,
                fontFamily: FONT, fontWeight: 500, fontSize: 13, cursor: "pointer",
              }}>{a.label}</button>
            ))}
          </div>
        </div>
      )}

      {/* Side menu */}
      {menuOpen && (
        <SideMenu
          onClose={() => setMenuOpen(false)}
          onPickSkill={(name) => { setMenuOpen(false); sendPrompt(name); }}
        />
      )}
    </div>
  );
}

// ─── Public: scaled phone wrapper ────────────────────────────
export default function PhonePrototype() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function compute() {
      const w = window.innerWidth;
      const targetW = w < 480 ? Math.min(280, w - 64) : 320;
      const targetH = targetW * (660 / 320);
      const s = Math.min(targetW / 393, targetH / 852);
      setScale(s);
    }
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const outerW = 393 * scale;
  const outerH = 852 * scale;

  return (
    <div style={{
      width: outerW, height: outerH, position: "relative",
      borderRadius: 50 * scale, overflow: "hidden",
      background: "rgb(253,251,247)",
      boxShadow:
        "0 30px 60px -20px rgba(28,25,23,0.35)," +
        `0 0 0 ${10 * scale}px #0A0A0B,` +
        `0 0 0 ${11 * scale}px rgba(255,255,255,0.06)`,
    }}>
      <div style={{
        width: 393, height: 852,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        position: "absolute", top: 0, left: 0,
      }}>
        <Tapient />
      </div>
    </div>
  );
}
