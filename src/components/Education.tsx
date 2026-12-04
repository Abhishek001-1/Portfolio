import { Chip, Micro, Reveal, Section } from "./ui";

const EDUCATION = [
  {
    period: "Nov 2020 — Jun 2024 · Prayagraj",
    title: "B.Tech — Electronics & Communication",
    place: "Indian Institute of Information Technology, Allahabad",
    score: "CGPA 8.31",
    tags: ["DSA", "OOP", "Computer Networks", "Operating Systems", "DBMS", "Machine Learning", "Data Science"],
  },
  {
    period: "Class 12 · Bilaspur, CG",
    title: "Senior Secondary",
    place: "Kendriya Vidyalaya Bilaspur",
    score: "83.6%",
    tags: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  },
  {
    period: "Class 10 · Bilaspur, CG",
    title: "Secondary School",
    place: "Kendriya Vidyalaya Bilaspur",
    score: "CGPA 9.6 / 10",
    tags: ["Science", "Mathematics", "Social Science", "English", "Hindi"],
  },
];

export default function Education() {
  return (
    <Section id="education" index={2} label="Education" title="Where I studied">
      <div className="grid gap-4 lg:grid-cols-3">
        {EDUCATION.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.06} className="panel sheen flex flex-col gap-4 p-6">
            <Micro>{e.period}</Micro>
            <div className="flex flex-col gap-1.5">
              <h3 className="display-sm text-md text-ink">{e.title}</h3>
              <p className="copy-sm text-sm text-ink-muted">{e.place}</p>
            </div>
            <p className="data accent-text text-lg">{e.score}</p>
            <div className="rule mt-auto flex flex-wrap gap-1.5 pt-4">
              {e.tags.map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
