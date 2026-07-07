"use client";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

export default function Education() {
  return (
    <section className="py-24 px-6 relative z-10" id="education">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight mb-12 text-center">Academic Background</h2>
        
        <div className="space-y-8">
          <motion.div className="glass-panel p-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cyan-100/50 text-cyan-700 rounded-xl">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Universitas Gunadarma</h3>
                <p className="text-cyan-700 font-semibold mb-2">Bachelor of Information System • GPA: 3.75/4.00</p>
                <p className="text-gray-600 text-sm">Depok, West Java</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="glass-panel p-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-pink-100/50 text-pink-700 rounded-xl">
                <BookOpen size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Research & Thesis</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700">Thesis</h4>
                    <p className="text-gray-600 text-sm italic">"Implementation of the Agile Scrum Method in the Website Development of Kevin's Collection"</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700">Scientific Paper</h4>
                    <p className="text-gray-600 text-sm italic">"Kevin's Collection Shoe Sales Website Application Using PHP and MySQL"</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
