"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import {
  Menu,
  X,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Link,
  GitBranch,
} from "lucide-react"

const profile = {
  firstName: "GAURANG",
  lastName: "KHANNA",
  role: "Software Engineer / Machine Learning Engineer / Data Scientist",
  tagline:
    "Transforming ideas into intelligent AI systems with LLMs, Computer Vision and Data Science.",
  email: "gaurang_25s03res11@iitp.ac.in",
  phone: "+917860891432",
  location: "Delhi NCR",
  linkedin: "https://linkedin.com/in/gaurang-khanna",
  github: "#",
 photo: "/gaurang-khanna.jpg"
}

const skills = [
  { title: "Programming Languages", items: ["Python", "C", "C++", "Java"] },
  {
    title: "Data Manipulation & Visualization",
    items: ["Numpy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    title: "DevOps",
    items: ["Docker", "Docker Compose", "Git", "Nginx", "AWS EC2", "S3 Bucket"],
  },
  {
    title: "Machine Learning & Deep Learning",
    items: [
      "TensorFlow",
      "Keras",
      "Scikit-Learn",
      "PyTorch",
      "MLflow",
      "LangChain",
    ],
  },
  { title: "Database", items: ["SQL", "MySQL", "MongoDB"] },
  { title: "Web Application", items: ["Django", "Django REST", "FastAPI"] },
]

const domains = [
  "Time Series Analysis",
  "NLP / LLMs",
  "Research & Development",
  "Back-end APIs",
  "Computer Vision",
  "Generative AI",
  "Data Science",
  "Deployment",
]

const projects = [
  {
    title: "Baby Face Recognition",
    date: "07/2021 - 12/2021",
    desc: "Python-based facial recognition project designed to identify and distinguish multiple baby faces within images using deep learning and computer vision.",
    tech: [
      "Python",
      "Django REST",
      "MTCNN",
      "FaceNet",
      "VGG",
      "CNN"
    ],
  },

  {
    title: "Loan Prediction and Data Analysis",
    date: "01/2024 - 08/2024",
    desc: "Machine learning project to identify eligible customer segments for loan approval and predict repayment capability using statistical analysis.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Seaborn",
      "Matplotlib",
      "Scikit-learn"
    ],
  },

  {
    title: "TAP - Truth Alone Prevails",
    date: "02/2025 - Present",
    desc: "End-to-end legal analysis system using Python and multiple LLMs for structured field extraction with Chain-of-Thought and RAG techniques.",
    tech: [
      "Python",
      "LLMs",
      "RAG",
      "LoRA",
      "Prompt Engineering",
      "Legal NLP"
    ],
  },

  {
    title: "MAKER TAKER",
    date: "09/2021 - 03/2023",
    desc: "Developed backend APIs and microservices using Django REST Framework for fee-commission calculations, Pub-Sub messaging and container tracking. Built ML models using LSTM and RNNs for crypto prediction and portfolio optimization, increasing profit by 40%.",
    tech: [
      "Django REST",
      "Python",
      "LSTM",
      "RNN",
      "Colab",
      "Machine Learning",
      "Microservices",
      "Cryptocurrency"
    ],
  },

  {
    title: "NewRA",
    date: "03/2023 - 12/2023",
    desc: "Designed end-to-end AI/ML modules for chatbot creation using Generative AI. Fine-tuned LLMs with RAG pipelines and optimized performance with prompt engineering and Pinecone.",
    tech: [
      "GPT-3.5",
      "LLaMA",
      "Falcon",
      "ChatGPT",
      "RAG",
      "Pinecone",
      "Generative AI",
      "Prompt Engineering"
    ],
  },
]
const experience = [
  {
    role: "Senior Software Engineer",
    company: "TestingXperts Pvt. Ltd.",
    place: "Noida, India",
    time: "Nov 2025 - Current",
    points: [
      "Research on cutting-edge technologies and strategies for different problem statements.",
      "Designing architecture and implementing end-to-end AI-driven web apps.",
      "Performing unit testing on web apps and evaluating LLMs and agents.",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Tru IT",
    place: "Gurugram, India",
    time: "Sep 2025 - Nov 2025",
    points: [
      "Designed, built and deployed AI Agents on Google Cloud Platform.",
      "Implemented and managed MCP server integrations and connectivity.",
    ],
  },
  {
    role: "Software Engineer",
    company: "IndiaNIC Infotech Ltd.",
    place: "Ahmedabad, India",
    time: "Apr 2023 - Aug 2025",
    points: [
      "Led and delivered 6+ successful projects for U.S.-based clients.",
      "Implemented AI/ML models using TensorFlow, PyTorch and Scikit-learn.",
      "Integrated ML solutions into backend systems for real-time inference and scalable deployment.",
    ],
  },
  {
    role: "SDE 2 / Machine Learning Engineer",
    company: "F(x) Data Labs Pvt. Ltd.",
    place: "Ahmedabad, India",
    time: "Jul 2021 - Mar 2023",
    points: [
      "Led cross-functional teams to deliver 4+ projects using agile methodologies.",
      "Built full-stack services and scalable backend systems.",
      "Containerized backend services using Django, Docker and Nginx.",
    ],
  },
]

const education = [
  {
    institute: "Indian Institute of Technology (IIT Patna)",
    degree: "Executive Master of Technology",
    field: "Artificial Intelligence and Data Science Engineering",
    year: "2024 - Present",
  },
  {
    institute: "Invertis University, Bareilly",
    degree: "Master of Computer Applications",
    field: "Computer Applications",
    year: "2018 - 2020",
  },
  {
    institute: "CSJM University, Kanpur",
    degree: "Bachelor of Computer Applications",
    field: "Computer Applications",
    year: "2015 - 2018",
  },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
   <main
  className="min-h-screen overflow-hidden bg-black text-white"
  style={{ fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif" }}
>

  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

    <motion.div
      animate={{ x:[0,120,0], y:[0,-80,0] }}
      transition={{
        duration:14,
        repeat:Infinity,
        ease:"easeInOut"
      }}
      className="absolute left-[-120px] top-[10%] h-[420px] w-[420px] rounded-full bg-zinc-400/10 blur-[130px]"
    />


    <motion.div
      animate={{ x:[0,-140,0], y:[0,100,0] }}
      transition={{
        duration:18,
        repeat:Infinity,
        ease:"easeInOut"
      }}
      className="absolute right-[-120px] top-[45%] h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[140px]"
    />

    <motion.div
      animate={{ x:[0,80,0], y:[0,120,0] }}
      transition={{
        duration:20,
        repeat:Infinity,
        ease:"easeInOut"
      }}
      className="absolute left-[20%] bottom-[-160px] h-[380px] w-[380px] rounded-full bg-blue-500/10 blur-[130px]"
    />

  </div>

<div className="relative z-10">
         <header className="fixed left-0 right-0 top-0 z-50 px-6 py-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/40 px-5 py-3 backdrop-blur-xl">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-zinc-200 hover:text-zinc-300"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className="font-bold text-zinc-300">GK</div>

          <a
            href="#contact"
            className="rounded-full bg-zinc-300 px-5 py-2 text-sm font-bold text-black"
          >
            Contact
          </a>
        </nav>

        {menuOpen && (
          <div className="absolute left-8 top-24 rounded-2xl border border-white/10 bg-black p-5 shadow-2xl">
            {["Skills", "Domains", "Projects", "Experience", "Education", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 text-lg font-bold hover:text-zinc-200"
                >
                  {item}
                </a>
              )
            )}
          </div>
        )}
      </header>

      <section className="relative flex min-h-screen items-center justify-center px-6 text-center">
        <motion.div
          animate={{ x: [0, 120, 0], y: [0, -80, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute left-10 top-20 h-[350px] w-[350px] rounded-full bg-zinc-300/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-10 right-10 h-[350px] w-[350px] rounded-full bg-cyan-400/20 blur-[120px]"
        />

        <div className="relative z-10">
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-zinc-300">
            {profile.role}
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9 }}
            className="font-serif italic text-[70px] font-black leading-none text-zinc-300 sm:text-[120px] md:text-[170px]"
          >
            {profile.firstName}
            <br />
            {profile.lastName}
          </motion.h1>

          <div className="relative mx-auto mt-10 flex w-fit items-center justify-center">

  <motion.div
    animate={{ rotate: 360 }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "linear"
    }}
    className="absolute h-[360px] w-[360px] rounded-full border border-zinc-300/30"
  />

  <motion.div
    animate={{ rotate: -360 }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "linear"
    }}
    className="absolute h-[430px] w-[430px] rounded-full border border-cyan-400/20 border-dashed"
  />

  <motion.div
    animate={{
      scale:[1,1.15,1],
      opacity:[0.4,.8,.4]
    }}
    transition={{
      duration:4,
      repeat:Infinity
    }}
    className="absolute h-[450px] w-[450px] rounded-full bg-zinc-300/10 blur-[90px]"
  />

  <motion.img
    src={profile.photo}
    alt="Gaurang Khanna"
    animate={{
      y:[0,-20,0]
    }}
    transition={{
      duration:4,
      repeat:Infinity
    }}
    className="relative z-10 h-[300px] w-[300px] rounded-full border-2 border-zinc-300 object-cover shadow-[0_0_120px_rgba(255,255,255,.12)]"
  />

</div>
          <p className="mx-auto mt-8 max-w-3xl text-lg text-zinc-200">
            {profile.tagline}
          </p>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="mx-auto mt-10 text-neutral-500" />
          </motion.div>
        </div>
      </section>

      <Section id="skills" title="Skills">
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <h3 className="mb-4 text-xl font-bold text-zinc-300">
                {skill.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-black/40 px-4 py-2 text-sm text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="domains" title="Working Domains">
        <div className="grid gap-5 md:grid-cols-2">
          {domains.map((domain, index) => (
            <motion.div
              key={domain}
              initial={{ opacity: 0, x: index % 2 ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.04 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <span className="mr-4 text-zinc-300">0{index + 1}</span>
              <span className="text-xl font-bold">{domain}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <p className="text-sm text-zinc-300">{project.date}</p>
              <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-200">
                {project.desc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-zinc-300/10 px-3 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-8">
          {experience.map((exp) => (
            <motion.div
              key={`${exp.company}-${exp.time}`}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
            >
              <p className="text-sm text--zinc-300">{exp.time}</p>
              <h3 className="mt-2 text-2xl font-bold">{exp.role}</h3>
              <p className="text-zinc-200">
                {exp.company} • {exp.place}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-200">
                {exp.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="grid gap-6">
          {education.map((edu) => (
            <motion.div
              key={edu.institute}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <p className="text--zinc-300">{edu.year}</p>
              <h3 className="mt-2 text-2xl font-bold">{edu.institute}</h3>
              <p className="mt-2 text-neutral-400">{edu.degree}</p>
              <p className="text-neutral-500">{edu.field}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="certification" title="Certification">
        <motion.a
          href="https://padhai.onefourthlabs.in/certificates/gh1krajajs"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.03 }}
          className="block rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >
          <p className="text--zinc-300">One Fourth Labs • IIT Madras Faculties</p>
          <h3 className="mt-3 text-3xl font-bold">Deep Learning</h3>
        </motion.a>
      </Section>

      <Section id="about" title="About">
        <p className="rounded-[30px] border border-white/10 bg-white/5 p-8 text-lg leading-9 text-white backdrop-blur-xl">
          Innovative and task-driven professional with more than 4.5 years of
          experience in development across diverse industries. Equipped with a
          record of success in consistently identifying and providing the
          technological needs of companies through ingenious innovation.
          Proficient in developing, problem-solving, writing and testing codes,
          troubleshooting simple/complex issues, and implementing new features
          based on user feedback.
        </p>
      </Section>

      <Section id="contact" title="Contact">
        <div className="grid gap-5 md:grid-cols-2">
          <Contact icon={<Mail />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <Contact icon={<Phone />} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
          <Contact icon={<MapPin />} label="Location" value={profile.location} href="#" />
          <Contact icon={<Link />} label="LinkedIn" value="Open LinkedIn" href={profile.linkedin} />
        </div>
      </Section>

      <footer className="border-t border-white/10 px-6 py-10 text-center text-neutral-500">
        <div className="mb-4 flex justify-center gap-4">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
            <Link />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
            <GitBranch />
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-zinc-200">
            <Mail />
          </a>
        </div>
        © 2026 Gaurang Khanna. Built with Next.js, Tailwind CSS & Framer Motion.
      </footer>
      </div>
    </main>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center text-5xl font-black"
      >
        {title}
      </motion.h2>
      {children}
    </section>
  )
}

function Contact({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href: string
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      whileHover={{ y: -8, scale: 1.03 }}
      className="flex items-center gap-4 rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg--zinc-300/10 text--zinc-300">
        {icon}
      </span>
      <span>
        <p className="text-sm text-neutral-500">{label}</p>
        <p className="font-semibold">{value}</p>
      </span>
    </motion.a>
  )
}
