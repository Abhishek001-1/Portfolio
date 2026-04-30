const NAV_LINKS = [
  { name: "WORK", href: "#experience" },
  { name: "EDUCATION", href: "#education" },
  { name: "PROJECTS", href: "#projects" },
  { name: "SKILLS", href: "#skills" },
  { name: "WINS", href: "#achievements" },
  { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/85 backdrop-blur-[20px]">
      <div className="container-main flex items-center justify-center gap-12 h-16">
        <div className="font-mono text-base text-accent2 tracking-[0.1em] font-bold">
          AW<span className="text-text3">.dev</span>
        </div>
        <ul className="hidden md:flex gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="font-mono text-[12px] text-text2 no-underline tracking-[0.12em] uppercase relative transition-colors duration-200 hover:text-text after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-px after:bg-accent after:scale-x-0 after:transition-transform after:duration-200 after:origin-left hover:after:scale-x-100"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
