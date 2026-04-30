export default function Hero() {
  return (
    <section id="hero" className="hero-section min-h-screen flex items-center relative overflow-hidden">
      <div className="grid-bg" />
      <div className="ambient-field" />
      <div className="hero-line-accent" />

      <div className="container-main relative z-10 hero-container">
        <div className="hero-layout grid grid-cols-1 lg:grid-cols-[minmax(0,0.86fr)_minmax(460px,1.14fr)] gap-12 xl:gap-14 items-center">
          <div className="hero-copy flex flex-col gap-8">
            <div className="status-badge">
              <span
                className="w-2 h-2 rounded-full bg-accent2 flex-shrink-0 shadow-[0_0_14px_var(--color-accent2)]"
                style={{ animation: "pulse 2s infinite" }}
              />
              <span className="font-mono text-[11px] text-accent2 tracking-[0.20em] uppercase">
                Available for Opportunities
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="hero-title font-display text-[clamp(42px,4.1vw,64px)] font-extrabold leading-[0.92] tracking-normal">
                <span className="block text-text">ABHISHEK</span>
                <span className="block gradient-text">WANI</span>
              </h1>
              <p className="font-mono text-[12px] text-text3 tracking-[0.2em] uppercase mt-3">
                Software Engineer [ Specialist Programmer - L2 ]
              </p>
            </div>

            <p className="text-[15px] text-text2 leading-[1.85] max-w-[500px]">
              Full-stack developer (Python + React) specialising in Generative AI, agentic systems, and scalable applications. I build AI-driven platforms using FastAPI, React, and LLM frameworks, with experience in RAG pipelines, multilingual systems, and high-performance data solutions alongwith Azure and AWS deployments.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {[
                "Python",
                "ReactJS",
                "FastAPI",
                "TypeScript/Javascript",
                "RAG",
                "NodeJS",
                "MongoDB",
                "ReACT / AG2(Autogen)",
                "AWS / Azure",
                "LangChain",
                "Big Data",
                "C/C++",
                "MCP",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3.5 py-1.5 border border-border rounded-md font-mono text-[10px] text-text2 tracking-[0.08em] hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-200 cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-8 pt-2 border-t border-border/50">
              {[
                { val: "1y 10m", label: "Experience" },
                { val: "2500+", label: "Problems Solved" },
                { val: "AI System", label: "GenAI/AgenticAI" },
              ].map(({ val, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="font-display font-extrabold text-xl text-text">{val}</span>
                  <span className="font-mono text-[10px] text-text3 tracking-[0.1em] uppercase">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hide-mobile flex flex-col gap-6">
            {/* <Scene3D /> */}

            <div className="terminal-card">
              <div className="flex items-center gap-2 px-5 py-3.5 bg-surface2 border-b border-border">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="font-mono text-[11px] text-text3 tracking-[0.1em] mx-auto">abhishek_wani.json</span>
              </div>
              <div className="p-8 font-mono text-[13px] leading-[2]">
                <span className="text-text3">{"// Abhishek Wani - SDE Profile"}</span><br /><br />
                {"{"}<br />
                &nbsp;&nbsp;<span className="text-accent">"role"</span>: <span className="text-[#ffb86c]">"Specialist Programmer - L2 (Software Engineer)"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"company"</span>: <span className="text-[#ffb86c]">"Infosys"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"exp"</span>: <span className="text-[#ffb86c]">"1 year 10 months"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"location"</span>: <span className="text-[#ffb86c]">"Bengaluru, India"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"education"</span>: <span className="text-[#ffb86c]">"IIIT Allahabad - B.Tech ECE"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"specialties"</span>: [<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#ffb86c]">"Full Stack Development"</span>, <span className="text-[#ffb86c]">"Gen AI"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#ffb86c]">"Agentic AI"</span>, <span className="text-[#ffb86c]">"Big Data"</span>, <span className="text-[#ffb86c]">"Data Science"</span><br />
                &nbsp;&nbsp;],<br />
                &nbsp;&nbsp;<span className="text-accent">"leetcode"</span>: <span className="text-[#ffb86c]">"Knight / 2031"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"codeforces"</span>: <span className="text-[#ffb86c]">"Specialist / 1585"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"codechef"</span>: <span className="text-[#ffb86c]">"4 Star / 1912"</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"problems_solved"</span>: <span className="text-[#ff79c6]">2500+</span>,<br />
                &nbsp;&nbsp;<span className="text-accent">"open_to"</span>: <span className="text-[#ffb86c]">"SDE-1 / SDE-2 / GenAI-AgenticAI Developer / Research"</span><br />
                {"}"}<span className="t-cursor" />
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-border/40 bg-surface/50 backdrop-blur-sm">
              <span className="font-mono text-[10px] text-text3 tracking-[0.1em] uppercase">Status</span>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent2" style={{ animation: "pulse 2s infinite" }} />
                <span className="font-mono text-[11px] text-accent2">SDE-1 / SDE-2 / GenAI-AgenticAI Developer / Research</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
