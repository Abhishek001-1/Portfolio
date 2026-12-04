import { Button, Chip, MaskText, Micro, Reveal } from "./ui";

const STATS = [
  ["1y 10m", "Experience"],
  ["2500+", "Problems solved"],
  ["2031", "LeetCode peak"],
  ["Top 10", "Global Makeathon"],
];

const FACTS = [
  ["Role", "Specialist Programmer L2"],
  ["Company", "Infosys"],
  ["Location", "Bengaluru, India"],
  ["Education", "IIIT Allahabad · B.Tech ECE"],
  ["Focus", "GenAI · Agentic AI · Full-stack"],
  ["Open to", "SDE-1 / SDE-2 / AI roles"],
];

const STACK = ["Python", "React", "FastAPI", "TypeScript", "LangChain", "AG2", "RAG", "MCP", "Node.js", "MongoDB", "AWS", "Azure"];

export default function Hero() {
  return (
    <section id="hero" className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pt-40">
      <div className="flex flex-col gap-7">
        <span className="micro flex items-center gap-2 text-status-success">
          <span className="size-1.5 rounded-full bg-status-success shadow-[0_0_8px_var(--color-status-success)]" />
          Open to SDE / GenAI roles
        </span>

        <div className="flex flex-col gap-3">
          <MaskText lines={["Abhishek Wani"]} className="display text-lustre text-3xl lg:text-4xl" />
          <p className="label text-md text-ink-secondary">
            Software Engineer · <span className="aurora-text">GenAI & Agentic Systems</span>
          </p>
        </div>

        <p className="copy max-w-[56ch] text-base text-ink-muted">
          Full-stack developer (Python + React) building AI-driven platforms with FastAPI, React and LLM frameworks — RAG pipelines,
          multilingual voice systems, multi-agent orchestration and high-throughput data pipelines, deployed on Azure and AWS.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button variant="solid" href="#projects">See projects →</Button>
          <Button href="#contact">Get in touch</Button>
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-4">
          {STATS.map(([value, label]) => (
            <div key={label} className="flex flex-col gap-2 bg-slate p-4">
              <dt className="micro">{label}</dt>
              <dd className="data text-lg leading-none text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Reveal delay={0.2} className="bloom">
        <div className="panel sheen p-6 shadow-2xl shadow-black/60">
          <div className="mb-3 flex items-center justify-between">
            <Micro>Profile</Micro>
            <span className="data text-micro text-ink-ghost">abhishek_wani.json</span>
          </div>
          <dl>
            {FACTS.map(([k, v]) => (
              <div key={k} className="plate plate-inset flex items-baseline justify-between gap-6 border-b border-hairline px-3 py-3 last:border-0">
                <dt className="text-xs text-ink-faint">{k}</dt>
                <dd className="label text-right text-sm text-ink-secondary">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rule mt-3 flex flex-wrap gap-1.5 pt-5">
            {STACK.map((t) => <Chip key={t}>{t}</Chip>)}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
