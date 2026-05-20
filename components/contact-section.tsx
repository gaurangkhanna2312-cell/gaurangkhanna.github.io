"use client"

import { motion } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Link,
  User
} from "lucide-react"

const contact = [
  {
    label: "Name",
    value: "Your Brother Name",
    icon: User,
    href: "#",
  },
  {
    label: "Email",
    value: "yourmail@gmail.com",
    icon: Mail,
    href: "mailto:yourmail@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 00000 00000",
    icon: Phone,
    href: "tel:+910000000000",
  },
  {
    label: "Location",
    value: "India",
    icon: MapPin,
    href: "#",
  },
  {
    label: "LinkedIn",
    value: "Open LinkedIn Profile",
    icon: Link,
    href: "https://www.linkedin.com/in/your-profile",
  },
]

export function ContactSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center text-5xl font-black"
      >
        Contact
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-2">

        {contact.map((item, index) => {
          const Icon = item.icon

          return (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{
                y: -8,
                scale: 1.03
              }}
              initial={{
                opacity: 0,
                y: 40
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: index * .1
              }}
              className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/10">

                <Icon className="text-lime-300" />

              </div>

              <p className="text-sm text-neutral-500">
                {item.label}
              </p>

              <p className="mt-2 text-lg font-semibold">
                {item.value}
              </p>

            </motion.a>
          )
        })}

      </div>

    </section>
  )
}
