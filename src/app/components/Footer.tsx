"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-[#666]"
        >
          &copy; {new Date().getFullYear()} Divjit Singh. All rights reserved.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          {[
            { href: "https://github.com/Divjit07", label: "GitHub" },
            {
              href: "https://www.linkedin.com/in/divjit-singh",
              label: "LinkedIn",
            },
            { href: "mailto:divjitsingh2001@yahoo.com", label: "Email" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="text-sm text-[#666] hover:text-[var(--accent-light)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-[#444]"
        >
          Built with Next.js, Three.js & Framer Motion
        </motion.p>
      </div>
    </footer>
  );
}
