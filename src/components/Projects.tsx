import { useReveal } from "../hooks/useReveal";

const PROJECTS = [
  {
    num: "001",
    title: "AI Multilingual Voice Assistant",
    desc: "Full-stack platform processing 50+ documents daily (PDF, DOCX, PNG, JPEG) with OCR achieving 95% text extraction accuracy. Multilingual TTS across 15+ languages for real-time semantic Q&A.",
    tech: ["React", "FastAPI", "LangChain", "OCR", "TTS", "NLP"],
    image: "/src/assets/ai-voice-assisstant.png",
  },
  {
    num: "002",
    title: "Agentic Data Quality Management",
    desc: "Multi-agent system built on AG2 with DQ Analysis, Triage, and Collaboration Agents. Integrated Databricks and Alation for automated data quality detection and Jira remediation.",
    tech: ["AG2", "Databricks", "Alation", "Python", "Jira API"],
    image: "/src/assets/agentic-data-quality.png",
  },
  {
    num: "003",
    title: "Expense Management App",
    desc: "Secure MERN-based app with JWT authentication for real-time expense tracking. Chart.js dashboards for trends plus an AI chatbot for querying financial data.",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
    github: "https://github.com/Abhishek001-1/Expense-Manager",
    image: "/src/assets/expense-management.png",
  },
  {
    num: "004",
    title: "Portfolio Website",
    desc: "Modern interactive portfolio built with React, TypeScript, Vite, Tailwind CSS, smooth reveal animations, and a polished dark developer-focused interface.",
    tech: ["React", "TypeScript", "Vite", "Tailwind", "Framer Motion"],
    github: "https://github.com/Abhishek001-1/Portfolio",
    image: "/src/assets/portfolio.png",
  },
  {
    num: "005",
    title: "HackerNews Feed",
    desc: "Simplified HackerNews dashboard showing top articles in reverse chronological order, with authentication, feed crawling, read state, and delete controls.",
    tech: ["JavaScript", "React", "Node.js", "MongoDB", "API"],
    github: "https://github.com/Abhishek001-1/HackerNews-feed-deploy",
    image: "/src/assets/hackernews-feed.png",
  },
  {
    num: "006",
    title: "CalorieQuest",
    desc: "Food calorie finder web app that helps users estimate nutrition details for meals through a simple search-driven interface.",
    tech: ["JavaScript", "Web App", "API", "Nutrition"],
    github: "https://github.com/Abhishek001-1/CalorieQuest",
    image: "/src/assets/calorie-quest.png",
  },
  {
    num: "007",
    title: "Chatopia",
    desc: "Communication app concept designed as a friendly digital space for conversations, idea sharing, and collaboration.",
    tech: ["JavaScript", "Node.js", "Chat App", "Frontend"],
    github: "https://github.com/Abhishek001-1/Chatopia",
    image: "/src/assets/chatopia.png",
  },
  {
    num: "008",
    title: "Dependency Analyzer",
    desc: "Developer tooling project focused on analyzing dependencies and improving codebase visibility for easier maintenance and debugging.",
    tech: ["Developer Tools", "Analysis", "Codebase", "Automation"],
    github: "https://github.com/Abhishek001-1/Dependency_analyzer",
    image: "/src/assets/dependency-analyzer.png",
  },
  {
    num: "009",
    title: "iNotebook",
    desc: "React-based note-taking app for creating, organizing, and managing personal notes in a clean web interface.",
    tech: ["React", "JavaScript", "CRA", "Notes App"],
    github: "https://github.com/Abhishek001-1/iNotebook",
    image: "/src/assets/inotebook.png",
  },
  {
    num: "010",
    title: "Graph Visualizer",
    desc: "Python project for visualizing graph structures and algorithmic behavior, useful for understanding traversal and graph concepts.",
    tech: ["Python", "Graphs", "Algorithms", "Visualization"],
    github: "https://github.com/Abhishek001-1/Graph_Visualizer",
    image: "/src/assets/graph-visualizer.png",
  },
  {
    num: "011",
    title: "Sudoku Solver",
    desc: "Python Tkinter GUI that solves 9x9 Sudoku puzzles using backtracking and recursion from user-provided board inputs.",
    tech: ["Python", "Tkinter", "Backtracking", "Recursion"],
    github: "https://github.com/Abhishek001-1/Sudoku_Solver",
    image: "/src/assets/sudoku-solver.png",
  },
  {
    num: "012",
    title: "Sorting Algorithm Visualizer",
    desc: "Interactive visualizer for Bubble Sort, Merge Sort, Insertion Sort, and Selection Sort with adjustable animation speed.",
    tech: ["Python", "Tkinter", "Sorting", "Visualization"],
    github: "https://github.com/Abhishek001-1/Sorting-Algorithm-Visualizer",
    image: "/src/assets/sorting-visualizer.png",
  },
  {
    num: "013",
    title: "Stock News Alert",
    desc: "Automation script that monitors selected company stock movement and sends phone alerts when price changes cross configured thresholds.",
    tech: ["Python", "Stock API", "News API", "Alerts"],
    github: "https://github.com/Abhishek001-1/Stock-news-alert",
    image: "/src/assets/stock-news.png",
  },
  {
    num: "014",
    title: "Space Invaders",
    desc: "Classic arcade-style Space Invaders game built in Python with Pygame, focused on gameplay loops, movement, and collision handling.",
    tech: ["Python", "Pygame", "Game Dev", "2D"],
    github: "https://github.com/Abhishek001-1/Space-invaders",
    image: "/src/assets/space-invaders.png",
  },
];

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  const ref = useReveal();

  const content = (
    <>
      <div className="project-card-sheen" />
      <div className="project-orbit">
        <span />
        <span />
      </div>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-link"
          aria-label={`Open ${project.title} on GitHub`}
        />
      )}
      {project.image && (
        <div className="mb-4 rounded-lg overflow-hidden h-40 bg-bg3">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="font-mono text-[11px] text-text3 tracking-[0.1em] mb-5">{"// "}{project.num}</div>
      <div className="font-display text-xl font-bold text-text mb-3 leading-snug">{project.title}</div>
      <p className="text-sm text-text2 leading-relaxed mb-6">{project.desc}</p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="px-2.5 py-1 bg-accent2/5 border border-accent2/15 rounded font-mono text-[10px] text-accent2 tracking-[0.06em]">{t}</span>
        ))}
      </div>
    </>
  );

  return (
    <div ref={ref} className={`proj-card reveal ${project.github ? "proj-card-clickable" : ""}`}>
      {content}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper bg-bg2">
      <div className="container-main">
        <div className="section-label">03 - Projects</div>
        <h2 className="section-title">Things I've Shipped</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.num} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
