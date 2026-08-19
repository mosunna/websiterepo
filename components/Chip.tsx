/** Small uppercase tech label. Used on cards and, later, detail pages. */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-line px-2 py-1 font-mono text-[9.5px] tracking-[0.1em] text-muted uppercase">
      {children}
    </span>
  );
}
