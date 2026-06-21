"use client"

import { useState, type FormEvent } from "react"
import { cn } from "@/lib/utils"

interface RepoInputProps {
  onAnalyze: (url: string) => void
  loading?: boolean
}

export default function RepoInput({ onAnalyze, loading }: RepoInputProps) {
  const [value, setValue] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!value.trim() || loading) return
    onAnalyze(value.trim())
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl flex-col gap-3"
    >
      <label htmlFor="repo-url" className="text-sm font-medium text-text-secondary">
        GitHub Repository URL
      </label>
      <div className="flex gap-2">
        <input
          id="repo-url"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="https://github.com/owner/repo"
          className={cn(
            "flex h-10 w-full rounded-lg border bg-surface px-3 py-2 text-sm text-text-primary",
            "border-border placeholder:text-text-muted",
            "focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent",
            "transition-colors duration-150",
          )}
        />
        <button
          type="submit"
          disabled={loading}
          className={cn(
            "flex h-10 shrink-0 items-center rounded-lg px-5 text-sm font-medium",
            "bg-accent text-black hover:bg-accent/90",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "transition-colors duration-150",
          )}
        >
          {loading ? "Loading…" : "Analyze"}
        </button>
      </div>
    </form>
  )
}
