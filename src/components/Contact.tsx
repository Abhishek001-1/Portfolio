import { Button, Micro, Reveal } from "./ui";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full max-w-6xl scroll-mt-14 px-6 py-24 lg:px-10">
      <Reveal className="bloom">
        <div className="panel sheen flex flex-col items-center gap-6 px-8 py-16 text-center">
          <Micro>06 · Contact</Micro>
          <h2 className="display text-lustre text-2xl lg:text-3xl">Let's build something</h2>
          <p className="copy max-w-[52ch] text-base text-ink-muted">
            Open to AI engineer, SDE-1 and SDE-2 roles, and interesting research collaborations. If you're working on something impactful, let's talk.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="solid" href="mailto:abhishekwani01@gmail.com">Email ↗</Button>
            <Button href="https://www.linkedin.com/in/abhishek-wani-068392201/" {...ext}>LinkedIn ↗</Button>
            <Button href="https://github.com/Abhishek001-1" {...ext}>GitHub ↗</Button>
          </div>
          <p className="data text-xs text-ink-faint">abhishekwani01@gmail.com · +91 88270 40484</p>
        </div>
      </Reveal>
    </section>
  );
}
