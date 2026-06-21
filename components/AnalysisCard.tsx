import { Card } from "@/components/ui/Card"

interface AnalysisCardProps {
  summary: string
  techStack: string[]
  architecture: string
  improvements: string[]
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        {title}
      </h3>
      {children}
    </Card>
  )
}

export default function AnalysisCard({
  summary,
  techStack,
  architecture,
  improvements,
}: AnalysisCardProps) {
  return (
    <div className="space-y-4">
      <Section title="Summary">
        <p className="text-sm leading-relaxed text-gray-300">{summary}</p>
      </Section>

      <Section title="Tech Stack">
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent"
            >
              {tech}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Architecture">
        <p className="text-sm leading-relaxed text-gray-300">{architecture}</p>
      </Section>

      <Section title="Improvements">
        <ul className="space-y-2">
          {improvements.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
              <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
