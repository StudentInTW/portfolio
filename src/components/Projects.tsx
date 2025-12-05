"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";

const projects = [
  {
    id: 1,
    title: "English Reading Assistant",
    subtitle: "Chrome Extension + LLM",
    description:
      "A Chrome extension-based English reading assistant that combines LLM to provide real-time text explanation, semantic understanding, concept maps, and review features to enhance reading comprehension and long-term learning.",
    tags: [
      "Chrome API",
      "Node.js",
      "Express",
      "GPT-3.5",
      "D3.js",
      "Mermaid.js",
    ],
    github: "https://github.com/StudentInTW/Graduation_Project",
    demo: "https://drive.google.com/file/d/1DngkC6-vmdStnIrJnTwNPgyraGmIlJ0B/view",
    featured: true,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    title: "nnU-Net Medical Imaging",
    subtitle: "Deep Learning Research",
    description:
      "Trained nnU-Net model for automatic aortic valve recognition and segmentation, achieving an excellent 0.84 Dice Score. A research project in medical imaging.",
    tags: ["Python", "PyTorch", "nnU-Net", "Medical Imaging", "Deep Learning"],
    github:
      "https://colab.research.google.com/drive/1_NBkqZRDBQelIKf2Mn561T7nbTZPwFDn?usp=sharing",
    featured: true,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "Chess Information Portal",
    subtitle: "Web Application",
    description:
      "A chess information website providing chess-related knowledge and resources.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "https://2023-chess-information.netlify.app/",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 4,
    title: "Japan Traveling Guide",
    subtitle: "Web Application",
    description:
      "A Japan travel information website with travel guides and tips.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "https://japan-traveling-2023.netlify.app/",
    gradient: "from-red-500 to-orange-500",
  },
  {
    id: 5,
    title: "GPA Calculator",
    subtitle: "Utility Tool",
    description:
      "A GPA calculator tool for students to easily calculate semester grades.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "https://gpa-calculator-2023.netlify.app/",
    gradient: "from-yellow-500 to-amber-500",
  },
  {
    id: 6,
    title: "Snake Game",
    subtitle: "Browser Game",
    description: "A web-based classic Snake game built with pure JavaScript.",
    tags: ["HTML", "Canvas", "JavaScript"],
    demo: "https://snakegame-2023.netlify.app/",
    gradient: "from-lime-500 to-green-500",
  },
  {
    id: 7,
    title: "Breakout Clone",
    subtitle: "Browser Game",
    description: "A web-based remake of the classic Breakout arcade game.",
    tags: ["HTML", "Canvas", "JavaScript"],
    demo: "https://breakout-clone-game.netlify.app/",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    id: 8,
    title: "Full-Stack Web App",
    subtitle: "MERN Stack Application",
    description:
      "A complete full-stack web application demonstrating full-stack development skills.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    demo: "https://frontend-2w5w.onrender.com/",
    featured: true,
    gradient: "from-teal-500 to-cyan-500",
  },
  {
    id: 9,
    title: "Mega Tic-Tac-Toe",
    subtitle: "C++ Console Game",
    description:
      "A strategic 3x3 grid game where each cell is another 3x3 Tic-Tac-Toe board. Win small boards to claim positions in the big grid. First to connect a line on the big grid wins!",
    tags: ["C++", "Console", "Game Development", "Algorithm"],
    github:
      "https://github.com/StudentInTW/CPlusPlus/blob/main/Project3.c%2B%2B",
    gradient: "from-blue-500 to-indigo-500",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const filteredProjects =
    filter === "featured" ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className="relative py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          {/* <span className="text-cyan-400 font-mono text-sm mb-4 block">
            &lt;projects&gt;
          </span> */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-16">
            Explore my projects, from Chrome extensions to machine learning
            research
          </p>

          {/* Filter Buttons */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter("all")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === "all"
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
              }`}
            >
              All Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter("featured")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === "featured"
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                  : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
              }`}
            >
              Featured
            </motion.button>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative bg-[#12121a]/80 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden ${
                project.featured ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Gradient Top Bar */}
              <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white">
                    Featured
                  </span>
                </div>
              )}

              <div className="px-10 py-8">
                {/* Header */}
                <div className="mb-5">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500">{project.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs font-mono rounded-md bg-white/5 text-gray-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-3 py-1.5 text-xs font-mono rounded-md bg-white/5 text-gray-500">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <CodeBracketIcon className="w-5 h-5" />
                      <span className="text-sm">Code</span>
                    </motion.a>
                  )}
                  {project.demo && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      {project.demo.includes("drive.google.com") ? (
                        <PlayIcon className="w-5 h-5" />
                      ) : (
                        <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                      )}
                      <span className="text-sm">Demo</span>
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/StudentInTW"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View More on GitHub
          </motion.a>
        </motion.div>

        {/* ML Notes Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="text-center mt-6"
        >
          <motion.a
            href="https://www.notion.so/ML-notes-2425513352da800693def5a0837f3932"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <span>📚</span>
            View My ML Learning Notes
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center mt-8"
        >
          {/* <span className="text-cyan-400 font-mono text-sm">
            &lt;/projects&gt;
          </span> */}
        </motion.div>
      </div>
    </section>
  );
}
