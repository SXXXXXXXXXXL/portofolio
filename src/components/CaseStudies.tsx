"use client";

import { motion } from "framer-motion";
import { projects } from "@/src/data/portfolio";
import { FolderGit2, ArrowUpRight } from "lucide-react";

export default function CaseStudies() {
  return (
    <section className="py-24 px-6 relative z-10" id="case-studies">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight mb-4">Case Studies</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mapping complex requirements to scalable solutions. Demonstrating capabilities across System Analysis, Technical Writing, Full-Stack Development, and QA.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-panel p-8 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-cyan-100/50 rounded-xl text-cyan-700">
                  <FolderGit2 size={24} />
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-gray-100/50 rounded-full text-gray-600 border border-gray-200/50">
                  {project.roleTarget}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                {project.title}
                <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-600" />
              </h3>
              <p className="text-sm text-cyan-700 font-medium mb-4">{project.type}</p>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs font-medium px-2.5 py-1 glass-panel bg-white/20 text-gray-700 border-white/30">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
