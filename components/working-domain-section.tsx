"use client"

import { motion } from "framer-motion"

const domains = [
  "Time Series Analysis",
  "Computer Vision",
  "NLP / LLMs",
  "Generative AI",
  "Research & Development",
  "Data Science",
  "Back-end (APIs)",
  "Deployment",
]

export function WorkingDomainSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-lime-300">
          Expertise
        </p>

        <h2 className="mt-4 text-5xl font-black">
          Working Domains
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2">
        {domains.map((domain, index) => (
          <motion.div
            key={domain}
            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{
              scale: 1.04,
              rotate: index % 2 === 0 ? -1 : 1,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400/0 via-lime-400/10 to-cyan-400/0 opacity-0 transition group-hover:opacity-100" />

            <div className="relative flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-400/10 text-sm font-bold text-lime-300">
                0{index + 1}
              </span>

              <h3 className="text-xl font-bold text-neutral-100">
                {domain}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
