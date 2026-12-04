import { Chip, Reveal, Section } from "./ui";

const BULLETS = [
  "Built MarinaBot as a Full Stack AI Developer, integrating Agentic RAG for diverse document and database scenarios, vessel sensor analytics using univariate and multivariate analysis, and document ingestion workflows using React, TypeScript, and FastAPI.",
  "Architected an Agentic RAG system using LangChain ReAct and Cohere embeddings, enabling multimodal analysis across 3 enterprise knowledge bases (ALIM, ECOW, IRIS); evaluated performance using RAGAS metrics including Faithfulness, Context Relevancy, and Context Recall.",
  "Architected an Agentic Data Quality Management solution using AG2 multi-agent workflows, developing a DQ dashboard and Simulation Workbench for rule testing and real-time issue analysis.",
  "Built automated Databricks pipelines and Jobs using incremental delta loading, and designed Dataiku dataset, pipeline, and model workflows, reducing data ingestion overhead by 50%.",
  "Deployed 3+ AI full-stack applications on Microsoft Azure, integrating App Services, Azure AI Foundry, AI Search, and automated Azure DevOps YAML CI/CD pipelines.",
  "Engineered a scalable FastAPI document ingestion pipeline for PDF, Word, and Excel files, achieving 98% content extraction accuracy for downstream AI and RAG workflows.",
  "Modernized legacy WPF applications into responsive React + TypeScript interfaces with GenAI-powered suggestions, improving UI responsiveness by 30%.",
  "Automated frontend testing using Playwright MCP and intelligent agents, increasing test coverage by 45% and reducing manual testing effort by 50%.",
  "Engineered a production-grade AI Multilingual Voice Assistant platform using FastAPI and ReactJS, supporting real-time conversational AI, document parsing, and multilingual audio responses across 15+ languages, reducing manual response effort by ~40%.",
  "Automated end-to-end functional testing workflows using MCP servers, integrating Azure ADO, Figma Dev Mode, and Claude Code, achieving 2x faster test execution cycles and reducing manual QA effort by over 60%.",
  "Automated API documentation pipelines and generated multi-level dependency graphs using OpenAPI/Swagger, enabling ~1.5x faster developer onboarding and debugging.",
  "Integrated LlamaIndex-powered RAG pipelines with LLMs and FAISS for low-latency semantic search and document Q&A across large-scale datasets.",
  "Optimized and scaled big data processing pipelines using distributed systems, achieving throughput of 1M+ records per second with reduced latency.",
  "Mentored newly onboarded developers and interns on full-stack development, system design, and AI-driven application best practices.",
  "Delivered in-person technical sessions as an educator in Mysore on 'AI for UI', helping developers adopt Generative AI tools and AI-assisted workflows to accelerate UI development.",
];

const TAGS = [
  "Python", "FastAPI", "React", "TypeScript", "JavaScript", "LangChain", "LlamaIndex", "Agentic RAG", "ReAct", "AG2 (AutoGen)",
  "Cohere", "RAGAS", "FAISS", "LLMs", "OCR", "Text-to-Speech", "Databricks", "Delta Lake", "Dataiku", "PySpark", "Kafka",
  "Azure App Services", "Azure AI Foundry", "Azure AI Search", "Azure DevOps", "CI/CD", "AWS", "MCP", "Playwright",
  "OpenAPI/Swagger", "Node.js", "MongoDB", "MySQL", "System Design",
];

export default function Experience() {
  return (
    <Section id="experience" index={1} label="Work" title="Where I've built things">
      <Reveal className="panel sheen flex flex-col gap-7 p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="display-sm text-lg text-ink">Specialist Programmer — L2 (Software Engineer)</h3>
            <p className="text-sm text-ink-muted">Infosys · Bengaluru</p>
          </div>
          <span className="data text-xs text-ink-faint">JUL 2024 — PRESENT</span>
        </div>

        <ul className="grid gap-x-10 gap-y-4 lg:grid-cols-2">
          {BULLETS.map((b) => (
            <li key={b} className="copy-sm flex gap-3 text-sm text-ink-secondary">
              <span className="text-ink-ghost" aria-hidden>→</span>
              {b}
            </li>
          ))}
        </ul>

        <div className="rule flex flex-wrap gap-1.5 pt-6">
          {TAGS.map((t) => <Chip key={t}>{t}</Chip>)}
        </div>
      </Reveal>
    </Section>
  );
}
