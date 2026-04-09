"use client";

import { motion } from "framer-motion";
import { profileData } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
        </div>

        <div className="space-y-8">
          {profileData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 glass glass-hover p-8 rounded-3xl relative overflow-hidden group">
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="md:col-span-1 mb-4 md:mb-0 relative z-10">
                  <span className="text-accent font-medium text-sm tracking-widest uppercase">
                    {exp.duration}
                  </span>
                </div>
                
                <div className="md:col-span-3 relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>
                  <div className="text-primary font-medium mb-4">
                    {exp.company}
                  </div>
                  {exp.description && (
                    <p className="text-gray-400 leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
