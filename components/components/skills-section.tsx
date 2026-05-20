"use client"

import { motion } from "framer-motion"

const skills = [
  {
    title: "Programming Languages",
    items: ["Python","C","C++","Java"]
  },

  {
    title:"Data Manipulation & Visualization",
    items:["Numpy","Pandas","Matplotlib","Seaborn"]
  },

  {
    title:"DevOps",
    items:[
      "Docker",
      "Docker Compose",
      "Git",
      "Nginx",
      "AWS EC2",
      "S3 Bucket"
    ]
  },

  {
    title:"Machine Learning & Deep Learning",
    items:[
      "TensorFlow",
      "Keras",
      "Scikit-Learn",
      "PyTorch",
      "MLflow",
      "LangChain"
    ]
  },

  {
    title:"Database",
    items:[
      "SQL",
      "MySQL",
      "MongoDB"
    ]
  },

  {
    title:"Web Application",
    items:[
      "Django",
      "Django REST",
      "FastAPI"
    ]
  }

]

export function SkillsSection(){

return(

<section className="mx-auto max-w-6xl px-6 py-24">

<motion.h2
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
className="mb-14 text-center text-5xl font-bold"
>

Skills

</motion.h2>

<div className="grid gap-6 md:grid-cols-2">

{skills.map((skill,index)=>(

<motion.div
key={skill.title}
initial={{
opacity:0,
y:40
}}
whileInView={{
opacity:1,
y:0
}}
transition={{
delay:index*.1
}}
className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
>

<h3 className="mb-4 text-xl font-bold text-lime-300">

{skill.title}

</h3>

<div className="flex flex-wrap gap-2">

{skill.items.map(item=>(

<span
key={item}
className="rounded-full bg-black/30 px-4 py-2 text-sm"
>

{item}

</span>

))}

</div>

</motion.div>

))}

</div>

</section>

)

}
