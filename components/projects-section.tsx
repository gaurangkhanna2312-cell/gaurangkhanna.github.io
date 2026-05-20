"use client"

import { motion } from "framer-motion"

const projects = [
  {
    title: "Project Name 1",
    description: "Write short project description here.",
    tech: ["React", "Tailwind", "Next.js"],
    accent: "from-lime-400 to-cyan-400",
  },
  {
    title: "Project Name 2",
    description: "Write short project description here.",
    tech: ["JavaScript", "API", "CSS"],
    accent: "from-purple-400 to-pink-400",
  },
  {
    title: "Project Name 3",
    description: "Write short project description here.",
    tech: ["HTML", "CSS", "JavaScript"],
    accent: "from-orange-400 to-red-400",
  },
]

export function ProjectsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center text-5xl font-bold"
      >
        Projects
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -12, scale: 1.03 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <div className={`h-44 bg-gradient-to-br ${project.accent} opacity-80 transition group-hover:opacity-100`} />

            <div className="p-6">
              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-lime-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
