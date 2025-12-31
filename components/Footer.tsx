
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-gray-500 text-xs">
        <div className="font-sync tracking-tighter text-lg text-white font-bold group cursor-default">
          JHAOYU YU <span className="text-purple-600">.</span>
        </div>
        
        <div className="flex space-x-8 uppercase tracking-widest font-bold">
          <a href="#" className="hover:text-white transition-colors">ArtStation</a>
          <a href="#" className="hover:text-white transition-colors">Behance</a>
          <a href="#" className="hover:text-white transition-colors">Threads</a>
        </div>

        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} JHAOYU YU. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
