"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">

      <motion.h2
        initial={{ opacity:0,y:40 }}
        whileInView={{ opacity:1,y:0 }}
        viewport={{ once:true }}
        className="mb-12 text-center text-5xl font-bold"
      >
        About Me
      </motion.h2>

      <motion.div
        initial={{ opacity:0, scale:.9 }}
        whileInView={{ opacity:1, scale:1 }}
        viewport={{ once:true }}
        transition={{ duration:.7 }}
        className="rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
      >
        <p className="text-xl leading-10 text-neutral-300">

          Passionate developer focused on creating
          modern digital experiences, solving real-world
          problems and building scalable applications.

          I enjoy turning ideas into interactive products
          using modern technologies and thoughtful design.

        </p>

        <div className="mt-10 flex flex-wrap gap-4">

          <div className="rounded-full border border-lime-400/20 px-6 py-3 text-lime-300">
            Problem Solver
          </div>

          <div className="rounded-full border border-cyan-400/20 px-6 py-3 text-cyan-300">
            Team Player
          </div>

          <div className="rounded-full border border-purple-400/20 px-6 py-3 text-purple-300">
            Fast Learner
          </div>

        </div>
      </motion.div>

    </section>
  )
}
