import Link from "next/link"
import ThemeToggle from "./ThemeToggle"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg-base/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold text-text-primary">
          <span className="flex size-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-black">
            G
          </span>
          <span>GitHub Repo Intelligence</span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
