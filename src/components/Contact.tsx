"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Send, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 px-6 relative z-10" id="contact">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight mb-4">Let's Connect</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Ready to optimize your systems, write your technical documentation, or build your next full-stack application? Reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-panel p-6 flex items-center gap-4 hover:bg-white/50 transition-colors">
              <div className="p-4 bg-cyan-100/50 text-cyan-600 rounded-full">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Email</p>
                <a href="mailto:hildanekevin16@gmail.com" className="text-lg font-semibold text-gray-800 hover:text-cyan-600 transition-colors">
                  hildanekevin16@gmail.com
                </a>
              </div>
            </div>

            <div className="glass-panel p-6 flex items-center gap-4 hover:bg-white/50 transition-colors">
              <div className="p-4 bg-pink-100/50 text-pink-600 rounded-full">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Phone / WhatsApp</p>
                <a href="tel:+6281290206155" className="text-lg font-semibold text-gray-800 hover:text-pink-600 transition-colors">
                  +6281290206155
                </a>
              </div>
            </div>

            <div className="glass-panel p-6 flex items-center gap-4 hover:bg-white/50 transition-colors">
              <div className="p-4 bg-yellow-100/50 text-yellow-600 rounded-full">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Location</p>
                <p className="text-lg font-semibold text-gray-800">
                  Jakarta Timur, Indonesia
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-xl bg-white/30 border border-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-800 placeholder-gray-400" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-xl bg-white/30 border border-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-800 placeholder-gray-400" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl bg-white/30 border border-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-800 placeholder-gray-400 resize-none" placeholder="How can we work together?"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gray-900 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20 group">
                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
