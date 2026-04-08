import { useReveal } from "../hooks/useReveal";

const BULLETS = [
  "Built an Agentic RAG system using LangChain's ReACT agent with Cohere embeddings for multimodal PDF analysis powering chatbots across enterprise doc types (ALIM, ECOW, IRIS).",
  "Engineered an AI Multilingual Voice Assistant — FastAPI + ReactJS — real-time chat, document parsing & audio across 5+ languages, cutting manual response time by ~40%.",
  "Automated functional testing via MCP servers integrating Azure ADO, Figma Dev Mode & Claude Code — 2× faster test execution, 60% less QA effort.",
  "Built Agentic Data Quality Management using AG2 with multi-agent workflows + DQ dashboard and Simulation Workbench for rule testing and real-time issue analysis.",
  "Automated API documentation, generated multi-level dependency graphs using OpenAPI/Swagger — enabling 1.5× faster developer onboarding.",
  "Modernized legacy WPF desktop apps into ReactJS + TypeScript web UIs with GenAI smart suggestions, boosting UI responsiveness by 30%.",
  "Automated frontend testing using Playwright MCP and intelligent agents, increasing test coverage by 45%.",
  "Integrated LlamaIndex-based RAG pipeline powered by LLMs and FAISS for intelligent document Q&A.",
];

const TAGS = ["FastAPI", "LangChain", "AG2", "ReactJS", "RAG", "FAISS", "MCP", "PySpark", "Azure", "LlamaIndex"];

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" className="section-wrapper bg-bg relative">
      <div className="container-main">
        <div className="section-label">01 — Work</div>
        <h2 className="section-title">Where I've Built Things</h2>

        <div className="relative pl-8 md:pl-12">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent to-transparent" />

          <div ref={ref} className="relative reveal">
            {/* Dot */}
            <div className="absolute -left-[37px] md:-left-[53px] top-2 w-3 h-3 rounded-full bg-accent border-2 border-bg shadow-[0_0_12px_var(--color-accent)]" />

            <div className="font-mono text-[11px] text-accent2 tracking-[0.1em] mb-3">JULY 2024 — PRESENT · BENGALURU</div>
            <div className="font-display text-[22px] font-bold text-text mb-1">Specialist Programmer — L2</div>
            <div className="text-sm text-text2 mb-6">Infosys Limited</div>

            <ul className="flex flex-col gap-3 mb-6 list-none">
              {BULLETS.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-text2 leading-relaxed">
                  <span className="text-accent font-mono shrink-0 mt-0.5">→</span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mt-6">
              {TAGS.map((t) => (
                <span key={t} className="exp-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div ref={useReveal()} className="mt-20 pl-8 md:pl-12 reveal">
          <div className="font-mono text-[11px] text-accent2 tracking-[0.1em] mb-3">NOV 2020 — JUNE 2024 · PRAYAGRAJ</div>
          <div className="font-display text-lg font-bold text-text mb-2">B.Tech — Electronics & Communication Engineering</div>
          <div className="text-sm text-text2 mb-4">Indian Institute of Information Technology, Allahabad · <span className="text-accent font-semibold">CGPA: 8.31</span></div>
          <div className="flex flex-wrap gap-2">
            {["DSA", "OOP", "Computer Networks", "OS", "DBMS", "Machine Learning", "Data Science"].map((c) => (
              <span key={c} className="exp-tag" style={{ color: "var(--color-accent2)", borderColor: "rgba(0,229,192,0.2)", background: "rgba(0,229,192,0.06)" }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
