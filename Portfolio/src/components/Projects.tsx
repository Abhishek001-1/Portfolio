import { useReveal } from "../hooks/useReveal";

const PROJECTS = [
  {
    num: "001",
    title: "AI Multilingual Voice Assistant",
    desc: "Full-stack platform processing 50+ documents daily (PDF, DOCX, PNG, JPEG) with OCR achieving 95% text extraction accuracy. Multilingual TTS across 15+ languages for real-time semantic Q&A.",
    tech: ["React", "FastAPI", "LangChain", "OCR", "TTS", "NLP"],
  },
  {
    num: "002",
    title: "Agentic Data Quality Management",
    desc: "Multi-agent system built on AG2 framework with DQ Analysis, Triage & Collaboration Agents. Integrated Databricks + Alation for automated data quality detection and Jira remediation.",
    tech: ["AG2", "Databricks", "Alation", "Python", "Jira API"],
  },
  {
    num: "003",
    title: "Expense Management App",
    desc: "Secure MERN-based app with JWT authentication for real-time expense tracking. Chart.js dashboards for trends + AI chatbot for querying financial data (2× engagement boost).",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
    github: "https://github.com/Abhishek001-1",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper bg-bg2">
      <div className="container-main">
        <div className="section-label">02 — Projects</div>
        <h2 className="section-title">Things I've Shipped</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => {
            const ref = useReveal();
            return (
              <div key={p.num} ref={ref} className="proj-card reveal">
                <div className="font-mono text-[11px] text-text3 tracking-[0.1em] mb-5">{"// "}{p.num}</div>
                <div className="font-display text-xl font-bold text-text mb-3 leading-snug">{p.title}</div>
                <p className="text-sm text-text2 leading-relaxed mb-6">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-accent2/5 border border-accent2/15 rounded font-mono text-[10px] text-accent2 tracking-[0.06em]">{t}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
