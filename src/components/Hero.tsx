export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      <div className="grid-bg" />
      <div className="glow-orb" style={{ width: 600, height: 600, background: "var(--color-accent)", top: -200, right: -100 }} />
      <div className="glow-orb" style={{ width: 400, height: 400, background: "var(--color-accent2)", bottom: -100, left: "10%" }} />

      <div className="container-main relative z-10 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 border border-accent2/30 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-accent2" style={{ animation: "pulse 2s infinite" }} />
              <span className="font-mono text-[11px] text-accent2 tracking-[0.12em] uppercase">Available for opportunities</span>
            </div>

            <h1 className="font-display text-[clamp(36px,4.5vw,64px)] font-extrabold leading-[0.95] tracking-tight mb-8">
              <span className="block text-text">ABHISHEK</span>
              <span className="block gradient-text">WANI</span>
            </h1>

            <p className="text-base text-text2 leading-relaxed max-w-[480px] mb-10">
              Software Engineer building AI-driven platforms, agentic systems, and scalable applications.
              Experienced in full-stack development, Generative AI, and strong problem solving.
              Driven to solve real-world challenges through intelligent and scalable systems.
            </p>

            <div className="flex flex-wrap gap-3 py-4 my-12">
              {["FastAPI", "LangChain", "AG2/AutoGen", "ReactJS", "RAG", "AWS · Azure", "PySpark", "MCP"].map((t) => (
                <span key={t} className="px-3 py-1.5 border border-border rounded font-mono text-[10px] text-text2 tracking-[0.08em] hover:border-accent hover:text-accent transition-all">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Terminal */}
          <div className="hide-mobile">
            <div className="terminal-card">
              <div className="flex items-center gap-2 px-4 py-3 bg-surface2 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="font-mono text-[11px] text-text3 tracking-[0.08em] mx-auto">abhishek_wani.json</span>
              </div>
              <div className="p-6 font-mono text-[13px] leading-[1.8] min-h-[320px]">
                <span className="text-text3">{"// Abhishek Wani — SDE Profile"}</span><br /><br />
                {"{"}<br />
                &nbsp;&nbsp;<span className="text-accent">"role"</span>: <span className="text-[#ffb86c]">"Specialist Programmer - L2"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"company"</span>: <span className="text-[#ffb86c]">"Infosys"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"exp"</span>: <span className="text-[#ffb86c]">"1 year 10 months"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"location"</span>: <span className="text-[#ffb86c]">"Bengaluru, India"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"education"</span>: <span className="text-[#ffb86c]">"B.Tech ECE, IIIT Allahabad"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"specialties"</span>: [<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#ffb86c]">"Agentic AI"</span>, <span className="text-[#ffb86c]">"RAG Pipelines"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#ffb86c]">"Full-Stack"</span>, <span className="text-[#ffb86c]">"Big Data"</span><br />
                &nbsp;&nbsp;],<br />
                &nbsp;&nbsp;<span className="text-accent">"leetcode"</span>: <span className="text-[#ffb86c]">"Knight · 2031"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"problems_solved"</span>: <span className="text-[#ff79c6]">2500</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"open_to"</span>: <span className="text-[#ffb86c]">"GenAI · SDE-2 · Research"</span><br />
                {"}"}<span className="t-cursor" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
