"use client"

import { useState, useCallback } from "react"
import RepoInput from "@/components/RepoInput"
import ResultCard from "@/components/ResultCard"
import AnalysisCard from "@/components/AnalysisCard"
import { Card } from "@/components/ui/Card"
import { Spinner } from "@/components/ui/Spinner"
import { EmptyState } from "@/components/ui/EmptyState"
import { ErrorState } from "@/components/ui/ErrorState"
import type { RepoData, AiAnalysis } from "@/types"

export default function Home() {
  const [data, setData] = useState<RepoData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const [analysis, setAnalysis] = useState<AiAnalysis | null>(null)
  const [analysisError, setAnalysisError] = useState<string | null>(null)
  const [analysisLoading, setAnalysisLoading] = useState(false)

  const handleAnalyze = useCallback(async (url: string) => {
    setLoading(true)
    setError(null)
    setData(null)
    setAnalysis(null)
    setAnalysisError(null)

    let repoData: RepoData | null = null

    try {
      const res = await fetch("/api/repo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })

      const json = await res.json()

      if (!res.ok) {
        setError(json.error ?? "Something went wrong")
        return
      }

      repoData = json.data
      setData(repoData)

      setAnalysisLoading(true)

      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: repoData }),
      })

      const analyzeJson = await analyzeRes.json()

      if (!analyzeRes.ok) {
        setAnalysisError(analyzeJson.error ?? "Analysis failed")
        return
      }

      setAnalysis(analyzeJson.analysis)
    } catch {
      if (repoData) {
        setAnalysisError("Network error during analysis — please try again")
      } else {
        setError("Network error — please try again")
      }
    } finally {
      setLoading(false)
      setAnalysisLoading(false)
    }
  }, [])

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-24 pb-16">
      <div className="mb-12 flex flex-col items-center gap-3 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
          Analyze a GitHub Repository
        </h1>
        <p className="max-w-lg text-sm text-text-secondary">
          Paste a GitHub repo URL to get AI-powered insights on code quality,
          structure, tech stack, and improvement suggestions.
        </p>
      </div>

      <RepoInput onAnalyze={handleAnalyze} loading={loading} />

      <section className="mt-16 w-full space-y-8">
        <div>
          <h2 className="mb-4 text-sm font-medium text-text-secondary">
            Repository Info
          </h2>
          <ResultCard data={data} error={error} />
        </div>

        <div>
          <h2 className="mb-4 text-sm font-medium text-text-secondary">
            AI Analysis
          </h2>

          {analysisLoading ? (
            <Card>
              <Spinner text="Analyzing repository…" />
            </Card>
          ) : analysisError ? (
            <ErrorState
              title="AI temporarily unavailable"
              detail={analysisError}
            />
          ) : analysis ? (
            <AnalysisCard {...analysis} />
          ) : (
            <Card>
              <EmptyState message="Enter repo URL to analyze" />
            </Card>
          )}
        </div>
      </section>
    </div>
  )
}
