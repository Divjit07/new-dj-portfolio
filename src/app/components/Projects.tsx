"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const projects = [
  {
    title: "LLM Cost Autopilot",
    subtitle: "AI Routing & Cost Optimization Engine",
    description:
      "Intelligent LLM routing layer that classifies prompt complexity using a custom Scikit-learn classifier and routes requests to the cheapest capable model. Achieved 60%+ cost reduction with auto-escalation and self-improving feedback loops.",
    tech: [
      "Python",
      "FastAPI",
      "OpenAI",
      "Anthropic",
      "Scikit-learn",
      "Docker",
      "SQLite",
      "Streamlit",
    ],
    highlights: [
      "60%+ cost reduction vs single-model deployment",
      "Self-improving classifier via feedback loop",
      "Production-grade FastAPI service with Docker",
      "Real-time cost dashboard with Streamlit",
    ],
    gradient: "from-violet-600 to-indigo-600",
    accentColor: "#6366f1",
    icon: "🤖",
    link: null,
    github: "https://github.com/Divjit07",
  },
  {
    title: "College Scheduler",
    subtitle: "Enterprise Timetable Management System",
    description:
      "Scheduling conflict resolution engine with constraint-satisfaction algorithms, supporting 1,000+ academic placements. Features RBAC, GDPR-ready audit logging, and intelligent auto-scheduling with full undo/rollback.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Neon PostgreSQL",
      "Prisma",
      "Better Auth",
      "Playwright",
    ],
    highlights: [
      "1,000+ course placements with conflict resolution",
      "Serverless Neon PostgreSQL with Prisma ORM",
      "Public REST API with Bearer token auth",
      "RBAC with middleware-enforced authorization",
    ],
    gradient: "from-blue-600 to-cyan-600",
    accentColor: "#06b6d4",
    icon: "📅",
    link: null,
    github: "https://github.com/Divjit07",
  },
  {
    title: "MarketWatch",
    subtitle: "Real-Time Stock & Investment Tracker",
    description:
      "Full-stack investor platform with Firebase Auth, live financial APIs for real-time stock prices, interactive dashboards with price history, volume trends, and personalized watchlists.",
    tech: [
      "JavaScript",
      "Firebase Auth",
      "Firestore",
      "REST APIs",
      "Vercel",
    ],
    highlights: [
      "Real-time stock prices & market data",
      "Firebase Auth with session management",
      "Interactive dashboards & watchlists",
      "Deployed on Vercel",
    ],
    gradient: "from-emerald-600 to-teal-600",
    accentColor: "#10b981",
    icon: "📈",
    link: null,
    github: "https://github.com/Divjit07",
  },
  {
    title: "AutoShop Pro",
    subtitle: "Vehicle Management SaaS Platform",
    description:
      "Multi-tenant SaaS platform for automotive repair shops — inventory management, work orders, customer records, and invoicing. Real-time tracking with role-based dashboards.",
    tech: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Firebase",
      "REST API",
    ],
    highlights: [
      "Multi-tenant architecture from scratch",
      "Real-time inventory with low-stock alerts",
      "Billing engine with automated reports",
      "Dockerized dev-to-production pipeline",
    ],
    gradient: "from-orange-600 to-red-600",
    accentColor: "#f59e0b",
    icon: "🔧",
    link: null,
    github: "https://github.com/Divjit07",
  },
  {
    title: "RoomieMatch",
    subtitle: "Student Housing Platform",
    description:
      "Secure student housing matching platform with real-time messaging, multi-filter matching algorithm, and admin dashboard. Built in a 4-developer agile team.",
    tech: ["Laravel", "PHP 8+", "MySQL", "Tailwind CSS", "Docker", "Blade"],
    highlights: [
      "Multi-filter matching algorithm",
      "Real-time contact & messaging system",
      "Admin dashboard for listing moderation",
      "PSR-12 standards, Docker containerized",
    ],
    gradient: "from-pink-600 to-rose-600",
    accentColor: "#ec4899",
    icon: "🏠",
    link: null,
    github: "https://github.com/Divjit07",
  },
  {
    title: "Airbnb Neo",
    subtitle: "Listing Management System",
    description:
      "Full CRUD listing platform with pagination, search/filter, session-based favorites, and form validation. RESTful endpoints with Mongoose ODM for MongoDB.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Postman",
      "Vercel",
    ],
    highlights: [
      "Full CRUD with pagination & search",
      "Session-based favorites system",
      "RESTful API design with Mongoose",
      "Deployed on Vercel",
    ],
    gradient: "from-red-500 to-pink-500",
    accentColor: "#ef4444",
    icon: "🏡",
    link: null,
    github: "https://github.com/Divjit07",
  },
  {
    title: "Franck Muller Smurfette",
    subtitle: "Luxury Watch Landing Page",
    description:
      "High-fidelity luxury watch brand experience with Three.js 3D product renders, Framer Motion scroll animations, and pixel-perfect responsive layouts.",
    tech: ["React", "Three.js", "Framer Motion", "Figma", "CSS3", "Netlify"],
    highlights: [
      "Three.js 3D product renders",
      "Framer Motion scroll animations",
      "Figma-designed, pixel-perfect UI",
      "Deployed on Netlify",
    ],
    gradient: "from-amber-500 to-yellow-500",
    accentColor: "#f59e0b",
    icon: "⌚",
    link: "https://franck-muller-smurfette.netlify.app",
    github: "https://github.com/Divjit07",
  },
  {
    title: "Puma Nitro Elite",
    subtitle: "Speed Series E-Commerce Platform",
    description:
      "E-commerce platform for Puma's Nitro Elite series with interactive cart systems, reservation flows, and immersive product showcases.",
    tech: ["React", "Framer Motion", "HTML5", "CSS3", "Vercel"],
    highlights: [
      "Interactive cart & reservation system",
      "Dynamic product showcases",
      "Responsive across all breakpoints",
      "Deployed on Vercel",
    ],
    gradient: "from-green-500 to-emerald-500",
    accentColor: "#22c55e",
    icon: "👟",
    link: "https://puma-nitro-elite.vercel.app",
    github: "https://github.com/Divjit07",
  },
  {
    title: "Navaan Sandhu Waymaker",
    subtitle: "Artist Platform",
    description:
      "Artist platform for Navaan Sandhu with immersive animations, music previews, and responsive brand experience designed in Figma.",
    tech: ["React", "Framer Motion", "Figma", "HTML5", "CSS3", "Vercel"],
    highlights: [
      "Immersive artist brand experience",
      "Framer Motion animations",
      "Figma-designed UI/UX",
      "Deployed on Vercel",
    ],
    gradient: "from-purple-500 to-violet-500",
    accentColor: "#8b5cf6",
    icon: "🎵",
    link: "https://navaan-sandhu-waymaker.vercel.app",
    github: "https://github.com/Divjit07",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="glass-card rounded-2xl overflow-hidden group"
    >
      <div
        className={`h-2 bg-gradient-to-r ${project.gradient}`}
      />
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl">{project.icon}</span>
              <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent-light)] transition-colors">
                {project.title}
              </h3>
            </div>
            <p
              className="text-sm font-medium"
              style={{ color: project.accentColor }}
            >
              {project.subtitle}
            </p>
          </div>
          <div className="flex gap-2">
            {project.link && (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#888] hover:text-white transition-all"
                aria-label={`Visit ${project.title}`}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </motion.a>
            )}
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#888] hover:text-white transition-all"
              aria-label={`GitHub for ${project.title}`}
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </motion.a>
          </div>
        </div>

        <p className="text-[#999] text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="space-y-2 mb-5">
          {project.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-2 text-xs text-[#aaa]"
            >
              <span style={{ color: project.accentColor }} className="mt-0.5">
                ▸
              </span>
              {highlight}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] px-2 py-1 rounded-full border border-white/10 text-[#888]"
            >
              {t}
            </span>
          ))}
        </div>

        {project.link && (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className={`mt-5 block text-center py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r ${project.gradient} text-white opacity-90 hover:opacity-100 transition-opacity`}
          >
            View Live Site →
          </motion.a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" className="relative py-32 px-6" ref={ref}>
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[#888] max-w-xl mx-auto">
            Production-deployed applications across full-stack web, cloud,
            AI, and analytics
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
