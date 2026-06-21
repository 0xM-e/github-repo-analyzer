import Link from "next/link"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-bg-base/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center px-6">
        <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold text-white">
          <span className="flex size-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-black">
            G
          </span>
          <span>GitHub Repo Intelligence</span>
        </Link>
      </div>
    </header>
  )
}
