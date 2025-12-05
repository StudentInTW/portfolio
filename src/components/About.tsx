"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  RocketLaunchIcon,
  LightBulbIcon,
  UserGroupIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

const traits = [
  {
    icon: RocketLaunchIcon,
    title: "Love challenge",
    description:
      "Love the process of failure and iteration, become a stronger self",
    color: "cyan",
  },
  {
    icon: LightBulbIcon,
    title: "Creative thinking",
    description:
      "Love to come up with new ideas, passionate about entrepreneurship and technology",
    color: "purple",
  },
  {
    icon: UserGroupIcon,
    title: "Teamwork",
    description:
      "Love to work with others, love to make friends, good at communication",
    color: "pink",
  },
  {
    icon: AcademicCapIcon,
    title: "Continuous learning",
    description: "Keep curiosity, self-learn, look at the long-term future",
    color: "green",
  },
];

const colorClasses: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  cyan: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  purple: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
  },
  pink: {
    bg: "bg-pink-500/10",
    text: "text-pink-400",
    border: "border-pink-500/20",
  },
  green: {
    bg: "bg-green-500/10",
    text: "text-green-400",
    border: "border-green-500/20",
  },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32 bg-dots">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          {/* <span className="text-cyan-400 font-mono text-sm mb-4 block">
            &lt;about&gt;
          </span> */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Learn more about my background and traits
          </p>
        </motion.div>

        {/* Content Grid - Centered */}
        <div className="flex justify-center">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start max-w-5xl w-full">
            {/* Left - Story */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl" />

                <div className="relative bg-[#12121a]/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-gray-500 text-sm font-mono">
                      about.tsx
                    </span>
                  </div>

                  <div className="space-y-5 text-gray-300 leading-relaxed">
                    <p>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-cyan-400">Harry</span> = {"{"}
                    </p>
                    <div className="pl-6 space-y-3 font-mono text-sm">
                      <p>
                        <span className="text-gray-500">education:</span>{" "}
                        <span className="text-green-400">
                          &quot;NCKU CS → EE Graduate (Medical Imaging)&quot;
                        </span>
                        ,
                      </p>
                      <p>
                        <span className="text-gray-500">focus:</span>{" "}
                        <span className="text-green-400">
                          &quot;Full-Stack & Machine Learning&quot;
                        </span>
                        ,
                      </p>
                      <p>
                        <span className="text-gray-500">achievement:</span>{" "}
                        <span className="text-green-400">
                          &quot;🏆 1st Place - English Pitch Competition&quot;
                        </span>
                        ,
                      </p>
                      <p>
                        <span className="text-gray-500">research:</span>{" "}
                        <span className="text-green-400">
                          &quot;nnU-Net for Aortic Valve (0.84 Dice)&quot;
                        </span>
                        ,
                      </p>
                    </div>
                    <p>{"}"}</p>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/5">
                    <p className="text-gray-400 leading-relaxed">
                      I love to challenge new things, and I&apos;m interested in{" "}
                      <span className="text-cyan-400">entrepreneurship</span>,{" "}
                      <span className="text-purple-400">technology</span>, and{" "}
                      <span className="text-pink-400">self-growth</span>. I love
                      to make friends, come up with new ideas, enjoy the process
                      of failure and iteration, and continue to become a
                      stronger self.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Traits Grid */}
            <div className="grid grid-cols-2 gap-5">
              {traits.map((trait, index) => {
                const colors = colorClasses[trait.color];
                return (
                  <motion.div
                    key={trait.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className={`px-8 py-7 rounded-2xl ${colors.bg} border ${colors.border} backdrop-blur-sm`}
                  >
                    <trait.icon className={`w-8 h-8 ${colors.text} mb-5`} />
                    <h3 className="text-white font-semibold mb-3">
                      {trait.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {trait.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/5"
        >
          {[
            { value: "10+", label: "Projects Completed" },
            { value: "0.84", label: "Dice Score (nnU-Net)" },
            { value: "845", label: "TOEIC Score" },
            { value: "5+", label: "Certifications" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-8"
        >
          {/* <span className="text-cyan-400 font-mono text-sm">
            &lt;/about&gt;
          </span> */}
        </motion.div>
      </div>
    </section>
  );
}
