interface ErrorStateProps {
  title?: string
  detail?: string | null
}

export function ErrorState({ title = "An error occurred", detail }: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <p className="text-sm text-red-400">{title}</p>
          {detail && detail !== title && (
            <p className="mt-1 text-xs text-red-500/70">{detail}</p>
          )}
        </div>
      </div>
    </div>
  )
}
