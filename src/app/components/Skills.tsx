"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skillCategories = [
  {
    title: "Languages",
    icon: "⟨/⟩",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "PHP",
      "Java",
      "SQL",
      "Dart",
      "HTML5",
      "CSS3",
      "Bash",
    ],
    color: "#6366f1",
  },
  {
    title: "Frontend & Mobile",
    icon: "◻",
    skills: [
      "React.js",
      "Next.js",
      "Flutter",
      "Three.js",
      "Framer Motion",
      "Tailwind CSS",
      "shadcn/ui",
      "Angular",
      "Figma",
    ],
    color: "#a855f7",
  },
  {
    title: "Backend & APIs",
    icon: "⚙",
    skills: [
      "Node.js",
      "Express.js",
      "Laravel",
      "REST APIs",
      "GraphQL",
      "MCP Server",
      "MVC Architecture",
    ],
    color: "#ec4899",
  },
  {
    title: "Cloud & DevOps",
    icon: "☁",
    skills: [
      "AWS (EC2, S3, Lambda)",
      "Firebase",
      "Docker",
      "Vercel",
      "Netlify",
      "Neon PostgreSQL",
      "CI/CD",
    ],
    color: "#f59e0b",
  },
  {
    title: "AI & Machine Learning",
    icon: "🧠",
    skills: [
      "LLM Integration",
      "OpenAI",
      "Anthropic",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Deep Learning",
      "Big Data",
      "Streamlit",
    ],
    color: "#10b981",
  },
  {
    title: "Databases",
    icon: "◎",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Oracle DB",
      "SQL Server",
      "Firestore",
      "Prisma ORM",
      "Mongoose",
    ],
    color: "#06b6d4",
  },
  {
    title: "Security & Auth",
    icon: "🔒",
    skills: [
      "JWT",
      "OAuth 2.0",
      "RBAC",
      "Better Auth",
      "Session Management",
      "Data Encryption",
    ],
    color: "#ef4444",
  },
  {
    title: "Tools & Practices",
    icon: "⚡",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Vitest",
      "Playwright",
      "Jest",
      "Agile/Scrum",
      "Technical Docs",
    ],
    color: "#8b5cf6",
  },
];

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="relative py-32 px-6" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[var(--accent)]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4 block">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xl w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${category.color}15` }}
                >
                  {category.icon}
                </span>
                <h3
                  className="font-semibold text-sm"
                  style={{ color: category.color }}
                >
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-[#aaa] hover:bg-white/10 hover:text-white transition-all cursor-default"
                  >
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
