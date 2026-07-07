export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/20 mt-12 bg-white/10 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          {/* Custom Brand Monogram */}
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-900 text-white font-black tracking-tighter text-lg shadow-md">
            KST
          </div>
          <span className="text-sm font-medium text-gray-600">
            © {currentYear} Hildane Kevin Nasution. All rights reserved.
          </span>
        </div>

        <div className="flex space-x-6 text-sm font-medium text-gray-500">
          <a href="#about" className="hover:text-cyan-600 transition-colors">About</a>
          <a href="#case-studies" className="hover:text-cyan-600 transition-colors">Case Studies</a>
          <a href="#experience" className="hover:text-cyan-600 transition-colors">Experience</a>
        </div>
        
      </div>
    </footer>
  );
}
