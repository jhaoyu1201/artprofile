
import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { Category, Project } from '../types';
import { useLang } from '../App';

interface PortfolioGridProps {
  onProjectClick: (project: Project) => void;
}

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onProjectClick }) => {
  const [filter, setFilter] = useState<Category | '全部'>('全部');
  const { t } = useLang();

  useEffect(() => {
    const observerOptions = { 
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [filter]);

  const filteredProjects = filter === '全部' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const categories = ['全部', ...Object.values(Category)];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 reveal opacity-0 translate-y-10 transition-all duration-1000">
        <div>
          <h3 className="font-sync text-4xl font-black uppercase mb-2 tracking-tighter">Portfolio</h3>
          <div className="h-1 w-20 bg-purple-600"></div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${
                filter === cat 
                  ? 'bg-purple-600 border-purple-600 text-white shadow-[0_0_15px_rgba(157,78,221,0.4)]' 
                  : 'bg-transparent border-white/10 text-gray-500 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={`${project.id}-${filter}`}
              onClick={() => onProjectClick(project)}
              className="reveal opacity-0 translate-y-10 transition-all duration-700 cursor-pointer group relative overflow-hidden bg-zinc-900 aspect-[4/5]"
              style={{ transitionDelay: `${(idx % 6) * 100}ms` }}
            >
              <img
                src={project.imageUrl}
                alt={t(project.title_zh, project.title_en)}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-30"
              />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-purple-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">
                  {project.category}
                </span>
                <h4 className="text-2xl font-black mb-4 tracking-tight uppercase font-sync">
                  {t(project.title_zh, project.title_en)}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] border border-white/20 px-2 py-1 uppercase tracking-widest text-zinc-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute inset-0 border-0 group-hover:border-[16px] border-white/5 transition-all duration-700 pointer-events-none"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-white/5 reveal opacity-0 translate-y-10 transition-all">
          <p className="text-zinc-600 uppercase tracking-widest text-sm font-sync">No projects found in this sector.</p>
        </div>
      )}
    </div>
  );
};

export default PortfolioGrid;
