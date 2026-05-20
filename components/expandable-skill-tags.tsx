"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

interface ExpandableSkillTagsProps {
  title: string
  skills: string[]
  initialCount?: number
  className?: string
}

export function ExpandableSkillTags({
  title,
  skills,
  initialCount = 10,
  className = "",
}: ExpandableSkillTagsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const visibleSkills = useMemo(
    () => skills.slice(0, initialCount),
    [skills, initialCount]
  )

  const hiddenSkills = useMemo(
    () => skills.slice(initialCount),
    [skills, initialCount]
  )

  return (
    <section className={`w-full ${className}`}>
      <h3 className="mb-6 text-3xl font-bold text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {visibleSkills.map((skill, index) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-full border border-lime-400/30 bg-white/5 px-5 py-2 text-sm text-lime-200 backdrop-blur-xl hover:border-lime-300"
          >
            {skill}
          </motion.span>
        ))}

        <AnimatePresence>
          {isExpanded &&
            hiddenSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.03 }}
                className="rounded-full border border-lime-400/30 bg-white/5 px-5 py-2 text-sm text-lime-200 backdrop-blur-xl hover:border-lime-300"
              >
                {skill}
              </motion.span>
            ))}
        </AnimatePresence>
      </div>

      {skills.length > initialCount && (
        <button
          className="mt-6 text-sm font-medium text-lime-300 hover:text-lime-200"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "View less skills" : "View all skills"}
        </button>
      )}
    </section>
  )
}
