export default function RainbowButton({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const bgClass = onDark
    ? "bg-[linear-gradient(#fff,#fff),linear-gradient(#fff_50%,rgba(255,255,255,0.6)_80%,rgba(0,0,0,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]"
    : "bg-[linear-gradient(#121213,#121213),linear-gradient(#121213_50%,rgba(18,18,19,0.6)_80%,rgba(18,18,19,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]";
  return (
    <a
      href={href}
      className={`relative cursor-pointer group animate-rainbow inline-flex items-center justify-center gap-2 shrink-0 outline-none text-sm font-medium whitespace-nowrap no-underline border-0 ${bgClass} bg-[length:200%] ${onDark ? "text-ink" : "text-white"} [background-clip:padding-box,border-box,border-box] [background-origin:border-box] [border:calc(0.125rem)_solid_transparent] before:absolute before:bottom-[-20%] before:left-1/2 before:z-0 before:h-1/5 before:w-3/5 before:-translate-x-1/2 before:animate-rainbow before:bg-[linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))] before:[filter:blur(0.75rem)] h-11 pl-5 pr-4 rounded-2xl transition-all duration-300`}
    >
      {children}
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1" aria-hidden="true">
        <path d="m9 18 6-6-6-6" />
      </svg>
    </a>
  );
}
