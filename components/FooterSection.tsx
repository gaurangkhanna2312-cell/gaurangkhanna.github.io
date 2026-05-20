"use client"

import { motion } from "framer-motion"

export default function FooterSection() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-sm text-neutral-500"
      >
        © 2026 Your Brother Name. Built with Next.js and Framer Motion.
      </motion.p>
    </footer>
  )
}
