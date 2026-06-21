import type { RepoData } from "@/types"

export class GithubError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message)
    this.name = "GithubError"
  }
}

export function parseGithubUrl(url: string): { owner: string; repo: string } {
  const trimmed = url.trim()

  let owner: string
  let repo: string

  if (trimmed.startsWith("https://github.com/") || trimmed.startsWith("http://github.com/")) {
    const parts = new URL(trimmed).pathname.replace(/^\/|\/$/g, "").split("/")
    if (parts.length < 2) {
      throw new GithubError("Invalid GitHub URL — missing owner and repo")
    }
    owner = parts[0]
    repo = parts[1]
  } else if (trimmed.includes("/") && !trimmed.startsWith("http")) {
    [owner, repo] = trimmed.split("/", 2)
  } else {
    throw new GithubError(
      "Invalid GitHub URL — expected format: https://github.com/owner/repo",
    )
  }

  if (!owner || !repo) {
    throw new GithubError("Invalid GitHub URL — could not parse owner and repo")
  }

  return { owner, repo }
}

export async function fetchRepoData(url: string): Promise<RepoData> {
  const { owner, repo } = parseGithubUrl(url)

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  }

  const token = process.env.GITHUB_TOKEN
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    { headers, next: { revalidate: 300 } },
  )

  if (res.status === 404) {
    throw new GithubError(
      `Repository "${owner}/${repo}" not found`,
      404,
    )
  }

  if (res.status === 403) {
    throw new GithubError(
      "GitHub API rate limit exceeded. Try again later or set a GITHUB_TOKEN.",
      403,
    )
  }

  if (!res.ok) {
    throw new GithubError(
      `GitHub API error: ${res.statusText}`,
      res.status,
    )
  }

  const data = await res.json()

  return {
    id: data.id,
    name: data.name,
    fullName: data.full_name,
    description: data.description ?? null,
    url: data.html_url,
    stars: data.stargazers_count ?? 0,
    language: data.language ?? null,
    topics: data.topics ?? [],
  }
}
