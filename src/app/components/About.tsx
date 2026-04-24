"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "GPA", value: "86.7", suffix: "%" },
  { label: "Projects Deployed", value: "8", suffix: "+" },
  { label: "Tech Stack", value: "40", suffix: "+" },
  { label: "Cost Reduction", value: "60", suffix: "%" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold">
            Building the <span className="gradient-text">Future</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[#bbb] leading-relaxed mb-6 text-lg">
              Innovative IT graduate from Humber Polytechnic with a portfolio of
              production-deployed applications across full-stack web, cloud
              infrastructure, AI systems, and data analytics.
            </p>
            <p className="text-[#999] leading-relaxed mb-6">
              Proficient in an enterprise-grade stack — React, Next.js,
              TypeScript, Node.js, PHP/Laravel, Flutter, AWS, Docker, Firebase,
              and MCP server integrations — architecting scalable solutions from
              Figma wireframe to live deployment.
            </p>
            <p className="text-[#999] leading-relaxed">
              Experienced in agile teams, RESTful APIs, machine learning
              pipelines, and secure authentication. Passionate about building
              software that solves real problems at scale.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(99,102,241,0.4)",
                }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="text-sm text-[#888]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
