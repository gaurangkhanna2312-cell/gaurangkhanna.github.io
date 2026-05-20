"use client"

import { motion } from "framer-motion"

export function CertificationSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center text-5xl font-bold"
      >
        Certifications
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: .9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{
          y: -8,
          scale: 1.02
        }}
        transition={{ duration: .5 }}
        viewport={{ once: true }}
        className="rounded-[35px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
      >

        <div className="mb-4 inline-block rounded-full bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
          Certification
        </div>

        <h3 className="text-2xl font-bold">
          Deep Learning
        </h3>

        <p className="mt-3 text-neutral-400">
          One Fourth Labs (Conducted by IIT Madras Faculties)
        </p>

        <a
          href="https://padhai.onefourthlabs.in/certificates/gh1krajajs"
          target="_blank"
          className="mt-6 inline-block text-cyan-300 hover:text-cyan-200"
        >
          View Certificate →
        </a>

      </motion.div>

    </section>
  )
}
