import { Chip, Micro, Reveal, Section } from "./ui";

const SKILLS = [
  ["Frontend", ["React", "TypeScript", "JavaScript", "TailwindCSS", "Figma"]],
  ["Backend", ["FastAPI", "Node.js", "Express", "Python", "C/C++", "SQL", "Git", "Swagger/OpenAPI"]],
  ["GenAI & Agents", ["LangChain", "LangGraph", "AG2/AutoGen", "Agentic RAG", "ReAct", "LlamaIndex", "Cohere", "RAGAS", "Azure OpenAI", "ColPali", "MCP", "OCR", "TTS"]],
  ["Data Engineering", ["Databricks", "Delta Lake", "Dataiku", "PySpark", "Kafka", "Hadoop", "Hive", "MongoDB", "MySQL"]],
  ["Cloud & DevOps", ["Azure App Services", "Azure AI Foundry", "Azure AI Search", "Azure DevOps", "CI/CD (YAML)", "AWS"]],
  ["Testing & Tools", ["Playwright", "Jupyter", "Unix", "CodeQL"]],
] as const;

export default function Skills() {
  return (
    <Section id="skills" index={4} label="Craft" title="What I work with">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(([category, skills], i) => (
          <Reveal key={category} delay={i * 0.06} className="panel sheen flex flex-col gap-4 p-6">
            <div className="flex items-center justify-between">
              <Micro>{category}</Micro>
              <span className="data text-micro text-ink-ghost">{skills.length}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => <Chip key={s}>{s}</Chip>)}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
