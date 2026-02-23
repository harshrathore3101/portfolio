"use client";

import { motion } from "framer-motion";
import { Skills3DCanvas } from "./Skills3DCanvas";

const scrollTransition = { duration: 0.6, ease: [0.42, 0, 0.58, 1] as const };

const categories = [
  {
    title: "Languages & Frameworks",
    items: ["JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "Express", "MongoDB", "MySQL", "HTML", "CSS", "Material UI"],
  },
  {
    title: "Tools & Platforms",
    items: ["GitHub", "GitLab", "VS Code", "Jira", "Slack", "MongoDB Compass", "Amazon EC2", "S3", "Figma", "Adobe XD"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative z-10 border-t border-white/5 bg-[#0c0a14]/80 py-24 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={scrollTransition}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-indigo-400"
        >
          Skills
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...scrollTransition, delay: 0.1 }}
          className="mb-12 text-4xl font-bold text-white sm:text-5xl"
        >
          Technical stack
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...scrollTransition, delay: 0.15 }}
          className="mb-14"
        >
          <Skills3DCanvas />
          <p className="mt-4 text-center text-xs text-zinc-500">
            JS · TS · React · Next · Node · Express · MongoDB · MySQL · HTML · CSS · Material UI
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...scrollTransition, delay: 0.1 * (i + 1) }}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              <h4 className="mb-6 text-lg font-semibold text-white">{cat.title}</h4>
              <div className="flex flex-wrap gap-3">
                {cat.items.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: [0.42, 0, 0.58, 1], delay: 0.02 * j }}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
