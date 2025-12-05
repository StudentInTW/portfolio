"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: "💻",
    skills: [
      { name: "C", level: 95 },
      { name: "Python", level: 90 },
      { name: "C++", level: 85 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    title: "Frontend Development",
    icon: "🎨",
    skills: [
      { name: "React", level: 80 },
      { name: "Next.js", level: 75 },
      { name: "HTML/CSS", level: 90 },
      { name: "Tailwind CSS", level: 85 },
      { name: "EJS", level: 80 },
    ],
  },
  {
    title: "Backend Development",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 60 },
      { name: "Passport.js", level: 60 },
      { name: "OAuth", level: 60 },
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: "🤖",
    skills: [
      { name: "PyTorch", level: 80 },
      { name: "nnU-Net", level: 85 },
      { name: "Data Visualization", level: 85 },
      { name: "Deep Learning", level: 80 },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: "🛠️",
    skills: [
      { name: "Git/GitHub", level: 90 },
      { name: "Chrome API", level: 85 },
      { name: "D3.js", level: 75 },
      { name: "REST APIs", level: 85 },
    ],
  },
];

const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "C",
  "C++",
  "MongoDB",
  "Express",
  "PyTorch",
  "Git",
  "Tailwind",
  "D3.js",
  "Chrome API",
  "GPT API",
  "nnU-Net",
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 bg-dots overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          {/* <span className="text-cyan-400 font-mono text-sm mb-4 block">
            &lt;skills&gt;
          </span> */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Continuously learning and improving technical skills
          </p>
        </motion.div>

        {/* Tech Cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {technologies.map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Skills Grid - Centered */}
        <div className="flex justify-center">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + categoryIndex * 0.1 }}
                className="bg-[#12121a]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-cyan-500/20 transition-colors"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 text-sm">
                          {skill.name}
                        </span>
                        <span className="text-gray-500 text-xs font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 1,
                            delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.1,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-gray-400">Always learning:</span>
            <span className="text-cyan-400 font-mono">
              {`{ "current": "Medical Imaging AI", "next": "LLM Fine-tuning" }`}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center mt-8"
        >
          {/* <span className="text-cyan-400 font-mono text-sm">
            &lt;/skills&gt;
          </span> */}
        </motion.div>
      </div>
    </section>
  );
}
