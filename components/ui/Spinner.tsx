interface SpinnerProps {
  text?: string
}

export function Spinner({ text = "Loading…" }: SpinnerProps) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex flex-col items-center gap-3">
        <div className="size-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <p className="text-sm text-text-muted">{text}</p>
      </div>
    </div>
  )
}
