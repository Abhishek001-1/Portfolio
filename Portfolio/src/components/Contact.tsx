export default function Contact() {
  return (
    <section id="contact" className="section-wrapper bg-bg text-center relative">
      <div className="glow-orb" style={{ width: 500, height: 500, background: "var(--color-accent)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.08 }} />
      <div className="container-main relative z-10">
        <div className="max-w-[640px] mx-auto">
          <div className="section-label justify-center">05 — Contact</div>
          <h2 className="section-title text-center">Let's Build Something</h2>
          <p className="text-[17px] text-text2 leading-relaxed mb-12">
            Open to GenAI engineer roles, SDE-2 positions, and interesting research collaborations. If you're working on something impactful — let's talk.
          </p>

          <div className="flex justify-center gap-5 flex-wrap mb-16">
            <a href="mailto:abhishekwani01@gmail.com" className="contact-link">✉ Email</a>
            <a href="https://linkedin.com/in/abhishek-wani-068392201" target="_blank" rel="noopener noreferrer" className="contact-link">⬡ LinkedIn</a>
            <a href="https://github.com/Abhishek001-1" target="_blank" rel="noopener noreferrer" className="contact-link">⌥ GitHub</a>
          </div>

          <p className="font-mono text-[11px] text-text3 tracking-[0.08em]">
            abhishekwani01@gmail.com · +91 88270 40484
          </p>
        </div>
      </div>
    </section>
  );
}
