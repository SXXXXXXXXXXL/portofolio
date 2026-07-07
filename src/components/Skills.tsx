"use client";
import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Front-End & UI/UX",
      skills: ["React", "Next.js", "Vue.js", "JavaScript", "HTML5", "Tailwind CSS", "Bootstrap", "Figma"]
    },
    {
      title: "Back-End & Database",
      skills: ["Node.js", "Express.js", "Golang", "PHP", "MySQL", "PostgreSQL", "Prisma"]
    },
    {
      title: "Business Analysis & QA",
      skills: ["Agile Scrum", "Requirement Gathering", "SDLC", "Blackbox Testing", "UAT", "Load Testing"]
    },
    {
      title: "Tools & DevOps",
      skills: ["Git/GitHub", "Docker", "Postman", "Technical Writing", "Trello"]
    }
  ];

  return (
    <section className="py-24 px-6 relative z-10" id="skills">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight mb-12 text-center">Technical Arsenal</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div key={idx} className="glass-panel p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-200/50 pb-2">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="text-xs font-semibold px-2.5 py-1 bg-white/40 text-gray-700 rounded border border-white/50">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
