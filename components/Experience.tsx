"use client";

import { motion } from "framer-motion";

const easeInOut = { duration: 0.6, ease: [0.42, 0, 0.58, 1] as const };

const jobs = [
  {
    company: "Iifetech Pvt. Ltd",
    role: "Software Engineer",
    period: "May 2024 — Present",
    summary: "Building scalable web applications with focus on frontend and backend development, API integration, and Agile delivery.",
  },
  {
    company: "Zappian Pvt. Limited",
    role: "Software Engineer",
    period: "Apr 2023 — Apr 2024",
    summary: "Developed and maintained full-stack features for enterprise products, working with React, Node.js, and cloud services.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative z-10 border-t border-white/5 bg-[#0c0a14]/80 py-24 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={easeInOut}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-indigo-400"
        >
          Experience
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...easeInOut, delay: 0.1 }}
          className="mb-16 text-4xl font-bold text-white sm:text-5xl"
        >
          Where I&apos;ve worked
        </motion.h3>
        <div className="space-y-12">
          {jobs.map((job, i) => (
            <motion.article
              key={job.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.42, 0, 0.58, 1], delay: i * 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-indigo-500/30 hover:bg-white/[0.07]"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="text-xl font-semibold text-white">{job.role}</h4>
                <span className="text-sm text-indigo-400">{job.period}</span>
              </div>
              <p className="mt-2 text-lg font-medium text-zinc-300">{job.company}</p>
              <p className="mt-4 text-zinc-400">{job.summary}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
