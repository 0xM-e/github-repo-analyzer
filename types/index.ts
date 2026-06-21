export interface RepoData {
  id: number
  name: string
  fullName: string
  description: string | null
  url: string
  stars: number
  language: string | null
  topics: string[]
}

export interface AiAnalysis {
  summary: string
  techStack: string[]
  architecture: string
  improvements: string[]
}
