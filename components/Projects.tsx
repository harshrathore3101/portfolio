"use client";

import { motion } from "framer-motion";

const easeInOut = { duration: 0.6, ease: [0.42, 0, 0.58, 1] as const };

const projects = [
  {
    title: "QnAI — Natural Language to SQL Engine",
    tag: "AI / DATA",
    description:
      "Intelligent query assistant that translates plain English into SQL using OpenAI. Interactive data viz with ECharts, role-based access, query history & schema-aware context.",
    stack: "React, TypeScript, ECharts · Node.js, Express, MongoDB · OpenAI GPT-4",
    impact: "Designed DB architecture, built prompt pipeline, reduced time-to-insight to under 30 seconds.",
    gradient: "from-cyan-500/20 to-blue-600/20",
    border: "border-cyan-500/30",
  },
  {
    title: "Golf District — Tee-Time Booking Platform",
    tag: "SAAS / BOOKING",
    description:
      "Full-featured tee-time reservation platform with real-time availability, Hyperswitch payments, Twilio SMS, admin dashboard, and AWS S3 asset management.",
    stack: "React, Next.js · Node.js, Express, SQL · AWS S3, EC2 · Hyperswitch, Twilio",
    impact: "Architected REST APIs, conflict-free scheduling algorithm, automated SMS workflows.",
    gradient: "from-emerald-500/20 to-teal-600/20",
    border: "border-emerald-500/30",
  },
  {
    title: "CredMudra — AI-Powered Loan Assistance",
    tag: "FINTECH / AI",
    description:
      "Gen AI loan advisor with multi-step dynamic forms (Formik), autosave & resume, UTM tracking, and responsive Material UI. State managed with Redux.",
    stack: "React, TypeScript, Redux, Formik · Material UI · Generative AI · UTM analytics",
    impact: "Multi-step form architecture (15+ sections), autosave reducing drop-off, Figma-to-production UI.",
    gradient: "from-purple-500/20 to-indigo-600/20",
    border: "border-purple-500/30",
  },
  {
    title: "Lead Distribution System (LDS)",
    tag: "LEADS / ANALYTICS",
    description:
      "Captures leads from CredMudra, analyzes behavior, and distributes to lenders.",
    stack: "React, TypeScript, Redux, AgGrid, Charts",
    impact: "Developed insights dashboard and drop-off tracking · Added UTM tracking and data visualization · Enabled monthly data export feature",
    gradient: "from-amber-500/20 to-orange-600/20",
    border: "border-amber-500/30",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative z-10 border-t border-white/5 bg-[#0a0812]/80 py-24 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={easeInOut}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-indigo-400"
        >
          Projects
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...easeInOut, delay: 0.1 }}
          className="mb-16 text-4xl font-bold text-white sm:text-5xl"
        >
          What I&apos;ve built
        </motion.h3>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.42, 0, 0.58, 1], delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`group rounded-2xl border bg-gradient-to-br ${project.gradient} ${project.border} p-6 backdrop-blur-sm transition hover:shadow-xl hover:shadow-indigo-500/10`}
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">{project.tag}</span>
              <h4 className="mt-3 text-lg font-semibold text-white">{project.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
              <p className="mt-4 text-xs text-zinc-500">{project.stack}</p>
              <p className="mt-2 text-xs text-indigo-300/90">{project.impact}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
