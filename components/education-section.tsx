"use client"

import { motion } from "framer-motion"

const education = [
  {
    degree: "B.Tech Computer Science",
    school: "College Name",
    year: "2022 - 2026",
    grade: "CGPA: 8.8",
  },
  {
    degree: "Class 12",
    school: "School Name",
    year: "2021",
    grade: "85%",
  },
  {
    degree: "Class 10",
    school: "School Name",
    year: "2019",
    grade: "90%",
  },
]

export function EducationSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="mb-14 text-center text-5xl font-bold">
        Education
      </h2>

      <div className="relative border-l border-lime-500/30 pl-8">

        {education.map((item, i) => (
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

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:scale-[1.03] hover:border-lime-400">

              <p className="text-sm text-lime-300">
                {item.year}
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                {item.degree}
              </h3>

              <p className="mt-2 text-neutral-400">
                {item.school}
              </p>

              <p className="mt-3 text-sm text-neutral-500">
                {item.grade}
              </p>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  )
}