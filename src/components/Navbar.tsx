import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Button } from "./ui";

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/Abhishek001-1", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-wani-068392201/", Icon: FaLinkedinIn },
];

const LINKS = [
  ["Work", "#experience"],
  ["Education", "#education"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Wins", "#achievements"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <>
      <span className="scroll-edge" aria-hidden />
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-abyss/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6 lg:px-10">
          <a href="#hero" className="label flex items-center gap-2 text-sm text-ink">
            <span className="size-2 rounded-full bg-linear-to-br from-aurora-from to-aurora-to shadow-[0_0_10px_var(--accent)]" />
            Abhishek<span className="text-ink-faint">.dev</span>
          </a>
          <ul className="hidden gap-0.5 md:flex">
            {LINKS.map(([name, href]) => (
              <li key={href}>
                <a href={href} className="plate label rounded-md px-3 py-1.5 text-xs text-ink-muted transition-colors duration-[var(--dur-fast)] hover:text-ink">
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            {SOCIAL.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                className="plate grid size-9 place-items-center rounded-md text-ink-muted transition-colors duration-[var(--dur-fast)] hover:text-ink">
                <Icon size={16} />
              </a>
            ))}
            <Button variant="solid" className="ml-2" href="https://drive.google.com/file/d/1URumGjSMHtwQ91BSZaVt4cy-Kx9uns5K/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              Resume ↗
            </Button>
          </div>
        </div>
      </nav>
    </>
  );
}
