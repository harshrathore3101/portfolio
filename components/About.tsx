"use client";

import { motion } from "framer-motion";

const easeInOut = { duration: 0.6, ease: [0.42, 0, 0.58, 1] as const };

export function About() {
  return (
    <section id="about" className="relative z-10 border-t border-white/5 bg-[#0a0812]/80 py-24 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={easeInOut}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-indigo-400"
        >
          About
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...easeInOut, delay: 0.1 }}
          className="mb-12 text-4xl font-bold text-white sm:text-5xl"
        >
          Who I am
        </motion.h3>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={easeInOut}
            className="space-y-4 text-zinc-400"
          >
            <p className="text-lg leading-relaxed">
              I&apos;m a <strong className="text-white">Full Stack Developer</strong> with 2+ years of experience building production web applications. I focus on clean architecture, performance, and great UX.
            </p>
            <p className="text-lg leading-relaxed">
              I&apos;ve worked at <strong className="text-white">Zappian Pvt. Limited</strong> and <strong className="text-white">Iifetech Pvt. Ltd</strong>, shipping features across AI/ML products, SaaS platforms, and fintech — from natural language to SQL engines to tee-time booking and loan assistance.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={easeInOut}
            className="space-y-4"
          >
            <p className="text-lg text-zinc-400">
              <span className="text-indigo-400">Education</span> — B.Tech in Computer Science from Oriental Institute of Science & Technology, Bhopal (2023).
            </p>
            <p className="text-lg text-zinc-400">
              I love turning complex problems into simple, scalable solutions and enjoy collaborating in Agile teams with product and design.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
