import { Chip, Reveal, Section } from "./ui";

type Project = { title: string; desc: string; tech: string[]; image: string; link?: string; featured?: boolean };

const PROJECTS: Project[] = [
  {
    title: "RideSaathi",
    desc: "A voice-first, multilingual companion for auto and cab rides in India. When passenger and driver don't share a language, the passenger speaks naturally and RideSaathi translates each finished sentence for the other person — by voice or on screen — keeping landmarks and rupee amounts exactly as spoken. It doesn't book rides or show prices; it only helps two people understand each other.",
    tech: ["Voice-first", "Speech translation", "Multilingual", "Indian languages"],
    image: "/assets/RideSaathi.png",
    link: "https://ridesaathi-y082.onrender.com/",
    featured: true,
  },
  {
    title: "TaskForge AI",
    desc: "An AI-powered interview preparation workspace for developers. Combines daily practice tracking, resume-aware coaching, progress analytics and personalized goal suggestions, so users prepare for technical interviews with more focus and less guesswork.",
    tech: ["AI coaching", "Resume-aware", "Progress analytics", "Goal planning"],
    image: "/assets/taskforge.png",
    link: "https://github.com/Abhishek001-1/Taskforge",
    featured: true,
  },
  {
    title: "AI Multilingual Voice Assistant",
    desc: "Full-stack platform processing 50+ documents daily (PDF, DOCX, PNG, JPEG) with OCR at 95% text extraction accuracy. Multilingual TTS across 15+ languages for real-time semantic Q&A.",
    tech: ["React", "FastAPI", "LangChain", "OCR", "TTS", "NLP"],
    image: "/assets/ai-voice-assisstant.png",
  },
  {
    title: "Agentic Data Quality Management",
    desc: "Multi-agent system on AG2 with DQ Analysis, Triage and Collaboration agents. Integrates Databricks and Alation for automated data quality detection and Jira remediation.",
    tech: ["AG2", "Databricks", "Alation", "Python", "Jira API"],
    image: "/assets/agentic-data-quality.png",
  },
  {
    title: "Expense Management App",
    desc: "Secure MERN app with JWT auth for real-time expense tracking, Chart.js trend dashboards and an AI chatbot for querying financial data.",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
    link: "https://github.com/Abhishek001-1/Expense-Manager",
    image: "/assets/expense-management.png",
  },
  {
    title: "Portfolio Website",
    desc: "This site — React, TypeScript, Vite and Tailwind v4 on a token-driven dark design system with motion reveals.",
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Framer Motion"],
    link: "https://github.com/Abhishek001-1/Portfolio",
    image: "/assets/portfolio.png",
  },
  {
    title: "HackerNews Feed",
    desc: "Simplified HackerNews dashboard with top articles in reverse chronological order, authentication, feed crawling, read state and delete controls.",
    tech: ["JavaScript", "React", "Node.js", "MongoDB"],
    link: "https://github.com/Abhishek001-1/HackerNews-feed-deploy",
    image: "/assets/hackernews-feed.png",
  },
  {
    title: "CalorieQuest",
    desc: "Food calorie finder that estimates nutrition details for meals through a simple search-driven interface.",
    tech: ["JavaScript", "Web App", "API"],
    link: "https://github.com/Abhishek001-1/CalorieQuest",
    image: "/assets/calorie-quest.png",
  },
  {
    title: "Chatopia",
    desc: "Communication app designed as a friendly digital space for conversations, idea sharing and collaboration.",
    tech: ["JavaScript", "Node.js", "Chat"],
    link: "https://github.com/Abhishek001-1/Chatopia",
    image: "/assets/chatopia.png",
  },
  {
    title: "Dependency Analyzer",
    desc: "Developer tool that analyzes dependencies and improves codebase visibility for easier maintenance and debugging.",
    tech: ["Developer Tools", "Analysis", "Automation"],
    link: "https://github.com/Abhishek001-1/Dependency_analyzer",
    image: "/assets/dependency-analyzer.png",
  },
  {
    title: "iNotebook",
    desc: "React note-taking app for creating, organizing and managing personal notes in a clean web interface.",
    tech: ["React", "JavaScript"],
    link: "https://github.com/Abhishek001-1/iNotebook",
    image: "/assets/inotebook.png",
  },
  {
    title: "Graph Visualizer",
    desc: "Visualizes graph structures and algorithm behaviour to make traversal and graph concepts intuitive.",
    tech: ["Python", "Graphs", "Algorithms"],
    link: "https://github.com/Abhishek001-1/Graph_Visualizer",
    image: "/assets/graph-visualizer.png",
  },
  {
    title: "Sudoku Solver",
    desc: "Tkinter GUI that solves 9×9 Sudoku puzzles with backtracking from user-provided boards.",
    tech: ["Python", "Tkinter", "Backtracking"],
    link: "https://github.com/Abhishek001-1/Sudoku_Solver",
    image: "/assets/sudoku-solver.png",
  },
  {
    title: "Sorting Algorithm Visualizer",
    desc: "Interactive visualizer for Bubble, Merge, Insertion and Selection sort with adjustable animation speed.",
    tech: ["Python", "Tkinter", "Visualization"],
    link: "https://github.com/Abhishek001-1/Sorting-Algorithm-Visualizer",
    image: "/assets/sorting-visualizer.png",
  },
  {
    title: "Stock News Alert",
    desc: "Monitors selected stocks and sends phone alerts with related news when price moves cross configured thresholds.",
    tech: ["Python", "Stock API", "News API"],
    link: "https://github.com/Abhishek001-1/Stock-news-alert",
    image: "/assets/stock-news.png",
  },
  {
    title: "Space Invaders",
    desc: "Arcade-style shooter in Python with Pygame — game loop, movement and collision handling.",
    tech: ["Python", "Pygame", "2D"],
    link: "https://github.com/Abhishek001-1/Space-invaders",
    image: "/assets/space-invaders.png",
  },
];

function ProjectCard({ p, n }: { p: Project; n: number }) {
  const link = p.link ? { href: p.link, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a {...link} className={`panel sheen group flex h-full flex-col overflow-hidden ${p.link ? "plate interactive" : ""}`}>
      <div className={`overflow-hidden border-b border-hairline bg-card ${p.featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="size-full object-cover object-top opacity-90 transition duration-[var(--dur-slow)] ease-glide group-hover:scale-[1.03] group-hover:opacity-100"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-3">
            <span className="data text-micro text-ink-ghost">{String(n).padStart(3, "0")}</span>
            {p.featured && <span className="micro accent-text">New</span>}
          </span>
          {p.link && (
            <span className="text-xs text-ink-faint transition-colors group-hover:text-ink">
              {p.link.includes("github.com") ? "GitHub" : "Live demo"} ↗
            </span>
          )}
        </div>
        <h3 className={`display-sm text-ink ${p.featured ? "text-lg" : "text-md"}`}>{p.title}</h3>
        <p className={`copy-sm flex-1 text-sm text-ink-muted ${p.featured ? "max-w-[68ch]" : ""}`}>{p.desc}</p>
        <div className="flex flex-wrap gap-1.5 pt-2">
          {p.tech.map((t) => <Chip key={t}>{t}</Chip>)}
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <Section id="projects" index={3} label="Projects" title="Things I've shipped">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.06} className={p.featured ? "md:col-span-2 lg:col-span-3" : "lg:col-span-2"}>
            <ProjectCard p={p} n={i + 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
