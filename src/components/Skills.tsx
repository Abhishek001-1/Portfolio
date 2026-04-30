import { useReveal } from "../hooks/useReveal";

const SKILLS_BY_CATEGORY = [
  {
    category: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "TailwindCSS", "Figma"],
  },
  {
    category: "Backend",
    skills: ["FastAPI", "Node.js", "Express", "Python", "C/C++", "SQL", "Git", "Swagger/OpenAPI"],
  },
  {
    category: "AI/ML & Big Data",
    skills: ["LangChain", "AG2/AutoGen", "LangGraph", "RAG", "Azure OpenAI", "ColPali", "MCP", "OCR", "TTS", "PySpark", "Kafka", "Hadoop", "Hive"],
  },
  {
    category: "Databases & Tools",
    skills: ["MongoDB", "MySQL", "AWS", "Azure", "Jupyter", "Unix", "CodeQL"],
  },
];

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" className="section-wrapper bg-bg">
      <div className="container-main">
        <div className="section-label">04 - Craft</div>
        <h2 className="section-title">What I Work With</h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
          {SKILLS_BY_CATEGORY.map((category) => (
            <div key={category.category} className="depth-panel depth-panel-compact">
              <div className="font-mono text-sm font-semibold text-purple-400 mb-5 tracking-[0.1em] uppercase">{`// ${category.category}`}</div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-accent2/5 border border-accent2/15 rounded font-mono text-[11px] text-accent2 tracking-[0.06em]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
