import { NextResponse } from "next/server"
import { analyzeRepo, AiError } from "@/services/ai"
import type { RepoData } from "@/types"

export async function POST(request: Request) {
  try {
    const { data } = await request.json()

    if (!data || typeof data !== "object") {
      return NextResponse.json(
        { error: "Repository data is required" },
        { status: 400 },
      )
    }

    const analysis = await analyzeRepo(data as RepoData)
    return NextResponse.json({ analysis })
  } catch (error) {
    if (error instanceof AiError) {
      return NextResponse.json({ error: error.message }, { status: 502 })
    }
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 },
    )
  }
}
