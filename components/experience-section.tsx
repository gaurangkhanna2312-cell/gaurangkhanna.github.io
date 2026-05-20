"use client"

import { motion } from "framer-motion"

const experienceData = [
  {
    year: "2024",
    role: "Senior Full Stack Developer",
    company: "Company Name",
    description:
      "Write experience summary here.",
  },
  {
    year: "2023",
    role: "Frontend Developer",
    company: "Company Name",
    description:
      "Write experience summary here.",
  },
  {
    year: "2022",
    role: "Intern / Junior Developer",
    company: "Company Name",
    description:
      "Write experience summary here.",
  },
]

export function ExperienceSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="mb-14 text-center text-5xl font-bold">
        Experience
      </h2>

      <div className="relative border-l border-lime-500/30 pl-8">

        {experienceData.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: i * 0.2,
            }}
            viewport={{ once: true }}
            className="relative mb-12"
          >
            <div className="absolute -left-[41px] top-2 h-5 w-5 rounded-full bg-lime-400 shadow-[0_0_20px_#C3E41D]" />

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition">

              <p className="text-sm text-lime-300">
                {item.year}
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                {item.role}
              </h3>

              <p className="mt-2 text-neutral-400">
                {item.company}
              </p>

              <p className="mt-4 text-sm text-neutral-500">
                {item.description}
              </p>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
