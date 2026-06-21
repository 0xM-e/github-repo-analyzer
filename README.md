# GitHub Repo Intelligence

> AI-powered GitHub repository analysis. Paste a URL, get instant insights on code quality, structure, tech stack, and improvement suggestions.

<p align="center">
  <strong>🔗 <a href="https://github-repo-analyzer-deploy.vercel.app/">github-repo-analyzer-deploy.vercel.app</a></strong>
</p>

## Features

- **Repository Info** — Fetches name, description, stars, language, and topics from any public GitHub repo
- **AI Analysis** — Generates a summary, tech stack inference, architecture explanation, and actionable improvement suggestions
- **Smart Retry** — Automatically retries on rate limits with exponential backoff (1s → 3s)
- **Fallback Model** — Switches to a secondary LLM if the primary is unavailable
- **Dark SaaS UI** — Modern, minimal dark theme with loading, empty, error, and success states

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| GitHub API | REST (`/repos/{owner}/{repo}`) |
| LLM Provider | OpenRouter or Gemini |
| UI Primitives | Custom (`Card`, `Spinner`, `EmptyState`, `ErrorState`) |

## Architecture

```
app/                  → Routes & API endpoints
  api/repo            → POST /api/repo (GitHub data)
  api/analyze         → POST /api/analyze (AI analysis)
components/           → React components
  ui/                 → Reusable primitives
services/             → External integrations
  github.ts           → fetchRepoData, parseGithubUrl
  ai.ts               → analyzeRepo, retry + fallback logic
lib/                  → Utilities
  utils.ts            → cn() class merger
types/                → TypeScript interfaces
  index.ts            → RepoData, AiAnalysis
```

**Data flow:**

```
User submits URL
  → POST /api/repo → services/github.ts → GitHub REST API
  → ResultCard renders repo info
  → POST /api/analyze → services/ai.ts → OpenRouter / Gemini
  → AnalysisCard renders AI insights
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone <repo-url>
cd github-repo-analyzer
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
# Required (pick one):
OPENROUTER_API_KEY=sk-or-...
# or
GEMINI_API_KEY=AIza...

# Optional (higher GitHub rate limit):
GITHUB_TOKEN=ghp_...
```

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENROUTER_API_KEY` | One of these | [OpenRouter](https://openrouter.ai) API key |
| `GEMINI_API_KEY` | One of these | [Google Gemini](https://aistudio.google.com/apikey) API key |
| `GITHUB_TOKEN` | No | GitHub personal access token (60 → 5000 req/hr) |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

## Deployment

Deployed at [github-repo-analyzer-deploy.vercel.app](https://github-repo-analyzer-deploy.vercel.app/). Deploy to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any Node.js host. Add the environment variables in your hosting dashboard.

## Future Plans

- Repository file tree explorer
- Dependency vulnerability scanning
- Historical analysis & trends
- Export reports as PDF
- User accounts & saved repos

## Built With

This project was created using **vibe coding** — an iterative, AI-assisted development workflow where the developer describes requirements in natural language and an AI agent generates the code in real time.

## License

This project is for portfolio/demo purposes. Free to use, modify, and reuse in your own projects.
