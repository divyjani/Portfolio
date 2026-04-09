"use client";

import { motion } from "framer-motion";
import { ExternalLink, CodeXml } from "lucide-react";
import { profileData } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
};

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of my recent applications and intelligent systems.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {profileData.projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -8 }}
              className="glass p-8 rounded-3xl relative overflow-hidden group flex flex-col h-full"
            >
              {/* Animated Border Glow */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors">
                {project.name}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                <button className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  <CodeXml className="w-4 h-4" /> Code
                </button>
                <button className="flex items-center gap-2 text-sm font-medium text-accent hover:text-white transition-colors ml-auto">
                  Live Demo <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
