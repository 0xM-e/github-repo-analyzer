import type { RepoData, AiAnalysis } from "@/types"

export class AiError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "AiError"
  }
}

const FALLBACK_ANALYSIS: AiAnalysis = {
  summary: "Analysis failed",
  techStack: [],
  architecture: "",
  improvements: [],
}

const PRIMARY_MODEL = "openai/gpt-oss-120b:free"
const FALLBACK_MODEL = "google/gemma-3-27b-it:free"

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function buildPrompt(data: RepoData): string {
  const { name, description, language, topics } = data
  return `Analyze this GitHub repository:

Name: ${name}
Description: ${description ?? "(none)"}
Languages: ${language ?? "(none)"}
Topics: ${topics.length > 0 ? topics.join(", ") : "(none)"}

Return ONLY valid JSON:

{
  "summary": "...",
  "techStack": ["..."],
  "architecture": "...",
  "improvements": ["..."]
}

No extra text. Only JSON.`
}

function isRetryable(error: unknown): boolean {
  return error instanceof AiError || error instanceof TypeError
}

async function callOpenRouter(
  data: RepoData,
  apiKey: string,
  model: string = PRIMARY_MODEL,
): Promise<AiAnalysis> {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://github.com",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: buildPrompt(data) }],
      temperature: 0.3,
      max_tokens: 1000,
    }),
  })

  if (!res.ok) {
    const body = await res.text()
    throw new AiError(`OpenRouter API error (${res.status}): ${body}`)
  }

  const json = await res.json()
  const content: string | undefined = json.choices?.[0]?.message?.content

  return parseAnalysis(content ?? "")
}

async function callGemini(data: RepoData, apiKey: string): Promise<AiAnalysis> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: buildPrompt(data) }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 1000,
          responseMimeType: "application/json",
        },
      }),
    },
  )

  if (!res.ok) {
    const body = await res.text()
    throw new AiError(`Gemini API error (${res.status}): ${body}`)
  }

  const json = await res.json()
  const text: string | undefined = json.candidates?.[0]?.content?.parts?.[0]?.text

  return parseAnalysis(text ?? "")
}

async function callWithRetry(
  data: RepoData,
  apiKey: string,
  model: string,
  retries: number,
): Promise<AiAnalysis> {
  const delays = [1000, 3000]

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await callOpenRouter(data, apiKey, model)
    } catch (error) {
      if (attempt < retries && isRetryable(error)) {
        await sleep(delays[attempt] ?? 3000)
        continue
      }
      throw error
    }
  }

  throw new AiError("All retries exhausted")
}

function tryParse(raw: string): Record<string, unknown> | null {
  try {
    return JSON.parse(raw) as Record<string, unknown>
  } catch {
    return null
  }
}

function extractJson(raw: string): Record<string, unknown> | null {
  const block = raw.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (block) {
    const result = tryParse(block[1].trim())
    if (result) return result
  }

  const start = raw.indexOf("{")
  const end = raw.lastIndexOf("}")
  if (start !== -1 && end > start) {
    const result = tryParse(raw.slice(start, end + 1))
    if (result) return result
  }

  return null
}

function toAnalysis(obj: Record<string, unknown>): AiAnalysis {
  return {
    summary: typeof obj.summary === "string" ? obj.summary : "",
    techStack: Array.isArray(obj.techStack) ? (obj.techStack as string[]) : [],
    architecture: typeof obj.architecture === "string" ? obj.architecture : "",
    improvements: Array.isArray(obj.improvements) ? (obj.improvements as string[]) : [],
  }
}

function parseAnalysis(raw: string): AiAnalysis {
  if (!raw) return FALLBACK_ANALYSIS

  const direct = tryParse(raw)
  if (direct) return toAnalysis(direct)

  const extracted = extractJson(raw)
  if (extracted) return toAnalysis(extracted)

  return FALLBACK_ANALYSIS
}

export async function analyzeRepo(data: RepoData): Promise<AiAnalysis> {
  const openRouterKey: string | undefined = process.env.OPENROUTER_API_KEY
  const geminiKey: string | undefined = process.env.GEMINI_API_KEY

  if (openRouterKey) {
    try {
      return await callWithRetry(data, openRouterKey, PRIMARY_MODEL, 2)
    } catch {
      try {
        return await callOpenRouter(data, openRouterKey, FALLBACK_MODEL)
      } catch {
        return FALLBACK_ANALYSIS
      }
    }
  }

  if (geminiKey) {
    return callGemini(data, geminiKey)
  }

  throw new AiError(
    "No API key found. Set OPENROUTER_API_KEY or GEMINI_API_KEY in your environment.",
  )
}
