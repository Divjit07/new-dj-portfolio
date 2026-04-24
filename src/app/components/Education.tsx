"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const coursework = [
  "Machine Learning",
  "Deep Learning",
  "Big Data 1 & 2",
  "Data Analytics",
  "Business Intelligence",
  "Advanced Java",
  "Web Frameworks 1 & 2",
  "Database Design & SQL",
  "Oracle DB",
  "SQL Server Admin",
  "Advanced OS",
  "Capstone Project",
  "Project Management",
];

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="education" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4 block">
            Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Diploma — Information Technology
              </h3>
              <p className="text-[var(--accent-light)] font-medium">
                Humber Polytechnic
              </p>
              <p className="text-sm text-[#888]">Toronto, ON</p>
            </div>
            <div className="text-right">
              <div className="inline-block px-4 py-2 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/20">
                <span className="text-2xl font-bold gradient-text">86.7%</span>
                <p className="text-xs text-[#888] mt-0.5">Cumulative GPA</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-8 text-sm text-[#999]">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              Sept 2024 – Apr 2026
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Expected Graduation: June 19, 2026
            </span>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-wider text-[#888] mb-4">
              Relevant Coursework
            </h4>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course, i) => (
                <motion.span
                  key={course}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.04 }}
                  className="px-3 py-1.5 text-xs rounded-full bg-white/5 text-[#aaa] border border-white/5 hover:border-[var(--accent)]/30 hover:text-white transition-all cursor-default"
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 glass-card rounded-2xl p-8"
        >
          <h4 className="text-sm uppercase tracking-wider text-[#888] mb-6">
            Additional
          </h4>
          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <h5 className="text-white font-medium mb-2">Languages</h5>
              <p className="text-sm text-[#999]">English (Fluent)</p>
              <p className="text-sm text-[#999]">Punjabi (Native)</p>
            </div>
            <div>
              <h5 className="text-white font-medium mb-2">Soft Skills</h5>
              <p className="text-sm text-[#999]">
                Agile/Scrum, Technical Documentation, Team Leadership
                (6-member), Fast Learner
              </p>
            </div>
            <div>
              <h5 className="text-white font-medium mb-2">Interests</h5>
              <p className="text-sm text-[#999]">
                AI & Emerging Tech, MCP Ecosystems, Open-Source, UI/UX Design,
                FinTech, Cloud Architecture
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
