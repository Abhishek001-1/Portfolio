import { useReveal } from "../hooks/useReveal";

const BULLETS = [
  "Designed and built an advanced Agentic RAG system using LangChain’s ReACT framework, leveraging Cohere embeddings for multimodal (text + image) PDF understanding, enabling scalable, context-aware chatbots across complex enterprise document ecosystems (ALIM, ECOW, IRIS).",
  "Engineered a production-grade AI Multilingual Voice Assistant platform using FastAPI and ReactJS, supporting real-time conversational AI, document parsing, and multilingual audio responses across 15+ languages, reducing manual response effort by ~40% and improving user interaction efficiency.",
  "Architected and automated end-to-end functional testing workflows using MCP servers, integrating Azure ADO, Figma Dev Mode, and Claude Code, achieving 2x faster test execution cycles and reducing manual QA effort by over 60% while improving release reliability.",
  "Developed an Agentic Data Quality Management system using AG2 (AutoGen) with multi-agent orchestration, including a dynamic DQ dashboard and Simulation Workbench for rule validation, anomaly detection, and real-time data quality monitoring.",
  "Automated API documentation pipelines and generated multi-level dependency graphs and system visualizations using OpenAPI/Swagger, significantly improving codebase transparency and enabling ~1.5x faster developer onboarding and debugging efficiency.",
  "Modernized legacy WPF desktop applications into scalable ReactJS + TypeScript web platforms, integrating GenAI-powered smart suggestions and enhancing UI responsiveness by ~30% while improving overall user experience.",
  "Implemented intelligent frontend testing pipelines using Playwright MCP and agent-driven automation, increasing test coverage by 45% and substantially reducing manual intervention in regression testing.",
  "Integrated LlamaIndex-powered RAG pipelines with LLMs and FAISS for efficient semantic search and intelligent document Q&A, enabling accurate, low-latency information retrieval across large-scale datasets.",
  "Optimized and scaled big data processing pipelines using distributed systems, achieving throughput of over 1M+ records per second with reduced latency and improved data reliability for real-time analytics use cases.",
  "Mentored newly onboarded developers and interns, guiding them on full-stack development, system design, and best practices in AI-driven applications, contributing to faster team ramp-up and improved code quality.",
  "Delivered in-person technical sessions as an educator in Mysore on 'AI for UI', enabling developers to leverage Generative AI tools and structured approaches to accelerate UI development, improve productivity, and adopt modern AI-assisted workflows."
];

const TAGS = [
  "Python", "FastAPI", "ReactJS", "TypeScript", "JavaScript",
  "LangChain", "LlamaIndex", "RAG", "LLMs", "Agentic AI", "ReACT", "AG2 (AutoGen)",
  "FAISS", "OCR", "NLP", "Text-to-Speech",
  "Node.js", "Express.js", "MongoDB", "MySQL",
  "PySpark", "Spark", "Kafka",
  "AWS", "Azure",
  "MCP", "OpenAPI/Swagger", "Playwright",
  "System Design", "REST APIs"
];
export default function Experience() {
  const workRef = useReveal();

  return (
    <section id="experience" className="section-wrapper bg-bg relative">
      <div className="container-main">
        <div className="section-label">01 - Work</div>
        <h2 className="section-title">Where I've Built Things</h2>

        <div className="relative pl-8 md:pl-12">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent2 to-transparent" />

          <div ref={workRef} className="relative reveal depth-panel">
            <div className="absolute -left-[37px] md:-left-[53px] top-2 w-3 h-3 rounded-full bg-accent border-2 border-bg shadow-[0_0_12px_var(--color-accent)]" />

            <div className="font-mono text-[11px] text-accent2 tracking-[0.1em] mb-3">JULY 2024 - PRESENT / BENGALURU</div>
            <div className="font-display text-[22px] font-bold text-text mb-1">Specialist Programmer - L2 [INFOSYS]</div>
            {/* <div className="text-sm text-text2 mb-6">Infosys Limited</div> */}

            <ul className="flex flex-col gap-3 list-none">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-text2 leading-relaxed">
                  <span className="text-accent font-mono shrink-0 mt-0.5">-&gt;</span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="experience-tags flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <span key={tag} className="exp-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
