"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";

// Custom inline Github icon component to replace missing lucide-react brand icon
const Github = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Custom inline Linkedin icon component to replace missing lucide-react brand icon
const Linkedin = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-28 md:pt-20" id="about">
      <motion.div 
        className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Column: Intro & Headline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full glass-panel text-sm font-medium text-gray-600">
            Available for System Analyst & Developer Roles
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800 tracking-tight leading-tight">
            Hildane Kevin Nasution. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600">
              Architecting Systems.
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
            Information Systems specialist with a 3.75 GPA. Bridging the gap between robust software architecture and comprehensive business process mapping. I design, document, and build scalable solutions.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <a href="#case-studies" className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium flex items-center gap-2 hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20">
              Explore Case Studies <ArrowRight size={18} />
            </a>
            
            <div className="flex items-center gap-4 glass-panel px-6 py-3 rounded-full">
              <a href="https://github.com/SXXXXXXXXXXL/" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">
                <Github size={22} />
              </a>
              <a href="https://www.linkedin.com/in/hildane-kevin-nasution-6b57042a4/" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Linkedin size={22} />
              </a>
              <a href="mailto:hildanekevin16@gmail.com" className="text-gray-600 hover:text-red-500 transition-colors">
                <Mail size={22} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Over-sized Profile Photo */}
        <motion.div 
          variants={itemVariants} 
          className="flex justify-center items-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full p-2 glass-panel overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300">
            <Image 
              src="/profile.jpg" 
              alt="Hildane Kevin Nasution" 
              fill 
              className="rounded-full object-cover"
              priority
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
