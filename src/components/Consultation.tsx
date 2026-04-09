"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Consultation() {
  return (
    <section id="consultation" className="py-32 relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto rounded-3xl p-1 relative overflow-hidden group"
        >
          {/* Animated gradient border */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-50 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl blur-md" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-50 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />
          
          <div className="relative bg-[#0a0a0a] rounded-[22px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                Ready to elevate your project?
              </h2>
              <p className="text-gray-400 text-lg">
                Let&apos;s collaborate on building your next intelligent system.
              </p>
            </div>
            
            <a
              href="https://techferment.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 md:mt-0 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]"
            >
              Book Consultation <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
