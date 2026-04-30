import { useReveal } from "../hooks/useReveal";

const EDUCATION = [
  {
    period: "NOV 2020 - JUNE 2024 / PRAYAGRAJ",
    title: "B.Tech - Electronics & Communication Engineering",
    place: "Indian Institute of Information Technology, Allahabad",
    score: "CGPA: 8.31",
    tags: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Computer Networks",
      "Operating Systems",
      "Database Management Systems",
      "Machine Learning",
      "Data Science",
    ],
  },
  {
    period: "CLASS 12 / BILASPUR, CG",
    title: "Senior Secondary",
    place: "Kendriya Vidyalaya Bilaspur",
    score: "83.6%",
    tags: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  },
  {
    period: "CLASS 10 / BILASPUR, CG",
    title: "Secondary School",
    place: "Kendriya Vidyalaya Bilaspur",
    score: "CGPA: 9.6 / 10",
    tags: ["Science", "Mathematics", "Social Science", "English", "Hindi"],
  },
];

function EducationCard({ item }: { item: (typeof EDUCATION)[number] }) {
  const ref = useReveal();

  return (
    <div ref={ref} className="education-card depth-panel depth-panel-compact reveal">
      <div className="font-mono text-[11px] text-accent2 tracking-[0.1em] mb-4">{item.period}</div>
      <div className="font-display text-lg font-bold text-text mb-3">{item.title}</div>
      <div className="text-sm text-text2 leading-relaxed">
        {item.place} / <span className="text-accent font-semibold">{item.score}</span>
      </div>
      <div className="education-tags flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span key={tag} className="exp-tag education-tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section-wrapper bg-bg2">
      <div className="container-main">
        <div className="section-label">02 - Education</div>
        <h2 className="section-title">Where I Studied</h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.925fr_0.925fr] gap-6">
          {EDUCATION.map((item) => (
            <EducationCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
