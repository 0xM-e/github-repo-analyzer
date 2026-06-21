import type { RepoData } from "@/types"
import { Card } from "@/components/ui/Card"
import { EmptyState } from "@/components/ui/EmptyState"
import { ErrorState } from "@/components/ui/ErrorState"

interface ResultCardProps {
  data: RepoData | null
  error: string | null
}

export default function ResultCard({ data, error }: ResultCardProps) {
  if (error) {
    return <ErrorState title={error} />
  }

  if (!data) {
    return (
      <Card>
        <EmptyState message="Submit a repository URL to see results" />
      </Card>
    )
  }

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold text-text-primary">
              {data.fullName}
            </h3>
            {data.description && (
              <p className="mt-1 text-sm text-text-secondary line-clamp-2">
                {data.description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-sm text-text-secondary">
            <svg className="size-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {data.stars.toLocaleString()}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {data.language && (
            <span className="flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs text-text-secondary">
              <span className="size-2 rounded-full bg-accent" />
              {data.language}
            </span>
          )}

          <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View on GitHub
          </a>
        </div>

        {data.topics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {data.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs text-accent"
              >
                {topic}
              </span>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
