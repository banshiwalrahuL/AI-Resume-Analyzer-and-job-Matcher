export function Divider({ children }: { children: string }) {
  return (
    <div className="text-muted flex items-center gap-3 text-xs" role="separator">
      <span className="h-px flex-1 bg-white/15" />
      {children}
      <span className="h-px flex-1 bg-white/15" />
    </div>
  )
}
