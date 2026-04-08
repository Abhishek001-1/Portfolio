import { useReveal } from "../hooks/useReveal";
import { useEffect, useRef } from "react";

const LANGUAGES = [
  { name: "Python", pct: 92 },
  { name: "JavaScript / TypeScript", pct: 88 },
  { name: "C / C++", pct: 85 },
  { name: "SQL", pct: 80 },
];

const AI_STACK = [
  { name: "LangChain / LlamaIndex", pct: 90 },
  { name: "RAG Pipelines", pct: 92 },
  { name: "AG2 / AutoGen (Agentic AI)", pct: 85 },
  { name: "Azure OpenAI / AWS", pct: 82 },
];

const TAGS = [
  { name: "FastAPI", size: "big" }, { name: "ReactJS", size: "big" }, { name: "LangChain", size: "md" },
  { name: "LlamaIndex", size: "md" }, { name: "AG2", size: "md" }, { name: "LangGraph", size: "md" },
  { name: "RAG", size: "big" }, { name: "FAISS", size: "sm" }, { name: "Node.js", size: "md" },
  { name: "Express", size: "sm" }, { name: "PySpark", size: "md" }, { name: "Kafka", size: "sm" },
  { name: "Hadoop", size: "sm" }, { name: "MongoDB", size: "md" }, { name: "MySQL", size: "sm" },
  { name: "Playwright", size: "sm" }, { name: "MCP", size: "md" }, { name: "OpenAPI", size: "sm" },
  { name: "ColPali", size: "sm" }, { name: "Azure", size: "md" }, { name: "AWS", size: "sm" },
  { name: "Git", size: "sm" }, { name: "Figma", size: "sm" }, { name: "TailwindCSS", size: "sm" },
];

const sizeClass = { big: "text-sm px-[18px] py-2.5", md: "text-xs px-3.5 py-2", sm: "text-[11px] px-3 py-1.5" };

function SkillBar({ name, pct, showPct = true }: { name: string; pct: number; showPct?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.style.width = pct + "%"; }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [pct]);

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-[13px] text-text2 font-mono">{name}</span>
        {showPct && <span className="font-mono text-[11px] text-text3">{pct}%</span>}
      </div>
      <div className="skill-bar-track">
        <div ref={ref} className="skill-bar-fill" style={{ width: 0 }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" className="section-wrapper bg-bg">
      <div className="container-main">
        <div className="section-label">03 — Craft</div>
        <h2 className="section-title">What I Work With</h2>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start reveal">
          {/* Left: Skill Bars */}
          <div>
            {/* Languages — NO percentage */}
            <div className="mb-10">
              <div className="font-mono text-[11px] text-text3 tracking-[0.15em] uppercase mb-5">{"// Languages"}</div>
              {LANGUAGES.map((s) => <SkillBar key={s.name} name={s.name} pct={s.pct} showPct={false} />)}
            </div>

            {/* AI / ML Stack — with percentage */}
            <div className="mb-8">
              <div className="font-mono text-[11px] text-text3 tracking-[0.15em] uppercase mb-5">{"// AI / ML Stack"}</div>
              {AI_STACK.map((s) => <SkillBar key={s.name} name={s.name} pct={s.pct} showPct={true} />)}
            </div>
          </div>

          {/* Right: Tag Cloud */}
          <div>
            <div className="font-mono text-[11px] text-text3 tracking-[0.15em] uppercase mb-6">{"// Full Tech Stack"}</div>
            <div className="flex flex-wrap gap-3">
              {TAGS.map((t) => (
                <span key={t.name} className={`tag-item ${sizeClass[t.size as keyof typeof sizeClass]}`}>{t.name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
