import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="section-wrapper bg-bg text-center relative overflow-hidden">
      <div className="ambient-field ambient-field-soft" />
      <div className="container-main relative z-10">
        <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-label justify-center">06 - Contact</div>
          <h2 className="section-title text-center">Let's Build Something</h2>
          <p className="text-[17px] text-text2 leading-relaxed mb-12 text-center">
            Open to GenAI engineer roles, SDE-1, SDE-2 positions, and interesting research collaborations. If you're working on something impactful, let's talk.
          </p>

          <div className="flex justify-center gap-5 flex-wrap mb-16">
            <a href="mailto:abhishekwani01@gmail.com" className="contact-link"><FaEnvelope /> Email</a>
            <a href="https://linkedin.com/in/abhishek-wani-068392201" target="_blank" rel="noopener noreferrer" className="contact-link"><FaLinkedinIn /> LinkedIn</a>
            <a href="https://github.com/Abhishek001-1" target="_blank" rel="noopener noreferrer" className="contact-link"><FaGithub /> GitHub</a>
          </div>

          <p className="font-mono text-[11px] text-text3 tracking-[0.08em] text-center">
            abhishekwani01@gmail.com / +91 88270 40484
          </p>
        </div>
      </div>
    </section>
  );
}
