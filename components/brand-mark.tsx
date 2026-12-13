export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-8 shrink-0 items-center justify-center rounded-[10px] shadow-sm ring-1 ring-black/10 ${inverse ? "bg-white text-neutral-950" : "bg-foreground text-background"}`}
    >
      <svg className="size-7" viewBox="0 0 32 32" fill="none" focusable="false">
        <path d="M5 21h6.5M20.5 11H27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="11.5" y="7.5" width="9" height="17" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M16 11v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="5" cy="21" r="2" className={inverse ? "fill-emerald-700" : "fill-emerald-400"} />
        <path d="m25 9 2 2-2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
