import { FaAward, FaBook, FaCode, FaGlobeAsia, FaLightbulb, FaMedal, FaTrophy } from "react-icons/fa";
import { useReveal } from "../hooks/useReveal";

const ACHIEVEMENTS = [
  { icon: FaTrophy, title: "Infosys Global Makeathon - Top 10 Finalist", desc: "Selected among top 10 finalist teams globally in the Infosys internal innovation hackathon." },
  { icon: FaMedal, title: "Leetcode Knight - 2031 Rating", desc: "Achieved Knight badge with peak rating of 2031. Global ranks of 427, 753, 763, 983 among 28K+ participants." },
  { icon: FaAward, title: "Meta Hackercup - Round 2 Qualifier", desc: "Qualified for Meta Hackercup Round 2 in both 2021 and 2023 with ranks 3234 and 3532." },
  { icon: FaGlobeAsia, title: "Google Kickstart - Global Rank 958", desc: "Secured global ranks of 958 and 1248 in Google Kickstart. Also qualified for Google Hash Code Round 2." },
  { icon: FaCode, title: "Codechef 4-Star - 1912 Rating", desc: "Peak rating of 1912 on CodeChef. Global ranks 92, 164, and 353 in competitive rounds." },
  { icon: FaCode, title: "Codeforces - Max Rating 1585 (Specialist)", desc: "Achieved Specialist rank with maximum rating of 1585. Global ranks of 326, 1741, and 1820 in competitive contests." },
  { icon: FaLightbulb, title: "2500+ Problems Solved", desc: "Solved over 2500 problems across Codeforces, Leetcode, Codechef, HackerEarth, and GFG." },
  { icon: FaBook, title: "Educator - AI for UI Development", desc: "Part of educator team teaching programmers how to leverage AI and modern tools to build user interfaces fast and efficiently." },
];

function AchievementCard({ achievement }: { achievement: (typeof ACHIEVEMENTS)[number] }) {
  const ref = useReveal();
  const Icon = achievement.icon;

  return (
    <div ref={ref} className="ach-card reveal">
      <div className="ach-icon">
        <Icon />
      </div>
      <div>
        <div className="font-display text-[15px] font-bold text-text mb-2">{achievement.title}</div>
        <div className="text-[13px] text-text2 leading-relaxed">{achievement.desc}</div>
      </div>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-wrapper bg-bg2">
      <div className="container-main">
        <div className="section-label">05 - Wins</div>
        <h2 className="section-title">Milestones & Rankings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement) => (
            <AchievementCard key={achievement.title} achievement={achievement} />
          ))}
        </div>
      </div>
    </section>
  );
}
