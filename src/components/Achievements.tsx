import { Micro, Reveal, Section } from "./ui";

const ACHIEVEMENTS = [
  ["Infosys Global Makeathon", "Top 10", "Top 10 finalist team globally in the Infosys internal innovation hackathon."],
  ["LeetCode Knight", "2031", "Peak rating 2031. Global ranks 427, 753, 763 and 983 among 28K+ participants."],
  ["Meta Hacker Cup", "Round 2", "Qualified for Round 2 in 2021 and 2023, with ranks 3234 and 3532."],
  ["Google Kickstart", "#958", "Global ranks 958 and 1248. Also qualified for Google Hash Code Round 2."],
  ["CodeChef 4★", "1912", "Peak rating 1912, with global ranks 92, 164 and 353 in rated rounds."],
  ["Codeforces Specialist", "1585", "Max rating 1585, with global ranks 326, 1741 and 1820."],
  ["Problems solved", "2500+", "Across Codeforces, LeetCode, CodeChef, HackerEarth and GFG."],
  ["Educator · AI for UI", "Mysore", "Taught developers to use AI and modern tooling to build user interfaces fast."],
];

export default function Achievements() {
  return (
    <Section id="achievements" index={5} label="Wins" title="Milestones & rankings">
      <Reveal className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map(([title, stat, desc]) => (
          <div key={title} className="flex flex-col gap-3 bg-slate p-6">
            <Micro>{title}</Micro>
            <p className="data text-xl leading-none text-ink">{stat}</p>
            <p className="copy-sm text-xs text-ink-muted">{desc}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
