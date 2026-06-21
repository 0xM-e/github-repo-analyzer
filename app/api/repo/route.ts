import { NextResponse } from "next/server"
import { fetchRepoData, GithubError } from "@/services/github"

export async function POST(request: Request) {
  try {
    const { url } = await request.json()

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "url is required" }, { status: 400 })
    }

    const data = await fetchRepoData(url)

    return NextResponse.json({ data })
  } catch (error) {
    if (error instanceof GithubError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status ?? 500 },
      )
    }

    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 },
    )
  }
}
