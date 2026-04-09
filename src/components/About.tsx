"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-sm font-medium tracking-wide text-primary uppercase">About Me</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Engineering <span className="text-gradient">Intelligent Systems</span>
          </h2>
          
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a Full Stack Developer and AI enthusiast specializing in building scalable web applications and integrating advanced machine learning models. 
              My journey involves working with technologies like React, Node.js, Python, and generative AI frameworks.
            </p>
            <p>
              Whether it&apos;s crafting a pixel-perfect, high-performance user interface or designing an efficient backend pipeline to handle AI workloads, 
              I am passionate about creating solutions that solve real-world problems. Let&apos;s build the future together.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
