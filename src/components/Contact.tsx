"use client";

import { CodeXml, Briefcase, Mail } from "lucide-react";

export function Contact() {
  return (
    <footer id="contact" className="py-12 border-t border-white/5 bg-[#050505]">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-400 font-medium">
            © {new Date().getFullYear()} Divy Jani. All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com/divyjani" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <CodeXml className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://linkedin.com/in/divy-jani" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Briefcase className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:divyjani@example.com" className="text-gray-400 hover:text-white transition-colors">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
